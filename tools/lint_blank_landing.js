#!/usr/bin/env node
/*
 * Detect silent choice jumps and page breaks that land on a bare choice.
 * Count conditional prose only when every arm of a complete chain prints.
 * This is a static check, so unresolved targets, delegated narration and
 * complex control flow still need scripted playthroughs.
 *
 * node tools/lint_blank_landing.js [path] [maxScan=50]  Full advisory report.
 * node tools/lint_blank_landing.js --check [scene-root]  Compilation check.
 */

const fs = require('fs');
const path = require('path');
const { collectSceneFiles, collectSceneRelativePaths } = require('./lib/collect_scene_files');

const defaultRoot = path.resolve(__dirname, '..', 'web', 'mygame', 'scenes');
let target = defaultRoot;
let maxScan = 50;
for (const arg of process.argv.slice(2)) {
  if (arg === '--check') continue;
  const scanMatch = /^maxScan=(\d+)$/.exec(arg);
  if (scanMatch) {
    maxScan = parseInt(scanMatch[1], 10);
  } else {
    target = path.resolve(arg);
  }
}

function isBlank(line) {
  return line.trim() === '';
}

const checking = process.argv.includes('--check');
const scenesRoot = checking ? target : defaultRoot;

const BRACKET_SPAN = /\[[^\[\]]*\]/g;
const DELEGATED_LINE = /^\$\{[\w.]+\}$/;
const PAGE_BREAK = /^\s*\*page_break\b/;
const COMMENT_LINE = /^\s*\*comment\b/;
const CHOICE_LINE = /^\s*\*(choice|fake_choice)\b/;
const LABEL_DEF = /^\*label\s+([A-Za-z0-9_]+)/;
const GOTO_LINE = /^\s*\*goto\s+([A-Za-z0-9_]+)/;
// Scene name (group 1) allows "/" (scenes/ subfolder support, 2026-09-30); the label group (2) never does.
const GOTO_SCENE_LINE = /^\s*\*goto_scene\s+([A-Za-z0-9_][\w/]*)(?:\s+([A-Za-z0-9_]+))?/;

// Build a whole-TREE label map (always scenesRoot, not path.dirname(target) -- see lint_gosub_arity.js's
// identical comment for why that would silently narrow to one subfolder now that scenes/ can nest) so
// *goto_scene can resolve into any scene file, not just the one currently being scanned. Keyed by path
// RELATIVE to scenesRoot (e.g. "port_valen/port_valen_dredge_end.txt"), not a bare basename, so two
// same-named files in different subfolders can never collide.
const fileLines = {}; // relative path -> lines[]
const labelIndex = {}; // relative path -> { labelName -> lineIndex }
for (const f of collectSceneRelativePaths(scenesRoot)) {
  const text = fs.readFileSync(path.join(scenesRoot, f), 'utf8');
  const lines = text.split(/\r?\n/);
  fileLines[f] = lines;
  const labels = {};
  lines.forEach((line, idx) => {
    const m = LABEL_DEF.exec(line);
    if (m) labels[m[1]] = idx;
  });
  labelIndex[f] = labels;
}

function resolveGoto(currentFile, labelName) {
  const labels = labelIndex[currentFile];
  if (labels && labelName in labels) return { file: currentFile, line: labels[labelName] };
  return null;
}

function resolveGotoScene(sceneName, labelName) {
  const f = sceneName + '.txt';
  if (!(f in fileLines)) return null;
  if (!labelName) return { file: f, line: 0 };
  const labels = labelIndex[f];
  if (labels && labelName in labels) return { file: f, line: labels[labelName] };
  return null;
}

// Collect every *goto/*goto_scene target reachable in the small window right
// after a *page_break, including inside a simple *if/*else split.
function collectGotoTargets(lines, currentFile, startIdx) {
  const targets = [];
  const base = indentOf(lines[startIdx - 1]);
  let i = startIdx;
  let scanned = 0;
  while (i < lines.length && scanned < 8) {
    const raw = lines[i];
    if (isBlank(raw) || COMMENT_LINE.test(raw)) {
      i++;
      continue;
    }
    if (indentOf(raw) < base) break;
    scanned++;
    const trimmed = raw.trim();
    if (/^\*(if|elseif|else)\b/.test(trimmed)) {
      i++;
      continue; // branch keyword itself carries no target
    }
    const gm = GOTO_LINE.exec(raw);
    if (gm) {
      const resolved = resolveGoto(currentFile, gm[1]);
      if (resolved) targets.push(resolved);
      if (indentOf(raw) === base) break;
      i++;
      continue;
    }
    const gsm = GOTO_SCENE_LINE.exec(raw);
    if (gsm) {
      const resolved = resolveGotoScene(gsm[1], gsm[2]);
      if (resolved) targets.push(resolved);
      if (indentOf(raw) === base) break;
      i++;
      continue;
    }
    if (/^\*set\b/.test(trimmed)) {
      i++;
      continue; // bookkeeping before the goto, keep scanning
    }
    // Hit something else (prose, another command) -- the page_break's own
    // destination is this line itself, not a goto elsewhere.
    break;
  }
  return targets;
}

// Prove a complete if/elseif/else chain, including nested chains. Never use
// option text or prose beyond a transfer as evidence for an empty arm.
function chainPrints(lines, start, limit) {
  const depth = indentOf(lines[start]);
  let arm = start;
  while (arm < limit) {
    let printed = false;
    let end = arm + 1;
    for (; end < limit; end++) {
      const raw = lines[end], s = raw.trim();
      if (!s || COMMENT_LINE.test(raw)) continue;
      if (indentOf(raw) <= depth) break;
      if (printed) continue;
      if (/^\*(choice|fake_choice|goto|goto_scene|gotoref|return|finish|page_break|ending|label)\b|^#/.test(s)) return false;
      if (/^\*if\b/.test(s)) {
        if (!chainPrints(lines, end, limit)) return false;
        printed = true;
      } else if (!s.startsWith('*') && !DELEGATED_LINE.test(s) && s.replace(BRACKET_SPAN, '').trim()) {
        printed = true;
      }
    }
    if (!printed) return false;
    if (/^\s*\*else\b/.test(lines[arm])) return end < limit || limit === lines.length;
    if (end >= limit || indentOf(lines[end]) !== depth || !/^\s*\*(elseif|elsif|else)\b/.test(lines[end])) return false;
    arm = end;
  }
  return false;
}

function helperNarration(file, raw) {
  const call = /^\s*\*gosub(?:_scene\s+([\w/]+))?\s+(\w+)\s*$/.exec(raw);
  if (!call) return false;
  if (call[1]) file = call[1] + '.txt';
  const start = labelIndex[file]?.[call[2]];
  if (start === undefined) return false;
  const lines = fileLines[file];
  const limit = Math.min(lines.length, start + maxScan + 1);
  // Require narration on every path after the last nested call. A nested
  // call may itself have changed pages. Reject early returns and jumps.
  let printed = false;
  for (let i = start + 1; i < limit; i++) {
    const s = lines[i].trim();
    if (!s || COMMENT_LINE.test(s)) continue;
    if (s === '*return' && indentOf(lines[i]) === 0) return printed;
    if (/^\*gosub(_scene)?\b/.test(s)) {
      printed = false;
      continue;
    }
    if (s.startsWith('*') && !/^\*(if|elseif|elsif|else|temp|set|line_break)\b/.test(s)) return false;
    if (indentOf(lines[i]) !== 0) continue;
    if (/^\*if\b/.test(s) && chainPrints(lines, i, limit)) printed = true;
    if (!s.startsWith('*') && !DELEGATED_LINE.test(s) && s.replace(BRACKET_SPAN, '').trim()) printed = true;
  }
  return false;
}

// Look for a bare choice. Keep status banners separate from narrative prose.
function scanLanding(file, startIdx) {
  const lines = fileLines[file];
  let i = startIdx + 1; // skip the *label line itself
  let scanned = 0;
  let sawBanner = false;
  let conditionalProse = false;
  const baseIndent = indentOf(lines[startIdx]);
  while (i < lines.length && scanned < maxScan) {
    const raw = lines[i];
    if (isBlank(raw)) {
      i++;
      continue;
    }
    scanned++;
    const trimmed = raw.trim();
    if (CHOICE_LINE.test(trimmed) && indentOf(raw) <= baseIndent) {
      if (sawBanner) return 'banner-only';
      return conditionalProse ? 'has-prose' : 'blank';
    }
    if (LABEL_DEF.test(raw)) return 'inconclusive';
    if (indentOf(raw) === baseIndent && helperNarration(file, raw)) return 'has-prose';
    if (indentOf(raw) === baseIndent && /^\*if\b/.test(trimmed) &&
        chainPrints(lines, i, Math.min(lines.length, i + maxScan - scanned + 1))) conditionalProse = true;
    if (/^\*/.test(trimmed)) {
      i++;
      continue; // command line, not prose
    }
    // Prose inside a conditional branch might not render on this landing.
    // Complete chains were checked above.
    if (indentOf(raw) > baseIndent) {
      i++;
      continue;
    }
    if (DELEGATED_LINE.test(trimmed)) return 'delegated';
    const stripped = trimmed.replace(BRACKET_SPAN, '').trim();
    if (stripped === '') {
      sawBanner = true; // line was only a [bracket] banner -- real content,
      i++; // just not narrative prose. Keep scanning for actual prose.
      continue;
    }
    return 'has-prose';
  }
  return 'inconclusive';
}

// ---- Player-facing path: which choice option leads to a given line? ----

function indentOf(line) {
  const ws = /^[ \t]*/.exec(line)[0];
  return ws.replace(/\t/g, '    ').length;
}

// Matches a *choice option line, allowing the usual modifiers in front of the
// '#' (e.g. `*if (x) #Text`, `*hide_reuse #Text`, `*selectable_if (x) #Text`).
const OPTION_LINE = /^(?:\*(?:if|selectable_if)\s*\(.*\)\s*)?(?:\*(?:hide_reuse|disable_reuse|allow_reuse)\s+)*#(.*)$/;

function nearestLabelAbove(lines, idx) {
  for (let j = idx; j >= 0; j--) {
    const m = LABEL_DEF.exec(lines[j]);
    if (m) return m[1];
  }
  return null;
}

// Walk upward from `idx` looking for the *choice option whose body contains
// that line. Each step must be less indented than the last, so sibling
// options and unrelated earlier blocks are skipped.
function enclosingOption(lines, idx) {
  let limit = indentOf(lines[idx]);
  for (let j = idx - 1; j >= 0 && limit > 0; j--) {
    if (isBlank(lines[j]) || COMMENT_LINE.test(lines[j])) continue;
    const ind = indentOf(lines[j]);
    if (ind >= limit) continue;
    const trimmed = lines[j].trim();
    const om = OPTION_LINE.exec(trimmed);
    if (om) {
      // The *choice/*fake_choice header is the next less-indented line up.
      // An option can sit inside an *if/*else wrapper, so climb through those.
      let choiceLine = null;
      let optIndent = ind;
      for (let k = j - 1; k >= 0; k--) {
        if (isBlank(lines[k]) || COMMENT_LINE.test(lines[k])) continue;
        const kInd = indentOf(lines[k]);
        if (kInd >= optIndent) continue;
        if (CHOICE_LINE.test(lines[k])) {
          choiceLine = k + 1;
          break;
        }
        if (!/^\s*\*(if|elseif|else)\b/.test(lines[k])) break;
        optIndent = kInd;
      }
      return { text: om[1].trim(), line: j + 1, choiceLine };
    }
    limit = ind; // an enclosing *if/*else block -- keep climbing
  }
  return null;
}

// Every *goto/*gosub/*goto_scene (fallthrough not modeled) that jumps to
// `labelName` in `file`, so a page_break reached by a jump rather than by
// being nested in an option can still be traced back to a player click.
function findCallers(file, labelName) {
  const callers = [];
  const sceneName = file.replace(/\.txt$/, '');
  for (const f of Object.keys(fileLines)) {
    fileLines[f].forEach((raw, idx) => {
      let hit = false;
      if (f === file) {
        const gm = /^\s*\*(?:goto|gosub)\s+([A-Za-z0-9_]+)/.exec(raw);
        hit = !!gm && gm[1] === labelName;
      }
      const sm = /^\s*\*(?:goto_scene|gosub_scene)\s+([\w/]+)\s+([A-Za-z0-9_]+)/.exec(raw);
      if (sm && sm[1] === sceneName && sm[2] === labelName) hit = true;
      if (hit) callers.push({ file: f, idx });
    });
  }
  return callers;
}

// A direct jump from a choice with no prose before it creates a fresh player
// page. If the option prints prose first, that prose keeps the result readable
// even when the target itself is a bare choice.
function silentChoiceJump(lines, idx) {
  const opt = enclosingOption(lines, idx);
  if (!opt) return null;
  for (let i = opt.line; i < idx; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed || COMMENT_LINE.test(lines[i]) || /^\*/.test(trimmed)) continue;
    return null;
  }
  return opt;
}

// Describe the player-facing way into a *page_break: the option text that
// contains it, or -- if it's reached by falling through / jumping to a label
// -- the options that jump to that label.
function describePath(file, idx) {
  const lines = fileLines[file];
  const own = enclosingOption(lines, idx);
  const label = nearestLabelAbove(lines, idx);
  if (own) return { via: [{ file, ...own }], label, direct: true };
  const via = [];
  if (label) {
    for (const c of findCallers(file, label)) {
      const opt = enclosingOption(fileLines[c.file], c.idx);
      via.push(
        opt
          ? { file: c.file, ...opt }
          : { file: c.file, text: null, line: c.idx + 1, choiceLine: null }
      );
    }
  }
  return { via, label, direct: false };
}

function lintFile(basename) {
  const lines = fileLines[basename];
  const blank = [];
  const bannerOnly = [];
  for (let i = 0; i < lines.length; i++) {
    if (!PAGE_BREAK.test(lines[i])) continue;
    const pageBreakLine = i + 1;
    const targets = collectGotoTargets(lines, basename, i + 1);
    for (const t of targets) {
      const verdict = scanLanding(t.file, t.line);
      if (verdict !== 'blank' && verdict !== 'banner-only') continue;
      const labelMatch = LABEL_DEF.exec(fileLines[t.file][t.line]);
      const entry = {
        kind: 'page_break',
        file: basename,
        line: pageBreakLine,
        targetFile: t.file,
        targetLine: t.line + 1,
        targetLabel: labelMatch ? labelMatch[1] : '?',
        path: describePath(basename, i),
      };
      (verdict === 'blank' ? blank : bannerOnly).push(entry);
    }
  }
  // Choice-driven *goto transitions need the same check as *page_break:
  // ChoiceScript renders a direct, otherwise silent jump as a fresh page.
  for (let i = 0; i < lines.length; i++) {
    const silentOption = silentChoiceJump(lines, i);
    if (!silentOption) continue;
    let target = null;
    const gm = GOTO_LINE.exec(lines[i]);
    if (gm) target = resolveGoto(basename, gm[1]);
    const gsm = GOTO_SCENE_LINE.exec(lines[i]);
    if (gsm) target = resolveGotoScene(gsm[1], gsm[2]);
    if (!target) continue;
    const verdict = scanLanding(target.file, target.line);
    if (verdict !== 'blank' && verdict !== 'banner-only') continue;
    const labelMatch = LABEL_DEF.exec(fileLines[target.file][target.line]);
    const entry = {
      kind: 'choice_goto',
      file: basename,
      line: i + 1,
      targetFile: target.file,
      targetLine: target.line + 1,
      targetLabel: labelMatch ? labelMatch[1] : '?',
      path: { via: [{ file: basename, ...silentOption }], label: nearestLabelAbove(lines, i), direct: true },
    };
    (verdict === 'blank' ? blank : bannerOnly).push(entry);
  }
  return { blank, bannerOnly };
}

// Relative to scenesRoot, not a bare basename, to match fileLines/labelIndex's key space (see above).
const files = collectSceneFiles(target).map((f) => path.relative(scenesRoot, f).split(path.sep).join('/'));
let allBlank = [];
let allBannerOnly = [];
for (const f of files) {
  if (!(f in fileLines)) continue; // outside sceneDir, not indexed
  const { blank, bannerOnly } = lintFile(f);
  allBlank = allBlank.concat(blank);
  allBannerOnly = allBannerOnly.concat(bannerOnly);
}

// Restrict exemptions to reviewed controls. A new combat destination still
// gets the same build check as any story menu.
const combatControls = new Set([
  'fight_target_dual_shot', 'fight_target_multi', 'fight_aim_burning_hands',
  'fight_aim_thunderwave', 'fight_use_item'
]);
function advisoryKind(f) {
  if (f.file === 'combat.txt' && f.targetFile === f.file && combatControls.has(f.targetLabel)) return 'combat';
  // These helpers print the result on the same page. Require the actual
  // call immediately before the jump, never exempt the destination itself.
  if (f.kind === 'choice_goto') {
    const lines = fileLines[f.file];
    let j = f.line - 2;
    while (j >= 0 && (isBlank(lines[j]) || COMMENT_LINE.test(lines[j]))) j--;
    if (j >= 0 && indentOf(lines[j]) === indentOf(lines[f.line - 1]) &&
        (helperNarration(f.file, lines[j]) ||
         /^\s*\*gosub_scene (character_progression inn_room_training|dungeon dg_harvest)\b/.test(lines[j]))) return 'helper';
  }
  return null;
}
const combat = [], helpers = [];
allBlank = allBlank.filter(f => {
  const kind = advisoryKind(f);
  if (!kind) return true;
  (kind === 'combat' ? combat : helpers).push(f);
  return false;
});
const advisorySummary = combat.length + ' combat controls, ' + helpers.length + ' narrated helper returns, ' +
  allBannerOnly.length + ' banner-only (advisory).';

function formatEntry(f) {
  const same = f.file === f.targetFile;
  const transition = f.kind === 'choice_goto' ? 'choice *goto' : '*page_break';
  let out = `  ${f.file}:${f.line} ${transition} -> ${same ? '' : f.targetFile + ':'}${f.targetLabel} (${f.targetFile}:${f.targetLine})`;
  const { via, label, direct } = f.path;
  if (via.length === 0) {
    out += `\n      reached by: fall-through${label ? ` from *label ${label}` : ''} (no option or *goto found -- check the lines above)`;
  } else {
    out += `\n      player path${via.length > 1 ? 's' : ''}${!direct && label ? ` (via *label ${label})` : ''}:`;
    for (const v of via) {
      const where = `${v.file}:${v.line}`;
      const choice = v.choiceLine ? `, *choice at ${v.file}:${v.choiceLine}` : '';
      out += v.text !== null
        ? `\n        - option "#${v.text}" (${where}${choice})`
        : `\n        - jumped to from ${where} (not inside a choice option)`;
    }
  }
  return out;
}

// Keep the identity independent of source line shifts. Consume each occurrence
// once, so another route into a known menu still fails the build.
function landingKey(f) {
  const option = enclosingOption(fileLines[f.file], f.line - 1);
  return [f.file, f.path.label, f.kind, option && option.text, f.targetFile, f.targetLabel];
}

if (checking) {
  if (!files.length) throw new Error('No scenes found under ' + scenesRoot);
  const baselinePath = path.join(__dirname, 'blank_landing_baseline.json');
  const known = scenesRoot === defaultRoot
    ? JSON.parse(fs.readFileSync(baselinePath, 'utf8')).map(row => JSON.stringify(row))
    : [];
  const added = allBlank.filter(f => {
    const index = known.indexOf(JSON.stringify(landingKey(f)));
    if (index === -1) return true;
    known.splice(index, 1);
    return false;
  });
  if (added.length) {
    console.error('Compile failed: ' + added.length + ' new blank landing(s). Print return prose or route to a label that displays the destination before its menu.');
    for (const f of added) console.error(formatEntry(f));
  }
  if (known.length) {
    console.error('Remove resolved entries from tools/blank_landing_baseline.json so regressions cannot pass:');
    for (const key of known) console.error(key);
  }
  if (added.length || known.length) process.exit(1);
  console.log('Blank landings: 0 new, ' + allBlank.length + ' tracked in tools/blank_landing_baseline.json. ' + advisorySummary);
  process.exit(0);
}

console.log(`Scanned ${files.length} file(s) for blank page-transition landings.\n`);

console.log(advisorySummary);
for (const group of [combat, helpers]) {
  for (const key of new Set(group.map(f => f.targetFile + ':' + f.targetLabel))) console.log('  ' + key);
}
if (allBlank.length === 0) {
  console.log('No blank landings found.');
} else {
  const destinations = new Set(allBlank.map(f => f.targetFile + ':' + f.targetLabel));
  console.log(`${allBlank.length} BLANK landing candidate(s) at ${destinations.size} destinations. Check conditional text and subroutine output before editing.\n`);
  for (const f of allBlank) console.log(formatEntry(f));
}

if (allBannerOnly.length > 0) {
  console.log(`\n${allBannerOnly.length} BANNER-ONLY landing(s) — the destination shows a [bracket] status banner (HP, stats, etc.) but no narrative prose before its *choice. Often intentional (a dashboard-style hub like combat's round summary) rather than a bug — spot-check, don't treat as a punch list:\n`);
  for (const f of allBannerOnly) console.log(formatEntry(f));
}

process.exit(0);
