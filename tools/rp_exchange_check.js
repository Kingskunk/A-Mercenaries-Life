#!/usr/bin/env node
/*
 * rp_exchange_check.js: offline checks of rp.js ITEM EXCHANGE (2026-12-14), curated gift and reward exchanges in roleplay talks.
 * Loads the game's catalog, discard rules, rp-data.js, rp-characters/*.js, and rp.js with the page stubbed and checks:
 *   - [TOOK: <id>] and [GAVE: <id>] tags are parsed (by id, by title, "x2") and stripped from prose
 *   - worn garments (with 0 spares) and keep-tagged items are never counted as giveable
 *   - accepted gifts cap at owned / max, allow at most one distinct item kind per visit, and add TRADE_DATA retail copper to live favor
 *   - cooldown blocks [GAVE: ...] completely; `earned` items require live favor >= retail value (unlocking mid-visit when gifts add favor)
 *   - system prompt stays static while turn context tracks carried items, available parting gifts, and refusals; intimate scenes omit all exchange lines
 * Usage: node tools/rp_exchange_check.js   (exit 1 on any failure; calls no model and no server)
 */
"use strict";
const path = require("path");
const GAME = path.join(__dirname, "..", "web", "mygame");

const noop = () => {};
const store = {};
global.window = global;
global.localStorage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } };
global.document = { body: null, addEventListener: noop, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
global.MutationObserver = function () { this.observe = noop; this.disconnect = noop; };
global.addEventListener = noop;

require(path.join(GAME, "discard-data.generated.js"));
global.Discard = require(path.join(GAME, "discard.js"));
require(path.join(GAME, "trade-data.generated.js"));
require(path.join(__dirname, "rp_knowledge_load.js"))(GAME);
require(path.join(__dirname, "rp_schedules_load.js"))(GAME);
require(path.join(GAME, "rp-data.js"));
require(path.join(__dirname, "rp_characters_load.js"))(GAME);
require(path.join(GAME, "rp.js"));
const RP = global.RPEngine;

let fails = 0;
function check(name, ok, detail) {
  console.log((ok ? "ok   " : "FAIL ") + name + (ok || !detail ? "" : "\n       " + detail));
  if (!ok) fails++;
}

const supperCfg = RP.resolveSceneConfig("lina_supper");
const trystCfg = RP.resolveSceneConfig("lina_verner");
const baseStats = {
  campaign_day: 10,
  time_period: "Dusk",
  pc_sw_ending: "exposed",
  name: "Corin",
  lv_rp_gift_day: 0,
  lv_rp_favor: 0
};
const ex = RP.resolveExchange(supperCfg, baseStats);
check("lina_supper resolves exchange", !!ex && ex.takes.length === 7 && ex.gives.length === 5);
check("intimate lina_verner has no exchange", RP.resolveExchange(trystCfg, baseStats) === null);

// Parsing
const p1 = RP.parseSceneReadyResponse("She sets the jar by the kettle and wraps a twist of olives. [TOOK: honey x2] [GAVE: Olives] [ACT_COMPLETE]");
check("[TOOK] x2 and [GAVE] parsed", JSON.stringify(p1.took) === JSON.stringify(["honey", "honey"]) && JSON.stringify(p1.gave) === JSON.stringify(["Olives"]), JSON.stringify(p1));
check("exchange tags stripped cleanly", !/TOOK|GAVE|ACT_COMPLETE/.test(p1.text) && /twist of olives\.$/.test(p1.text), JSON.stringify(p1.text));

// Worn & keep protection
check("worn scarf with no spare is not giveable", RP.giveableCopies("linen_scarf", { has_linen_scarf: true, spare_linen_scarf: 0, equipped_neck_id: "linen_scarf" }) === 0);
check("worn scarf with 1 spare exposes 1 giveable copy", RP.giveableCopies("linen_scarf", { has_linen_scarf: true, spare_linen_scarf: 1, equipped_neck_id: "linen_scarf" }) === 1);
check("keep-tagged quest weapon is not giveable", RP.giveableCopies("moonshard", { has_moonshard: true, wol_chapter_6_complete: false }) === 0);

// Exchange math, favor parity, and mid-visit unlock
const ai = (took, gave) => ({ role: "ai", text: "...", took: took || [], gave: gave || [] });
const user = { role: "user", text: "..." };

const sRich = Object.assign({}, baseStats, { has_honey: true, spare_honey: 2, has_salt: true, lv_rp_favor: 12 });
let r = RP.computeExchange(ex, sRich, []);
check("before gifts: oil (18c) locked at 12 favor, olives & bandage unlocked",
  r.availableGives.some((g) => g.id === "olives") &&
  r.availableGives.some((g) => g.id === "linen_bandage") &&
  !r.availableGives.some((g) => g.id === "oil"),
  JSON.stringify(r.availableGives.map((g) => g.id)));

// Honey max is 2 (4c each = +8c -> liveFavor 20 >= 18), 3rd honey refused, second distinct item (salt) refused
r = RP.computeExchange(ex, sRich, [user, ai(["honey", "honey", "honey", "salt"], [])]);
check("honey capped at max 2 (+8 favor -> 20) and extra/other items refused",
  r.tookId === "honey" && r.tookQty === 2 && r.liveFavor === 20 && r.lastRefusedTook.length === 2,
  JSON.stringify({ tookId: r.tookId, tookQty: r.tookQty, liveFavor: r.liveFavor, refused: r.lastRefusedTook.map((i) => i.id) }));
check("mid-visit favor >= 18 unlocks Olive Oil", r.availableGives.some((g) => g.id === "oil"));

// Spending earned item deducts from live favor and closes further giving this visit
r = RP.computeExchange(ex, sRich, [user, ai(["honey", "honey"], []), user, ai([], ["oil", "olives"])]);
check("giving Olive Oil (18c earned) deducts 18 favor and refuses 2nd gift",
  r.gaveId === "oil" && r.gaveQty === 1 && r.gaveEarned === true && r.liveFavor === 2 && r.availableGives.length === 0 && r.lastRefusedGave.length === 1,
  JSON.stringify({ gaveId: r.gaveId, liveFavor: r.liveFavor, refusedGave: r.lastRefusedGave.map((i) => i.id) }));

// Cooldown blocks giving completely
const sCooldown = Object.assign({}, baseStats, { campaign_day: 10, lv_rp_gift_day: 9, lv_rp_favor: 25 });
r = RP.computeExchange(ex, sCooldown, [user, ai([], ["olives"])]);
check("cooldown blocks [GAVE] even with high favor", !r.canGiveToday && r.gaveQty === 0 && r.lastRefusedGave.length === 1 && r.availableGives.length === 0);

// Prompts & caching stability
const sysEmpty = RP.buildSystemPrompt(supperCfg, baseStats);
const sysCarry = RP.buildSystemPrompt(supperCfg, sRich);
check("system prompt stays byte-identical regardless of pack or favor (cache-safe)", sysEmpty === sysCarry);
check("system prompt has exchange rules", /GIFTS & PRACTICAL ITEMS SHE APPRECIATES/.test(sysEmpty) && /\[TOOK: <id>\]/.test(sysEmpty) && /\[GAVE: <id>\]/.test(sysEmpty));
const ctxCarry = RP.buildTurnContext(supperCfg, sRich, "", [], []);
check("turn context lists carried pack items and available parting items",
  /Carried in the player's pack right now \(can be offered\): Honey \[id honey\] \(up to 2\), Salt \[id salt\]/.test(ctxCarry) &&
  /Items she could spare today/.test(ctxCarry) &&
  !/Olive Oil \[id oil\]/.test(ctxCarry),
  ctxCarry);
const ctxCool = RP.buildTurnContext(supperCfg, sCooldown, "", [], []);
check("turn context shuts off [GAVE] on cooldown", /nothing set aside to give away today \(never emit \[GAVE: \.\.\.\]\)/.test(ctxCool), ctxCool);
check("intimate scene has no exchange lines in prompt or turn context",
  !/ACCEPTING ITEMS TAG/.test(RP.buildSystemPrompt(trystCfg, sRich)) &&
  !/ITEM EXCHANGE THIS VISIT/.test(RP.buildTurnContext(trystCfg, sRich, "", [], [])));

console.log(fails ? "\n" + fails + " check(s) failed." : "\nAll checks passed.");
process.exit(fails ? 1 : 0);
