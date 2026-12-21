/*
 * mount-data.js: the kinds of mount, one row each (MECHANIC_IDEAS.md, "Mount roster", piece A, 2026-12-08).
 *
 * The engine reads a mount's numbers from its row; a new kind of animal is a new row, plus code only for a rule no other kind has. The horse is the
 * only kind so far. The mount being ridden is the `horse_*` stats (the code name stays "horse" for every kind); its kind is `horse_kind`.
 *
 *   MountKinds.of(stats)   ->  the row for stats.horse_kind, or the horse's row if it is unset or unknown
 *   MountKinds.kinds       ->  every row, by id
 *
 * ChoiceScript can't read this file in quicktest, so the two pace numbers calendar.txt travel_step needs are stats too: `horse_pace` and
 * `horse_pace_trusted`, created in startup_parts/23_lorebook_unlock_triggers.txt with the horse's values. tools/check_mount_kinds.js fails if those
 * defaults and the horse's row disagree.
 *
 * Numbers:
 *   pace, trustedPace  a mile's minutes as a percent of walking it (overworld-data.js MINUTES_PER_MILE 24, dusk 30, dark 48), rounded. The horse:
 *                      50 (12 / 15 / 24) and, once trusted (bond 6+, no loose shoe), 42 (10 / 13 / 20).
 *   bags               the saddlebags' capacity in pounds, before the rider's own weight comes off it (inventory.js containerOf).
 *   board              copper a day at a stable: { village, town } (calendar.txt horse_rate_here, overworld-data.js horseFee).
 *   alone              multiplier on the odds of a night left alone (overworld-data.js nightOdds, HORSE_ODDS 2/5/10/20%).
 *   rough              a mile off the road (pathless forest, rough ground) as a percent of a road mile, in place of the ground's own 200 while mounted
 *                      (overworld-data.js travelPlan; calendar.txt travel_step through the stat horse_rough). Leading a second mount: the larger of the two.
 *   whistleReach       how far, in map units, a bonded mount hears the whistle from, beyond a tile next door (overworld-data.js inWhistleRange).
 * Words (piece B, 2026-12-08): each is copied by apply() into the stat mount_<word>, which the scenes print, e.g. "Moss waits in the ${mount_kept}." The
 * male and female names are not stats: horse_sex already holds the one that fits (the dealer sets it).
 *   noun   the animal: "horse" ("${mount_noun}", or "$!{mount_noun}" to open a sentence)
 *   breed  what the dealer and the Holdings panel call it: "horse", "hill pony", "Broadmead cob", "courser"
 *   kept   where it is boarded: "stable"
 *   tied   how it is left: "tethered"
 *   bags   what it carries: "saddlebags"
 *   feet   "hooves"
 *   male, female   for the dealer (piece D)
 *
 *   MountKinds.apply(stats)  copies the ridden mount's paces and words into the stats. Call it wherever horse_kind changes (a purchase today; a swap in piece C).
 */
(function (root) {
  "use strict";
  var KINDS = {
    horse: {
      id: "horse",
      pace: 50, trustedPace: 42, rough: 200,
      bags: 480,
      board: { village: 1, town: 2 },
      alone: 1,
      whistleReach: 0.8,
      words: { noun: "horse", breed: "horse", kept: "stable", tied: "tethered", bags: "saddlebags", feet: "hooves", male: "gelding", female: "mare" }
    },
    // breeds (2026-12-08): the pony is slower on a road and surer off it, cheap to keep and calm alone; the cob carries most; the courser is quickest on a
    // road, worst off it, and frets alone. Small touches (2026-12-20): the pony's bags 380 (about 220 lb of gear under a 160 lb rider, between the courser
    // and the horse); the courser hears the whistle from 1.3 map units, about 8 miles against the others' 5. Sold at: pony, Barleycross pasture and Longfold Fair (some days a plain horse instead); cob, the Remount Yard;
    // courser, the Wagoner's Rest in Port Valen (horse_dealer.txt hd_make).
    pony: {
      id: "pony",
      pace: 58, trustedPace: 50, rough: 130,
      bags: 380,
      board: { village: 1, town: 1 },
      alone: 0.5,
      whistleReach: 0.8,
      words: { noun: "pony", breed: "hill pony", kept: "stable", tied: "tethered", bags: "saddlebags", feet: "hooves", male: "gelding", female: "mare" }
    },
    cob: {
      id: "cob",
      pace: 54, trustedPace: 46, rough: 200,
      bags: 640,
      board: { village: 2, town: 3 },
      alone: 0.75,
      whistleReach: 0.8,
      words: { noun: "horse", breed: "Broadmead cob", kept: "stable", tied: "tethered", bags: "saddlebags", feet: "hooves", male: "gelding", female: "mare" }
    },
    courser: {
      id: "courser",
      pace: 42, trustedPace: 36, rough: 260,
      bags: 320,
      board: { village: 2, town: 3 },
      alone: 1.5,
      whistleReach: 1.3,
      words: { noun: "horse", breed: "courser", kept: "stable", tied: "tethered", bags: "saddlebags", feet: "hooves", male: "gelding", female: "mare" }
    }
  };
  function of(s) { var k = s && s.horse_kind != null ? String(s.horse_kind) : ""; return KINDS[k] || KINDS.horse; }
  var WORD_STATS = ["noun", "breed", "kept", "tied", "bags", "feet"];
  function apply(s) {
    var k = of(s);
    s.horse_kind = k.id; s.horse_pace = k.pace; s.horse_pace_trusted = k.trustedPace; s.horse_rough = k.rough;
    WORD_STATS.forEach(function (w) { s["mount_" + w] = k.words[w]; });
    return k;
  }
  root.MountKinds = { kinds: KINDS, of: of, apply: apply, wordStats: WORD_STATS };

  /*
   * THE ROSTER (MECHANIC_IDEAS.md, "Mount roster", piece C1, 2026-12-08): the mounts the player owns beyond the one in the `horse_*` stats.
   *
   * The `horse_*` stats are the slot: the mount the player rides, or the one they last rode and left somewhere. Every other mount is a record in the stat
   * `mount_roster`, a JSON list. A record holds what belongs to that animal (RECORD: name, kind, coat, sex, pronouns, bond, care, where it is, what it owes)
   * and its own saddlebags (`bags`: the nonzero stow_saddlebags_* stats). Stats about a page, the dealer's pen or today's notices are not the animal's and
   * stay in the stats. The player owns at most MAX mounts, the slot's included.
   *
   *   MountRoster.list(s)              the records (a fresh array; change them through save)
   *   MountRoster.save(s, list)        write the records back
   *   MountRoster.slotFull(s)          whether the slot holds a mount (with the player, or left somewhere)
   *   MountRoster.count(s)             mounts owned: the slot's and the records
   *   MountRoster.pack(s)              take the slot's mount out as a record, bags and all, and leave the slot empty (as a new character's)
   *   MountRoster.unpack(s, rec)       put a record into the empty slot, bags and all, and copy its kind's paces and words in (MountKinds.apply)
   *   MountRoster.stash(s)             pack the slot's mount into the roster; false if the slot is empty
   *   MountRoster.bringOut(s, i)       swap: the slot's mount (if any) goes into the roster, record i comes into the slot
   *   MountRoster.view(s, rec) / views(s)  read-only stand-ins: one record in the slot / every mount owned, the slot's first (the map, Holdings)
   *   MountRoster.focusHere(s, tile, force) / hereName(s, tile)  C4: put a mount found on this tile into the slot / name one here for the swap option
   *   MountRoster.withRecord(s, rec, fn)  run fn on a stand-in for the stats with rec in the slot, so the code written for the slot (horseNight, horseFee,
   *                                    the warnings) works on any mount. Changes to the slot's stats and bags go back into rec; anything else fn sets (a
   *                                    notice, a page id) goes onto the real stats. Returns fn's result.
   */
  var MAX = 3;
  // per-mount stat -> its default (startup_parts/23_lorebook_unlock_triggers.txt), the value the slot holds when it is empty
  var RECORD = {
    horse_name: "", horse_kind: "horse", horse_coat: "", horse_sex: "mare", horse_sub: "she", horse_sub_cap: "She", horse_obj: "her", horse_pos: "her",
    horse_bond: 0, horse_groom_day: 0, horse_feed_day: 0, horse_miles_since_shoe: 0, horse_loose_shoe: false, horse_neglect_n: 0,
    horse_owed: 0, horse_unpaid_days: 0, horse_bond_lost: 0,
    horse_at: "", horse_where: "", horse_lost_at: "", horse_state: "", horse_known: false, horse_left_day: 0,
    horse_stable_day: 0, horse_stable_why: "", horse_stable_name: "", horse_news: "", horse_paid_to: 0, horse_board_note: 0, horse_arrive_day: 0, horse_send_home: false
  };
  var BAG = "stow_saddlebags_";
  function truthy(v) { return v === true || v === "true"; }
  function bagKeys(s) { var out = []; for (var k in s) if (k.indexOf(BAG) === 0) out.push(k); return out; }
  function list(s) { try { var a = JSON.parse(String(s.mount_roster || "[]")); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  // mount_roster_n: how many records, for the scenes' conditions (the dealers sell while the player owns fewer than MAX, C4)
  function save(s, a) { s.mount_roster = a && a.length ? JSON.stringify(a) : ""; s.mount_roster_n = a ? a.length : 0; }
  function slotFull(s) { return truthy(s.has_horse) || !!s.horse_at; }
  function count(s) { return (slotFull(s) ? 1 : 0) + list(s).length; }
  function pack(s) {
    var rec = { bags: {} };
    Object.keys(RECORD).forEach(function (k) { rec[k.slice(6)] = s[k] === undefined ? RECORD[k] : s[k]; s[k] = RECORD[k]; });
    rec.with = truthy(s.has_horse);
    s.has_horse = false;
    bagKeys(s).forEach(function (k) { var n = Number(s[k]) || 0; if (n) rec.bags[k.slice(BAG.length)] = n; s[k] = 0; });
    apply(s);
    return rec;
  }
  function unpack(s, rec) {
    Object.keys(RECORD).forEach(function (k) { var v = rec[k.slice(6)]; s[k] = v === undefined ? RECORD[k] : v; });
    s.has_horse = !!rec.with;
    bagKeys(s).forEach(function (k) { s[k] = 0; });
    Object.keys(rec.bags || {}).forEach(function (id) { s[BAG + id] = Number(rec.bags[id]) || 0; });
    apply(s);
  }
  function stash(s) {
    if (!slotFull(s)) return false;
    var a = list(s); a.push(pack(s)); save(s, a); return true;
  }
  function bringOut(s, i) {
    var a = list(s), rec = a[i];
    if (!rec) return false;
    a.splice(i, 1);
    if (slotFull(s)) a.push(pack(s));
    unpack(s, rec);
    save(s, a);
    return true;
  }
  // A stand-in for the stats with rec in the slot (its kind's paces and words too). Reading it reads the record; the real stats are untouched.
  function view(s, rec) {
    var t = Object.create(s);
    Object.keys(RECORD).forEach(function (k) { var v = rec[k.slice(6)]; t[k] = v === undefined ? RECORD[k] : v; });
    t.has_horse = !!rec.with;
    bagKeys(s).forEach(function (k) { t[k] = Number((rec.bags || {})[k.slice(BAG.length)]) || 0; });
    apply(t);
    return t;
  }
  // Every mount owned, each as stats to read: the slot's (the real stats) first, then a view of each record. For the map and the Holdings panel (C3).
  function views(s) { return (slotFull(s) ? [s] : []).concat(list(s).map(function (rec) { return view(s, rec); })); }
  function withRecord(s, rec, fn) {
    var t = view(s, rec), keys = bagKeys(s);
    var own = {}; Object.keys(t).forEach(function (k) { own[k] = t[k]; });
    var out = fn(t);
    Object.keys(RECORD).forEach(function (k) { rec[k.slice(6)] = t[k]; });
    rec.with = truthy(t.has_horse);
    rec.bags = {};
    keys.forEach(function (k) { var n = Number(t[k]) || 0; if (n) rec.bags[k.slice(BAG.length)] = n; });
    // what fn set that is not the animal's (a notice, a page id) reaches the real stats
    Object.keys(t).forEach(function (k) {
      if (RECORD[k] !== undefined || k.indexOf(BAG) === 0 || k === "has_horse") return;
      if (!(k in own) || t[k] !== own[k]) s[k] = t[k];
    });
    return out;
  }
  // C4: a mount the player finds on a tile is put in the slot, so the slot's own code (calendar.txt horse_rejoin, overworld.txt's search, collect and
  // whistle) works on it. hereMatch: the same three cases horse_rejoin takes: tethered here; in the stable here; or gone from here and not yet known.
  function hereMatch(v, tile) {
    var st = String(v.horse_state || "");
    return (String(v.horse_at) === tile && (st === "" || st === "stable")) || (String(v.horse_lost_at) === tile && st !== "" && !truthy(v.horse_known)) ||
      (String(v.horse_lost_at) === tile && st === "bolted" && truthy(v.horse_known));
  }
  function hereIndex(s, tile) {
    var a = list(s);
    for (var i = 0; i < a.length; i++) if (hereMatch(view(s, a[i]), tile)) return i;
    return -1;
  }
  // On arriving at a tile (horse_rejoin): with no mount at the player's side and none of the slot's here, the first mount of the roster that is here comes
  // into the slot (the slot's goes into the roster). force (overworld.txt ow_mount_swap): the slot's mount was just tethered here, so swap regardless.
  // Returns the record brought out, or -1. Safe to repeat: once the mount is at the player's side nothing moves.
  function focusHere(s, tile, force) {
    if (!force && (truthy(s.has_horse) || (slotFull(s) && hereMatch(s, tile)))) return -1;
    var i = hereIndex(s, tile);
    if (i < 0) return -1;
    bringOut(s, i);
    return i;
  }
  // the name of a mount in the roster that is here, for the swap option while the player has another at their side ("" if none)
  function hereName(s, tile) { var i = hereIndex(s, tile); return i < 0 ? "" : String(list(s)[i].name || ""); }
  // C8: leading a second mount. The led one is the roster record with "with" set (at the player's side, unridden); at most one. syncLed keeps the stats
  // that read it: mount_led_name ("" when none), mount_led_trust (no led mount, or one at bond 6+ with no loose shoe: the trusted pace needs both), and
  // horse_pace / horse_pace_trusted as the slower of the two kinds' (calendar.txt travel_step, overworld-data.js travelPlan). With no mount ridden, the led
  // one is ridden instead (a stable kept the ridden one for its board, say). Safe to repeat.
  // C8b: while a mount is led its bags are the lead_bags container (stow_lead_bags_*, inventory.js), so the player can reach them; its record's bags
  // hold them while it is anywhere else. bagsToLead / bagsFromLead move them.
  var LEAD = "stow_lead_bags_";
  function leadKeys(s) { var out = []; for (var k in s) if (k.indexOf(LEAD) === 0) out.push(k); return out; }
  function bagsToLead(s, rec) { Object.keys(rec.bags || {}).forEach(function (id) { s[LEAD + id] = Number(rec.bags[id]) || 0; }); rec.bags = {}; }
  function bagsFromLead(s, rec) { rec.bags = rec.bags || {}; leadKeys(s).forEach(function (k) { var n = Number(s[k]) || 0; if (n) rec.bags[k.slice(LEAD.length)] = (Number(rec.bags[k.slice(LEAD.length)]) || 0) + n; s[k] = 0; }); }
  function ledIndex(s) { var a = list(s); for (var i = 0; i < a.length; i++) if (a[i].with) return i; return -1; }
  function syncLed(s) {
    var i = ledIndex(s);
    if (i >= 0 && !truthy(s.has_horse)) { var a0 = list(s); bagsFromLead(s, a0[i]); save(s, a0); bringOut(s, i); i = ledIndex(s); }
    apply(s);
    var rec = i < 0 ? null : list(s)[i];
    s.mount_led_name = rec ? String(rec.name || "") : "";
    s.mount_led_on = !!rec; s.mount_led_kind = rec ? String(rec.kind || "horse") : "";
    s.mount_led_trust = !rec || ((Number(rec.bond) || 0) >= 6 && !truthy(rec.loose_shoe));
    if (rec) { var k = of({ horse_kind: rec.kind }); s.horse_pace = Math.max(Number(s.horse_pace) || 0, k.pace); s.horse_pace_trusted = Math.max(Number(s.horse_pace_trusted) || 0, k.trustedPace); s.horse_rough = Math.max(Number(s.horse_rough) || 0, k.rough); }
  }
  // The mount at the player's side but not ridden goes on the lead rein: the i'th record (it must be here and free, overworld.txt checks), or off it, tethered
  // on tile (relead: left at an entrance with the ridden one, so it comes back on the lead with it; calendar.txt horse_leave and horse_rejoin).
  function takeLead(s, i) {
    var a = list(s), rec = a[i];
    if (!rec || ledIndex(s) >= 0 || !truthy(s.has_horse)) return false;
    // one a stable kept for its board comes back at half its bond, as when collected (overworld.txt ow_horse_collect); the caller has paid the stable
    if (rec.state === "stable" && rec.stable_why === "kept") { rec.bond = Math.floor((Number(rec.bond) || 0) / 2); rec.owed = 0; }
    ["at", "where", "lost_at", "state", "news", "stable_why"].forEach(function (k) { rec[k] = ""; });
    rec.with = true; rec.known = false; rec.neglect_n = 0; rec.bond_lost = 0; rec.paid_to = 0; rec.board_note = 0; delete rec.relead;
    bagsToLead(s, rec);
    save(s, a); syncLed(s); return true;
  }
  function leaveLed(s, tile, relead) {
    var a = list(s), i = ledIndex(s);
    if (i < 0) return false;
    var rec = a[i];
    rec.with = false; rec.at = tile; rec.where = tile; rec.lost_at = tile; rec.state = ""; rec.known = false; rec.news = ""; rec.neglect_n = 0; rec.bond_lost = 0;
    rec.left_day = Number(s.campaign_day) || 0;
    bagsFromLead(s, rec);
    if (relead) rec.relead = true; else delete rec.relead;
    save(s, a); syncLed(s); return true;
  }
  // C8b: ride the led mount and lead the one ridden (its care is the slot's: camp, the stable yard, the shoe). Returns false with no led mount.
  function switchLed(s) {
    var a = list(s), i = ledIndex(s);
    if (i < 0 || !truthy(s.has_horse)) return false;
    var rec = a[i];
    bagsFromLead(s, rec); a.splice(i, 1);
    var was = pack(s); was.with = true; a.push(was);
    unpack(s, rec); s.has_horse = true;
    save(s, a);
    bagsToLead(s, was); save(s, a);
    syncLed(s); return true;
  }
  // C8b: the led mount bolts in a fight: loose near this tile, and the player saw it go (horse_known), so the search on the tile finds it (overworld.txt,
  // once it is in the slot: MountRoster.hereMatch). Its bags go with it.
  function boltLed(s, tile) {
    var a = list(s), i = ledIndex(s);
    if (i < 0) return "";
    var rec = a[i];
    bagsFromLead(s, rec);
    rec.with = false; rec.state = "bolted"; rec.at = tile; rec.where = tile; rec.lost_at = tile; rec.known = true; rec.left_day = Number(s.campaign_day) || 0; delete rec.relead;
    save(s, a); syncLed(s); return String(rec.name || "");
  }
  // Back with the ridden mount on a tile where the led one was left with it at an entrance: it goes back on the lead. Returns its name, or "".
  function releadHere(s, tile) {
    if (!truthy(s.has_horse) || ledIndex(s) >= 0) return "";
    var a = list(s);
    for (var i = 0; i < a.length; i++) if (a[i].relead && String(a[i].at) === tile && !a[i].state) { var nm = String(a[i].name || ""); takeLead(s, i); return nm; }
    return "";
  }
  root.MountRoster = { MAX: MAX, ledIndex: ledIndex, syncLed: syncLed, takeLead: takeLead, leaveLed: leaveLed, releadHere: releadHere, switchLed: switchLed, boltLed: boltLed, hereIndex: hereIndex, RECORD: RECORD, list: list, save: save, slotFull: slotFull, count: count, pack: pack, unpack: unpack, stash: stash, bringOut: bringOut, withRecord: withRecord, view: view, views: views, hereMatch: hereMatch, focusHere: focusHere, hereName: hereName };
})(typeof window !== "undefined" ? window : global);
