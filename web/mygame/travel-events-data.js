/*
 * travel-events-data.js: road events on a solo journey and strangers at a solo camp (scenes/overworld/overworld.txt, scenes/overworld/travel_events.txt), including the
 * Wolves of Langston start, the Hale Ring and the Greybank frying pan. Moved out of overworld-data.js 2026-12-04 so that file holds the map alone.
 *
 * Loads after overworld-data.js and adds its functions to the same window.Overworld object, so scenes still call Overworld.travelEventPlan(...) and the rest. It reads the
 * map through what overworld-data.js exports: nodes, route, travelPlan, hash100, dangerOfNode, kindIn, haltEligible and the day's hour marks (daylightStart, duskStart, nightStart).
 */
(function (root) {
  var O = root.Overworld;
  var NODES = O.nodes, route = O.route, travelPlan = O.travelPlan, hash100 = O.hash100, dangerOf = O.dangerOfNode, kindIn = O.kindIn, haltEligible = O.haltEligible;
  var DAYLIGHT_START = O.daylightStart, DUSK_START = O.duskStart, NIGHT_START = O.nightStart;

  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  // ROAD EVENTS ON A SOLO JOURNEY (scenes/overworld/overworld.txt ow_travel, scenes/overworld/travel_events.txt). Pure functions of the route, the tile data, the day and a seed, so a refresh replays them.
  // A journey that meets an event STOPS on that tile: the walk ends there, the event plays, and the player is back on the map with the rest of the trip still picked (stats.ow_goal). At most one event
  // every TRAVEL_COOLDOWN_DAYS days, so it stays a rare thing. A tile can host one only if its kind is road, forest, hills, marsh or plains (never a town; soloEligible) and the event's own row allows its kind and territory.
  // A row: id (the label in travel_events.txt is te_<id>), kinds (tile kinds), territories (tile territories it can happen in; empty means any), weight by effective danger 0 to 3 (0 means never at that
  // danger, so a row with all zeros can only be forced), and dev:true for a row only the developer menu forces. A new event is one row here and one label there.
  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  var TRAVEL_COOLDOWN_DAYS = 3;
  var TRAVEL_CHANCE = [4, 8, 14, 22];   // percent, by effective danger of the tile a leg ends on, that the leg ends in an event (once the cooldown is over); a safe road still meets the odd stranger
  // people: true on a row with a stranger in it: it never happens on a tile marked wild (overworld-data.js), where nobody goes.
  // when: the light the walker meets it in, "day", "dusk" or "dark" (the time the leg ENDS at, worked out by travelPlan); leave it out for any time. A forced test event ignores it.
  var TRAVEL_EVENTS = [
    { id: "stub", kinds: ["road", "forest", "hills"], territories: [], weight: [0, 0, 0, 0], dev: true },
    { id: "stranded_cart", kinds: ["road", "hills", "plains"], territories: [], weight: [3, 3, 3, 3], when: ["day"] },
    { id: "lamp_out", kinds: ["road", "hills", "plains"], territories: [], weight: [3, 3, 3, 3], when: ["dusk", "dark"] },
    { id: "caught_animal", kinds: ["road", "forest", "hills", "marsh", "plains"], territories: [], weight: [2, 2, 2, 2], when: ["day", "dusk"] },
    { id: "herb_patch", kinds: ["road", "forest", "hills", "plains"], territories: [], weight: [2, 2, 2, 2], when: ["day"] },
    { id: "lost_traveller", people: true, kinds: ["forest", "hills", "plains"], territories: [], weight: [2, 2, 2, 2], when: ["day", "dusk"] },
    { id: "ford", kinds: ["road"], territories: [], weight: [3, 3, 3, 3], when: ["day", "dusk"], ford: true },
    { id: "bandits", people: true, kinds: ["road", "forest", "hills", "marsh", "plains"], territories: [], weight: [0, 1, 2, 4] },
    { id: "night_beasts", kinds: ["road", "forest", "hills", "marsh", "plains"], territories: [], weight: [1, 2, 3, 4], when: ["dark"] }
  ];
  // The Hale Ring is a one-time personal quest, not part of the repeatable event weights above. It gets a plain 5% roll whenever a solo journey reaches one of Ressa and Oswin's former freight-road nodes in daylight or at dusk. The caller only asks for this while its quest stage is "none".
  // Where a solo walker can meet an event or a stranger at camp: the wagon halt tiles (overworld-data.js haltEligible) plus the open wild kinds, marsh and plains (2026-12-04). The wagon
  // escort keeps haltEligible alone, so convoys are unchanged.
  function soloEligible(n) { return !!n && (haltEligible(n) || n.kind === "marsh" || n.kind === "plains"); }
  var HALE_RING_TILES = ["r1", "r2", "r3"];
  function periodOf(t) { t = ((Math.floor(t) % 1440) + 1440) % 1440; return (t >= NIGHT_START || t < DAYLIGHT_START) ? "dark" : (t >= DUSK_START ? "dusk" : "day"); }
  function pickTravel(n, seed, salt, force, period) {
    var d = dangerOf(n), rows = TRAVEL_EVENTS.filter(function (e) {
      if (force) return e.id === force && (!e.ford || n.ford);
      return kindIn(e.kinds, n.kind) && !(e.people && n.wild) && (!e.territories.length || e.territories.indexOf(n.territory) >= 0) && (!e.when || e.when.indexOf(period) >= 0) && (!e.ford || n.ford) && e.weight[d] > 0;
    });
    if (!rows.length) return "";
    if (force) return rows[0].id;
    var total = rows.reduce(function (a, e) { return a + e.weight[d]; }, 0), r = hash100(seed, salt) % total;
    for (var i = 0; i < rows.length; i++) { if (r < rows[i].weight[d]) return rows[i].id; r -= rows[i].weight[d]; }
    return rows[rows.length - 1].id;
  }
  // THE WOLVES OF LANGSTON (the user's design, 2026-11-01): a month or two into the campaign (a day rolled between 30 and 60, wol_start_day), the first journey that ends at Langston in daylight or at dusk is met on the road by the wolves, and Chapter 1 begins at wol_ch1_start
  // (the label's own entry contract: a world hook after road travel). Not a random event: it fires the first time the day has come, once. due is wol_ch1_due (the quest is unstarted and the day has come), worked out in ChoiceScript (wolves_of_langston_chapter_1.txt wol_ch1_due_check).
  // A journey that would end after dark does not trigger it: the player stops for the night first and the next arrival does.
  function wolvesStartPlan(from, to, startMinute, hasNightLight, poorVisibility, mounted, due, slowPct, bondedMount) {
    if (!due || String(to) !== "lg") return null;
    var legs = route(from, to).legs || [];
    if (!legs.length || legs[legs.length - 1].to !== "lg") return null;
    var ends = (travelPlan(from, to, Number(startMinute) || 0, hasNightLight !== false, !!poorVisibility, !!mounted, !!bondedMount, slowPct).ends) || [];
    var period = periodOf(ends[legs.length - 1] === undefined ? 0 : ends[legs.length - 1]);
    if (period === "dark") return null;
    return { id: "wolves_start", tile: "lg", leg: legs.length };
  }
  function haleRingPlan(from, to, seed, force, startMinute, hasNightLight, poorVisibility, mounted, slowPct, bondedMount) {
    force = String(force || "");
    if (force && force !== "hale_ring") return null;
    var legs = route(from, to).legs || [];
    var ends = (travelPlan(from, to, Number(startMinute) || 0, hasNightLight !== false, !!poorVisibility, !!mounted, !!bondedMount, slowPct).ends) || [];
    for (var i = 0; i < legs.length; i++) {
      if (HALE_RING_TILES.indexOf(legs[i].to) < 0) continue;
      var period = periodOf(ends[i] === undefined ? 0 : ends[i]);
      if (!force && period !== "day" && period !== "dusk") continue;
      if (force || (hash100(seed, 850 + i) % 100) < 5) return { id: "hale_ring", tile: legs[i].to, leg: i + 1 };
    }
    return null;
  }
  // A Frying Pan, Spick and Span (greybank_frying_pan.txt): a 10% daytime roll whenever a journey reaches or passes Greybank Rise (ar2) while unstarted or declined.
  function greybankPanPlan(from, to, seed, force, startMinute, hasNightLight, poorVisibility, mounted, slowPct, bondedMount) {
    force = String(force || "");
    if (force && force !== "greybank_pan") return null;
    var legs = route(from, to).legs || [];
    var ends = (travelPlan(from, to, Number(startMinute) || 0, hasNightLight !== false, !!poorVisibility, !!mounted, !!bondedMount, slowPct).ends) || [];
    for (var i = 0; i < legs.length; i++) {
      if (legs[i].to !== "ar2") continue;
      var period = periodOf(ends[i] === undefined ? 0 : ends[i]);
      if (!force && period !== "day") continue;
      if (force || (hash100(seed, 870 + i) % 100) < 10) return { id: "greybank_pan", tile: "ar2", leg: i + 1 };
    }
    return null;
  }
  // Does the trip from -> to meet an event, and where? Returns { id, tile, leg } (tile is the tile the walk ends on, leg its number) or null. seed is any whole number the page keeps fixed (the day and the clock);
  // day and lastDay are the campaign days now and of the last event (the cooldown); force is an event id the developer menu asks for (it ignores the chance and the cooldown, and takes the first eligible tile).
  // startMinute, hasNightLight, poorVisibility, slowPct (an overloaded pack, load_over_pct) and bondedMount (a trusted horse, its faster stride) are what travelPlan needs to say when each leg ends, so an event can be one that belongs to that hour (a lamp gone out is a dusk or a night event).
  function travelEventPlan(from, to, seed, day, lastDay, force, startMinute, hasNightLight, poorVisibility, mounted, slowPct, bondedMount) {
    var legs = route(from, to).legs || [];
    var ends = (travelPlan(from, to, Number(startMinute) || 0, hasNightLight !== false, !!poorVisibility, !!mounted, !!bondedMount, slowPct).ends) || [];
    force = String(force || "");
    if (!force && Number(lastDay) > 0 && Number(day) - Number(lastDay) < TRAVEL_COOLDOWN_DAYS) return null;   // a lastDay of 0 means no event yet
    for (var i = 0; i < legs.length; i++) {
      var n = NODES[legs[i].to];
      if (!soloEligible(n)) continue;
      if (!force && (hash100(seed, 300 + i) % 100) >= TRAVEL_CHANCE[dangerOf(n)]) continue;
      var id = pickTravel(n, seed, 400 + i, force, periodOf(ends[i] === undefined ? 0 : ends[i]));
      if (id) return { id: id, tile: legs[i].to, leg: i + 1 };
    }
    return null;
  }
  // CAMP EVENTS (scenes/overworld/overworld.txt ow_camp_pre, travel_events.txt): a stranger at a solo camp, in the last of the light or the dark. Planned once per camp with campEventPlan, from the same seed and the same
  // cooldown as a road event (ow_event_last_day), and not on every camp: CAMP_CHANCE percent by the danger of the tile. A row is the same as a road event's (id, kinds, territories, weight by danger, when).
  var CAMP_CHANCE = [6, 8, 12, 16];
  var CAMP_EVENTS = [
    { id: "share_fire", people: true, kinds: ["road", "forest", "hills", "marsh", "plains"], territories: [], weight: [2, 2, 2, 2], when: ["dusk", "dark"] },
    { id: "camp_beasts", kinds: ["road", "forest", "hills"], territories: [], weight: [1, 2, 3, 4], when: ["dusk", "dark"] },
    // A thief at the camp while the player sleeps (2026-12-23, the designer's bank work: coin carried is at risk, a Gilded Scales letter is not). Dark only; never on the safest ground.
    { id: "camp_thief", people: true, kinds: ["road", "forest", "hills", "marsh", "plains"], territories: [], weight: [0, 1, 2, 2], when: ["dark"] }
  ];
  function campEventPlan(pos, seed, day, lastDay, force, nowMinute) {
    var n = NODES[pos];
    force = String(force || "");
    if (!n) return null;
    if (force) { var f = CAMP_EVENTS.filter(function (e) { return e.id === force; })[0]; return f ? { id: f.id } : null; }
    if (Number(lastDay) > 0 && Number(day) - Number(lastDay) < TRAVEL_COOLDOWN_DAYS) return null;
    if (!soloEligible(n)) return null;
    var d = dangerOf(n), per = periodOf(nowMinute);
    if ((hash100(seed, 500) % 100) >= CAMP_CHANCE[d]) return null;
    var rows = CAMP_EVENTS.filter(function (e) { return kindIn(e.kinds, n.kind) && !(e.people && n.wild) && (!e.territories.length || e.territories.indexOf(n.territory) >= 0) && (!e.when || e.when.indexOf(per) >= 0) && e.weight[d] > 0; });
    var total = rows.reduce(function (a, e) { return a + e.weight[d]; }, 0);
    if (!total) return null;
    var r = hash100(seed, 501) % total;
    for (var i = 0; i < rows.length; i++) { if (r < rows[i].weight[d]) return { id: rows[i].id }; r -= rows[i].weight[d]; }
    return { id: rows[rows.length - 1].id };
  }

  var exportsOf = { haleRingPlan: haleRingPlan, greybankPanPlan: greybankPanPlan, wolvesStartPlan: wolvesStartPlan, travelEventPlan: travelEventPlan, travelEvents: TRAVEL_EVENTS, campEventPlan: campEventPlan, campEvents: CAMP_EVENTS, campChance: CAMP_CHANCE, travelCooldownDays: TRAVEL_COOLDOWN_DAYS, travelChance: TRAVEL_CHANCE };
  for (var k in exportsOf) O[k] = exportsOf[k];
})(typeof window !== "undefined" ? window : global);
