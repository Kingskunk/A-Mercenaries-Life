#!/usr/bin/env node
/*
 * rp_tab_check.js: offline checks of rp.js HOUSE MENU (2026-12-04), the house bill of a roleplay talk with a `menu`.
 * Loads the game's own rp-data.js and rp.js with the page stubbed (as rp_prompt_preview.js does) and checks:
 *   - [SOLD: <id>] tags are read (by id, by name, "x2") and taken out of the reply text
 *   - the bill counts each sale, keeps the last food and the last drink, and ignores ids not on the menu
 *   - a sale the purse cannot cover is refused, and only the latest reply's refusals are reported
 *   - the system prompt lists the menu and the sale rule; the turn's context gives the tab and what is left to spend
 * Usage: node tools/rp_tab_check.js   (exit 1 on any failure; calls no model and no server)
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

const SCENE = "ilyra_fen_talk";
const s = { campaign_day: 10, time_period: "Afternoon", rv_od_ending: "soren_dead", gold: 0, silver: 1, copper: 0, name: "Corin" };
global.stats = s;
const cfg = RP.resolveSceneConfig(SCENE);
const menu = RP.resolveMenu(cfg, s);
check("ilyra_fen_talk has a menu", Array.isArray(menu) && menu.length === 2);

// Parsing
const p1 = RP.parseSceneReadyResponse("She ladles out a bowl and pours a mug. [SOLD: ridge_stew] [SOLD: Ridge Ale]");
check("two tags read", JSON.stringify(p1.sold) === JSON.stringify(["ridge_stew", "Ridge Ale"]), JSON.stringify(p1.sold));
check("tags taken out of the text", !/SOLD/.test(p1.text) && /pours a mug\.$/.test(p1.text), JSON.stringify(p1.text));
const p2 = RP.parseSceneReadyResponse("Two mugs. **[SOLD: ridge_ale x2]** [ACT_COMPLETE]");
check("x2 counts twice", JSON.stringify(p2.sold) === JSON.stringify(["ridge_ale", "ridge_ale"]), JSON.stringify(p2.sold));
check("no tag, no sale", RP.parseSceneReadyResponse("She wipes the counter.").sold.length === 0);

// The bill
const ai = (sold) => ({ role: "ai", text: "...", sold });
const user = { role: "user", text: "..." };
let tab = RP.computeTab(menu, [user, ai(["ridge_stew"]), user, ai(["ridge_ale", "ridge_ale"])], 10);
check("bill adds up", tab.cost === 4, "cost " + tab.cost);
check("last food and drink kept", tab.food === "ridge_stew" && tab.drink === "ridge_ale", tab.food + " / " + tab.drink);
check("summary counts repeats", tab.summary === "Ridge Stew, Ridge Ale ×2", tab.summary);
check("latest reply's sales reported", tab.lastSold.length === 2 && tab.lastRefused.length === 0);
tab = RP.computeTab(menu, [ai(["roast_swan", "ridge_ale"])], 10);
check("unknown id ignored", tab.cost === 1 && tab.order.length === 1, JSON.stringify(tab.order.map((i) => i.id)));

// Refusals
tab = RP.computeTab(menu, [ai(["ridge_stew"]), user, ai(["ridge_ale"])], 2);
check("sale past the purse refused", tab.cost === 2 && tab.drink === "" && tab.lastRefused.length === 1 && tab.lastRefused[0].id === "ridge_ale",
  "cost " + tab.cost + ", drink '" + tab.drink + "', refused " + tab.lastRefused.map((i) => i.id));
tab = RP.computeTab(menu, [ai(["ridge_stew", "ridge_stew"]), user, ai([])], 3);
check("an older refusal is not reported again", tab.cost === 2 && tab.lastRefused.length === 0);
tab = RP.computeTab(menu, [ai(["ridge_stew"])], 0);
check("empty purse buys nothing", tab.cost === 0 && tab.food === "" && tab.lastRefused.length === 1);

// The prompt
const sys = RP.buildSystemPrompt(cfg, s);
check("system prompt lists the menu", /HOUSE MENU/.test(sys) && /Ridge Stew \[id ridge_stew\]/.test(sys));
check("nothing is free at Ilyra's stove", /nothing on it is given away\./.test(sys) && !/on the house/.test(sys) && !/DRINK TAG/.test(sys));
check("system prompt has the sale rule", /SALE TAG/.test(sys) && /\[SOLD: <id>\]/.test(sys));
const ctx = RP.buildTurnContext(cfg, s, "", [], []);
check("turn context gives the purse", /THE PLAYER'S PURSE AND TAB/.test(ctx) && /10 copper bits left to spend/.test(ctx), ctx);
const other = RP.resolveSceneConfig("lina_supper");
check("a scene with no menu has no menu lines", !/HOUSE MENU/.test(RP.buildSystemPrompt(other, s)) && !/PURSE AND TAB/.test(RP.buildTurnContext(other, s, "", [], [])));

console.log(fails ? "\n" + fails + " check(s) failed." : "\nAll checks passed.");
process.exit(fails ? 1 : 0);
