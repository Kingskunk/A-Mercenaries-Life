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
