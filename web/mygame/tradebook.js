/*
 * TRADE BOOK (2026-10-25, the user's rumor design) -- what the player remembers of other markets' prices, and the rumors that add to it. No screen code and no ChoiceScript, so the trade panel,
 * equipment.txt (through *script) and the node checks all use it.
 *
 * The book is one saved string, stats.trade_seen: market@day#order[h]:good=ask/bid,... joined by ";" (ask and bid in tenths of a copper, - for none; day may be before day 1; order counts the entries
 * so the highest is the latest; an "h" marks a market the player HEARD of and never stood in). Prices are forgotten after WORLD_DATA.rumor.days: .visited days for a market
 * the player stood in, .heard for one they only heard of (40 and 20; 2026-12-23, it was a count of markets before), and everything that reads the book (the "Elsewhere" line, "Resells higher", the margin sort, the map's price tags) reads the same markets; the hover card lists the three newest of each kind.
 *
 * A RUMOR is a quiet check made once a day at each open market while it is open (equipment.txt market_rumor_check). On a success it teaches the player the prices of the nearest market they hold no
 * data for (road miles, WORLD_DATA.tiles[tile].near), the next nearest when they hold it, and, when they hold every market, it freshens the one with the oldest data. A natural 20 teaches two.
 * The prices are what that market asked and paid some days before (the better the roll, the fresher), worked out from the world model: it is a pure function of the day, so a day before the game
 * began works as well as any other. Nothing in a rumor names a place or a good by hand: the place is the settlement's name (placeName: from the market's tile, with the market's title added only where a town has two), the tidbit is the event at that tile or the good whose price level has moved most over the last 30 days, and a new open market takes part with no edit here.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.TradeBook = factory();
})(this, function () {
  "use strict";

  function R() { return typeof window !== "undefined" ? window : globalThis; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : (d || 0); }
  function param(name, fallback) { var W = R().WORLD_DATA; return W && W.rumor && W.rumor[name] !== undefined ? W.rumor[name] : fallback; }

  /* ------------------------------------------------------------------ the saved string */
  // Given the day, what is too old to remember is left out; without it, everything saved comes back.
  function parseSeen(str, day) {
    var o = {};
    String(str || "").split(";").forEach(function (chunk) {
      var m = /^([^@]+)@(-?\d+)#(\d+)(h?):(.*)$/.exec(chunk); if (!m) return;
      var goods = {};
      m[5].split(",").forEach(function (g) { var a = g.split("="); if (!a[0] || a.length < 2) return; var p = a[1].split("/"); goods[a[0]] = [p[0] === "-" ? null : num(p[0]), p[1] === "-" ? null : num(p[1])]; });
      o[m[1]] = { d: num(m[2]), q: num(m[3]), h: m[4] === "h", p: goods };
    });
    return day === undefined ? o : trim(o, day);
  }
  function serializeSeen(o) {
    return Object.keys(o).sort().map(function (k) {
      return k + "@" + o[k].d + "#" + o[k].q + (o[k].h ? "h" : "") + ":" + Object.keys(o[k].p).sort().map(function (g) { var p = o[k].p[g]; return g + "=" + (p[0] === null ? "-" : p[0]) + "/" + (p[1] === null ? "-" : p[1]); }).join(",");
    }).join(";");
  }
  function top(o) { var t = 0; Object.keys(o).forEach(function (k) { if (o[k].q > t) t = o[k].q; }); return t; }
  // forget what is too old to go by: what was seen lasts longer than what was only heard
  function lasts(heard) { return num(param("days", { visited: 40, heard: 20 })[heard ? "heard" : "visited"], heard ? 20 : 40); }
  function trim(o, day) { Object.keys(o).forEach(function (k) { if (num(day) - o[k].d > lasts(!!o[k].h)) delete o[k]; }); return o; }
  // The player stood in this market and saw these prices (p: good -> [ask, bid] in tenths).
  function markVisit(o, key, day, p) { o[key] = { d: day, q: top(o) + 1, h: false, p: p }; return trim(o, day); }
  // The player heard these prices (a visited market only takes newer prices and keeps its place; a heard one is moved to the front).
  function markHeard(o, key, day, p) {
    if (o[key] && !o[key].h) { if (day >= o[key].d) { o[key].d = day; o[key].p = p; } return o; }
    o[key] = { d: day, q: top(o) + 1, h: true, p: p };
    return o;
  }
  // The newest markets of one kind other than exceptKey, newest first.
  function stops(o, heard, exceptKey, n) {
    return Object.keys(o).filter(function (k) { return k !== exceptKey && !!o[k].h === !!heard; }).sort(function (a, b) { return o[b].q - o[a].q; }).slice(0, n || 99).map(function (k) { return { key: k, d: o[k].d, q: o[k].q, h: o[k].h, p: o[k].p }; });
  }

  /* ------------------------------------------------------------------ places */
  // The name a rumor and the panel's "last stops" give a market (2026-10-25, the user): the SETTLEMENT it stands in (WORLD_DATA.tiles[tile].name, so "Redvein", not "Eastcut"), read from the data, never a list.
  // A settlement with more than one open market adds the market's own name, "Redvein (Eastcut)", so two stops in one town stay apart. A market with no tile falls back to its title.
  function placeName(key) {
    var Rt = R(), D = Rt.MARKET_DEFS || {}, W = Rt.WORLD_DATA, t = Rt.TRADE_DATA && Rt.TRADE_DATA.trades && Rt.TRADE_DATA.trades[key];
    var title = String(t ? t.title : key).replace(/ Market$/, "").replace(/^The /, "the ");
    var tile = D[key] && D[key].tile, town = tile && W && W.tiles && W.tiles[tile] && W.tiles[tile].name;
    if (!town) return title;
    var same = openMarkets().filter(function (k) { return D[k].tile === tile; });
    return same.length > 1 ? town + " (" + title + ")" : town;
  }
  function openMarkets() { var D = R().MARKET_DEFS || {}; return Object.keys(D).filter(function (k) { return D[k].commodities && D[k].tile; }).sort(); }
  // every open market except fromKey, nearest first by road miles between their tiles (the same tile counts as 0), ties by key
  function nearOrder(fromKey) {
    var D = R().MARKET_DEFS || {}, W = R().WORLD_DATA, from = D[fromKey] && D[fromKey].tile, near = {};
    if (W && W.tiles && W.tiles[from] && W.tiles[from].near) W.tiles[from].near.forEach(function (e) { near[e[0]] = e[1]; });
    return openMarkets().filter(function (k) { return k !== fromKey; }).map(function (k) { var t = D[k].tile, mi = t === from ? 0 : (near[t] === undefined ? 1e9 : near[t]); return { key: k, mi: mi }; })
      .sort(function (a, b) { return a.mi - b.mi || (a.key < b.key ? -1 : 1); });
  }
  // The n markets a rumor teaches: the nearest ones with no entry in the book, then, if there are not enough, the ones with the oldest data (nearest first among equals).
  function choose(o, fromKey, n) {
    var order = nearOrder(fromKey), out = [];
    order.forEach(function (e) { if (out.length < n && !o[e.key]) out.push({ key: e.key, mode: "new" }); });
    if (out.length < n) {
      order.filter(function (e) { return o[e.key] && out.every(function (x) { return x.key !== e.key; }); })
        .sort(function (a, b) { return o[a.key].d - o[b.key].d || a.mi - b.mi; })
        .forEach(function (e) { if (out.length < n) out.push({ key: e.key, mode: "refresh" }); });
    }
    return out;
  }
  // how many days old the heard prices are, from how far the roll beat the DC
  function ageFor(margin) {
    var tbl = param("age", [[5, 0], [1, 2], [0, 3]]);
    for (var i = 0; i < tbl.length; i++) if (margin >= tbl[i][0]) return tbl[i][1];
    return tbl[tbl.length - 1][1];
  }

  /* ------------------------------------------------------------------ prices on a day */
  // The market's prices on a day, as the book stores them. A market the player has traded in uses its saved shelf (and so their trades); one they have not is as untouched as the world leaves it.
  function priceEntry(key, day, stats) {
    var Rt = R(), M = Rt.Market, Wd = Rt.World, def0 = Rt.MARKET_DEFS && Rt.MARKET_DEFS[key]; if (!M || !def0) return {};
    var seed = num(stats.world_seed) || 1, def = Wd ? Wd.derive(def0, day, seed) : def0, saved = String(stats["market_" + key] || ""), st;
    if (saved) { st = M.parse(saved); if (day > st.day) st = M.refresh(st, def, day); } else st = M.refresh(M.init(def, day), def, day);
    var bonus = Math.max(0, num(stats.sell_bonus_pct)), tr = Rt.TRADE_DATA && Rt.TRADE_DATA.trades && Rt.TRADE_DATA.trades[key], p = {}, ids = tr ? tr.buy.concat(tr.sell) : Object.keys(def.goods);
    ids.forEach(function (id) {
      if (p[id] !== undefined) return; var g = def.goods[id]; if (!g) return;
      var a = (g.sells !== false && num(st.stock[id]) > 0) ? M.ladder(st, def, id, "buy", 0, 1, { sellBonusPct: bonus })[0] : undefined, b = g.buys !== false ? M.ladder(st, def, id, "sell", 0, 1, { sellBonusPct: bonus })[0] : undefined;
      p[id] = [a === undefined ? null : Math.round(a * 10), b === undefined ? null : Math.round(b * 10)];
    });
    return p;
  }
  function lowerFirst(s) { s = String(s || ""); return s.charAt(0).toLowerCase() + s.slice(1); }
  function upperFirst(s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }
  function hashOf(key, day) { var h = 7; String(key).split("").forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) % 9973; }); return h + Math.floor(day); }
  // One thing worth saying about a market on a day, as a finished sentence naming the place, worked out from the data: the event running at its tile, else a good whose price level has moved
  // by the swing over the last 30 days (news is change; a lasting gap, like fish far from the sea, is not), else nothing. Picked by the market and the day, no dice, so a reprint says the same.
  function tidbit(key, day, stats) {
    var Rt = R(), Wd = Rt.World, def0 = Rt.MARKET_DEFS && Rt.MARKET_DEFS[key], seed = num(stats.world_seed) || 1; if (!Wd || !def0) return "";
    var place = placeName(key), h = hashOf(key, day);
    var ev = Wd.eventsAt ? Wd.eventsAt(seed, day, def0.tile).filter(function (e) { return e.phase === "active"; }) : [];
    if (ev.length) return "Word from " + place + " is that " + lowerFirst(ev[0].cause) + ".";
    var def = Wd.derive(def0, day, seed), then = Wd.derive(def0, day - 30, seed), swing = num(param("swing", 0.4)), list = [], items = (Rt.TRADE_DATA && Rt.TRADE_DATA.items) || {};
    Object.keys(def.goods).sort().forEach(function (id) {
      var g = def.goods[id], o = then.goods[id]; if (!items[id] || !o) return;
      var r = num(g.worldRatio, 1) * num(g.guest, 1), r0 = num(o.worldRatio, 1) * num(o.guest, 1), move = Math.log((r > 0 ? r : 1) / (r0 > 0 ? r0 : 1));
      if (Math.abs(move) >= Math.log(1 + swing)) list.push({ id: id, move: move });
    });
    if (!list.length) return "";
    var best = list[h % list.length], nm = String(items[best.id].title).toLowerCase(), v = (h >> 1) % 2;
    if (best.move > 0) return v ? "At " + place + ", the price of " + nm + " has gone up." : "Prices for " + nm + " at " + place + " have been climbing.";
    return v ? "At " + place + ", the price of " + nm + " has come down." : "Prices for " + nm + " at " + place + " have been sliding.";
  }

  /* ------------------------------------------------------------------ word on the street (2026-12-23) */
  // stats.trade_word is "market@day;market@day": the day of the last news heard of each market. tidbit() is a pure function of the market and the day, so the line is worked out again when it is
  // wanted and never saved. Word is dropped when heard prices are (lasts), and when the player next stands in that market and sees for themselves (trade.js remember).
  function parseWord(str) { var o = {}; String(str || "").split(";").forEach(function (x) { var m = /^([^@]+)@(-?\d+)$/.exec(x); if (m) o[m[1]] = num(m[2]); }); return o; }
  function saveWord(stats, o) { stats.trade_word = Object.keys(o).sort().filter(function (k) { return num(stats.campaign_day) - o[k] <= lasts(true); }).map(function (k) { return k + "@" + o[k]; }).join(";"); }
  // Only a market with something to say is noted; older news of it gives way.
  function noteWord(stats, key, day) { var o = parseWord(stats.trade_word); if (!tidbit(key, day, stats) || o[key] > day) return; o[key] = day; saveWord(stats, o); }
  function dropWord(stats, key) { var o = parseWord(stats.trade_word); if (o[key] === undefined) return; delete o[key]; saveWord(stats, o); }
  // What the map shows: { tile: [{ text, age }] }, the freshest first.
  function wordOnMap(stats) {
    var o = parseWord(stats.trade_word), D = R().MARKET_DEFS || {}, out = {};
    Object.keys(o).sort(function (a, b) { return o[b] - o[a] || (a < b ? -1 : 1); }).forEach(function (k) {
      var age = num(stats.campaign_day) - o[k], tile = D[k] && D[k].tile, text = tile && age <= lasts(true) ? tidbit(k, o[k], stats) : "";
      if (text) (out[tile] = out[tile] || []).push({ text: text, age: Math.max(0, age) });
    });
    return out;
  }

  /* ------------------------------------------------------------------ the map card (overworldmap.js, through trade.js townNews) */
  // How much of one good to sell at a remembered price, and what it makes: { n, profit } (tenths of a copper). Each unit fetches a little less than the one before (the slope an ordinary shelf
  // there would give, never today's shelf), so it stops at the first unit that would not beat what was paid, and at the market's daily spend on one good.
  function sellAt(key, id, bid, q, paid) {
    var M = R().Market, def = (R().MARKET_DEFS || {})[key], g = def && def.goods[id], out = { n: 0, profit: 0 };
    if (!M || !g) return out;
    var st = { day: 0, purse: 0, stock: {}, resv: {}, sp: {} }; st.stock[id] = g.target;
    var steps = M.ladder(st, def, id, "sell", 0, q), ap = def.appetite, room = ap ? (g.unstocked ? ap.unstocked : ap.stocked) * num(def.purseTarget) * 10 : Infinity, got = 0;
    while (out.n < q) { var p = bid * steps[out.n] / steps[0]; if (p <= paid || got + p > room) break; got += p; out.n++; out.profit += p - paid; }
    return out;
  }
  // What the player remembers of the open markets on one map tile, for weighing a trip there: only ever the book's own prices, however old, never today's. One entry a remembered market:
  //   sells  what they bought and would sell there for at least a copper more in all, the most profit first (sellAt, above): { id, n, have, bid, profit }. A good that would lose is left out.
  //   also   what it buys that the player holds with no recorded cost (found, foraged, made), the best price first: { id, q, bid }. Never counted as profit.
  //   hauls  what it sells for less than another remembered market pays (the trade panel's "Resells higher" rule), the best gain for its weight first: { id, ask, bid, place }
  // held is { good: count }, weights is good -> pounds, basis is { good: { q, t } } (units bought and what each cost). Prices are in tenths of a copper, for the first unit.
  function townNews(o, tile, day, held, weights, basis) {
    var D = R().MARKET_DEFS || {}, onTile = function (k) { return !!D[k] && D[k].tile === tile; };
    return Object.keys(o).filter(onTile).sort().map(function (key) {
      var e = o[key], sells = [], also = [], hauls = [];
      Object.keys(e.p).sort().forEach(function (id) {
        var ask = e.p[id][0], bid = e.p[id][1], best = null;
        if (bid > 0 && num(held[id]) > 0) {
          var b = basis && basis[id], bought = b ? Math.min(b.q, num(held[id])) : 0, s = bought ? sellAt(key, id, bid, bought, b.t) : null;
          if (s && s.profit >= 10) sells.push({ id: id, n: s.n, have: bought, bid: bid, profit: s.profit });
          else if (num(held[id]) > bought) also.push({ id: id, q: num(held[id]) - bought, bid: bid });
        }
        if (!(ask > 0)) return;
        Object.keys(o).sort().forEach(function (k) { var p = !onTile(k) && o[k].p[id]; if (p && p[1] !== null && (!best || p[1] > best.bid)) best = { key: k, bid: p[1] }; });
        if (best && best.bid >= ask * 1.1 && best.bid - ask >= 2) hauls.push({ id: id, ask: ask, bid: best.bid, place: placeName(best.key), gain: (best.bid - ask) / Math.max(0.1, num(weights(id))) });
      });
      sells.sort(function (a, b) { return b.profit - a.profit; });
      also.sort(function (a, b) { return b.bid - a.bid; });
      hauls.sort(function (a, b) { return b.gain - a.gain; });
      return { key: key, place: placeName(key), age: Math.max(0, num(day) - e.d), heard: e.h, sells: sells, also: also, hauls: hauls };
    });
  }

  /* ------------------------------------------------------------------ the daily guard and the rumor itself (called from ChoiceScript through *script) */
  // stats.rumor_log is "market@day;market@day" for today only. Sets stats.rumor_due (true the first time a market asks on a day), stats.rumor_dc, and notes the ask.
  function scriptDue(stats) {
    var day = num(stats.campaign_day), key = String(stats.rumor_key || ""), Rt = R(), def = Rt.MARKET_DEFS && Rt.MARKET_DEFS[key];
    var today = String(stats.rumor_log || "").split(";").filter(function (e) { var m = /^(.+)@(-?\d+)$/.exec(e); return m && num(m[2]) === day; });
    stats.rumor_dc = def && def.rumorDc ? def.rumorDc : 12;
    stats.rumor_due = !!def && def.commodities === true && today.indexOf(key + "@" + day) < 0;
    if (stats.rumor_due) today.push(key + "@" + day);
    stats.rumor_log = today.join(";");
  }
  // After a success: rumor_margin (check total minus DC) and rumor_nat20 are set; learns one market (two on a natural 20) and sets rumor_found, rumor_place, rumor_tidbit and the _2 pair.
  function scriptRun(stats) {
    var day = num(stats.campaign_day), key = String(stats.rumor_key || ""), seen = parseSeen(stats.trade_seen, day), n = (stats.rumor_nat20 === true || stats.rumor_nat20 === "true") ? 2 : 1;
    var age = ageFor(Math.max(0, num(stats.rumor_margin))), picks = choose(seen, key, n), at = day - age;
    stats.rumor_found = 0; stats.rumor_place = ""; stats.rumor_tidbit = ""; stats.rumor_place_2 = ""; stats.rumor_tidbit_2 = "";
    picks.forEach(function (pk, i) {
      markHeard(seen, pk.key, at, priceEntry(pk.key, at, stats)); noteWord(stats, pk.key, at);
      stats["rumor_place" + (i ? "_2" : "")] = placeName(pk.key); stats["rumor_tidbit" + (i ? "_2" : "")] = tidbit(pk.key, at, stats); stats.rumor_found = i + 1;
    });
    stats.trade_seen = serializeSeen(seen);
  }

  return { parseSeen: parseSeen, serializeSeen: serializeSeen, trim: trim, markVisit: markVisit, markHeard: markHeard, stops: stops, top: top, placeName: placeName, openMarkets: openMarkets, nearOrder: nearOrder,
    choose: choose, ageFor: ageFor, priceEntry: priceEntry, tidbit: tidbit, townNews: townNews, noteWord: noteWord, dropWord: dropWord, wordOnMap: wordOnMap, scriptDue: scriptDue, scriptRun: scriptRun };
});
