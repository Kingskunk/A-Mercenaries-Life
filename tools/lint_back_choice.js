#!/usr/bin/env node
/*
 * lint_back_choice.js - finds a *choice that offers ONE option whose only job is to go somewhere else (a "Back" button).
 *
 * The user's rule (2026-11-29, after the Fleecefold and the Quarry Yard): an answer, a look-around, a finished talk or a shut-place notice never ends in a
 * one-option *choice ("Step back from the platform.", "Return to the village lane.") that only jumps away. It is a dead click, and it usually jumps to the top
 * of the place, which reprints the description and charges the walk-in again. Write the text, a blank line, then the *goto, so the menu it returns to appears
 * under the text on the same page. The pattern is in Resources & Quest/CONTENT_WORKFLOW.md section 1.2, "Returning to a menu", and section 4.2.
 *
 * Flagged: a *choice whose options (hidden Town card copies, "⇥ [pvgo:...]", are not counted) number exactly one, and that option's body is nothing but an
 * optional *set shop_open "" and a *goto / *goto_scene. Options inside *if / *elseif / *else count, so a choice with a gated option and a Back is not flagged.
 * A deliberate one-option forward step that should stay (rare: a story beat the player must click through) can carry the comment
 *   *comment back-choice: ok <why>
 * on the line directly above its *choice; the lint then leaves it alone.
 *
 * Usage: node tools/lint_back_choice.js [path]      (a file or a directory; default web/mygame/scenes/)
 * Every finding is an ERROR: fix it immediately. Exits 1 when anything is found, 0 otherwise.
 */
const fs = require('fs');
const path = require('path');

const target = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(__dirname, '..', 'web', 'mygame', 'scenes');

function walk(p, out) {
  const st = fs.statSync(p);
  if (st.isDirectory()) fs.readdirSync(p).forEach((f) => walk(path.join(p, f), out));
  else if (p.endsWith('.txt') && path.basename(p) !== 'startup.txt' && !p.includes(path.sep + 'startup_parts' + path.sep)) out.push(p);
  return out;
}
const ind = (l) => l.length - l.replace(/^\s+/, '').length;
const blank = (l) => l.trim() === '';
const isComment = (l) => /^\s*\*comment\b/.test(l);

// The options of the *choice at line i: [{ line, body: [lines] }], hidden copies left out.
function optionsOf(L, i) {
  const base = ind(L[i]);
  let end = i + 1;
  while (end < L.length && (blank(L[end]) || ind(L[end]) > base)) end++;
  const opts = [];
  let cur = null;
  for (let j = i + 1; j < end; j++) {
    const l = L[j];
    if (blank(l)) { if (cur) cur.body.push(l); continue; }
    if (cur && ind(l) > cur.indent) { cur.body.push(l); continue; }
    cur = null;
    const t = l.trim();
    // An option line: "# text", "*selectable_if (...) # text", "*hide_reuse # text", or a one-line conditional "*if (...) # text".
    if (t.startsWith('#') || /^\*(selectable_if|if|elseif)\b.*\)\s*#/.test(t) || /^\*(hide|disable)_reuse\s+#/.test(t)) {
      cur = { line: j, indent: ind(l), text: t, body: [] };
      if (!t.includes('⇥')) opts.push(cur);
    }
    // *if / *elseif / *else / *comment lines inside a choice are structure, not options
  }
  return { opts, end };
}

function onlyJumps(body) {
  const stmts = body.filter((l) => !blank(l) && !isComment(l)).map((l) => l.trim());
  if (!stmts.length) return false;
  const last = stmts[stmts.length - 1];
  if (!/^\*goto(_scene)?\s/.test(last)) return false;
  return stmts.slice(0, -1).every((s) => s === '*set shop_open ""');
}

let total = 0;
walk(target, []).forEach((file) => {
  const L = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  for (let i = 0; i < L.length; i++) {
    if (L[i].trim() !== '*choice') continue;
    let k = i - 1;
    while (k >= 0 && blank(L[k])) k--;
    if (k >= 0 && /^\s*\*comment\s+back-choice:\s*ok\b/.test(L[k])) continue;
    const { opts, end } = optionsOf(L, i);
    // Options written by a generator (a GEN block other than the Town card's place_steps copies) are unknown here, so the choice is not judged.
    if (L.slice(i + 1, end).some((l) => /\*comment GEN:BEGIN (?!place_steps)/.test(l))) continue;
    if (opts.length !== 1 || !onlyJumps(opts[0].body)) continue;
    total++;
    const rel = path.relative(path.resolve(__dirname, '..'), file);
    const jump = opts[0].body.filter((l) => /^\s*\*goto/.test(l)).pop().trim();
    console.log('ERROR ' + rel + ':' + (i + 1) + '  one-option back choice "' + opts[0].text.replace(/^#\s*/, '') + '" -> ' + jump);
  }
});
if (total) {
  console.log('lint_back_choice: ' + total + ' one-option back choice(s). FIX IMMEDIATELY: write the text, a blank line, then the *goto, so the menu follows on the same page');
  console.log('  (CONTENT_WORKFLOW.md 1.2 "Returning to a menu"). Point the *goto at the place\'s menu label, never its entry label.');
  process.exit(1);
}
console.log('lint_back_choice: no one-option back choices');
