#!/usr/bin/env node
/*
 * check_reserved_names.js - every named person in the Lorebook must be in RESERVED (web/mygame/names-data.js), so the
 * name generator never gives a stranger the name of someone the player can already meet.
 *
 * It reads the title of every "people" entry in web/mygame/lorebook-*.js, splits it into words, drops honorifics and
 * small words (Captain, Master, of, the), and checks each remaining word against RESERVED. Nobody has to keep a list:
 * add the person to the Lorebook as usual and run this.
 *
 * Usage:
 *   node tools/check_reserved_names.js         report the missing names; exits 1 if any are missing
 *   node tools/check_reserved_names.js --fix   add the missing names to the end of RESERVED
 *
 * Note: a name that is also in the generator's own lists (Trent, Hale, Reed) drops out of those lists when it is
 * reserved, so some generated names for a given seed change. There are no old saves, so that is fine, but a play script
 * that expects a generated name may need its expected text updated.
 */

const fs = require('fs');
const path = require('path');

const GAME = path.join(__dirname, '..', 'web', 'mygame');
const NAMES = path.join(GAME, 'names-data.js');

// Words in a title that are not part of a name.
const NOT_NAMES = new Set([
  'the', 'of', 'and', 'old', 'young',
  'captain', 'sergeant', 'corporal', 'lieutenant', 'master', 'mistress', 'mother', 'father', 'brother', 'sister',
  'lord', 'lady', 'sir', 'dame', 'baron', 'count', 'countess', 'viscount', 'warlord', 'factor', 'merchant',
  'chief', 'clerk', 'deacon', 'friar', 'prior', 'abbot', 'abbess', 'saint', 'elder', 'taskmaster', 'overseer', 'dockmaster',
  'surgeon', 'veteran', 'mayor', 'reeve', 'bailiff', 'widow', 'head', 'village', 'goodwife', 'goodman', 'cousins'
]);

function readReserved(src) {
  const m = /var RESERVED = (\[[\s\S]*?\]);/.exec(src);
  if (!m) throw new Error('RESERVED not found in names-data.js');
  return { match: m, list: JSON.parse(m[1]) };
}

function lorebookNames() {
  const found = new Map(); // lower-case word -> { word, title, file }
  const files = fs.readdirSync(GAME).filter((f) => /^lorebook-.*\.js$/.test(f)).sort();
  for (const f of files) {
    const text = fs.readFileSync(path.join(GAME, f), 'utf8');
    const re = /category:\s*"people",\s*title:\s*"([^"]+)"/g;
    let r;
    while ((r = re.exec(text))) {
      const title = r[1].replace(/\(.*?\)/g, ' ');
      for (const raw of title.split(/[\s,]+/)) {
        const word = raw.replace(/^[^A-Za-zÀ-ÿ]+|[^A-Za-zÀ-ÿ'-]+$/g, '');
        if (!/^[A-ZÀ-Þ]/.test(word)) continue;
        if (NOT_NAMES.has(word.toLowerCase())) continue;
        if (!found.has(word.toLowerCase())) found.set(word.toLowerCase(), { word, title: r[1], file: f });
      }
    }
  }
  return found;
}

const fix = process.argv.includes('--fix');
const src = fs.readFileSync(NAMES, 'utf8');
const { match, list } = readReserved(src);
const have = new Set(list.map((n) => n.toLowerCase()));
const missing = [...lorebookNames().values()].filter((n) => !have.has(n.word.toLowerCase()));

if (!missing.length) {
  console.log('check_reserved_names: every Lorebook person is in RESERVED (' + list.length + ' names).');
  process.exit(0);
}

if (!fix) {
  console.log('check_reserved_names: ' + missing.length + ' Lorebook name(s) missing from RESERVED:');
  for (const n of missing) console.log('  ' + n.word + '  (' + n.title + ', ' + n.file + ')');
  console.log('Run with --fix to add them.');
  process.exit(1);
}

const added = list.concat(missing.map((n) => n.word));
// Keep the file's layout: the old array text stays as it is and the new names go on one line before the closing bracket.
const oldArray = match[1];
const newArray = oldArray.replace(/\]$/, ',\n    ' + missing.map((n) => JSON.stringify(n.word)).join(', ') + ']');
fs.writeFileSync(NAMES, src.replace(oldArray, newArray));
if (readReserved(fs.readFileSync(NAMES, 'utf8')).list.length !== added.length) throw new Error('RESERVED did not update as expected');
console.log('check_reserved_names: added ' + missing.length + ' name(s) to RESERVED: ' + missing.map((n) => n.word).join(', '));
