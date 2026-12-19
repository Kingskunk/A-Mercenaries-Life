// Run each ally weapon ability through the real turn and refresh paths.
const assert = require("node:assert/strict");
const { play } = require("./scripted_play.js");
const base = require("./play_scripts/combat/ability_ally_multiattack.json");
const book = require("./ability_book.json").abilities;

function check(scenario, id) {
  const r = play(scenario);
  for (const issues of [r.errors, r.deadSpace, r.refreshDiffs, r.expectFails]) assert.deepEqual(issues, [], id);
  const log = r.events.filter(e => e.type === "prose").map(e => e.text).join(" ");
  console.log(id, "passed", r.refreshChecks, "refresh checks");
  return log;
}

const first = check(base, "bleeding_cut");
assert.equal(first.split("(Multiattack) Attack Roll").length - 1, 1);
for (const id of ["feint", "hook_and_pull", "dazing_blow", "pinning_thrust", "poisoned_blade",
  "hobbling_shot", "blinding_stone", "stunning_blow", "offhand_knife"]) {
  const sc = JSON.parse(JSON.stringify(base));
  const ranged = id === "hobbling_shot" || id === "blinding_stone";
  const a = book[id];
  Object.assign(sc.stats, {
    combat_ally_lib_1: ranged ? (id === "hobbling_shot" ? "archer" : "slinger") : "guard",
    combat_ally1_range: ranged ? 2 : 0,
    combat_ally1_ability_1_override: id === "offhand_knife" ? "" : "multiattack",
    combat_ally1_ability_2_override: id === "stunning_blow" ? "" : "venom",
    combat_ally1_ability_3_override: ranged ? "" : id
  });
  sc.expect = { vars: { combat_ally1_ability_3: id }, text: [a.name, a.condition_name || a.effect_name || "Off-hand Knife"] };
  const log = check(sc, id);
  if (id === "feint") assert.match(log, /Advantage . Off-Guard/);
  if (id === "hook_and_pull") assert.match(log, /Advantage . Off-Balance/);
  if (id === "poisoned_blade") assert.match(log, /Disadvantage . Poisoned/);
}

const party = JSON.parse(JSON.stringify(base));
Object.assign(party.stats, { combat_ally_lib_2: "archer", combat_ally_lib_3: "guard",
  combat_ally_lib_4: "slinger", combat_ally2_ability_3_override: "none",
  combat_ally3_ability_1_override: "feint", combat_ally4_ability_2_override: "multiattack",
  combat_ally_ability_1_override: "none", combat_ally1_ability_2_override: "undead_fortitude" });
party.steps = [];
party.expect = { vars: { combat_ally1_ability_1: "", combat_ally1_ability_2: "", combat_ally2_ability_3: "",
  combat_ally3_ability_1: "feint", combat_ally4_ability_2: "multiattack", combat_ally4_ability_3: "blinding_stone" } };
check(party, "independent slots and overrides");
