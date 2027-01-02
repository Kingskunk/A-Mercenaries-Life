#!/usr/bin/env node
/*
 * lint_animatronic.js - flags "animatronic" open-world loops: repeatable ambient/street/vignette
 * blocks that replay the exact same quoted dialogue or the exact same singular scripted action
 * day after day across a week.
 *
 * Rules:
 *   [animatronic-dialogue]
 *     Substantial quoted speech (>= 10 words, or 2+ quoted utterances in the same branch, excluding
 *     italicized written notices [i]"..."[/i] and closing-hours turn-aways) inside a repeatable
 *     branch keyed on time_period, day_of_week, street_life, modulo, or *rand (not guarded by a
 *     one-time flag or counter check like *_hearings = 1); OR any verbatim quoted greeting
 *     (>= 2 words) inside the repeat-visit *elseif/*else branch after `*if (not(met_*))`.
 *
 *   [animatronic-daily-action]
 *     A hub/room-level unrotated daily time_period / street_life ambient branch (not gated by a
 *     one-time flag or a 7-day day_of_week / modulo>=7 rotation) that depicts a singular staged
 *     vignette ("A gardener clips...", "A porter climbs...", "Two men lift...", "Someone calls...")
 *     so the player watches the exact same one-off actor repeat every single day across a week.
 *     Use plural/general ambient rhythm for time_period blocks, and reserve concrete beats for
 *     one-time flags or 7-day day_of_week blocks.
 *
 *   [animatronic-tiny-pool]
 *     A repeatable modulo/rand vignette pool of size <= 6 whose branches contain singular staged
 *     vignettes (which repeat within a single 7-day week).
 *
 * Opt-out for an intentional line or block: put `*comment lint_animatronic: ok` on the line
 * immediately above the *if / *elseif / *else or prose line.
 *
 * Usage:
 *   node tools/lint_animatronic.js [file-or-dir]
 *
 * Report-only (exits 0), matching lint_vocab_overuse / lint_all.js conventions.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const target = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.resolve(__dirname, '..', 'web', 'mygame', 'scenes');

function collectFiles(p) {
  const out = [];
  if (!fs.existsSync(p)) return out;
  const st = fs.statSync(p);
  if (st.isFile()) {
    if (p.endsWith('.txt')) out.push(p);
    return out;
  }
  for (const name of fs.readdirSync(p)) {
    if (name === 'startup_parts' || name === 'startup.txt') continue;
    const full = path.join(p, name);
    const fst = fs.statSync(full);
    if (fst.isDirectory()) out.push(...collectFiles(full));
    else if (name.endsWith('.txt')) out.push(full);
  }
  return out;
}

const SKIP_BASENAMES = new Set([
  'startup.txt', 'calendar.txt', 'combat.txt', 'combat_prose.txt', 'combat_spells.txt',
  'combat_ai.txt', 'combat_abilities.txt', 'combat_arrows.txt', 'combat_coatings.txt', 'combat_dice.txt', 'combat_movement.txt',
  'combat_types.txt', 'character_stats.txt', 'character_progression.txt', 'character_buffs.txt',
  'choicescript_stats.txt', 'choicescript_upgrade.txt', 'economy.txt', 'equipment.txt',
  'dice_engine.txt', 'aging.txt', 'death.txt', 'dev_hub.txt', 'crafting.txt', 'feats.txt',
  'names.txt', 'weapon_mastery.txt', 'dungeon.txt'
]);

const SINGULAR_ACTOR_RE = /\b((?:a|an|one)\s+(?:[a-z']+\s+){0,2}(?:man|woman|boy|girl|lad|lass|baby|child|clerk|potter|boatman|fisherman|watchman|groom|gardener|merchant|carter|weaver|guard|sentry|beggar|farmer|rider|peddler|baker|smith|porter|drunk|soldier|servant|maid|footman|scribe|bailiff|priest|novice|gentleman|lady|master|apprentice|tanner|miller|drover|herbalist|courier|messenger|hawker|tinker|cooper|chandler|dyer|fuller|mason|carpenter|butcher|brewer|barmaid|innkeeper|ostler|(?:stable|deck|barge|farm|yard|mill|forge)\s+hand|dog|cat|coach|carriage)|(?:two|three)\s+(?:[a-z']+\s+){0,1}(?:men|women|boys|girls|guards|watchmen|porters|weavers|clerks|riders|workers|hands|children|maids|servants|barge\s+hands)|the\s+last\s+horse)\b/i;

const SOMEONE_ACT_RE = /\bsomeone\s+(?:is\s+)?(?:calling|calls?|trying|tries?|picking|picks?|running|runs?|dropping|drops?|spilling|spills?|arguing|argues?|shouting|shouts?|singing|sings?|playing|plays?|knocking|knocks?|whistling|whistles?|laughing|laughs?|weeping|weeps?|crying|cries?|pausing|pauses?|stopping|stops?|standing|stands?|sitting|sits?|carrying|carries?|hauling|hauls?|lifting|lifts?|tied|ties?)\b/i;

const INCIDENT_PUNCHLINE_RE = /\b(twice|three\s+times|third\s+name|at\s+once|drops?|spills?|stumbles?|trips?|slips?|cracks?|clunk|argues?|quarrels?|stops?\s+(her|him|them)|counts?\s+them|holds?\s+one\s+up|takes?\s+some\s+persuading|the\s+same\s+(name|word|coin|place)|sets?\s+it\s+aside|forgets?|misses?|loses?\s+(his|her)|knocks?\s+over|chases?)\b/i;

const FOLLOWUP_PRONOUN_RE = /[.!?]\s+(He|She|His|Her|One)\b/;

function isOneTimeCond(cond) {
  return /\bnot\s*\(\s*(met_|[a-z0-9_]*_seen|[a-z0-9_]*_asked_|[a-z0-9_]*_first|[a-z0-9_]*_done|[a-z0-9_]*_read|[a-z0-9_]*_known)\b/i.test(cond)
    || /\b[a-z0-9_]*_first\b/i.test(cond)
    || /\b[a-z0-9_]*(hearings|visits|seen_count|times)\s*=\s*\d+\b/i.test(cond)
    || /\b[a-z0-9_]*_stage\s*=/i.test(cond);
}

function isClosingHoursCond(cond) {
  // Combined shop/hall closing guard, e.g. (street_life = "empty") or (day_of_week = "Hallowday") or (time_period = "Dusk"...)
  const hits = [
    /street_life\s*=\s*"empty"/.test(cond),
    /day_of_week\s*=\s*"Hallowday"/.test(cond),
    /time_period\s*=\s*"Dusk"/.test(cond),
    /time_period\s*=\s*"Night"/.test(cond),
    /time_period\s*=\s*"Pre-Dawn"/.test(cond),
    /not\s*\(\s*[a-z0-9_]*_ok_/.test(cond),
    /not\s*\(\s*[a-z0-9_]*_open\b/.test(cond)
  ].filter(Boolean).length;
  return hits >= 2;
}

function isRepeatableTimeCond(cond) {
  return /\b(time_period|street_life|day_of_week)\b/.test(cond)
    && !/\bweather\b/.test(cond)
    && !/\bweather_severity\b/.test(cond)
    && !/\bground_state\b/.test(cond);
}

function extractQuotes(line, minWords = 3) {
  const cleaned = line.replace(/\[i\][^\[]*\[\/i\]/g, '');
  const quotes = [];
  const re = /"([^"]+)"/g;
  let m;
  while ((m = re.exec(cleaned)) !== null) {
    const words = m[1].trim().split(/\s+/).filter(Boolean);
    if (words.length >= minWords) quotes.push({ text: m[1], words: words.length });
  }
  return quotes;
}

function lintFile(filePath) {
  const rel = path.relative(process.cwd(), filePath);
  const base = path.basename(filePath);
  if (SKIP_BASENAMES.has(base)) return [];

  const text = fs.readFileSync(filePath, 'utf8');
  const lines = text.split(/\r?\n/);
  const findings = [];

  const poolSizes = new Map();
  const stack = [];
  let inChoiceOption = false;
  let choiceOptionIndent = -1;
  let nextIgnored = false;
  let inClosedLabel = false;

  function flushBlock(blk) {
    if (!blk || blk.oneTime || blk.ignored || blk.isClosing || blk.inClosedLabel) return;
    const prose = blk.proseLines.map((x) => x.text).join(' ').trim();
    if (!prose) return;

    // 1. Check substantial quoted dialogue inside repeatable time/pool blocks,
    //    or any verbatim quoted greeting (>= 2 words) inside repeat-visit branches after not(met_*).
    if ((blk.kind === 'time' || blk.kind === 'pool' || blk.isRepeatVisit) && !blk.hasGotoScene) {
      let totalQuotes = 0;
      const quoteHits = [];
      const minW = blk.isRepeatVisit ? 2 : 3;
      for (const pl of blk.proseLines) {
        if (pl.ignored) continue;
        const qs = extractQuotes(pl.text, minW);
        totalQuotes += qs.length;
        for (const q of qs) {
          quoteHits.push({ line: pl.line, text: q.text, words: q.words });
        }
      }
      if (blk.isRepeatVisit && quoteHits.length > 0) {
        const rep = quoteHits[0];
        findings.push({
          file: rel,
          line: rep.line,
          rule: 'animatronic-dialogue',
          msg: `repeated verbatim greeting (${rep.words}w) inside repeat-visit branch after met_*: "${rep.text.slice(0, 65)}${rep.text.length > 65 ? '...' : ''}"`
        });
      } else {
        const longHit = quoteHits.find((q) => q.words >= 10);
        if (longHit || totalQuotes >= 2) {
          const rep = longHit || quoteHits[0];
          findings.push({
            file: rel,
            line: rep.line,
            rule: 'animatronic-dialogue',
            msg: `quoted speech (${rep.words}w${totalQuotes >= 2 ? `, ${totalQuotes} quotes` : ''}) inside repeatable ${blk.kind === 'pool' ? `pool (size ${blk.poolSize})` : 'time/street'} branch: "${rep.text.slice(0, 65)}${rep.text.length > 65 ? '...' : ''}"`
          });
        }
      }
    }

    // 2. Check deterministic daily singular staged vignettes on hub/room-level blocks
    if (blk.kind === 'time' && !blk.inChoice && !blk.hasRotationChild && !blk.isEmptyStreet && !blk.isDayOfWeekOnly && !blk.hasGotoScene) {
      const hasActor = SINGULAR_ACTOR_RE.test(prose);
      const hasSomeone = SOMEONE_ACT_RE.test(prose);
      const hasPunchline = INCIDENT_PUNCHLINE_RE.test(prose);
      const hasFollowup = FOLLOWUP_PRONOUN_RE.test(prose);
      if (hasActor || hasSomeone || (hasPunchline && hasFollowup)) {
        findings.push({
          file: rel,
          line: blk.proseLines[0].line,
          rule: 'animatronic-daily-action',
          msg: `unrotated daily (${blk.condLabel}) singular vignette repeats every day of the week: "${prose.slice(0, 80)}${prose.length > 80 ? '...' : ''}"`
        });
      }
    }

    // 3. Check tiny modulo/rand pools (<= 6) with singular staged vignettes
    if (blk.kind === 'pool' && blk.poolSize > 0 && blk.poolSize <= 6) {
      const hasActor = SINGULAR_ACTOR_RE.test(prose);
      const hasPunchline = INCIDENT_PUNCHLINE_RE.test(prose);
      const hasFollowup = FOLLOWUP_PRONOUN_RE.test(prose);
      if (hasActor && (hasPunchline || hasFollowup)) {
        findings.push({
          file: rel,
          line: blk.proseLines[0].line,
          rule: 'animatronic-tiny-pool',
          msg: `small rotation pool (size ${blk.poolSize}) with singular vignette repeats within a week: "${prose.slice(0, 80)}${prose.length > 80 ? '...' : ''}"`
        });
      }
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const lineNum = i + 1;
    const trimmed = raw.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith('*comment')) {
      if (/lint_animatronic:\s*ok/i.test(trimmed)) nextIgnored = true;
      continue;
    }

    const indent = raw.length - raw.trimStart().length;

    if (trimmed.startsWith('*label ')) {
      while (stack.length) flushBlock(stack.pop());
      poolSizes.clear();
      inChoiceOption = false;
      choiceOptionIndent = -1;
      nextIgnored = false;
      inClosedLabel = /(?:_closed|_shut|_first|_intro)\b/i.test(trimmed);
      continue;
    }

    while (stack.length && stack[stack.length - 1].indent >= indent) {
      const top = stack[stack.length - 1];
      const isSiblingBranch = (trimmed.startsWith('*elseif ') || trimmed === '*else') && top.indent === indent;
      flushBlock(stack.pop());
      if (isSiblingBranch) {
        stack._lastSibling = top;
        break;
      }
    }
    const sibling = stack._lastSibling;
    stack._lastSibling = null;

    if (inChoiceOption && indent <= choiceOptionIndent) {
      inChoiceOption = false;
      choiceOptionIndent = -1;
    }
    if (trimmed.startsWith('#') || /^\*selectable_if\b/.test(trimmed)) {
      inChoiceOption = true;
      choiceOptionIndent = indent;
      nextIgnored = false;
      continue;
    }

    const modMatch = /^\*(?:temp|set)\s+([a-zA-Z0-9_]+)\s+.*?\bmodulo\s+(\d+)/.exec(trimmed);
    if (modMatch) {
      poolSizes.set(modMatch[1], parseInt(modMatch[2], 10));
      nextIgnored = false;
      continue;
    }
    const randMatch = /^\*rand\s+([a-zA-Z0-9_]+)\s+(\d+)\s+(\d+)/.exec(trimmed);
    if (randMatch) {
      const lo = parseInt(randMatch[2], 10);
      const hi = parseInt(randMatch[3], 10);
      if (hi >= lo) poolSizes.set(randMatch[1], hi - lo + 1);
      nextIgnored = false;
      continue;
    }

    if (trimmed.startsWith('*if ') || trimmed.startsWith('*elseif ') || trimmed === '*else') {
      const cond = trimmed === '*else' ? '' : trimmed.replace(/^\*(?:else)?if\s+/, '');
      const parentOneTime = stack.some((b) => b.oneTime);
      const parentIgnored = stack.some((b) => b.ignored);
      let oneTime = parentOneTime || isOneTimeCond(cond);
      if (trimmed === '*else' && sibling && sibling.directOneTime) {
        oneTime = parentOneTime;
      }

      let matchedPoolSize = 0;
      for (const [v, sz] of poolSizes.entries()) {
        if (new RegExp(`\\b${v}\\b`).test(cond)) {
          matchedPoolSize = sz;
          break;
        }
      }

      let kind = 'other';
      let poolSize = 0;
      let condLabel = cond;
      const isClosing = isClosingHoursCond(cond);
      const isEmptyStreet = /street_life\s*=\s*"empty"/.test(cond);
      const isDayOfWeekOnly = (/day_of_week\s*=/.test(cond) && !/time_period/.test(cond))
        || (trimmed === '*else' && sibling && sibling.isDayOfWeekOnly);

      if (matchedPoolSize > 0) {
        kind = 'pool';
        poolSize = matchedPoolSize;
        for (const anc of stack) anc.hasRotationChild = true;
      } else if (trimmed === '*else' && sibling && sibling.kind === 'pool') {
        kind = 'pool';
        poolSize = sibling.poolSize;
        for (const anc of stack) anc.hasRotationChild = true;
      } else if (isRepeatableTimeCond(cond)) {
        kind = 'time';
      } else if (trimmed === '*else' && sibling && sibling.kind === 'time') {
        kind = 'time';
        condLabel = 'else (default time/street)';
      }

      if (/\b(campaign_day|modulo)\b/.test(cond)) {
        for (const anc of stack) anc.hasRotationChild = true;
      }

      const directNotMet = /\bnot\s*\(\s*met_[a-z0-9_]+\s*\)/i.test(cond);
      const isRepeatVisit = !inChoiceOption && !parentOneTime && !oneTime && Boolean(sibling && (sibling.directNotMet || sibling.isRepeatVisit));

      stack.push({
        indent,
        kind,
        poolSize,
        condLabel: condLabel.slice(0, 40),
        oneTime,
        directOneTime: isOneTimeCond(cond),
        directNotMet,
        isRepeatVisit,
        isClosing,
        inClosedLabel,
        isEmptyStreet,
        isDayOfWeekOnly,
        inChoice: inChoiceOption,
        hasRotationChild: false,
        hasGotoScene: false,
        ignored: parentIgnored || nextIgnored,
        proseLines: [],
        startLine: lineNum
      });
      nextIgnored = false;
      continue;
    }

    if (trimmed.startsWith('*goto_scene ')) {
      if (stack.length > 0) stack[stack.length - 1].hasGotoScene = true;
      nextIgnored = false;
      continue;
    }

    if (trimmed.startsWith('*')) {
      nextIgnored = false;
      continue;
    }

    if (stack.length > 0) {
      const cur = stack[stack.length - 1];
      if (!cur.oneTime && !cur.ignored && (inChoiceOption === cur.inChoice) && (cur.kind === 'time' || cur.kind === 'pool' || cur.isRepeatVisit)) {
        cur.proseLines.push({ line: lineNum, text: trimmed, ignored: nextIgnored });
      }
    }
    nextIgnored = false;
  }

  while (stack.length) flushBlock(stack.pop());
  return findings;
}

const files = collectFiles(target);
const all = [];
for (const f of files) {
  all.push(...lintFile(f));
}

console.log(`Scanned ${files.length} file(s).`);
if (all.length === 0) {
  console.log('No animatronic dialogue or unrotated daily micro-event loops detected.');
} else {
  const byRule = {};
  for (const f of all) byRule[f.rule] = (byRule[f.rule] || 0) + 1;
  console.log(`\n${all.length} animatronic loop warning(s):\n`);
  for (const f of all) {
    console.log(`  ${f.file}:${f.line} [${f.rule}] ${f.msg}`);
  }
  console.log('\nBy rule: ' + Object.entries(byRule).map(([k, v]) => `${k} ${v}`).join(', '));
}
process.exit(0);
