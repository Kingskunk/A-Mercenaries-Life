#!/usr/bin/env node
/*
 * test_books.js -- the inventory side of the recipe books (2026-12-21): web/mygame/inventory.js bookWhy (when the Read button is grey, and why) and craftResult for a TAUGHT recipe
 * (crafting-data.js discovery "taught": the pair makes nothing until the book has taught it, and looks exactly like a pair with no recipe). The reading itself (equipment.txt use_consumable)
 * is covered by the book_read_* play scripts.
 * Run: node tools/test_books.js        Exit code 1 if a rule breaks.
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
const P = global.window.InventoryPanel;
let n = 0;
function ok(cond, msg) { assert.ok(cond, msg); n++; }
let waitWhy = "";
global.window.PageGate = { waitReason: function () { return waitWhy; } };
function fresh(extra) { return (global.window.stats = Object.assign({ campaign_day: 10, vane_independent_operative: true }, extra || {})); }
const book = global.window.INVENTORY.items.filter((i) => i.id === "book_hearth_book")[0];
const r = { id: book.id, book: book.book };

// the Read button
fresh({ has_book_hearth_book: true });
ok(P.bookWhy(r, global.window.stats) === "", "a new book can be read where waiting is open");
waitWhy = "You cannot sit idle here.";
ok(/stop and wait/.test(P.bookWhy(r, global.window.stats)), "not where the Wait menu is closed");
waitWhy = "";
fresh({ has_book_hearth_book: true, combat_engaged: true });
ok(/fight/.test(P.bookWhy(r, global.window.stats)), "not in a fight");
fresh({ has_book_hearth_book: true, book_hearth_book_read: 3, book_hearth_book_day: 10 });
ok(/today's reading/.test(P.bookWhy(r, global.window.stats)), "one sitting a day");
fresh({ has_book_hearth_book: true, book_hearth_book_read: 3, book_hearth_book_day: 9 });
ok(P.bookWhy(r, global.window.stats) === "", "the next day it opens again");
fresh({ has_book_hearth_book: true, book_hearth_book_read: 7, book_hearth_book_day: 9 });
ok(/read it through/.test(P.bookWhy(r, global.window.stats)), "a finished book is not read again");
ok(P.bookWhy({ id: "trail_rations" }, global.window.stats) === "", "anything that is not a book is not held back");

// taught cooking: potatoes and butter make nothing until the book is finished
fresh({ has_potatoes: true, has_butter: true });
let res = P.craftPreview("cooking", ["potatoes", "butter"]);
ok(!res.recipe && res.text === "Nothing good comes of this pair.", "an untaught dish looks like a pair with no recipe");
fresh({ has_potatoes: true, has_butter: true, recipe_buttered_potato_mash: true });
res = P.craftPreview("cooking", ["butter", "potatoes"]);
ok(res.recipe && res.recipe.id === "buttered_potato_mash", "once taught, the pair is the dish, in either order");
// an experiment dish is unchanged
fresh({ has_boar_meat: true, has_animal_fat: true });
res = P.craftPreview("cooking", ["boar_meat", "animal_fat"]);
ok(res.recipe && res.recipe.id === "dripping_roasted_boar", "an experiment dish still shows before it is learned");

// taught alchemy: frog slime and myrrhcap share Resist Fire but brew nothing until the primer is finished
fresh({ frog_slime: 1, myrrhcap: 1 });
res = P.craftPreview("alchemy", ["frog_slime", "myrrhcap"]);
ok(!res.recipe && /share Resist Fire, but nothing is brewed/.test(res.text), "an untaught potion looks like a shared property with no recipe");
fresh({ frog_slime: 1, myrrhcap: 1, recipe_fire_resistance_potion: true });
res = P.craftPreview("alchemy", ["myrrhcap", "frog_slime"]);
ok(res.recipe && res.recipe.id === "fire_resistance_potion", "once taught, the pair brews the Fire Resistance Potion");
fresh({ bone_shard: 1, myrrhcap: 1, recipe_potion_barkskin: true });
ok(P.craftPreview("alchemy", ["bone_shard", "myrrhcap"]).recipe.id === "potion_barkskin", "bone shard and myrrhcap: Barkskin");
fresh({ bone_shard: 1, frog_slime: 1, recipe_cold_resistance_potion: true });
ok(P.craftPreview("alchemy", ["frog_slime", "bone_shard"]).recipe.id === "cold_resistance_potion", "frog slime and bone shard: Cold Resistance");
// an experiment potion is unchanged
fresh({ sluice_moss: 1, glowmold: 1 });
ok(P.craftPreview("alchemy", ["sluice_moss", "glowmold"]).recipe.id === "mending_draught", "an experiment potion still shows before it is learned");

console.log("test_books: " + n + " checks passed");
