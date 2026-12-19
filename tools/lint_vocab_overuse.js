#!/usr/bin/env node
/*
 * lint_vocab_overuse.js — catches the vocabulary-repetition half of Section 6
 * ("Vary Vocabulary Across Adjacent Text") that no other tool checks.
 * lint_prose_tics.js greps for specific *fixed phrases* Section 8 names by
 * pattern; this instead measures word *frequency*, which is what actually
 * catches an AI writer's reflexive habit of leaning on the same handful of
 * favorite verbs/adjectives/sensory words across a whole game's worth of
 * prose, one scene at a time, without ever noticing it in any single scene.
 *
 * Reports:
 *   1. TREND & BASELINE ALERTS — flags words that spiked (+25%+) or newly entered
 *      the top overuse tier compared to tools/vocab_baseline.json.
 *   2. GLOBAL OVERUSE — every non-stopword, non-proper-noun word ranked by
 *      raw count with per-1000-word rates.
 *   3. TIGHT CLUSTERS — words appearing 2+ times within clusterWindow lines
 *      with repetition warnings.
 *   4. RESTRICTED WORDS — hand-maintained list of words kept rare on purpose.
 *   5. WORD GROUPS — combined frequency of hand-defined synonym clusters.
 *
 * Baseline Commands:
 *   node tools/lint_vocab_overuse.js --update-baseline
 *
 * Usage:
 *   node tools/lint_vocab_overuse.js [path] [top=40] [minCount=5]
 *                                    [clusterWindow=8] [--update-baseline]
 *
 * Report-only: always exits 0.
 */

const fs = require('fs');
const path = require('path');

const BASELINE_FILE = path.resolve(__dirname, 'vocab_baseline.json');

// Trade and period jargon kept rare on purpose (see "Plain Word First" in
// quest/QUEST_DESIGN_RULES.md and narrative_guidelines.md section 4). Tokens split on hyphens, so
// "cross-peen" is counted as "peen". A limit of 0 means the plain word replaced it everywhere.
const RESTRICTED_WORDS = [
  { word: 'flume', maxUses: 10 },
  { word: 'flumes', maxUses: 3 },
  { word: 'sluice', maxUses: 5 },
  { word: 'sluices', maxUses: 2 },
  { word: 'windlass', maxUses: 0 },
  { word: 'windlasses', maxUses: 0 },
  { word: 'hogshead', maxUses: 0 },
  { word: 'hogsheads', maxUses: 0 },
  { word: 'ashlar', maxUses: 0 },
  { word: 'portcullis', maxUses: 0 },
  { word: 'chirurgeon', maxUses: 0 },
  { word: 'chirurgeons', maxUses: 0 },
  { word: 'cranequin', maxUses: 0 },
  { word: 'cranequins', maxUses: 0 },
  { word: 'capstan', maxUses: 1 },
  { word: 'firkin', maxUses: 2 },
  { word: 'peen', maxUses: 1 },
  { word: 'neatsfoot', maxUses: 1 },
  { word: 'dubbin', maxUses: 1 },
  // Dredge-End texture pass: words that stacked up in one paragraph and made the district read as
  // one long puddle. "mud", "silt" and "damp" are left alone on purpose because the Black Sinks
  // marsh chapters use them honestly; these four are almost entirely Dredge-End wording.
  { word: 'sludge', maxUses: 4 },
  { word: 'brackish', maxUses: 2 },
  { word: 'stagnant', maxUses: 2 },
  { word: 'waterlogged', maxUses: 2 },
  // Everyday words that turned into crutches. Limits sit below today's counts on purpose, so each
  // run lists every use for review. "register" is mostly the Grey Waterway Toll Register item and
  // the parish register; "ledger" should be a real book a character handles, not a figure of speech;
  // "tally" / "tallies" / "tallied" must be justified to the user if no everyday modern word (count, total, score, list, mark) can replace it.
  { word: 'ledger', maxUses: 20 },
  { word: 'ledgers', maxUses: 5 },
  { word: 'register', maxUses: 15 },
  { word: 'tally', maxUses: 0 },
  { word: 'tallies', maxUses: 0 },
  { word: 'tallied', maxUses: 0 },
  // Reserve "seal" for actual wax-and-signet authority (see NARRATIVE_GUIDELINES.md §4).
  // Use concrete words for marks (stamp, signet, crest), closures (bolted, pitched, stoppered,
  // spiked shut), papers (folded, tied, witnessed), deals (bind, strike, close), and magic (ward, sigil).
  { word: 'seal', maxUses: 2 },
  { word: 'seals', maxUses: 1 },
  { word: 'sealed', maxUses: 2 },
  { word: 'sealing', maxUses: 1 },
  // Don't default to "clerk" for every desk, market, or barge worker (see NARRATIVE_GUIDELINES.md §4).
  // Use role-specific words (registrar, recorder, scribe, teller, cashier, bookkeeper, usher,
  // bailiff, weighman, purser, wharfinger, paymaster) or cut the word (pronouns, "the counter",
  // "the desk", ambient action).
  { word: 'clerk', maxUses: 2 },
  { word: 'clerks', maxUses: 1 },
  { word: 'clerical', maxUses: 1 },
];

const WORD_GROUPS = [
  { name: 'written-record', words: ['ledger', 'tally', 'slate', 'register', 'chart', 'log', 'roster', 'tablet', 'dossier', 'manifest'] },
  { name: 'seal-cluster', words: ['seal', 'seals', 'sealed', 'sealing'] },
  { name: 'clerk-cluster', words: ['clerk', 'clerks', 'clerical'] },
];

let target = path.resolve(__dirname, '..', 'web', 'mygame', 'scenes');
let top = 40;
let minCount = 5;
let clusterWindow = 8;
let clusterMin = 4; // Only show tight clusters with > 3 uses (4+)
let updateBaseline = false;
let warnOnly = false;

const MIN_WORDS_FOR_RATE = 800;
const CRUTCH_RATE_LIMIT = 2.0;
const WATCH_RATE_LIMIT = 3.0;
const OVER_RATE_LIMIT = 5.0;

for (const arg of process.argv.slice(2)) {
  if (arg === '--update-baseline') {
    updateBaseline = true;
    continue;
  }
  const [name, value] = arg.split('=');
  if (name === 'top') top = Number(value);
  else if (name === 'minCount') minCount = Number(value);
  else if (name === 'clusterWindow') clusterWindow = Number(value);
  else if (name === 'clusterMin') clusterMin = Number(value);
  else if (name === 'warnOnly') warnOnly = value === 'true' || value === '1';
  else if (!arg.startsWith('--')) target = path.resolve(arg);
}

const { collectSceneFiles } = require('./lib/collect_scene_files');
function collectScenes(targetPath) {
  return collectSceneFiles(targetPath, ['.txt', '.md']);
}

const BOLD_BANNER_SPAN = /\[b\][\s\S]*?\[\/b\]/gi;
const BRACKET_SPAN = /\[[^\[\]]*\]/g;
const INTERP_SPAN = /\$\{[^}]*\}/g;
const MULTIREPLACE_SPAN = /@\{[^{}]*\}/g;
const WORD_RE = /[A-Za-z']+/g;

const STOPWORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'nor', 'so', 'yet', 'for',
  'to', 'of', 'in', 'on', 'at', 'by', 'with', 'as', 'from', 'into', 'onto',
  'about', 'against', 'between', 'through', 'during', 'before', 'after',
  'above', 'below', 'under', 'over', 'out', 'off', 'up', 'down', 'again',
  'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them',
  'my', 'your', 'his', 'its', 'our', 'their', 'mine', 'yours', 'hers', 'ours', 'theirs',
  'this', 'that', 'these', 'those',
  'is', 'am', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'having',
  'do', 'does', 'did', 'doing',
  'will', 'would', 'shall', 'should', 'can', 'could', 'may', 'might', 'must',
  'not', "n't", 'no', 'nor',
  'if', 'then', 'than', 'because', 'while', 'when', 'where', 'which', 'who',
  'whom', 'whose', 'what', 'why', 'how',
  'all', 'any', 'both', 'each', 'few', 'more', 'most', 'other', 'some', 'such',
  'only', 'own', 'same', 'too', 'very', 'just', 'still', 'even',
  'there', 'here', 'now', 'once',
  "i'm", "i've", "i'll", "i'd", "you're", "you've", "you'll", "you'd",
  "he's", "she's", "it's", "we're", "we've", "we'll", "they're", "they've", "they'll",
  "that's", "there's", "here's", "what's", "who's", "where's", "how's",
  "don't", "doesn't", "didn't", "won't", "wouldn't", "can't", "couldn't", "shouldn't",
  "isn't", "aren't", "wasn't", "weren't", "haven't", "hasn't", "hadn't", "let's",
  'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
]);

// Descriptive/manner crutches that stand out faster than plain nouns (warn at >= 2.0/1000 words).
const CRUTCH_WORDS = new Set([
  'dark', 'narrow', 'sharp', 'quiet', 'quietly', 'slow', 'slowly', 'suddenly',
  'slightly', 'faint', 'faintly', 'tight', 'tightly', 'cold', 'coldly',
  'glances', 'glance', 'glanced', 'murmurs', 'murmur', 'murmured',
  'mutters', 'mutter', 'muttered', 'nods', 'nod', 'nodded',
  'shrugs', 'shrug', 'shrugged', 'sighs', 'sigh', 'sighed',
  'grimly', 'flatly', 'softly', 'simply', 'almost',
]);

function isBlank(line) {
  return line.trim() === '';
}

function stripNonProse(line) {
  return line
    .replace(BOLD_BANNER_SPAN, ' ')
    .replace(MULTIREPLACE_SPAN, ' ')
    .replace(BRACKET_SPAN, ' ')
    .replace(INTERP_SPAN, ' ');
}

const files = collectScenes(target);
const stats = new Map();
let totalWords = 0;

for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    if (isBlank(raw)) continue;
    const trimmed = raw.trim();
    if (/^\*/.test(trimmed)) continue;

    const prose = stripNonProse(trimmed);
    let m;
    WORD_RE.lastIndex = 0;
    while ((m = WORD_RE.exec(prose))) {
      const token = m[0];
      if (token.length <= 2) continue;
      totalWords++;
      const lower = token.toLowerCase();
      if (!stats.has(lower)) {
        stats.set(lower, { total: 0, lowercaseCount: 0, byFile: new Map() });
      }
      const entry = stats.get(lower);
      entry.total++;
      if (token[0] === token[0].toLowerCase()) entry.lowercaseCount++;
      if (!entry.byFile.has(file)) entry.byFile.set(file, []);
      entry.byFile.get(file).push(i + 1);
    }
  }
}

const candidates = [];
for (const [word, entry] of stats) {
  if (STOPWORDS.has(word)) continue;
  if (entry.total < minCount) continue;
  if (entry.lowercaseCount / entry.total < 0.5) continue;
  candidates.push({ word, ...entry });
}
candidates.sort((a, b) => b.total - a.total);

// --- Baseline & Trend Analysis --------------------------------------------
let baseline = {};
if (fs.existsSync(BASELINE_FILE)) {
  try {
    baseline = JSON.parse(fs.readFileSync(BASELINE_FILE, 'utf8'));
  } catch (e) {
    baseline = {};
  }
}

const trendAlerts = [];
if (Object.keys(baseline).length > 0) {
  for (const c of candidates.slice(0, top)) {
    const baseCount = baseline.counts ? baseline.counts[c.word] : null;
    if (baseCount === undefined || baseCount === null) {
      if (c.total >= 30) {
        trendAlerts.push({
          type: 'NEW_TOP',
          word: c.word,
          current: c.total,
          rate: ((c.total / totalWords) * 1000).toFixed(2),
        });
      }
    } else if (baseCount > 0) {
      const deltaPercent = Math.round(((c.total - baseCount) / baseCount) * 100);
      if (deltaPercent >= 25 && c.total - baseCount >= 8) {
        trendAlerts.push({
          type: 'SPIKE',
          word: c.word,
          previous: baseCount,
          current: c.total,
          deltaPercent,
        });
      }
    }
  }
}

// Auto-create or explicitly update baseline
if (updateBaseline || !fs.existsSync(BASELINE_FILE)) {
  const currentCounts = {};
  for (const c of candidates) {
    currentCounts[c.word] = c.total;
  }
  const snapshot = {
    updatedAt: new Date().toISOString(),
    totalWords,
    counts: currentCounts,
  };
  fs.writeFileSync(BASELINE_FILE, JSON.stringify(snapshot, null, 2), 'utf8');
}

console.log(`Scanned ${files.length} file(s), ${totalWords} word(s) of prose.\n`);

// --- Report 1: Trends & Spikes --------------------------------------------
if (trendAlerts.length > 0) {
  console.log(`📈 TREND & BASELINE ALERTS (${trendAlerts.length} detected against baseline):\n`);
  for (const t of trendAlerts) {
    if (t.type === 'SPIKE') {
      console.log(`  🚨 [SPIKE +${t.deltaPercent}%] "${t.word}" increased from ${t.previous} → ${t.current} uses.`);
    } else if (t.type === 'NEW_TOP') {
      console.log(`  ✨ [NEW TOP CRUTCH] "${t.word}" reached top overuse tier (${t.current} uses, ${t.rate}/1000 words).`);
    }
  }
  console.log('');
}

// --- Report 2: global overuse ------------------------------------------
function rateTag(word, rateNum) {
  if (totalWords < MIN_WORDS_FOR_RATE) return '';
  if (CRUTCH_WORDS.has(word) && rateNum >= CRUTCH_RATE_LIMIT) {
    return `  [CRUTCH OVER >=${CRUTCH_RATE_LIMIT}]`;
  }
  if (rateNum >= OVER_RATE_LIMIT) return `  [OVER >=${OVER_RATE_LIMIT}]`;
  if (rateNum >= WATCH_RATE_LIMIT) return `  [WATCH >=${WATCH_RATE_LIMIT}]`;
  return '';
}

const displayedCandidates = warnOnly
  ? candidates.filter((c) => rateTag(c.word, (c.total / totalWords) * 1000) !== '')
  : candidates.slice(0, top);

const overOrCrutchCount = displayedCandidates.filter((c) => {
  const tag = rateTag(c.word, (c.total / totalWords) * 1000);
  return tag.includes('[OVER') || tag.includes('[CRUTCH');
}).length;

if (warnOnly) {
  console.log(`GLOBAL OVERUSE WARNINGS (${displayedCandidates.length} flagged; min ${MIN_WORDS_FOR_RATE} words):\n`);
} else {
  console.log(`GLOBAL OVERUSE — top ${Math.min(top, candidates.length)} word(s) with ${minCount}+ uses, ranked by count:\n`);
}
if (overOrCrutchCount > 0) {
  console.log(`  NOTICE: The user requested that [OVER >=${OVER_RATE_LIMIT}] and [CRUTCH OVER >=${CRUTCH_RATE_LIMIT}] warnings be fixed by varying vocabulary rather than ignored. ([WATCH >=${WATCH_RATE_LIMIT}] is advisory for scene-anchor nouns and "says".)\n`);
}

if (displayedCandidates.length === 0 && warnOnly) {
  console.log('  No global rate warnings (all words under thresholds).');
} else {
  for (const c of displayedCandidates) {
    const rateNum = (c.total / totalWords) * 1000;
    const rate = rateNum.toFixed(2);
    const tag = rateTag(c.word, rateNum);
    const topFiles = [...c.byFile.entries()]
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, 3)
      .map(([f, lines]) => `${path.basename(f)} (${lines.length})`)
      .join(', ');

    console.log(`  ${c.word.padEnd(18)} ${String(c.total).padStart(4)}  (${rate}/1000 words)  ${topFiles}${tag}`);
  }
}

// --- Report 3: tight clusters --------------------------------------------
const clusters = [];
for (const [word, entry] of stats) {
  if (STOPWORDS.has(word)) continue;
  if (entry.lowercaseCount / entry.total < 0.5) continue;
  for (const [file, lineNums] of entry.byFile) {
    const sorted = [...lineNums].sort((a, b) => a - b);
    let runLines = [sorted[0]];
    for (let i = 1; i < sorted.length; i++) {
      if (sorted[i] - sorted[i - 1] <= clusterWindow) {
        runLines.push(sorted[i]);
      } else {
        if (runLines.length >= clusterMin) clusters.push({ word, file, lines: runLines });
        runLines = [sorted[i]];
      }
    }
    if (runLines.length >= clusterMin) clusters.push({ word, file, lines: runLines });
  }
}
clusters.sort((a, b) => b.lines.length - a.lines.length);

console.log(`\nTIGHT CLUSTERS — same word used >3 times (${clusterMin}+) within ${clusterWindow} lines, same file (${clusters.length} found):\n`);
if (clusters.length > 0) {
  console.log('  NOTICE: The user requested that repetition-echo clusters be fixed by varying adjacent wording rather than ignored.\n');
}
for (const c of clusters.slice(0, top)) {
  console.log(`  ${path.relative(process.cwd(), c.file)}:${c.lines.join(',')} "${c.word}" (${c.lines.length}x) [WARNING: REPETITION ECHO]`);
}
if (clusters.length > top) {
  console.log(`  ... and ${clusters.length - top} more (raise top= to see them all)`);
}

// --- Report 4: restricted words -------------------------------------------
if (RESTRICTED_WORDS.length) {
  console.log(`\nRESTRICTED WORDS — configured to stay rare:\n`);
  for (const { word, maxUses } of RESTRICTED_WORDS) {
    const entry = stats.get(word.toLowerCase());
    const total = entry ? entry.total : 0;
    if (total <= maxUses) continue;
    console.log(`  "${word}": ${total} use(s), limit ${maxUses}:`);
    for (const [file, lineNums] of entry.byFile) {
      console.log(`    ${path.relative(process.cwd(), file)}: lines ${lineNums.join(', ')}`);
    }
  }
} else {
  console.log(`\nRESTRICTED WORDS — none configured (edit RESTRICTED_WORDS at the top of this file to add some).`);
}

// --- Report 5: word groups ------------------------------------------------
console.log(`\nWORD GROUPS — combined frequency of hand-defined synonym clusters:\n`);
for (const { name, words } of WORD_GROUPS) {
  let groupTotal = 0;
  const members = [];
  for (const w of words) {
    const entry = stats.get(w.toLowerCase());
    const count = entry ? entry.total : 0;
    groupTotal += count;
    members.push({ word: w, count });
  }
  members.sort((a, b) => b.count - a.count);
  const rate = ((groupTotal / totalWords) * 1000).toFixed(2);
  console.log(`  "${name}": ${groupTotal} combined use(s) (${rate}/1000 words)`);
  for (const m of members) {
    if (m.count > 0) console.log(`    ${m.word.padEnd(14)} ${m.count}`);
  }
}

if (updateBaseline) {
  console.log(`\n[BASELINE UPDATED] Saved current word counts to ${path.relative(process.cwd(), BASELINE_FILE)}.`);
}

process.exit(0);
