/*
 * caravan-data.js: the wagon escort (radiant/hall_escort.txt, port_valen/radiant/caravan_lot.txt): the convoy's road, its halt events, its fee, and the yards and lines. Moved out
 * of overworld-data.js 2026-12-04 so that file holds the map alone.
 *
 * Loads after overworld-data.js and adds its functions to the same window.Overworld object, so scenes still call Overworld.convoyPlan(...) and the rest. It reads the map
 * through what overworld-data.js exports: nodes, wagonRoute, coinText, hash100, dangerOfNode, kindIn and haltEligible (the last two are shared with the solo road events).
 */
(function (root) {
  var O = root.Overworld;
  var NODES = O.nodes, wagonRoute = O.wagonRoute, coinText = O.coinText, hash100 = O.hash100, dangerOf = O.dangerOfNode, kindIn = O.kindIn, haltEligible = O.haltEligible;

  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  // THE CARAVAN ESCORT'S ROAD (radiant/hall_escort.txt). Pure functions of the route, the tile data, the clock and a seed, so a refresh replays them to the same answer and nothing here is random.
  // A caravan walks at CONVOY_PACE minutes a mile, rolls out at 09:00 and camps when the next leg would end after 18:00. A job is at most CONVOY_MAX_LEGS legs (about four days).
  // A STRETCH is the walk from where the line stands to its next stop: a halt event, a camp or the end of the road. The quiet legs in between are folded into the one stretch.
  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  var CONVOY_PACE = 30;
  var CONVOY_MAX_LEGS = 7;
  var CAMP_BY = 1080;        // minutes past midnight (18:00): a leg that would end after this means the line camps first. Was 20:00 until 2026-12-05, when the shorter
                             // Valen Reach roads let Timbermouth to Alderford (22 miles) run as one 11-hour ox day; a line now pulls off to camp before dusk
  var HALT_MINUTES = 30;     // what a halt event costs the clock
  var HALT_CHANCE = [25, 50, 75, 100];   // percent, by tile danger 0 to 3, that a halt on an eligible tile meets an event
  // Halt events. code is the label number in hall_escort.txt (1 mud_wheel, 2 balky_ox, 5 fallen_tree, 6 bandits, 7 stranded_traveller, 8 cracked_axle, 9 warden_check); kinds are the tile kinds it can happen on; weight is by tile danger 0 to 3 (0 = cannot happen).
  // A row is the picker's whole knowledge of an event: a new event is one row here and one label in the scene. What a failed roll costs is the event's own business (a sunk wheel loses goods, bandits at the
  // highest danger can come to blows): not every roll is a fight.
  var HALT_EVENTS = [
    { code: 1, id: "mud_wheel", kinds: ["road"], weight: [4, 4, 4, 4] },
    { code: 2, id: "balky_ox", kinds: ["road", "hills"], weight: [4, 4, 4, 4] },
    { code: 5, id: "fallen_tree", kinds: ["forest", "hills"], weight: [4, 4, 4, 4] },
    { code: 6, id: "bandits", kinds: ["road", "forest", "hills"], weight: [0, 2, 4, 6] },
    { code: 7, id: "stranded_traveller", kinds: ["road", "forest", "hills"], weight: [2, 3, 3, 3] },
    { code: 8, id: "cracked_axle", kinds: ["road", "forest", "hills"], weight: [3, 3, 3, 3] },
    { code: 9, id: "warden_check", kinds: ["road"], weight: [4, 3, 2, 0] }
  ];
  function pickHalt(n, seed, salt) {
    var d = dangerOf(n), rows = HALT_EVENTS.filter(function (e) { return kindIn(e.kinds, n.kind) && e.weight[d] > 0; });
    var total = rows.reduce(function (a, e) { return a + e.weight[d]; }, 0);
    if (!total) return 0;
    var r = hash100(seed, salt) % total;
    for (var i = 0; i < rows.length; i++) { if (r < rows[i].weight[d]) return rows[i].code; r -= rows[i].weight[d]; }
    return rows[rows.length - 1].code;
  }
  // The night in camp: 0 quiet, 3 the oxen spook, 4 a sneak thief. A rougher camp is more likely to be disturbed (the thief band grows with danger).
  function convoyNight(seed, salt, danger) {
    var d = Math.max(0, Math.min(3, Math.floor(Number(danger) || 0)));
    var roll = hash100(seed, salt) % 100, thief = 10 + 10 * d;
    if (roll < thief) return 4;
    if (roll < thief + 25) return 3;
    return 0;
  }
  // From leg startLeg of the route, walk until the next stop. nowMin is the clock in minutes past midnight, haltedToday is true when a halt event has already happened today (one a day at most).
  function convoyPlan(from, to, startLeg, nowMin, seed, haltedToday, pace) {
    var r = wagonRoute(from, to), legs = r.legs || [];
    pace = pace || CONVOY_PACE;
    var i = startLeg, t = nowMin, mins = 0, miles = 0, walk = [], stop = "", haltEv = 0, act2 = "go";
    while (i < legs.length) {
      var L = legs[i], n = NODES[L.to], lm = L.miles * pace;
      t += lm; mins += lm; miles += L.miles; i++;
      var wtext = (n.walkVia && n.walkVia[L.from]) || n.walk;
      if (wtext && walk.length < 3) walk.push(wtext);
      if (i >= legs.length) { stop = "pay"; break; }
      var nm = legs[i].miles * pace;
      if (t + nm > CAMP_BY) { stop = "camp"; break; }
      if (!haltedToday && haltEligible(n) && (hash100(seed, 100 + i) % 100) < HALT_CHANCE[dangerOf(n)]) {
        var ev = pickHalt(n, seed, 200 + i);
        if (ev) { stop = "beat"; haltEv = ev; act2 = (t + HALT_MINUTES + nm) <= CAMP_BY ? "go" : "camp"; break; }
      }
    }
    var first = legs[startLeg], last = legs[i - 1];
    return {
      endLeg: i, miles: miles, minutes: mins, walk: walk.join(" "), stop: stop, haltEv: haltEv, act2: act2, phase: nowMin < 660 ? "morning" : "afternoon",
      fromName: first ? NODES[first.from].name : "", toName: last ? NODES[last.to].name : ""
    };
  }
  // The fee, in copper: three quarters of a copper bit a mile if nothing is lost; if some of the beats (halts and nights) went wrong the share that held, but never under a third; nothing if every one did.
  function convoyFee(miles, beats, lost) {
    var full = Math.floor(Number(miles) * 3 / 4);
    beats = Math.max(0, Math.floor(Number(beats) || 0)); lost = Math.max(0, Math.floor(Number(lost) || 0));
    if (lost <= 0) return full;
    if (lost >= beats) return 0;
    return Math.max(Math.floor(full * (beats - lost) / beats), Math.floor(full / 3));
  }
  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  // THE CARAVAN YARDS AND LINES (radiant/hall_escort.txt), 2026-10-30. A YARD is a place where a wagon line is made up and signed: the Port Valen wagon yard, the Timbermouth lot, the Alderford carters' lot. A LINE
  // is one route a yard runs on one day of the week (prose never names the day), told with the opening phrase the master uses, the place text and the road talk. The road itself is not here: the caravan walks
  // the legs of Overworld.wagonRoute(from, to), which keeps to roads, and its prose comes from the tiles' walk, camp, depart and arrive fields. To add a town: one entry in CARAVAN_YARDS (place is the key hall_escort.txt es_back and es_missed
  // answer to, seed and setting make the wagon master's face, one seed per yard so nobody stands at two), one entry per line it runs in CARAVAN_LINES (a yard's FIRST line is what its master describes on a
  // day with no line), and the labels that bring the player in and out (see es_back, es_arrive_at and the town's own lot scene). A line that runs on the same day of the week as another line of its yard is a
  // mistake: the yard would offer only one of them. A yard with its own lot scene (the Timbermouth lot, the Alderford carters' lot, Port Valen's yard) needs only the five fields above; a yard that uses the shared lot
  // scene (port_valen/radiant/caravan_lot.txt, place "glot") adds the words that scene prints: heading, placeLong (the first paragraph), endName ("gate end"), roadWord, horizon, leaveText (the choice that walks
  // back, with its minutes) and the hand's reply (idle) and the page for a missed line (missed). days (optional, "Two" if left out) is the word the wagon master uses for how many days the road takes. notice is the line as a sheet on a board (hall_escort.txt es_set_line copies it to es_ctx_notice); postingNo is the number a board that numbers by line gives it (Port Valen's Hiring Hall), the others number by week.
  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  var CARAVAN_YARDS = {
    pv: { place: "yard", seed: 5000, setting: "middle_ward" },
    tm: { place: "lot", seed: 6000, setting: "town" },
    af: { place: "alot", seed: 7000, setting: "town" },
    lg: {
      place: "glot", seed: 8000, setting: "town", walkMinutes: 5,
      heading: "THE WAGON LOT", endName: "gate end", roadWord: "chalk road", horizon: "the pale line of the fields", leaveText: "Walk back to the square. [~5 min]",
      placeLong: "Just outside Langston's gate, a long lot of trodden chalk has been fenced off with rails and opened onto the wagon road. Wagons stand in it nose to tail, with ox yokes and spare wheels hung from the rails and a picket line of beasts running down one end. Hemp bales and bundles of wool wait along the fence under tarps, and the ground is churned to a pale slurry wherever the carts turn. The air smells of dung, wet wool, hemp and hot iron.",
      idle: "The hand sets the bucket down and wipes his hands on his apron. \"Nothing making up today,\" he says. \"The carriers go when they have goods. The Contract Board at the Hall carries the posting when one is open, and the wagon master pays only the ones who walk with the column.\"",
      missed: "The lot is nearly empty. A few hands rake straw under the lean-to, and a long double rut leads out past the last rail and away along the chalk road. A hand tells you the caravan pulled out this morning without you, and that the wagon master pays only the ones who walk with the column."
    },
    ht: {
      place: "glot", seed: 9000, setting: "town", walkMinutes: 5,
      heading: "THE WAGON LOT", endName: "gate end", roadWord: "downs road", horizon: "the open roll of the Vale", leaveText: "Walk back through the cart gate. [~5 min]",
      placeLong: "Just outside Hartwell's cart gate, a broad yard of trodden limestone grit has been fenced off with stout rails beside the Vale road. Long oil-and-hide wagons stand nose to tail along the fence, with ox yokes and spare iron-rimmed wheels propped against the posts and a picket line of beasts at the far end. Casks of pressed olive oil, cured hides and barley sacks wait under oiled tarps, and the air smells of olive mash, axle grease, wet hide and hot iron.",
      idle: "The hand sets the bucket down and wipes his palms on his apron. \"Nothing making up today,\" he says. \"The carriers roll when the oil casks and hide bales are weighed. The Contract Board at Hartwell Hall carries the posting when a line is open, and the wagon master pays only the ones who walk with the column.\"",
      missed: "The lot stands nearly empty. A few hands rake straw under the lean-to, and a fresh pair of wheel ruts leads out past the last rail and away down the downs road. A hand tells you the caravan pulled out this morning without you, and that the wagon master pays only the ones who walk with the column."
    },
    // Harwick (2026-12-20): the wool wagons outside the road gate, using the shared lot scene. Its two lines run to Langston and back, three days each way by the route (43 miles).
    hk: {
      place: "glot", seed: 10000, setting: "town", walkMinutes: 5,
      heading: "THE WAGON LOT", endName: "gate end", roadWord: "east road", horizon: "the town wall behind them", leaveText: "Walk back in through the road gate. [~5 min]",
      placeLong: "Just outside Harwick's road gate, a stretch of trodden ground has been fenced off with heavy rails beside the road. Wool wagons stand along the fence nose to tail, their beds stacked high with roped bales of fleece, and a hide wagon waits further down under a tarp that does little to stop the smell. Ox yokes and spare wheels lean against the posts, and a picket line of beasts runs along the far end. The air smells of greasy wool, dung, the tan pits over the wall and hot iron.",
      idle: "The hand sets the bucket down and wipes his hands on his breeches. \"Nothing making up today,\" he says. \"The wool goes out once the buyers have filled the wagons. The Contract Board at the Hall carries the posting when a line is open, and the wagon master pays only the ones who walk with the column.\"",
      missed: "The lot stands almost empty. A couple of hands sweep loose wool and straw into a heap by the rails, and fresh wheel ruts lead away past the last post along the east road. A hand tells you the caravan pulled out this morning without you, and that the wagon master pays only the ones who walk with the column."
    },
    // Dunmow: the linen and pottery wagons outside the Vale Gate, using the shared lot scene. Runs to Hartwell and back (19 miles, two days each way via Fold Crossing and Millstow).
    dm: {
      place: "glot", seed: 11000, setting: "town", walkMinutes: 5,
      heading: "THE WAGON LOT", endName: "gate end", roadWord: "Vale road", horizon: "the pale stone wall behind them", leaveText: "Walk back in through the Vale Gate. [~5 min]",
      placeLong: "Just outside Dunmow's Vale Gate, a broad yard of packed gravel and limestone grit is fenced with timber rails beside the Vale road. Long freight wagons stand along the fence nose to tail, loaded high with roped bolts of bleached linen and straw-packed crates of Kilnshore pottery under oiled tarps, with ox yokes and spare iron-rimmed wheels propped against the posts and a picket line of beasts at the far end. The air smells of damp flax, kiln charcoal, axle grease and hot iron from the smithy inside the arch.",
      idle: "The hand sets the bucket down and wipes his palms on his apron. \"Nothing making up today,\" he says. \"The carriers pull out once the weavers' bolts and pottery crates are weighed and tallied. The Contract Board at Dunmow Hall carries the posting when a line is open, and the wagon master pays only the ones who walk with the column.\"",
      missed: "The lot stands nearly empty. A couple of hands rake loose straw and flax twine into a heap by the rails, and fresh wheel ruts lead away past the last post along the Vale road. A hand tells you the caravan pulled out this morning without you, and that the wagon master pays only the ones who walk with the column."
    }
  };
  var CARAVAN_LINES = [
    {
      from: "pv", to: "tm", dow: "Forgeday", postingNo: "0381",
      notice: "Sealed: a coal and iron carrier and the City. Work: wagon escort to Timbermouth. Pay: the fee named at the yard. Term: two days out. Apply: the wagon yard.",
      opens: "the gate opens",
      placeText: "the wagon yard outside the River Gate",
      roadTalk: "tips a hand toward the north-west. \"River road to the fork, then up the west bank. The first night is the Ashrun's mouth, with water and flat ground. After that the road climbs, and the forest comes down to the edge. Carriers lose what they lose on the second day, when the wagons are tired and the road is narrow.\""
    },
    {
      from: "pv", to: "af", dow: "Marketday", postingNo: "0340",
      notice: "Sealed: a carters' company and the City. Work: wagon escort to Alderford. Pay: the fee named at the yard. Term: two days out. Apply: the wagon yard.",
      opens: "the gate opens",
      placeText: "the wagon yard outside the River Gate",
      roadTalk: "tips a hand toward the east. \"Round under the wall to the Charter Gate and up the old paving. The first night is on the High Grey Road, on the verge past the trough, with the wind and no cover. The second day is the climb to the weir, and Alderford is at the top of it. Mind the drop on the Rise.\""
    },
    {
      from: "tm", to: "pv", dow: "Tideday",
      notice: "Sealed: a carriers' company and the City. Work: wagon escort to Port Valen. Pay: the fee named at the lot. Term: two days out. Apply: the wagon lot, beside the Market.",
      opens: "the Market opens",
      placeText: "the wagon lot beside the Market in Timbermouth",
      roadTalk: "tips a hand toward the south-east. \"Down off the hills by the west bank, then the river road to the fork and the cuttings to the city. The first night is the Ashrun's mouth, with water and flat ground. The second day is the easy one, if the first went well.\""
    },
    {
      from: "tm", to: "af", dow: "Hearthday",
      notice: "Sealed: a carriers' company and the City. Work: wagon escort to Alderford. Pay: the fee named at the lot. Term: two days out. Apply: the wagon lot, beside the Market.",
      opens: "the Market opens",
      placeText: "the wagon lot beside the Market in Timbermouth",
      roadTalk: "tips a hand toward the north-east. \"Out by the farm road to Barleycross, then the Crossfield Road east over the uplands. The first night is on the verge by the old field wall, with water in the ditch and no wood. The second day is the long pull down to the weir, and Alderford sits above it. Carriers lose what they lose on the upland, where the ruts are deep and the wind has nothing to stop it.\""
    },
    {
      from: "tm", to: "lg", dow: "Ironday",
      notice: "Sealed: a carriers' company and the City. Work: wagon escort to Langston. Pay: the fee named at the lot. Term: two days out. Apply: the wagon lot, beside the Market.",
      opens: "the Market opens",
      placeText: "the wagon lot beside the Market in Timbermouth",
      roadTalk: "tips a hand toward the north. \"Out by the narrow road through the ash and thorn, then up along the Ashrun under the foot of the mountain. The first night is at Fellgate, under the fort's wall, with a trough in the yard and a gate that shuts. The second day is the straight chalk road across the Vale, with hedges and tilled fields on both hands, and Langston sits at the end of it behind its low wall. Carriers lose what they lose on the first day, in the thin air under the mountain, where the road climbs and the wind comes down off the scree.\""
    },
    {
      from: "af", to: "pv", dow: "Ironday",
      notice: "Sealed: a carriers' company and the City. Work: wagon escort to Port Valen. Pay: the fee named at the lot. Term: two days out. Apply: the carters' lot, beside the Lower Wharf Market.",
      opens: "the Market opens",
      placeText: "the carters' lot beside the Lower Wharf Market in Alderford",
      roadTalk: "tips a hand toward the south. \"Up out of the weir by the palisade gate and down the High Grey Road, over the Rise, with the Grey on your right hand. The first night is on the verge past the trough, with the wind and no cover. The second day is all downhill, if the first went well.\""
    },
    {
      from: "af", to: "tm", dow: "Greyday",
      notice: "Sealed: a carriers' company and the City. Work: wagon escort to Timbermouth. Pay: the fee named at the lot. Term: two days out. Apply: the carters' lot, beside the Lower Wharf Market.",
      opens: "the Market opens",
      placeText: "the carters' lot beside the Lower Wharf Market in Alderford",
      roadTalk: "tips a hand toward the north-west. \"Out by the palisade gate and west over the upland on the Crossfield Road, with the ruts deep under a loaded wagon. The first night is at Barleycross, on a farmer's headland by the road, with a trough at the gate and the village dogs for company. The second day is the short way in, down the farm road to Timbermouth, and the saw frame will be the first thing you hear.\""
    },
    {
      from: "lg", to: "tm", dow: "Marketday",
      notice: "Sealed: a carriers' company and Langston Hall. Work: wagon escort to Timbermouth. Pay: the fee named at the lot. Term: two days out. Apply: the wagon lot, outside the gate.",
      opens: "the gate opens",
      placeText: "the wagon lot outside Langston's gate",
      roadTalk: "tips a hand toward the east. \"East along the chalk road, straight across the Vale, to Fellgate and the foot of the mountain. The first night is under the fort's wall, with a trough in the yard and a gate that shuts. The second day is the timber road down through the Longshade, with the Ashrun running beside it, and Timbermouth is the clearing at the end. Carriers lose what they lose on the second day, when the wagons are tired and the forest comes down to the edge of the road.\""
    },
    {
      from: "lg", to: "ht", dow: "Forgeday",
      notice: "Sealed: an oil-and-wool carrier and Langston Hall. Work: wagon escort to Hartwell. Pay: the fee named at the lot. Term: two days out. Apply: the wagon lot, outside the gate.",
      opens: "the gate opens",
      placeText: "the wagon lot outside Langston's gate",
      roadTalk: "tips a hand toward the north-west. \"Out by the Northwest Road across the open grass to Broadmead. The first night is at Broadmead, near the pasture rails, with water in the trough and wind off the downs. The second day takes the Downs Road straight into Hartwell's cart gate under the Keep. Carriers lose what they lose on the open miles between the villages, when the sky is wide and nobody hears a shout.\""
    },
    {
      from: "ht", to: "lg", dow: "Tideday",
      notice: "Sealed: a Vale oil carrier and Hartwell Hall. Work: wagon escort to Langston. Pay: the fee named at the lot. Term: two days out. Apply: the wagon lot, outside the cart gate.",
      opens: "the cart gate opens",
      placeText: "the wagon lot outside Hartwell's cart gate",
      roadTalk: "tips a hand toward the south-east. \"Out by the Downs Road to Broadmead. The first night is at Broadmead, by the pasture rails, with water at hand and the downs wind on the tarps. The second day is the long pull down the Northwest Road into Langston's gate. Carriers lose what they lose on the long stretches between the villages, when the oxen slow down and the hedges thin out.\""
    },
    // Harwick and Langston (2026-12-20). The wool line makes up on market day, when the buyers have filled the wagons; the line back makes up on a Langston day free of its other two lines. The road
    // there and the road back are different by the map (the same 43 miles either way): out by Esthorpe, Oxworth and Broadmead, back by Fallowmere, Dennholt and Esthorpe.
    {
      from: "hk", to: "lg", dow: "Marketday", days: "Three",
      notice: "Sealed: a wool carrier and Harwick Hall. Work: wagon escort to Langston. Pay: the fee named at the lot. Term: three days out. Apply: the wagon lot, outside the road gate.",
      opens: "the road gate opens",
      placeText: "the wagon lot outside Harwick's road gate",
      roadTalk: "tips a hand toward the east. \"Out over the open grass past Esthorpe to Oxworth, and the first night is there among the cattle pens, with water for the beasts. The second day climbs onto the bare down and comes off it into Broadmead's meadow, and we camp by the stream. The third day is the long pull down the Northwest Road through Langston's fields to the gate. Carriers lose what they lose up on the down, where there isn't a hedge or a roof for miles.\""
    },
    {
      from: "lg", to: "hk", dow: "Hearthday", days: "Three",
      notice: "Sealed: a wool carrier and Langston Hall. Work: wagon escort to Harwick. Pay: the fee named at the lot. Term: three days out. Apply: the wagon lot, outside the gate.",
      opens: "the gate opens",
      placeText: "the wagon lot outside Langston's gate",
      roadTalk: "tips a hand toward the north-west. \"Up the Northwest Road, then west through the fields to Fallowmere, and the first night is on the green by the pond. The second day crosses the West Downs past the castle at Dennholt and comes down to Esthorpe for the night. The third morning is a short walk up the open ground to Harwick's gate. The empty miles on the downs are where a column gets hit, with no farm in sight to run to.\""
    },
    // Dunmow and Hartwell (19 miles, two days each way via Fold Crossing and Millstow).
    {
      from: "dm", to: "ht", dow: "Forgeday",
      notice: "Sealed: a linen-and-pottery carrier and Dunmow Hall. Work: wagon escort to Hartwell. Pay: the fee named at the lot. Term: two days out. Apply: the wagon lot, outside the Vale Gate.",
      opens: "the Vale Gate opens",
      placeText: "the wagon lot outside Dunmow's Vale Gate",
      roadTalk: "tips a hand toward the south-east. \"Out of the Vale Gate to Fold Crossing, then along the shore road to Millstow, where we camp below the windmills with lake water for the teams. The second morning climbs out of the shallows straight into Hartwell's cart gate. Carriers lose what they lose on the quiet miles either side of Fold Crossing, where the wagons slow on the gravel and nobody hears a shout.\""
    },
    {
      from: "ht", to: "dm", dow: "Greyday",
      notice: "Sealed: a Vale oil-and-hide carrier and Hartwell Hall. Work: wagon escort to Dunmow. Pay: the fee named at the lot. Term: two days out. Apply: the wagon lot, outside the cart gate.",
      opens: "the cart gate opens",
      placeText: "the wagon lot outside Hartwell's cart gate",
      roadTalk: "tips a hand toward the north-west. \"Out of the cart gate past Millstow's windmills to Fold Crossing, where we pull off beside the sheepfolds for the night. The second morning runs straight through the hedged fields to Dunmow's Vale Gate. Carriers lose what they lose on the open miles around Fold Crossing, where the wind crosses bare turf and a stalled wheel halts the whole column.\""
    }
  ];
  function caravanYard(id) { return CARAVAN_YARDS[id] || CARAVAN_YARDS.pv; }
  // The line a yard runs on this day of the week, or its first when it runs none, with the facts hall_escort.txt es_set_line copies into the es_ctx_* stats.
  // Whether a yard's lot has anything for the player today: a line of CARAVAN_LINES making up on today's weekday while no job is taken, or a job taken here that has not yet ridden. The one rule the towns' lot doors, the
  // Town card's grey, and the notice boards' lot links all read (the hand-written weekday lists it replaced went stale when the Timbermouth to Langston line was added).
  function lotShows(s, from) {
    if (String(s.rj_escort_stage) === "active") return String(s.rj_escort_from) === from && Number(s.campaign_day) <= Number(s.rj_escort_until);
    return CARAVAN_LINES.some(function (l) { return l.from === from && l.dow === String(s.day_of_week); });
  }
  function caravanLine(from, dow) {
    var mine = CARAVAN_LINES.filter(function (l) { return l.from === from; });
    var line = mine.filter(function (l) { return l.dow === dow; })[0] || mine[0];
    if (!line) return null;
    var r = wagonRoute(line.from, line.to);
    return {
      from: line.from, to: line.to, place: caravanYard(from).place, destName: NODES[line.to].name, opens: line.opens, dow: line.dow, placeText: line.placeText, roadTalk: line.roadTalk, notice: line.notice, postingNo: line.postingNo || "", daysText: line.days || "Two",
      miles: r.miles, feeText: coinText(convoyFee(r.miles, 0, 0))
    };
  }

  var exportsOf = { caravanLine: caravanLine, lotShows: lotShows, caravanYard: caravanYard, caravanYards: CARAVAN_YARDS, caravanLines: CARAVAN_LINES, convoyPlan: convoyPlan, convoyNight: convoyNight, convoyFee: convoyFee, convoyMaxLegs: CONVOY_MAX_LEGS, convoyPace: CONVOY_PACE, haltEvents: HALT_EVENTS };
  for (var k in exportsOf) O[k] = exportsOf[k];
})(typeof window !== "undefined" ? window : global);
