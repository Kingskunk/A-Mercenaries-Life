#!/usr/bin/env node
/*
 * check_arena_tourney.js: checks the arena tournament engine (web/mygame/arena-data.js; ARENA_TOURNAMENT_ENGINE_PLAN.md).
 *
 *   node tools/check_arena_tourney.js            run every check over many seeds and print a pass/fail summary
 *   node tools/check_arena_tourney.js --sample   also print one sample tournament (seed 4242, the player winning every round)
 *   node tools/check_arena_tourney.js --seeds=N  seeds per configuration (default 2000)
 *
 * For Harwick's settings and test fields of 8, 16 and 64, with the player's results drawn at random, it checks that:
 *   the same seed and results give the same tournament (refresh-safe); the field is the right size, with house fighters or qualifiers
 *   as the entrant count calls for and the player never dropped in qualifying; every round's matches are teams of the round's size and the
 *   winners make the next round's field; the player and the rival start in opposite halves and meet only in the round before the final
 *   (as teammates) or in the final; a quarter of the field (at most 8) is named, the rival always, with no name twice; the champion and
 *   runner-up come from the final, the semi-losers from the round before it; a player who loses is out and the rest still finishes;
 *   stronger teams win off-screen matches more often than weaker ones.
 * The fight it sets up (setFight, piece E): the same stats give the same fight; every foe starts inside its band (shooters and casters
 * further back) and several foes never all on one spot; a caster has an at-will cantrip and one to three leveled spells, all from the spells
 * with enemy lines in spell-data.js, and nobody else has any; allies never start on a foe; and the field has hedge mages in it.
 * The everyday bouts (setBout): each tier draws only, and over the days all, of its own kinds, the same for the same seed, one foe, shooters
 * and casters that reach starting at range 2 or 3 and the rest at 1, spells only for casters.
 */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const ctx = { console, Math, String, Number, Object, Array, JSON, Error };
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ["web/mygame/names-data.js", "web/mygame/spell-data.js", "web/mygame/enemy-catalog.generated.js", "web/mygame/arena-data.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
const AT = ctx.ArenaTourney;

const args = process.argv.slice(2);
const SEEDS = Number((args.find(a => a.startsWith("--seeds=")) || "--seeds=2000").split("=")[1]);
const harwick = AT.ARENAS.harwick;
const CONFIGS = [
  ["harwick", harwick],
  ["8", Object.assign({}, harwick, { size: 8, teams: [2, 2, 1], entrants: [5, 11], restBefore: 2 })],
  ["16", Object.assign({}, harwick, { size: 16, teams: [4, 2, 2, 1], entrants: [12, 20], restBefore: 3 })],
  ["64", Object.assign({}, harwick, { size: 64, teams: [4, 4, 4, 2, 2, 1], entrants: [58, 72], restBefore: 5 })]
];

let checks = 0, fails = [];
function ok(cond, msg) { checks++; if (!cond && fails.length < 40) fails.push(msg); }

// The player's results for one run: wins until a random round, then (maybe) a loss.
function playThrough(name, a, seed, level, pWin) {
  let res = "", t, guard = 0;
  for (;;) {
    t = AT.run(a, seed, { level }, res);
    if (!t.round) break;
    const pm = AT.playerMatch(t, level);
    ok(pm && pm.foes.length === a.teams[t.round - 1] && pm.teammates.length === a.teams[t.round - 1] - 1, `${name} seed ${seed}: round ${t.round} teams are not ${a.teams[t.round - 1]} a side`);
    res += AT.roll(seed, 99, t.round) < pWin ? "W" : "L";
    if (++guard > 10) { ok(false, `${name} seed ${seed}: the player is still waiting after 10 rounds`); break; }
  }
  return { t, res };
}

const strongWins = { stronger: 0, matches: 0 };
for (const [name, a] of CONFIGS) {
  const errs = AT.validate(a);
  ok(errs.length === 0, `${name}: settings invalid: ${errs.join("; ")}`);
  const named = Math.min(8, a.size / 4);
  for (let s = 1; s <= SEEDS; s++) {
    const seed = s * 7919 + 13, level = 1 + (s % 4), pWin = (s % 5) / 4;
    const { t, res } = playThrough(name, a, seed, level, pWin);
    const again = AT.run(a, seed, { level }, res);
    ok(JSON.stringify(again.rounds) === JSON.stringify(t.rounds) && again.champion === t.champion, `${name} seed ${seed}: a second run differs`);
    ok(t.done, `${name} seed ${seed}: tournament did not finish`);
    const champion = t.field[t.champion];
    if (!champion.player) {
      ok(champion.name && champion.name === AT.label(again, t.champion), `${name} seed ${seed}: champion needs a stable name`);
      ok(!t.field.some(f => f !== champion && f.name === champion.name), `${name} seed ${seed}: duplicate champion name`);
      if (!champion.named) ok(!AT.odds(t).some(b => b.id === champion.id), "champion was added to the slate after winning");
    }
    // The field.
    const r1 = t.rounds[0], ids = [];
    r1.matches.forEach(m => ids.push(...m.a, ...m.b));
    ok(ids.length === a.size && new Set(ids).size === a.size, `${name} seed ${seed}: round one holds ${ids.length} fighters, ${new Set(ids).size} different`);
    ok(ids.includes(0), `${name} seed ${seed}: the player is not in round one`);
    const e = t.info.entrants;
    ok(e >= a.entrants[0] && e <= a.entrants[1], `${name} seed ${seed}: ${e} entrants is out of range`);
    ok(t.info.house === Math.max(0, a.size - e), `${name} seed ${seed}: ${t.info.house} house fighters for ${e} entrants`);
    ok(t.info.qualifiers.length === Math.max(0, e - a.size), `${name} seed ${seed}: ${t.info.qualifiers.length} qualifiers for ${e} entrants`);
    ok(t.info.qualifiers.every(q => q.a !== 0 && q.b !== 0), `${name} seed ${seed}: the player fought a qualifier`);
    // Names.
    const inField = ids.map(id => t.field[id]).filter(f => !f.player);
    const names = inField.filter(f => f.named).map(f => f.name);
    ok(names.length === named, `${name} seed ${seed}: ${names.length} named, expected ${named}`);
    ok(new Set(names).size === names.length && names.every(n => n && n.length > 1), `${name} seed ${seed}: a name is missing or used twice`);
    ok(t.field[t.rival].named && t.field[t.rival].rival, `${name} seed ${seed}: the rival is not named`);
    // Halves.
    ok(t.half[0] === "A" && t.half[t.rival] === "B", `${name} seed ${seed}: the player and the rival are not in opposite halves`);
    // Rounds.
    let fieldIn = ids.slice();
    t.rounds.forEach((R, i) => {
      const k = a.teams[i], here = [];
      R.matches.forEach(m => {
        ok(m.a.length === k && m.b.length === k, `${name} seed ${seed}: round ${R.round} has a ${m.a.length} vs ${m.b.length} match`);
        ok(m.winner === "a" || m.winner === "b", `${name} seed ${seed}: round ${R.round} has an undecided match`);
        here.push(...m.a, ...m.b);
        const both = m.a.concat(m.b);
        if (both.includes(0) && both.includes(t.rival)) {
          const together = (m.a.includes(0) && m.a.includes(t.rival)) || (m.b.includes(0) && m.b.includes(t.rival));
          ok(R.round >= a.teams.length - 1, `${name} seed ${seed}: the player meets the rival in round ${R.round}, before the last two rounds`);
          if (R.round === a.teams.length - 1) ok(together, `${name} seed ${seed}: the player and the rival are on opposite sides in the round before the final`);
        }
        if (!m.player) {
          const sum = side => m[side].reduce((n, id) => n + t.field[id].rating, 0);
          if (sum("a") !== sum("b")) { strongWins.matches++; if ((sum("a") > sum("b")) === (m.winner === "a")) strongWins.stronger++; }
        }
      });
      ok(here.length === fieldIn.length && here.every(id => fieldIn.includes(id)), `${name} seed ${seed}: round ${R.round} fighters are not the previous round's winners`);
      const next = [];
      R.matches.forEach(m => next.push(...m[m.winner]));
      fieldIn = next;
    });
    const fin = t.rounds[t.rounds.length - 1].matches[0];
    ok([fin.a[0], fin.b[0]].includes(t.champion) && [fin.a[0], fin.b[0]].includes(t.runnerUp) && t.champion !== t.runnerUp, `${name} seed ${seed}: champion or runner-up is not from the final`);
    ok(t.semiLosers.length === 2 && t.finalists.includes(t.champion), `${name} seed ${seed}: semi-losers or finalists wrong`);
    // The player's own record.
    const lost = res.indexOf("L");
    if (lost >= 0) ok(t.playerOut === lost + 1 && res.length === lost + 1, `${name} seed ${seed}: the player lost in round ${lost + 1} but is out in ${t.playerOut} after ${res.length} results`);
    else ok(t.champion === 0 && res.length === a.teams.length, `${name} seed ${seed}: the player won every round but is not champion`);
  }
}
// ── THE FIGHT (setFight, piece E) ──
const POOL = AT.spellPool(), POOLIDS = new Set(POOL.cantrips.map(c => c.id).concat(POOL.leveled.map(s => s.id)));
ok(POOL.cantrips.length > 0 && POOL.leveled.length > 0, "the spell pool is empty: spell-data.js has no spells with enemy lines");
// Each kind of caster draws only its own classes' spells (2026-12-19): the hedge mage wizard and bard ones, the warlock warlock ones, plus its
// Armor of Agathys before the fight.
const idsOf = P => new Set(P.cantrips.map(c => c.id).concat(P.leveled.map(s => s.id)));
const MAGE_IDS = idsOf(AT.spellPool(["wizard", "bard"])), WARLOCK_IDS = idsOf(AT.spellPool(["warlock"]));
ok(!MAGE_IDS.has("eldritch_blast") && !MAGE_IDS.has("arms_of_hadar"), "the hedge mage's pool holds warlock-only spells");
ok(WARLOCK_IDS.has("eldritch_blast") && !WARLOCK_IDS.has("fire_bolt") && !WARLOCK_IDS.has("magic_missile"), "the warlock's pool is not the warlock list");
let mages = 0, warlocks = 0, fights = 0;
for (const [name, a] of CONFIGS) {
  const p = "t_";
  for (let seed = 1; seed <= Math.min(SEEDS, 400); seed++) {
    const res = "WWWWWW".slice(0, seed % a.teams.length);
    const base = { t_seed: seed, t_level: 1 + (seed % 4), t_res: res, t_spectator: false, t_nem_name: "", t_bet_stake: 0, t_bet_mult: 0, t_bet_fid: 999 };
    const s1 = Object.assign({}, base), s2 = Object.assign({}, base);
    AT.setFight(s1, p, a); AT.setFight(s2, p, a);
    ok(JSON.stringify(s1) === JSON.stringify(s2), `${name} seed ${seed}: the same stats gave a different fight`);
    fights++;
    const ranges = [];
    for (let k = 1; k <= 6; k++) {
      const type = s1["combat_lib_" + k]; if (!type) continue;
      const q = k === 1 ? "combat_enemy_" : "combat_enemy" + k + "_", r = s1[q + "range"];
      ranges.push(r);
      ok(r >= 1 && r <= 3, `${name} seed ${seed}: foe ${k} (${type}) starts at range ${r}`);
      const cant = s1[q + "cantrip_override"], sp = [1, 2, 3].map(c => s1[q + "cast_spell_" + c + "_override"]).filter(Boolean);
      if (type === "hedge_mage") {
        mages++;
        ok(cant && MAGE_IDS.has(cant) && sp.length >= 1 && sp.every(x => MAGE_IDS.has(x)) && new Set(sp).size === sp.length, `${name} seed ${seed}: mage ${k} has spells ${cant} / ${sp}`);
      } else if (type === "warlock") {
        warlocks++;
        ok(cant === "eldritch_blast" && sp.length >= 2 && sp.every(x => WARLOCK_IDS.has(x) || x === "armor_of_agathys") && sp.includes("armor_of_agathys") && new Set(sp).size === sp.length, `${name} seed ${seed}: warlock ${k} has spells ${cant} / ${sp}`);
      } else ok(!cant && !sp.length, `${name} seed ${seed}: ${type} ${k} was given spells`);
      if (type === "archer") ok(r >= 2, `${name} seed ${seed}: archer ${k} starts at ${r}`);
    }
    if (ranges.length > 1) ok(new Set(ranges).size > 1, `${name} seed ${seed}: all ${ranges.length} foes start on one spot`);
    ok(s1.combat_enemy_range === ranges[0], `${name} seed ${seed}: combat_enemy_range is not slot 1's`);
    for (let k = 1; k <= 4; k++) if (s1["combat_ally_lib_" + k]) {
      const ally = "combat_ally" + k + "_";
      ok(s1[ally + "range"] >= 1, `${name} seed ${seed}: ally ${k} starts on a foe`);
      const type = ctx.ENEMY_CATALOG.enemies.find(e => e.id === s1[ally + "ability_role"]);
      ok(type && s1[ally + "ability_3_override"] === (type.abilities[0] || "none"),
        `${name} seed ${seed}: ally ${k} lost its role's special move`);
    }
  }
}
ok(mages > 0, "no hedge mage was ever drawn into a fight");
ok(warlocks > 0, "no warlock was ever drawn into a fight");

// ── THE EVERYDAY BOUTS (setBout, 2026-12-20) ──
// Each tier draws only its own kinds, every one of them over the days, the same draw for the same seed; a shooter or a caster with a
// cantrip that reaches starts at range 2 or 3, anyone else at range 1; casters get spells from their own pool and nobody else does.
for (let tier = 1; tier <= harwick.bouts.length; tier++) {
  const want = new Set(harwick.bouts[tier - 1].kinds.map(k => k[0])), seen = new Set();
  if (want.has("mage")) want.add("warlock");
  for (let day = 1; day <= Math.min(SEEDS, 1500); day++) {
    const seed = day * 7 + tier + 4100, s1 = {}, s2 = {};
    AT.setBout(s1, "b_", harwick, tier, seed); AT.setBout(s2, "b_", harwick, tier, seed);
    ok(JSON.stringify(s1) === JSON.stringify(s2), `bout tier ${tier} day ${day}: the same seed gave a different foe`);
    const k = s1.b_foe_kind; seen.add(k);
    ok(want.has(k), `bout tier ${tier} day ${day}: drew ${k}, not one of this tier's kinds`);
    ok(s1.combat_lib_1 && !s1.combat_lib_2 && !s1.combat_ally_lib_1, `bout tier ${tier} day ${day}: not a 1 vs 1 fight`);
    const r = s1.combat_enemy_range, cant = s1.combat_enemy_cantrip_override, sp = [1, 2, 3].map(c => s1["combat_enemy_cast_spell_" + c + "_override"]).filter(Boolean);
    ok(s1.b_foe_back ? (r >= 2 && r <= 3) : r === 1, `bout tier ${tier} day ${day}: ${k} starts at range ${r} (back ${s1.b_foe_back})`);
    if (k === "bow") ok(s1.b_foe_back && s1.b_foe_shoots, `bout tier ${tier} day ${day}: the archer starts face to face`);
    if (k === "mage") ok(cant && MAGE_IDS.has(cant) && sp.length >= 1 && sp.every(x => MAGE_IDS.has(x)), `bout tier ${tier} day ${day}: mage has spells ${cant} / ${sp}`);
    else if (k === "warlock") ok(cant === "eldritch_blast" && sp.includes("armor_of_agathys"), `bout tier ${tier} day ${day}: warlock has spells ${cant} / ${sp}`);
    else ok(!cant && !sp.length, `bout tier ${tier} day ${day}: ${k} was given spells`);
    ok(/^an? /.test(s1.b_foe_a) && s1.b_foe_a.endsWith(s1.b_foe_label), `bout tier ${tier} day ${day}: foe_a "${s1.b_foe_a}"`);
  }
  want.forEach(k => ok(seen.has(k), `bout tier ${tier}: ${k} was never drawn`));
}

const pct = strongWins.matches ? Math.round(100 * strongWins.stronger / strongWins.matches) : 0;
ok(pct >= 55 && pct <= 85, `stronger teams won ${pct}% of off-screen matches; expected 55% to 85%`);

if (args.includes("--sample")) {
  const res = "WWWWW", t = AT.run("harwick", 4242, { level: 2 }, res);
  console.log(`Sample: seed 4242, level 2, ${t.info.entrants} entrants, ${t.info.house} house fighters, ${t.info.qualifiers.length} qualifiers; rival ${AT.label(t, t.rival)}`);
  t.rounds.forEach(R => {
    console.log(`  Round ${R.round} (${R.teamSize} vs ${R.teamSize}, ${R.fighters} fighters):`);
    R.matches.forEach(m => console.log(`    ${m.a.map(id => AT.label(t, id)).join(", ")}  vs  ${m.b.map(id => AT.label(t, id)).join(", ")}  ->  ${m.winner}${m.player ? " (yours)" : ""}`));
  });
  console.log(`  Champion: ${AT.label(t, t.champion)}; runner-up: ${AT.label(t, t.runnerUp)}`);
  const pm = AT.playerMatch(AT.run("harwick", 4242, { level: 2 }, ""), 2);
  console.log("  Round 1 for the player:", JSON.stringify(pm));
}
const watched = { t_seed: 1, t_spectator: true };
const finished = AT.toStats(watched, "t_", harwick);
ok(!finished.field[finished.champion].named && watched.t_champ === AT.label(finished, finished.champion), "generic spectator winner went unnamed");
const legacy = { ...watched, t_champ_name: "a spearman", t_champ: "a spearman" };
AT.repairChampion(legacy, "t_", harwick);
ok(legacy.t_champ_name === watched.t_champ && legacy.t_champ === watched.t_champ, "saved winner differs from the final");
for (const existing of [{ t_champ_name: "Pearl Ashfallow" }, { t_champ_name: "a swordsman", t_champ_player: true }]) {
  const before = existing.t_champ_name;
  AT.repairChampion(existing, "t_", harwick);
  ok(before === existing.t_champ_name, "changed a named or player winner");
}
console.log(`check_arena_tourney: ${checks} checks over ${CONFIGS.length} configurations x ${SEEDS} seeds; stronger teams won ${pct}% of off-screen matches.`);
if (fails.length) { console.log(`FAILED (${fails.length} shown):`); fails.forEach(f => console.log("  - " + f)); process.exit(1); }
console.log("OK");
