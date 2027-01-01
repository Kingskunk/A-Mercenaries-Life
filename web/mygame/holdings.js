/*
 * HOLDINGS (2026-11-30; Resources & Quest/FARM_PLAN.md, quests/pellam_farm_phase2.md): businesses the player owns that earn while they are away.
 *
 * Like the markets, a holding's state is ONE stat string of JSON (hold_<id>) that only this module reads and writes; ChoiceScript calls settle() and
 * then reads the plain stats it copies out (pf_held, pf_rep_*), and settles coin through economy currency_add. The rules are pure: the same stats give
 * the same result, so a page refresh or a second call on the same day changes nothing.
 *
 * A holding is an entry in HOLDINGS (a new business is a new entry, not new code). Phase 2 has one: the Pellam farm, one field of barley and twelve hens.
 * Weeks run from the day the holding started in 7-day steps; each whole week is worked out on its own (eggs by season, the harvest in the week that holds
 * the first of Scorpio, upkeep), bad luck is read from world.js (blight, bumper harvest, murrain at Barleycross, the same events that move the prices),
 * a tenth of a good week goes to the land-tax put-by, and the rest is split half and half: the player's half waits with Merel (held) until collected.
 *
 * PHASE 3 (quests/pellam_farm_phase3.md, 2026-11-30): two fields (the worked half, and the weedy half once cleared, at 60 percent until a year of beans), a crop per field
 * chosen for spring (barley, oats, roots, beans; seed comes out of the farm's takings), two work days a year (ploughing: +10 percent on the year's harvest; the harvest:
 * +10 percent on what it sells for), and a standing order to hold the middle third of the grain and sell it through winter at 1.4x, a tenth spoiling without a barn.
 *
 * PHASE 4 (quests/pellam_farm_phase4.md, 2026-11-30): livestock. More hens (eggs past the first dozen's worth sell at a glut price), a gaggle of geese (goslings and
 * feathers in autumn), pigs in a sty (weaners bought each spring, slaughtered in Sagittarius), a milk cow (cheese and butter, a calf each autumn), an ox (+5 percent on every
 * harvest), sheep on the common (wool at shearing, lambs in autumn). From Capricorn the stock eats hay, then the grain store, then bought fodder; spring seed also comes out
 * of the store first, so the store is worth keeping. Murrain at Barleycross kills a quarter of the poultry and may take a sheep or a pig; a regional hard winter doubles the feed.
 * Three more work days: lambing (+1 lamb per 3 ewes), haymaking (hay to carry the stock to midwinter), slaughter and salting (+25 percent on the pork).
 *
 * PHASE 5 (quests/pellam_farm_phase5.md, 2026-11-30): labour. Each part of the farm takes a share of the work in "hands"; Merel (with Linnet and the work days)
 * covers 8, past that every yield falls in proportion, and hired hands fill the gap (a farmhand 4 hands at 5c a day, a shepherd boy 2 hands for sheep and geese at 2c),
 * their wages paid weekly before the split. Also: a third field (the fallow strip, owned or leased), the grazing lease (20 sheep, 12 geese; 5 silver a year), a barn
 * (held grain keeps, the reserve rises to 120), an orchard (apples from its second autumn), beehives (honey and wax), a share in the mill (rent, the player's alone), and the
 * land tax: once a year in Scorpio the assessed due comes out of the put-by; a surplus goes back into the split, a shortfall comes out of the player's waiting share for
 * the player's half, then in kind (grain, then the cheapest stock). Land is never taken.
 *
 * API: Holdings.settle(stats, id)   bring the holding up to today; copy the summary into stats. Safe to repeat.
 *      Holdings.markSeen(stats, id) clear the "since your last visit" summary (after Merel's report is printed).
 *      Holdings.collect(stats, id)  return the copper waiting and zero it (the scene pays it through economy currency_add).
 *      Holdings.state(stats, id)    the parsed state, for the panel.
 *      Holdings.setCrop(stats, id, field, crop) / clearField(stats, id, readyDay) / setHold(stats, id, on) / workDay(stats, id, kind)   the farm's decisions (Phase 3);
 *        each is safe to repeat on a refreshed page (it sets a value, never adds to one).
 *      Holdings.setStock(stats, id, kind, count) / takeProduce(stats, id, copper)   Phase 4: stock to an absolute count (the scene charges the price behind its own
 *        coin guard), and produce taken home in kind, paid out of the waiting share.
 *      Holdings.setHands(stats, id, kind, count) / build(stats, id, what) / addField(stats, id, leased)   Phase 5: hire to a count, start a building or a
 *        planting (what: "barn", "orchard", "bees", "mill", "lease"), add the fallow strip. Each sets a value, so a repeat changes nothing.
 *      Holdings.trample(stats, id) / setNeighbourOx(stats, id, on)   Phase 6a: the cow in the young rows this year (-10 percent on the worked field's harvest); the Garrows' ox
 *        lent at ploughing (the same +5 percent as the farm's own ox).
 *      Holdings.payTax(stats, id, discount)   Phase 6a: the land tax paid in person in the assessor's window (year days 215 to 224) at a discount of up to a quarter;
 *        the week holding TAX_DAY skips a year already paid. Publishes pf_tax_open, pf_tax_due(_txt), pf_last_tax_txt, pf_last_tax_kind.
 *      Holdings.winterDeal(stats, id, kind)   Phase 6c, The Hard Winter (quests/pellam_farm_phase6.md §8): what the farm does with its store when the Lane runs short,
 *        once a farm year. kind "dear" or "fair" sells half the grain store (20c or 10c a bushel, the player's half to the waiting share); "lend" gives half the hay
 *        to the Garrows and lends half the grain as seed, a quarter more coming back at the next harvest ("loan_back"); "keep" moves nothing. Every farm's second
 *        winter is a hard one (feed doubled) if no regional hard winter came first. Publishes pf_hw_now, pf_hw_done, pf_hw_spare, pf_hw_hay, pf_hw_dear_txt,
 *        pf_hw_fair_txt, pf_hw_paid_txt.
 *      Holdings.rickFire(stats, id, lost)   Phase 6e, the rick fire (quests/pellam_farm_phase6.md §10): one farm year in four (by the world seed) the hay rick catches
 *        on a day in Virgo (FIRE). A player who wakes at the farm while its week is open meets it: the sleep page calls meetFire (without settling, so a night that
 *        crosses into the next week still finds it) and reads pf_fire_now, and the fire page passes the share of the hay lost to rickFire. A week that closes with the
 *        fire unmet loses FIRE_AWAY of it ("rick_fire" in Merel's report). Once a farm year; a repeat changes nothing.
 *      Holdings.lostEwe(stats, id, kind)   Phase 6e, the lost ewe: one farm year in four (by the world seed) a ewe goes off alone to lamb on a day in the lambing
 *        season (EWE), if the farm keeps sheep. A player at the yard by day in that week meets it (pf_ewe_now, published by settle); the scene passes what came
 *        of it: "both" (nothing lost), "lamb" (a lamb fewer at the autumn sale) or "ewe" (the ewe dead, sheep down one). A week that closes with it unmet loses the
 *        ewe ("ewe_lost" in Merel's report). Once a farm year; a repeat changes nothing.
 *      Holdings.simulate(id, startDay, days, seed, opts)  a fresh holding run forward, for tools/check_holdings.js (opts: crops, cleared, hold, plough, harvest).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.Holdings = factory();
}(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var YEAR = 360, START_YEARDAY = 7 * 30 + 13;   // as world.js: campaign day 1 is the 14th of Scorpio
  var SCORPIO_1 = 7 * 30;                        // year day 210: the first of Scorpio, the grain harvest
  var ROOTS_DAY = 170;                           // late Virgo: the roots come up
  var WINTER = 270;                              // year day 270: the first of Capricorn
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function truthy(v) { return v === true || v === "true"; }
  function yearDay(day) { return (((START_YEARDAY + Math.floor(num(day)) - 1) % YEAR) + YEAR) % YEAR; }
  function yearOf(day) { return Math.floor((START_YEARDAY + Math.floor(num(day)) - 1) / YEAR); }   // a farm year runs Aries to Pisces
  function seasonOf(day) { var yd = yearDay(day); return yd < 90 ? "Spring" : yd < 180 ? "Summer" : yd < 270 ? "Autumn" : "Winter"; }
  function weekHolds(day, yd) { var y0 = yearDay(day); for (var k = 0; k < 7; k++) if ((y0 + k) % YEAR === yd) return true; return false; }
  // The farm year of the day in this week that falls on year day yd (a week that holds 1 Aries can start in the old year's last days).
  function yearAt(day, yd) { var y0 = yearDay(day); for (var k = 0; k < 7; k++) if ((y0 + k) % YEAR === yd) return yearOf(num(day) + k); return yearOf(day); }
  function world() { var g = typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : {}); return g.World || null; }
  function evMult(seed, tile, good, day) { var W = world(); return W && W.eventMult ? num(W.eventMult(seed, tile, good, day, "output")) || 1 : 1; }
  function evNames(seed, tile, day) {
    var W = world(), out = [];
    if (!W || !W.eventsAt) return out;
    (W.eventsAt(seed, day, tile) || []).forEach(function (e) { if (e.phase === "active" && e.tile === tile) out.push(e.kind); });
    return out;
  }

  // The crops (quests/pellam_farm_phase3.md §3): copper worth of a full field at harvest in a fair year, seed in copper, the harvest's year day,
  // how hard a blight hits it (1 = fully, 0.5 = half as hard), whether it can be held over winter, and what it does to the soil.
  var CROPS = {
    barley: { name: "Barley", worth: 1800, seed: 80, at: SCORPIO_1, blight: 1, hold: true },
    oats:   { name: "Oats",   worth: 1600, seed: 60, at: SCORPIO_1, blight: 0.5, hold: true },
    roots:  { name: "Roots",  worth: 1100, seed: 40, at: ROOTS_DAY, blight: 1, hold: false },
    beans:  { name: "Beans",  worth: 900,  seed: 60, at: SCORPIO_1, blight: 1, hold: true, feeds: 1.2 }
  };
  var WORK = { plough: [0, 44], harvest: [196, SCORPIO_1 + 6], lambing: [30, 59], hay: [90, 149], slaughter: [240, 254] };   // the year-day windows of the work days
  // Phase 4 livestock (quests/pellam_farm_phase4.md §3): full price in copper (the player pays half, Merel the other half), the most the farm has room for.
  var STOCK = {
    hens:  { name: "Hens", price: 3, max: 24, min: 12 },
    geese: { name: "Geese", price: 0, max: 6, gaggle: 50 },   // bought as a gaggle of six for 5 silver
    pigs:  { name: "Pigs", price: 10, max: 2, needs: "sty" },
    sty:   { name: "A sty", price: 10, max: 1 },
    cow:   { name: "A milk cow", price: 400, max: 1 },
    ox:    { name: "An ox", price: 500, max: 1 },
    sheep: { name: "Sheep", price: 50, max: 10 }
  };
  var SHEARING = 75, AUTUMN_SALES = 240, GOSLINGS = 225, SLAUGHTER = 255, HAY_CUT = 150;
  var FODDER = 10;   // copper a bushel of bought fodder
  var WINTER_DEAR = 20, WINTER_FAIR = 10, LOAN_BACK = 1.25;   // Phase 6c: copper a bushel sold dear or fair in a hard winter; seed lent comes back a quarter over
  var RESERVE = 40, BARN_RESERVE = 120;   // bushels kept back at harvest: the byre, and the barn (Phase 5)
  // Phase 5 (quests/pellam_farm_phase5.md): the work each part of the farm takes, in hands; what Merel covers; the hired hands; the buildings.
  var MEREL_HANDS = 8;
  var HANDS = { farmhand: { name: "Farmhand", hands: 4, wage: 35 }, shepherd: { name: "Shepherd boy", hands: 2, wage: 14, flock: true } };   // wage: copper a week (5c and 2c a day)
  var BUILD = { barn: { weeks: 3 }, orchard: { weeks: 0 }, bees: { weeks: 0 }, mill: { weeks: 0 }, lease: { weeks: 0 } };
  var APPLES = 195, HONEY = 165, MILL_RENT = 225, TAX_DAY = 224;   // year days: apples in Libra, honey in late Virgo, the mill's rent and the assessor in Scorpio
  var TAX_WINDOW = [215, 224];   // Phase 6a: the assessor is at the farm mid-Scorpio; a player there by day meets him (payTax). The week holding TAX_DAY pays any year not paid in person.
  function labourNeed(st) {
    var K = st.stock || {}, n = 0, flock = 0;
    (st.fields || []).forEach(function (f) { if (f.crop !== "weeds" && !(f.id === "weedy" && !f.cleared)) n += 2; });
    n += (K.cow || 0) * 1 + (K.ox || 0) * 0.5 + ((K.pigs || 0) > 0 ? 0.5 : 0) + (st.hens > 12 ? 0.5 : 0);
    flock = (K.sheep || 0) / 10 + ((K.geese || 0) > 0 ? 0.5 * Math.ceil((K.geese || 0) / 6) : 0);
    n += flock;
    if (st.orchard && st.orchard.planted) n += 1;
    if (st.bees) n += 0.5;
    return { all: n, flock: flock };
  }
  function labourCover(st) {
    var H = st.hands || {}, need = labourNeed(st);
    var fh = (H.farmhand || 0) * HANDS.farmhand.hands, sh = Math.min((H.shepherd || 0) * HANDS.shepherd.hands, need.flock);
    var cover = MEREL_HANDS + fh + sh;
    return { need: need.all, cover: cover, ratio: need.all <= cover ? 1 : cover / need.all, merel: MEREL_HANDS, farmhand: fh, shepherd: sh };
  }
  function taxAssessed(st) {
    // a tenth of the year's expected yield, by what the farm holds
    var K = st.stock || {}, n = 0;
    (st.fields || []).forEach(function (f) { if (f.crop !== "weeds" && !(f.id === "weedy" && !f.cleared)) n += Math.round(150 * f.size); });
    n += (K.cow || 0) * 50 + (K.sheep || 0) * 4 + (K.pigs || 0) * 10 + Math.round((K.geese || 0) * 2.5);
    if (st.orchard && st.orchard.planted) n += 40;
    if (st.bees) n += 20;
    return n;
  }
  // A plain deterministic dice for losses: the same seed, day and animal always give the same answer.
  function chance(seed, day, k) { var x = Math.sin((num(seed) + 1) * 12.9898 + num(day) * 78.233 + k * 37.719) * 43758.5453; return x - Math.floor(x); }
  function regionalHardWinter(seed, day) {
    var W = world(), hit = false;
    if (!W || !W.eventsAt) return false;
    (W.eventsAt(seed, day, "*") || []).forEach(function (e) { if (e.kind === "hard_winter" && e.phase === "active") hit = true; });
    return hit;
  }
  function hardWinterAt(st, seed, day) {
    var y = yearOf(day);
    return regionalHardWinter(seed, day) || (st.firstYear !== undefined && y === st.firstYear + 1 && (st.hardSeen === undefined || st.hardSeen === y));
  }
  // Phase 6e: the rick fire. A farm year has one in four chances of a fire, on a year day in FIRE (late enough that its week never holds HAY_CUT); -1 for none.
  var FIRE = [157, 178], FIRE_CHANCE = 0.25, FIRE_AWAY = 0.75;
  function fireYd(seed, yr) { return chance(seed, 9000 + yr, 1) < FIRE_CHANCE ? FIRE[0] + Math.floor(chance(seed, 9000 + yr, 2) * (FIRE[1] - FIRE[0] + 1)) : -1; }
  // The farm year whose fire falls in the week from `day`, or -1.
  function fireInWeek(seed, day) { for (var k = 0; k < 7; k++) { var y = yearOf(num(day) + k); if (fireYd(seed, y) === yearDay(num(day) + k)) return y; } return -1; }
  // Phase 6e: the lost ewe. One farm year in four, on a year day in EWE (inside the lambing season); -1 for none.
  var EWE = [32, 56], EWE_CHANCE = 0.25;
  function eweYd(seed, yr) { return chance(seed, 9500 + yr, 1) < EWE_CHANCE ? EWE[0] + Math.floor(chance(seed, 9500 + yr, 2) * (EWE[1] - EWE[0] + 1)) : -1; }
  function eweInWeek(seed, day) { for (var k = 0; k < 7; k++) { var y = yearOf(num(day) + k); if (eweYd(seed, y) === yearDay(num(day) + k)) return y; } return -1; }
  function murrainStart(seed, tile, day) {
    var W = world(), start = 0;
    if (!W || !W.eventsAt) return 0;
    (W.eventsAt(seed, day, tile) || []).forEach(function (e) { if (e.kind === "murrain" && e.phase === "active" && e.tile === tile) start = e.start; });
    return start;
  }
  var WEEDY_SIZE = 0.6;

  // ── The table of holdings ──
  var HOLDINGS = {
    merriden_yard: {
      name: "Barolo Freight Yard", tile: "nv", owned: "ba_yo_owned", prefix: "ba_yo",
      open: function (s) {
        return { day: num(s.ba_yo_open_day), reserve: 500, held: 0, total: 0, carry: 0, weeks: [], since: null };
      },
      settle: function (s, st, today) {
        var n = 0;
        while (st.day + 7 <= today) {
          var season = seasonOf(st.day), jars = { Spring: 24, Summer: 26, Autumn: 28, Winter: 18 }[season];
          var first = !st.weeks.length;
          var flour = first && truthy(s.ba_yo_spare) ? 8 : 0;
          var loading = first && !truthy(s.ba_yo_shared) ? 6 : 0;
          var dividers = first && !truthy(s.ba_yo_dividers) ? 8 : 0;
          var sold = 72 + jars * 2 + flour, cost = 80 + loading + dividers, net = sold - cost;
          var tenths = net * 7 + st.carry, share = Math.floor(tenths / 10);
          st.carry = tenths % 10;
          st.held += share;
          st.total += share;
          st.weeks.push({ d: st.day, season: season, casks: 12, jars: jars, outward: 72, returning: jars * 2,
            flour: flour, loading: loading, dividers: dividers, sold: sold, cost: cost, net: net, share: share, margot: net - share });
          if (st.weeks.length > 12) st.weeks.shift();
          var report = st.since || (st.since = { weeks: 0, share: 0, net: 0, cost: 0, sold: 0 });
          report.weeks++;
          report.share += share;
          report.net += net;
          report.cost += cost;
          report.sold += sold;
          st.day += 7;
          n++;
        }
        return n;
      }
    },
    pellam: {
      name: "The Pellam farm", tile: "fv", owned: "pf_owned", prefix: "pf",
      start: function () {
        return { hens: 12, store: { grain: 0 }, holdPot: 0, holdOn: false, work: {}, tried: {}, harvested: {},
          stock: { geese: 0, pigs: 0, sty: 0, cow: 0, ox: 0, sheep: 0 }, hay: 0, pork: 0, pigsYear: -1, murrains: [],
          hands: { farmhand: 0, shepherd: 0 }, lease: false, barn: 0, orchard: { planted: 0 }, bees: 0, mill: false,
          fields: [ { id: "worked", name: "The worked half", crop: "barley", next: "", size: 1, soil: 1 },
                    { id: "weedy", name: "The weedy half", crop: "weeds", next: "", size: WEEDY_SIZE, soil: 1, cleared: false, readyDay: 0 } ] };
      },
      // Fill in what an older state lacks (a Phase 2 farm), so the farm never breaks on a field it has not heard of.
      ensure: function (st) {
        var f = this.start();
        ["holdPot", "holdOn", "work", "tried", "harvested", "fields", "stock", "hay", "pork", "pigsYear", "murrains", "hands", "lease", "barn", "orchard", "bees", "mill"].forEach(function (k) { if (st[k] === undefined) st[k] = f[k]; });
        return st;
      },
      // One week from `day` (the first day of the week).
      week: function (st, day, seed) {
        var self = this, season = seasonOf(day), yd0 = yearDay(day), yr = yearOf(day);
        var perWeek = { Spring: 50, Summer: 50, Autumn: 30, Winter: 10 }[season];
        var em = evMult(seed, this.tile, "farm_eggs", day), K = st.stock || {};
        // Phase 5: a barn being built is finished once its weeks are done
        if (st.barn > 1 && day + 7 > st.barn) st.barn = 1;
        var lab = labourCover(st), short = lab.ratio;   // every yield below falls in proportion when the farm is short of hands
        var eggsMain = Math.round(perWeek * (Math.min(st.hens, 12) / 12) * em), eggsMore = Math.round(perWeek * (Math.max(0, st.hens - 12) / 12) * em);
        var eggs = eggsMain + eggsMore;
        // past the first dozen hens' eggs the Lane is glutted: eight to the copper, not three
        var r = { season: season, eggs: eggs, eggCopper: Math.round((Math.floor(eggsMain / 3) + Math.floor(eggsMore / 8)) * short), field: 0, held: 0, stored: 0, cost: 4, seed: 0, stockIn: 0, feed: 0, wages: 0, mill: 0, notes: [] };
        if (short < 1) r.notes.push("short");

        // A weedy half paid for is cleared once its hands are done (clearField with a ready day).
        st.fields.forEach(function (f) { if (f.id === "weedy" && !f.cleared && f.readyDay && day + 7 > f.readyDay) { f.cleared = true; f.readyDay = 0; } });

        // Sowing: the week that holds the first of Aries. Each worked field takes its planned crop (or Merel's judgement while the player is away); seed comes out of the takings.
        if (weekHolds(day, 0)) {
          st.fields.forEach(function (f) {
            if (f.id === "weedy" && !f.cleared) { f.crop = "weeds"; return; }
            var c;
            if (f.next) {
              c = f.next;
            } else if (f.crop === "weeds") {
              // Newly cleared thin ground: Merel puts it in beans for one season to bring it to full size and feed the soil.
              c = f.size < 1 ? "beans" : "barley";
              if (c === "beans") r.notes.push("broke_beans");
            } else if (f.crop === "beans") {
              // After a soil-feeding bean year, Merel rotates back to barley to reap the +20% rich soil unless told otherwise.
              c = "barley";
              r.notes.push("rotated");
            } else {
              c = f.crop;
            }
            f.crop = c; f.next = "";
            // seed comes out of the store first (10c a bushel); only what the store lacks is bought
            var need = Math.round(CROPS[c].seed * f.size / 10), fromStore = Math.min(need, Math.floor(st.store.grain));
            st.store.grain -= fromStore;
            r.seed += (need - fromStore) * 10;
          });
          // Competent yard-keeping: if murrain or raids thinned the baseline dozen hens, Merel replaces them from a neighbour once sickness has passed (3c each from takings).
          if (st.hens < 12 && !murrainStart(seed, this.tile, day)) {
            var buyHens = 12 - st.hens;
            st.hens = 12;
            r.cost += buyHens * STOCK.hens.price;
            r.notes.push("restocked");
          }
          st.sownYear = yearAt(day, 0);
          if (st.lease) { r.cost += 50; r.notes.push("lease"); }                                    // the grazing lease, 5 silver a year
          st.fields.forEach(function (f) { if (f.leased) r.cost += 100; });                          // the fallow strip, if only leased: 1 gold a year
          r.notes.push("sowing");
        }
        if (st.extraSeed) { r.seed += st.extraSeed; st.extraSeed = 0; }

        // The harvests: roots in late Virgo, the grain in the week of 1 Scorpio. A field's size follows the growing season's events (mean multiplier over 26 weeks).
        st.fields.forEach(function (f) {
          var C = CROPS[f.crop];
          if (!C || !weekHolds(day, C.at)) return;
          var m = 0, k;
          for (k = 1; k <= 26; k++) m += evMult(seed, self.tile, "grain", day - 7 * k);
          m /= 26;
          m = 1 - (1 - m) * C.blight;                                           // oats take a blight half as hard (a bumper year lifts them less too)
          var bonus = (st.work.plough === yr ? 1.1 : 1) * ((K.ox > 0 || st.neighbourOx) ? 1.05 : 1);  // the ploughing work day; the farm's own ox, or the Garrows' lent at ploughing (Phase 6a)
          if (st.trampled === yr && f.id === "worked") bonus *= 0.9;               // The Hedge and the Byre (Phase 6a): the Garrows' cow ran through the young rows this year
          var worth = Math.round(C.worth * f.size * f.soil * m * bonus * short);
          var sellMult = (st.work.harvest === yr && C.at === SCORPIO_1 ? 1.1 : 1);   // the harvest work day: a cleaner cut sells better
          var seedThird = Math.round(worth / 3), rest = worth - seedThird;
          if (st.holdOn && C.hold) {
            var now = Math.round(rest / 2);
            r.field += Math.round(now * sellMult);
            st.holdPot += Math.round((rest - now) * sellMult * 1.4 * (st.barn === 1 ? 1 : 0.9));   // held into winter at 1.4x (grain is dear in the lean months); a tenth spoils without a barn
            r.notes.push("held");
          } else {
            r.field += Math.round(rest * sellMult);
          }
          r.stored += Math.round(seedThird / 10);                               // bushels at about 10c (the house eats what the byre's reserve cannot hold: see below)
          if (C.at === SCORPIO_1) st.harvested[yr] = true;
          // beans feed the soil for next year, and bring the weedy half to full size for good; any other crop uses the feeding up
          if (C.feeds) { f.soil = C.feeds; if (f.id === "weedy") f.size = 1; } else f.soil = 1;
          r.notes.push(m < 0.85 ? "poor_harvest" : m > 1.15 ? "good_harvest" : "harvest");
        });

        // Held grain sells off evenly through winter.
        if (st.holdPot > 0 && yd0 >= WINTER) {
          var weeksLeft = Math.max(1, Math.ceil((YEAR - yd0) / 7));
          var sale = Math.round(st.holdPot / weeksLeft);
          st.holdPot -= sale; r.held = sale; r.field += sale;
        }
        // ── LIVESTOCK (Phase 4) ──
        var dairy = evMult(seed, this.tile, "cheese", day);
        if (K.cow > 0) {
          r.stockIn += Math.round(({ Spring: 9, Summer: 9, Autumn: 6, Winter: 2 }[season]) * K.cow * dairy);   // milk, made into cheese and butter
          if (weekHolds(day, AUTUMN_SALES)) { r.stockIn += 100 * K.cow; r.notes.push("calf"); }         // the calf, sold
        }
        if (K.sheep > 0) {
          if (weekHolds(day, SHEARING)) { r.stockIn += Math.round(10 * K.sheep * evMult(seed, this.tile, "wool", day)); r.notes.push("shearing"); }
          if (weekHolds(day, AUTUMN_SALES)) {
            var lambs = K.sheep + (st.work.lambing === yr ? Math.floor(K.sheep / 3) : 0) - (st.lambLost === yr ? 1 : 0);   // Phase 6e: a lamb lost with the lost ewe
            r.stockIn += 21 * lambs; r.notes.push("lambs");
          }
        }
        if (K.geese > 0 && weekHolds(day, GOSLINGS)) { r.stockIn += Math.round(120 * K.geese / 6); r.notes.push("goslings"); }
        if (K.pigs > 0 && K.sty > 0) {
          if (weekHolds(day, 0) && st.pigsYear !== yearAt(day, 0)) { r.stockIn -= 10 * K.pigs; st.pigsYear = yearAt(day, 0); }   // this spring's weaners (the first year's came with the purchase)
          if (weekHolds(day, SLAUGHTER) && st.pigsYear === yr) {
            var salted = st.work.slaughter === yr ? 1.25 : 1;
            r.stockIn += Math.round(80 * K.pigs * salted); st.pork = 6 * K.pigs; r.notes.push("slaughter");
          }
        }
        if (st.pork > 0 && yd0 >= WINTER) st.pork = Math.max(0, st.pork - 1);   // the salted side goes into the house's own pot over winter
        // Merel cuts a little hay herself in high summer; the haymaking work day (workDay "hay") cuts enough to carry the stock to midwinter.
        var grazers = (K.cow || 0) + (K.ox || 0);
        if (weekHolds(day, HAY_CUT) && (grazers > 0 || K.sheep > 0) && st.work.hay !== yr) st.hay += grazers * 2 * 4;
        // Winter feed: hay, then the grain store, then bought fodder. A regional hard winter doubles it.
        if (yd0 >= WINTER) {
          var need = grazers * 2 + (K.geese || 0) * 0.03 + Math.max(0, st.hens - 12) * 0.05;
          // Phase 6c: the farm's second winter is a hard one if no regional hard winter has come yet (every player meets one); the first hard winter is remembered.
          var hard = hardWinterAt(st, seed, day);
          if (hard && st.hardSeen === undefined) st.hardSeen = yearOf(day);
          if (hard) { need = need * 2 + (K.sheep || 0) * 0.1; r.notes.push("hard_winter"); }
          var fromHay = Math.min(need, st.hay); st.hay -= fromHay; need -= fromHay;
          var fromGrain = Math.min(need, st.store.grain); st.store.grain -= fromGrain; need -= fromGrain;
          if (need > 0) { r.feed = Math.round(need * FODDER); r.notes.push("fodder"); }
          st.store.grain = Math.round(st.store.grain * 10) / 10; st.hay = Math.round(st.hay * 10) / 10;
        }
        // Phase 6e: the rick fire, unmet (no one from the farm's owners there to fight it): Merel and Linnet save the byre and lose most of the hay.
        var fyr = fireInWeek(seed, day);
        if (fyr >= 0 && st.fire !== fyr && st.fireMet !== fyr && st.hay > 0) { st.hay = Math.round(st.hay * (1 - FIRE_AWAY) * 10) / 10; st.fire = fyr; r.notes.push("rick_fire"); }
        // Phase 6e: the lost ewe, unmet: no one finds her in time, and the ewe and her lambs die.
        var eyr = eweInWeek(seed, day);
        if (eyr >= 0 && st.ewe !== eyr && (K.sheep || 0) > 0) { K.sheep -= 1; st.ewe = eyr; r.notes.push("ewe_lost"); }
        // Murrain: the first week of an outbreak at Barleycross kills a quarter of the poultry and may take a sheep or a pig (one roll each).
        var ms = murrainStart(seed, this.tile, day);
        if (ms && st.murrains.indexOf(ms) < 0) {
          st.murrains.push(ms); if (st.murrains.length > 8) st.murrains.shift();
          var lostHens = Math.floor(st.hens / 4), lostGeese = Math.floor((K.geese || 0) / 4);
          if (lostHens || lostGeese) { st.hens -= lostHens; K.geese -= lostGeese; r.notes.push("lost_poultry"); }
          var deadSheep = 0, deadPigs = 0, k2;
          for (k2 = 0; k2 < (K.sheep || 0); k2++) if (chance(seed, ms, k2) < 0.1) deadSheep++;
          for (k2 = 0; k2 < (K.pigs || 0); k2++) if (chance(seed, ms, 100 + k2) < 0.1) deadPigs++;
          if (deadSheep) { K.sheep -= deadSheep; r.notes.push("lost_sheep"); }
          if (deadPigs) { K.pigs -= deadPigs; r.notes.push("lost_pig"); }
        }
        if (r.stockIn > 0) r.stockIn = Math.round(r.stockIn * short);
        // ── PHASE 5 ──
        if (st.orchard && st.orchard.planted && weekHolds(day, APPLES) && day - st.orchard.planted >= 300) { r.stockIn += Math.round(400 * short); r.notes.push("apples"); }
        if (st.bees && weekHolds(day, HONEY)) { r.stockIn += Math.round(200 * short); r.notes.push("honey"); }
        var Hh = st.hands || {};
        r.wages = (Hh.farmhand || 0) * HANDS.farmhand.wage + (Hh.shepherd || 0) * HANDS.shepherd.wage;
        r.cost += r.wages;
        if (st.mill && weekHolds(day, MILL_RENT)) { r.mill = 150; r.notes.push("mill"); }       // the mill's rent: the player's alone (paid out in runWeeks, outside the split)
        if (weekHolds(day, TAX_DAY)) { r.tax = taxAssessed(st); r.taxYear = yearAt(day, TAX_DAY); }
        r.field += Math.max(0, r.stockIn);
        if (r.stockIn < 0) r.cost += -r.stockIn;
        r.cost += r.feed;
        r.cost += r.seed;
        evNames(seed, this.tile, day).forEach(function (n) { if (n === "blight" || n === "murrain" || n === "bumper_harvest") r.notes.push(n); });
        return r;
      }
    }
  };

  function parse(stats, id) {
    var raw = stats["hold_" + id], st = null;
    if (raw) { try { st = JSON.parse(raw); } catch (e) { st = null; } }
    if (st && HOLDINGS[id] && HOLDINGS[id].ensure) HOLDINGS[id].ensure(st);
    return st;
  }
  function save(stats, id, st) { stats["hold_" + id] = JSON.stringify(st); }
  function fresh(def, day) {
    var st = def.start();
    st.day = num(day); st.held = 0; st.taxPut = 0; st.total = 0; st.weeks = []; st.since = null; st.firstYear = yearOf(day);
    return st;
  }

  // Pay a land-tax bill: the put-by first (a surplus goes back into the split, half to the player's waiting share); a shortfall is the player's half, from the
  // waiting share, then in kind (grain, then hens past the first dozen, a goose, sheep). Land is never taken. Returns what moved, for the weekly report.
  function payDue(st, due) {
    var paid = Math.min(due, st.taxPut), over = st.taxPut - paid, owe = Math.ceil((due - paid) / 2), out = { back: 0, fromHeld: 0, kind: false };
    st.taxPut = 0;
    if (over > 0) { var back = Math.floor(over / 2); st.held += back; st.total += back; out.back = back; }
    if (owe > 0) {
      var fromHeld = Math.min(owe, st.held); st.held -= fromHeld; st.total -= fromHeld; out.fromHeld = fromHeld; owe -= fromHeld;
      if (owe > 0) {
        var bushels = Math.min(Math.ceil(owe / 10), Math.floor(st.store.grain)); st.store.grain -= bushels; owe -= bushels * 10;
        var K2 = st.stock || {};
        if (owe > 0 && st.hens > 12) { var h = Math.min(st.hens - 12, Math.ceil(owe / 3)); st.hens -= h; owe -= h * 3; }
        if (owe > 0 && (K2.geese || 0) > 0) { K2.geese -= 1; owe -= 8; }
        if (owe > 0 && (K2.sheep || 0) > 0) { var sh = Math.min(K2.sheep, Math.ceil(owe / 50)); K2.sheep -= sh; owe -= sh * 50; }
        out.kind = true;
      }
    }
    return out;
  }

  // Work out every whole week from st.day up to `today`. Mutates st; returns the number of weeks settled.
  function runWeeks(def, st, today, seed) {
    var n = 0;
    while (st.day + 7 <= today) {
      var w = def.week(st, st.day, seed);
      // A week that costs more than it takes in (seed at sowing, a lean winter) leaves a shortfall that the next good weeks pay off before anything is split.
      var gross = w.eggCopper + w.field, net = gross - w.cost - (st.owed || 0), tax = 0, share = 0;
      if (net > 0) { st.owed = 0; tax = Math.floor(net / 10); share = Math.floor((net - tax) / 2); } else st.owed = -net;
      st.held += share; st.taxPut += tax; st.total += share;
      // Phase 5: the mill's rent is the player's alone
      if (w.mill) { st.held += w.mill; st.total += w.mill; share += w.mill; }
      // Phase 5: the land tax, once a year. The put-by pays it; a surplus goes back into the split, a shortfall is the player's half from the waiting share, then in kind.
      // A year the player paid in person (payTax, Phase 6a) is skipped.
      if (w.tax && st.taxPaid !== w.taxYear) {
        var out = payDue(st, w.tax);
        share += out.back - out.fromHeld;
        if (out.kind) w.notes.push("tax_kind");
        w.notes.push("tax"); st.lastTax = w.tax; st.lastTaxKind = out.kind; st.taxPaid = w.taxYear;
      }
      // the byre keeps a reserve of 40 bushels (seed and winter feed); the rest of the kept third feeds Merel's house
      if (w.stored) st.store.grain = Math.min(st.barn === 1 ? BARN_RESERVE : RESERVE, st.store.grain + w.stored);
      // Phase 6c: seed grain lent to the Garrows in a hard winter comes back at the next harvest, a quarter over
      if (st.seedLoan && weekHolds(st.day, SCORPIO_1) && yearAt(st.day, SCORPIO_1) >= st.seedLoan.due) { st.store.grain += st.seedLoan.back; st.seedLoan = null; w.notes.push("loan_back"); }
      st.weeks.push({ d: st.day, season: w.season, eggs: w.eggs, sold: gross + (w.mill || 0), cost: w.cost, seed: w.seed || 0, held: w.held || 0, wages: w.wages || 0, share: share, tax: tax, notes: w.notes });
      if (st.weeks.length > 12) st.weeks.shift();
      var s = st.since || (st.since = { weeks: 0, share: 0, eggs: 0, harvest: 0, notes: [] });
      s.weeks++; s.share += share; s.eggs += w.eggs; s.harvest += w.field;
      w.notes.forEach(function (x) { if (s.notes.indexOf(x) < 0) s.notes.push(x); });
      s.season = w.season;
      st.day += 7; n++;
    }
    return n;
  }

  function coinText(c) {
    c = Math.max(0, Math.floor(num(c)));
    var g = Math.floor(c / 100), sv = Math.floor((c % 100) / 10), cp = c % 10, parts = [];
    if (g) parts.push(g + (g === 1 ? " Gold Crown" : " Gold Crowns"));
    if (sv) parts.push(sv + (sv === 1 ? " Silver Mark" : " Silver Marks"));
    if (cp || !parts.length) parts.push(cp + (cp === 1 ? " Copper Bit" : " Copper Bits"));
    return parts.join(", ");
  }

  // Copy the plain summary the scene reads. Every holding uses its own prefix (pf_ for the Pellam farm).
  function publish(stats, def, st) {
    if (def === HOLDINGS.merriden_yard) {
      var last = st.weeks[st.weeks.length - 1], report = st.since;
      stats.ba_yo_held = st.held;
      stats.ba_yo_held_txt = coinText(st.held);
      stats.ba_yo_next = st.day + 7;
      stats.ba_yo_rep_weeks = report ? report.weeks : 0;
      stats.ba_yo_rep_share = report ? report.share : 0;
      stats.ba_yo_last = last ? last.casks + " casks to Hartwell, " + last.jars + " jars back. Fees " + last.sold +
        " copper, costs " + last.cost + ". Profit " + last.net + " copper. Margot's share " + last.margot + ", yours " + last.share + "." : "";
      return;
    }
    var p = def.prefix, s = st.since || { weeks: 0, share: 0, eggs: 0, harvest: 0, notes: [], season: "" };
    stats[p + "_held"] = st.held;
    stats[p + "_held_txt"] = coinText(st.held);
    stats[p + "_rep_weeks"] = s.weeks;
    stats[p + "_rep_share"] = s.share;
    stats[p + "_rep_share_txt"] = coinText(s.share);
    stats[p + "_rep_season"] = s.season || "";
    stats[p + "_rep_harvest"] = s.notes.indexOf("harvest") >= 0 || s.notes.indexOf("good_harvest") >= 0 || s.notes.indexOf("poor_harvest") >= 0;
    stats[p + "_rep_harvest_kind"] = s.notes.indexOf("poor_harvest") >= 0 ? "poor" : s.notes.indexOf("good_harvest") >= 0 ? "good" : "fair";
    stats[p + "_rep_blight"] = s.notes.indexOf("blight") >= 0;
    stats[p + "_rep_murrain"] = s.notes.indexOf("murrain") >= 0;
    stats[p + "_rep_bumper"] = s.notes.indexOf("bumper_harvest") >= 0;
    stats[p + "_rep_held"] = s.notes.indexOf("held") >= 0;
    ["calf", "shearing", "lambs", "goslings", "slaughter", "fodder", "hard_winter", "lost_poultry", "lost_sheep", "lost_pig", "short", "apples", "honey", "mill", "tax", "tax_kind", "loan_back", "rick_fire", "ewe_lost", "rotated", "broke_beans", "restocked"].forEach(function (n) { stats[p + "_rep_" + n] = s.notes.indexOf(n) >= 0; });
    if (st.fields) {
      var today = num(stats.campaign_day), yd = yearDay(today), yr = yearOf(today);
      st.fields.forEach(function (f, i) {
        stats[p + "_f" + (i + 1) + "_crop"] = f.crop;
        stats[p + "_f" + (i + 1) + "_next"] = f.next || "";
      });
      var weedy = st.fields[1];
      stats[p + "_f2_state"] = weedy.cleared ? "cleared" : (weedy.readyDay ? "clearing" : "weeds");
      stats[p + "_hold"] = !!st.holdOn;
      stats[p + "_harvest_in"] = Object.keys(st.harvested || {}).length > 0;                    // a grain harvest has come in at least once (The Boundary Stone's hook)
      stats[p + "_sow_open"] = yd < 90;                                                       // the crops for this year can still be set (they take next Aries otherwise)
      stats[p + "_plough_open"] = yd >= WORK.plough[0] && yd <= WORK.plough[1] && st.tried.plough !== yr;
      stats[p + "_harvest_open"] = yd >= WORK.harvest[0] && yd <= WORK.harvest[1] && st.tried.harvest !== yr && !st.harvested[yr];
      var K = st.stock || {};
      ["geese", "pigs", "sty", "cow", "ox", "sheep"].forEach(function (k) { stats[p + "_" + k] = K[k] || 0; });
      stats[p + "_hens"] = st.hens;
      stats[p + "_grain"] = Math.floor(st.store.grain);
      stats[p + "_hay"] = Math.floor(st.hay);
      stats[p + "_pork"] = st.pork || 0;
      stats[p + "_lambing_open"] = (K.sheep || 0) > 0 && yd >= WORK.lambing[0] && yd <= WORK.lambing[1] && st.tried.lambing !== yr;
      stats[p + "_hay_open"] = ((K.cow || 0) + (K.ox || 0) + (K.sheep || 0)) > 0 && yd >= WORK.hay[0] && yd <= WORK.hay[1] && st.tried.hay !== yr;
      var L = labourCover(st), Hh = st.hands || {};
      stats[p + "_hands_need"] = Math.round(L.need * 10) / 10;
      stats[p + "_hands_cover"] = Math.round(L.cover * 10) / 10;
      stats[p + "_short"] = L.ratio < 1;
      stats[p + "_farmhand"] = Hh.farmhand || 0;
      stats[p + "_shepherd"] = Hh.shepherd || 0;
      stats[p + "_lease"] = !!st.lease;
      stats[p + "_barn"] = st.barn || 0;
      stats[p + "_orchard"] = st.orchard && st.orchard.planted ? (today - st.orchard.planted >= 300 ? 2 : 1) : 0;
      stats[p + "_bees"] = st.bees || 0;
      stats[p + "_mill"] = !!st.mill;
      stats[p + "_fields"] = st.fields.length;
      stats[p + "_last_tax_txt"] = coinText(st.lastTax || 0);
      stats[p + "_last_tax_kind"] = !!st.lastTaxKind;
      // Phase 6a: the assessor's window (by year day), this year's bill as he would count it, and whether it is still to pay
      var due = taxAssessed(st);
      stats[p + "_tax_due"] = due;
      stats[p + "_tax_due_txt"] = coinText(due);
      stats[p + "_tax_open"] = due > 0 && yd >= TAX_WINDOW[0] && yd <= TAX_WINDOW[1] && st.taxPaid !== yr;
      // Phase 6c: a hard winter on now (regional, or the farm's guaranteed second), what half the store would fetch, and whether this year's choice is made
      var spare = Math.floor(st.store.grain / 2);
      stats[p + "_hw_now"] = seasonOf(today) === "Winter" && hardWinterAt(st, num(stats.world_seed), today);
      stats[p + "_hw_done"] = st.winterDeal === yr;
      stats[p + "_hw_spare"] = spare;
      stats[p + "_hw_hay"] = Math.floor(st.hay / 2);
      stats[p + "_hw_dear_txt"] = coinText(Math.floor(spare * WINTER_DEAR / 2));
      stats[p + "_hw_fair_txt"] = coinText(Math.floor(spare * WINTER_FAIR / 2));
      stats[p + "_hw_paid_txt"] = coinText(st.winterPaid || 0);
      // Phase 6e: this year's lost ewe has gone off and her week is not yet settled, so a player at the yard meets it
      var eyd = eweYd(num(stats.world_seed), yr);
      stats[p + "_ewe_now"] = eyd >= 0 && yd >= eyd && today - yd + eyd >= st.day && st.ewe !== yr && (K.sheep || 0) > 0;
      // Phase 6e: this year's rick fire, met (meetFire) and not yet fought
      stats[p + "_fire_now"] = st.fireMet === yr && st.fire !== yr;
      stats[p + "_slaughter_open"] = (K.pigs || 0) > 0 && (K.sty || 0) > 0 && st.pigsYear === yr && yd >= WORK.slaughter[0] && yd <= WORK.slaughter[1] && st.tried.slaughter !== yr;
    }
  }

  function settle(stats, id) {
    var def = HOLDINGS[id];
    if (!def || !truthy(stats[def.owned])) return 0;
    var today = num(stats.campaign_day), st = parse(stats, id);
    if (!st) st = def.open ? def.open(stats) : fresh(def, today);
    var n = def.settle ? def.settle(stats, st, today) : runWeeks(def, st, today, num(stats.world_seed));
    save(stats, id, st);
    publish(stats, def, st);
    return n;
  }
  function markSeen(stats, id) {
    var def = HOLDINGS[id], st = parse(stats, id);
    if (!def || !st) return;
    st.since = null; save(stats, id, st); publish(stats, def, st);
  }
  function collect(stats, id) {
    if (id === "merriden_yard") {
      if (!truthy(stats.ba_yo_owned)) return 0;
      settle(stats, id);
    }
    var def = HOLDINGS[id], st = parse(stats, id);
    if (!def || !st) return 0;
    var c = st.held; st.held = 0; save(stats, id, st); publish(stats, def, st);
    return c;
  }
  function state(stats, id) { return parse(stats, id); }

  // The farm's decisions (Phase 3). Each SETS a value, so a refreshed page that repeats the call changes nothing.
  function withState(stats, id, fn) {
    var def = HOLDINGS[id], st = parse(stats, id);
    if (!def || !st || !st.fields) return false;
    var ok = fn(st, def);
    save(stats, id, st); publish(stats, def, st);
    return ok !== false;
  }
  // field: 1 or 2; crop: a CROPS key. Before Aries is out it is sown this year (taken at the next sowing week, or now if that week has passed); later, next Aries.
  function setCrop(stats, id, field, crop) {
    return withState(stats, id, function (st) {
      var f = st.fields[num(field) - 1];
      if (!f || !CROPS[crop] || (f.id === "weedy" && !f.cleared)) return false;
      var today = num(stats.campaign_day), yd = yearDay(today), yr = yearOf(today);
      if (yd < 90 && st.sownYear === yr) {
        // this spring's sowing is already in: Merel turns the field over and sows the new crop now; the seed is charged to the next week's costs
        if (f.crop !== crop) { f.crop = crop; st.extraSeed = (st.extraSeed || 0) + Math.round(CROPS[crop].seed * f.size); }
        f.next = "";
        return true;
      }
      f.next = crop;
      return true;
    });
  }
  // Clear the weedy half: readyDay 0 clears it at once (a work day done), a day number clears it once the hands are done (paid for).
  function clearField(stats, id, readyDay) {
    return withState(stats, id, function (st) {
      var f = st.fields[1];
      if (!f || f.cleared) return false;
      if (num(readyDay) > 0) f.readyDay = num(readyDay); else { f.cleared = true; f.readyDay = 0; }
    });
  }
  // kind: a STOCK key; count: the new number (absolute, so a refreshed page that repeats it changes nothing). Room limits are enforced here; the price is the scene's.
  function setStock(stats, id, kind, count) {
    return withState(stats, id, function (st) {
      var S = STOCK[kind], n = Math.max(0, Math.floor(num(count)));
      if (!S) return false;
      var max = S.max;
      if (st.lease && kind === "sheep") max = 20;
      if (st.lease && kind === "geese") max = 12;
      if (max !== undefined) n = Math.min(n, max);
      if (kind === "hens") { st.hens = Math.max(S.min || 0, n); return; }
      if (S.needs && !(st.stock[S.needs] > 0) && n > 0) return false;
      if (kind === "pigs" && n > (st.stock.pigs || 0)) st.pigsYear = yearOf(num(stats.campaign_day));   // weaners bought now are this year's
      st.stock[kind] = n;
    });
  }
  // Phase 5: hired hands to a count; buildings and plantings started; the fallow strip added.
  function setHands(stats, id, kind, count) {
    return withState(stats, id, function (st) {
      if (!HANDS[kind]) return false;
      st.hands[kind] = Math.max(0, Math.min(2, Math.floor(num(count))));
    });
  }
  function build(stats, id, what) {
    return withState(stats, id, function (st) {
      var today = num(stats.campaign_day);
      if (what === "barn") { if (!st.barn) st.barn = today + 7 * BUILD.barn.weeks; return; }
      if (what === "orchard") { if (!st.orchard.planted) st.orchard.planted = today; return; }
      if (what === "bees") { st.bees = 3; return; }
      if (what === "mill") { st.mill = true; return; }
      if (what === "lease") { st.lease = true; return; }
      return false;
    });
  }
  function addField(stats, id, leased) {
    return withState(stats, id, function (st) {
      if (st.fields.some(function (f) { return f.id === "fallow"; })) { st.fields.forEach(function (f) { if (f.id === "fallow") f.leased = !!leased; }); return; }
      st.fields.push({ id: "fallow", name: "Ruddock's strip", crop: "barley", next: "", size: 1, soil: 1, leased: !!leased });
    });
  }
  // Produce taken home in kind: paid out of the player's waiting share (the scene puts the items in the pack). Returns false if the share does not cover it.
  function takeProduce(stats, id, copper) {
    return withState(stats, id, function (st) {
      var c = Math.max(0, Math.floor(num(copper)));
      if (c > st.held) return false;
      st.held -= c;
    });
  }
  // Phase 6a (quests/pellam_farm_phase6.md §4): the Garrows' cow trampled the worked field this year (a tenth off its harvest); the Garrows lend their ox at ploughing.
  // Each sets a value, so a refreshed page that repeats it changes nothing.
  function trample(stats, id) { return withState(stats, id, function (st) { st.trampled = yearOf(num(stats.campaign_day)); }); }
  function setNeighbourOx(stats, id, on) { return withState(stats, id, function (st) { st.neighbourOx = !!on; }); }
  // Phase 6a, The Taxman: the player is at the farm when the assessor comes, and the bill is paid now at a discount (0 to 0.25: his measure caught, the count argued,
  // a coin in his hand). The weekly tick then skips this year. Safe to repeat: a year already paid changes nothing.
  function payTax(stats, id, discount) {
    return withState(stats, id, function (st) {
      var yr = yearOf(num(stats.campaign_day));
      if (st.taxPaid === yr) return true;
      var d = Math.max(0, Math.min(0.25, num(discount))), due = Math.round(taxAssessed(st) * (1 - d));
      var out = payDue(st, due);
      st.lastTax = due; st.lastTaxKind = out.kind; st.taxPaid = yr;
    });
  }
  // Phase 6c, The Hard Winter: kind "dear", "fair", "lend" or "keep". Once a farm year; a refreshed page that repeats it changes nothing.
  function winterDeal(stats, id, kind) {
    return withState(stats, id, function (st) {
      var yr = yearOf(num(stats.campaign_day));
      if (st.winterDeal === yr) return true;
      var spare = Math.floor(st.store.grain / 2), half = 0;
      if (kind === "dear" || kind === "fair") {
        half = Math.floor(spare * (kind === "dear" ? WINTER_DEAR : WINTER_FAIR) / 2);
        st.store.grain -= spare; st.held += half; st.total += half;
      } else if (kind === "lend") {
        st.store.grain -= spare; st.hay -= Math.floor(st.hay / 2);
        if (spare > 0) st.seedLoan = { back: Math.round(spare * LOAN_BACK), due: yr + 1 };
      }
      st.winterDeal = yr; st.winterKind = kind; st.winterPaid = half;
    });
  }
  // Phase 6e: the rick fire met in person. lost: the share of the hay that burned (0 to 1). Once a farm year, so a refreshed page changes nothing.
  function rickFire(stats, id, lost) {
    return withState(stats, id, function (st) {
      var yr = yearOf(num(stats.campaign_day));
      if (st.fire === yr) return true;
      st.hay = Math.round(st.hay * (1 - Math.min(1, Math.max(0, num(lost)))) * 10) / 10; st.fire = yr;
    });
  }
  // Phase 6e: a player waking at the farm meets this year's fire if it has come, its week is still open and the rick holds hay. Call it before settle on the
  // sleep page (the night may have crossed into the next week). Sets st.fireMet, so the weekly tick leaves the fire to the scene; a repeat changes nothing.
  function meetFire(stats, id) {
    return withState(stats, id, function (st) {
      var today = num(stats.campaign_day), yd = yearDay(today), yr = yearOf(today), fyd = fireYd(num(stats.world_seed), yr);
      if (fyd >= 0 && yd >= fyd && today - yd + fyd >= st.day && st.fire !== yr && st.hay > 0) st.fireMet = yr;
    });
  }
  // Phase 6e: what came of the lost ewe, met in person. kind "both" (nothing lost), "lamb" (a lamb fewer at the autumn sale) or "ewe" (the ewe dead). Once a farm year.
  function lostEwe(stats, id, kind) {
    return withState(stats, id, function (st) {
      var yr = yearOf(num(stats.campaign_day)), K = st.stock || {};
      if (st.ewe === yr) return true;
      if (kind === "lamb") st.lambLost = yr;
      if (kind === "ewe" && (K.sheep || 0) > 0) K.sheep -= 1;
      st.ewe = yr;
    });
  }
  function setHold(stats, id, on) { return withState(stats, id, function (st) { st.holdOn = !!on; }); }
  // kind: "plough" or "harvest"; success: the check passed (default true). Either way the year's chance is used (tried); only a success earns the bonus (work).
  // The scene does the day, the check and the trust.
  function workDay(stats, id, kind, success) {
    return withState(stats, id, function (st) {
      if (!WORK[kind]) return false;
      var yr = yearOf(num(stats.campaign_day));
      if (st.tried[kind] === yr) return true;   // a refreshed page: already done this year
      st.tried[kind] = yr;
      if (success !== false) {
        st.work[kind] = yr;
        // haymaking: enough hay to carry the cattle to midwinter (seven weeks at two bushels a head) and the sheep through a hard spell
        if (kind === "hay") { var K = st.stock || {}; st.hay += ((K.cow || 0) + (K.ox || 0)) * 2 * 7 + (K.sheep || 0) * 0.7; }
      }
    });
  }
  function simulate(id, startDay, days, seed, opts) {
    var def = HOLDINGS[id], end = startDay + days;
    opts = opts || {};
    if (def.open) {
      var initial = def.open({ ba_yo_open_day: startDay });
      def.settle(opts, initial, end);
      return initial;
    }
    var st = fresh(def, startDay);
    if (opts.cleared) st.fields[1].cleared = true;
    if (opts.hold) st.holdOn = true;
    if (opts.hands) Object.keys(opts.hands).forEach(function (k) { st.hands[k] = opts.hands[k]; });
    if (opts.lease) st.lease = true;
    if (opts.barn) st.barn = 1;
    if (opts.orchard) st.orchard.planted = startDay - 400;   // already bearing
    if (opts.orchardNew) st.orchard.planted = startDay;     // planted on the first day
    if (opts.bees) st.bees = 3;
    if (opts.mill) st.mill = true;
    if (opts.field3) st.fields.push({ id: "fallow", name: "Ruddock's strip", crop: "barley", next: "", size: 1, soil: 1, leased: opts.field3 === "leased" });
    if (opts.stock) Object.keys(opts.stock).forEach(function (k) { if (k === "hens") st.hens = opts.stock[k]; else st.stock[k] = opts.stock[k]; });
    while (st.day + 7 <= end) {
      var yd = yearDay(st.day), yr = yearOf(st.day);
      if (opts.crops) { st.fields[0].next = opts.crops[0] || ""; if (st.fields[1].cleared) st.fields[1].next = opts.crops[1] || ""; if (st.fields[2]) st.fields[2].next = opts.crops[2] || opts.crops[0] || ""; }
      if (opts.plough && yd >= WORK.plough[0] && yd <= WORK.plough[1]) st.work.plough = yr;
      if (opts.harvest && yd >= WORK.harvest[0] && yd <= WORK.harvest[1] && !st.harvested[yr]) st.work.harvest = yr;
      ["lambing", "hay", "slaughter"].forEach(function (k) {
        if (opts[k] && yd >= WORK[k][0] && yd <= WORK[k][1] && st.tried[k] !== yr) {
          st.tried[k] = yr; st.work[k] = yr;
          if (k === "hay") st.hay += ((st.stock.cow || 0) + (st.stock.ox || 0)) * 2 * 7 + (st.stock.sheep || 0) * 0.7;
        }
      });
      runWeeks(def, st, st.day + 7, num(seed));
    }
    return st;
  }

  // Produce taken home in kind (pellam_farm.txt pf_produce): deducted from st.held, granted to the player's pack by ChoiceScript.
  var PRODUCE = {
    farm_eggs:       { name: "Eggs",         price: 2, stat: "pf_desk_p_eggs",    req: function (st) { return (st.hens || 0) > 0; } },
    dressed_chicken: { name: "Chicken meat", price: 4, stat: "pf_desk_p_chicken", req: function (st) { return (st.hens || 0) > 12; } },
    cheese:          { name: "Cheese",       price: 2, stat: "pf_desk_p_cheese",  req: function (st) { return (st.stock && st.stock.cow || 0) > 0; } },
    butter:          { name: "Butter",       price: 3, stat: "pf_desk_p_butter",  req: function (st) { return (st.stock && st.stock.cow || 0) > 0; } },
    boar_meat:       { name: "Salt pork",    price: 4, stat: "pf_desk_p_pork",    req: function (st) { return (st.pork || 0) > 0; } }
  };
  var BUILD_META = {
    barn:    { name: "Barn",           cost: 300,  weeks: 3, split: true,  hands: 0,   note: "Stops 10% winter spoilage · Grain cap 40 → 120 bu" },
    orchard: { name: "Apple orchard",  cost: 150,  weeks: 0, split: true,  hands: 1,   note: "Apples from 2nd autumn (~4g/yr) · +1 hand" },
    bees:    { name: "Three beehives", cost: 50,   weeks: 0, split: true,  hands: 0.5, note: "Honey & wax in late Virgo (~2g/yr) · +0.5 hands" },
    mill:    { name: "Mill share",     cost: 1500, weeks: 0, split: false, hands: 0,   note: "1g 5s rent every Scorpio (yours alone)" },
    loft:    { name: "Fitted loft",    cost: 150,  days: 3,  split: false, hands: 0,   note: "Bed frame, chest & shutter · Private-room sleep" },
    cottage: { name: "Your cottage",   cost: 800,  weeks: 3, split: false, hands: 0,   note: "Private home, hearth & oven, wash tub" }
  };
  function winterNeed(st) {
    var K = (st && st.stock) || {}, grazers = (K.cow || 0) + (K.ox || 0);
    var wkNormal = grazers * 2 + (K.geese || 0) * 0.03 + Math.max(0, (st && st.hens || 0) - 12) * 0.05;
    var wkHard = wkNormal * 2 + (K.sheep || 0) * 0.1;
    return {
      weekNormal: Math.round(wkNormal * 10) / 10,
      weekHard: Math.round(wkHard * 10) / 10,
      seasonNormal: Math.ceil(wkNormal * 13),
      seasonHard: Math.ceil(wkHard * 13)
    };
  }
  function cloneState(st) { return JSON.parse(JSON.stringify(st)); }
  function purseOf(stats) { return num(stats.gold) * 100 + num(stats.silver) * 10 + num(stats.copper); }

  // Validate and preview a staged Farm Desk order without mutating live stats.
  function previewDesk(stats, id, order) {
    var def = HOLDINGS[id], base = parse(stats, id);
    if (!def || !base || !base.fields) return { ok: false, error: "Farm not owned.", changes: 0 };
    order = order || {};
    var st = cloneState(base), today = num(stats.campaign_day), yd = yearDay(today), yr = yearOf(today);
    var season = seasonOf(today), sowOpen = yd < 90;
    var cashOut = 0, cashIn = 0, produceCost = 0, collectAmt = 0, changes = 0;
    var lines = [], items = [], stories = {}, applied = { crops: {}, stock: {}, hands: {}, build: {}, produce: {} };
    var labBefore = labourCover(base), winBefore = winterNeed(base), taxBefore = taxAssessed(base);
    var purseBefore = purseOf(stats), heldBefore = base.held || 0;

    // 1. Field crops
    var oCrops = order.crops || {};
    st.fields.forEach(function (f, idx) {
      var n = idx + 1, want = oCrops[n] || oCrops[String(n)];
      if (!want || !CROPS[want]) return;
      if (f.id === "weedy" && !f.cleared) return;
      var cur = f.next || f.crop;
      if (want === cur) return;
      if (sowOpen && st.sownYear === yr) { f.crop = want; f.next = ""; } else f.next = want;
      applied.crops[n] = want;
      changes++;
      lines.push("set " + f.name.toLowerCase() + " to " + CROPS[want].name.toLowerCase());
    });

    // 2. Winter harvest hold toggle
    if (typeof order.hold === "boolean" && order.hold !== !!base.holdOn) {
      st.holdOn = order.hold;
      applied.hold = order.hold;
      changes++;
      if (order.hold && !truthy(stats.pf_hold_talked)) stories.hold = true;
      else lines.push(order.hold ? "told Merel to hold part of the harvest for winter" : "told Merel to sell the harvest as it comes in");
    }

    // 3. Pay Lane hands to clear the weedy half
    var weedy = st.fields[1];
    if (order.clearPay && weedy && !weedy.cleared && !weedy.readyDay && season !== "Winter") {
      weedy.readyDay = today + 7;
      cashOut += 40;
      applied.clearPay = true;
      changes++;
      lines.push("paid two brothers from the Lane to clear the weedy half (ready in a week)");
    }

    // 4. Livestock (relative to current base counts: buy OR sell per kind)
    var oStock = order.stock || {}, K0 = base.stock || {}, K1 = st.stock || {};
    // Sty first so pigs can be staged in the same turn
    if (num(oStock.sty) === 1 && !(K0.sty > 0)) {
      K1.sty = 1; cashOut += 5; applied.stock.sty = 1; changes++;
      lines.push("had a pigsty knocked together against the byre");
    }
    var maxSheep = st.lease ? 20 : STOCK.sheep.max;
    var maxGeese = st.lease ? 12 : STOCK.geese.max;
    function stepStock(kind, wantVal, curVal, minVal, maxVal, buyLot, buyCost, sellFn, buyTextFn, sellTextFn, extraGuard) {
      if (wantVal === undefined || wantVal === null) return;
      var w = Math.max(minVal, Math.min(maxVal, Math.floor(num(wantVal))));
      if (w === curVal) return;
      if (w > curVal) {
        if (extraGuard && !extraGuard()) return;
        var diff = w - curVal;
        var lots = Math.floor(diff / buyLot);
        if (lots <= 0) return;
        var finalN = curVal + lots * buyLot;
        if (finalN > maxVal) return;
        cashOut += lots * buyCost;
        if (kind === "hens") st.hens = finalN; else K1[kind] = finalN;
        if (kind === "pigs") st.pigsYear = yr;
        applied.stock[kind] = finalN;
        changes++;
        lines.push(buyTextFn(lots * buyLot, finalN));
      } else {
        var sold = curVal - w;
        cashIn += sellFn(sold);
        if (kind === "hens") st.hens = w; else K1[kind] = w;
        applied.stock[kind] = w;
        changes++;
        lines.push(sellTextFn(sold, w));
      }
    }
    stepStock("hens", oStock.hens, base.hens, 12, STOCK.hens.max, 6, 9,
      function (sold) { return Math.floor(sold * 3 / 4); },
      function (n) { return "bought " + n + " laying hens"; },
      function (n) { return "sold " + n + " hens"; });
    stepStock("geese", oStock.geese, K0.geese || 0, 0, maxGeese, 6, 25,
      function (sold) { return Math.floor(sold * 25 / 12); },
      function (n) { return "bought " + (n === 6 ? "a gaggle of six geese" : n + " geese"); },
      function (n) { return "sold " + n + (n === 1 ? " goose" : " geese"); });
    stepStock("pigs", oStock.pigs, K0.pigs || 0, 0, STOCK.pigs.max, 2, 10,
      function (sold) { return Math.floor(sold * 5 / 2); },
      function () { return "bought two weaner pigs for the sty"; },
      function (n) { return "sold " + n + (n === 1 ? " pig" : " pigs"); },
      function () { return (K1.sty || 0) > 0 && sowOpen; });
    stepStock("cow", oStock.cow, K0.cow || 0, 0, 1, 1, 200,
      function () { return 100; },
      function () { return "bought a milk cow"; },
      function () { return "sold the milk cow"; });
    stepStock("ox", oStock.ox, K0.ox || 0, 0, 1, 1, 250,
      function () { return 125; },
      function () { return "bought an ox for the plough"; },
      function () { return "sold the ox"; });
    stepStock("sheep", oStock.sheep, K0.sheep || 0, 0, maxSheep, 5, 125,
      function (sold) { return sold * 12; },
      function (n) { return "bought " + n + " ewes for the common"; },
      function (n) { return "sold " + n + (n === 1 ? " ewe" : " ewes"); });

    // 5. Buildings & improvements
    var oBuild = order.build || {};
    if (oBuild.barn && !base.barn) {
      st.barn = today + 7 * BUILD.barn.weeks; cashOut += BUILD_META.barn.cost; applied.build.barn = true; stories.barn = true; changes++;
    }
    if (oBuild.orchard && !(base.orchard && base.orchard.planted)) {
      st.orchard = { planted: today }; cashOut += BUILD_META.orchard.cost; applied.build.orchard = true; stories.orchard = true; changes++;
    }
    if (oBuild.bees && !base.bees) {
      st.bees = 3; cashOut += BUILD_META.bees.cost; applied.build.bees = true; stories.bees = true; changes++;
    }
    if (oBuild.mill && !base.mill) {
      st.mill = true; cashOut += BUILD_META.mill.cost; applied.build.mill = true; stories.mill = true; changes++;
    }
    if (oBuild.loft && !truthy(stats.pf_loft_decent) && !(num(stats.pf_loft_ready_day) > 0)) {
      cashOut += BUILD_META.loft.cost; applied.build.loft = true; stories.loft = true; changes++;
    }
    if (oBuild.cottage && !truthy(stats.pf_cottage) && !(num(stats.pf_cottage_ready_day) > 0)) {
      cashOut += BUILD_META.cottage.cost; applied.build.cottage = true; stories.cottage = true; changes++;
    }

    // 6. Hired hands (evaluated against projected stock & buildings so you can expand and hire in one visit)
    var oHands = order.hands || {}, H0 = base.hands || {}, H1 = st.hands || {};
    if (oHands.farmhand !== undefined) {
      var curFh = H0.farmhand || 0, wantFh = Math.max(0, Math.min(2, Math.floor(num(oHands.farmhand))));
      var projNeed = labourNeed(st).all;
      if (wantFh === 2 && curFh < 2 && projNeed <= MEREL_HANDS + HANDS.farmhand.hands) wantFh = Math.max(curFh, 1);
      if (wantFh !== curFh) {
        H1.farmhand = wantFh;
        applied.hands.farmhand = wantFh;
        changes++;
        if (wantFh > curFh) {
          if (curFh === 0) {
            if (!truthy(stats.met_hob)) stories.hob = true;
            else lines.push("hired Hob back on");
          }
          if (wantFh === 2) {
            if (!truthy(stats.met_wat)) stories.wat = true;
            else lines.push("hired Wat back on as a second hand");
          }
        } else {
          lines.push(curFh - wantFh === 2 ? "paid off both farmhands" : "paid off a farmhand");
        }
      }
    }
    if (oHands.shepherd !== undefined) {
      var curSh = H0.shepherd || 0, wantSh = Math.max(0, Math.min(1, Math.floor(num(oHands.shepherd))));
      if (wantSh === 1 && !((K1.sheep || 0) > 0 || (K1.geese || 0) > 0)) wantSh = 0;
      if (wantSh !== curSh) {
        H1.shepherd = wantSh;
        applied.hands.shepherd = wantSh;
        changes++;
        if (wantSh === 1) {
          if (!truthy(stats.met_davy)) stories.davy = true;
          else lines.push("brought Davy back on to watch the flock");
        } else {
          lines.push("paid Davy off");
        }
      }
    }

    // 7. Produce taken home in kind (out of st.held)
    var oProd = order.produce || {};
    Object.keys(PRODUCE).forEach(function (k) {
      var P = PRODUCE[k], q = Math.max(0, Math.floor(num(oProd[k])));
      if (q <= 0 || !P.req(st)) return;
      produceCost += q * P.price;
      applied.produce[k] = q;
      items.push((q > 1 ? q + " × " : "") + P.name);
      changes++;
    });
    if (items.length) lines.push("took produce home out of your share");

    // 8. Collect waiting share (after produce deduction)
    var heldAfterProd = Math.max(0, heldBefore - produceCost);
    if (order.collect && heldAfterProd > 0) {
      collectAmt = heldAfterProd;
      st.held = 0;
      cashIn += collectAmt;
      applied.collect = true;
      changes++;
      lines.push("collected your share (" + coinText(collectAmt) + ")");
    } else {
      st.held = heldAfterProd;
    }

    var netCoin = cashIn - cashOut, purseAfter = purseBefore + netCoin;
    var ok = true, error = "";
    if (produceCost > heldBefore) { ok = false; error = "Not enough waiting with Merel for that produce."; }
    else if (purseAfter < 0) { ok = false; error = "Short " + coinText(-purseAfter) + "."; }

    return {
      ok: ok, error: error, changes: changes,
      cashOut: cashOut, cashIn: cashIn, netCoin: netCoin,
      produceCost: produceCost, collectAmt: collectAmt,
      purseBefore: purseBefore, purseAfter: purseAfter,
      heldBefore: heldBefore, heldAfter: st.held,
      labourBefore: labBefore, labourAfter: labourCover(st),
      winterBefore: winBefore, winterAfter: winterNeed(st),
      taxBefore: taxBefore, taxAfter: taxAssessed(st),
      stAfter: st, applied: applied, lines: lines, items: items, stories: stories
    };
  }

  function joinClause(arr) {
    if (!arr.length) return "";
    if (arr.length === 1) return arr[0];
    if (arr.length === 2) return arr[0] + " and " + arr[1];
    return arr.slice(0, -1).join(", ") + ", and " + arr[arr.length - 1];
  }

  // Called by ChoiceScript (pellam_farm.txt pf_desk_settle) inside its page_id replay lock.
  function applyDeskOrder(stats, id) {
    var clearFlags = ["pf_desk_story_hob", "pf_desk_story_wat", "pf_desk_story_davy", "pf_desk_story_hold", "pf_desk_story_loft", "pf_desk_story_cottage", "pf_desk_story_barn", "pf_desk_story_orchard", "pf_desk_story_bees", "pf_desk_story_mill"];
    clearFlags.forEach(function (k) { stats[k] = false; });
    stats.pf_desk_net = 0; stats.pf_desk_net_txt = ""; stats.pf_desk_summary = ""; stats.pf_desk_items = ""; stats.pf_desk_action = "";
    stats.pf_desk_p_eggs = 0; stats.pf_desk_p_chicken = 0; stats.pf_desk_p_cheese = 0; stats.pf_desk_p_butter = 0; stats.pf_desk_p_pork = 0;

    var raw = String(stats.pf_desk_order || ""), order = null;
    stats.pf_desk_order = "";
    if (!raw) return false;
    try { order = JSON.parse(raw); } catch (e) { return false; }
    if (order && order.action === "clear_self") { stats.pf_desk_action = "clear_self"; return true; }

    var res = previewDesk(stats, id, order);
    if (!res.ok || res.changes === 0) return false;

    var ap = res.applied, today = num(stats.campaign_day);
    Object.keys(ap.crops).forEach(function (n) { setCrop(stats, id, num(n), ap.crops[n]); });
    if (typeof ap.hold === "boolean") {
      setHold(stats, id, ap.hold);
      if (ap.hold && !truthy(stats.pf_hold_talked)) stats.pf_hold_talked = true;
    }
    if (ap.clearPay) clearField(stats, id, today + 7);
    if (ap.stock.sty !== undefined) setStock(stats, id, "sty", ap.stock.sty);
    ["hens", "geese", "pigs", "cow", "ox", "sheep"].forEach(function (k) {
      if (ap.stock[k] !== undefined) setStock(stats, id, k, ap.stock[k]);
    });
    ["barn", "orchard", "bees", "mill"].forEach(function (b) { if (ap.build[b]) build(stats, id, b); });
    if (ap.build.loft) stats.pf_loft_ready_day = today + 3;
    if (ap.build.cottage) stats.pf_cottage_ready_day = today + 21;
    if (ap.hands.farmhand !== undefined) {
      if (ap.hands.farmhand >= 1) stats.met_hob = true;
      if (ap.hands.farmhand >= 2) stats.met_wat = true;
      setHands(stats, id, "farmhand", ap.hands.farmhand);
    }
    if (ap.hands.shepherd !== undefined) {
      if (ap.hands.shepherd >= 1) stats.met_davy = true;
      setHands(stats, id, "shepherd", ap.hands.shepherd);
    }
    if (res.produceCost > 0) {
      takeProduce(stats, id, res.produceCost);
      Object.keys(ap.produce).forEach(function (k) { stats[PRODUCE[k].stat] = ap.produce[k]; });
      stats.pf_desk_items = res.items.join(", ");
    }
    if (ap.collect) collect(stats, id);

    Object.keys(res.stories).forEach(function (s) { stats["pf_desk_story_" + s] = true; });
    stats.pf_desk_net = res.netCoin;
    stats.pf_desk_net_txt = coinText(Math.abs(res.netCoin));
    if (res.lines.length) {
      stats.pf_desk_summary = "You go through the account book with Merel and settle the rest: you " + joinClause(res.lines) + ".";
    }
    return true;
  }

  return { HOLDINGS: HOLDINGS, CROPS: CROPS, STOCK: STOCK, HANDS: HANDS, PRODUCE: PRODUCE, BUILD_META: BUILD_META, setHands: setHands, build: build, addField: addField, labourCover: labourCover, winterNeed: winterNeed, previewDesk: previewDesk, applyDeskOrder: applyDeskOrder, setStock: setStock, takeProduce: takeProduce, settle: settle, markSeen: markSeen, collect: collect, state: state, setCrop: setCrop, clearField: clearField, setHold: setHold, workDay: workDay, trample: trample, setNeighbourOx: setNeighbourOx, payTax: payTax, taxAssessed: taxAssessed, winterDeal: winterDeal, rickFire: rickFire, meetFire: meetFire, fireYd: fireYd, lostEwe: lostEwe, eweYd: eweYd,
    simulate: simulate, coinText: coinText, seasonOf: seasonOf, yearDay: yearDay, yearOf: yearOf };
}));
