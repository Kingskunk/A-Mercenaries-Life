#!/usr/bin/env node
/*
 * gen_enemies.js -- generates the enemy type library in web/mygame/scenes/combat_types.txt from tools/enemy_catalog.json.
 *
 * WHY: each enemy type used to be a hand-written apply_type_<name> label with every line written twice, once for
 * slot 1's bare combat_enemy_* names and once for the numbered slots, plus a line in five separate mapping labels
 * (dispatch, behaviour profile, size, creature type, reach). Adding a type meant about seven edits, adding a per-type
 * field meant about thirty, and the two copies could drift apart (the Mire-Rat's DEX did). Now a type is one
 * catalog entry, and each label below is written once for every slot through a prefix.
 *
 * HOW: the same GEN:BEGIN/GEN:END marker-block replacement gen_gear.js and gen_spells.js use, so a block is
 * never hand-edited -- the next run overwrites it. Indentation is taken from the BEGIN line.
 *
 * Usage: node tools/gen_enemies.js [--check]      --check exits 1 if any block is stale (for lint/CI)
 * Then:  node tools/test_enemy_catalog.js          builds every type in the real engine and checks the result
 */
"use strict";
var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");
var SCENES = path.join(ROOT, "web", "mygame", "scenes");
var TYPES_FILE = path.join(SCENES, "combat_types.txt");
var PROSE_FILE = path.join(SCENES, "combat_prose.txt");
var DATA_FILE = path.join(ROOT, "web", "mygame", "enemy-catalog.generated.js");
var CATALOG = JSON.parse(fs.readFileSync(path.join(__dirname, "enemy_catalog.json"), "utf8"));
var CHECK = process.argv.indexOf("--check") !== -1;
var types = CATALOG.types;
var ABILITY_BOOK = JSON.parse(fs.readFileSync(path.join(__dirname, "ability_book.json"), "utf8")).abilities;
var SPELL_BOOK = JSON.parse(fs.readFileSync(path.join(__dirname, "spell_book.json"), "utf8"));

// ---------------------------------------------------------------- validation
var ABILITIES = ["strength", "dexterity", "constitution", "intelligence", "wisdom", "charisma"];
var CREATURE_TYPES = { humanoid: 1, beast: 1, plant: 1, undead: 1, giant: 1, monstrosity: 1 };
var SIZES = { small: 1, medium: 1, large: 1 };
var REACH = { touch: 1, short: 1, medium: 1, long: 1 };
var MORALE = { fearless: 1, steady: 1, normal: 1, skittish: 1 };
var WEAPONS = { melee: 1, ranged: 1 };
var DMG_TYPES = { slashing: 1, piercing: 1, bludgeoning: 1, poison: 1, fire: 1, cold: 1, lightning: 1, thunder: 1, acid: 1, necrotic: 1, radiant: 1, psychic: 1, force: 1 };
// The profiles resolve_behavior_profile knows (feral is its default: every knob at zero).
var typesSource = fs.readFileSync(TYPES_FILE, "utf8");
var PROFILES = { feral: 1 };
(typesSource.match(/rbp_profile = "([a-z_]+)"/g) || []).forEach(function (m) { PROFILES[m.match(/"([a-z_]+)"/)[1]] = 1; });
var prose = fs.readFileSync(PROSE_FILE, "utf8");

var problems = [];
function bad(t, msg) { problems.push("enemy '" + (t.id || "?") + "': " + msg); }
function isInt(v) { return typeof v === "number" && Math.floor(v) === v; }
function dmgType(t, where, v) { if (!DMG_TYPES[v]) bad(t, where + " damage type '" + v + "' is not one of " + Object.keys(DMG_TYPES).join(" | ")); }
var seen = {};
types.forEach(function (t) {
  if (!/^[a-z][a-z0-9_]*$/.test(t.id || "")) bad(t, "id must be lower_snake_case");
  if (seen[t.id]) bad(t, "duplicate id");
  seen[t.id] = 1;
  ["name", "epithet"].forEach(function (k) { if (typeof t[k] !== "string" || !t[k]) bad(t, "needs a " + k); });
  ["hp", "ac"].forEach(function (k) { if (!isInt(t[k]) || t[k] < 1) bad(t, k + " must be a whole number above 0"); });
  if (!CREATURE_TYPES[t.creature_type]) bad(t, "creature_type must be " + Object.keys(CREATURE_TYPES).join(" | "));
  if (!SIZES[t.size]) bad(t, "size must be " + Object.keys(SIZES).join(" | "));
  if (!isInt(t.proficiency) || t.proficiency < 1 || t.proficiency > 9) bad(t, "proficiency must be a whole number from 1 to 9 (+2 is levels 1-4)");
  if (!isInt(t.resolve) || t.resolve < 0 || t.resolve > 10) bad(t, "resolve must be a whole number from 0 to 10");
  if (!MORALE[t.morale]) bad(t, "morale must be " + Object.keys(MORALE).join(" | "));
  if (t.natural !== undefined && t.natural !== true) bad(t, "natural is true, or left out");
  if (!PROFILES[t.profile]) bad(t, "profile '" + t.profile + "' is not one resolve_behavior_profile knows (" + Object.keys(PROFILES).join(" | ") + ")");
  var a = t.attack || {};
  if (!WEAPONS[a.weapon_type]) bad(t, "attack.weapon_type must be melee | ranged");
  if (!isInt(a.dice) || a.dice < 1) bad(t, "attack.dice must be the damage die's sides");
  dmgType(t, "attack", a.dmg_type);
  ["atk_bonus", "dmg_bonus"].forEach(function (k) { if (a[k] !== undefined && !isInt(a[k])) bad(t, "attack." + k + " must be a whole number"); });
  if (t.reach !== undefined) {
    if (!REACH[t.reach]) bad(t, "reach must be " + Object.keys(REACH).join(" | "));
    if (a.weapon_type !== "ranged") bad(t, "reach only applies to a ranged type");
  }
  ABILITIES.forEach(function (k) {
    var r = (t.abilities || {})[k];
    if (!Array.isArray(r) || r.length !== 2 || !isInt(r[0]) || !isInt(r[1]) || r[0] > r[1] || r[0] < 1 || r[1] > 30) bad(t, "abilities." + k + " must be [low, high]");
  });
  Object.keys(t.abilities || {}).forEach(function (k) { if (ABILITIES.indexOf(k) === -1) bad(t, "unknown ability '" + k + "'"); });
  // A type's special move or rule is an assigned ability (COMBAT_ENGINE_PLAN.md 3.4a): default_ability names a tools/ability_book.json id, which goes into ability slot 3.
  if (t.move2 !== undefined) bad(t, "move2 is retired: name an attack_variant in tools/ability_book.json as default_ability");
  if (t.default_ability !== undefined && !ABILITY_BOOK[t.default_ability]) bad(t, "default_ability '" + t.default_ability + "' is not in tools/ability_book.json");
  if (t.second_ability !== undefined && !ABILITY_BOOK[t.second_ability]) bad(t, "second_ability '" + t.second_ability + "' is not in tools/ability_book.json");
  if (t.third_ability !== undefined && !ABILITY_BOOK[t.third_ability]) bad(t, "third_ability '" + t.third_ability + "' is not in tools/ability_book.json");
  if (t.sidearm) {
    var s = t.sidearm;
    var SAVE_ABILITIES = ["strength", "dexterity", "constitution", "intelligence", "wisdom", "charisma"];
    if (!WEAPONS[s.weapon_type]) bad(t, "sidearm.weapon_type must be melee | ranged");
    if (!isInt(s.dice)) bad(t, "sidearm.dice must be the damage die's sides");
    if (s.dmg_dice !== undefined && (!isInt(s.dmg_dice) || s.dmg_dice < 1)) bad(t, "sidearm.dmg_dice must be >= 1");
    dmgType(t, "sidearm", s.dmg_type);
    ["atk_bonus", "dmg_bonus"].forEach(function (k) { if (s[k] !== "weapon" && !isInt(s[k])) bad(t, "sidearm." + k + " must be a whole number or \"weapon\""); });
    if (s.save_stat !== undefined) {
      if (SAVE_ABILITIES.indexOf(s.save_stat) === -1) bad(t, "sidearm.save_stat must be one of " + SAVE_ABILITIES.join(" | "));
      if (s.save_dc === undefined) bad(t, "sidearm.save_dc is required when sidearm.save_stat is set");
      if (typeof s.save_dc === "string") {
        if (!t.abilities || !t.abilities[s.save_dc]) bad(t, "sidearm.save_dc ability " + s.save_dc + " must exist in abilities");
        if (!isInt(t.proficiency)) bad(t, "sidearm.save_dc ability derivation requires integer proficiency");
      } else if (!isInt(s.save_dc) || s.save_dc < 1) {
        bad(t, "sidearm.save_dc must be a positive integer or ability name");
      }
      if (s.save_half !== undefined && typeof s.save_half !== "boolean") bad(t, "sidearm.save_half must be true | false");
    }
  }
  // A spellsword's ranged cantrip, and the leveled spells a type carries itself (2026-12-29).
  if (t.cantrip !== undefined) {
    var cb = (SPELL_BOOK.cantrips || {})[t.cantrip];
    if (t.profile !== "spellsword") bad(t, "cantrip only applies to the spellsword profile (a fight gives other casters theirs)");
    if (!cb || !cb.combat || !cb.combat.npc_lines) bad(t, "cantrip '" + t.cantrip + "' is not a tools/spell_book.json cantrip with npc_lines");
  } else if (t.profile === "spellsword") bad(t, "a spellsword needs a cantrip");
  if (t.spells !== undefined) {
    if (!Array.isArray(t.spells) || t.spells.length > 3) bad(t, "spells must be a list of up to 3");
    else t.spells.forEach(function (sp) {
      // Booming Blade is the one cantrip a cast place takes in the catalog: a swing of the type's own melee weapon, at will with uses 99 (combat_ai.txt npc_booming_pick).
      if (sp.id === "booming_blade") {
        if (a.weapon_type !== "melee") bad(t, "booming_blade needs a melee weapon");
        if (t.profile === "spellsword") bad(t, "a spellsword already chooses Booming Blade for itself");
      } else if (!(SPELL_BOOK.learnable || {})[sp.id]) bad(t, "spell '" + sp.id + "' is not a leveled spell in tools/spell_book.json");
      if (!isInt(sp.uses) || sp.uses < 1) bad(t, "spell '" + sp.id + "' needs uses (1 or more)");
      if (!isInt(sp.chance) || sp.chance < 1 || sp.chance > 100) bad(t, "spell '" + sp.id + "' needs a chance from 1 to 100");
    });
  }
  if (t.stun !== undefined && (!t.stun || !t.stun.name || !t.stun.icon)) bad(t, "stun needs a name and an icon");
  if (t.vulnerable !== undefined) String(t.vulnerable).split(/\s+/).forEach(function (v) { dmgType(t, "vulnerable", v); });
  if (t.immune !== undefined) String(t.immune).split(/\s+/).forEach(function (v) { dmgType(t, "immune", v); });
  if (t.resist !== undefined) String(t.resist).split(/\s+/).forEach(function (v) { dmgType(t, "resist", v); });
  // The type's own hit, miss and special-move lines: fight_narrate_enemy_turn finds them by flavor_type.
  if (prose.indexOf("*label flavor_type_" + t.id + "\n") === -1 && prose.indexOf("*label flavor_type_" + t.id + "\r\n") === -1) {
    bad(t, "has no *label flavor_type_" + t.id + " in combat_prose.txt (write its hit and miss lines first)");
  }
  if (prose.indexOf('(fft_type = "' + t.id + '")') === -1) bad(t, "is not listed in combat_prose.txt flavor_from_type");
});
if (problems.length) { console.error("gen_enemies: tools/enemy_catalog.json has problems:\n  " + problems.join("\n  ")); process.exit(1); }

// ---------------------------------------------------------------- generation
function q(s) { return JSON.stringify(String(s)); }
function set(field, value) { return "*set {(apt_p & " + q(field) + ")} " + value; }

// Lines for an enemy's slot alone: fields no ally has.
function enemyOnly(L, lines) {
  L.push("*if (not(combat_apply_side = \"ally\"))");
  lines.forEach(function (l) { L.push("  " + l); });
}
function genTypeLabel(t) {
  var L = [];
  L.push("*label apply_type_" + t.id);
  (t.notes || []).forEach(function (n) { L.push("*comment " + n); });
  L.push("*comment One block for every slot: apt_p is the bare combat_enemy_ prefix for slot 1 and combat_enemyN_ for the rest.");
  L.push("*comment apt_n is always the numbered slot. For an ally taking this type (apply_ally_type) both are that ally's slot.");
  L.push("*temp apt_p \"combat_enemy_\"");
  L.push("*temp apt_n ((\"combat_enemy\" & combat_apply_slot) & \"_\")");
  L.push("*if (combat_apply_slot > 1)");
  L.push("  *set apt_p apt_n");
  L.push("*if (combat_apply_side = \"ally\")");
  L.push("  *set apt_n ((\"combat_ally\" & combat_apply_ally_slot) & \"_\")");
  L.push("  *set apt_p apt_n");
  L.push(set("name", q(t.name)));
  L.push(set("hp", t.hp));
  L.push(set("max_hp", t.hp));
  L.push(set("ac", t.ac));
  L.push(set("dmg_dice_sides", t.attack.dice));
  L.push(set("epithet", q(t.epithet)));
  L.push(set("dmg_type", q(t.attack.dmg_type)));
  // weapon_type must be written before apply_derived_combat_bonuses, which reads it to pick DEX over STR.
  if (t.attack.weapon_type !== "melee") L.push(set("weapon_type", q(t.attack.weapon_type)));
  if (t.default_ability !== undefined) {
    if (ABILITY_BOOK[t.default_ability].kind === "attack_variant") L.push("*comment Its special move is an assigned ability (3.4a): the type default in ability slot 3, loaded into move2_* by combat_abilities ability_refresh_variant.");
    L.push("*gosub_scene combat_abilities ability_type_default " + q(t.default_ability));
  }
  if (t.second_ability !== undefined) L.push("*gosub_scene combat_abilities ability_type_second " + q(t.second_ability));
  if (t.third_ability !== undefined) L.push("*gosub_scene combat_abilities ability_type_third " + q(t.third_ability));
  // Proficiency before the derived bonuses (apply_derived_combat_bonuses adds it to the attack roll). Slot 1's is also written to its numbered
  // combat_enemy1_ slot, where Intimidate reads it, like resolve.
  L.push(set("prof", t.proficiency));
  L.push("*set {(apt_n & \"prof\")} " + t.proficiency);
  // Resolve and the stunning blow have no ally counterpart, so an ally leaves them out (enemyOnly).
  enemyOnly(L, ["*set {((\"combat_enemy\" & combat_apply_slot) & \"_resolve\")} " + t.resolve]);
  ABILITIES.forEach(function (k) {
    L.push("*gosub apply_ability_score_range apt_p " + q(k) + " " + t.abilities[k][0] + " " + t.abilities[k][1]);
  });
  L.push("*gosub apply_derived_combat_bonuses apt_p");
  if (t.attack.atk_bonus !== undefined) L.push(set("atk_bonus", t.attack.atk_bonus));
  if (t.attack.dmg_bonus !== undefined) L.push(set("dmg_bonus", t.attack.dmg_bonus));
  if (t.sidearm) {
    var s = t.sidearm;
    L.push(set("sidearm_weapon_type", q(s.weapon_type)));
    L.push(set("sidearm_atk_bonus", s.atk_bonus === "weapon" ? "{(apt_p & \"atk_bonus\")}" : s.atk_bonus));
    L.push(set("sidearm_dmg_dice_sides", s.dice));
    L.push(set("sidearm_dmg_bonus", s.dmg_bonus === "weapon" ? "{(apt_p & \"dmg_bonus\")}" : s.dmg_bonus));
    L.push(set("sidearm_dmg_type", q(s.dmg_type)));
    if (s.dmg_dice !== undefined) enemyOnly(L, [set("sidearm_dmg_dice", s.dmg_dice)]);
    if (s.save_stat !== undefined) {
      // Save DC derivation: when save_dc names an ability ("intelligence"), derive 8 + proficiency + mod(max_score).
      var saveDc = typeof s.save_dc === "string"
        ? 8 + t.proficiency + Math.floor((t.abilities[s.save_dc][1] - 10) / 2)
        : s.save_dc;
      var saveLines = [set("sidearm_save_stat", q(s.save_stat)), set("sidearm_save_dc", saveDc)];
      if (s.save_half !== undefined) saveLines.push(set("sidearm_save_half", s.save_half));
      enemyOnly(L, saveLines);
    }
  }
  // Spells live on the numbered slot, slot 1 included, as the fight's own overrides write them. Set only into an empty place, so a replay of the opening page never hands a use back.
  function slotField(k) { return "{(apt_n & " + q(k) + ")}"; }
  if (t.cantrip) L.push("*set " + slotField("cantrip") + " " + q(t.cantrip));
  (t.spells || []).forEach(function (sp, i) {
    var n = i + 1;
    L.push("*if (" + slotField("cast_spell_" + n) + " = \"\")");
    L.push("  *set " + slotField("cast_spell_" + n) + " " + q(sp.id));
    L.push("  *set " + slotField("cast_uses_" + n) + " " + sp.uses);
    L.push("  *set " + slotField("cast_chance_" + n) + " " + sp.chance);
  });
  if (t.vulnerable) L.push(set("vulnerable_types", q(t.vulnerable)));
  if (t.immune) L.push(set("immune_types", q(t.immune)));
  if (t.resist) L.push(set("resist_types", q(t.resist)));
  if (t.immune_prone) L.push(set("immune_prone", "true"));
  if (t.stun) {
    enemyOnly(L, [set("inflicts_stun", "true"), set("stun_name", q(t.stun.name)), set("stun_icon", q(t.stun.icon))]);
  }
  L.push("*return");
  return L;
}
function genTypeLabels() {
  var L = [];
  types.forEach(function (t, i) { if (i) L.push(""); L.push.apply(L, genTypeLabel(t)); });
  return L;
}
function genDispatch() {
  var L = [];
  types.forEach(function (t) { L.push("*if (combat_apply_type = " + q(t.id) + ")", "  *gosub apply_type_" + t.id); });
  return L;
}
// A mapping label's lines: one *if per type whose value differs from the label's default.
function genMap(param, variable, field, dflt) {
  var L = [];
  types.forEach(function (t) {
    var v = t[field] === undefined ? dflt : t[field];
    if (v !== dflt) L.push("*if (" + param + " = " + q(t.id) + ")", "  *set " + variable + " " + q(v));
  });
  return L;
}
// The creature type map has no default (an empty value is reserved for hand-authored combatants), so every type is listed.
// tools/check_enemy_creature_types.js reads these lines.
function genCreatureMap() {
  var L = [];
  types.forEach(function (t) { L.push("*if (aect_type = " + q(t.id) + ")", "  *set aect_value " + q(t.creature_type)); });
  return L;
}

// ---------------------------------------------------------------- the ally side (2026-12-29)
// Every catalog type can be an ally with nothing more to write. The hand-written ally types keep their ids: whatever apply_ally_type names outside a generated block is one, read here
// from the scene, so an ally type written later takes over from the catalog's by itself.
function outsideBlocks(src) { return src.replace(/^[ \t]*\*comment GEN:BEGIN [\s\S]*?^[ \t]*\*comment GEN:END .*$/gm, ""); }
var handWritten = [];
(outsideBlocks(typesSource).match(/\*if \(combat_apply_ally_type = "[a-z0-9_]+"\)\r?\n\s+\*gosub apply_allytype_[a-z0-9_]+/g) || []).forEach(function (m) {
  handWritten.push({ id: m.match(/"([a-z0-9_]+)"/)[1], label: m.match(/apply_allytype_[a-z0-9_]+/)[0] });
});
if (!handWritten.length) { console.error("gen_enemies: no hand-written ally types found in combat_types.txt apply_ally_type"); process.exit(1); }
var isHandWritten = {};
handWritten.forEach(function (h) { isHandWritten[h.id] = 1; });
var allyTypes = types.filter(function (t) { return !isHandWritten[t.id]; });
function genAllyDispatch() {
  var L = [];
  allyTypes.forEach(function (t) { L.push("*if (combat_apply_ally_type = " + q(t.id) + ")", "  *gosub apply_type_" + t.id); });
  return L;
}
function genAllyMap(param, variable, field) {
  var L = [];
  allyTypes.forEach(function (t) { L.push("*if (" + param + " = " + q(t.id) + ")", "  *set " + variable + " " + q(t[field])); });
  return L;
}

// ---------------------------------------------------------------- marker block replacement (see gen_gear.js)
var text = typesSource;
function markerIndex(rows, kind, name) {
  var tag = "GEN:" + kind + " " + name;
  for (var i = 0; i < rows.length; i++) {
    var body = rows[i].replace(/^\s*\*comment\s+/, "").trim();
    if (body === tag || body.indexOf(tag + " ") === 0) return i;
  }
  return -1;
}
function setRegion(name, lines) {
  var rows = text.split("\n");
  var b = markerIndex(rows, "BEGIN", name);
  var e = markerIndex(rows, "END", name);
  if (b < 0) throw new Error("combat_types.txt: missing marker  GEN:BEGIN " + name);
  if (e < 0 || e < b) throw new Error("combat_types.txt: missing marker  GEN:END " + name);
  var indent = rows[b].slice(0, rows[b].length - rows[b].trimLeft().length);
  var body = lines.map(function (l) { return l.length ? indent + l : l; });
  text = rows.slice(0, b + 1).concat(body, rows.slice(e)).join("\n");
}
setRegion("enemy_profile_map", genMap("aeb_type", "aeb_profile", "profile", "feral"));
setRegion("enemy_reach_map", genMap("aer_type", "aer_class", "reach", "long"));
setRegion("enemy_size_map", genMap("aes_type", "aes_size", "size", "medium"));
setRegion("enemy_morale_map", genMap("aem_type", "aem_morale", "morale", "normal"));
setRegion("enemy_creature_type_map", genCreatureMap());
setRegion("enemy_type_dispatch", genDispatch());
setRegion("enemy_type_labels", genTypeLabels());
setRegion("ally_type_dispatch", genAllyDispatch());
setRegion("ally_profile_map", genAllyMap("aab_type", "aab_profile", "profile"));
setRegion("ally_creature_type_map", genAllyMap("combat_apply_ally_type", "aat_ctype", "creature_type"));
setRegion("ally_morale_map", genAllyMap("combat_apply_ally_type", "aat_morale", "morale"));

// ---------------------------------------------------------------- web/mygame/enemy-catalog.generated.js
function buildCatalogJs() {
  var enemies = types.map(function (t) {
    var ab = [];
    if (t.default_ability) ab.push(t.default_ability);
    if (t.second_ability) ab.push(t.second_ability);
    if (t.third_ability) ab.push(t.third_ability);
    return {
      id: t.id,
      name: t.name,
      hp: t.hp,
      ac: t.ac,
      creature_type: t.creature_type,
      size: t.size,
      morale: t.morale,
      profile: t.profile,
      weapon_type: t.attack.weapon_type,
      dmg_dice: t.attack.dice,
      dmg_type: t.attack.dmg_type,
      natural: !!t.natural,
      immune: t.immune || "",
      resist: t.resist || "",
      vulnerable: t.vulnerable || "",
      immune_prone: !!t.immune_prone,
      abilities: ab
    };
  });
  var abilities = {};
  Object.keys(ABILITY_BOOK).sort().forEach(function (id) {
    var a = ABILITY_BOOK[id];
    abilities[id] = { id: id, name: a.name, kind: a.kind, desc: a.desc || "" };
  });
  var spells = [];
  ["cantrips", "learnable"].forEach(function (sec) {
    var map = SPELL_BOOK[sec] || {};
    Object.keys(map).sort().forEach(function (id) {
      var sp = map[id];
      if (sp && sp.combat && (sp.combat.npc_lines || sp.combat.npc_use)) {
        // use: "" a spell it casts at someone; "ward" one it holds for itself; "strike" its own weapon's swing; "move" one that carries it further (combat.npc_use).
        spells.push({ id: id, name: sp.name, level: sp.combat.slot_level, resolution: sp.combat.resolution, use: sp.combat.npc_use || "" });
      }
    });
  });
  spells.sort(function (a, b) { return a.level - b.level || a.name.localeCompare(b.name); });
  // Who can fight on the player's side: the hand-written ally types, their numbers read from their own labels, and every catalog type that has none.
  // abilities are the ones an ally can use: extra attacks, riders, special arrows, weapon coatings and special moves, never a grapple (combat_abilities.txt ally_load_abilities).
  function allyCan(id) {
    var a = ABILITY_BOOK[id];
    return a.kind === "extra_attack" || a.kind === "on_hit_rider" || a.kind === "special_arrow" || a.kind === "weapon_coating" || (a.kind === "attack_variant" && a.condition_name !== "Grappled");
  }
  var allies = handWritten.map(function (h) {
    var source = typesSource.replace(/\r\n/g, "\n");   // a Windows checkout has CRLF line ends
    var body = source.slice(source.indexOf("*label " + h.label + "\n"));
    body = body.slice(0, body.indexOf("\n*return"));
    function field(k) {
      var m = body.match(new RegExp("\\*set \\{\\([a-z]+_p & \"" + k + "\"\\)\\} \"?([^\"\\n]*)\"?"));
      return m ? m[1] : "";
    }
    return { id: h.id, name: field("name"), hp: Number(field("hp")) || 0, ac: Number(field("ac")) || 0, weapon_type: field("weapon_type") || "melee", dmg_dice: Number(field("dmg_dice_sides")) || 0, dmg_type: field("dmg_type"), natural: /\*comment NATURAL WEAPON/.test(body), profile: "", abilities: [], own: true };
  }).concat(allyTypes.map(function (t) {
    return {
      id: t.id, name: t.name, hp: t.hp, ac: t.ac, weapon_type: t.attack.weapon_type, dmg_dice: t.attack.dice, dmg_type: t.attack.dmg_type, natural: !!t.natural, profile: t.profile,
      abilities: [t.default_ability, t.second_ability, t.third_ability].filter(function (id) { return id && allyCan(id); }), own: false
    };
  }));
  allies.forEach(function (a) { if (!a.name || !a.hp || !a.ac) throw new Error("gen_enemies: could not read the ally type '" + a.id + "' from combat_types.txt"); });
  var allyAbilities = Object.keys(abilities).filter(allyCan);
  var payload = { enemies: enemies, allies: allies, abilities: abilities, ally_abilities: allyAbilities, spells: spells };
  return (
    "/* AUTO-GENERATED by tools/gen_enemies.js from tools/enemy_catalog.json and tools/ability_book.json. Do not edit by hand. */\n" +
    "(function (root) {\n" +
    "  \"use strict\";\n" +
    "  root.ENEMY_CATALOG = " + JSON.stringify(payload, null, 2) + ";\n" +
    "})(typeof window !== \"undefined\" ? window : globalThis);\n"
  );
}
var dataText = buildCatalogJs();
var oldData = fs.existsSync(DATA_FILE) ? fs.readFileSync(DATA_FILE, "utf8") : "";

// ---------------------------------------------------------------- write or check
// Compared with line endings ignored: a file with mixed or different endings is not a stale one.
var stale = text.replace(/\r\n/g, "\n") !== typesSource.replace(/\r\n/g, "\n");
var dataStale = dataText.replace(/\r\n/g, "\n") !== oldData.replace(/\r\n/g, "\n");
if (CHECK) {
  if (stale || dataStale) {
    console.error("gen_enemies: generated output is stale (" + [stale ? "combat_types.txt" : "", dataStale ? "enemy-catalog.generated.js" : ""].filter(Boolean).join(", ") + ")\nRun: node tools/gen_enemies.js");
    process.exit(1);
  }
  console.log("gen_enemies: all generated files are up to date (" + types.length + " enemy types).");
} else {
  if (stale) fs.writeFileSync(TYPES_FILE, text);
  if (dataStale) fs.writeFileSync(DATA_FILE, dataText);
  var wrote = [stale ? "web/mygame/scenes/combat_types.txt" : "", dataStale ? "web/mygame/enemy-catalog.generated.js" : ""].filter(Boolean);
  console.log("gen_enemies: " + types.length + " enemy types; " + (wrote.length ? "rewrote " + wrote.join(" and ") : "nothing changed") + ".");
}
