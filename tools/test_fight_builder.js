#!/usr/bin/env node
/*
 * test_fight_builder.js - the Custom Fight Builder (web/mygame/fightbuilder.js) without a browser (2026-12-29).
 *
 * 1. Every variable a config writes exists in startup.txt, for every creature and every spell on both sides.
 * 2. What it offers comes from the data: every ally type, and Booming Blade for melee fighters only.
 * 3. A config saved before allies existed still loads, and one fight's allies never leak into the next.
 * 4. The panel draws, and adding, changing and removing an ally works through its own buttons (a small stand-in for the page).
 *
 * Usage: node tools/test_fight_builder.js          (exit 0 = passed)
 *        node tools/test_fight_builder.js --dump   prints the stats a sample config writes, for a play script's "set"
 */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, ".."), GAME = path.join(ROOT, "web", "mygame");
const read = (n) => fs.readFileSync(path.join(GAME, n), "utf8");
let failed = 0, passed = 0;
function ok(cond, msg) { if (cond) passed++; else { failed++; console.log("FAIL " + msg); } }

// ---- a page small enough to hold the panel: one dialog, one launch label, no layout
function makePage() {
  const stats = {};
  const dialog = { listeners: {}, innerHTML: "", open: false, setAttribute() {}, addEventListener(k, fn) { this.listeners[k] = fn; }, showModal() { this.open = true; }, close() { this.open = false; }, querySelector() { return null; } };
  const form = { onsubmit() { form.sent = true; }, querySelector() { return {}; }, insertBefore() {} };
  const radio = { form, checked: false };
  const label = { textContent: "⚒ Launch custom fight.", parentNode: { style: {} }, querySelector: () => radio, closest: () => form };
  const document = {
    readyState: "complete", body: { appendChild() {} }, head: { appendChild() {} }, getElementById: () => null, addEventListener() {},
    createElement: (t) => t === "dialog" ? dialog : { style: {}, querySelector: () => ({ addEventListener() {} }) },
    querySelectorAll: () => [label]
  };
  const store = {};
  const window = {
    stats, localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = v; } },
    setInterval() {}, requestAnimationFrame() {}, prompt: () => "x"
  };
  window.window = window;
  const ctx = vm.createContext({ window, document, console, globalThis: window });
  vm.runInContext(read("enemy-catalog.generated.js"), ctx);
  window.ENEMY_CATALOG = window.ENEMY_CATALOG || ctx.ENEMY_CATALOG;
  vm.runInContext(read("fightbuilder.js"), ctx);
  return { window, dialog, form, stats, store };
}
const page = makePage(), FB = page.window.FightBuilder, CAT = page.window.ENEMY_CATALOG;
const plain = (o) => JSON.parse(JSON.stringify(o));

const created = new Set();
(read("scenes/startup.txt").match(/^\*create ([a-z0-9_]+)/gm) || []).forEach((l) => created.add(l.slice(8)));
function write(cfg, s) { s = s || {}; FB.applyConfig(cfg, s); return s; }
function checkVars(s, what) {
  // Slot 1 of the enemies is written twice, bare and numbered; a few fields have only the bare one.
  const bad = Object.keys(s).filter((k) => !created.has(k) && !created.has(k.replace("combat_enemy1_", "combat_enemy_")));
  ok(!bad.length, what + ": writes variables the game does not have: " + bad.slice(0, 6).join(", "));
}

if (process.argv.includes("--dump")) {
  const s = write({
    enemies: [{ id: "swordsman", range: 1, hp: "40", spells: [{ id: "booming_blade", chance: 100 }] }],
    allies: [{ id: "spell_knight", name: "Sir Tamsin", epithet: "Tamsin", start: 1, hp: "35" }, { id: "axeman", start: 0, spells: [{ id: "booming_blade", chance: 100 }, { id: "armor_of_agathys", uses: 1 }] }],
    layout: "plain", noMorale: true
  });
  console.log(JSON.stringify(s, null, 2));
  process.exit(0);
}

// 1 and 2: every creature with every spell, on both sides
["enemies", "allies"].forEach((side) => {
  const list = CAT[side];
  ok(list.length > 10, side + ": the catalog lists them");
  list.forEach((t) => {
    const spells = CAT.spells.map((sp) => sp.id);
    for (let i = 0; i < spells.length; i += 3) {
      const f = { id: t.id, range: 1, spells: spells.slice(i, i + 3).map((id) => ({ id, uses: 2, chance: 40 })) };
      const s = write({ enemies: side === "enemies" ? [f] : [{ id: "zombie" }], allies: side === "allies" ? [f] : [] });
      checkVars(s, side + " " + t.id);
      const pre = side === "enemies" ? "combat_enemy_" : "combat_ally_";
      const held = [1, 2, 3].map((k) => [s[pre + "cast_spell_" + k + "_override"], s[pre + "cast_uses_" + k + "_override"], s[pre + "cast_chance_" + k + "_override"]]);
      const boom = held.find((h) => h[0] === "booming_blade");
      if (f.spells.some((x) => x.id === "booming_blade")) {
        const can = t.weapon_type === "melee" && t.profile !== "spellsword";
        ok(!!boom === can, side + " " + t.id + ": Booming Blade " + (can ? "is" : "is not") + " assigned");
        if (boom) ok(boom[1] === 99 && boom[2] === 40, side + " " + t.id + ": Booming Blade at will, with its chance");
      }
      if (f.spells.some((x) => x.id === "shield")) ok(held.some((h) => h[0] === "shield" && h[1] === 2), side + " " + t.id + ": Shield keeps its uses");
    }
  });
});
ok(CAT.enemies.every((e) => CAT.allies.some((a) => a.id === e.id)), "every enemy type is offered as an ally");
{
  const f = { id: "spell_knight", spells: [{ id: "fire_bolt" }, { id: "shield", uses: 1 }] };
  const s = write({ enemies: [f], allies: [f] });
  ok(s.combat_enemy_cantrip_override === "fire_bolt" && s.combat_enemy_cast_spell_1_override === "shield", "an enemy Spell Knight's attack cantrip replaces the one it casts from range");
  ok(s.combat_ally1_cantrip_override === "fire_bolt" && s.combat_ally_cast_spell_1_override === "shield", "and an ally's does too");
}

// 3: old saves, and nothing left over
{
  const s = write({ enemies: [{ id: "zombie" }], allies: [1, 2, 3, 4].map(() => ({ id: "guard", name: "Ann", hp: "5", ac: "9", atk: "1", start: -1, ability1: "multiattack", spells: [{ id: "shield" }, { id: "bane" }, { id: "blade_ward" }] })) });
  checkVars(s, "four allies");
  ok(s.combat_ally4_cast_spell_3_override === "blade_ward" && s.combat_ally4_cast_uses_3_override === 99 && s.combat_ally4_start_band === -1, "the fourth ally's fields");
  write({ enemies: [{ id: "zombie" }] }, s);
  const left = Object.keys(s).filter((k) => /combat_ally/.test(k) && !/_range$/.test(k) && !["", 0, 99, 999].includes(s[k]));
  ok(!left.length, "a config with no allies clears the last one's: " + left.join(", "));
}

// 4: the panel
{
  const d = page.dialog;
  FB.open();
  ok(d.open && /Allies \(0 \/ 4\)/.test(d.innerHTML), "the panel opens with an allies section");
  const el = (tag, attrs, value) => ({ tagName: tag, value, checked: false, parentNode: d, getAttribute: (k) => (k in attrs ? String(attrs[k]) : null), hasAttribute: (k) => k in attrs });
  const press = (attrs) => d.listeners.click({ target: el("BUTTON", attrs) });
  const change = (attrs, value) => d.listeners.change({ target: el("SELECT", attrs, value) });
  press({ "data-act": "add-ally" });
  CAT.allies.forEach((a) => ok(d.innerHTML.includes('<option value="' + a.id + '"'), "the ally list offers " + a.id));
  press({ "data-act": "toggle-ally", "data-idx": 0 });
  ok(/data-side="ally"[^>]*>.*Booming Blade/.test(d.innerHTML), "a melee ally can be given Booming Blade");
  change({ "data-spell-field": "id", "data-side": "ally", "data-idx": 0, "data-sp": 0 }, "booming_blade");
  change({ "data-ally-field": "start", "data-idx": 0 }, "1");
  press({ "data-act": "start" });
  ok(page.form.sent && page.stats.combat_ally_lib_1 === "guard" && page.stats.combat_ally_cast_spell_1_override === "booming_blade" && page.stats.combat_ally1_start_band === 1, "Start Fight writes the ally");
  ok(JSON.parse(page.store.agy_dev_fb_last_v1).allies.length === 1, "and remembers it for next time");
  FB.open();
  change({ "data-ally-field": "id", "data-idx": 0 }, "archer");
  ok(!/data-side="ally"[^>]*>[^\n]*?value="booming_blade"/.test(d.innerHTML), "an archer is not offered Booming Blade");
  press({ "data-act": "del-ally", "data-idx": 0 });
  ok(/Allies \(0 \/ 4\)/.test(d.innerHTML), "an ally can be removed");
  const names = d.innerHTML.match(/<option value="(\d+)">([^<]*)<\/option>/g) || [];
  names.forEach((n) => { const m = n.match(/value="(\d+)">([^<]*)</); change({ "data-act": "load-preset" }, m[1]); checkVars(write(plain(JSON.parse(page.store.agy_dev_fb_last_v1))), "preset " + m[2]); });
  ok(names.length > 5, "the presets are listed");
}

console.log("test_fight_builder: " + passed + " passed, " + failed + " failed.");
process.exit(failed ? 1 : 0);
