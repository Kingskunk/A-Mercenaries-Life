#!/usr/bin/env node
/*
 * test_fishing.js -- the inventory side of fishing (2026-12-23): web/mygame/inventory.js fishWhy (when the rod's Fish button is grey, and why) and craftResult for a prize fish
 * (catalog cooksAs: a grey pike, lake trout, brook trout or silver eel cooks wherever a recipe asks for fish). The hour at the water itself (equipment.txt use_consumable, fish_cast)
 * is covered by the fish_* play scripts, and the overworld's fish marks by tools/check_overworld_map.js.
 * Run: node tools/test_fishing.js        Exit code 1 if a rule breaks.
 */
const path = require("path");
const assert = require("assert");
const ROOT = path.resolve(__dirname, "..");
global.window = {};
// inventory.js stops before its panel code when there is no document; these functions live past that line, so a do-nothing document lets them load (nothing here draws).
const noop = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => "" : noop), apply: () => noop });
global.document = noop;
require(path.join(ROOT, "web", "mygame", "crafting-data.js"));
require(path.join(ROOT, "web", "mygame", "inventory-data.js"));
require(path.join(ROOT, "web", "mygame", "inventory.js"));
require(path.join(ROOT, "web", "mygame", "overworld-data.js"));
const P = global.window.InventoryPanel;
let n = 0;
function ok(cond, msg) { assert.ok(cond, msg); n++; }
let waitWhy = "";
global.window.PageGate = { waitReason: function () { return waitWhy; } };
function fresh(extra) { return (global.window.stats = Object.assign({ campaign_day: 10, vane_independent_operative: true, page_id: 7, has_fishing_rod: true }, extra || {})); }
const rodItem = global.window.INVENTORY.items.filter((i) => i.id === "fishing_rod")[0];
ok(rodItem && rodItem.fishing && rodItem.useLabel === "Fish", "the rod is a Fish item in the pack");
const rod = { id: "fishing_rod", fishing: true };

// the Fish button
fresh({ ow_on: true, ow_fish: "river" });
ok(P.fishWhy(rod, global.window.stats) === "", "a river tile on the map takes the rod");
fresh({ ow_on: true, ow_fish: "" });
ok(/no water here/.test(P.fishWhy(rod, global.window.stats)), "a tile with no fish kind does not");
fresh({ ow_on: false, ow_fish: "river" });
ok(/no water here/.test(P.fishWhy(rod, global.window.stats)), "a fish kind left over from the map counts only while on the map");
fresh({ fish_ok_page: 7, fish_here: "lake" });
ok(P.fishWhy(rod, global.window.stats) === "", "a town page that marked itself takes the rod");
fresh({ fish_ok_page: 6, fish_here: "lake" });
ok(/no water here/.test(P.fishWhy(rod, global.window.stats)), "the mark lasts only for its own page");
waitWhy = "You cannot sit idle here.";
fresh({ ow_on: true, ow_fish: "lake" });
ok(/stop and wait/.test(P.fishWhy(rod, global.window.stats)), "not where the Wait menu is closed");
waitWhy = "";
fresh({ ow_on: true, ow_fish: "lake", combat_engaged: true });
ok(/fight/.test(P.fishWhy(rod, global.window.stats)), "not in a fight");
fresh({ ow_on: true, ow_fish: "stream", weather_severity: 3 });
ok(/too wild/.test(P.fishWhy(rod, global.window.stats)), "not in dangerous weather");
fresh({ ow_on: true, ow_fish: "stream", weather_severity: 2 });
ok(P.fishWhy(rod, global.window.stats) === "", "harsh weather short of dangerous still allows it");
ok(P.fishWhy({ id: "trail_rations" }, global.window.stats) === "", "anything that is not a rod is not held back");

// prize fish cook as fish
["grey_pike", "lake_trout", "brook_trout", "silver_eel"].forEach(function (id) {
  const st = { has_grain: true }; st["has_" + id] = true;
  fresh(st);
  const res = P.craftPreview("cooking", [id, "grain"]);
  ok(res.recipe && res.recipe.id === "riverfish_barley_pottage", id + " and grain cook the riverfish pottage");
});
fresh({ has_grey_pike: true, has_tomatoes: true });
ok(P.craftPreview("cooking", ["tomatoes", "grey_pike"]).recipe.id === "tomato_riverfish_broth", "a pike and tomatoes, in either order, make the broth");
fresh({ has_grey_pike: true, has_fish: true });
ok(!P.craftPreview("cooking", ["grey_pike", "fish"]).recipe, "a pike and a fish are two fish, which make nothing");
fresh({ has_grey_pike: true, has_grain: true });
ok(!P.craftPreview("alchemy", ["grey_pike", "grain"]).recipe, "cooksAs is for cooking only");

// every fish kind on the map is one the scene knows
const nodes = global.window.Overworld.nodes;
const kinds = Object.keys(nodes).map((id) => nodes[id].fish).filter(Boolean);
ok(kinds.length >= 14 && kinds.every((k) => ["river", "lake", "stream"].indexOf(k) >= 0), "the map marks " + kinds.length + " tiles, each river, lake or stream");

console.log("test_fishing: " + n + " checks passed");
