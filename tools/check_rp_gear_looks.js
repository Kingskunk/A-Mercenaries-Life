// check_rp_gear_looks.js -- compile-time gate ensuring every wearable/carried item in EQUIPMENT_CATALOG
// resolves to a clean, purely visual description for AI roleplay prompts (no missing looks, no game
// mechanics or stat leaks, no second-person backstory spoilers).
//
// Run: node tools/check_rp_gear_looks.js     (exit 1 on any problem)
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const WEARABLE_SLOTS = ["armor", "cloak", "head", "neck", "waist", "hands", "ring", "feet", "weapon", "shield"];

// Mechanics or secret backstory phrases that must never reach an NPC in the RP prompt.
const BANNED_MECHANICS = [
  { re: /\+\d/, label: "numeric stat bonus (+N)" },
  { re: /\bAC\b|\bDC\b|\bHP\b/, label: "RPG stat acronym (AC/DC/HP)" },
  { re: /\b\d*d(?:4|6|8|10|12|20)\b/i, label: "dice notation" },
  { re: /\b(?:advantage|disadvantage|saving throw|attune|attunement|short rest|long rest|spell slot|while worn|once a day)\b/i, label: "game-mechanic phrase" },
  { re: /\bcast\s+[A-Z][a-z]+/, label: "spell-casting mechanic" },
  { re: /\b(?:Perception|Athletics|Medicine|Stealth|Persuasion|Intimidation|Acrobatics|Insight|Survival|Guidance)\b/, label: "D&D skill/spell name" },
  { re: /exposure\s*-?\d/i, label: "exposure stat" },
  { re: /\b(?:you|your|yours)\b/i, label: "second-person pronoun" },
  { re: /\b(?:stole|gave|taken from)\b/i, label: "backstory spoiler" }
];

function checkLook(slot, id, look, problems) {
  if (!look || !String(look).trim()) {
    problems.push(slot + ":" + id + " -- missing RP visual description (add dossier.line in tools/gear_catalog.json / description in web/mygame/inventory-data.js, or an entry in web/mygame/rp-data.js RP_GEAR_LOOKS)");
    return;
  }
  const text = String(look).trim();
  const words = text.split(/\s+/).filter(Boolean);
  if (text.length < 12 || words.length < 3) {
    problems.push(slot + ":" + id + " -- RP visual description is too short/terse (" + JSON.stringify(text) + ")");
  }
  for (const rule of BANNED_MECHANICS) {
    if (rule.re.test(text)) {
      problems.push(slot + ":" + id + " -- RP visual description leaks " + rule.label + ": " + JSON.stringify(text) + " (add a visual-only override in web/mygame/rp-data.js RP_GEAR_LOOKS)");
    }
  }
}

function checkRpGearLooks(gameDir) {
  const ctx = { window: {}, globalThis: {} };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  for (const rel of ["equipment-data.generated.js", "inventory-data.js", "rp-data.js"]) {
    const file = path.join(gameDir, rel);
    vm.runInNewContext(fs.readFileSync(file, "utf8"), ctx, { filename: file });
  }
  const eq = ctx.EQUIPMENT_CATALOG;
  const helpers = ctx.RP_DATA_HELPERS;
  const startingMap = ctx.RP_STARTING_GEAR_LOOKS;
  if (!eq) throw new Error("check_rp_gear_looks: EQUIPMENT_CATALOG not loaded");
  if (!helpers || !helpers.resolveGearLook) throw new Error("check_rp_gear_looks: RP_DATA_HELPERS.resolveGearLook not loaded");

  const problems = [];
  const seen = new Set();
  let checkedItems = 0;

  for (const slot of WEARABLE_SLOTS) {
    const rows = eq[slot] || [];
    for (const row of rows) {
      for (const id of (row.ids || [])) {
        if (!id || id === "none" || id === "starting") continue;
        const key = slot + ":" + id;
        if (seen.has(key)) continue;
        seen.add(key);
        checkedItems++;
        const look = helpers.resolveGearLook(id, slot, {});
        checkLook(slot, id, look, problems);
      }
    }
  }

  let checkedStarting = 0;
  for (const [slot, table] of [["armor", startingMap && startingMap.armor], ["weapon", startingMap && startingMap.weapon]]) {
    for (const name of Object.keys(table || {})) {
      checkedStarting++;
      const stats = slot === "armor" ? { starting_armor: name } : { starting_weapon: name };
      const look = helpers.resolveGearLook("starting", slot, stats);
      checkLook("starting_" + slot, name, look, problems);
    }
  }

  if (problems.length) {
    throw new Error(
      "RP gear look check failed (" + problems.length + " problem" + (problems.length === 1 ? "" : "s") + "):\n  - " +
      problems.join("\n  - ")
    );
  }
  return "RP gear looks OK (" + checkedItems + " wearable items + " + checkedStarting + " starting kits checked)";
}

module.exports = checkRpGearLooks;

if (require.main === module) {
  try {
    const gameDir = path.resolve(__dirname, "..", "web", "mygame");
    console.log(checkRpGearLooks(gameDir));
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
