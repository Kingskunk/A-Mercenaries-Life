#!/usr/bin/env node
/*
 * lint_page_break.js - warns about a *page_break that is probably a dead click.
 *
 * The rule is Resources & Quest/NARRATIVE_GUIDELINES.md section 13 (the designer's ruling, 2026-12-05): a break is for a beat (a jump in time or place, a
 * fight or a roll coming next, a reveal, a long page, or a page the game needs split), never for an exit, an answer or a short result.
 *
 * Warned:
 *   short   the page that the break ends holds under MIN_WORDS words of prose, and the page after it opens neither a new place (a "◈" title), a fight
 *           (combat) nor a roll (roll_skill_check / roll_save), and the page does not advance the clock or change coin.
 *   button  the button is a bare "Continue…" / "Back…" (or has no text at all, which ChoiceScript shows as "Next").
 *
 * How the page is measured: from the break, the lint reads upward through the lines that can print on the same page, and stops at the page's start (an
 * earlier *page_break, a *choice, a choice option "#", a *goto or a *finish). A page that calls a *gosub, or starts at a *label with no text of its
 * own, is not judged, since its text is printed somewhere else. The combat engine (combat*.txt) and the developer menu (dev_hub.txt) are not read: their breaks are machinery. Text in *if branches above the break is all counted, so a page with
 * branches is measured at its longest and is less likely to be warned. "The page after" is the next few statements below the break, following one *goto
 * to a label in the same file.
 *
 * A break that should stay carries this comment on the line directly above it:
 *   *comment page-break: ok <why>
 *
 * Usage: node tools/lint_page_break.js [path]      (a file or a directory; default web/mygame/scenes/)
 * Every finding is a WARNING: read the page and judge it. Always exits 0.
 */
const fs = require('fs');
const path = require('path');

const MIN_WORDS = 40;
const target = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(__dirname, '..', 'web', 'mygame', 'scenes');

function walk(p, out) {
  const st = fs.statSync(p);
  if (st.isDirectory()) fs.readdirSync(p).forEach((f) => walk(path.join(p, f), out));
  else if (p.endsWith('.txt') && !/^(startup|dev_hub|combat.*)\.txt$/.test(path.basename(p)) && !p.includes(path.sep + 'startup_parts' + path.sep)) out.push(p);
  return out;
}
const ind = (l) => l.length - l.replace(/^\s+/, '').length;
const blank = (l) => l.trim() === '';

// Words a prose line shows: markup and variables dropped, an @{...} counted at its first branch.
function words(t) {
  const s = t
    .replace(/@\{\(?[^)}]*\)?\s*([^|}]*)(\|[^}]*)?\}/g, ' $1 ')
    .replace(/\$!?!?\{[^}]*\}/g, ' x ')
    .replace(/\[\/?[a-z]+\]/gi, ' ');
  return s.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}


// The page the break at line i ends: { words, busy } where busy means the page advances the clock or moves coin, or cannot be measured here: it calls a
// *gosub (text printed elsewhere) or starts at a *label (text printed before the *goto that reached it).
function pageBefore(L, i) {
  let lvl = ind(L[i]);
  let n = 0;
  let busy = false;
  for (let j = i - 1; j >= 0; j--) {
    const l = L[j];
    if (blank(l)) continue;
    const t = l.trim();
    const k = ind(l);
    if (/advance_time|currency_add|currency_spend|spend_consumable|\*set has_|^\*gosub/.test(t)) busy = true;
    if (k < lvl) {
      if (/^#/.test(t) || /^\*(selectable_if|hide_reuse|disable_reuse)\b/.test(t) || /^\*(if|elseif)\b.*\)\s*#/.test(t)) break;
      if (/^\*(if|elseif|else)\b/.test(t)) { lvl = k; continue; }
      break;
    }
    if (k === lvl && /^\*/.test(t)) {
      if (/^\*label\b/.test(t)) { if (!n) busy = true; break; }
      if (/^\*(page_break|choice|fake_choice|goto|goto_scene|finish|ending|return|redirect_scene)\b/.test(t)) break;
      continue;
    }
    if (/^\*/.test(t)) continue;
    if (/^\[b\]◈/.test(t)) continue;
    n += words(t);
  }
  return { words: n, busy };
}

// Whether the page after the break at line i opens a new place, a fight or a roll.
function nextIsBeat(L, i, labels, depth) {
  const base = ind(L[i]);
  let seen = 0;
  for (let j = i + 1; j < L.length && seen < 8; j++) {
    const l = L[j];
    if (blank(l)) continue;
    const t = l.trim();
    if (ind(l) < base) return false;
    if (/^\[b\]◈/.test(t)) return true;
    if (/combat|roll_skill_check|roll_save|roll_check|bounty_fight/.test(t) && /^\*(gosub_scene|goto_scene|gosub|goto)\b/.test(t)) return true;
    if (/^\*goto_scene\b/.test(t)) return true; // another file: almost always a move to another place
    if (/^\*goto\s+(\S+)/.test(t)) {
      const target = labels[t.split(/\s+/)[1]];
      return depth < 1 && target !== undefined ? nextIsBeat(L, target, labels, depth + 1) : false;
    }
    if (/^\*(choice|fake_choice|page_break|finish|ending)\b/.test(t)) return false;
    if (!/^\*/.test(t)) seen++;
  }
  return false;
}

let total = 0;
walk(target, []).forEach((file) => {
  const L = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  const labels = {};
  L.forEach((l, i) => { const m = /^\s*\*label\s+(\S+)/.exec(l); if (m) labels[m[1]] = i; });
  const rel = path.relative(path.resolve(__dirname, '..'), file);
  for (let i = 0; i < L.length; i++) {
    const m = /^\s*\*page_break\b(.*)$/.exec(L[i]);
    if (!m) continue;
    let k = i - 1;
    while (k >= 0 && blank(L[k])) k--;
    if (k >= 0 && /^\s*\*comment\s+page-break:\s*ok\b/.test(L[k])) continue;
    const button = m[1].trim();
    if (!button || /^(continue|back|next)\s*(…|\.\.\.)?$/i.test(button)) {
      total++;
      console.log('WARNING ' + rel + ':' + (i + 1) + '  button "' + (button || '(none: shows Next)') + '": name what the player does next');
    }
    const page = pageBefore(L, i);
    if (page.words >= MIN_WORDS || page.busy) continue;
    if (nextIsBeat(L, i, labels, 0)) continue;
    total++;
    console.log('WARNING ' + rel + ':' + (i + 1) + '  short page (' + page.words + ' words) before "' + (button || 'Next') + '": merge it with the next page unless it is a beat');
  }
});
console.log('lint_page_break: ' + (total ? total + ' warning(s). Read each page; keep a true beat with *comment page-break: ok <why> (NARRATIVE_GUIDELINES.md section 13)' : 'no likely dead clicks'));
