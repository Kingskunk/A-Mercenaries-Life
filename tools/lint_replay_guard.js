#!/usr/bin/env node
/*
 * lint_replay_guard.js - flags a mutation that a page refresh would repeat.
 *
 * A refresh (or a Stats/dossier round trip) replays the current page with no new player action, so every
 * command on it runs again. quest/GAMEPLAY_MECHANICS_RULES.md "Refresh/Replay Safety" is the rule: a bare
 * increment or decrement, or a currency change, must sit inside a guard the replay cannot pass twice. A plain
 * assignment of a constant (`*set janna_bond 10`) is idempotent and is not flagged.
 *
 * What it flags (static, per file):
 *   1. `*set x + N`, `*set x - N`, `*set x * N`, `*set x %+ N`, and the long form `*set x (x + N)`
 *   2. `*gosub_scene economy currency_add` (and any other call listed in MUTATORS below)
 *   ...unless one of these is true:
 *   - an enclosing `*if` / `*elseif` condition mentions `locked` or `page_id` (the page-lock pattern)
 *   - an enclosing `*if` is a one-time test `not(flag)` and its body sets that flag true (but not a first-visit flag, one with seen, met or
 *     visited as a word of its name: web/scene.js turns those off again for a replay, so the page prints its first-visit text again)
 *   - the variable is a `*temp` of the same file (a temp is rebuilt on every replay)
 *   - the variable is given a fresh value earlier under the same `*label` (an accumulator that restarts)
 *   - a `*comment` block directly above the line, above an enclosing `*if`, or above the `*label` it sits under, says `replay-ok` (say why)
 *
 *   3. (2026-12-30) a one-time flag that turns the page into another page: `*if (not(seen))` whose body sets `seen true` and then leaves by
 *      `*page_break`, or by a `*goto` the code after the block does not also reach. Closing the dossier replays the page with the flag already
 *      set, so the scene the block led to is lost (Vane's summons, a saddlebag, Talia's loft). Set the flag on the page after the break, or
 *      let the first visit's own page through as well: `*if ((not(seen)) or (seen_page = page_id))`. Fights are left out (the engine restores
 *      a fight's page), and so are first-visit flags (above) and a `*goto_scene` (the page's start moves into the other file, so a replay begins after the block).
 *
 * What it does not check: `*gosub_scene calendar advance_time` guards itself, for any number of calls on a page with different call ids
 * (calendar.txt, 2026-12-30; before that only the last call was remembered, and nothing here could see it).
 *
 * It cannot see whether a page can really pause between the mutation and the next page, so it over-reports
 * a little rather than miss one. Report-only: always exits 0, like lint_all.js.
 *
 * Usage: node tools/lint_replay_guard.js [path]      (default web/mygame/scenes)
 *        add --summary for per-file counts only
 */

const fs = require('fs');
const path = require('path');
const { collectSceneFiles } = require('./lib/collect_scene_files');

// calls that change persistent state and have no replay guard of their own
const MUTATORS = [
  { start: '*gosub_scene economy currency_add', what: 'currency_add' },
  { start: '*gosub currency_add', what: 'currency_add' },
];

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const summaryOnly = process.argv.includes('--summary');
const target = path.resolve(args[0] || path.join(__dirname, '..', 'web', 'mygame', 'scenes'));

function indentOf(line) {
  return line.length - line.trimStart().length;
}

// First-visit flags (web/scene.js PAGE_FIRST_FLAG, the same pattern): a replay turns them off again, so they guard text and never a mutation.
const FIRST_FLAG = /(^|_)(seen|met|visited)(_|$)/;

const OPS = '+-*/%';

// Returns the name of the variable a `*set` changes relative to its old value, or null.
function relativeSet(t) {
  const parts = t.split(/\s+/);
  if (parts[0] !== '*set' || parts.length < 3) return null;
  const name = parts[1];
  const rest = t.slice(t.indexOf(name) + name.length).trim();
  if (OPS.indexOf(rest.charAt(0)) !== -1 && rest.length > 1 && !/^-\d/.test(rest)) return name; // *set x + 1
  if (rest.charAt(0) === '(' && rest.slice(1).trim().startsWith(name)) {
    const after = rest.slice(1).trim().slice(name.length).trim();
    if (OPS.indexOf(after.charAt(0)) !== -1) return name; // *set x (x + 1)
  }
  return null;
}

function scanFile(file) {
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  const temps = new Set();
  lines.forEach((l) => {
    const m = /^\s*\*temp\s+(\w+)/.exec(l);
    if (m) temps.add(m[1]);
  });
  const findings = [];
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const t = raw.trim();
    if (!t.startsWith('*')) continue;
    const lost = /^combat/.test(path.basename(file)) ? null : lostPage(lines, i);
    if (lost && !replayOk(lines, i)) findings.push({ line: i + 1, what: lost + ' is set on the page it changes', text: t });
    let what = null;
    const varName = relativeSet(t);
    if (varName) {
      what = varName + ' (relative set)';
    } else {
      for (const mu of MUTATORS) if (t.startsWith(mu.start)) { what = mu.what; break; }
    }
    if (!what) continue;
    if (varName && temps.has(varName)) continue;
    if (replayOk(lines, i)) continue;
    if (varName && resetEarlier(lines, i, varName)) continue;
    if (isGuarded(lines, i)) continue;
    findings.push({ line: i + 1, what, text: t });
  }
  return findings;
}

// Rule 3: the *if at i tests not(flag), sets the flag, then takes the player somewhere the rest of the page does not go.
function lostPage(lines, i) {
  const m = /^\*(?:else)?if (.*)$/.exec(lines[i].trim());
  if (!m || /page_id|locked| #/.test(m[1])) return null;   // " #": an option with its condition on the same line, a new page anyway
  const ind = indentOf(lines[i]);
  let flag = '';
  let k = i + 1;
  for (; k < lines.length; k++) {
    if (lines[k].trim() === '') continue;
    if (indentOf(lines[k]) <= ind) break;
    const t = lines[k].trim();
    if (t.startsWith('#') || t.startsWith('*choice')) return null;
    const s = /^\*set (\w+) true$/.exec(t);
    if (s && !FIRST_FLAG.test(s[1]) && new RegExp('not\\(' + s[1] + '\\)').test(m[1])) flag = s[1];
    if (!flag && t.startsWith('*page_break')) return null;
    if (!flag) continue;
    if (t.startsWith('*page_break')) return flag;
    if (t.startsWith('*goto ')) {
      for (let n = k + 1; n < lines.length; n++) {
        const u = lines[n].trim();
        if (u === t || u === '*label ' + t.slice(6)) return null;   // the rest of the page ends up there too
        if (u.startsWith('*label ')) break;
      }
      return flag;
    }
  }
  return null;
}

// A comment block directly above the line, or above any enclosing line, that says replay-ok.
function replayOk(lines, idx) {
  let level = indentOf(lines[idx]);
  let j = idx;
  for (;;) {
    let k = j - 1;
    while (k >= 0 && lines[k].trim().startsWith('*comment')) {
      if (lines[k].indexOf('replay-ok') !== -1) return true;
      k--;
    }
    if (level === 0) return labelOk(lines, idx);
    // climb to the enclosing line
    j = idx;
    let found = -1;
    for (let m = j - 1; m >= 0; m--) {
      if (lines[m].trim() === '') continue;
      if (indentOf(lines[m]) < level) { found = m; break; }
    }
    if (found < 0) return false;
    idx = found;
    level = indentOf(lines[found]);
    j = found;
  }
}

// A replay-ok comment block above the nearest *label above the line covers everything under that label.
function labelOk(lines, idx) {
  for (let k = idx; k >= 0; k--) {
    if (!lines[k].trim().startsWith('*label ')) continue;
    for (let m = k - 1; m >= 0 && lines[m].trim().startsWith('*comment'); m--) {
      if (lines[m].indexOf('replay-ok') !== -1) return true;
    }
    return false;
  }
  return false;
}

// An accumulator: the same label assigns the variable a fresh value first, so a replay rebuilds it from that.
function resetEarlier(lines, idx, name) {
  const head = '*set ' + name + ' ';
  for (let k = idx - 1; k >= 0; k--) {
    const t = lines[k].trim();
    if (t.startsWith('*label ')) return false;
    if (t.startsWith(head)) {
      if (relativeSet(t)) continue;
      return true;
    }
  }
  return false;
}

// Walk up through shallower-indented lines; any enclosing *if/*elseif/*else that is a guard clears the line.
function isGuarded(lines, idx) {
  let level = indentOf(lines[idx]);
  for (let j = idx - 1; j >= 0 && level > 0; j--) {
    const l = lines[j];
    if (l.trim() === '') continue;
    const ind = indentOf(l);
    if (ind >= level) continue;
    level = ind;
    let t = l.trim();
    if (t.startsWith('*else') && !t.startsWith('*elseif')) {
      // the *else of a guarded *if is guarded: find the *if it belongs to, at the same indent
      for (let k = j - 1; k >= 0; k--) {
        if (lines[k].trim() === '') continue;
        const kInd = indentOf(lines[k]);
        if (kInd > ind) continue;
        if (kInd < ind) break;
        const kt = lines[k].trim();
        if (kt.startsWith('*elseif') || kt.startsWith('*if')) {
          t = kt;
          if (kt.startsWith('*if')) break;
        } else break;
      }
    }
    if (t.startsWith('*if') || t.startsWith('*elseif')) {
      if (t.indexOf('locked') !== -1 || t.indexOf('page_id') !== -1) return true;
      if (conditionFlipped(lines, j, t)) return true;
    }
  }
  return false;
}

// A one-time transition: the condition tests a variable that the block itself then assigns a fresh value
// (`*if (stage = "active")` ... `*set stage "done"`, or `*if (not(paid))` ... `*set paid true`), so a replay
// that starts from the finished state does not enter the block again.
function conditionFlipped(lines, j, cond) {
  const ind = indentOf(lines[j]);
  const names = new Set();
  (cond.match(/[A-Za-z_][A-Za-z0-9_]*/g) || []).forEach((n) => names.add(n));
  for (let k = j + 1; k < lines.length; k++) {
    if (lines[k].trim() === '') continue;
    if (indentOf(lines[k]) <= ind) break;
    const t = lines[k].trim();
    if (!t.startsWith('*set ')) continue;
    const name = t.split(' ')[1];
    if (names.has(name) && !relativeSet(t) && !FIRST_FLAG.test(name)) return true;
  }
  return false;
}

const files = collectSceneFiles(target).sort();
let total = 0;
const perFile = [];
for (const f of files) {
  const found = scanFile(f);
  if (!found.length) continue;
  total += found.length;
  const rel = path.relative(process.cwd(), f);
  perFile.push([rel, found.length]);
  if (!summaryOnly) {
    console.log(rel);
    found.forEach((x) => console.log(`  ${x.line}: [${x.what}] ${x.text}`));
  }
}
if (summaryOnly) perFile.sort((a, b) => b[1] - a[1]).forEach(([r, n]) => console.log(String(n).padStart(5), r));
console.log(`\nlint_replay_guard: ${total} unguarded mutation(s) in ${perFile.length} of ${files.length} file(s)`);
