#!/usr/bin/env node
/*
 * lint_page_break.js - warns about a *page_break that is probably a dead click.
 *
 * The rule is Resources & Quest/QUEST_DESIGN_RULES.md section 3 (the designer's ruling, 2026-12-22): break for a jump in time or place, a fight, a roll or replay safety, never for an exit, an answer or a short result.
 *
 * Warned:
 *   short   the page that the break ends holds under MIN_WORDS words of prose, and the page after it opens neither a new place (a "◈" title), a fight
 *           (combat) nor a roll (roll_skill_check / roll_save), and the page does not advance the clock or change coin.
 *   folds   the page after it is only a line or two (FOLD_WORDS or fewer) and then a menu: a talk, a view or a small scene that folds back into a hub, a
 *           shop or a room. The menu belongs on the page before (the designer's ruling, 2026-12-29), even when the player has walked back from somewhere.
 *           Not warned: a fight or a roll on the way, a jump in time (an hour or more, or a sleep), or a page that moves coin or items, which needs the
 *           break so that a refresh can't repeat it.
 *   stays   the same, at any length, when the page after it prints the same "◈" title as the last one above the break, with the same picture: the player hasn't gone
 *           anywhere.
 *   button  the button is a bare "Continue…" / "Back…" (or has no text at all, which ChoiceScript shows as "Next").
 *
 * How the page is measured: from the break, the lint reads upward through the lines that can print on the same page, and stops at the page's start (an
 * earlier *page_break, a *choice, a choice option "#", a *goto or a *finish). A page that calls a *gosub, or starts at a *label with no text of its
 * own, is not judged, since its text is printed somewhere else. The combat engine (combat*.txt) and the developer menu (dev_hub.txt) are not read: their breaks are machinery. Text in *if branches above the break is all counted, so a page with
 * branches is measured at its longest and is less likely to be warned. "The page after" is the next few statements below the break, following one *goto
 * to a label in the same file.
 *
 * For "folds" the lint walks forward along every branch, through *goto, *goto_scene and *gosub, and counts the longest one. It warns only when every
 * branch reaches a menu through a label that HUB_REFS or more lines jump to, so a story choice after a break is left alone. ("stays" needs only one branch that reaches
 * a menu: a shop's front page may also turn the player out at closing time.) When both pages advance the clock, the warning says so: one page can only hold one advance_time call.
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
const FOLD_WORDS = 45;
const HUB_REFS = 3;
const SCENES = path.resolve(__dirname, '..', 'web', 'mygame', 'scenes');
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

// A scene file's lines and labels, read once.
const cache = {};
function scene(file) {
  if (cache[file] === undefined) {
    if (!fs.existsSync(file)) cache[file] = null;
    else {
      const L = fs.readFileSync(file, 'utf8').split(/\r?\n/);
      const labels = {};
      L.forEach((l, i) => { const m = /^\s*\*label\s+(\S+)/.exec(l); if (m) labels[m[1].toLowerCase()] = i; });
      cache[file] = { file, L, labels };
    }
  }
  return cache[file];
}

// What a line does that earns a break. "beat": a fight, a roll or a jump in time. "clock": it moves the clock a little. "coin": it moves coin or items.
function effect(t, fx, sc) {
  if (/^\*(gosub|goto|gosub_scene|goto_scene)\b/.test(t) && /combat|roll_|_fight|sleep|rest_/.test(t)) fx.beat = true;
  let m = /^\*set\s+hours_to_pass\s+(.*)$/.exec(t);
  if (m && m[1].trim() !== '0') fx.beat = true;
  m = /^\*set\s+minutes_to_pass\s+(.*)$/.exec(t);
  if (m) { if (/^\d+$/.test(m[1].trim()) && Number(m[1]) < 60) fx.clock = true; else fx.beat = true; }
  if (/currency_|spend_|shop_check|economy|forage|loot|^\*gosub_scene\s+(equipment|items|inventory)|^\*set\s+\(?(gold|silver|copper|hp_current|has_\w+)\b/.test(t)) fx.coin = true;
  // "*set janna_bond + 1" would be added again by a refresh. A *temp starts over with its page, so it's safe.
  m = /^\*set\s+(\w+)\s+[+\-]\s*[\d(]/.exec(t);
  if (m && sc && !sc.L.some((l) => l.trim().startsWith('*temp ' + m[1] + ' ') || l.trim() === '*temp ' + m[1])) fx.coin = true;
  // A helper that is named for the clock ("*gosub time 30").
  if (/^\*gosub(_scene)?\s.*(clock|time)\b/.test(t)) fx.clock = true;
  m = /^\*set\s+scenery_subplace\s+"([^"]+)"/.exec(t);
  if (m) fx.scenery = fx.scenery || m[1];
}
// hub: the way here went through a label that HUB_REFS or more lines jump to. title: the first "◈" title printed.
const join = (a, b) => ({ words: a.words + b.words, beat: a.beat || b.beat, clock: a.clock || b.clock, hub: a.hub || b.hub, title: a.title || b.title, scenery: a.scenery || b.scenery });
const worst = (a, b) => (!a ? b : !b ? a : { ...join(a, b), words: Math.max(a.words, b.words), hub: a.hub && b.hub });
const NONE = () => ({ words: 0, beat: false, clock: false, hub: false, title: '', scenery: '' });
const titleOf = (t) => (/^\[b\]◈\s*(.*?)\s*\[\/b\]/.exec(t) || [])[1] || '';

// How many lines in the game jump to each label, as "file:label".
const refs = {};
walk(SCENES, []).forEach((f) => scene(f).L.forEach((l) => {
  const m = /^\s*\*(goto|goto_scene)\s+(\S+)(?:\s+(\S+))?/.exec(l);
  if (!m) return;
  const key = m[1] === 'goto' ? f + ':' + m[2].toLowerCase() : path.join(SCENES, m[2] + '.txt') + ':' + (m[3] || '').toLowerCase();
  refs[key] = (refs[key] || 0) + 1;
}));

// Walks one block of a scene from line i at indent lvl. Returns what each way out of it has printed: fall (ran off the end), menu (reached a *choice),
// back (*return) and other (anything else, or somewhere the lint can't follow).
function forward(sc, i, lvl, seen) {
  const { L } = sc;
  const out = { fall: null, menu: null, back: null, other: null };
  let cur = NONE();
  const leave = (kind, page) => { out[kind] = worst(out[kind], page); };
  const jump = (to, line) => {
    const key = to && to.file + ':' + line;
    if (!to || line === undefined || seen.includes(key) || seen.length > 14) return { fall: null, menu: null, back: null, other: NONE() };
    return forward(to, line, ind(to.L[line]), seen.concat(key));
  };
  const place = (t) => {
    const p = t.split(/\s+/);
    if (/_scene$/.test(p[0])) {
      const to = scene(path.join(SCENES, p[1] + '.txt'));
      return [to, to ? (p[2] ? to.labels[p[2].toLowerCase()] : 0) : undefined];
    }
    return [sc, sc.labels[(p[1] || '').toLowerCase()]];
  };
  while (i < L.length) {
    const l = L[i];
    if (blank(l)) { i++; continue; }
    const t = l.trim();
    if (ind(l) < lvl) break;
    if (/^\*(if|elseif|else)\b/.test(t) && ind(l) === lvl) {
      // The whole *if chain: every branch starts from the same page, and an *if with no *else can also print nothing.
      let next = null;
      let hasElse = false;
      let first = true;
      while (i < L.length) {
        if (blank(L[i])) { i++; continue; }
        const b = L[i].trim();
        if (ind(L[i]) !== lvl || !(first ? /^\*(if|elseif|else)\b/ : /^\*(elseif|else)\b/).test(b)) break;
        first = false;
        if (/^\*else\b/.test(b)) hasElse = true;
        let j = i + 1;
        while (j < L.length && blank(L[j])) j++;
        if (j < L.length && ind(L[j]) > lvl) {
          const got = forward(sc, j, ind(L[j]), seen);
          ['menu', 'back', 'other'].forEach((k) => { if (got[k]) leave(k, join(cur, got[k])); });
          if (got.fall) next = worst(next, join(cur, got.fall));
        }
        i = j;
        while (i < L.length && (blank(L[i]) || ind(L[i]) > lvl)) i++;
      }
      if (!hasElse) next = worst(next, cur);
      if (!next) return out;
      cur = next;
      continue;
    }
    if (/^\*/.test(t)) {
      effect(t, cur, sc);
      if (/^\*(choice|fake_choice)\b/.test(t)) { leave('menu', cur); return out; }
      if (/^\*return\b/.test(t)) { leave('back', cur); return out; }
      if (/^\*(page_break|finish|ending|redirect_scene)\b/.test(t)) { leave('other', cur); return out; }
      if (/^\*(goto|goto_scene)\b/.test(t)) {
        const [to, line] = place(t);
        const got = jump(to, line);
        const m = to && line !== undefined && /^\s*\*label\s+(\S+)/.exec(to.L[line]);
        if (m && refs[to.file + ':' + m[1].toLowerCase()] >= HUB_REFS) cur.hub = true;
        ['menu', 'back', 'other'].forEach((k) => { if (got[k]) leave(k, join(cur, got[k])); });
        if (got.fall) leave('other', join(cur, got.fall));
        return out;
      }
      // A shared helper in another file (the clock, the shops) prints next to nothing: only a village's own *gosub is read.
      if (/^\*gosub\b/.test(t)) {
        const got = jump(...place(t));
        const got2 = worst(got.back, got.fall);
        if (got.menu) leave('menu', join(cur, got.menu));
        if (got2) cur = join(cur, got2);
      }
      i++;
      continue;
    }
    if (titleOf(t)) cur.title = cur.title || titleOf(t);
    else if (!/^#/.test(t)) cur = join(cur, { ...NONE(), words: words(t) });
    i++;
  }
  leave('fall', cur);
  return out;
}

// The page after the break at line i. A break inside an *if carries on below the whole *if chain when its own block runs out.
function pageAfter(sc, i) {
  const { L } = sc;
  let out = forward(sc, i + 1, ind(L[i]), []);
  let lvl = ind(L[i]);
  let j = i + 1;
  while (out.fall && lvl > 0) {
    while (j < L.length && (blank(L[j]) || ind(L[j]) >= lvl || (/^\*(elseif|else)\b/.test(L[j].trim())))) j++;
    if (j >= L.length || /^#/.test(L[j].trim())) return out;
    const from = out.fall;
    lvl = ind(L[j]);
    const got = forward(sc, j, lvl, []);
    const all = { fall: got.fall && join(from, got.fall), menu: out.menu, back: out.back, other: out.other };
    ['menu', 'back', 'other'].forEach((k) => { if (got[k]) all[k] = worst(all[k], join(from, got[k])); });
    out = all;
  }
  return out;
}

// What happens on the page the break at line i ends, read upward to the page's start. A page that starts at a *label carries on in the lines of the
// file that jump there (it is only excused when all of them pay or fight), and a *gosub is read too, because that is often where the coin is paid.
function endedPage(sc, i, fx = { beat: false, clock: false, coin: false }, seen = []) {
  const { L } = sc;
  let lvl = ind(L[i]);
  for (let j = i - 1; j >= 0; j--) {
    if (blank(L[j])) continue;
    const t = L[j].trim();
    const k = ind(L[j]);
    if (k < lvl && /^\*(if|elseif|else)\b/.test(t)) { lvl = k; continue; }
    if (k < lvl) break;
    if (k === lvl && /^\*label\b/.test(t)) {
      const name = t.split(/\s+/)[1].toLowerCase();
      if (!seen.includes(name) && seen.length < 4) {
        const from = [];
        L.forEach((l, n) => { if (new RegExp('^\\s*\\*goto\\s+' + name + '\\s*$', 'i').test(l)) from.push(endedPage(sc, n, undefined, seen.concat(name))); });
        ['beat', 'coin'].forEach((k) => { if (from.length && from.every((f) => f[k])) fx[k] = true; });
        if (from.some((f) => f.coin)) fx.someCoin = true;
      }
      break;
    }
    if (k === lvl && /^\*(page_break|choice|fake_choice|goto|goto_scene|finish|return)\b/.test(t)) break;
    effect(t, fx, sc);
    const g = /^\*gosub\s+(\S+)/.exec(t);
    const at = g ? sc.labels[g[1].toLowerCase()] : undefined;
    if (at !== undefined) for (let n = at + 1; n < L.length && !/^\*(label|return)\b/.test(L[n]); n++) effect(L[n].trim(), fx, sc);
  }
  return fx;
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
    const sc = scene(file);
    const after = pageAfter(sc, i);
    const ended = endedPage(sc, i);
    let here = '';
    let scenery = '';
    for (let j = i - 1; j >= 0 && !here; j--) {
      here = titleOf(L[j].trim());
      const m2 = /^\s*\*set\s+scenery_subplace\s+"([^"]+)"/.exec(L[j]);
      if (m2) scenery = scenery || m2[1];
    }
    // Back from "THE OVERSEER'S HALL: NOTICE BOARD" to "THE OVERSEER'S HALL" is the same place. On to "DUNMOW HALL: THE MAYOR'S OFFICE" is a new room, and
    // so is a page with another picture.
    const next = after.menu || NONE();
    const samePlace = !!here && (next.title === here || next.title === here.split(':')[0]) && !(scenery && next.scenery && scenery !== next.scenery);
    const folds = after.menu && !after.other && after.menu.hub && after.menu.words <= FOLD_WORDS;
    if ((samePlace || folds) && !after.back && !after.fall && !after.menu.beat && !ended.beat && !ended.coin) {
      total++;
      console.log('WARNING ' + rel + ':' + (i + 1) + (samePlace ? '  stays put: "' : '  folds back: "') + (button || 'Next') + '" leads to ' +
        (samePlace ? 'the same place (' + here + ')' : after.menu.words + ' words') + ' and its menu. Put them on this page' +
        (after.menu.clock && ended.clock ? ' (both pages advance the clock: make it one call)' : '') +
        (ended.someCoin && !ended.coin ? ' (some ways here move coin or items: guard them against a refresh first)' : ''));
      continue;
    }
    const page = pageBefore(L, i);
    if (page.words >= MIN_WORDS || page.busy) continue;
    if (['menu', 'other', 'back', 'fall'].some((k) => after[k] && (after[k].clock || after[k].beat))) continue;
    if (nextIsBeat(L, i, labels, 0)) continue;
    total++;
    console.log('WARNING ' + rel + ':' + (i + 1) + '  short page (' + page.words + ' words) before "' + (button || 'Next') + '": merge it with the next page unless it is a beat');
  }
});
console.log('lint_page_break: ' + (total ? total + ' warning(s). Read each page; keep a true beat with *comment page-break: ok <why> (QUEST_DESIGN_RULES.md section 3)' : 'no likely dead clicks'));
