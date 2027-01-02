/*
 * contracts-data.js: the contract boards' postings (courier, road jobs, supply, writs, strays). Moved out of overworld-data.js 2026-12-04 so that file holds the map alone.
 *
 * Loads after overworld-data.js and adds its functions to the same window.Overworld object, so scenes still call Overworld.courierPostings(...) and the rest. It reads the
 * map through what overworld-data.js exports: nodes, route, coinText and hash100.
 */
(function (root) {
  var O = root.Overworld;
  var NODES = O.nodes, route = O.route, coinText = O.coinText, hash100 = O.hash100;

  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  // STENMARK'S RULES (2026-12-28). Every rule below goes by the territory ("karr"), never by a tile, so a Stenmark town or village that is unhidden or built later gets all of them with no edit here:
  //   letters   none to or from the Western Vale (House Karr and House Gault are enemies), and most stay inside Stenmark; they are left at the Muster Hall, the Overseer's Hall or the gate
  //   road work wild dogs and road-cutters on the roads, wolves in the woods and hills; never a boar or a snake
  //   supply    no olives and no grapes
  //   writs     none (a debt notice can put a whole family to forced work, so it needs its own writing first: BLACK_PIKE_PLAN.md section 12)
  //   strays    a ram, a ewe, a pack-pony or a satchel, lost by somebody who would own one
  //   vermin    always rats (hall_pests.txt); music only at a town's inn (hall_perform.txt)
  // The job text goes by the government, "karr", in each hall_*.txt.
  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  function isKarr(id) { return !!(NODES[id] && NODES[id].territory === "karr"); }
  var KARR_LOCAL_LETTERS = 6;   // how many times likelier a letter from a Stenmark board is to stay in Stenmark
  var KARR_NO_SUPPLY = { olives: true, grapes: true };
  // The people of a place, for names-data.js: the mix of races and the names. Outside Stenmark it is the setting asked for and the Marches' names.
  var KARR_OWN_MIX = { bp: 1, wt: 1, hl: 1, hg: 1, ts: 1, kb: 1, sb: 1, kg: 1, ag: 1 };
  function peopleOf(id, setting) {
    if (!isKarr(id)) return { setting: setting, region: "marches" };
    return { setting: KARR_OWN_MIX[id] ? "karr_" + id : (NODES[id].kind === "village" ? "karr_village" : "karr_town"), region: "stenmark" };
  }
  // Whose board it is, as a posting's patron line names it, and the mark on it: { hall, stamp }. Null outside Stenmark.
  function karrBoard(id) {
    if (!isKarr(id)) return null;
    return NODES[id].kind === "village" ? { hall: "the Overseer's Hall", stamp: "the Overseer's stamp" } : { hall: NODES[id].name + " Muster Hall", stamp: "the Steward's stamp" };
  }

  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  // THE COURIER BOARD (radiant/hall_courier.txt). A courier carries a letter, a sealed contract or a small parcel to a named person at another place and walks it there on the free map: nothing here moves the
  // player. The board is a pure function of the origin tile and the day, so a refresh shows the same postings, and it names no tile: any tile of a kind in COURIER_DEST_WEIGHT can receive a parcel, so a
  // new village is one NODES entry (and, if you like, one COURIER_TILES line for where letters are left) and it is on the board. Nearer places come up more often, villages more than towns, towns more than forts.
  // Pay is about half a copper bit a mile with a floor (halved on 2026-10-12: a satchel of three could be chained endlessly and out-earned the Hall's own jobs); the term is the days the walk takes at 20 miles a day plus two. Higher grades of work (valuables, a longer term, more pay) are for the higher Insignia
  // ranks, which are not built yet: a posting carries a `grade` (always 1 for now) so they can slot in without changing its shape.
  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  var COURIER_KINDS = [
    { id: "letter", item: "a sealed letter", rate: 4, min: 2, weight: 50 },
    { id: "parcel", item: "a small parcel", rate: 5, min: 3, weight: 30 },
    { id: "contract", item: "a sealed contract", rate: 6, min: 4, weight: 20 }
  ];   // rate is tenths of a copper bit a mile; min is the floor in copper bits
  var COURIER_DEST_WEIGHT = { village: 3, town: 2, fort: 1, city: 1 };
  // Where in a tile a letter is left (place), and the people there (setting: names-data.js's mix of races; region: its surnames). All optional: a kind has defaults.
  var COURIER_TILES = {
    pv: { place: "the River Gate", setting: "middle_ward", region: "port" },
    fv: { place: "the Gathering Hall", setting: "village" },
    fo: { place: "the Longhouse", setting: "forest_village" },
    mc: { place: "the Cross Hall", setting: "village" },
    bw: { place: "the Tide House", setting: "village", region: "port" },
    rv: { place: "the Gather House", setting: "village" },
    wf: { place: "the Stone Yard", setting: "village" },
    tm: { place: "the Factor's Hall" },
    af: { place: "the Factor's Hall" },
    bs: { place: "the gatehouse" },
    sw: { place: "the gate" },
    fg: { place: "the gate" },
    lg: { place: "the town hall", setting: "town", region: "any" },
    nv: { place: "the Village Head's Hall", setting: "village", region: "marches" },   // Barolo (2026-11-02): its Contract Board is in the Village Head's Hall (Langston/barolo/village_heads_hall.txt ba_hall_board); the village count [0, 2]
    bm: { place: "the Village Head's Hall", setting: "village", region: "marches" },   // Broadmead (2026-11-02): its Contract Board is in the Village Head's Hall (Langston/broadmead/village_heads_hall.txt bm_hall_board); the village count [0, 2]
    fm: { place: "the Village Head's Hall", setting: "village", region: "marches" },   // Fallowmere (2026-11-02): its thin Contract Board is in the Village Head's Hall (Langston/fallowmere/village_heads_hall.txt fm_hall_board); the village count [0, 2]
    rn2: { place: "the Village Head's Hall", setting: "village", region: "marches" },   // Oxworth (2026-11-16): its Contract Board is in the Village Head's Hall (hartwell/oxworth/village_heads_hall.txt ox_hall_board); the village count [0, 2]
    pc: { place: "the Gathering Hall", setting: "village", region: "marches" },   // Palmcote (2026-11-17): its notice rack is in the Gathering Hall (hartwell/palmcote/palmcote_gathering_hall.txt pc_gh_board); the village count [0, 2]
    ml: { place: "the Gathering Hall", setting: "village", region: "marches" },   // Millstow: its notice rack is in the Gathering Hall (hartwell/millstow/millstow_gathering_hall.txt ml_gh_board); the village count [0, 2]
    es: { place: "the Gathering Hall", setting: "village", region: "marches" },   // Esthorpe: its notice rack is in the Gathering Hall (harwick/esthorpe/esthorpe_gathering_hall.txt eth_gh_board)
    ad: { place: "the Reeve's Hall", setting: "village", region: "marches" },     // Addercombe: its notice rack is in the Reeve's Hall (harwick/addercombe/reeves_hall.txt adc_rh_board)
    cb: { place: "the Gathering Hall", setting: "village", region: "marches" },   // Caldby: its notice rack is in the Gathering Hall (harwick/caldby/caldby_gathering_hall.txt cb_gh_board)
    oc: { place: "the Village Head's Hall", setting: "village", region: "marches" },   // Oatcroft (2026-12-24): its notice board is in the Village Head's Hall (dunmow/oatcroft/oatcroft_hall.txt oc_hl_board)
    rm: { place: "the Gathering Hall", setting: "village", region: "marches" },   // Reedmere (2026-12-25): its notice board is in the Gathering Hall, the village head's hall (dunmow/reedmere/flax_hall.txt rm_fh_board)
    hk: { place: "Harwick Hall", setting: "town", region: "marches" },   // Harwick (2026-12-18): its Contract Board is in Harwick Hall (harwick/harwick/harwick_hall.txt hk_hall_board); town count [1, 3]
    ht: { place: "Hartwell Hall", setting: "town", region: "marches" },   // Hartwell: its Contract Board is in Hartwell Hall (hartwell/hartwell/hartwell_hall.txt ht_hall_board); town count [1, 3]
    dm: { place: "Dunmow Hall", setting: "town", region: "marches" }   // Dunmow: its Contract Board is in Dunmow Hall (dunmow/dunmow_hall.txt dm_hall_board); city capital count
  };
  // count is how many postings a board shows on a given day, rolled between the two numbers from the day and the origin (so a refresh and a return visit show the same board): a city is busiest and a village is
  // sometimes empty (the user's call, 2026-10-11). A COURIER_TILES entry may give its own count: [min, max].
  var COURIER_DEFAULTS = {
    village: { place: "the village", setting: "village", region: "marches", count: [0, 1] },
    town: { place: "the town", setting: "town", region: "marches", count: [1, 2] },
    fort: { place: "the gate", setting: "town", region: "marches", count: [0, 0] },
    city: { place: "the city", setting: "middle_ward", region: "port", count: [1, 3] }
  };
  function courierTile(id) {
    var n = NODES[id], t = COURIER_TILES[id] || {}, d = COURIER_DEFAULTS[n.kind] || COURIER_DEFAULTS.village;
    if (isKarr(id)) {
      var who = peopleOf(id);
      return { place: t.place || (n.kind === "fort" ? d.place : karrBoard(id).hall), setting: who.setting, region: who.region, count: t.count || d.count };
    }
    return { place: t.place || d.place, setting: t.setting || d.setting, region: t.region || d.region, count: t.count || d.count };
  }
  function courierSeed(origin, day) {
    var base = Math.floor(Number(day) || 0) * 977;
    for (var c = 0; c < String(origin).length; c++) base += String(origin).charCodeAt(c) * 31;
    return base;
  }
  // how many postings this origin's board shows today
  function courierCount(origin, day) {
    var n = courierTile(origin).count, lo = n[0], hi = n[1];
    return lo + (hi > lo ? hash100(courierSeed(origin, day), 300) % (hi - lo + 1) : 0);
  }
  // count postings for the origin on this day: [{ n, to, toName, miles, kind, item, fee, term, grade, seed, place, setting, region, no }]
  function courierPostings(origin, day, count) {
    var base = courierSeed(origin, day);
    if (count == null) count = courierCount(origin, day);
    var cands = [];
    Object.keys(NODES).forEach(function (id) {
      var w = COURIER_DEST_WEIGHT[NODES[id].kind];
      if (!w || id === origin || NODES[id].empty) return;
      var terr = NODES[id].territory, from = NODES[origin] && NODES[origin].territory;
      if ((from === "karr" && terr === "gault") || (from === "gault" && terr === "karr")) return;
      if (from === "karr" && terr === "karr") w *= KARR_LOCAL_LETTERS;
      var r = route(origin, id);
      if (!r.ok) return;
      cands.push({ id: id, miles: r.miles, weight: w * Math.max(1, 70 - r.miles) });
    });
    var out = [];
    for (var i = 0; i < count && cands.length; i++) {
      var sum = 0; cands.forEach(function (q) { sum += q.weight; });
      var at = hash100(base, 100 + i) / 10000 * sum, k = 0;
      while (k < cands.length - 1 && at >= cands[k].weight) { at -= cands[k].weight; k++; }
      var d = cands.splice(k, 1)[0];
      var ksum = 0; COURIER_KINDS.forEach(function (q) { ksum += q.weight; });
      var kat = hash100(base, 200 + i) / 10000 * ksum, kk = 0;
      while (kk < COURIER_KINDS.length - 1 && kat >= COURIER_KINDS[kk].weight) { kat -= COURIER_KINDS[kk].weight; kk++; }
      var K = COURIER_KINDS[kk], tile = courierTile(d.id);
      out.push({
        n: i + 1, to: d.id, toName: NODES[d.id].name, miles: d.miles, kind: K.id, item: K.item, grade: 1,
        fee: Math.max(K.min, Math.round(d.miles * K.rate / 10)), term: Math.ceil(d.miles / 20) + 2,
        seed: base * 10 + i + 1, place: tile.place, setting: tile.setting, region: tile.region, no: 7000 + (Math.floor(Number(day) || 0) * 3 + i)
      });
    }
    return out;
  }

  // Road & wild-tile radiant postings (radiant/hall_road.txt): one deterministic daily posting per board targeting a nearby road, forest road, hill road, forest, marsh or plains tile
  // (marsh and plains joined 2026-12-04: a causeway or drove road survey, the mired cart, and a giant snake or feral dogs for the hazard hunt).
  var ROAD_POSTING_CHANCE = { village: 40, town: 65, city: 65, fort: 0 };
  function roadSeed(origin, day) {
    var base = Math.floor(Number(day) || 0) * 1301 + 419;
    for (var c = 0; c < String(origin).length; c++) base += String(origin).charCodeAt(c) * 47;
    return base;
  }
  var ROAD_DUNGEON_FORESTS = { lf: 1, ua: 1, dl: 1, vw: 1, vwn: 1, vws: 1 };   // the Longshade and the Vermilion Weald: no survey, cart, wolf or stray job is sent into them
  var PROSE_THE_TILES = { ww: true, wv: true, lc: true, rn7: true, hv: true, kr: true, fr: true, vw: true };
  var PROSE_NAMES = { vwn: "the north of the Vermilion Weald", vws: "the south of the Vermilion Weald" };   // a tile whose map name does not read as one in a sentence
  function proseName(id) {
    var n = NODES[id];
    if (!n || !n.name) return "";
    if (PROSE_NAMES[id]) return PROSE_NAMES[id];
    var name = String(n.name);
    if (/^The\s+/.test(name)) return "the " + name.slice(4);
    if (PROSE_THE_TILES[id]) return "the " + name;
    return name;
  }
  function roadPosting(origin, day, stats) {
    var orgNode = NODES[origin];
    if (!orgNode) return null;
    var chance = ROAD_POSTING_CHANCE[orgNode.kind] || 0;
    if (!chance) return null;
    var seed = roadSeed(origin, day);
    if ((hash100(seed, 17) % 100) >= chance) return null;
    var cands = [], fallback = [];
    Object.keys(NODES).forEach(function (id) {
      var n = NODES[id];
      if (!n) return;
      var okKind = (n.kind === "road" || n.kind === "woodroad" || n.kind === "hills" || n.kind === "marsh" || n.kind === "plains" || (n.kind === "forest" && !ROAD_DUNGEON_FORESTS[id]));
      if (!okKind) return;
      if (orgNode.territory && n.territory && n.territory !== orgNode.territory) return;
      if (n.requires) { var st = stats || root.stats || {}; var v = st[n.requires]; if (!(v === true || v === "true")) return; }
      var r = route(origin, id);
      if (!r.ok || r.miles < 4) return;
      var row = { id: id, miles: r.miles, weight: Math.max(1, 35 - r.miles) };
      if (r.miles <= 28) cands.push(row);
      else if (r.miles <= 42) fallback.push(row);
    });
    var pool = cands.length ? cands : fallback;
    if (!pool.length) return null;
    var sum = 0; pool.forEach(function (q) { sum += q.weight; });
    var at = (hash100(seed, 31) / 10000) * sum, k = 0;
    while (k < pool.length - 1 && at >= pool[k].weight) { at -= pool[k].weight; k++; }
    var pick = pool[k], dest = NODES[pick.id], destProse = proseName(pick.id);
    var terrain = dest.kind === "forest" ? "forest" : (dest.kind === "woodroad" ? "woodroad" : (dest.kind === "marsh" ? "marsh" : (dest.kind === "plains" ? "plains" : ((dest.kind === "hills" || dest.also === "hills") ? "hills" : "road"))));
    var kindRoll = hash100(seed, 53) % 3;
    var kind = kindRoll === 0 ? "survey" : (kindRoll === 1 ? "cart" : "bounty");
    var subtype, title, action, summary, fee;
    if (kind === "survey") {
      subtype = terrain === "forest" ? "trail" : (terrain === "woodroad" ? "timber" : (terrain === "hills" ? "washout" : (terrain === "marsh" ? "causeway" : (terrain === "plains" ? "droveway" : "cairn"))));
      title = (subtype === "trail" ? "Woodland Survey: " : (subtype === "causeway" ? "Causeway Survey: " : (subtype === "droveway" ? "Drove Road Survey: " : "Road Survey: "))) + dest.name;
      action = "Survey " + dest.name;
      summary = subtype === "trail" ? ("walk the footpaths of " + destProse + " and report deadfall or washed-out stream crossings back to " + orgNode.name)
        : (subtype === "timber" ? ("walk " + destProse + " and report windfall timber or blocked verges back to " + orgNode.name)
        : (subtype === "washout" ? ("inspect the grade and culverts along " + destProse + " for washouts, then report back to " + orgNode.name)
        : (subtype === "causeway" ? ("walk the causeway across " + destProse + " and report sunken planks or fallen marker poles back to " + orgNode.name)
        : (subtype === "droveway" ? ("walk the drove road across " + destProse + " and check its boundary stones and dew ponds, then report back to " + orgNode.name)
        : isKarr(origin) ? ("check the surface, the walls and the snow poles along " + destProse + " and report back to " + orgNode.name)
        : ("check the surface, ditches, and mile-cairns along " + destProse + " and report back to " + orgNode.name)))));
      fee = 6 + Math.min(8, Math.floor(pick.miles / 3));
    } else if (kind === "cart") {
      subtype = (terrain === "forest" || terrain === "woodroad") ? "mule" : "axle";
      title = subtype === "mule" ? ("Strayed Pack-Mule: " + dest.name) : ("Mired Cart: " + dest.name);
      action = subtype === "mule" ? ("Search for the strayed pack-mule in " + dest.name) : ("Assist the mired cart on " + dest.name);
      summary = subtype === "mule" ? ("locate a branded pack-mule that bolted into " + destProse + " and hand it back to its carter (paid on the spot)")
        : ("help a carter heave a mired wheel and splint a cracked axle on " + destProse + " (paid on the spot)");
      fee = 6 + Math.min(8, Math.floor(pick.miles / 3));
    } else {
      subtype = (terrain === "forest" || terrain === "woodroad") ? "wolves" : (terrain === "hills" ? "boar" : (terrain === "marsh" ? "snake" : (terrain === "plains" ? ((hash100(seed, 71) % 100) < 50 ? "dogs" : "boar") : ((hash100(seed, 71) % 100) < 50 ? "boar" : "cutters"))));
      if (isKarr(origin)) subtype = (terrain === "road" || terrain === "plains") ? ((terrain === "plains" || (hash100(seed, 71) % 100) < 50) ? "dogs" : "cutters") : "wolves";
      title = subtype === "wolves" ? ("Wolf Bounty: " + dest.name) : (subtype === "boar" ? ("Boar Bounty: " + dest.name) : (subtype === "snake" ? ("Snake Bounty: " + dest.name) : (subtype === "dogs" ? ("Dog Bounty: " + dest.name) : ("Road-Cutters: " + dest.name))));
      action = subtype === "wolves" ? ("Track the wolves along " + dest.name) : (subtype === "boar" ? ("Track the boar along " + dest.name) : (subtype === "snake" ? ("Hunt the snake in " + dest.name) : (subtype === "dogs" ? ("Track the feral dogs " + (isKarr(origin) ? "along " : "across ") + dest.name) : ("Confront the road-cutters on " + dest.name))));
      summary = subtype === "wolves" ? ("clear a pair of wolves stalking travelers along " + destProse + " and bring proof back to " + orgNode.name)
        : (subtype === "boar" ? ("clear a tusked boar charging carts along " + destProse + " and bring proof back to " + orgNode.name)
        : (subtype === "snake" ? ("kill a giant snake taking dogs and goats along the causeway in " + destProse + " and bring proof back to " + orgNode.name)
        : (subtype === "dogs" ? ("clear a pair of feral dogs worrying stock and travelers " + (isKarr(origin) ? "along " : "across ") + destProse + " and bring proof back to " + orgNode.name)
        : ("drive off a pair of road-cutters working " + destProse + " and bring proof back to " + orgNode.name))));
      fee = 16 + Math.min(12, Math.floor(pick.miles / 2));
    }
    return {
      origin: origin, originName: orgNode.name, to: pick.id, toName: dest.name, toProse: destProse, terrain: terrain, miles: pick.miles,
      kind: kind, subtype: subtype, title: title, action: action, summary: summary,
      fee: fee, feeText: coinText(fee), term: 4, seed: seed,
      no: 8000 + (Math.floor(Number(day) || 0) * 7 + (seed % 7))
    };
  }
  // Economy-driven urgent trade-goods requisitions (radiant/hall_supply.txt): reads live MARKET_DEFS & Market stock for towns/cities.
  var SUPPLY_CHANCE = { town: 45, city: 45, village: 0, fort: 0 };
  var SUPPLY_LABELS = {
    salt: "sacks of salt", iron_bar: "iron bars", iron_ore: "iron ore", oil: "jars of olive oil",
    flax: "bundles of flax", linen: "bolts of linen", hemp: "bundles of hemp", beeswax: "cakes of beeswax",
    beef: "cuts of salt beef", venison: "cuts of venison", boar_meat: "cuts of boar meat", fish: "salted fish",
    wine: "casks of wine", furs: "furs", leather: "dressed leather", wool: "fleeces of wool",
    wool_cloth: "bolts of wool cloth", raw_hide: "raw hides", longshade_timber: "Longshade timber",
    charcoal: "sacks of charcoal", limestone: "blocks of limestone", honey: "jars of honey",
    grain: "sacks of grain", animal_fat: "jars of tallow", cheese: "wheels of cheese", butter: "crocks of butter",
    olives: "pots of olives", grapes: "baskets of grapes", tomatoes: "baskets of tomatoes", pumpkin: "pumpkins",
    dressed_chicken: "dressed poultry", cabbage: "heads of cabbage", onions: "sacks of onions",
    potatoes: "sacks of potatoes", farm_eggs: "baskets of eggs", orchard_apple: "baskets of apples",
    barley_loaf: "barley loaves", root_vegetable_bundle: "bundles of root vegetables",
    ale: "casks of ale", clay: "sacks of clay", pottery: "sets of pottery", ironware: "sets of ironware"
  };
  function supplyLabel(id) { return SUPPLY_LABELS[id] || String(id || "").replace(/_/g, " "); }
  function supplyHave(stats, id) {
    if (!stats || !id) return 0;
    var has = stats["has_" + id];
    var one = (has === true || has === "true") ? 1 : 0;
    var pack = one + Math.max(0, Math.floor(Number(stats["spare_" + id]) || 0));
    var horse = stats.has_horse === true || stats.has_horse === "true";
    var bags = horse ? Math.max(0, Math.floor(Number(stats["stow_saddlebags_" + id]) || 0)) : 0;
    return pack + bags;
  }
  function supplyFulfill(stats, marketId, id, qty) {
    if (!stats || !id) return false;
    qty = Math.max(1, Math.floor(Number(qty) || 1));
    var have = supplyHave(stats, id);
    if (have < qty) return false;
    var rem = qty;
    var horse = stats.has_horse === true || stats.has_horse === "true";
    if (horse) {
      var bags = Math.max(0, Math.floor(Number(stats["stow_saddlebags_" + id]) || 0));
      var fromBags = Math.min(bags, rem);
      stats["stow_saddlebags_" + id] = bags - fromBags;
      rem -= fromBags;
    }
    if (rem > 0) {
      var has = stats["has_" + id];
      var pack = ((has === true || has === "true") ? 1 : 0) + Math.max(0, Math.floor(Number(stats["spare_" + id]) || 0));
      var left = Math.max(0, pack - rem);
      stats["has_" + id] = left > 0;
      stats["spare_" + id] = Math.max(0, left - 1);
    }
    var D = root.MARKET_DEFS, M = root.Market;
    if (D && M && marketId && D[marketId]) {
      var def = D[marketId], key = "market_" + marketId, day = Math.floor(Number(stats.campaign_day) || 1);
      var st = stats[key] ? M.parse(stats[key]) : M.init(def, day);
      st = M.refresh(st, def, day);
      st.stock[id] = (Number(st.stock[id]) || 0) + qty;
      stats[key] = M.serialize(st);
    }
    return true;
  }
  function supplySeed(origin, day) {
    var base = Math.floor(Number(day) || 0) * 1613 + 733;
    for (var c = 0; c < String(origin).length; c++) base += String(origin).charCodeAt(c) * 59;
    return base;
  }
  function supplyPosting(origin, day, stats) {
    var orgNode = NODES[origin], D = root.MARKET_DEFS;
    if (!orgNode || !D) return null;
    var chance = SUPPLY_CHANCE[orgNode.kind] || 0;
    if (!chance) return null;
    var seed = supplySeed(origin, day);
    if ((hash100(seed, 19) % 100) >= chance) return null;
    var mId = null;
    Object.keys(D).forEach(function (k) { if (!mId && D[k] && D[k].tile === origin && D[k].commodities && D[k].goods) mId = k; });
    if (!mId) return null;
    var def = D[mId], M = root.Market, st = null;
    if (M) {
      var raw = stats ? stats["market_" + mId] : "";
      st = M.refresh(raw ? M.parse(raw) : M.init(def, Math.floor(Number(day) || 1)), def, Math.floor(Number(day) || 1));
    }
    var shortPool = [], demandPool = [];
    Object.keys(def.goods).forEach(function (id) {
      var g = def.goods[id];
      if (!g || (Number(g.need) || 0) < 0.3) return;
      if (isKarr(origin) && KARR_NO_SUPPLY[id]) return;
      var stock = st && st.stock && st.stock[id] !== undefined ? Number(st.stock[id]) : Number(g.stock0 || g.target || 0);
      var target = Math.max(1, Number(g.target) || 1);
      var mult = Number(g.mult) || 1;
      if (stock < target * 0.75) {
        shortPool.push({ id: id, g: g, reason: "shortage", weight: (1 - stock / target) * 3 * mult * g.need });
      } else if (mult >= 1.15) {
        demandPool.push({ id: id, g: g, reason: "demand", weight: (mult - 1) * g.need });
      }
    });
    var pool = shortPool.length ? shortPool : demandPool;
    if (!pool.length) return null;
    var sum = 0; pool.forEach(function (q) { sum += q.weight; });
    var at = (hash100(seed, 37) / 10000) * sum, k = 0;
    while (k < pool.length - 1 && at >= pool[k].weight) { at -= pool[k].weight; k++; }
    var pick = pool[k], g = pick.g, base = Math.max(1, Number(g.base) || 1), mult = Number(g.mult) || 1;
    var td = root.TRADE_DATA && root.TRADE_DATA.items && root.TRADE_DATA.items[pick.id];
    var wt = (td && Number(td.weight) > 0) ? Number(td.weight) : 2;
    var isCity = orgNode.kind === "city";
    var minLb = isCity ? 240 : 120;
    var maxLb = isCity ? 420 : 240;
    var maxCount = isCity ? 150 : 120;
    var bestSrc = 0;
    Object.keys(D).forEach(function (mk) {
      if (mk === mId) return;
      var mg = D[mk] && D[mk].commodities && D[mk].goods && D[mk].goods[pick.id];
      if (mg) bestSrc = Math.max(bestSrc, Number(mg.target || mg.stock0 || 0));
    });
    var stockCap = bestSrc > 0 ? Math.max(4, Math.floor(bestSrc * 0.65)) : maxCount;
    var cap = Math.min(maxCount, stockCap);
    var lo = Math.max(2, Math.min(Math.max(2, Math.floor(cap * 0.7)), Math.round(minLb / wt)));
    var hi = Math.max(lo, Math.min(cap, Math.round(maxLb / wt)));
    var qty = lo + (hash100(seed, 59) % (hi - lo + 1));
    if (pick.reason === "shortage") {
      var curStock = st && st.stock && st.stock[pick.id] !== undefined ? Number(st.stock[pick.id]) : Number(g.stock0 || g.target || 0);
      var deficit = Math.round(Math.max(0, Number(g.target || 0) - curStock));
      if (deficit > 0) qty = Math.max(lo, Math.min(hi, deficit));
    }
    var unitVal = Math.round(base * Math.max(1, mult));
    var rush = Math.max(20, Math.round(qty * unitVal * 0.14) + 12);
    var fee = qty * unitVal + rush;
    var itemName = supplyLabel(pick.id);
    var reasonText = pick.reason === "shortage"
      ? ("local shelves are running low on " + itemName + " after recent trading")
      : ("local buyers are short of " + itemName + " and paying above the usual rate");
    return {
      origin: origin, originName: orgNode.name, market: mId, item: pick.id, itemName: itemName,
      qty: qty, reason: pick.reason, reasonText: reasonText, fee: fee, feeText: coinText(fee),
      term: 5, seed: seed, no: 8500 + (Math.floor(Number(day) || 0) * 5 + (seed % 5))
    };
  }
  // 10 copper bits make a silver mark, 10 silver marks a gold crown.
  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  // WRIT & SUMMONS SERVICE (port_valen/radiant/hall_writ.txt): town and city boards post sealed legal notices
  // (debt demands, witness summonses, lease notices, guild citations, estate notices) to be served to a named
  // person in a neighboring settlement within the same territory, with the countersigned return slip brought back.
  // 5 writ kinds x 4 venues x 6 hidden complications x 12 trades.
  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  var WRIT_KINDS = [
    { id: "debt", title: "Debt Demand", phrase: "a sealed debt demand" },
    { id: "witness", title: "Witness Summons", phrase: "a sealed witness summons" },
    { id: "lease", title: "Lease Notice", phrase: "a sealed lease notice" },
    { id: "guild", title: "Trade Citation", phrase: "a sealed trade citation" },
    { id: "estate", title: "Estate Notice", phrase: "a sealed estate notice" }
  ];
  var WRIT_VENUES = ["taproom", "yard", "cottage", "edge"];
  var WRIT_COMPS = ["stall", "alias", "hunt", "bribe", "rough", "receipt"];
  var WRIT_TRADES = [
    "cooper", "drover", "chandler", "wainwright", "farrier", "tanner",
    "weaver", "carter", "fuller", "vintner", "sawyer", "dyer"
  ];
  var WRIT_FALLBACK_NAMES = [
    "Maren Holt", "Tovin Breck", "Sera Kell", "Doran Pym", "Bram Fenner", "Lina Corby",
    "Oswin Tallow", "Nora Bracken", "Gareth Loom", "Hilda Wren", "Caleb Moss", "Edna Sallow"
  ];
  function writPosting(origin, day, stats) {
    var orgNode = NODES[origin];
    if (isKarr(origin) || !orgNode || (orgNode.kind !== "town" && orgNode.kind !== "city")) return null;
    var s = stats || root.stats || {};
    var orgHash = 0;
    for (var i = 0; i < origin.length; i++) orgHash = ((orgHash * 31) + origin.charCodeAt(i)) >>> 0;
    var seed = hash100((Math.floor(Number(day) || 0)) * 19 + 41, orgHash + 7);
    if ((hash100(seed, 17) % 100) >= 50) return null;
    var orgTerr = orgNode.territory || "valen";
    var cands = [];
    Object.keys(NODES).forEach(function (id) {
      if (id === origin) return;
      var n = NODES[id];
      if (!n || n.empty || (n.kind !== "village" && n.kind !== "town" && n.kind !== "city")) return;
      if ((n.territory || "valen") !== orgTerr) return;
      if (n.requires && !s[n.requires]) return;
      var r = route(origin, id);
      if (!r || !r.ok || !r.legs || r.legs.length < 1 || r.legs.length > 4) return;
      var hops = r.legs.length;
      var w = hops <= 2 ? 4 : (hops === 3 ? 2 : 1);
      cands.push({ id: id, node: n, hops: hops, weight: w });
    });
    if (!cands.length) return null;
    var sum = 0; cands.forEach(function (c) { sum += c.weight; });
    var at = (hash100(seed, 29) / 10000) * sum, idx = 0;
    while (idx < cands.length - 1 && at >= cands[idx].weight) { at -= cands[idx].weight; idx++; }
    var target = cands[idx];
    var kind = WRIT_KINDS[hash100(seed, 43) % WRIT_KINDS.length];
    var venue = WRIT_VENUES[hash100(seed, 53) % WRIT_VENUES.length];
    var compPool = kind.id === "estate" ? ["stall", "alias", "hunt", "rough"] : WRIT_COMPS;
    var comp = compPool[hash100(seed, 67) % compPool.length];
    var trade = WRIT_TRADES[hash100(seed, 79) % WRIT_TRADES.length];
    var who = WRIT_FALLBACK_NAMES[hash100(seed, 89) % WRIT_FALLBACK_NAMES.length];
    if (root.NameGen && typeof root.NameGen.pickRace === "function" && typeof root.NameGen.make === "function") {
      try {
        var race = root.NameGen.pickRace(seed, target.node.kind === "village" ? "village" : "town");
        var made = root.NameGen.make(race, "any", "marches", seed);
        if (made && made.full) who = made.full;
      } catch (e) {}
    }
    var fee = Math.min(18, Math.max(11, 8 + target.hops * 3));
    var bribe = Math.min(10, Math.max(6, Math.floor(fee * 0.55)));
    return {
      origin: origin, originName: orgNode.name, to: target.id, toName: target.node.name, toProse: proseName(target.id),
      kind: kind.id, kindTitle: kind.title, kindPhrase: kind.phrase,
      venue: venue, comp: comp, who: who, trade: trade,
      fee: fee, feeText: coinText(fee), bribe: bribe, bribeText: coinText(bribe),
      term: 5, seed: seed, no: 7200 + (Math.floor(Number(day) || 0) * 5 + (seed % 5))
    };
  }

  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  // STRAYED STOCK & LOST PROPERTY (port_valen/radiant/hall_stray.txt): village boards post local recovery jobs
  // (strayed draft ox, bolted pack-pony, escaped breeding sow, lost trade satchel) on an adjacent road, hill, or
  // open woodland tile in the same territory, with 5 hidden complications (mire, predator, finder, hollow, coldtrail).
  // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  var STRAY_KINDS = [
    { id: "ox", title: "Strayed Draft Ox", phrase: "a brindled draft ox", beast: true, action: "Track the strayed draft ox" },
    { id: "pony", title: "Bolted Pack-Pony", phrase: "a shaggy pack-pony", beast: true, action: "Track the bolted pack-pony" },
    { id: "hog", title: "Escaped Breeding Sow", phrase: "a speckled breeding sow", beast: true, action: "Track the escaped breeding sow" },
    { id: "satchel", title: "Lost Trade Satchel", phrase: "a leather-bound trade satchel", beast: false, action: "Search for the lost trade satchel" }
  ];
  var STRAY_COMPS = ["mire", "predator", "finder", "hollow", "coldtrail"];
  var STRAY_OWNERS = [
    "farmer", "shepherd", "drover", "miller's hand", "carter", "peddler", "dairywoman", "woodcutter"
  ];
  // Stenmark's strays: each with the people who would own one.
  var KARR_STRAYS = [
    { id: "ram", title: "Strayed Ram", phrase: "a black-horned ram", beast: true, action: "Track the strayed ram", owners: ["shepherd", "drover"] },
    { id: "ewe", title: "Strayed Ewe", phrase: "a grey-faced ewe", beast: true, action: "Track the strayed ewe", owners: ["shepherd", "dairywoman"] },
    { id: "pony", title: "Bolted Pack-Pony", phrase: "a shaggy pack-pony", beast: true, action: "Track the bolted pack-pony", owners: ["shepherd", "carter", "peddler"] },
    { id: "satchel", title: "Lost Trade Satchel", phrase: "a leather trade satchel", beast: false, action: "Search for the lost trade satchel", owners: ["drover", "carter", "peddler"] }
  ];
  function strayPosting(origin, day, stats) {
    var orgNode = NODES[origin];
    if (!orgNode || orgNode.kind !== "village") return null;
    var s = stats || root.stats || {};
    var orgHash = 0;
    for (var i = 0; i < origin.length; i++) orgHash = ((orgHash * 31) + origin.charCodeAt(i)) >>> 0;
    var seed = hash100((Math.floor(Number(day) || 0)) * 23 + 61, orgHash + 13);
    if ((hash100(seed, 19) % 100) >= 55) return null;
    var orgTerr = orgNode.territory || "valen";
    var cands = [];
    Object.keys(NODES).forEach(function (id) {
      if (id === origin || ROAD_DUNGEON_FORESTS[id]) return;
      var n = NODES[id];
      if (!n || (n.kind !== "road" && n.kind !== "woodroad" && n.kind !== "hills" && n.kind !== "forest" && n.kind !== "marsh" && n.kind !== "plains")) return;
      if ((n.territory || "valen") !== orgTerr) return;
      if (n.requires && !s[n.requires]) return;
      var r = route(origin, id);
      if (!r || !r.ok || !r.legs || r.legs.length < 1 || r.legs.length > 2) return;
      var hops = r.legs.length;
      cands.push({ id: id, node: n, hops: hops, weight: hops === 1 ? 5 : 2 });
    });
    if (!cands.length) return null;
    var sum = 0; cands.forEach(function (c) { sum += c.weight; });
    var at = (hash100(seed, 31) / 10000) * sum, idx = 0;
    while (idx < cands.length - 1 && at >= cands[idx].weight) { at -= cands[idx].weight; idx++; }
    var target = cands[idx];
    var kinds = isKarr(origin) ? KARR_STRAYS : STRAY_KINDS;
    var kind = kinds[hash100(seed, 47) % kinds.length], owners = kind.owners || STRAY_OWNERS;
    var comp = STRAY_COMPS[hash100(seed, 61) % STRAY_COMPS.length];
    // A marsh has no hawthorn hollow to snag in (2026-12-04): there the stray is mired instead.
    if (comp === "hollow" && target.node.kind === "marsh") comp = "mire";
    var ownerRole = owners[hash100(seed, 73) % owners.length];
    var fee = Math.min(15, Math.max(10, 8 + target.hops * 3));
    return {
      origin: origin, originName: orgNode.name, to: target.id, toName: target.node.name, toProse: proseName(target.id),
      terrain: target.node.kind, kind: kind.id, title: kind.title, phrase: kind.phrase,
      beast: kind.beast, action: kind.action, comp: comp, ownerRole: ownerRole,
      fee: fee, feeText: coinText(fee), term: 4, seed: seed,
      no: 6400 + (Math.floor(Number(day) || 0) * 5 + (seed % 5))
    };
  }

  var exportsOf = { courierCount: courierCount, courierPostings: courierPostings, courierTile: courierTile, proseName: proseName, roadPosting: roadPosting, supplyPosting: supplyPosting, supplyHave: supplyHave, supplyFulfill: supplyFulfill, writPosting: writPosting, strayPosting: strayPosting, isKarr: isKarr, peopleOf: peopleOf, karrBoard: karrBoard };
  for (var k in exportsOf) O[k] = exportsOf[k];
})(typeof window !== "undefined" ? window : global);
