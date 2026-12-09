#!/usr/bin/env node
/*
 * check_masteries.js -- checks the weapon mastery data (2026-12-08, PHB'24; web/mygame/scenes/weapon_mastery.txt, COMBAT_ENGINE_PLAN.md 3.2c).
 *
 *   - every catalog weapon has one of the eight masteries (gen_gear.js refuses the catalog otherwise; checked again here);
 *   - every weapon name a scene sets by hand (equipment.txt outside its generated blocks, dev_hub.txt, the prologue kits) is known to
 *     weapon_mastery.txt mastery_lookup, so no weapon in the game silently has no mastery ("unarmed" and "none" excepted);
 *   - the class kits' kinds in mastery_new_character are kinds the pick page offers, and each class could pick its own kit's kinds;
 *   - each mastery has its icon (tools/gen_action_icons.js MAP, the file under ICONS/) and its line on the battle bar (battlehud.js MASTERY_TEXT);
 *   - gen_gear.js's blocks are up to date.
 *
 * Run: node tools/check_masteries.js        exit 1 on a problem
 */
"use strict";
var fs = require("fs");
var path = require("path");
var cp = require("child_process");
var ROOT = path.join(__dirname, "..");
var SCENES = path.join(ROOT, "web", "mygame", "scenes");
var MASTERIES = ["cleave", "graze", "nick", "push", "sap", "slow", "topple", "vex"];
var bad = [];
function fail(m) { bad.push(m); }
function read(p) { return fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n"); }

var catalog = JSON.parse(fs.readFileSync(path.join(__dirname, "gear_catalog.json"), "utf8"));
var weapons = catalog.items.filter(function (it) { return it.kind === "weapon" && it.loadout; });
weapons.forEach(function (it) { if (MASTERIES.indexOf(it.loadout.mastery) === -1) fail(it.id + ": no mastery in the catalog"); });

// The lookup: every name mastery_lookup knows.
var wm = read(path.join(SCENES, "weapon_mastery.txt"));
var known = {};
var re = /\*if \(wml_name = "([^"]+)"\)\n\s*\*set wm_kind "([^"]+)"\n\s*\*set wm_mastery "([^"]+)"/g, m;
while ((m = re.exec(wm))) known[m[1]] = { kind: m[2], mastery: m[3] };
weapons.forEach(function (it) { if (!known[it.loadout.weapon]) fail(it.id + ": the name \"" + it.loadout.weapon + "\" is missing from mastery_lookup (run node tools/gen_gear.js)"); });

// Hand-set weapon names in the scenes.
function stripGen(t) { return t.replace(/\*comment GEN:BEGIN[\s\S]*?\*comment GEN:END[^\n]*/g, ""); }
var handFiles = ["equipment.txt", "dev_hub.txt", "prologue/dawn_trial.txt", "prologue/company_intake.txt", "character_stats.txt"];
handFiles.forEach(function (f) {
  var p = path.join(SCENES, f);
  if (!fs.existsSync(p)) return;
  var t = stripGen(read(p)), r = /\*set (?:weapon|sidearm|starting_weapon) "([^"]+)"/g, x;
  while ((x = r.exec(t))) {
    var n = x[1];
    if (n === "unarmed" || n === "none") continue;
    if (!known[n]) fail(f + ": the weapon name \"" + n + "\" is unknown to weapon_mastery.txt mastery_lookup");
  }
});

// The pick page's kinds, with the class gates gen_gear.js wrote.
var pickBlock = (wm.match(/GEN:BEGIN mastery_pick_options[\s\S]*?GEN:END mastery_pick_options/) || [""])[0];
var pick = {};
var pr = /(?:\*if \(([^)]*)\)\n\s*)?\*selectable_if [^#]+# [^\n]*\n\s*\*set mastery_picked "([^"]+)"/g, y;
while ((y = pr.exec(pickBlock))) pick[y[2]] = y[1] || "";
var gateFor = { fighter: [], ranger: [], barbarian: ["mp_ranged_ok"], rogue: ["mp_martial_ok"] };
var kits = { fighter: ["longsword", "spear"], barbarian: ["greataxe", "spear"], rogue: ["shortbow", "dagger"], ranger: ["shortbow", "dagger"] };
Object.keys(kits).forEach(function (c) {
  kits[c].forEach(function (k) {
    if (!(k in pick)) { fail(c + " kit kind \"" + k + "\" is not on the pick page"); return; }
    gateFor[c].forEach(function (g) { if (pick[k].indexOf(g) !== -1) fail(c + " kit kind \"" + k + "\" is one the " + c + " could not pick (" + pick[k] + ")"); });
  });
});
var newChar = (wm.match(/\*label mastery_new_character[\s\S]*?\n\*return/) || [""])[0];
Object.keys(kits).forEach(function (c) { kits[c].forEach(function (k) { if (newChar.indexOf('"' + k + '"') === -1) fail("mastery_new_character does not give the " + c + " kit kind \"" + k + "\""); }); });

// Icons and the battle bar's lines.
var icons = read(path.join(__dirname, "gen_action_icons.js"));
var hud = read(path.join(ROOT, "web", "mygame", "battlehud.js"));
MASTERIES.forEach(function (ms) {
  var im = icons.match(new RegExp("mastery_" + ms + ': "([^"]+)"'));
  if (!im) fail("gen_action_icons.js has no mastery_" + ms);
  else if (!fs.existsSync(path.join(ROOT, "ICONS", im[1]))) fail("the icon for " + ms + " is missing: ICONS/" + im[1]);
  if (!new RegExp("\\n\\s+" + ms + ': "').test(hud)) fail("battlehud.js MASTERY_TEXT has no line for " + ms);
});

// The generated blocks.
try { cp.execFileSync(process.execPath, [path.join(__dirname, "gen_gear.js"), "--check"], { stdio: "pipe" }); }
catch (e) { fail("gen_gear.js blocks are stale: run node tools/gen_gear.js"); }

if (bad.length) { console.error("check_masteries: " + bad.length + " problem(s):\n  " + bad.join("\n  ")); process.exit(1); }
console.log("check_masteries: OK (" + weapons.length + " catalog weapons, " + Object.keys(known).length + " names, " + Object.keys(pick).length + " kinds on the pick page, " + MASTERIES.length + " masteries with icons).");
