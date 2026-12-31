#!/usr/bin/env node
/*
 * rp_exchange_check.js: offline checks of rp.js END-OF-SCENE OUTCOMES & ITEM EXCHANGE (2026-12-14).
 * Loads the game's catalog, discard rules, rp-data.js, rp-characters/*.js, and rp.js with the page stubbed and checks:
 *   - live narrator prompts have ZERO [TOOK]/[GAVE]/[ATE_MEAL] bookkeeping tag instructions (outcomes are checked at scene end)
 *   - worn garments (with 0 spares) and keep-tagged items are never counted as giveable
 *   - end-of-scene JSON outcome parsing & validation enforces ownership, max qty, cooldown, and favor parity for `earned` items
 *   - hospitality.meal and hospitality.sleep gate `ateMeal` and `slept` accurately (e.g. sleep disabled in Afternoon, enabled at Dusk/Night)
 *   - system prompt stays byte-identical regardless of pack or favor (cache-safe)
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
require(path.join(GAME, "market-data.generated.js"));
require(path.join(GAME, "world-data.generated.js"));
global.World = require(path.join(GAME, "world.js"));
global.Market = require(path.join(GAME, "market.js"));
global.TradeBook = require(path.join(GAME, "tradebook.js"));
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
  lv_supper_menu: 1,
  lv_meal_day: 0,
  lv_woke_day: 0,
  pc_sw_ending: "exposed",
  name: "Corin",
  lv_rp_gift_day: 0,
  lv_rp_favor: 0
};

const spec = RP.resolveSceneOutcomesSpec(supperCfg, supperCfg, baseStats);
check("lina_supper resolves hospitality (meal + sleep) and exchange",
  !!spec && !!spec.hosp && spec.hosp.meal === true && spec.hosp.sleep === true && !!spec.ex && spec.ex.takes.length === 7 && spec.ex.gives.length === 6);

const afternoonSpec = RP.resolveSceneOutcomesSpec(supperCfg, supperCfg, Object.assign({}, baseStats, { time_period: "Afternoon" }));
check("afternoon supper allows meal but not sleep", !!afternoonSpec && afternoonSpec.hosp.meal === true && afternoonSpec.hosp.sleep === false);

const trystOnlySpec = RP.resolveSceneOutcomesSpec(trystCfg, trystCfg, baseStats);
check("direct lina_verner intimate has sleep hospitality and no exchange",
  !!trystOnlySpec && !!trystOnlySpec.hosp && trystOnlySpec.hosp.sleep === true && trystOnlySpec.ex === null);

// Worn & keep protection
check("worn scarf with no spare is not giveable", RP.giveableCopies("linen_scarf", { has_linen_scarf: true, spare_linen_scarf: 0, equipped_neck_id: "linen_scarf" }) === 0);
check("worn scarf with 1 spare exposes 1 giveable copy", RP.giveableCopies("linen_scarf", { has_linen_scarf: true, spare_linen_scarf: 1, equipped_neck_id: "linen_scarf" }) === 1);
check("keep-tagged quest weapon is not giveable", RP.giveableCopies("moonshard", { has_moonshard: true, wol_chapter_6_complete: false }) === 0);

// End-of-scene JSON outcome parsing & validation
const sRich = Object.assign({}, baseStats, { has_honey: true, spare_honey: 2, has_salt: true, lv_rp_favor: 12 });
const richSpec = RP.resolveSceneOutcomesSpec(supperCfg, supperCfg, sRich);

// Without honey given, oil (18c) is blocked at 12 favor
let parsed = RP.parseOutcomeCheckResponse('```json\n{"ate_meal": true, "slept": true, "took_id": "", "took_qty": 0, "gave_id": "oil"}\n```', richSpec, sRich);
check("without gift, earned Olive Oil (18c) is rejected at 12 favor while meal & sleep pass",
  !!parsed && parsed.ateMeal === true && parsed.slept === true && parsed.tookId === "" && parsed.gaveId === "",
  JSON.stringify(parsed));

// With honey x2 (+8c -> 20c >= 18c), oil (18c earned) unlocks and honey qty is capped at max 2 even if model outputs 5
parsed = RP.parseOutcomeCheckResponse('Here is the JSON: {"ate_meal": true, "slept": false, "took_id": "honey", "took_qty": 5, "gave_id": "oil"}', richSpec, sRich);
check("honey x5 capped to max 2 (+8c -> 20c favor) unlocks earned Olive Oil",
  !!parsed && parsed.tookId === "honey" && parsed.tookQty === 2 && parsed.gaveId === "oil" && parsed.gaveEarned === true && parsed.ateMeal === true && parsed.slept === false,
  JSON.stringify(parsed));

// Unowned item rejected
parsed = RP.parseOutcomeCheckResponse('{"ate_meal": false, "slept": false, "took_id": "linen", "took_qty": 1, "gave_id": "olives"}', richSpec, sRich);
check("unowned linen rejected while token Olives allowed",
  !!parsed && parsed.tookId === "" && parsed.tookQty === 0 && parsed.gaveId === "olives" && parsed.gaveEarned === false,
  JSON.stringify(parsed));

// Cooldown blocks giving completely
const sCool = Object.assign({}, sRich, { campaign_day: 10, lv_rp_gift_day: 9, lv_rp_favor: 25 });
const coolSpec = RP.resolveSceneOutcomesSpec(supperCfg, supperCfg, sCool);
parsed = RP.parseOutcomeCheckResponse('{"ate_meal": false, "slept": false, "took_id": "salt", "took_qty": 1, "gave_id": "olives"}', coolSpec, sCool);
check("cooldown blocks giving even for token items with high favor",
  !!parsed && parsed.tookId === "salt" && parsed.tookQty === 1 && parsed.gaveId === "" && parsed.canGiveToday === false,
  JSON.stringify(parsed));

// Outcome check prompt builder
const op = RP.buildOutcomeCheckPrompt(richSpec, supperCfg, sRich, "Player: Offers honey.\nLina: Takes the honey and shares supper.");
check("outcome check prompt lists enabled keys and carried items",
  /"ate_meal"/.test(op.system) && /"slept"/.test(op.system) && /"took_id"/.test(op.system) && /"gave_id"/.test(op.system) && /honey \(Honey, max 2\)/.test(op.system),
  op.system);

// Live narrator prompts: cache-safe AND zero live [TOOK]/[GAVE]/[ATE_MEAL] tag rules
const sysEmpty = RP.buildSystemPrompt(supperCfg, baseStats);
const sysCarry = RP.buildSystemPrompt(supperCfg, sRich);
check("system prompt stays byte-identical regardless of pack or favor (cache-safe)", sysEmpty === sysCarry);
check("live narrator prompt has NO [TOOK], [GAVE], or [ATE_MEAL] bookkeeping tag rules",
  !/\[TOOK:|\[GAVE:|\[ATE_MEAL\]/.test(sysEmpty) && /GIFTS & PRACTICAL ITEMS SHE APPRECIATES/.test(sysEmpty));
const ctxCarry = RP.buildTurnContext(supperCfg, sRich, "", [], []);
check("turn context lists carried pack items and spareable items without bracket tag rules",
  /Carried in the player's pack right now \(can be offered\): Honey \(up to 2\), Salt/.test(ctxCarry) &&
  /Items she could spare today/.test(ctxCarry) &&
  !/\[TOOK:|\[GAVE:/.test(ctxCarry),
  ctxCarry);
const ctxCool = RP.buildTurnContext(supperCfg, sCool, "", [], []);
check("turn context notes cooldown without bracket tag rules",
  /nothing set aside to give away today\./.test(ctxCool) && !/\[GAVE:/.test(ctxCool),
  ctxCool);

// Stray bracket tags still stripped from visible prose if a model ever emits them spontaneously
const stray = RP.parseSceneReadyResponse("She takes the jar. [TOOK: honey] [ATE_MEAL] [SLEPT] [ACT_COMPLETE]");
check("stray outcome tags still stripped cleanly from visible prose", stray.text === "She takes the jar." && stray.actComplete === true, JSON.stringify(stray));

// Live Trade Tips (Vera Marsh & Ilyra Fen): dynamic via TradeBook + World, excludes current town & skips known markets
const veraCfg = RP.resolveSceneConfig("vera_marsh_talk");
const ilyraCfg = RP.resolveSceneConfig("ilyra_fen_talk");
const sVeraOx = { campaign_day: 12, world_seed: 7, current_district: "oxworth", time_period: "Night", name: "Corin", vm_rp_tip_day: 0, trade_seen: "" };
const tipOx = RP.resolveTradeTip(veraCfg, sVeraOx);
check("Vera in Oxworth resolves a live neighboring market (never ox_market)",
  !!tipOx && !tipOx.onCooldown && tipOx.key !== "ox_market" && !!tipOx.place && !!tipOx.line,
  JSON.stringify(tipOx));

const sVeraOxSeen = Object.assign({}, sVeraOx, { trade_seen: tipOx.key + "@12#1:grain=20/10" });
const tipOxNext = RP.resolveTradeTip(veraCfg, sVeraOxSeen);
check("Vera skips a market already in trade_seen and picks the next unknown neighbor",
  !!tipOxNext && tipOxNext.key !== "ox_market" && tipOxNext.key !== tipOx.key,
  JSON.stringify({ first: tipOx && tipOx.key, second: tipOxNext && tipOxNext.key }));

const sVeraHt = Object.assign({}, sVeraOx, { current_district: "hartwell" });
const tipHt = RP.resolveTradeTip(veraCfg, sVeraHt);
check("Vera in Hartwell resolves a neighbor of ht_market (never ht_market)",
  !!tipHt && tipHt.fromKey === "ht_market" && tipHt.key !== "ht_market",
  JSON.stringify(tipHt));

const sIlyra = { campaign_day: 12, world_seed: 7, current_district: "redvein", time_period: "Night", name: "Corin", if_rp_tip_day: 0, trade_seen: "" };
const ilyraSpec = RP.resolveSceneOutcomesSpec(ilyraCfg, ilyraCfg, sIlyra);
const ilyraPrompt = RP.buildOutcomeCheckPrompt(ilyraSpec, ilyraCfg, sIlyra, "Ilyra mentions prices at the next town.");
const ilyraParsed = RP.parseOutcomeCheckResponse('{"shared_trade_tip": true}', ilyraSpec, sIlyra);
check("Ilyra trade tip wires into outcome check prompt and parses shared_trade_tip",
  !!ilyraSpec && !!ilyraSpec.tip && ilyraSpec.tip.key !== "rv_market" &&
  /"shared_trade_tip"/.test(ilyraPrompt.system) &&
  !!ilyraParsed && ilyraParsed.sharedTradeTip === true,
  JSON.stringify({ tip: ilyraSpec && ilyraSpec.tip, parsed: ilyraParsed }));

const sIlyraCool = Object.assign({}, sIlyra, { if_rp_tip_day: 11 });
const ilyraCoolSpec = RP.resolveSceneOutcomesSpec(ilyraCfg, ilyraCfg, sIlyraCool);
check("Ilyra trade tip cooldown disables shared_trade_tip outcome while keeping adaptive time",
  !!ilyraCoolSpec && ilyraCoolSpec.tip === null && !!ilyraCoolSpec.time && ilyraCoolSpec.time.baseMinutes === 30,
  JSON.stringify(ilyraCoolSpec));

// Adaptive RP time spent (30m base vs 60m base, turn-count suggestion, slept zeroes extraMinutes)
check("adaptive time suggests 0/30/90 for 30m-base talks and 0/60/120 for 60m-base talks",
  RP.suggestExtraMinutes(ilyraCoolSpec.time, 3) === 0 &&
  RP.suggestExtraMinutes(ilyraCoolSpec.time, 8) === 30 &&
  RP.suggestExtraMinutes(ilyraCoolSpec.time, 16) === 90 &&
  RP.suggestExtraMinutes(spec.time, 5) === 0 &&
  RP.suggestExtraMinutes(spec.time, 12) === 60 &&
  RP.suggestExtraMinutes(spec.time, 22) === 120);

const sleptZero = RP.validateSceneOutcomes({ slept: true, extraMinutes: 60 }, spec, baseStats);
const awakeExtra = RP.validateSceneOutcomes({ slept: false, extraMinutes: 60 }, spec, baseStats);
const bogusExtra = RP.validateSceneOutcomes({ slept: false, extraMinutes: 999 }, spec, baseStats);
check("validateSceneOutcomes enforces allowed extraMinutes values and zeroes when slept",
  sleptZero.extraMinutes === 0 && awakeExtra.extraMinutes === 60 && bogusExtra.extraMinutes === 0,
  JSON.stringify({ sleptZero: sleptZero.extraMinutes, awakeExtra: awakeExtra.extraMinutes, bogusExtra: bogusExtra.extraMinutes }));

const sysIlyra1 = RP.buildSystemPrompt(ilyraCfg, sIlyra);
const sysIlyra2 = RP.buildSystemPrompt(ilyraCfg, Object.assign({}, sIlyra, { trade_seen: "af_market@12#1:grain=20/10", if_rp_tip_day: 11 }));
check("tradeTip system prompt stays byte-identical regardless of trade_seen or cooldown (cache-safe)",
  sysIlyra1 === sysIlyra2 && /ROAD & MARKET WORD/.test(sysIlyra1));

// Talia keepsake (talia_cord_ring), bypassCooldown, wash/sleep/meal, and daytime wharf tradeTip
const taliaTalkCfg = RP.resolveSceneConfig("talia_loft_talk");
const taliaWharfCfg = RP.resolveSceneConfig("talia_wharf_talk");
const sTaliaEarly = {
  campaign_day: 12, world_seed: 7, current_district: "alderford", time_period: "Dusk", name: "Corin",
  talia_romanced: true, ta_visits: 2, ta_trysts: 1, ta_rp_menu: 4, ta_meal_day: 0, ta_woke_day: 0,
  ta_rp_gift_day: 0, ta_rp_favor: 0, has_talia_cord_ring: false
};
const taliaEarlySpec = RP.resolveSceneOutcomesSpec(taliaTalkCfg, taliaTalkCfg, sTaliaEarly);
check("Talia keepsake stays gated below ta_visits 3 while hospitality wash/sleep/meal resolve",
  !!taliaEarlySpec && taliaEarlySpec.hosp.wash === true && taliaEarlySpec.hosp.sleep === true && taliaEarlySpec.hosp.meal === true &&
  !taliaEarlySpec.ex.gives.some(g => g.id === "talia_cord_ring"));

const sTaliaReadyCool = Object.assign({}, sTaliaEarly, { ta_visits: 3, ta_rp_gift_day: 11 });
const taliaCoolSpec = RP.resolveSceneOutcomesSpec(taliaTalkCfg, taliaTalkCfg, sTaliaReadyCool);
const taliaCoolPrompt = RP.buildOutcomeCheckPrompt(taliaCoolSpec, taliaTalkCfg, sTaliaReadyCool, "Talia slips the braided river-cord ring onto Corin's palm.");
const taliaCoolParsed = RP.parseOutcomeCheckResponse('{"washed": true, "slept": true, "gave_id": "talia_cord_ring"}', taliaCoolSpec, sTaliaReadyCool);
check("Talia keepsake unlocks at ta_visits >= 3 and bypasses normal parcel cooldown",
  !!taliaCoolSpec && taliaCoolSpec.ex.gives.some(g => g.id === "talia_cord_ring") &&
  /talia_cord_ring/.test(taliaCoolPrompt.system) && !/trail_rations/.test(taliaCoolPrompt.system) &&
  !!taliaCoolParsed && taliaCoolParsed.gaveId === "talia_cord_ring" && taliaCoolParsed.washed === true && taliaCoolParsed.slept === true,
  JSON.stringify(taliaCoolParsed));

const sTaliaOwned = Object.assign({}, sTaliaReadyCool, { has_talia_cord_ring: true });
const taliaOwnedSpec = RP.resolveSceneOutcomesSpec(taliaTalkCfg, taliaTalkCfg, sTaliaOwned);
check("Talia keepsake disappears once player owns talia_cord_ring",
  !!taliaOwnedSpec && !taliaOwnedSpec.ex.gives.some(g => g.id === "talia_cord_ring"));

const sTaliaWharf = {
  campaign_day: 12, world_seed: 7, current_district: "alderford", time_period: "Afternoon", name: "Corin",
  talia_romanced: true, ta_visits: 4, ta_rp_gift_day: 0, ta_rp_favor: 0, ta_rp_tip_day: 0, trade_seen: "", has_talia_cord_ring: false
};
const taliaWharfSpec = RP.resolveSceneOutcomesSpec(taliaWharfCfg, taliaWharfCfg, sTaliaWharf);
check("Talia daytime wharf talk has tradeTip from af_market, no sleep/wash, and no keepsake ring",
  !!taliaWharfSpec && !taliaWharfSpec.hosp && !!taliaWharfSpec.tip && taliaWharfSpec.tip.fromKey === "af_market" &&
  taliaWharfSpec.tip.key !== "af_market" && !taliaWharfSpec.ex.gives.some(g => g.id === "talia_cord_ring"),
  JSON.stringify(taliaWharfSpec && { hosp: taliaWharfSpec.hosp, tip: taliaWharfSpec.tip }));

console.log(fails ? "\n" + fails + " check(s) failed." : "\nAll checks passed.");
process.exit(fails ? 1 : 0);
