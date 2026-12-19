// Exercise the actual inline HUD renderer with resolved enemy slots.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const read = file => fs.readFileSync(path.join(__dirname, "../web/mygame", file), "utf8");
const html = read("index.html");
const ctx = { stats: {}, fmt: v => v, isTruthy: v => v === true || v === "true" };
ctx.window = ctx;
vm.runInNewContext(read("enemy-catalog.generated.js"), ctx);
vm.runInNewContext(html.slice(html.indexOf("  function esc(v) {"), html.indexOf("  function combatantAttr(")), ctx);

function render(slot, fields) {
  const s = { combat_round: 1 };
  const values = { name: "Captain <A>", type_id: "knifeman", creature_type: "humanoid",
    hp: 11, max_hp: 11, ac: 13, atk_bonus: 4, dmg_dice_sides: 6, dmg_bonus: 2,
    dmg_type: "piercing", size: "medium", weapon_type: "melee", range: 1,
    defense_known: false, ...fields };
  for (const [k,v] of Object.entries(values)) s["combat_enemy" + slot + "_" + k] = v;
  ctx.stats = Object.freeze(s);
  return ctx.tipHtml(ctx.combatantInfo("enemy", slot));
}

const wolf = render(2, { name: "Grey Wolf 2", type_id: "beast", creature_type: "beast", strength: 13 });
assert.match(wolf, /Wolf &middot; Medium Beast/);
assert.match(wolf, /1d6\+2 piercing/);
assert.doesNotMatch(wolf, /tExtra|eGroup|close and attack/);
const captain = render(1, { ability_1: "multiattack", ability_uses_1: -1,
  ability_3: "net", ability_uses_3: 1, immune_types: "fire poison", immune_prone: true,
  resist_types: "cold", vulnerable_types: "radiant", nonmagic: "resist", nonmagic_silvered: true });
for (const str of ["Captain &lt;A&gt;", "Knifeman", "Multiattack (2 attacks)", "Net ×1",
  "Fire", "Poison", "Prone", "Cold", "Radiant", "unless silvered"]) assert.ok(captain.includes(str), str);
const mage = render(3, { type_id: "hedge_mage", spell_base_id: "poison_spray", cast_dc: 14,
  cast_spell_1: "poison_spray", cast_spell_2: "burning_hands", cast_uses_2: 3,
  cast_spell_3: "shield", cast_uses_3: 0 });
assert.equal(mage.match(/Poison Spray/g).length, 1);
assert.match(mage, /Hedge-Mage.*Save DC.*14.*Burning Hands ×3.*Shield \(spent\)/);
console.log("Enemy tooltip checks passed");

vm.runInNewContext(html.slice(html.indexOf("  function rangeTierName("), html.indexOf("  function enemyHoldingAlly(")), ctx);
function ally(slot, fields) {
  const stats = { combat_round: 2, combat_enemy1_name: "Archer <1>", combat_enemy1_hp: 5,
    hex_active: true, hex_target_slot: slot, scenery_combat_place: "harwick_arena" };
  const values = { name: "Pearl", flavor_type: "guard", creature_type: "humanoid",
    strength: 10, dexterity: 10, constitution: 10, intelligence: 10, wisdom: 10, charisma: 10,
    hp: 15, max_hp: 17, ac: 14, atk_bonus: 5, dmg_dice_sides: 8, dmg_bonus: 3,
    dmg_type: "slashing", weapon_type: "melee", target: 1, range: 0, ...fields };
  for (const [key, value] of Object.entries(values)) stats["combat_ally" + slot + "_" + key] = value;
  ctx.stats = Object.freeze(stats);
  return ctx.tipHtml(ctx.combatantInfo("ally", slot));
}
const pearl = ally(1, { temp_hp: 3, resist_types: "cold", bane_expires_round: 2, sneak_dice: 2 });
assert.equal(pearl.match(/class="tAb"/g).length, 6);
for (const text of ["allySheet", "15/17", "1d8+3 slashing", "Cold", "Temp HP", "Baned",
  "Sneak Attack (2d6)", "fighting Archer &lt;1&gt; (in melee)"]) assert.ok(pearl.includes(text), text);
assert.doesNotMatch(pearl, /Guard|Hexed|undefined|NaN/);
const duelist = ally(2, { ability_role: "swordsman", ability_3: "feint", ability_uses_3: -1,
  ability_1: "multiattack", ability_uses_1: 0 });
assert.match(duelist, /Swordsman.*Multiattack \(2 attacks\) \(spent\).*Feint/);
const caster = ally(4, { name: "Wren", flavor_type: "hedge_mage", intelligence: 16,
  cast_spell_1: "hold_person", cast_uses_1: 0, cast_spell_2: "shatter", cast_uses_2: 2,
  cast_spell_3: "fire_bolt", cast_uses_3: 99, cast_dc: 13, cast_atk_bonus: 5,
  sidearm_weapon_type: "melee", sidearm_atk_bonus: 3, sidearm_dmg_dice_sides: 4,
  sidearm_dmg_bonus: 1, sidearm_dmg_type: "piercing" });
for (const text of ["Fire Bolt", "Hold Person (spent)", "Shatter ×2", "Save DC 13", "Atk +5",
  "Sidearm", "1d4+1 piercing"]) assert.ok(caster.includes(text), text);
assert.doesNotMatch(caster, /×99|undefined|NaN/);
console.log("Ally tooltip checks passed");

// Use the HUD's actual occupant and token renderers, including friendly targeting.
for (const [start, end] of [["laneOccupants", "chipHtml"], ["stageAuraHtml", "battleStageHtml"]]) {
  vm.runInNewContext(html.slice(html.indexOf("  function " + start + "("), html.indexOf("  function " + end + "(")), ctx);
}
ctx.linkKey = null;
ctx.actingNextKey = "ally:1";
const field = ctx.stats = { combat_ally_slot_cap: 4, combat_enemy_slot_cap: 1,
  combat_friendly_targeting_active: true, combat_friendly_target: 1, combat_lane_player_position: 2,
  combat_ally1_name: "Pearl", combat_ally1_position: 5, combat_ally1_hp: 0, combat_ally1_max_hp: 17,
  combat_ally1_ac: 14, combat_ally1_target: 1, combat_ally1_bleeding: 1, combat_ally1_temp_hp: 3,
  combat_ally2_name: "Reserve", combat_ally2_position: 5, combat_ally2_hp: 0, combat_ally2_max_hp: 12, combat_ally2_out: "reserve",
  combat_ally3_name: "none", combat_ally3_position: 5, combat_ally3_hp: 0, combat_ally3_max_hp: 0,
  combat_enemy1_name: "Spearman", combat_enemy1_position: 5, combat_enemy1_hp: 0, combat_enemy1_max_hp: 10 };
assert.equal(ctx.laneOccupants(field, 5).length, 0);
const fallen = ctx.stageOccupants(field, 5);
assert.equal(fallen.length, 2);
const token = ctx.stageTokenHtml(field, fallen.find(o => o.kind === "ally"));
assert.match(token, /ally isDown.*data-combatant="ally:1".*<i>A<\/i>.*Pearl.*Down/);
assert.doesNotMatch(token, /data-friendly|data-target|isNext|isPicked|stagePips/);
const card = ctx.tipHtml(ctx.combatantInfo("ally", 1));
assert.match(card, /Down.*0\/17/);
assert.doesNotMatch(card, /fighting|Bleeding|Temp HP/);
field.combat_lane_player_position = 3;
assert.equal(ctx.stageOccupants(field, 5).length, 2);
field.combat_ally1_hp = 9;
field.combat_ally1_position = 4;
assert.equal(ctx.stageOccupants(field, 5).length, 1);
assert.equal(ctx.laneOccupants(field, 4).length, 1);
console.log("Fallen battlefield token checks passed");
