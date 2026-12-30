#!/usr/bin/env node
/*
 * lint_fighter_voices.js (2026-12-30) - runs in tools/lint_all.js. Warns about a person in a fight whose
 * gender is not set in web/mygame/combat-audio.js. An untagged person gets a voice picked from their name,
 * which may not match the prose. It asks the game's own CombatAudio.humanVoices, so creatures never warn.
 *
 * Fix a warning by adding the lower-case display name to `voices` (a unique name) or `sceneVoices` (a role).
 * If the story never says, add the name to UNSPECIFIED below with the reason.
 *
 * Not seen: a name made while the game runs (a bounty target, an arena opponent). Those are tagged in code.
 *
 * Usage: node tools/lint_fighter_voices.js [scene file or folder]
 */
"use strict";
const fs = require("fs");
const path = require("path");

const SCENES = path.join(__dirname, "../web/mygame/scenes");
const SKIP = /^(startup|dev_hub|combat|combat_[a-z]+)$/;
// People whose gender the story leaves open, by scene file. Read every page they appear on before adding one.
const UNSPECIFIED = {
  black_oath_enforcer: ["debtor dice-sharp", "skiff slinger", "canal skimmer"], // "they", and the third job's hijackers
  hall_escort: ["sneak thief"],
  hall_road: ["road-cutter", "second road-cutter"],
  hall_watch: ["sneak thief"],
  hall_writ: ["second friend"],
  no_early_bird: ["wagon hand"],
  port_valen_dredge_end: ["knifeman", "maceman", "hookman", "axeman", "slinger"], // the night ambush: "the one in the road"
  travel_events: ["robber", "second robber"], // the first one's gender is rolled and set in code; the second is never described
};

global.window = global.window || {};
require("../web/mygame/combat-audio");
const catalog = Object.fromEntries(require("./enemy_catalog.json").types.map(t => [t.id, t]));

const read = file => fs.readFileSync(file, "utf8").split(/\r?\n/);
const indent = line => /^\s*/.exec(line)[0].length;
const SET = /^\s*\*set combat_(?:(ally_)?lib_(\d)|(enemy|ally)(\d?)_name_override|(ally_)?wave(\d)_(type|name)) "([^"]*)"/;

// The fight templates in combat.txt: label -> its lines, up to the next label.
const templates = {};
let open = "";
for (const line of read(path.join(SCENES, "combat.txt"))) {
  const m = /^\*label (\w+)/.exec(line);
  if (m) open = m[1];
  if (/^fight_/.test(open)) (templates[open] = templates[open] || []).push(line);
}

// Every name each slot can carry in one fight, with the enemy type it goes with.
function fighters(lines) {
  const slots = {};
  lines.forEach(({text, at}, i) => {
    const m = SET.exec(text);
    if (!m) return;
    const wave = m[6], side = m[1] || m[3] === "ally" || m[5] ? "ally" : "enemy";
    const key = side + (wave ? "wave" + wave : m[2] || m[4] || "1");
    const slot = slots[key] = slots[key] || {side, entries: []};
    const isType = m[2] || m[7] === "type";
    if (isType) slot.entries.push({type: m[8], indent: indent(text), at, names: []});
    else {
      if (!slot.entries.length) slot.entries.push({type: "", indent: 0, at, names: []});
      let prior = i - 1;
      while (prior >= 0 && indent(lines[prior].text) >= indent(text)) prior--;
      slot.entries[slot.entries.length - 1].names.push({name: m[8], at, indent: indent(text),
        otherwise: prior >= 0 && /^\s*\*else\b/.test(lines[prior].text)});
    }
  });
  const found = [];
  for (const {side, entries} of Object.values(slots)) for (const e of entries) {
    for (const n of e.names) if (n.name) found.push({side, type: e.type, name: n.name, at: n.at});
    // The library's own name shows when no line is sure to replace it.
    const sure = e.names.some(n => n.indent <= e.indent || n.otherwise);
    if (!sure && catalog[e.type]) found.push({side, type: e.type, name: catalog[e.type].name, at: e.at});
  }
  return found;
}

function untagged(scene, label, f) {
  const p = "combat_" + f.side + "1_", type = catalog[f.type] || {};
  const s = {choice_subscene_stack: [{name: scene, resumeLabel: label}], ["combat_" + f.side + "_count"]: 1,
    [p + "name"]: f.name, [p + "type_id"]: f.type, [p + "creature_type"]: type.creature_type || ""};
  return window.CombatAudio.humanVoices(s).some(a => a.slot !== "player0" && a.tag === "fallback");
}

function lint(file) {
  const scene = path.basename(file, ".txt").toLowerCase(), warnings = new Map();
  if (SKIP.test(scene)) return warnings;
  const allowed = UNSPECIFIED[scene] || [];
  let block = [], label = "";
  read(file).forEach((text, i) => {
    const here = /^\s*\*label (\w+)/.exec(text), call = /^\s*\*gosub_scene combat (fight_\w+)/.exec(text);
    if (here) label = here[1];
    block.push({text, at: i + 1});
    if (!call) return;
    const inside = call[1] === "fight_library" ? [] : (templates[call[1]] || []).map(line => ({text: line, at: i + 1}));
    for (const f of fighters(block.concat(inside))) {
      if (allowed.includes(f.name.toLowerCase()) || !untagged(scene, label, f)) continue;
      if (!warnings.has(f.name)) warnings.set(f.name, f.at);
    }
    block = [];
  });
  return warnings;
}

const walk = p => fs.statSync(p).isDirectory() ? fs.readdirSync(p).flatMap(n => walk(path.join(p, n))) : /\.txt$/.test(p) ? [p] : [];
let total = 0;
for (const file of walk(path.resolve(process.argv[2] || SCENES))) {
  for (const [name, at] of lint(file)) {
    total++;
    console.log(`${path.relative(process.cwd(), file)}:${at}  "${name}" has no gender set in combat-audio.js`);
  }
}
console.log(total ? `${total} fighter(s) with no gender set. See the top of tools/lint_fighter_voices.js.` : "No one in these fights is missing a gender, apart from the known exceptions.");
