#!/usr/bin/env node
/*
 * gen_gear.js -- generates the repeated per-item code from tools/gear_catalog.json.
 *
 * WHY: every tradeable item used to mean ~10 hand-edited places (a *create, a loadout branch, a trade table
 * entry, an inventory-panel entry, and a buy/sell stanza in every shop). With
 * hundreds of items across dozens of shops that is thousands of near-identical lines, so the catalog is now
 * the only place an item is written and this script writes the rest.
 *
 * HOW: the target files hold blocks between marker lines
 *     *comment GEN:BEGIN <name> ...          (or  // GEN:BEGIN <name> ...  in .js files)
 *     *comment GEN:END <name>
 * and this script replaces everything between a pair. Indentation is taken from the BEGIN line, so a block
 * can sit inside a *choice. Anything outside the markers is hand-written and never touched.
 *
 * It also writes the trade panel's inputs: each shop's cart pass and panel rows (the `trades` list in the catalog)
 * and web/mygame/trade-data.generated.js, a whole file rather than a marker block.
 *
 * Usage (from anywhere):
 *     node tools/gen_gear.js            rewrite the blocks
 *     node tools/gen_gear.js --check    exit 1 if any block is stale (for a lint or CI step)
 *
 * Run it BEFORE tools/gen_equipment_data.js, which parses the loadout blocks this writes into equipment.txt.
 */
"use strict";
var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var SCENES = path.join(ROOT, "web", "mygame", "scenes");
var GAME = path.join(ROOT, "web", "mygame");
var CATALOG = JSON.parse(fs.readFileSync(path.join(__dirname, "gear_catalog.json"), "utf8"));
var CHECK = process.argv.indexOf("--check") !== -1;

var items = CATALOG.items;
var byId = {};
items.forEach(function (it) {
  if (byId[it.id]) throw new Error("duplicate item id: " + it.id);
  byId[it.id] = it;
});
// HEAVY (2026-11-25, PHB'24): a Heavy weapon (loadout.heavy) warns a buyer below STR 13 (DEX 13 for a ranged one). Added before the proficiency warning so that one, written later, wins when both apply
// (a shop row shows one warning). The rule itself is combat.txt combat_apply_weapon_magic_attack.
items.forEach(function (it) {
  if (it.kind !== "weapon" || !it.loadout || !it.loadout.heavy) return;
  var ranged = it.loadout.type === "ranged";
  it.warn = (it.warn || []).concat([{ when: ranged ? '(dexterity < 13)' : '(strength < 13)', text: "Heavy: disadvantage on attacks with it below " + (ranged ? "DEX" : "STR") + " 13" }]);
});
// WEAPON PROFICIENCY (2026-11-24): a martial weapon (loadout.martial) warns a class that is not trained in it, in every shop menu and the trade panel. The
// condition is the same rule as equipment.txt weapon_prof_check (Fighter, Barbarian, Ranger, Martial Training; a Rogue for a Finesse one); keep the two together.
items.forEach(function (it) {
  if (it.kind !== "weapon" || !it.loadout || !it.loadout.martial) return;
  var trained = '((((character_class = "fighter") or (character_class = "barbarian")) or ((character_class = "ranger") or (character_class = "none"))) or (feature_martial_training))';
  if (it.loadout.type === "finesse" || it.loadout.light) trained = '(' + trained + ' or (character_class = "rogue"))';   // PHB'24: a Rogue's martial weapons are the Finesse and Light ones
  it.warn = (it.warn || []).concat([{ when: '(not' + trained + ')', text: "Not proficient: no proficiency bonus on attacks with it" }]);
});

// COOKED MEALS (2026-10-26, the user): a dish is a catalog item with effect { type: "meal" } and nothing else. Its boon stat and tier come from its recipe (web/mygame/crafting-data.js, the recipe with the same id) and the tier's
// hours and temporary HP from COOK_TIERS there, so a balance change is one edit in that file. Eating it is a full meal (like a ration) plus a +1 food boon (the one food_buff slot) and temporary HP; the game never eats one for
// you (food_pick lists rations only).
var CRAFT = (function () {
  var saved = global.window; global.window = {};
  try { require(path.join(GAME, "crafting-data.js")); return global.window; } finally { global.window = saved; }
})();
items.forEach(function (it) {
  if (!it.effect || it.effect.type !== "meal") return;
  var rec = ((CRAFT.CRAFT_RECIPES || {}).cooking || []).filter(function (r) { return r.id === it.id; })[0];
  if (!rec) throw new Error("meal '" + it.id + "' has no cooking recipe with that id in crafting-data.js");
  var tier = (CRAFT.COOK_TIERS || {})[rec.tier];
  if (!tier) throw new Error("recipe '" + it.id + "' has an unknown tier " + rec.tier);
  if (["str", "dex", "con", "int", "wis", "cha"].indexOf(rec.stat) < 0) throw new Error("recipe '" + it.id + "' has an unknown boon stat " + rec.stat);
  var ef = it.effect;
  ef.name = it.title; ef.stat = rec.stat; ef.bonus = 1; ef.desc = "+1 " + rec.stat.toUpperCase();
  ef.minutes = tier.hours * 60; ef.tempHp = tier.tempHp; ef.food = 2160;
  if (!it.hint) it.hint = "Full meal, +1 " + rec.stat.toUpperCase() + " for " + tier.hours + " hours, " + tier.tempHp + " temporary HP";
});

// A weapon's magic, silvered and adamantine properties are named in its hint, so the shop, the pack and the dossier all show them without the catalog repeating them by hand.
items.forEach(function (it) {
  if (it.kind !== "weapon" || !it.loadout) return;
  var t = weaponPropsText(it.loadout);
  if (t) it.hint = (it.hint ? it.hint + ", " : "") + t;
});

// A trade marked "commodities" (an open market: a village lane, a town's trading ground) deals in EVERY item tagged with a commodity (tools/gear_catalog.json, item.commodity.makers), on both its
// shops, so a new trade good is one tagged item and no market list is edited by hand. The items it already lists keep their place; the rest follow in catalog order.
(CATALOG.trades || []).forEach(function (t) {
  if (!t.commodities) return;
  [t.buyShop, t.sellShop].forEach(function (name) {
    var sh = (CATALOG.shops || []).filter(function (x) { return x.name === name; })[0];
    if (!sh) throw new Error("trade " + t.name + ": unknown shop " + name);
    items.forEach(function (it) { if (it.commodity && (t.excludeCommodities || []).indexOf(it.id) < 0 && !sh.items.some(function (r) { return r.id === it.id; })) sh.items.push({ id: it.id }); });   // excludeCommodities: goods the market never handles (the Weigh House leaves fresh fish to the Fishmongers' Slip)
  });
});

// A trade marked "allItems" (the Dev Store, dev_hub.txt, 2026-12-15) sells every item in the catalog: its buy shop is filled here on every run, so a new item is on its shelf with no edit.
(CATALOG.trades || []).forEach(function (t) {
  if (!t.allItems) return;
  var sh = (CATALOG.shops || []).filter(function (x) { return x.name === t.buyShop; })[0];
  if (!sh) throw new Error("trade " + t.name + ": unknown buyShop " + t.buyShop);
  items.forEach(function (it) { if (!sh.items.some(function (r) { return r.id === it.id; })) sh.items.push({ id: it.id }); });
});

// ---------------------------------------------------------------- helpers
function q(s) { return JSON.stringify(String(s)); }            // a ChoiceScript string literal ("\"" escapes work)
function flag(it) { return "has_" + it.id; }
function has(it, key) { return it[key] !== undefined && it[key] !== null && it[key] !== ""; }
function isHand(it) { return !!(it.flags && it.flags.hand); }
function makesFlag(it) { return !(it.flags && it.flags.create === false); }

var STACKABLE_KINDS = ["armor", "shield", "weapon", "head", "tool", "ingredient", "consumable", "cloak", "hands", "waist", "feet", "neck", "valuable", "misc"];
// Clothing kinds worn in their own slot. Each has equipped_<kind>_id, <kind>_desc and <kind>_prose in equipment.txt.
var CLOTHING = ["cloak", "hands", "waist", "feet", "neck"];
function isClothing(it) { return CLOTHING.indexOf(it.kind) !== -1; }
var STAT_NAMES = { str: "STR", dex: "DEX", con: "CON", int: "INT", wis: "WIS", cha: "CHA" };
// Which equipment slot an item occupies, as the player reads it (menus, the trade panel, the inventory). "" for things
// that fill no slot (tools, consumables, salvage). A two-handed weapon says so (it stows the shield).
var SLOT_LABEL = { armor: "Body armor", shield: "Off hand", head: "Head", cloak: "Cloak", hands: "Hands", waist: "Waist", feet: "Feet", neck: "Neck", ring: "Ring" };
function slotLabel(it) {
  if (it.kind === "weapon") return it.loadout && it.loadout.hands === "two_handed" ? "Weapon, two-handed" : "Weapon";
  return SLOT_LABEL[it.kind] || "";
}
// One line describing what a garment's traits do, shown in menus, the dossier and the shop. The runtime copy is
// generated into equipment.txt garment_traits (garment_hint), so the two can never disagree.
function traitHint(it) {
  var t = it.traits || {}, w = [], out = "";
  if (t.cold) w.push("cold -" + t.cold + "%");
  if (t.wet) w.push("rain -" + t.wet + "%");
  if (t.heat) w.push(t.heat > 0 ? "heat -" + t.heat + "%" : "heat +" + (-t.heat) + "%");
  if (w.length) out = "Weather wear: " + w.join(", ");
  if (t.stat) out += (out ? "; " : "") + "+" + t.bonus + " " + STAT_NAMES[t.stat];
  if (t.footing) out += (out ? "; " : "") + "Sure Footing +" + t.footing;
  return out;
}
// A piece that gives an ability-score bonus is magical and unique (the user, 2026-10-13): one copy at most, whatever its kind.
function stackable(it) { if (it.traits && it.traits.stat) return it.stack === true; return it.stack !== undefined ? !!it.stack : STACKABLE_KINDS.indexOf(it.kind) !== -1; }

// ChoiceScript will not chain operators, so an OR of N terms is nested pairwise: (((a) or (b)) or (c)).
function orChain(terms) {
  var out = "(" + terms[0] + ")";
  for (var i = 1; i < terms.length; i++) out = "(" + out + " or (" + terms[i] + "))";
  return out;
}

function need(it, keys) {
  keys.forEach(function (k) {
    if (!has(it, k) && !(it[k] === 0)) throw new Error("item '" + it.id + "' (" + it.kind + ") needs field: " + k);
  });
}

// ---------------------------------------------------------------- block generators
// Which items each side of a trade handles, so only those get cart variables.
function tradeIds(field) {
  var out = {};
  (CATALOG.shops || []).forEach(function (sh) {
    if (sh.type === field) sh.items.forEach(function (r) { out[r.id] = true; });
  });
  return out;
}

function spellIdsOfLevelOneUp() {
  var saved = global.window;
  global.window = {};
  try {
    delete require.cache[require.resolve(path.join(GAME, "spell-data.js"))];
    require(path.join(GAME, "spell-data.js"));
    return (global.window.SPELL_DATA || []).filter(function (sp) { return sp.level >= 1; }).map(function (sp) { return sp.id; });
  } finally { global.window = saved; }
}
function genCreates() {
  var buys = tradeIds("buy"), sells = tradeIds("sell");
  var L = items.filter(makesFlag).map(function (it) { return "*create " + flag(it) + " false"; });
  items.forEach(function (it) { if (stackable(it)) L.push("*create spare_" + it.id + " 0"); });
  // A weapon whose magic fades (loadout.fadesDays): the last campaign day its magic holds, set by whatever hands the weapon over (0 = never granted, so already faded).
  items.forEach(function (it) { if (it.kind === "weapon" && it.loadout && it.loadout.fadesDays) L.push("*create magic_until_" + it.id + " 0"); });
  // Copies of each Thrown weapon thrown in the current fight, given back on a win (combat.txt fight_thrown_return).
  thrownWeapons().forEach(function (w) { L.push("*create combat_thrown_" + w.id + " 0"); });
  // What the character has learned to cook (the Craft view's Recipes list reads recipe_<id>; the first success sets it): one flag per cooking recipe, so a new dish needs no startup edit.
  ((CRAFT.CRAFT_RECIPES || {}).cooking || []).forEach(function (r) { L.push("*create recipe_" + r.id + " false"); });
  // BOOKS (2026-12-21): how many daily sittings each book has had (<book id>_read) and the campaign_day of the last one (<book id>_day; 0 = never; every book id starts book_), read by equipment.txt use_consumable and the inventory's badge.
  bookItems().forEach(function (it) { L.push("*create " + it.id + "_read 0"); L.push("*create " + it.id + "_day 0"); });
  // SPELL SOURCES (2026-10-20): dungeon.txt dg_spell_source reads has_scroll_<spell id> for ANY spell it is asked about, so the flag exists for every spell of level 1 and up even before its scroll does (the scroll items above create their own).
  spellIdsOfLevelOneUp().forEach(function (id) { if (!items.some(function (it) { return it.id === "scroll_" + id; })) L.push("*create has_scroll_" + id + " false"); });
  (CATALOG.containers || []).forEach(function (ct) { L.push("*create stow_layout_" + ct.id + " \"\""); if (ct.page) L.push("*create " + ct.page + " 0"); });   // where each thing sits in the container grid (inventory.js, like inv_layout), and the page_id mark for a stationary container
  (CATALOG.containers || []).forEach(function (ct) { listed().forEach(function (it) { L.push("*create stow_" + ct.id + "_" + it.id + " 0"); if (it.holds) L.push("*create stow_" + ct.id + "_" + it.holds.var + " 0"); }); });   // what is in each container (web/mygame/inventory.js)
  items.forEach(function (it) { if (buys[it.id]) L.push("*create cart_buy_" + it.id + " 0"); });
  items.forEach(function (it) { if (sells[it.id]) L.push("*create cart_sell_" + it.id + " 0"); });
  return L;
}

// A thrown item and a special arrow are used only in a fight, from their own buttons on the fight's main menu, so neither is offered in the satchel menu or the fight's Use-an-item list.
// A spell scroll (effect type scroll) is read from its own "Read" options on the fight's main menu (written by hand in combat.txt); only a scroll marked outOfCombat (Mage Armor, False Life) can be read from the pack.
function isNoUse(it) { return !!(it.effect && (it.effect.type === "throw" || it.effect.type === "arrow" || it.effect.type === "brew" || (it.effect.type === "scroll" && !it.effect.outOfCombat))); }

// One line for menus and banners: what using the item does.
function effectSummary(it) {
  var ef = it.effect;
  if (ef.type === "heal") return "Restores " + ef.n + "d" + ef.sides + (ef.bonus ? "+" + ef.bonus : "") + " HP";
  if (ef.type === "wash") return "Hygiene back to Clean, with water at hand";
  if (ef.type === "dressing") return "+" + ef.bonus + " HP from your next sleep";
  if (ef.type === "ration") return ef.food && ef.food < 2160 ? "Holds off about " + Math.round(ef.food / 60) + " hours of hunger" : "Clears hunger, like a meal";
  if (ef.type === "meal") return "A full meal: +" + ef.bonus + " " + ef.stat.toUpperCase() + " for " + ef.minutes / 60 + " hours, +" + ef.tempHp + " temporary HP";
  if (ef.type === "throw" || ef.type === "arrow" || ef.type === "coating" || ef.type === "scroll" || ef.type === "training" || ef.type === "brew" || ef.type === "draught" || ef.type === "brewed" || ef.type === "soul_rest" || ef.type === "book" || ef.type === "fishing") return ef.summary;
  var h = ef.minutes % 60 === 0 ? (ef.minutes / 60) + " hours" : ef.minutes + " minutes";
  return "+" + ef.bonus + " " + ef.stat.toUpperCase() + " for " + h;
}

function genGearInfo() {
  var L = [];
  items.forEach(function (it) {
    need(it, ["name"]);
    L.push('*if (gi_item = ' + q(it.id) + ')');
    L.push('  *set gear_name ' + q(it.name));
    if (it.retail) L.push('  *set gear_retail ' + it.retail);
    L.push('  *set gear_kind ' + q(it.kind));
    if (it.tradeGroup) L.push('  *set gear_group ' + q(it.tradeGroup));
    if (slotLabel(it)) L.push('  *set gear_slot ' + q(slotLabel(it)));
    L.push('  *set gear_title ' + q(it.title || it.name));
    if (stackable(it)) L.push('  *set gear_stack true');
    if (it.kind === "consumable") {
      var ef = it.effect || {};
      need(it, (it.effect && it.effect.type === "brew") ? ["effect"] : ["effect", "useText"]);
      L.push('  *set gear_effect ' + q(ef.type));
      if (it.useText) L.push('  *set gear_use_text ' + q(it.useText));
      L.push('  *set gear_use_verb ' + q(it.useVerb || "Use"));
      if (it.combat) L.push('  *set gear_combat true');
      L.push('  *set gear_eff_summary ' + q(effectSummary(it)));
      if (ef.type === "heal") {
        L.push('  *set gear_heal_n ' + ef.n);
        L.push('  *set gear_heal_sides ' + ef.sides);
        L.push('  *set gear_heal_bonus ' + (ef.bonus || 0));
      } else if (ef.type === "boon") {
        L.push('  *set gear_eff_name ' + q(ef.name));
        L.push('  *set gear_eff_desc ' + q(ef.desc));
        L.push('  *set gear_eff_stat ' + q(ef.stat));
        L.push('  *set gear_eff_bonus ' + ef.bonus);
        L.push('  *set gear_eff_minutes ' + ef.minutes);
      } else if (ef.type === "wash") {
        // no fields: use_consumable resets the hygiene clock itself
      } else if (ef.type === "ration") {
        // food: minutes of the hunger clock it holds off (a whole meal is 2160, the default). use_consumable takes that off the clock by hand, and calendar.txt advance_time eats it for you only to stop
        // starvation (rations first, then the other foods; autoEat false or autoEatAfter <variable> keeps an item out of that)
        L.push('  *set gear_food_mins ' + (ef.food || 2160));
        if (ef.autoEat === false) L.push('  *set gear_food_auto false');
        if (ef.autoEatAfter) L.push('  *set gear_food_after ' + q(ef.autoEatAfter));
        if (it.ate) { L.push('  *set gear_ate_one ' + q(it.ate.one)); L.push('  *set gear_ate_many ' + q(it.ate.many)); }
      } else if (ef.type === "meal") {
        // a cooked dish: the hunger it holds off (a whole meal, 2160) and the food boon and temporary HP use_consumable (equipment.txt) sets when it is eaten
        L.push('  *set gear_food_mins ' + ef.food);
        L.push('  *set gear_eff_name ' + q(ef.name));
        L.push('  *set gear_eff_desc ' + q(ef.desc));
        L.push('  *set gear_eff_stat ' + q(ef.stat));
        L.push('  *set gear_eff_bonus ' + ef.bonus);
        L.push('  *set gear_eff_minutes ' + ef.minutes);
        L.push('  *set gear_eff_temp_hp ' + ef.tempHp);
      } else if (ef.type === "dressing" || ef.type === "draught") {
        L.push('  *set gear_eff_bonus ' + ef.bonus);
      } else if (ef.type === "scroll") {
        // the spell the scroll casts (its id); use_consumable (equipment.txt) reads it for a scroll read outside a fight, and combat.txt's Read options are written by hand
        L.push('  *set gear_eff_name ' + q(ef.spell));
      } else if (ef.type === "training") {
        // no fields: use_consumable (equipment.txt) adds the session and keeps the once-a-day rule itself
      } else if (ef.type === "brewed") {
        // a brewed potion: a timer (a stat counted down by calendar.txt advance_time) with its minutes, or temporary hit points; the rest is by item id in use_consumable
        if (ef.timer) { L.push('  *set gear_eff_timer ' + q(ef.timer)); L.push('  *set gear_eff_minutes ' + ef.minutes); }
        if (ef.tempHp) L.push('  *set gear_eff_temp_hp ' + ef.tempHp);
      } else if (ef.type === "book") {
        // a book (2026-12-21, read from the inventory): the minutes one sitting takes and the sittings, one a day, it takes to finish. What it teaches is in book_teach (genBookTeach), progress in <id>_read / <id>_day.
        L.push('  *set gear_eff_minutes ' + ef.minutes);
        L.push('  *set gear_eff_bonus ' + ef.days);
      } else if (ef.type === "fishing") {
        // a fishing rod (2026-12-23, used from the inventory): the minutes one go at the water takes. Where it works, and what it catches, are equipment.txt use_consumable (fish_cast) and inventory.js fishWhy.
        L.push('  *set gear_eff_minutes ' + ef.minutes);
      } else if (ef.type === "soul_rest") {
        // no fields: a filled Soul Gem (2026-12-15) gives a free short rest, and use_consumable (equipment.txt) hands back an empty gem
      } else if (ef.type === "brew") {
        // no fields: a brewed potion is made in the crafting view and carried; its effect is written one potion at a time
      } else if (ef.type === "coating") {
        // no fields: a weapon coating (2027-01-02) goes by its item id; its numbers are in combat_coatings.txt coat_facts (genCoatFacts)
      } else if (ef.type === "throw" || ef.type === "arrow") {
        // no fields: a thrown item is used only in a fight, and combat.txt fight_throw_item / combat_spells.txt resolve_throw_item work from the item id
      } else {
        throw new Error("item '" + it.id + "': unknown effect type " + ef.type);
      }
    }
    if (it.tier) L.push('  *set gear_tier ' + q(it.tier));
    var shownHint = it.hint || (it.traits ? traitHint(it) : "");
    if (shownHint) L.push('  *set gear_hint ' + q(shownHint));
    if (it.blurb) L.push('  *set gear_blurb ' + q(it.blurb));
    if (it.minutes && it.minutes !== 10) L.push('  *set gear_minutes ' + it.minutes);
    var s = it.sell || {};
    if (s.smith) L.push('  *set gear_pct_smith ' + s.smith);
    if (s.pawn) L.push('  *set gear_pct_pawn ' + s.pawn);
    if (s.general) L.push('  *set gear_pct_general ' + s.general);
    if (s.tailor) L.push('  *set gear_pct_tailor ' + s.tailor);
    if (s.jeweler) L.push('  *set gear_pct_jeweler ' + s.jeweler);
    if (s.pawnFixed) L.push('  *set gear_fixed_pawn ' + s.pawnFixed);
    if (s.smithPiece) L.push('  *set gear_piece_smith ' + s.smithPiece);
    if (s.herbalistPiece) L.push('  *set gear_piece_herbalist ' + s.herbalistPiece);
    if (s.gamePiece) L.push('  *set gear_piece_game ' + s.gamePiece);
    if (s.countVar) L.push('  *set gear_count_var ' + q(s.countVar));
    (it.warn || []).forEach(function (w) {
      L.push('  *if ' + w.when);
      L.push('    *set gear_warn ' + q(w.text));
    });
    Object.keys(it.quotes || {}).forEach(function (shopKey) {
      L.push('  *if (gear_shop = ' + q(shopKey) + ')');
      L.push('    *set gear_quote ' + q(it.quotes[shopKey]));
    });
  });
  return L;
}

// The foods the game may eat for you, in the order it eats them: a whole meal first (the biggest food), then the smaller ones; autoEatOrder overrides. Written into calendar.txt food_pick_list.
function foodItems() {
  return items.filter(function (it) { return it.kind === "consumable" && it.effect && it.effect.type === "ration"; }).map(function (it, i) {
    return { id: it.id, one: it.ate ? it.ate.one : it.name, many: it.ate ? it.ate.many : it.name, mins: it.effect.food || 2160, auto: it.effect.autoEat !== false, after: it.effect.autoEatAfter || "", order: it.effect.autoEatOrder !== undefined ? it.effect.autoEatOrder : -(it.effect.food || 2160), i: i };
  }).sort(function (a, b) { return a.order - b.order || a.i - b.i; });
}
function genFoodPickList(withGates) {
  var L = ["*set fp_n " + foodItems().length];
  // the per-food tally (food_cnt_<n>) is hand-made state: one *create in startup_parts/24 and one *set in calendar.txt food_note_clear for every food, so a new food must not outrun them
  var tallyPart = fs.readFileSync(path.join(SCENES, "startup_parts", "24_district_tracking.txt"), "utf8"), tallyCal = fs.readFileSync(path.join(SCENES, "calendar.txt"), "utf8");
  foodItems().forEach(function (f, k) {
    if (tallyPart.indexOf("*create food_cnt_" + (k + 1) + " 0") < 0 || tallyCal.indexOf("*set food_cnt_" + (k + 1) + " 0") < 0) throw new Error("food " + f.id + " is food number " + (k + 1) + " but food_cnt_" + (k + 1) + " is missing: add *create food_cnt_" + (k + 1) + " 0 to startup_parts/24_district_tracking.txt and *set food_cnt_" + (k + 1) + " 0 to calendar.txt food_note_clear");
  });
  foodItems().forEach(function (f, k) {
    L.push("*if (fp_i = " + (k + 1) + ")");
    L.push("  *set fp_id " + q(f.id));
    if (withGates && f.after) L.push("  *set fp_gate_ok " + f.after);
  });
  return L;
}
function genFoodItemsJs() {
  return ["var FOOD = " + JSON.stringify(foodItems().filter(function (f) { return f.auto; }).map(function (f) { return { id: f.id, mins: f.mins, after: f.after, one: f.one, many: f.many }; })) + ";", "window.FOOD_ITEMS = FOOD;   // the sidebar's hunger card lists the foods too (index.html paintCondCard)"];
}

// One row per catalog item that carries traits: percent cuts to the cold, wet and heat parts of exposure (heat may be
// negative, a heavy garment adds heat wear) and an optional ability-score bonus. Hand-written rows for older worn items
// sit above the GEN block in equipment.txt garment_traits.
function genGarmentTraits() {
  var L = [];
  items.filter(function (it) { return it.traits; }).forEach(function (it) {
    var t = it.traits;
    L.push('*if (gt_id = ' + q(it.id) + ')');
    if (t.cold) L.push('  *set garment_cold ' + t.cold);
    if (t.wet) L.push('  *set garment_wet ' + t.wet);
    if (t.heat) L.push('  *set garment_heat ' + (t.heat < 0 ? "0 - " + (-t.heat) : t.heat));
    if (t.footing) {
      L.push('  *set garment_footing ' + t.footing);
      L.push('  *set garment_footing_label "Sure Footing"');
    }
    if (t.stat) {
      L.push('  *set garment_stat ' + q(t.stat));
      L.push('  *set garment_bonus ' + t.bonus);
    }
    L.push('  *set garment_hint ' + q(traitHint(it)));
  });
  return L;
}

function loadoutBlock(kind) {
  var L = [];
  items.filter(function (it) { return it.kind === kind && it.loadout; }).forEach(function (it) {
    var o = it.loadout;
    if (kind === "armor") {
      need(o, ["armor", "desc", "type", "prose", "ac"]);
      // ARMOR CLASS IS DATA (2026-12-02): base AC, the DEX cap (99 = none, 0 = heavy) and the proficiency tier come from the catalog, and recalculate_armor_class reads them.
      var tier = (it.tier === "light" || it.tier === "medium" || it.tier === "heavy") ? it.tier : "none";
      L.push('*if (equipped_armor_id = ' + q(it.id) + ')');
      L.push('  *set armor ' + q(o.armor));
      L.push('  *set armor_desc ' + q(o.desc));
      L.push('  *set armor_type ' + q(o.type));
      L.push('  *set armor_prose ' + q(o.prose));
      L.push('  *set armor_base_ac ' + Number(o.ac));
      L.push('  *set armor_dex_cap ' + (o.dexCap === undefined ? 99 : Number(o.dexCap)));
      L.push('  *set armor_tier ' + q(tier));
    } else if (kind === "weapon") {
      need(o, ["weapon", "desc", "damage", "damageType", "type", "hands", "prose"]);
      L.push('*if (equipped_weapon_id = ' + q(it.id) + ')');
      L.push('  *set weapon ' + q(o.weapon));
      L.push('  *set weapon_desc ' + q(o.desc));
      L.push('  *set weapon_damage ' + q(o.damage));
      L.push('  *set weapon_damage_type ' + q(o.damageType));
      L.push('  *set weapon_type ' + q(o.type));
      L.push('  *set weapon_hands ' + q(o.hands));
      L.push('  *set weapon_prose ' + q(o.prose));
      if (o.reach) L.push('  *set weapon_reach ' + q(o.reach));
      if (o.ammo) L.push('  *set weapon_ammo ' + q(o.ammo));
      if (o.versatile) L.push('  *set weapon_versatile ' + q(o.versatile));
      if (o.heavy) L.push('  *set weapon_heavy true');
      if (o.light) L.push('  *set weapon_light true');   // an off-hand attack can follow it (combat.txt fight_offhand_attack)   // disadvantage below STR or DEX 13 (combat.txt combat_apply_weapon_magic_attack)   // the die in two hands (combat_dice.txt weapon_die_sides)
      weaponProps(o).forEach(function (kv) { L.push('  *set weapon_' + kv[0] + ' ' + kv[1]); });
      if (o.fadesDays) { L.push('  *if (campaign_day > magic_until_' + it.id + ')'); L.push('    *set weapon_magic 0'); L.push('    *set weapon_magical false'); }
    } else if (kind === "ring") {
      need(o, ["desc", "prose"]);
      L.push('*if (item_id = ' + q(it.id) + ')');
      L.push('  *set new_ring_desc ' + q(o.desc));
      L.push('  *set new_ring_prose ' + q(o.prose));
    } else if (CLOTHING.indexOf(kind) !== -1) {
      need(o, ["desc", "prose"]);
      L.push('*if (equipped_' + kind + '_id = ' + q(it.id) + ')');
      L.push('  *set ' + kind + '_desc ' + q(o.desc));
      L.push('  *set ' + kind + '_prose ' + q(o.prose));
    } else if (kind === "head") {
      need(o, ["desc", "prose"]);
      L.push('*if (equipped_head_id = ' + q(it.id) + ')');
      L.push('  *set head_desc ' + q(o.desc));
      L.push('  *set head_prose ' + q(o.prose));
      L.push('  *set head_ac ' + (o.ac || 0));
      L.push('  *set head_is_armor ' + (o.isArmor ? "true" : "false"));
    }
  });
  return L;
}

// A weapon can also sit in the sidearm slot (swap_active_sidearm), so every catalog weapon gets a sidearm branch.
// WEAPON PROPERTIES (2026-10-31, the user): a loadout may carry  magic: N (a +N weapon, 1 to 3: bonus to its attack and damage rolls, and magical),  magical: true (the magic property with no bonus),
// silvered: true  and  adamantine: true. These are the three things a creature's "nonmagical weapons" defense can name as exceptions (combat.txt combat_weapon_beats_defense).
function weaponProps(o) {
  var out = [], n = o.magic || 0;
  if (n < 0 || n > 3 || n !== Math.floor(n)) throw new Error("loadout magic must be a whole number from 0 to 3");
  if (n > 0) out.push(["magic", n]);
  if (n > 0 || o.magical) out.push(["magical", "true"]);
  if (o.silvered) out.push(["silvered", "true"]);
  if (o.adamantine) out.push(["adamantine", "true"]);
  if (o.flimsy) out.push(["flimsy", "true"]);
  // WEAPON RIDERS (2026-12-07): bonusDamage { sides, type } is one extra die of its own damage type on every hit; critStun: true stuns the target on a critical hit.
  if (o.bonusDamage) {
    if (!(o.bonusDamage.sides >= 2) || o.bonusDamage.sides !== Math.floor(o.bonusDamage.sides) || !o.bonusDamage.type) throw new Error("loadout bonusDamage needs a whole-number sides of 2 or more and a type");
    out.push(["bonus_dmg_sides", o.bonusDamage.sides]);
    out.push(["bonus_dmg_type", JSON.stringify(o.bonusDamage.type)]);
  }
  if (o.critStun) out.push(["crit_stun", "true"]);
  return out;
}
function weaponPropsText(o) {
  var out = [], n = o.magic || 0;
  if (n > 0) out.push("Magic +" + n + (o.fadesDays ? ", fades after " + (o.fadesDays === 7 ? "a week" : o.fadesDays + " days") : "")); else if (o.magical) out.push("Magical" + (o.fadesDays ? ", fades after " + (o.fadesDays === 7 ? "a week" : o.fadesDays + " days") : ""));
  if (o.silvered) out.push("Silvered");
  if (o.adamantine) out.push("Adamantine");
  if (o.flimsy) out.push("Flimsy (-1 to attack)");
  if (o.bonusDamage) out.push("+1d" + o.bonusDamage.sides + " " + o.bonusDamage.type.charAt(0).toUpperCase() + o.bonusDamage.type.slice(1));
  if (o.critStun) out.push("Stuns on a critical hit");
  return out.join(", ");
}

// WEAPON PROFICIENCY (2026-11-24): the names of the catalog's martial weapons (loadout.martial), for equipment.txt weapon_prof_check. It matches the
// weapon's own name (weapon / sidearm), not its id, so the class kits and the dev fixtures (named by hand there) are covered by the same check.
function genMartialNames() {
  var L = [];
  items.filter(function (it) { return it.kind === "weapon" && it.loadout && it.loadout.martial; }).forEach(function (it) {
    L.push('*if (wpc_name = ' + q(it.loadout.weapon) + ')');
    L.push('  *set wpc_martial true');
    if (it.loadout.light) L.push('  *set wpc_light true');
  });
  return L;
}

// WEAPON MASTERY (2026-12-08, PHB'24; COMBAT_ENGINE_PLAN.md 3.2c): every catalog weapon has loadout.mastery (one of MASTERIES) and an optional loadout.kind,
// the kind of weapon a character masters ("dagger" for the Stiletto; otherwise the weapon's own name). The kinds come from the catalog alone; every weapon of
// one kind must agree on its mastery and on simple or martial. Two blocks go to weapon_mastery.txt: the name lookup (the weapon's name, as weapon_prof_check
// reads it, to its kind and mastery) and each kind's facts, which the Training Manual's list is made from (gen_feats.js).
var MASTERIES = ["cleave", "graze", "nick", "push", "sap", "slow", "topple", "vex"];
function weaponKinds() {
  var kinds = {}, names = {};
  items.filter(function (it) { return it.kind === "weapon" && it.loadout; }).forEach(function (it) {
    var o = it.loadout, m = o.mastery, k = o.kind || o.weapon;
    if (MASTERIES.indexOf(m) === -1) throw new Error(it.id + ": loadout.mastery must be one of " + MASTERIES.join(", "));
    var info = { kind: k, mastery: m, martial: !!o.martial, ranged: o.type === "ranged", fineLight: o.type === "finesse" || !!o.light };
    if (!kinds[k]) kinds[k] = info;
    else {
      if (kinds[k].mastery !== m) throw new Error(it.id + ": kind " + k + " has two masteries (" + kinds[k].mastery + ", " + m + ")");
      if (kinds[k].martial !== info.martial) throw new Error(it.id + ": kind " + k + " is both simple and martial");
      if (kinds[k].ranged !== info.ranged) throw new Error(it.id + ": kind " + k + " is both ranged and melee");
      if (info.fineLight) kinds[k].fineLight = true;
    }
    if (names[o.weapon] && names[o.weapon] !== k) throw new Error(it.id + ": the name " + o.weapon + " belongs to two kinds");
    names[o.weapon] = k;
  });
  return { kinds: kinds, names: names };
}
function kindTitle(k) { return k.split(" ").map(capFirst).join(" "); }
function genMasteryNames() {
  var W = weaponKinds(), L = [];
  Object.keys(W.names).sort().forEach(function (n) {
    var k = W.names[n];
    L.push('*if (wml_name = ' + q(n) + ')');
    L.push('  *set wm_kind ' + q(k));
    L.push('  *set wm_mastery ' + q(W.kinds[k].mastery));
  });
  return L;
}
function genMasteryKindInfo() {
  var W = weaponKinds(), L = [];
  Object.keys(W.kinds).sort().forEach(function (k) {
    var i = W.kinds[k];
    L.push('*if (wmi_kind = ' + q(k) + ')');
    L.push('  *set wm_kind_title ' + q(kindTitle(k)));
    L.push('  *set wm_mastery ' + q(i.mastery));
    if (i.ranged) L.push('  *set wm_ranged true');
    if (i.martial) L.push('  *set wm_martial true');
    if (i.fineLight) L.push('  *set wm_fine_light true');
  });
  return L;
}

// The label that switches off the magic of a fading weapon once its last day has passed, without re-applying the whole loadout (a dev fixture or a quest may have set other weapon fields by hand).
function genTimedMagic() {
  var L = [];
  items.filter(function (it) { return it.kind === "weapon" && it.loadout && it.loadout.fadesDays; }).forEach(function (it) {
    L.push('*if ((equipped_weapon_id = ' + q(it.id) + ') and (campaign_day > magic_until_' + it.id + '))');
    L.push('  *set weapon_magic 0');
    L.push('  *set weapon_magical false');
    L.push('*if ((equipped_sidearm_id = ' + q(it.id) + ') and (campaign_day > magic_until_' + it.id + '))');
    L.push('  *set sidearm_magic 0');
    L.push('  *set sidearm_magical false');
  });
  return L;
}

function genSidearms() {
  var L = [];
  items.filter(function (it) { return it.kind === "weapon" && it.loadout; }).forEach(function (it) {
    var o = it.loadout;
    need(it, ["sidearmDesc"]);
    L.push('*if (equipped_sidearm_id = ' + q(it.id) + ')');
    L.push('  *set sidearm ' + q(o.weapon));
    L.push('  *set sidearm_desc ' + q(it.sidearmDesc));
    L.push('  *set sidearm_damage ' + q(o.damage));
    L.push('  *set sidearm_damage_type ' + q(o.damageType));
    L.push('  *set sidearm_type ' + q(o.type));
    L.push('  *set sidearm_hands ' + q(o.hands));
    L.push('  *set sidearm_prose ' + q(o.prose));
    if (o.reach) L.push('  *set sidearm_reach ' + q(o.reach));
    if (o.versatile) L.push('  *set sidearm_versatile ' + q(o.versatile));
    if (o.heavy) L.push('  *set sidearm_heavy true');
    if (o.light) L.push('  *set sidearm_light true');
    weaponProps(o).forEach(function (kv) { L.push('  *set sidearm_' + kv[0] + ' ' + kv[1]); });
    if (o.fadesDays) { L.push('  *if (campaign_day > magic_until_' + it.id + ')'); L.push('    *set sidearm_magic 0'); L.push('    *set sidearm_magical false'); }
  });
  return L;
}

var EQUIPPED_VAR = {
  weapon: "equipped_weapon_id", head: "equipped_head_id", armor: "equipped_armor_id",
  cloak: "equipped_cloak_id", hands: "equipped_hands_id", waist: "equipped_waist_id", feet: "equipped_feet_id", neck: "equipped_neck_id"
};
function capFirst(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
function listed() { return items.filter(function (it) { return it.dossier && !isHand(it); }); }

var INV_CATEGORY = {
  weapon: "weapons", armor: "apparel", head: "apparel", tool: "provisions", ingredient: "provisions", consumable: "consumables", valuable: "valuables", misc: "misc",
  cloak: "apparel", hands: "apparel", waist: "apparel", feet: "apparel", neck: "apparel", ring: "accessories"
};
// The load rules the pack reads (inventory.js): capacity, coin weights and the starting gear that is not catalog stock. Weights are per ONE item; a stack weighs weight x quantity.
function genLoadConfig() {
  var cap = CATALOG.capacity, coin = CATALOG.coin_weights, sw = CATALOG.starting_weights;
  if (!cap || !coin || !sw) throw new Error("the catalog needs capacity, coin_weights and starting_weights");
  var clean = function (o) { var r = {}; Object.keys(o).forEach(function (k) { if (k.charAt(0) !== "_") r[k] = o[k]; }); return r; };
  var coins = clean(coin); delete coins.letter_of_credit;   // the letter is an item of its own in the pack (inventory-data.js letter_of_credit), so it is weighed there
  return ["load: " + JSON.stringify({ capacityBase: cap.base, capacityPerStr: cap.per_str, capacityHorse: cap.horse, containers: (CATALOG.containers || []).map(function (ct) { return { id: ct.id, name: ct.name, capacity: ct.capacity, needs: ct.needs || "", page: ct.page || "", needsReason: ct.needs_reason || "", at: ct.at || "", atReason: ct.at_reason || "", dungeon: ct.dungeon || "", rider: !!ct.rider, stationary: !!ct.stationary, note: ct.note || "" }; }), overPctPerPoint: cap.over_pct_per_point, overPctCap: cap.over_pct_cap, ceilingMult: cap.ceiling_mult || 2, coin: coins, body: clean(CATALOG.body_weights || {}), starting: clean(sw) }) + ","];
}

function genInventory() {
  var L = [];
  listed().forEach(function (it) {
    var d = it.dossier;
    var cat = (it.inventory && it.inventory.category) || INV_CATEGORY[it.kind];
    if (!cat) throw new Error("item '" + it.id + "' has no inventory category");
    var desc = /[.!?]$/.test(d.line) ? d.line : d.line + ".";
    L.push('{');
    L.push('  id: ' + q(it.id) + ', category: ' + q(cat) + ', owned: ' + q(flag(it)) + ',' + (slotLabel(it) ? ' slot: ' + q(slotLabel(it)) + ',' : ''));
    if (typeof it.weight !== "number") throw new Error("item '" + it.id + "' has no weight (a number of pounds, 0.05 and up)");
    L.push('  weight: ' + it.weight + ', stow: true, stack: ' + (stackable(it) ? "true" : "false") + ',');
    // cooksAs (2026-12-23, the prize fish): an ingredient that stands in for another in every cooking recipe (inventory.js craftResult), so a pike cooks wherever a recipe asks for fish.
    if (it.cooksAs) L.push('  cooksAs: ' + q(it.cooksAs) + ',');
    if (it.holds) {
      // HOLDS (2026-10-19, the user's water jug): ONE item whose copies are each empty or full. holds.var is the count of full ones (never above the copies owned), holds.extra the pounds a full one adds to its own weight; the hover line says how many of each
      // (a stowed stack reads its own count, stow_<container>_<var>). inventory.js reads `held` for the load, the containers and the hover.
      L.push('  held: { var: ' + q(it.holds.var) + ', extra: ' + it.holds.extra + ', full: ' + q(it.holds.full) + ', empty: ' + q(it.holds.empty) + ' },');
      L.push('  traits: function (s) { var n = 1 + (Number(s.spare_' + it.id + ') || 0), f = Math.max(0, Math.min(n, Number(s.' + it.holds.var + ') || 0)); return n === 1 ? (f ? ' + q(capFirst(it.holds.full)) + ' : ' + q(capFirst(it.holds.empty)) + ') : n + " jugs: " + f + " " + ' + q(it.holds.full) + ' + ", " + (n - f) + " ' + it.holds.empty + '"; },');
    }
    if (stackable(it)) {
      var wearTag = it.wear ? ' + (function () { var w = Number(s.' + it.wear.var + ') || 0; return ' + it.wear.tiers.map(function (t) { return 'w >= ' + t[0] + ' ? " (' + t[1] + ')" : '; }).reverse().join('') + '""; })()' : '';
      L.push('  name: function (s) { var n = 1 + (Number(s.spare_' + it.id + ') || 0); return ' + q(it.title) + wearTag + ' + (n > 1 ? " ×" + n : ""); },');
    } else {
      L.push('  name: ' + q(it.title) + ',');
    }
    var wornHint = it.hint || (it.traits ? traitHint(it) : "");
    if (EQUIPPED_VAR[it.kind] && wornHint) { L.push('  description: ' + q(desc) + ','); L.push('  traits: ' + q(wornHint) + ','); }
    var more = EQUIPPED_VAR[it.kind] || it.kind === "consumable" || it.kind === "ring";   // a ring also gets a badge and an equip line after its description
    if (!(EQUIPPED_VAR[it.kind] && wornHint)) L.push('  description: ' + q(desc) + (more ? ',' : ''));
    if (it.kind === "consumable") {
      if (it.effect.type === "boon") {
        // The boon names are matched against the three unique-buff slots, like boonRunning() does for the menus.
        var nm = q(it.effect.name);
        var on = 'function (s) { for (var n = 1; n <= 3; n++) { var a = s["unique_buff" + n + "_active"]; if ((a === true || a === "true") && s["unique_buff" + n + "_name"] === ' + nm + ') return true; } return false; }';
        L.push('  badge: function (s) { return ' + q(effectSummary(it)) + ' + (' + on + '(s) ? " · active, using it refreshes" : ""); },');
        L.push('  useLabel: function (s) { return ' + on + '(s) ? "Refresh" : "Use"; },');
      } else if (it.effect.type === "book") {
        // A book shows how far it has been read; inventory.js reads `book` to grey the Read button where the Wait menu is closed, once today's sitting is done, or once it is finished.
        var rv = 's.' + it.id + '_read', dv = 's.' + it.id + '_day', days = it.effect.days;
        L.push('  badge: function (s) { var r = Number(' + rv + ') || 0; return r >= ' + days + ' ? "Finished: its recipes are learned" : (r === 0 ? ' + q("Read an hour a day for " + days + " days") + ' : "Read " + r + " of ' + days + ' days" + (Number(' + dv + ') === Number(s.campaign_day) ? ", today\'s reading done" : "")); },');
        L.push('  useLabel: "Read",');
        L.push('  book: { days: ' + days + ', minutes: ' + it.effect.minutes + ', read: "' + it.id + '_read", day: "' + it.id + '_day" },');
      } else if (it.effect.type === "fishing") {
        // A rod (2026-12-23): inventory.js reads `fishing` to grey the Fish button away from marked water, where the Wait menu is closed, and in dangerous weather.
        L.push('  badge: ' + q(effectSummary(it)) + ',');
        L.push('  useLabel: "Fish",');
        L.push('  fishing: true,');
      } else {
        L.push('  badge: ' + q(effectSummary(it)) + (isNoUse(it) ? '' : ','));
      }
      // A weapon coating's numbers, for the coat's chip, the weapon's card and the Pack (inventory.js weaponCoat).
      if (it.effect.type === "coating") L.push('  coating: { title: ' + q(it.title) + ', text: ' + q(it.effect.summary.replace(/^[^:]*: */, "").replace(/^./, function (c) { return c.toUpperCase(); })) + ', hit: ' + (it.effect.hit || 0) + ', damage: ' + (it.effect.damage || 0) + ', magical: ' + !!it.effect.magical + ' },');
      // Nothing to "Use" from the bag for a thrown item: it is thrown from the combat menu.
      if (!isNoUse(it)) L.push('  use: true');
    }
    if (it.kind === "ring") {
      L.push('  badge: function (s) { return (s.equipped_ring1_id === ' + q(it.id) + ' || s.equipped_ring2_id === ' + q(it.id) + ') ? ' + q(d.badgeOn || "Worn") + ' : ' + q(d.badgeOff !== undefined ? d.badgeOff : "Stowed") + '; },');
      L.push('  equip: { slot: "ring", id: ' + q(it.id) + ' }');
    } else if (EQUIPPED_VAR[it.kind]) {
      var slot = it.kind;
      L.push('  badge: function (s) { return s.' + EQUIPPED_VAR[it.kind] + ' === ' + q(it.id) + ' ? ' + q(d.badgeOn || (isClothing(it) ? "Worn" : "Equipped")) + ' : ' + q(d.badgeOff !== undefined ? d.badgeOff : (isClothing(it) ? "Stowed" : "")) + '; },');
      // statBonus: the panel hands the swap to the dossier so ChoiceScript recomputes the ability scores.
      L.push('  equip: { slot: ' + q(slot) + ', id: ' + q(it.id) + ' }' + (it.traits && it.traits.stat ? ',' : ''));
      if (it.traits && it.traits.stat) L.push('  statBonus: true');
    }
    L.push('},');
  });
  return L;
}

function genShop(shop) {
  var labels = [], options = [], temps = [];
  shop.items.forEach(function (ref) {
    var it = byId[ref.id];
    if (!it) throw new Error("shop " + shop.name + " lists unknown item " + ref.id);
    var t = shop.prefix + "_" + it.id;
    var cond, fn;
    if (shop.type === "buy") {
      // A stackable item is always for sale; a one-of-a-kind item disappears once owned. Counted salvage (a herb, a hide) has no has_ flag and is bought by the piece, so it is always for sale too.
      cond = (stackable(it) || (it.kind === "salvage" && it.sell && it.sell.countVar)) ? "" : "not(" + flag(it) + ")";
      if (ref.when) cond = cond ? "(" + ref.when + ") and (" + cond + ")" : ref.when;
      fn = 'gear_buy_label ' + q(it.id);
    } else {
      cond = ref.owned || flag(it);
      fn = 'gear_sell_label ' + q(it.id) + ' ' + q(shop.buyer);
    }
    temps.push('*temp ' + t + ' ""');
    var pad = cond ? "  " : "";
    if (cond) labels.push('*if (' + cond + ')');
    labels.push(pad + '*gosub_scene equipment ' + fn);
    labels.push(pad + '*set ' + t + ' gear_label');
    if (cond) options.push('*if (' + cond + ')');
    options.push(pad + '# ${' + t + '}');
    options.push(pad + '  *set ' + (shop.type === "buy" ? "buy_item_id" : "sell_item_id") + ' ' + q(it.id));
    options.push(pad + '  *goto ' + shop.goto);
  });
  return { labels: temps.concat(labels), options: options };
}

// ---------------------------------------------------------------- consumables (use menus)
// BOOKS (2026-12-21, the user): a consumable with effect { type: "book", days, minutes, teaches: [recipe ids], summary }. It is read from the inventory, one sitting a day, and kept; the last sitting teaches
// every recipe in `teaches` (crafting-data.js ids, alchemy or cooking), the same recipe_<id> flags a first success sets. A recipe a book teaches should be discovery "taught" there.
function bookItems() { return items.filter(function (it) { return it.kind === "consumable" && it.effect && it.effect.type === "book"; }); }
function recipeById(id) {
  var found = null;
  Object.keys(CRAFT.CRAFT_RECIPES || {}).forEach(function (k) { (CRAFT.CRAFT_RECIPES[k] || []).forEach(function (r) { if (r.id === id) found = r; }); });
  return found;
}
function genBookTeach() {
  var L = [];
  bookItems().forEach(function (it) {
    var names = it.effect.teaches.map(function (id) {
      var r = recipeById(id);
      if (!r) throw new Error("book '" + it.id + "' teaches '" + id + "', which is not a recipe in crafting-data.js");
      if (r.discovery !== "taught" || r.taughtBy !== it.id) throw new Error("recipe '" + id + "' is taught by '" + it.id + "' but is not marked discovery: taught, taughtBy: " + it.id + " in crafting-data.js");
      return r.name;
    });
    L.push('*if (bt_book = ' + q(it.id) + ')');
    it.effect.teaches.forEach(function (id) { L.push('  *set recipe_' + id + ' true'); });
    L.push('  *set book_teach_names ' + q(names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names[names.length - 1] : names[0]));
  });
  return L;
}
function consumables(combatOnly) {
  // A thrown item (effect type throw) is used only in a fight, and from its own Throw button on the fight's main menu (genThrowOptions), so it appears in neither the satchel menu nor the fight's Use-an-item list.
  return items.filter(function (it) { return it.kind === "consumable" && !isNoUse(it) && !(combatOnly && it.effect.type === "scroll") && (!combatOnly || (it.combat && it.combat !== "potions" && it.effect.type !== "coating")); });
}
// POTIONS (2026-11-01, the user's design): a drinkable with "combat": "potions" in the catalog has its own button on the fight bar (beside Items and Read), not a line in the satchel menu. One "Potions: <Title>" option each,
// which the battle bar folds into ONE Potions button with a fly-out (battlehud.js "Name: Variant"). Drinking costs the ACTION (5e: an action to drink a potion) and goes through the same use routine as the satchel menu (combat.txt fight_use_do).
function potionItems() {
  return items.filter(function (it) { return it.kind === "consumable" && !isNoUse(it) && it.combat === "potions"; });
}
function genPotionOptions() {
  var L = [];
  potionItems().forEach(function (it) {
    L.push('*if (' + flag(it) + ')');
    L.push('  *if (combat_player_actions_left > 0)');
    L.push('    # [b][ACTION][/b] [b][Potions: ' + it.title + '][/b] ' + (it.useVerb || "Use") + ' it.@{show_stat_hints  [' + effectSummary(it) + ']|}' + (it.effect.type === "boon" ? "@{" + boonRunning(it) + "  [Already active: using it refreshes the timer]|}" : ""));
    L.push('      *set use_item_id ' + q(it.id));
    L.push('      *goto fight_use_do');
    // GIVE TO AN ALLY (2026-12-11): a potion with "allyGive" can be handed to a living ally on the player's tile, for the action. combat_ally_alive_exists comes from the hub;
    // the sidebar pick and its checks are hand-written in combat.txt (fight_give_potion).
    if (it.allyGive) {
      L.push('  *if ((combat_player_actions_left > 0) and (combat_ally_alive_exists))');
      L.push('    # [b][ACTION][/b] [b][Potions: Give ' + it.title + '][/b] Hand it to an ally beside you.@{show_stat_hints  [' + allyGiveSummary(it) + ']|}');
      L.push('      *set use_item_id ' + q(it.id));
      L.push('      *set combat_give_kind ' + q(it.allyGive));
      L.push('      *goto fight_give_potion');
    }
  });
  return L;
}
function allyGiveSummary(it) {
  var k = it.allyGive;
  if (k === "heal") return effectSummary(it);
  if (k === "antidote") return "Ends the Poisoned condition";
  if (k === "resist_fire") return "For the rest of the fight: resistance to fire damage";
  if (k === "resist_cold") return "For the rest of the fight: resistance to cold damage";
  if (k === "barkskin") return "For the rest of the fight: armor class at least 16";
  if (k === "temp_hp") return "Gain " + it.effect.tempHp + " temporary HP (the larger of this and any they hold)";
  throw new Error("allyGive: unknown kind " + k + " on " + it.id);
}
function throwItems() {
  return items.filter(function (it) { return it.kind === "consumable" && it.effect.type === "throw" && it.combat; });
}
// One option per thrown item for the fight's main menu. They share the name "Throw" and differ after the colon, which the battle bar folds into ONE Throw button with a fly-out
// (battlehud.js "Name: Variant"). Offered while the action is unspent and some enemy is inside Mid-Range (combat_in_medium, the hub works it out); the throw aims at the clicked enemy, else the weakest in reach.
function genThrowOptions() {
  var L = [];
  throwItems().forEach(function (it) {
    L.push('*if (' + flag(it) + ')');
    L.push('  *if ((combat_player_actions_left > 0) and (combat_in_medium))');
    L.push('    # [b][ACTION][/b] [b][Throw: ' + it.title + '][/b] Hurl it at ${combat_med_epithet}.@{show_stat_hints  [' + effectSummary(it) + ']|}');
    L.push('      *set use_item_id ' + q(it.id));
    L.push('      *goto fight_throw_item');
  });
  return L;
}
// SPELL SCROLLS (2026-10-20): a scroll with effect.fight is read in a fight from its own "Read: <Title>" option. The generator writes (1) the check that decides which are offered this turn: the scroll is owned,
// the action or bonus action is there, and the spell's own gate label fight_read_can_<spell> (hand-written in combat.txt, sets combat_read_ok) says yes; and (2) the option itself, which sets combat_scroll_id and goes to
// the hand-written body label fight_read_<spell>. A new scroll for a spell the fight already handles is a catalog entry plus those two small labels.
function readScrolls() {
  return items.filter(function (it) { return it.kind === "consumable" && it.effect && it.effect.type === "scroll" && it.effect.fight; });
}
function genReadCheck() {
  var L = [];
  readScrolls().forEach(function (it) { L.push("*temp combat_read_" + it.effect.spell + " false"); });
  readScrolls().forEach(function (it) {
    var sp = it.effect.spell, budget = it.effect.fight.cost === "bonus" ? "combat_player_bonus_left > 0" : "combat_player_actions_left > 0";
    L.push("*if ((" + flag(it) + ") and (" + budget + "))");
    L.push("  *gosub fight_read_can_" + sp);
    L.push("  *if (combat_read_ok)");
    L.push("    *set combat_read_" + sp + " true");
  });
  return L;
}
function genReadOptions() {
  var L = [];
  readScrolls().forEach(function (it) {
    var sp = it.effect.spell, f = it.effect.fight, cost = f.cost === "bonus" ? "BONUS ACTION" : "ACTION";
    L.push("*if (combat_read_" + sp + ")");
    L.push("  # [b][" + cost + "][/b] [b][Read: " + it.title + "][/b] " + f.blurb + (f.hint ? "@{show_stat_hints  [" + f.hint + "]|}" : ""));
    L.push("    *set combat_scroll_id " + q(it.id));
    L.push("    *goto fight_read_" + sp);
  });
  return L;
}
// One option per special arrow (effect type arrow) for the fight's main menu, beside the plain weapon attack. They share the name "Shoot" and the battle bar folds them into one Shoot button with a fly-out. Offered while an attack is
// unspent and the wielded weapon takes that ammunition (weapon_ammo, set from the loadout's ammo field); the shot is the ordinary weapon attack with the arrow's rider (combat.txt resolve_weapon_attack_choice, combat_arrow_apply).
function arrowItems() {
  return items.filter(function (it) { return it.kind === "consumable" && it.effect.type === "arrow" && it.combat; });
}
function genArrowOptions() {
  var L = [];
  arrowItems().forEach(function (it) {
    L.push('*if (' + flag(it) + ')');
    L.push('  *if (((combat_can_attack) and (weapon_ammo = ' + q(it.effect.ammo) + ')) and ((combat_wpn_far_ok) or (combat_primary_reach)))');
    L.push('    # [b][ACTION][/b] [b][Shoot: ' + it.title + '][/b] Loose it at your target.@{show_stat_hints  [' + effectSummary(it) + ']|}');
    L.push('      *set combat_arrow_kind ' + q(it.effect.element));
    L.push('      *goto resolve_weapon_attack_choice');
  });
  return L;
}
// WEAPON COATINGS (2027-01-02): a consumable with effect { type: "coating", hit, damage, magical, summary }. hit and damage are added to the attack and damage rolls and magical makes the weapon count as magical; anything more a hit does
// is a branch in combat_coatings.txt coat_land, by item id. One "Coat: <Title>" option each in a fight (the bonus action, combat.txt fight_coat_do), which the battle bar folds into one Coat button; out of a fight it is used from the Pack.
function coatingItems() {
  return items.filter(function (it) { return it.kind === "consumable" && it.effect.type === "coating"; });
}
function genCoatFacts() {
  var L = [];
  coatingItems().forEach(function (it) {
    var ef = it.effect;
    ["hit", "damage"].forEach(function (k) { if (ef[k] !== undefined && (ef[k] !== Math.floor(ef[k]) || ef[k] < 1)) throw new Error("item '" + it.id + "': coating " + k + " must be a whole number of at least 1"); });
    L.push('*if (cf_id = ' + q(it.id) + ')');
    L.push('  *set coat_fact_title ' + q(it.title));
    if (ef.hit) L.push('  *set coat_fact_hit ' + ef.hit);
    if (ef.damage) L.push('  *set coat_fact_damage ' + ef.damage);
    if (ef.magical) L.push('  *set coat_fact_magical true');
    if (ef.poison) L.push('  *set coat_fact_poison true');
  });
  return L;
}
function genCoatOptions() {
  var L = [];
  coatingItems().forEach(function (it) {
    L.push('*if (' + flag(it) + ')');
    L.push('  *if ((combat_player_bonus_left > 0) and (not(equipped_weapon_id = "none")))');
    L.push('    # [b][BONUS ACTION][/b] [b][Coat: ' + it.title + '][/b] Spread it on your ${weapon}.@{show_stat_hints  [' + effectSummary(it) + ']|}');
    L.push('      *set use_item_id ' + q(it.id));
    L.push('      *goto fight_coat_do');
  });
  return L;
}
// THROWN WEAPONS (2026-11-25, the user): a catalog weapon whose loadout says thrown: true, and the two class-kit weapons that are Thrown in the PHB (the kit Spear and Dagger, written by hand in equipment.txt). The kit
// pieces carry no has_ flag, so they are thrown only from a hand that holds them and nothing is given back to the pack for them on a win (the hands are put back instead). One option each on the fight's main menu,
// "Throw: <title> (<copies carried>)", which the battle bar folds into the Throw button beside the grease and the fire. The attack is combat.txt fight_throw_weapon; the copies thrown come back on a win (fight_thrown_return).
var KIT_THROWN = [{ id: "ash_spear", title: "Spear", dmg: "1d6 Piercing" }, { id: "matched_dagger", title: "Dagger", dmg: "1d4 Piercing" }];
function titleCase(s) { return String(s).replace(/\b[a-z]/g, function (c) { return c.toUpperCase(); }); }
function thrownWeapons() {
  return items.filter(function (it) { return it.kind === "weapon" && it.loadout && it.loadout.thrown; })
    .map(function (it) { return { id: it.id, title: it.title || it.name, dmg: titleCase(it.loadout.damage), catalog: true }; })
    .concat(KIT_THROWN.map(function (k) { return { id: k.id, title: k.title, dmg: k.dmg, catalog: false }; }));
}
function inHand(id) { return '(equipped_weapon_id = ' + q(id) + ') or (equipped_sidearm_id = ' + q(id) + ')'; }
// The copies carried, for the option's label: a catalog weapon's has_ and spare_ (the one in hand is one of them), a kit piece's hands.
function genThrowWeaponCounts() {
  var L = [];
  thrownWeapons().forEach(function (w) {
    L.push('*temp ctw_n_' + w.id + ' 0');
    if (w.catalog) {
      L.push('*if (has_' + w.id + ')');
      L.push('  *set ctw_n_' + w.id + ' (1 + spare_' + w.id + ')');
    } else {
      L.push('*if (equipped_weapon_id = ' + q(w.id) + ')');
      L.push('  *set ctw_n_' + w.id + ' + 1');
      L.push('*if (equipped_sidearm_id = ' + q(w.id) + ')');
      L.push('  *set ctw_n_' + w.id + ' + 1');
    }
  });
  return L;
}
function genThrowWeaponOptions() {
  var L = [];
  thrownWeapons().forEach(function (w) {
    L.push('*if (' + (w.catalog ? 'has_' + w.id : '(' + inHand(w.id) + ')') + ')');
    L.push('  *if ((combat_can_attack) and (combat_in_throw))');
    L.push('    # [b][ACTION][/b] [b][Throw: ' + w.title + ' (${ctw_n_' + w.id + '})][/b] Hurl it at ${combat_wthrow_epithet}.@{show_stat_hints  [Thrown: ' + w.dmg + ']|}');
    L.push('      *set combat_throw_id ' + q(w.id));
    L.push('      *goto fight_throw_weapon');
  });
  return L;
}
// Inside fight_throw_weapon's lock. Each weapon is named outright rather than through {("has_" & id)}: the quicktest walks every branch with whatever id is set, and a kit piece has no has_ flag.
function genThrowCarried() {
  var L = [];
  thrownWeapons().forEach(function (w) {
    if (!w.catalog) return;
    L.push('*if (combat_throw_id = ' + q(w.id) + ')');
    L.push('  *set combat_throw_catalog true');
    L.push('  *if (has_' + w.id + ')');
    L.push('    *set ftw_carried (1 + spare_' + w.id + ')');
  });
  return L;
}
function genThrowSpend() {
  var L = [];
  thrownWeapons().forEach(function (w) {
    L.push('*if (combat_throw_id = ' + q(w.id) + ')');
    if (w.catalog) L.push('  *gosub_scene equipment sell_gear ' + q(w.id));
    L.push('  *set combat_thrown_' + w.id + ' + 1');
  });
  return L;
}
function genThrownReturn() {
  var L = [];
  thrownWeapons().forEach(function (w) {
    var v = 'combat_thrown_' + w.id;
    L.push('*if (' + v + ' > 0)');
    if (w.catalog) L.push('  *gosub_scene equipment grant_gear ' + q(w.id) + ' ' + v);
    L.push('  *set combat_thrown_note ((combat_thrown_note & ftr_sep) & ' + q(w.title) + ')');
    L.push('  *if (' + v + ' > 1)');
    L.push('    *set combat_thrown_note ((combat_thrown_note & " ×") & ' + v + ')');
    L.push('  *set ftr_sep ", "');
    L.push('  *set ' + v + ' 0');
  });
  return L;
}
function genThrownReset() {
  return thrownWeapons().map(function (w) { return '*set combat_thrown_' + w.id + ' 0'; });
}
// True while a boon of this item's name is already running in one of the three unique-buff slots (a boon item only).
function boonRunning(it) {
  var terms = [1, 2, 3].map(function (n) { return "(unique_buff" + n + "_active) and (unique_buff" + n + "_name = " + q(it.effect.name) + ")"; });
  return orChain(terms.map(function (t) { return "(" + t + ")"; }));
}
// `inCombat` adds the bold cost+name prefix used by the combat hub's label convention (2026-09-28):
// [b]ACTION[/b][b]Rub in the warming liniment[/b]. The same function builds the out-of-combat satchel
// menu, where using an item costs no combat action, so the prefix must be conditional rather than baked in.
function useLabel(it, inCombat) {
  var verb = it.useVerb || "Use";
  var tag = it.effect.type === "boon" ? "@{" + boonRunning(it) + "  [Already active: using it refreshes the timer]|}" : "";
  var text = verb + " the " + it.name + ".";
  // NOTE the space after [/b], and the square brackets inside it: they render as visible text and are what
  // makes the cost read as a tag rather than running into the name ("[ACTION] Blade Ward", not
  // "ACTIONBlade Ward"). Same convention as the pre-2026-09-28 buttons, which wrote [Dash] and
  // [Cantrip: Ray of Frost].
  if (inCombat) text = "[b][ACTION][/b] [b][" + text.replace(/\.$/, "") + "][/b].";
  return text + "@{show_stat_hints  [" + effectSummary(it) + "]|}" + tag;
}
// A one-line owned test: sets cu_any (a *temp the caller declares) when any listed consumable is owned.
function genUseCheck(combatOnly) {
  var L = [];
  consumables(combatOnly).forEach(function (it) {
    L.push('*if (' + flag(it) + ')');
    L.push('  *set cu_any true');
  });
  return L;
}
function genUseOptions(goto, combatOnly) {
  var L = [];
  consumables(combatOnly).forEach(function (it) {
    L.push('*if (' + flag(it) + ')');
    L.push('  # ' + useLabel(it, combatOnly));
    L.push('    *set use_item_id ' + q(it.id));
    // A thrown item picks its own target first (combat.txt fight_throw_item), so it does not go through the shared use routine.
    L.push('    *goto ' + (it.effect.type === "throw" ? "fight_throw_item" : goto));
  });
  return L;
}

// ---------------------------------------------------------------- trade panel (the QoL layer over the shop menus)
var shopByName = {};
(CATALOG.shops || []).forEach(function (sh) { shopByName[sh.name] = sh; });

// One pass over every item the shop deals in. equipment.txt shop_cart_sell / shop_cart_buy read the cart_* variables
// the trade panel wrote and, depending on shop_mode ("tally", "apply" or "clear"), add up, carry out or discard them.
// Sales run before purchases so a worn suit that is sold is swapped out before its replacement is put on. A good that is not in the cart is skipped without a scene call (the panel zeroes every cart_* before it sets its own).
function genCartPass(trade) {
  var L = [];
  // An open market (commodities) needs no line per good: one call to the shared routine (equipment.txt shop_cart_run), which walks the goods the panel put in the cart.
  if (trade.commodities || trade.allItems) {
    var sh = trade.sellShop ? shopByName[trade.sellShop] : null;
    L.push('*gosub_scene equipment shop_cart_run ' + q(sh ? sh.buyer : '') + ' ' + q(trade.sellKey || '') + ' ' + q(trade.buyKey || ''));
    return L;
  }
  var sell = trade.sellShop ? shopByName[trade.sellShop] : null, buy = trade.buyShop ? shopByName[trade.buyShop] : null;
  if (trade.sellShop && !sell) throw new Error("trade " + trade.name + ": unknown sellShop " + trade.sellShop);
  if (!sell && !buy) throw new Error("trade " + trade.name + " has neither a buyShop nor a sellShop");
  if (sell) {
    L.push('*set shop_buyer ' + q(sell.buyer));
    L.push('*set gear_shop ' + q(trade.sellKey));
    sell.items.forEach(function (r) {
      if (!byId[r.id]) throw new Error("trade " + trade.name + " lists unknown item " + r.id);
      L.push('*if (cart_sell_' + r.id + ' > 0)');
      L.push('  *gosub_scene equipment shop_cart_sell ' + q(r.id));
    });
  }
  if (buy) {
    L.push('*set gear_shop ' + q(trade.buyKey));
    buy.items.forEach(function (r) {
      if (!byId[r.id]) throw new Error("trade " + trade.name + " lists unknown item " + r.id);
      L.push('*if (cart_buy_' + r.id + ' > 0)');
      if (r.when) {
        L.push('  *if (' + r.when + ')');
        L.push('    *gosub_scene equipment shop_cart_buy ' + q(r.id));
      } else {
        L.push('  *gosub_scene equipment shop_cart_buy ' + q(r.id));
      }
    });
  }
  return L;
}

// The rows the panel shows for the buy side: every item currently for sale, with its live warning text.
function genPanelRows(trade) {
  var L = [];
  // an open market's rows come from the trade data (trade.js buyRows), not from the scene; this region only asks for the day's rumor (equipment.txt market_rumor_check), so a new open market takes part with no edit
  if (trade.commodities) { L.push('*gosub_scene equipment market_rumor_check ' + q(trade.name)); return L; }
  // every item, listed from the trade data by the panel (trade.js buyRows), so the scene writes no row per item
  if (trade.allItems) { L.push('*comment Every catalog item: the panel lists them from trade-data.generated.js.'); return L; }
  shopByName[trade.buyShop].items.forEach(function (r) {
    // Only armor, a shield or an item with a warn rule can have a warning the scene must work out; every other good is listed in place, and the panel adds the load note itself (trade.js buyRows).
    var it = byId[r.id], plain = it && !it.warn && it.kind !== "armor" && it.kind !== "shield";
    var add = plain ? '*set shop_rows (shop_rows & ' + q(r.id + '~|') + ')' : '*gosub_scene equipment shop_row_add ' + q(r.id);
    if (r.when) {
      L.push('*if (' + r.when + ')');
      L.push('  ' + add);
    } else {
      L.push(add);
    }
  });
  return L;
}

// Static facts for the panel (names, retail prices, sell rules). Live facts (warnings, availability) come from the game.
function genTradeData() {
  var data = { items: {}, trades: {} };
  var ids = {};
  (CATALOG.trades || []).forEach(function (t) {
    var sell = t.sellShop ? shopByName[t.sellShop] : null, buy = t.buyShop ? shopByName[t.buyShop] : null;
    if (sell) sell.items.forEach(function (r) { ids[r.id] = true; });
    if (buy) buy.items.forEach(function (r) { ids[r.id] = true; });
    data.trades[t.name] = {
      title: t.title,
      commodities: !!t.commodities,
      all: !!t.allItems,
      free: !!t.free,
      buyer: sell ? sell.buyer : "",
      buy: buy ? buy.items.map(function (r) { return r.id; }) : [],
      sell: sell ? sell.items.map(function (r) { return r.id; }) : []
    };
  });
  Object.keys(ids).forEach(function (id) {
    var it = byId[id], sl = it.sell || {};
    data.items[id] = {
      name: it.name, title: it.title || it.name, kind: it.kind, group: it.tradeGroup || "", tier: it.tier || "", retail: it.retail || 0, weight: it.weight || 0,
      minutes: it.minutes || 10, hint: it.tradeHint || it.hint || (it.traits ? traitHint(it) : ""), slot: slotLabel(it), stack: stackable(it),
      // magic: a magic item (the catalog's own "magic", a +N or enchanted weapon's loadout.magic, or a spell scroll); the Crafter feat's discount skips it (trade.js).
      magic: !!(it.magic || (it.loadout && it.loadout.magic) || /^scroll_/.test(id)),
      sell: { smith: sl.smith || 0, pawn: sl.pawn || 0, general: sl.general || 0, tailor: sl.tailor || 0, jeweler: sl.jeweler || 0, pawnFixed: sl.pawnFixed || 0, smithPiece: sl.smithPiece || 0, herbalistPiece: sl.herbalistPiece || 0, gamePiece: sl.gamePiece || 0, countVar: sl.countVar || "" }
    };
  });
  return "// GENERATED by tools/gen_gear.js from tools/gear_catalog.json -- do not edit; edit the catalog and run the generator." + String.fromCharCode(10) +
    "window.TRADE_DATA = " + JSON.stringify(data, null, 1) + ";" + String.fromCharCode(10);
}

// ---------------------------------------------------------------- region replacement
var pending = {};   // absolute path -> text
function fileText(p) { if (pending[p] === undefined) pending[p] = fs.readFileSync(p, "utf8"); return pending[p]; }

function markerIndex(rows, kind, name) {
  // a marker line is "<indent>*comment GEN:BEGIN name ..." or "<indent>// GEN:BEGIN name ..."
  for (var i = 0; i < rows.length; i++) {
    var t = rows[i].trim();
    var body = t.indexOf("*comment ") === 0 ? t.slice(9) : (t.indexOf("// ") === 0 ? t.slice(3) : "");
    var tag = "GEN:" + kind + " " + name;
    if (body === tag || body.indexOf(tag + " ") === 0) return i;
  }
  return -1;
}

function setRegion(file, name, lines) {
  var rows = fileText(file).split("\n");
  var b = markerIndex(rows, "BEGIN", name);
  var e = markerIndex(rows, "END", name);
  if (b < 0) throw new Error(path.basename(file) + ": missing marker  GEN:BEGIN " + name);
  if (e < 0 || e < b) throw new Error(path.basename(file) + ": missing marker  GEN:END " + name);
  var indent = rows[b].slice(0, rows[b].length - rows[b].trimLeft().length);
  var body = lines.map(function (l) { return l.length ? indent + l : l; });
  pending[file] = rows.slice(0, b + 1).concat(body, rows.slice(e)).join("\n");
}

var F = {
  startup: path.join(SCENES, "startup_parts", "40_gear_creates_generated.txt"),   // a part of startup.txt; build_startup.js joins the parts (run at the end of this script)
  equipment: path.join(SCENES, "equipment.txt"),
  combat: path.join(SCENES, "combat.txt"),
  mastery: path.join(SCENES, "weapon_mastery.txt"),
  coatings: path.join(SCENES, "combat_coatings.txt"),
  inventory: path.join(GAME, "inventory-data.js"),
  calendar: path.join(SCENES, "calendar.txt"),
  overworldmap: path.join(GAME, "overworldmap.js")
};

setRegion(F.startup, "gear_creates", genCreates());
setRegion(F.equipment, "gear_info_items", genGearInfo());
setRegion(F.equipment, "book_teach_items", genBookTeach());
setRegion(F.equipment, "armor_items", loadoutBlock("armor"));
setRegion(F.equipment, "weapon_items", loadoutBlock("weapon"));
setRegion(F.equipment, "sidearm_items", genSidearms());
setRegion(F.equipment, "timed_weapon_magic", genTimedMagic());
setRegion(F.equipment, "weapon_martial_names", genMartialNames());
setRegion(F.mastery, "mastery_names", genMasteryNames());
setRegion(F.mastery, "mastery_kind_info", genMasteryKindInfo());
setRegion(F.equipment, "head_items", loadoutBlock("head"));
setRegion(F.equipment, "ring_items", loadoutBlock("ring"));
CLOTHING.forEach(function (k) { setRegion(F.equipment, k + "_items", loadoutBlock(k)); });
setRegion(F.equipment, "garment_traits_items", genGarmentTraits());
setRegion(F.inventory, "gear_items", genInventory());
setRegion(F.inventory, "load_config", genLoadConfig());
setRegion(F.calendar, "food_pick_list", genFoodPickList(true));
setRegion(F.calendar, "food_note_list", genFoodPickList(false));
setRegion(F.overworldmap, "food_items", genFoodItemsJs());
setRegion(F.combat, "combat_throw_options", genThrowOptions());
setRegion(F.combat, "combat_arrow_options", genArrowOptions());
setRegion(F.combat, "combat_coat_options", genCoatOptions());
setRegion(F.coatings, "coat_facts", genCoatFacts());
setRegion(F.combat, "combat_throw_weapon_counts", genThrowWeaponCounts());
setRegion(F.combat, "combat_throw_weapon_options", genThrowWeaponOptions());
setRegion(F.combat, "combat_throw_carried", genThrowCarried());
setRegion(F.combat, "combat_throw_spend", genThrowSpend());
setRegion(F.combat, "combat_thrown_return", genThrownReturn());
setRegion(F.combat, "combat_thrown_reset", genThrownReset());
setRegion(F.combat, "combat_read_check", genReadCheck());
setRegion(F.combat, "combat_read_options", genReadOptions());
setRegion(F.combat, "combat_potion_options", genPotionOptions());
setRegion(F.combat, "combat_use_check", genUseCheck(true));
setRegion(F.combat, "combat_use_options", genUseOptions("fight_use_do", true));
CATALOG.shops.forEach(function (shop) {
  if (shop.menu === false) return;   // a shop that only feeds the trade panel has no plain menu of its own
  var out = genShop(shop);
  var file = path.join(SCENES, shop.file);
  setRegion(file, shop.name + "_labels", out.labels);
  setRegion(file, shop.name + "_options", out.options);
});
(CATALOG.trades || []).forEach(function (t) {
  var file = path.join(SCENES, t.file);
  setRegion(file, t.name + "_cart_pass", genCartPass(t));
  if (t.buyShop) setRegion(file, t.name + "_panel_rows", genPanelRows(t));
});
pending[path.join(GAME, "trade-data.generated.js")] = genTradeData();
pending[path.join(GAME, "discard-data.generated.js")] = genDiscardData();

// ---------------------------------------------------------------- discard data (2026-10-26, the user: a way to throw items away, with quest items and the horse protected)
// What the discard rules (web/mygame/discard.js) need about every catalog item: its kind, and its optional keep tag (the reason it cannot be thrown away, and optionally the stat that releases it
// once the quest is over): "keep": "reason"  or  "keep": { "reason": "...", "until": "<stat name>" }  or  "until": { "var": "<stat>", "in": ["a", "b"] }. Items that are not in the catalog (the hand-written
// story pieces) are not listed here, and the rules treat them as protected.
function genDiscardData() {
  var L = ["/* discard-data.generated.js -- generated by tools/gen_gear.js from tools/gear_catalog.json; do not edit. What web/mygame/discard.js knows about each catalog item. */", "window.DISCARD_DATA = {"];
  items.forEach(function (it, i) {
    var e = { kind: it.kind };
    if (it.keep) e.keep = it.keep;
    // THEFT (2026-12-23, the designer): what a robber or a thief may take (discard.js theftPlan). A gem or a piece of jewelry (kind "valuable" or tradeGroup "valuable") may be taken,
    // unless it is magic; "steal": true adds any other item (a gold candlestick, a trade good worth lifting), "steal": false protects one. A keep tag still protects at play time, so a
    // quest piece is never taken while its quest needs it. Weapons, armor, tools, food and magic items are never on the list unless tagged.
    var magic = !!(it.magic || (it.loadout && it.loadout.magic) || /^scroll_/.test(it.id));
    var steal = it.steal === true || (it.steal !== false && !magic && (it.kind === "valuable" || it.tradeGroup === "valuable"));
    if (steal) { e.steal = true; e.value = it.retail || 0; e.title = it.title || it.name; }
    L.push("  " + q(it.id) + ": " + JSON.stringify(e) + (i < items.length - 1 ? "," : ""));
  });
  L.push("};");
  return L.join("\n") + "\n";
}

// ---------------------------------------------------------------- write or check
var stale = [];
Object.keys(pending).forEach(function (p) {
  var current = fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
  // Compared with line endings ignored: a file with mixed or different endings is not a stale one.
  if (current === null || current.replace(/\r\n/g, "\n") !== pending[p].replace(/\r\n/g, "\n")) {
    stale.push(path.relative(ROOT, p));
    if (!CHECK) fs.writeFileSync(p, pending[p]);
  }
});
if (CHECK) {
  if (stale.length) { console.error("gen_gear: generated blocks are stale in:\n  " + stale.join("\n  ") + "\nRun: node tools/gen_gear.js"); process.exit(1); }
  console.log("gen_gear: all generated blocks are up to date (" + items.length + " items, " + CATALOG.shops.length + " shop menus).");
} else {
  console.log("gen_gear: " + items.length + " items, " + CATALOG.shops.length + " shop menus; " + (stale.length ? "rewrote " + stale.join(", ") : "nothing changed") + ".");
  require("./build_startup.js").write();
}
