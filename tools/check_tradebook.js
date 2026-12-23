#!/usr/bin/env node
/*
 * check_tradebook.js -- the rules of web/mygame/tradebook.js (the trade book and rumors, 2026-10-25): the saved format, how long prices are remembered, which market a rumor teaches, how old the news is,
 * the once-a-day guard, and that every open market takes part with no hand-written entry. Run: node tools/check_tradebook.js        Exit code 1 if a rule breaks.
 */
"use strict";
const path = require("path");
const assert = require("assert");
const G = path.join(__dirname, "..", "web", "mygame") + path.sep;
global.window = global;
["market-data.generated.js", "world-data.generated.js", "trade-data.generated.js"].forEach((f) => require(G + f));
global.Market = require(G + "market.js"); global.World = require(G + "world.js"); if (global.World.setData) global.World.setData(global.WORLD_DATA);
const TB = require(G + "tradebook.js");
let n = 0;
function ok(c, m) { assert.ok(c, m); n++; }

// the format round-trips, including a day before the game and the heard mark
{
  const o = { a_market: { d: -2, q: 1, h: true, p: { grain: [12, 10], salt: [null, 31] } }, b_market: { d: 14, q: 2, h: false, p: { grain: [15, null] } } };
  const back = TB.parseSeen(TB.serializeSeen(o));
  ok(JSON.stringify(back) === JSON.stringify(o), "round trip " + TB.serializeSeen(o));
}
// memory: seen prices last 40 days and heard ones 20, however many markets
{
  const o = {};
  for (let i = 1; i <= 11; i++) TB.markVisit(o, "v" + i, i, { x: [1, 1] });
  for (let i = 1; i <= 10; i++) TB.markHeard(o, "h" + i, i, { x: [1, 1] });
  ok(Object.keys(o).length === 21, "no limit on how many markets are remembered");
  const at = (d) => Object.keys(TB.parseSeen(TB.serializeSeen(o), d)), n = (d, c) => at(d).filter((k) => k[0] === c).length;
  ok(n(21, "h") === 10 && n(22, "h") === 9 && n(31, "h") === 0, "heard prices go after 20 days");
  ok(n(41, "v") === 11 && n(42, "v") === 10 && n(52, "v") === 0, "seen prices go after 40 days");
  TB.markVisit(o, "h4", 20, { x: [2, 2] });
  ok(!o.h4.h && at(60).join() === "h4" && at(61).length === 0, "a heard market the player then visits lasts as a seen one");
  // a rumor never turns a visited market into a heard one, and only brings newer prices
  TB.markHeard(o, "h4", 19, { x: [9, 9] }); ok(o.h4.p.x[0] === 2 && !o.h4.h, "an older rumor leaves a visited market alone");
}
// which market a rumor teaches
{
  const keys = TB.openMarkets(); ok(keys.length >= 9, "the open markets: " + keys.length);
  const from = "barley_farm", order = TB.nearOrder(from).map((e) => e.key);
  ok(order.indexOf(from) < 0 && order.length === keys.length - 1, "nearOrder leaves out the market itself");
  const o = {};
  const first = TB.choose(o, from, 1)[0]; ok(first.key === order[0] && first.mode === "new", "the nearest unknown market first");
  o[order[0]] = { d: 5, q: 1, h: false, p: {} };
  ok(TB.choose(o, from, 1)[0].key === order[1], "a market already in the book is skipped for the next nearest");
  const two = TB.choose(o, from, 2); ok(two.length === 2 && two[0].key !== two[1].key, "two distinct markets for a natural 20");
  // every market known: the oldest data is freshened
  const all = {}; order.forEach((k, i) => { all[k] = { d: 10 + i, q: i + 1, h: false, p: {} }; });
  all[order[3]].d = 1;
  const r = TB.choose(all, from, 1)[0]; ok(r.key === order[3] && r.mode === "refresh", "with every market known the oldest is freshened: " + r.key);
}
// how old the news is
ok(TB.ageFor(0) === 3 && TB.ageFor(1) === 2 && TB.ageFor(4) === 2 && TB.ageFor(5) === 0 && TB.ageFor(11) === 0, "age table: 0 -> 3, 1-4 -> 2, 5+ -> 0");
// the daily guard: once a day per market
{
  const st = { campaign_day: 14, rumor_key: "barley_farm", rumor_log: "" };
  TB.scriptDue(st); ok(st.rumor_due === true && st.rumor_dc === 10, "village DC 10, due the first time");
  TB.scriptDue(st); ok(st.rumor_due === false, "not due again the same day");
  st.rumor_key = "tm_market"; TB.scriptDue(st); ok(st.rumor_due === true && st.rumor_dc === 12, "another market is its own roll, town DC 12");
  st.rumor_key = "pv_market"; TB.scriptDue(st); ok(st.rumor_dc === 14, "city DC 14");
  st.campaign_day = 15; st.rumor_key = "barley_farm"; TB.scriptDue(st); ok(st.rumor_due === true && st.rumor_log === "barley_farm@15", "next day rolls again and the log holds only today");
  st.rumor_key = "af_store"; TB.scriptDue(st); ok(st.rumor_due === false, "a place that is not an open market never rolls");
}
// a rumor teaches prices from before the game began, for every good the market trades, and names nothing by hand
{
  const st = { campaign_day: 1, world_seed: 4242, trade_seen: "", rumor_key: "tm_market", rumor_margin: 0, rumor_nat20: false };
  TB.scriptRun(st);
  const book = TB.parseSeen(st.trade_seen), k = Object.keys(book)[0];
  ok(st.rumor_found === 1 && book[k].h && book[k].d === -2, "day 1, just meeting the DC: three-day-old news, stamped day -2");
  ok(Object.keys(book[k].p).length >= 20 && book[k].p.grain[0] > 0, "prices for the market's goods");
  ok(st.rumor_place.length > 0 && !/Market$/.test(st.rumor_place), "the place is the market's own title: " + st.rumor_place);
  const st2 = { campaign_day: 30, world_seed: 4242, trade_seen: "", rumor_key: "tm_market", rumor_margin: 7, rumor_nat20: true };
  TB.scriptRun(st2); const b2 = TB.parseSeen(st2.trade_seen);
  ok(st2.rumor_found === 2 && Object.keys(b2).length === 2 && Object.keys(b2).every((x) => b2[x].d === 30), "a natural 20 and a margin of 7: two markets, today's prices");
  ok(JSON.stringify(TB.parseSeen(st.trade_seen)) === JSON.stringify(book), "the string it writes reads back the same");
}
// the tidbit comes from the data (an event if one runs at the tile, else the good furthest from its usual price)
{
  const st = { world_seed: 4242 }; let seen = 0, said = 0;
  for (let d = 1; d <= 720; d += 3) TB.openMarkets().forEach((mk) => { seen++; const t = TB.tidbit(mk, d, st); if (t) said++; if (t) ok(/^[A-Z].*\.$/.test(t) && !/undefined/.test(t), "tidbit is a finished sentence: " + t); });
  ok(said > 0 && said < seen, "some markets have something to say and some do not (" + said + " of " + seen + ")");
}
// the map card's trade lines: the remembered prices only, what the player holds, and the hauls that pay
{
  const def = global.MARKET_DEFS, tile = def.tm_market.tile, w = () => 2;
  const o = { tm_market: { d: 7, q: 1, h: true, p: { wool: [50, 40], salt: [30, 24], grain: [20, null], ale: [null, 60], clay: [20, 16] } }, bw_market: { d: 9, q: 2, h: false, p: { wool: [30, 20], salt: [80, 64], grain: [20, 21], clay: [40, 21] } } };
  const look = (held, basis) => TB.townNews(o, tile, 10, held, w, basis || {})[0], names = (l) => l.map((c) => c.id).join();
  const r = TB.townNews(o, tile, 10, { wool: 3, ale: 5, grain: 4, iron_bar: 1 }, w);
  ok(r.length === 1 && r[0].key === "tm_market" && r[0].age === 3 && r[0].heard === true, "one remembered market on the tile, three days old, heard");
  ok(r[0].sells.length === 0 && r[0].also.map((c) => c.id + c.q).join() === "ale5,wool3", "goods with no recorded cost are never profit: listed apart, best price first; one it does not buy is left out");
  ok(r[0].hauls.map((h) => h.id).join() === "salt" && r[0].hauls[0].bid === 64 && r[0].hauls[0].place === TB.placeName("bw_market"), "a haul names the market that pays; a gain under 0.2c or a tenth is none");
  const two = look({ wool: 3, ale: 5 }, { wool: { q: 3, t: 20 }, ale: { q: 5, t: 30 } });
  ok(names(two.sells) === "ale,wool" && two.sells[0].profit > two.sells[1].profit, "worth selling, most profit first");
  const loss = look({ wool: 3, ale: 5 }, { wool: { q: 3, t: 20 }, ale: { q: 5, t: 70 } });
  ok(names(loss.sells) === "wool" && loss.also.length === 0, "a good that would lose is in neither list");
  ok(look({ wool: 1 }, { wool: { q: 1, t: 35 } }).sells.length === 0, "a gain under a copper is none");
  const part = look({ wool: 9 }, { wool: { q: 4, t: 20 } }).sells[0]; ok(part.have === 4 && part.n <= 4, "only the units bought are counted");
  const big = look({ wool: 100000 }, { wool: { q: 100000, t: 20 } }).sells[0];
  ok(big.n < 100000 && big.profit > 0 && big.n * 20 + big.profit <= def.tm_market.appetite.stocked * def.tm_market.purseTarget * 10 + 1, "a huge stack stops at the market's daily spend on one good");
  const thin = look({ wool: 100000 }, { wool: { q: 100000, t: 39 } }).sells[0]; ok(!thin || thin.n <= big.n, "a thin margin stops no later than a wide one");
  ok(TB.townNews(o, def.pv_market.tile, 10, {}, w).length === 0, "a market the player has no word of says nothing");
  ok(TB.townNews({ tm_market: o.tm_market }, tile, 10, {}, w)[0].hauls.length === 0, "with one market known there is nowhere to haul to");
}
// word on the street: saved by market and day, worked out again as the same line, gone when old or seen
{
  const st = { campaign_day: 40, world_seed: 4242, trade_word: "" }; let day = 40; while (!TB.tidbit("tm_market", day, st)) day--;
  let quiet = 40; while (TB.tidbit("tm_market", quiet, st)) quiet--;
  TB.noteWord(st, "tm_market", quiet); ok(st.trade_word === "", "a market with nothing to say leaves no word");
  st.campaign_day = day; TB.noteWord(st, "tm_market", day); ok(st.trade_word === "tm_market@" + day, "word is a market and a day");
  TB.noteWord(st, "tm_market", day - 1); ok(st.trade_word === "tm_market@" + day, "older news never replaces newer");
  const tile = global.MARKET_DEFS.tm_market.tile;
  st.campaign_day = day + 3; let m = TB.wordOnMap(st); ok(m[tile].length === 1 && m[tile][0].age === 3 && m[tile][0].text === TB.tidbit("tm_market", day, st), "the map tells the same line, three days old");
  st.campaign_day = day + 20; ok(TB.wordOnMap(st)[tile], "still told at twenty days"); st.campaign_day = day + 21; ok(!TB.wordOnMap(st)[tile], "forgotten after that");
  st.campaign_day = day + 1; TB.dropWord(st, "tm_market"); ok(st.trade_word === "", "standing in the market ends the word of it");
  let said = 0; for (let d = 1; d < 200 && !said; d++) { const s2 = { campaign_day: d, world_seed: 4242, trade_seen: "", trade_word: "", rumor_key: "barley_farm", rumor_margin: 6, rumor_nat20: false }; TB.scriptRun(s2); ok((s2.rumor_tidbit !== "") === (s2.trade_word !== ""), "a rumor with news is noted, one without is not"); if (s2.rumor_tidbit) { said = 1; ok(Object.values(TB.wordOnMap(s2))[0][0].text === s2.rumor_tidbit, "and the map repeats what was heard"); } }
  ok(said, "a rumor with news was found");
}
console.log("tradebook: " + n + " checks passed");
