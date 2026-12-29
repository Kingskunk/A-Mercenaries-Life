// check_scenery.js -- fail before writing HTML or packaging dist if any scene, subplace, combat
// backdrop, overworld tile, or registered art key could render with no background scenery.
// Dev Hub (dev_hub, dev_hub/*), non-world screens (startup, death, choicescript_stats, feats, combat)
// and *gosub_scene helper libraries (CONTEXT_CHILD_SCENES, settlement_events/*) are exempted.
//
// Run: node tools/check_scenery.js        (exit 1 on any missing backdrop)
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

// Non-world / overlay / router scenes that intentionally have no scenery of their own.
const EXEMPT_SCENES = new Set([
  "startup",
  "death",
  "choicescript_stats",
  "feats",
  "combat"
]);

// Settlement and world-system folders whose child scenes inherit their parent's current_district,
// ow_on tile, or dg_in_run dungeon state when they don't declare a SCENE_PLACES / RULES entry of their own.
const INHERITED_FOLDERS = new Set([
  "alderford",
  "timbermouth",
  "Langston",
  "hartwell",
  "harwick",
  "port_valen",
  "overworld",
  "longshade",
  "ruins"
]);

function isExempt(sn, contextChildren) {
  if (EXEMPT_SCENES.has(sn)) return true;
  if (/^dev_hub(?:\/|$)/.test(sn)) return true;
  if (/^settlement_events(?:\/|$)/.test(sn)) return true;
  if (contextChildren && contextChildren[sn]) return true;
  return false;
}

function slug(v) {
  return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}

function walkScenes(dir, rel) {
  let out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const r = rel ? rel + "/" + ent.name : ent.name;
    if (ent.isDirectory()) {
      if (r === "startup_parts") continue;
      out = out.concat(walkScenes(path.join(dir, ent.name), r));
    } else if (ent.name.endsWith(".txt")) {
      out.push(r.slice(0, -4));
    }
  }
  return out;
}

function checkScenery(gameDir = path.resolve(__dirname, "../web/mygame"),
                      sceneryDir = path.resolve(__dirname, "../scenery")) {
  const el = () => ({
    style: {},
    classList: { add() {}, remove() {}, contains() { return false; } },
    appendChild() {},
    setAttribute() {},
    addEventListener() {},
    querySelectorAll() { return []; }
  });
  const w = {
    document: {
      readyState: "loading",
      addEventListener() {},
      getElementById() { return null; },
      querySelector() { return null; },
      querySelectorAll() { return []; },
      createElement: el,
      body: el(),
      head: el(),
      documentElement: el()
    },
    localStorage: { getItem() { return null; }, setItem() {} },
    setInterval() { return 0; },
    setTimeout() { return 0; },
    addEventListener() {}
  };
  w.window = w;
  const context = vm.createContext(w);

  for (const file of ["overworld-data", "bounty-data", "scenery-data", "scenery"]) {
    const filename = path.join(gameDir, file + ".js");
    vm.runInContext(fs.readFileSync(filename, "utf8"), context, { filename });
  }
  if (!w.SCENERY_ART || !Object.keys(w.SCENERY_ART).length || !w.Scenery) {
    throw new Error("Missing or empty scenery manifest (scenery-data.js / scenery.js)");
  }

  const scenerySrc = fs.readFileSync(path.join(gameDir, "scenery.js"), "utf8");
  const tables = w.Scenery.tables();
  const ALIAS = tables.ALIAS;
  const SCENE_PLACES = tables.SCENE_PLACES;
  const CONTEXT_CHILD = tables.CONTEXT_CHILD_SCENES;
  const BOARD_PLACES = tables.BOARD_PLACES || {};
  const BOUNTY_BOARD_PLACES = tables.BOUNTY_BOARD_PLACES || {};
  const ART = w.SCENERY_ART;
  const pick = (names) => names.map((x) => (ART[x] ? x : (ALIAS[x] || x))).find((k) => ART[k]);
  const hasArt = (key) => Boolean(pick([slug(key)]));

  const errors = [];

  // 1. Every registered SCENERY_ART key must have its .webp file(s) on disk.
  let checkedFiles = 0;
  for (const [key, kind] of Object.entries(ART)) {
    const files = kind === "pair" ? [key + "_day.webp", key + "_night.webp"] : [key + ".webp"];
    for (const f of files) {
      const full = path.join(sceneryDir, f);
      checkedFiles++;
      try {
        if (fs.statSync(full).size <= 0) errors.push("scenery/" + f + " is empty");
      } catch (e) {
        errors.push("scenery/" + f + " is missing (registered in scenery-data.js)");
      }
    }
  }

  // 2. Every ALIAS and SCENE_PLACES target must resolve to a real SCENERY_ART key.
  for (const [k, target] of Object.entries(ALIAS)) {
    if (!ART[target]) errors.push(`scenery.js ALIAS["${k}"] -> "${target}" has no art in scenery-data.js`);
  }
  for (const [scene, target] of Object.entries(SCENE_PLACES)) {
    if (!hasArt(target)) errors.push(`scenery.js SCENE_PLACES["${scene}"] -> "${target}" has no art in scenery-data.js`);
  }
  for (const [origin, target] of Object.entries(BOUNTY_BOARD_PLACES)) {
    if (!hasArt(target)) errors.push(`scenery.js BOUNTY_BOARD_PLACES["${origin}"] -> "${target}" has no art in scenery-data.js`);
  }
  for (const [origin, target] of Object.entries(BOARD_PLACES)) {
    if (!hasArt(target)) errors.push(`scenery.js BOARD_PLACES["${origin}"] -> "${target}" has no art in scenery-data.js`);
  }

  // Hilda stays behind the same counter when conversation hides the trade panel.
  const counter = { sceneName: "dunmow/rope_and_crock", current_district: "loomgate", shop_open: "dmstore" };
  const shopArt = pick(w.Scenery.placeNames(counter));
  if (!shopArt || shopArt !== pick(w.Scenery.placeNames({ ...counter, shop_open: "" }))) {
    errors.push("Rope & Crock Provisions changes backdrop when talking to Hilda");
  }
  for (const shop_open of ["dmdraper", ""]) {
    const state = { sceneName: "dunmow/loomgate_drapery", current_district: "loomgate", shop_open };
    if (pick(w.Scenery.placeNames(state)) !== "generic_clothing_store") {
      errors.push("Loomgate Drapery must keep its clothier interior during trade and conversation");
    }
  }
  for (const shop_open of ["dmstill", ""]) {
    const state = { sceneName: "dunmow/sabras_still_room", current_district: "loomgate", shop_open };
    if (pick(w.Scenery.placeNames(state)) !== "tomlin_herbalist_workroom") {
      errors.push("Sabra's Still-Room must keep its herbalist workroom interior during trade and conversation");
    }
  }
  for (const shop_open of ["dmjeweler", ""]) {
    const state = { sceneName: "dunmow/hargrave_goldsmiths", current_district: "larkridge", shop_open };
    if (pick(w.Scenery.placeNames(state)) !== "generic_goldsmith_shop") {
      errors.push("Hargrave & Son must keep its goldsmith interior during trade and conversation");
    }
  }
  if (pick(w.Scenery.placeNames({ sceneName: "port_valen/port_valen_upper_wharves", current_district: "upper_wharves", shop_open: "jeweler" })) !== "generic_goldsmith_shop") {
    errors.push("The Bright Setting must show the goldsmith interior while open");
  }
  if (pick(w.Scenery.placeNames({ sceneName: "dunmow/plum_and_boar", current_district: "larkridge" })) !== "generic_supper_house") {
    errors.push("The Plum & Boar must show the supper house interior backdrop");
  }
  for (const shop_open of ["dmsmith", ""]) {
    const state = { sceneName: "dunmow/vale_gate_smithy", current_district: "loomgate", shop_open };
    if (pick(w.Scenery.placeNames(state)) !== "generic_workshop_smithy") {
      errors.push("Vale Gate Smithy must keep its forge interior during trade and conversation");
    }
  }
  if (pick(w.Scenery.placeNames({ sceneName: "dunmow/loom_square_market", current_district: "loomgate", shop_open: "dm_market" })) !== "town_market") {
    errors.push("Loom Square Market must show the town market backdrop while open");
  }
  if (pick(w.Scenery.placeNames({ sceneName: "dunmow/corner_oven_bakehouse", current_district: "loomgate" })) !== "middle_ward_bakehouse") {
    errors.push("Corner Oven Bakehouse must show the bakehouse interior backdrop");
  }
  if (pick(w.Scenery.placeNames({ sceneName: "dunmow/three_chestnuts", current_district: "loomgate" })) !== "generic_town_inn") {
    errors.push("The Three Chestnuts common hall must show the town inn backdrop");
  }
  if (pick(w.Scenery.placeNames({ sceneName: "dunmow/three_chestnuts", current_district: "loomgate", scenery_subplace: "dm_tc_room" })) !== "generic_town_inn_room") {
    errors.push("The Three Chestnuts guest room must show the town inn room backdrop");
  }
  if (pick(w.Scenery.placeNames({ sceneName: "dunmow/three_chestnuts", current_district: "loomgate", scenery_subplace: "dm_tc_yard" })) !== "generic_town_stable") {
    errors.push("The Three Chestnuts stable yard must show the town stable backdrop");
  }
  for (const shop_open of ["dmbooks", ""]) {
    const state = { sceneName: "dunmow/telford_books", current_district: "castle_hill", shop_open };
    if (pick(w.Scenery.placeNames(state)) !== "generic_bookshop") {
      errors.push("Telford Books & Paper must keep its bookshop interior during trade and conversation");
    }
  }
  if (pick(w.Scenery.placeNames({ sceneName: "port_valen/port_valen_upper_wharves", current_district: "upper_wharves", shop_open: "inklamp" })) !== "generic_bookshop") {
    errors.push("The Ink & Lamp must show the bookshop interior while open");
  }
  for (const shop_open of ["dmpawn", ""]) {
    const state = { sceneName: "dunmow/bent_penny_pawn", current_district: "kilnshore", shop_open };
    if (pick(w.Scenery.placeNames(state)) !== "generic_pawnshop") {
      errors.push("Bent Penny Pawn must keep its pawnshop interior during trade and conversation");
    }
  }
  if (pick(w.Scenery.placeNames({ sceneName: "port_valen/port_valen_dredge_end", current_district: "dredge_end", shop_open: "pawn" })) !== "generic_pawnshop") {
    errors.push("The Open Hand must show the pawnshop interior while open");
  }
  // Dusk reaches the night layer before the businesses close at 21:00.
  const rowArt = ["dunmow_weavers_row", "dunmow_weavers_row_closed"].map(scenery_subplace =>
    pick(w.Scenery.placeNames({ sceneName: "dunmow/loomgate", current_district: "loomgate", scenery_subplace })));
  const nightFiles = rowArt.map(key => path.join(sceneryDir, key + "_night.webp"));
  if (!nightFiles.every(f => fs.existsSync(f)) || fs.readFileSync(nightFiles[0]).equals(fs.readFileSync(nightFiles[1]))) {
    errors.push("Weaver's Row needs distinct open and shuttered night backdrops");
  }

  // 3. Every overworld map tile (and campable tile) must resolve to a picture.
  const nodes = (w.Overworld && w.Overworld.nodes) || {};
  const SETTLED = new Set(["city", "town", "village", "fort"]);
  // A hiddenUntil tile is off the player's map, so it needs no picture while nothing sets its flag. The first scene that sets the flag brings the tile back under this check.
  const sceneText = walkScenes(path.join(gameDir, "scenes"), "").map((sn) => fs.readFileSync(path.join(gameDir, "scenes", sn + ".txt"), "utf8")).join("\n").replace(/^\s*\*comment .*$/gm, "");
  const opened = {};
  const canOpen = (flag) => flag in opened ? opened[flag] : (opened[flag] = new RegExp("\\*set\\s+" + flag + "\\b|\\b" + flag + "[\"']?\\]?\\s*=(?!=)").test(sceneText));
  let tileCount = 0, hiddenCount = 0;
  for (const id of Object.keys(nodes)) {
    const t = nodes[id], flag = w.Overworld.hiddenFlag(id);
    if (flag && !canOpen(flag)) { hiddenCount++; continue; }
    tileCount++;
    const label = `${t.name} (${id}, ${t.kind})`;
    const map = pick(w.Scenery.placeNames({ sceneName: "overworld/overworld", ow_on: true, ow_pos: id, clock_hour: 12 }));
    if (!map) errors.push(`overworld map tile blank: ${label}`);
    if (!SETTLED.has(t.kind)) {
      const camp = pick(w.Scenery.placeNames({ sceneName: "overworld/camp", ow_on: true, ow_pos: id, clock_hour: 22 }));
      if (!camp) errors.push(`overworld camp blank: ${label}`);
    }
  }

  // 4. Every playable scene file under web/mygame/scenes/ (excluding dev_hub and helpers).
  const scenesDir = path.join(gameDir, "scenes");
  const scenes = walkScenes(scenesDir, "");
  let checkedScenes = 0;

  for (const sn of scenes) {
    if (isExempt(sn, CONTEXT_CHILD)) continue;
    const txt = fs.readFileSync(path.join(scenesDir, sn + ".txt"), "utf8");
    // Pure *gosub_scene helper libraries that never render a page or choice to the player.
    if (!/\*(?:choice|fake_choice|page_break)\b/.test(txt)) continue;
    checkedScenes++;

    const lines = txt.split(/\r?\n/);
    const setDistricts = [];

    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      if (/^\s*\*comment\b/.test(l)) continue;

      let m;
      // 4a. Every *set current_district "<d>" (other than "overworld" or "") must resolve to art.
      if ((m = /^\s*\*set\s+current_district\s+"([^"]+)"/.exec(l))) {
        const d = m[1];
        setDistricts.push(d);
        if (d !== "overworld" && !hasArt(d)) {
          errors.push(`${sn}.txt:${i + 1} sets current_district "${d}", which has no art in scenery-data.js / ALIAS`);
        }
      }

      // 4b. Every *set scenery_combat_place "<val>" must resolve to art during combat.
      if ((m = /^\s*\*set\s+scenery_combat_place\s+"([^"]+)"/.exec(l))) {
        const val = m[1];
        const names = w.Scenery.placeNames({ sceneName: "combat", scenery_combat_place: val, current_district: "" });
        if (!pick(names)) {
          errors.push(`${sn}.txt:${i + 1} sets scenery_combat_place "${val}", which has no art in scenery-data.js / ALIAS`);
        }
      }

      // 4c. Every *set scenery_subplace "<val>" returned by a RULES entry (or in a no-district scene like prologue/*)
      // must resolve to art so a typo or missing key can't silently drop the backdrop.
      if ((m = /^\s*\*set\s+scenery_subplace\s+"([^"]+)"/.exec(l))) {
        const val = m[1];
        const sVal = slug(val);
        const probe = { sceneName: sn, scenery_subplace: val, current_district: "" };
        if (sn === "overworld/overworld") { probe.ow_on = true; probe.ow_pos = "af"; }
        const names = w.Scenery.placeNames(probe);
        if (names.length && names[0] === sVal && !hasArt(val)) {
          errors.push(`${sn}.txt:${i + 1} sets scenery_subplace "${val}", which matched a scenery rule but has no art in scenery-data.js / ALIAS`);
        } else if (/^prologue\//.test(sn) && !pick(names)) {
          errors.push(`${sn}.txt:${i + 1} sets scenery_subplace "${val}" in prologue scene with no matching scenery rule or art`);
        }
      }
    }

    // 4d. Scene-level coverage: must resolve directly, be wired in scenery.js, set a valid district,
    // or live inside an inherited settlement/overworld/dungeon folder.
    const selfRes = pick(w.Scenery.placeNames({ sceneName: sn, current_district: "" }));
    if (!selfRes) {
      const topFolder = sn.includes("/") ? sn.split("/")[0] : "";
      const inSceneryJs = scenerySrc.includes('"' + sn + '"');
      const hasValidDistrict = setDistricts.length > 0;
      if (!inSceneryJs && !hasValidDistrict && !INHERITED_FOLDERS.has(topFolder)) {
        errors.push(`${sn}.txt has no backdrop in scenery.js (add it to SCENE_PLACES, RULES, or CONTEXT_CHILD_SCENES)`);
      }
    }
  }

  // 5. Shared board & jail scenes must map every wired origin to its own backdrop (never fall back silently to another fort or district).
  const sectionOrigins = (relFile, labelName, varName) => {
    const raw = fs.readFileSync(path.join(scenesDir, relFile), "utf8");
    const m = new RegExp(`^\\*label\\s+${labelName}\\b[\\s\\S]*?(?=^\\*label\\s|$)`, "m").exec(raw);
    if (!m) {
      errors.push(`${relFile} is missing *label ${labelName} (needed to verify shared board/jail scenery)`);
      return [];
    }
    const found = [];
    const rx = new RegExp(`^\\s*\\*if\\s+\\(${varName}\\s*=\\s*"([^"]+)"\\)`, "gm");
    let hit;
    while ((hit = rx.exec(m[0]))) {
      if (!found.includes(hit[1])) found.push(hit[1]);
    }
    return found;
  };
  for (const id of sectionOrigins("forts/bounty_board.txt", "bb_back", "bty_origin")) {
    const target = BOUNTY_BOARD_PLACES[id];
    if (!target) {
      errors.push(`forts/bounty_board.txt wires bty_origin "${id}" in bb_back, but scenery.js BOUNTY_BOARD_PLACES["${id}"] is missing`);
      continue;
    }
    const resolved = pick(w.Scenery.placeNames({ sceneName: "forts/bounty_board", bty_origin: id, current_district: "" }));
    const expected = pick([slug(target)]);
    if (!resolved || resolved !== expected) {
      errors.push(`forts/bounty_board.txt bty_origin "${id}" resolved to "${resolved || "none"}" instead of "${expected || target}"`);
    }
  }
  for (const id of sectionOrigins("port_valen/radiant/hall_courier.txt", "cr_back", "cr_origin")) {
    // Stenmark's boards go by the territory, not by a list (scenery.js boardPlace), so a new town or village there needs no line.
    const node = w.Overworld && w.Overworld.nodes ? w.Overworld.nodes[id] : null;
    const target = node && node.territory === "karr" ? (node.kind === "village" ? "stenmark_overseers_hall" : "stenmark_muster_hall") : BOARD_PLACES[id];
    if (!target) {
      errors.push(`port_valen/radiant/hall_courier.txt wires cr_origin "${id}" in cr_back, but scenery.js BOARD_PLACES["${id}"] is missing`);
      continue;
    }
    const resolved = pick(w.Scenery.placeNames({ sceneName: "port_valen/radiant/notice_board", cr_origin: id, current_district: "" }));
    const expected = pick([slug(target)]);
    if (!resolved || resolved !== expected) {
      errors.push(`port_valen/radiant/notice_board.txt cr_origin "${id}" resolved to "${resolved || "none"}" instead of "${expected || target}"`);
    }
  }
  const holds = (w.Overworld && w.Overworld.bountyHolds) || {};
  for (const id of sectionOrigins("forts/bounty_hold.txt", "bhd_back", "bty_origin")) {
    const hold = holds[id];
    if (!hold || !hold.scenery || !hasArt(hold.scenery)) {
      errors.push(`forts/bounty_hold.txt wires bty_origin "${id}" in bhd_back, but bounty-data.js BOUNTY_HOLDS["${id}"].scenery is missing or has no art`);
    } else if (hold.sceneryNight && !hasArt(hold.sceneryNight)) {
      errors.push(`bounty-data.js BOUNTY_HOLDS["${id}"].sceneryNight ("${hold.sceneryNight}") has no art in scenery-data.js`);
    }
  }

  if (errors.length) {
    throw new Error(
      "Scenery coverage failed (" + errors.length + " issue" + (errors.length === 1 ? "" : "s") + "):\n  " +
      errors.join("\n  ") +
      "\nFix web/mygame/scenery.js, scenery-data.js, or the scene's scenery_* flag before compiling."
    );
  }
  return `Scenery OK for ${checkedScenes} playable scenes, ${tileCount} overworld tiles${hiddenCount ? ` (${hiddenCount} more still hidden from the player, not checked)` : ""}, and ${Object.keys(ART).length} backdrops (${checkedFiles} webp files checked)`;
}

module.exports = checkScenery;
if (require.main === module) {
  try { console.log(checkScenery()); }
  catch (e) { console.error(e.message); process.exitCode = 1; }
}
