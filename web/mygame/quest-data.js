/*
 * QUEST LOG DATA -- which quests the stat sidebar lists as "active".
 *
 * Adding a quest = adding one object. The sidebar shows every quest whose `active(stats)`
 * returns true, so several can be live at once. The Lorebook's planned Quests tab will read
 * this same list.
 *
 *   id      unique slug
 *   title   shown in the sidebar (or function(stats) -> text, for an entry that changes with the save)
 *   place   the smaller line under the title (where the quest lives; also may be function(stats))
 *   active  function(stats) -> true while the quest is in progress
 *   (The quest panel shows no rewards or level-up credit before they are earned, the user 2026-11-01, so there is no levelProgress or insignia field.)
 *   group     optional: "job" for a Hiring Hall job or a courier parcel, which the sidebar lists under its own heading below the quests
 *   giver     optional: who gave it (text or function(stats)), shown on the hover card
 *   goal      optional: one sentence of what to do next (text or function(stats)), shown on the hover card
 *   progress  optional: function(stats) -> [{label, have, need}], drawn as a progress line under the title and listed on the card
 *   clues     optional: function(stats) -> [text], only what the player has FOUND (never a lead they have not met), listed on the card
 *
 * Quest stage variables are set by the scenes (see quest/QUESTS.md). A quest that is
 * "unstarted", "resolved", "failed" or "declined" is not active and is not listed.
 */
(function () {
  "use strict";

  function truthy(v) { return v === true || v === "true"; }

  // Discoveries and reports can happen in different orders. Keep the destination and goal together.
  function secondRoadLead(s) {
    var barrow = "The Ashstone Barrow", shop = "Middle Ward · Lantern Lane";
    var visit = Number(s.campaign_day) < Number(s.sp_home_day)
      ? "Simeon will be back at his shop off Lantern Lane tomorrow. "
      : "Visit Simeon's shop off Lantern Lane by day. ";
    if (s.sp_walls_told !== "read" && s.dab_murals === "read")
      return [shop, visit + "Tell him what the writing in the carved hall says."];
    if (truthy(s.dab_r5_stones) && !truthy(s.sp_stones_told))
      return [shop, visit + "Tell him what happened to you at the standing stones."];
    if (truthy(s.sp_card) && !truthy(s.sp_card_shown))
      return [shop, visit + "Show him the card from Anneth's workbox."];
    if (s.sp_walls_told !== "read") {
      if (s.sp_walls_told === "seen")
        return [barrow, "Use Comprehend Languages to read the writing in the carved hall. A scroll will do."];
      if (s.dab_murals === "seen")
        return [shop, visit + "Tell him about the carvings and the writing beneath them."];
      if (truthy(s.dg_seen_dab_r3)) return [barrow, "Study the carvings on the walls of the long hall."];
      if (truthy(s.ab_x3_open)) return [barrow, "Look beyond the doors you opened for writing like the marks on Severin's amulet."];
      if (truthy(s.dg_seen_asb_r10)) return [barrow, "Try Severin's amulet at the arched doors in the crypt."];
      return [barrow, "Search the barrow for a door that Severin's amulet might open."];
    }
    if (!truthy(s.sp_stones_told)) {
      if (truthy(s.dg_seen_dab_r5)) return [barrow, "Examine the standing stones behind the slab."];
      if (truthy(s.dab_r3_door_open)) return [barrow, "Follow the stairs beyond the carved hall and look for what Severin wanted."];
      return [barrow, "Try the amulet in the hollow at the far end of the carved hall."];
    }
    if (!truthy(s.sp_card_shown))
      return ["Port Valen", "Follow up with Lyra about Grell. Simeon wants to know what was in Anneth's workbox."];
    return [shop, visit + "Go over the evidence together."];
  }

  // The season, as the game counts it for Ambrose's order and the Old Grove: year x 4 + season, three months a season (calendar.txt).
  function ambSeason(s) { return Number(s.calendar_year) * 4 + Math.floor((Number(s.calendar_month_num) - 1) / 3); }
  // The second line of a Hiring Hall job: where to go, then how long is left. Every job keeps its last day in rj_<job>_until; the term is the days up to and including it.
  var WARDS = { middle_ward: "Middle Ward", quarter: "Patrician Quarter", docks: "Harbor Quayside" };
  function daysLeft(s, until) {
    var left = Number(until) - Number(s.campaign_day) + 1;
    return left === 1 ? "last day" : left + " days left";
  }
  function hallPlace(job, ward, extra) {
    return function (s) {
      var w = typeof ward === "function" ? ward(s) : ward;
      var place = String(s["rj_" + job + "_place"]); return place.charAt(0).toUpperCase() + place.slice(1) + " · " + WARDS[w] + (extra ? " · " + extra : "") + " · " + daysLeft(s, s["rj_" + job + "_until"]);
    };
  }
  // The wagon job: before the caravan rolls the place to be and when; once it is on the road, where it is going.
  function escortPlace(s) {
    if (truthy(s.rj_escort_road)) return "On the road to " + s.rj_escort_dest_name;
    var yard = String(s.rj_escort_place_text); yard = yard.charAt(0).toUpperCase() + yard.slice(1);
    var isToday = Number(s.campaign_day) >= Number(s.rj_escort_until);
    if (isToday) {
      if (Number(s.clock_hour) >= 9) {
        return yard + " · caravan rolled at 09:00 this morning (departed)";
      }
      return yard + " · rolls this morning at 09:00 (muster 07:00–09:00)";
    }
    return yard + " · rolls tomorrow at 09:00 (muster 07:00–09:00)";
  }

  // The courier's satchel (port_valen/radiant/hall_courier.txt): one entry per slot, naming who the parcel is for and where to take it, so the sidebar says where to go. Not a quest and not toward levelling.
  function courierEntry(n) {
    var p = "crs" + n + "_";
    return {
      id: "courier_" + n,
      title: function (s) { return "Courier: " + s[p + "who"]; },
      place: function (s) {
        var left = Number(s[p + "until"]) - Number(s.campaign_day) + 1;
        return s[p + "to_name"] + ", " + s[p + "place"] + " · " + (left === 1 ? "last day" : left + " days left");
      },
      active: function (s) { return truthy(s[p + "on"]) && Number(s.campaign_day) <= Number(s[p + "until"]); }
    };
  }

  // A signed bounty (forts/bounty_board.txt): one entry per slot, naming the quarry and where it was last seen. Not a quest and not toward levelling.
  function bountyEntry(n) {
    var p = "bty" + n + "_";
    return {
      id: "bounty_" + n,
      title: function (s) { return "Bounty: " + s[p + "who"]; },
      place: function (s) {
        var left = Number(s[p + "until"]) - Number(s.campaign_day) + 1;
        var O = window.Overworld, area = O && O.proseName ? O.proseName(String(s[p + "area"])) : String(s[p + "area_name"]);
        var R = O && O.bountyRegions ? O.bountyRegions[String(s[p + "region"])] : null;
        if (truthy(s[p + "done"])) return "Done: hand it in at " + (R ? R.payAt : "a fort");
        var where = truthy(s[p + "found"]) ? "Trail found " + (O && O.nodes && O.nodes[s[p + "area"]] && /road$/.test(O.nodes[s[p + "area"]].kind) ? "on " : "in ") + area : truthy(s[p + "lead"]) ? "Gone toward " + area : s[p + "dir"] ? "Headed " + s[p + "dir"] + " from " + s[p + "seen_name"] : "Last seen near " + s[p + "seen_name"];
        return where + " · " + (left === 1 ? "last day" : left + " days left");
      },
      active: function (s) { return truthy(s[p + "on"]) && Number(s.campaign_day) <= Number(s[p + "until"]); }
    };
  }

  window.QUESTLOG = [
    {
      id: "hall_pests", title: "Vermin in the Walls",
      place: function (s) {
        var place = String(s.rj_pest_place || "");
        place = place.charAt(0).toUpperCase() + place.slice(1);
        var loc = (s.rj_pest_origin && s.rj_pest_origin !== "pv") ? String(s.rj_pest_origin_name || "") : (WARDS[s.rj_pest_where] || "Middle Ward");
        return place + (loc ? " · " + loc : "") + " · " + daysLeft(s, s.rj_pest_until);
      },
      active: function (s) { return s.rj_pest_stage === "active" && Number(s.campaign_day) <= Number(s.rj_pest_until); }
    },
    {
      id: "hall_haul", title: "A House to Be Moved", place: hallPlace("haul", "middle_ward"),
      active: function (s) { return s.rj_haul_stage === "active" && Number(s.campaign_day) <= Number(s.rj_haul_until); }
    },
    {
      id: "hall_watch", title: "The Night Watch", place: hallPlace("watch", "docks", "signs on at dusk"),
      active: function (s) { return s.rj_watch_stage === "active" && Number(s.campaign_day) <= Number(s.rj_watch_until); }
    },
    {
      id: "hall_perform", title: "Music for an Evening",
      place: function (s) {
        var place = String(s.rj_perf_place || "");
        place = place.charAt(0).toUpperCase() + place.slice(1);
        var loc = (s.rj_perf_origin && s.rj_perf_origin !== "pv") ? String(s.rj_perf_origin_name || "") : (WARDS[s.rj_perf_where] || "Middle Ward");
        return place + (loc ? " · " + loc : "") + " · starts at dusk · " + daysLeft(s, s.rj_perf_until);
      },
      active: function (s) { return s.rj_perf_stage === "active" && Number(s.campaign_day) <= Number(s.rj_perf_until); }
    },
    {
      // One entry for every wagon line (Overworld CARAVAN_LINES): the title names the destination the line gave (rj_escort_dest_name, set when the work is taken), so a new town or line needs no entry here.
      id: "hall_escort",
      title: function (s) { return "Wagon Escort to " + s.rj_escort_dest_name; },
      giver: function (s) { return s.rj_escort_master ? (s.rj_escort_master + ", Caravan Master") : "The Caravan Master"; },
      place: escortPlace,
      goal: function (s) {
        if (truthy(s.rj_escort_road)) return "Protect the caravan and stay with the column until it reaches " + s.rj_escort_dest_name + ".";
        if (Number(s.campaign_day) >= Number(s.rj_escort_until)) {
          if (Number(s.clock_hour) >= 9) return "The caravan has already rolled out without you.";
          return "Report to the caravan master at " + s.rj_escort_place_text + " this morning before 09:00 (muster window: 07:00–09:00).";
        }
        return "Report to the caravan master at " + s.rj_escort_place_text + " tomorrow morning before 09:00 (muster window: 07:00–09:00).";
      },
      clues: function (s) {
        var c = [];
        c.push("The gates and markets open at 07:00 in the morning.");
        c.push("The caravan rolls promptly two hours later at 09:00. Arrive between 07:00 and 09:00, or the column will leave without you.");
        if (s.rj_escort_dest_name) c.push("Destination: " + s.rj_escort_dest_name + " (two days on the road).");
        return c;
      },
      active: function (s) { return s.rj_escort_stage === "active" && (truthy(s.rj_escort_road) || Number(s.campaign_day) <= Number(s.rj_escort_until)); }
    },
    courierEntry(1), courierEntry(2), courierEntry(3),
    bountyEntry(1), bountyEntry(2), bountyEntry(3),
    {
      // Road & wild-tile radiant contracts (port_valen/radiant/hall_road.txt): one active slot (rds_stage "active" on the road/forest tile, "ready" to turn in at the posting settlement's map card).
      id: "hall_road",
      title: function (s) { return s.rds_title || "Road Contract"; },
      giver: function (s) { return (s.rds_origin_name || "Local") + " Notice Board"; },
      place: function (s) {
        var left = Number(s.rds_until) - Number(s.campaign_day) + 1;
        var days = left === 1 ? "last day" : left + " days left";
        if (s.rds_stage === "ready") return s.rds_origin_name + " · turn in · " + days;
        return s.rds_to_name + " · " + days;
      },
      goal: function (s) {
        if (s.rds_stage === "ready") return "Return to " + s.rds_origin_name + " and turn in your completed contract from the map card.";
        if (s.rds_kind === "survey") return "Travel to " + s.rds_to_name + ", complete the survey, and bring your findings back to " + s.rds_origin_name + ".";
        if (s.rds_kind === "cart") return "Travel to " + s.rds_to_name + " and assist the driver on the spot.";
        return "Travel to " + s.rds_to_name + ", clear the hazard, and bring proof back to " + s.rds_origin_name + ".";
      },
      active: function (s) { return (s.rds_stage === "active" || s.rds_stage === "ready") && Number(s.campaign_day) <= Number(s.rds_until); }
    },
    {
      // Urgent trade-goods requisitions (port_valen/radiant/hall_supply.txt): economy-driven shortage/demand orders with live pack progress.
      id: "hall_supply",
      title: function (s) { return "Supply Order: " + s.sus_qty + " " + s.sus_item_name; },
      giver: function (s) { return (s.sus_origin_name || "Local") + " Notice Board"; },
      place: function (s) {
        var left = Number(s.sus_until) - Number(s.campaign_day) + 1;
        return s.sus_origin_name + " · " + (left === 1 ? "last day" : left + " days left");
      },
      goal: function (s) {
        var have = window.Overworld && window.Overworld.supplyHave ? window.Overworld.supplyHave(s, s.sus_item) : 0;
        if (have >= Number(s.sus_qty)) return "Deliver " + s.sus_qty + " " + s.sus_item_name + " at " + s.sus_origin_name + " from the map card.";
        return "Acquire " + s.sus_qty + " " + s.sus_item_name + " and deliver them to " + s.sus_origin_name + ".";
      },
      progress: function (s) {
        var have = window.Overworld && window.Overworld.supplyHave ? window.Overworld.supplyHave(s, s.sus_item) : 0;
        return [{ label: s.sus_item_name || "Goods", have: have, need: Number(s.sus_qty) || 1 }];
      },
      active: function (s) { return s.sus_stage === "active" && Number(s.campaign_day) <= Number(s.sus_until); }
    },
    {
      // Writ & summons service (port_valen/radiant/hall_writ.txt): one active writ ("active" at target settlement, "ready" to turn in at issuing settlement).
      id: "hall_writ",
      title: function (s) { return "Writ: " + (s.wrs_kind_title || "Service") + " (" + (s.wrs_who || "") + ")"; },
      giver: function (s) { return (s.wrs_origin_name || "Local") + " Notice Board"; },
      place: function (s) {
        var left = Number(s.wrs_until) - Number(s.campaign_day) + 1;
        var days = left === 1 ? "last day" : left + " days left";
        if (s.wrs_stage === "ready") return s.wrs_origin_name + " · turn in · " + days;
        return s.wrs_to_name + " · " + days;
      },
      goal: function (s) {
        if (s.wrs_stage === "ready") return "Return the countersigned slip to " + s.wrs_origin_name + " from the map card.";
        return "Serve " + (s.wrs_kind_phrase || "the sealed writ") + " on " + s.wrs_who + " (" + s.wrs_trade + ") in " + s.wrs_to_name + ", then bring the return slip back to " + s.wrs_origin_name + ".";
      },
      active: function (s) { return (s.wrs_stage === "active" || s.wrs_stage === "ready") && Number(s.campaign_day) <= Number(s.wrs_until); }
    },
    {
      // Strayed stock & lost property (port_valen/radiant/hall_stray.txt): village-board recovery jobs ("active" on wild/road tile, "ready" to turn in at village map card).
      id: "hall_stray",
      title: function (s) { return "Lost & Strayed: " + (s.sts_title || "Village Search"); },
      giver: function (s) { return (s.sts_origin_name || "Village") + " Notice Board"; },
      place: function (s) {
        var left = Number(s.sts_until) - Number(s.campaign_day) + 1;
        var days = left === 1 ? "last day" : left + " days left";
        if (s.sts_stage === "ready") return s.sts_origin_name + " · turn in · " + days;
        return s.sts_to_name + " · " + days;
      },
      goal: function (s) {
        if (s.sts_stage === "ready") return "Return " + (s.sts_phrase || "what you recovered") + " to " + s.sts_origin_name + " from the map card.";
        return "Search " + s.sts_to_name + " for " + (s.sts_phrase || "the missing property") + " and bring it back to " + s.sts_origin_name + ".";
      },
      active: function (s) { return (s.sts_stage === "active" || s.sts_stage === "ready") && Number(s.campaign_day) <= Number(s.sts_until); }
    },
    {
      // Ambrose's Deep-Wood Order (port_valen/port_valen_middle_ward.txt, 2026-10-19): shadefern and acorn truffle from the Old Grove, brought in at one time. Not a Hall job. Every delivered order counts toward level progress (the user), and a seasonal repeat is gone when its season ends.
      id: "ambrose_order", title: "Ambrose's Deep-Wood Order",
      giver: "Master Ambrose, the Still-Room in Herb-Pounder Close",
      place: function (s) { return "Port Valen · Herb-Pounder Close" + (truthy(s.amb_repeat) ? " · this season only" : ""); },
      goal: function (s) { return "Bring him " + s.amb_need_fern + " shadefern and " + s.amb_need_truffle + " acorn truffle, cut clean and wrapped dry, all at one time."; },
      progress: function (s) { return [{ label: "Shadefern", have: Number(s.shadefern) || 0, need: Number(s.amb_need_fern) || 0 }, { label: "Acorn truffle", have: Number(s.acorn_truffle) || 0, need: Number(s.amb_need_truffle) || 0 }]; },
      clues: function (s) {
        var c = [];
        if (truthy(s.amb_q_where)) c.push("They grow in the deepest part of the Longshade, among the oldest trees.");
        if (truthy(s.amb_q_why)) c.push("He cannot buy them in the city.");
        return c;
      },
      active: function (s) { return s.amb_order_stage === "active" && (!truthy(s.amb_repeat) || Number(s.amb_order_season) === ambSeason(s)); }
    },
    {
      // Bark's quest (longshade/longshade_forest.txt, 2026-10-19; quest/Bark's Quest and the Burning Tree.md): taken from Bark in the Longshade, in progress until it is finished or the player walks away from the burning grove (lsf_bark_failed, which also clears lsf_bark_accepted). A finished or failed quest simply leaves the list.
      id: "bark_poisoned_water", title: "The Troubled Water",
      giver: "Bark, the old tree in the Longshade",
      place: "Longshade Forest · northwest of the Hazel Clearing",
      goal: function (s) {
        if (truthy(s.lsf_corruption_cleared)) return "Return to Bark in his glade.";
        if (truthy(s.lsf_grove_seen) && s.lsf_tree_state === "burning") return "Put out the burning oak in the grove.";
        if (truthy(s.lsf_grove_seen)) return "Find out what is poisoning the water.";
        return "Follow the stream northwest and find what is poisoning the water.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.lsf_corruption_found)) c.push("The pool at the head of the path is poisoned. Drinking it clouds the mind.");
        if (truthy(s.lsf_grove_seen)) c.push("At the end of the stream a great oak is burning, and two swarms of sprites are at war over it.");
        if (truthy(s.lsf_dubhar_felt)) c.push("Something in the grove was watching you.");
        return c;
      },
      active: function (s) { return truthy(s.lsf_bark_accepted) && !truthy(s.lsf_bark_failed) && !truthy(s.lsf_bark_reward); }
    },
    {
      // The Overdue Peddler (timbermouth/barleycross/overdue_peddler.txt, 2026-10-19): taken on a job board with the Contractor's Insignia, briefed and paid at the wife's cottage. No term. Counts toward the level-2 pool and on the insignia.
      id: "overdue_peddler", title: "Word of Aldis Pellam",
      giver: "Merel Pellam, the farm at the end of the Barleycross Lane",
      place: function (s) { return truthy(s.dg_seen_lsf_r12) ? "Barleycross · tell Merel Pellam what you found" : "Barleycross · the Pellam farm, end of the Lane"; },
      goal: function (s) { return truthy(s.dg_seen_lsf_r12) ? "Tell Merel Pellam what became of her husband." : "Learn what became of Aldis Pellam in the Longshade, and tell his wife."; },
      clues: function (s) {
        var c = [];
        if (truthy(s.peddler_met_wife)) c.push("Aldis farmed at the end of the Lane and gathered plants in the Longshade to sell in Port Valen. He went in alone.");
        if (truthy(s.peddler_lead_inn)) c.push("The woman at the Ashrun House saw him go into the forest at first light.");
        if (truthy(s.peddler_lead_odile)) c.push("Odile and Bram heard something scream near the middle of the forest.");
        if (truthy(s.lsf_camp_read)) c.push("A big cat wrecked a camp in the forest, and someone there fought back.");
        if (truthy(s.has_pellam_pouch)) c.push("You hold a leaf-stitched pouch from the camp.");
        if (truthy(s.dg_seen_lsf_r12)) c.push("You found him in a clearing.");
        if (truthy(s.lsf_dead_buried)) c.push("You buried him there, under stones.");
        return c;
      },
      active: function (s) { return s.peddler_stage === "active"; }
    },
    {
      // The End of the Lane (timbermouth/barleycross/pellam_farm_deal.txt, 2026-11-30; plan Resources & Quest/quests/pellam_farm_deal.md): Merel Pellam's farm is for sale after Word of Aldis Pellam; the player can buy a half share before the Timbermouth buyer returns (30 days from the first visit). Counts toward the level-up pool on pf_owned.
      id: "pellam_farm_deal", title: "The End of the Lane",
      giver: "Merel Pellam, the farm at the end of the Barleycross Lane",
      place: function (s) { return s.pf_stage === "agreed" ? "Barleycross · settle it at the Gathering Hall, by day" : "Barleycross · the Pellam farm, end of the Lane"; },
      goal: function (s) {
        var left = Math.max(0, (Number(s.pf_offer_day) || 0) + 30 - (Number(s.campaign_day) || 0));
        return s.pf_stage === "agreed"
          ? "Bring " + (truthy(s.bc_wenna_goodwill) ? "20" : "25") + " gold to the Hall and sign with Merel before the buyer returns (" + left + (left === 1 ? " day" : " days") + ")."
          : "Merel is selling the farm. A buyer returns for her answer in " + left + (left === 1 ? " day." : " days.");
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.pf_buyer_seen)) c.push("A buyer for a Timbermouth landholder has offered thirty gold for the whole farm.");
        c.push("Merel owes Wenna Hart for seed" + (truthy(s.bc_wenna_goodwill) ? ", but Wenna has let the debt go." : "."));
        if (truthy(s.pf_asked_needs)) c.push("The farm needs hands at harvest, a plough, a mended hedge and coin to last to harvest.");
        if (s.pf_stage === "agreed") c.push("Merel agreed to a half share: she works the land and you split the profit half each.");
        return c;
      },
      active: function (s) { return s.pf_stage === "offered" || s.pf_stage === "agreed"; }
    },
    {
      // The Clearing (timbermouth/barleycross/pellam_clearing.txt, 2026-12-02; plan Resources & Quest/quests/pellam_farm_phase6.md §6): Merel asks to be taken to Aldis's grave in the Longshade. Shown while she has asked and the trip is waiting.
      id: "pellam_clearing", title: "The Clearing",
      giver: "Merel Pellam, the farm at the end of the Barleycross Lane",
      place: "Barleycross · the Pellam farm, in the morning",
      goal: "Merel wants to stand once where Aldis lies, in the Trampled Clearing deep in the Longshade. Set out with her from the farm on a morning outside winter.",
      clues: function (s) { return ["It is about two days there and back, with a night's camp. Linnet will stay with a neighbour."]; },
      active: function (s) { return s.pf_clearing === "asked"; }
    },
    {
      // Harvest Home (timbermouth/barleycross/harvest_home.txt, 2026-12-02; plan Resources & Quest/quests/pellam_farm_phase6.md §9): shown from 20 Scorpio of the
      // first year the player is a partner in the farm until they have been to the festival once.
      id: "harvest_home", title: "Harvest Home",
      giver: "Merel Pellam, the farm at the end of the Barleycross Lane",
      place: function (s) { return "Barleycross · the common, at dusk"; },
      goal: function (s) { return "Barleycross holds its harvest feast on the common in the last nights of Scorpio, from the 26th. Merel says the whole Lane goes, and the farm has a share in it now."; },
      clues: function (s) { return ["A bonfire, the trestles out of the Hall, and a fiddler. Linnet has been talking about the pies for a month."]; },
      active: function (s) { return truthy(s.pf_owned) && Number(s.pf_hh_count) === 0 && s.calendar_month === "Scorpio" && Number(s.calendar_day) >= 20; }
    },
    {
      // Linnet Goes Missing (timbermouth/barleycross/pellam_linnet.txt, 2026-12-02; plan Resources & Quest/quests/pellam_farm_phase6.md §7): shown while the search is on the road,
      // and while the Lane found her first and she will not look at the player (pf_linnet "late") until she asks for her lesson.
      id: "pellam_linnet", title: "Linnet Goes Missing",
      giver: "Merel Pellam, the farm at the end of the Barleycross Lane",
      place: function (s) { return s.pf_linnet === "late" ? "Barleycross · the Pellam farm, by day" : "The Crossfield Road · toward the Longshade"; },
      goal: function (s) { return s.pf_linnet === "late" ? "The Lane brought Linnet home before you found her, and she won't look at you. Call at the farm by day when she has had time to come round." : "Linnet has set off alone for her father's grave in the Longshade. Find her on the road before she reaches the trees."; },
      clues: function (s) {
        var c = [];
        if (s.pf_linnet === "late") return c;
        c.push("She took her boots and the heel of the loaf, and Merel told her the whole road: up the Crossfield Road, past Timbermouth, to where the wagon tracks turn into the trees.");
        return c;
      },
      active: function (s) { return s.pf_linnet === "late" || (s.pf_linnet === "none" && Number(s.pf_ln_leg) > 0); }
    },
    {
      // The Boundary Stone (timbermouth/barleycross/pellam_boundary_stone.txt, 2026-11-30; plan Resources & Quest/quests/pellam_boundary_stone.md): Abner Ruddock's strip beside the Pellam farm, paper against custom, heard by Wenna Hart. Counts toward the level-up pool when won (bs_won).
      id: "pellam_boundary_stone", title: "The Boundary Stone",
      giver: "Merel Pellam, the farm at the end of the Barleycross Lane",
      place: function (s) {
        if (s.bs_stage === "told") return s.bc_aq_ending === "answered" ? "Barleycross · the Gathering Hall, by day" : "Barleycross · the Pellam farm";
        if (s.bs_stage === "won") return "Barleycross · the Gathering Hall, by day";
        return "Barleycross · the Gathering Hall and the Pellam farm";
      },
      goal: function (s) {
        if (s.bs_stage === "told") return "Ruddock's strip beside the farm has lain unsown four harvests. Merel wants to work it." + (s.bc_aq_ending === "answered" ? " Pay six gold into the village chest for it." : "");
        if (s.bs_stage === "won") return "Wenna ruled for the custom. Pay six gold into the village chest for the strip.";
        var left = Math.max(0, (Number(s.bs_hearing_day) || 0) - (Number(s.campaign_day) || 0));
        return left > 0
          ? "Wenna Hart hears the claim to Ruddock's strip in " + left + (left === 1 ? " day." : " days.")
          : "Wenna Hart will hear the claim to Ruddock's strip at the Gathering Hall, by day.";
      },
      clues: function (s) {
        var c = ["Barleycross custom: land left unsown three harvests running goes to whoever works it next."];
        if (truthy(s.met_osmund)) c.push("Osmund Tredge, clerk to Sefton Strickland of Timbermouth, says Abner Ruddock left the strip by paper to his nephew, who sold the claim to Strickland.");
        if (s.bs_stage === "disputed") c.push("Merel says nothing in the village is signed without a Hart looking over it. The old men by the pond remember who ploughed each strip.");
        if (truthy(s.bs_years)) c.push("Nothing has been sown on the strip in four harvests: the blackthorn on it has four rings.");
        if (truthy(s.bs_flaw)) c.push("The paper's witness, Corran Hart, died the winter before the paper was made.");
        if (truthy(s.bs_elders)) c.push("The old men by the pond will speak for the custom at the hearing.");
        return c;
      },
      active: function (s) { return s.bs_stage === "told" || s.bs_stage === "disputed" || (s.bs_stage === "won" && !s.bs_field); }
    },
    {
      // The Weight of the Road (alderford/whitefold/the_weight_of_the_road.txt): offered on a clear, wet morning when the Whitefold road wall collapses; the player offers their services to Edda Cale. Counts toward the level-2 pool only once a successful repair is carried through the Common's reckoning, and on the insignia.
      id: "weight_road", title: "The Weight of the Road",
      giver: "Edda Cale, Commonwarden of Whitefold",
      place: "Whitefold · the Limestone Cut road",
      clues: function (s) {
        var c = [];
        if (truthy(s.weight_road_hessa_reviewed)) c.push("Hessa says the wall had been left open since the thaw, and calls the heavy loads ordinary variation.");
        if (truthy(s.weight_road_hessa_evidence)) c.push("Hessa's notebook carries one extra block against cart after cart that the clean dispatch tally leaves out.");
        if (truthy(s.weight_road_nerin_reviewed)) c.push("Nerin says the quarry's spoil closed the high sheep track, so the upper flocks have come down the Cut road since the thaw.");
        if (truthy(s.weight_road_nerin_evidence)) c.push("The penned sheep carry quarry dust and ditch mud from three upper folds that never share a lane.");
        if (truthy(s.weight_road_perrin_evidence)) c.push("Perrin saw road crewmen wheel a handcart of the stone stacked beside the Cut road toward the lambing shelter, before Edda came in wanting stew for the crew.");
        if (truthy(s.weight_road_edda_evidence)) c.push("Edda admits she told the road crew to take the stacked stone for the lambing shelter, and meant the Common to replace it.");
        else if (["wall", "repair", "reckoning"].indexOf(s.weight_road_quest_stage) >= 0) c.push("The Common's road papers record the wall's winter opening and the stone stacked beside it, but not what became of that stone.");
        if (truthy(s.weight_road_read_ditch)) c.push("The drain's uphill mouth was packed to the top with mud, dung and wool.");
        if (truthy(s.weight_road_read_courses)) c.push("The rows around the drain were laid short, with no long stones reaching back to hold the face.");
        if (truthy(s.weight_road_read_fill)) c.push("The road fill was soaked through, and the loaded carts' ruts ran deepest right over the drain.");
        if (truthy(s.weight_road_failure_chain_known)) c.push("No one thing brought the wall down: loose rows, a fouled drain, soaked fill and a heavy cart together did.");
        if (truthy(s.weight_road_contract_seen)) c.push("The weir order: sixty squared blocks due at the Factor's Hall nine days from then, or Whitefold pays thirty silver marks and the cost of buying the stone elsewhere.");
        return c;
      },
      goal: function (s) {
        var g = {
          emergency: "Save what you can at the broken wall on the Limestone Cut road.",
          investigation: "Gather the accounts of Whitefold's people and bring them back to Edda Cale.",
          wall: "Read what the broken wall shows and prepare for the repair.",
          repair: "Choose what Whitefold gives up to repair the road.",
          reckoning: "Attend the Common's meeting at the Fleecefold."
        };
        return g[s.weight_road_quest_stage] || "";
      },
      active: function (s) { return ["emergency", "investigation", "wall", "repair", "reckoning"].indexOf(s.weight_road_quest_stage) >= 0; }
    },
    {
      // Personal-use adaptation, built one chapter at a time under Langston/. Chapter 1 ends with Tomlin as the first lead.
      id: "wolves_of_langston", title: "The Wolves of Langston",
      giver: "Mayor Tanya Anathram, Langston meeting hall",
      place: "Langston",
      goal: function (s) {
        if (s.wol_quest_stage === "asked" || s.wol_quest_stage === "offered") return "Call on Mayor Anathram at Langston Hall during the day and hear her terms.";
        if (truthy(s.wol_chapter_6_complete)) return truthy(s.wol_ep_seen) ? "The contract is finished." : "The contract is finished. The mayor and Roi have an account of what followed whenever you call at Langston Hall.";
        if (truthy(s.wol_ch6_solaine_cured)) return "Return to the town hall with the mayor and Roi. Solaine's curse is broken.";
        if (["chase", "courtyard", "temple", "chamber", "lair", "talk", "fight", "yield"].indexOf(String(s.wol_chapter_6_checkpoint)) >= 0) return "Stop Solaine beneath the True Sun temple. The Silverstar can break her curse.";
        if (["square", "evidence", "transform"].indexOf(String(s.wol_chapter_6_checkpoint)) >= 0) return "Make your accusation in the town square.";
        if (truthy(s.wol_ch6_ready)) return "Tell Mayor Anathram at Langston Hall when you are ready to make the accusation. Prepare first: the Cord & Kettle is the last shop before the town gathers.";
        if (truthy(s.wol_ch6_summoned)) return "Tell Mayor Anathram at Langston Hall when you are ready to make the accusation.";
        if (truthy(s.wol_chapter_5_complete)) return "Wait for word from Mayor Anathram; Langston's hub will bring it once a new day begins, and she may be waiting at the Pickled Hen.";
        if (truthy(s.wol_ch5_corpse_fought)) return "Tell Mayor Anathram that Maybelline's body rose in the True Sun cemetery.";
        if (truthy(s.wol_ch5_letter_shown)) return "Examine Maybelline's body in the mausoleum of the True Sun temple's cemetery. Solaine has given way.";
        if (truthy(s.wol_ch4_letter_read)) return "Visit Langston's chapel and examine Maybelline's body before the burial. Solaine expects you; show the mayor's letter if there is any trouble.";
        if (truthy(s.wol_chapter_4_complete)) return "Wait for word from Mayor Anathram; Langston's hub will bring it once a new day begins.";
        if (truthy(s.wol_ch4_warrant_found)) return "Take the warrant from the bandit camp to Mayor Anathram.";
        if (truthy(s.wol_ch4_map_given)) return "Search the woods west of Langston for the bandit camp the mayor circled on your map.";
        if (truthy(s.wol_ch3_note_read) || truthy(s.wol_hall_called)) return "Call at Langston Hall: the mayor has sent word of a new lead.";
        if (truthy(s.wol_roi_cured)) return "Return to Langston; the mayor may have word for you.";
        if (truthy(s.wol_polypox_recipe)) return "Bring Roi Sunderhammer sage, hornwort and wolfsbane so he can brew his cure, from the woods with him or from Tomlin in Langston.";
        if (Number(s.wol_chapter) === 3) return "Follow the track southwest of Langston into the druid's grove and speak with Roi Sunderhammer.";
        if (Number(s.wol_chapter) === 2) return "Speak with Tomlin at his herb garden on the western edge of Langston.";
        return "Find what killed Maybelline inside Langston's wall.";
      },
      // In the order the player meets them (chapter by chapter), so the quest card's "Latest" and the Quest Journal's timeline end on the newest finding.
      clues: function (s) {
        var c = [];
        if (truthy(s.wol_tomlin_crowd_hint)) c.push("Several townspeople treat Tomlin's attention as something contested, even during Maybelline's funeral.");
        if (truthy(s.wol_tomlin_relief_hint)) c.push("Tomlin's grief looked genuine, but relief showed through it for a moment.");
        if (truthy(s.wol_roi_change_seen)) c.push("Roi's face briefly took on canine features when he sneezed.");
        if (truthy(s.wol_roi_magic_suspected)) c.push("Roi's druidic shape is answering an illness or curse without his consent.");
        if (truthy(s.wol_wolf_hair_found)) c.push("The coarse hair you found on the track crumbled into a shimmer like light on moving water.");
        if (s.wol_wolf_choice === "called_out") c.push("Something huge snarled \"He's mine!\" from the bank above the track to Roi's grove.");
        if (truthy(s.wol_roi_cured)) c.push("Roi Sunderhammer, the druid of the grove, was shifting into a wolf against his will: polypox, a shapechangers' disease. Tea of sage, hornwort and wolfsbane cured it.");
        if (truthy(s.wol_roi_sick_new_moon)) c.push("Roi first felt unwell around the new moon, two weeks before the full moon of Maybelline's death.");
        if (truthy(s.wol_roi_claw_not_scrapling)) c.push("Roi says Maybelline was mauled by beasts much larger than a scrapling.");
        if (truthy(s.wol_roi_night_gap)) c.push("Roi honestly cannot remember where he was the night Maybelline died.");
        if (truthy(s.wol_ch4_map_given)) c.push("Mayor Anathram sent you after two strangers blamed for missing livestock and valuables. She thinks they may be tied to Maybelline's death.");
        if (truthy(s.wol_ch4_nymph_herb_man)) c.push("A nymph in the western woods says a handsome man from the town gathers herbs there and watches her \"like prey\".");
        if (truthy(s.wol_ch4_nymph_asked_strange)) c.push("The trees have reported some strange creature wandering the land. They use the words \"beast\" and \"person\" for it interchangeably.");
        if (truthy(s.wol_ch4_unrelated_known)) c.push("Nothing about Maybelline's death fits two strangers on the road, and the mayor knows it.");
        if (s.wol_ch4_bandits_outcome) c.push("Mayor Anathram is the Wolf of the Road, an outlaw once wanted for killing a constable at Iron Gap. Two of her old band, Horace and Titch, tried to blackmail her at her house.");
        if (truthy(s.wol_ch4_warrant_found)) c.push("The bandits' camp held a Iron Gap warrant for the Wolf of the Road, wanted for killing a constable: three gold crowns for her whereabouts and thirty for her capture, dead or alive.");
        if (truthy(s.wol_ch4_letter_read)) c.push("Mayor Anathram wrote that Maybelline will be buried soon, and that Solaine of the Church of the True Sun has been told to expect you at the chapel.");
        if (s.wol_ch5_tome_state === "read") c.push("A black tome in Solaine's library, Turning from the Light, covers turning from a sun deity, infernal pacts, autopsies and making undead servants. A scrap marking one page reads \"This one.\" and shows how to destroy zombies, ghouls and vampires.");
        if (s.wol_ch5_tome_state === "pictures") c.push("A black tome in Solaine's library has illustrations of dark moon symbols, cruel tools and animated corpses; a scrap reading \"This one.\" marks the page on the walking dead.");
        if (truthy(s.wol_ch5_letter_granted)) c.push("A letter to Tomlin, hidden in Solaine's Compendium of Curses on the page for lycanthropy, tells of a changed woman whose darkness will not forgive \"her\". It stops mid-sentence.");
        if (truthy(s.wol_ch5_door_scratched)) c.push("The latch on Solaine's door is scratched and bent, as if by claws or tools in an unpracticed strong hand.");
        if (truthy(s.wol_ch5_wardrobe_seen)) c.push("One of Solaine's robes has been torn at the seams and restitched.");
        if (truthy(s.wol_ch5_ribbon_granted)) c.push("A blood-stained lavender silk ribbon lay behind the wardrobe in Solaine's room, with little dust on it.");
        if (truthy(s.wol_ch5_vestments_granted)) c.push("Burnt holy vestments, restitched and spotted with blood, were in the temple kitchen's stove.");
        if (truthy(s.wol_ch5_larder_done)) c.push("The temple larder holds fresh raw meat with small, ragged bite marks.");
        if (truthy(s.wol_ch5_tapestry_lore)) c.push("The temple's tapestries show an ancient order of sun worshippers who raised the tower to hold back undead; as long as one of them stays present and dedicated to the light, the area is sanctified and the dead stay in their graves.");
        if (truthy(s.wol_ch5_indent_amulet)) c.push("A sunburst-shaped indent in the rotunda floor fits an amulet like the one Solaine wore at the funeral. Pressing it flashes with radiant magic and then seals; it needs a key or object.");
        if (truthy(s.wol_ch5_asked_tomlin)) c.push("Solaine and Tomlin were lovers; she returned from a pilgrimage to find him betrothed to Maybelline.");
        if (truthy(s.wol_ch5_asked_temple)) c.push("Solaine says the temple's consecration, kept by one member of the Order of Radiant Light at a time, keeps Langston's dead in their graves. Roi is its counterpart in the wood.");
        if (truthy(s.wol_ch5_grave_seen)) c.push("A grave in the True Sun cemetery was dug open in great haste, or by some huge beast, and left with its shrouded body exposed.");
        if (truthy(s.wol_ch5_marks_seen)) c.push("Maybelline's body was mauled by something larger than most forest beasts: broad, deep claw marks, crisscrossed in a rage.");
        if (truthy(s.wol_ch5_daisies_seen)) c.push("The bouquet in Maybelline's hands was daisies tagged \"Rest well, Maybelline\" in Tomlin's careful hand, crushed as if squeezed too tight.");
        if (truthy(s.wol_ch5_corpse_fought)) c.push("Maybelline's body rose in the mausoleum and attacked. It had to be destroyed a second time. Solaine says this cannot happen while one of the Order of Radiant Light keeps the temple.");
        if (truthy(s.wol_ch5_corpse_fought) && truthy(s.wol_chapter_5_complete)) c.push("Mayor Anathram ordered the militia to guard the graveyard after dark and had a proclamation posted announcing the accusation of Maybelline's murderer.");
        if (truthy(s.wol_solaine_hymn_wrong)) c.push("The hymn Solaine attributed to the Book of Passing is not in that book.");
        if (truthy(s.wol_solaine_tomlin_hint)) c.push("Solaine and Tomlin concealed a familiarity older than the funeral.");
        if (truthy(s.wol_mayor_history_wrong)) c.push("Mayor Anathram's account of the Battle of Iron Gap contains serious errors.");
        if (truthy(s.wol_mayor_dog_trained)) c.push("Buttercup is a trained attack and guard dog, not merely an obedient pet.");
        return c;
      },
      // "asked": the mayor asked the player to call at her office; "offered": she briefed them and they declined for now; "active": the contract is taken
      active: function (s) { return s.wol_quest_stage === "active" || s.wol_quest_stage === "asked" || s.wol_quest_stage === "offered"; }
    },
    {
      id: "hale_ring",
      title: function (s) { return (truthy(s.hale_ring_cassia_spoken) || truthy(s.hale_ring_oswin_spoken)) ? "Ressa Hale's Ring" : "A Ring on the River Road"; },
      giver: function (s) { return truthy(s.hale_ring_cassia_spoken) ? "Cassia Rell, the Bright Setting" : "A ring found on the River Road"; },
      place: function (s) { return (truthy(s.hale_ring_cassia_spoken) || truthy(s.hale_ring_oswin_spoken)) ? "Timbermouth · the Split Pine" : "The River Road"; },
      goal: function (s) { return (truthy(s.hale_ring_cassia_spoken) || truthy(s.hale_ring_oswin_spoken)) ? "Return Ressa Hale's ring to her at the Split Pine in Timbermouth." : "Find out who R. H. is. A jeweller might know the work."; },
      clues: function (s) {
        var c = ["The inside of the gold band is engraved R. H."];
        if (truthy(s.hale_ring_cut_known)) c.push("Its small diamond has an unusually deliberate cut, not common market work.");
        if (truthy(s.hale_ring_cassia_spoken)) c.push("Cassia Rell says the ring belongs to Ressa Hale of the Split Pine. It was made from her parents' old jewellery.");
        if (truthy(s.hale_ring_oswin_spoken)) c.push("Oswin Hale recognizes the old seam in the ring and says Ressa lost it on their last freight run together.");
        return c;
      },
      active: function (s) { return truthy(s.has_ressa_hale_ring) && (s.hale_ring_stage === "found" || s.hale_ring_stage === "owner_known"); }
    },
    {
      id: "greybank_pan",
      title: "A Frying Pan, Spick and Span",
      place: "Greybank Rise",
      giver: function (s) {
        return truthy(s.met_agnes_fenwick) ? "Agnes Fenwick, riverside cottage" : "An elderly cottager by the Grey River";
      },
      goal: function (s) {
        var who = truthy(s.met_agnes_fenwick) ? "Agnes Fenwick" : "the cottager";
        return truthy(s.gbp_found_pan) ? "Bring the skillet back to " + who + " outside." : "Get inside the locked cottage by the Grey River and recover " + (truthy(s.met_agnes_fenwick) ? "Agnes Fenwick's" : "the woman's") + " skillet.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.gbp_clue_body)) c.push("A dead man in a muddy coat lies behind the table, his throat cut, with worn riding heels, a silver ring, and an untouched coin purse.");
        if (truthy(s.gbp_clue_papers)) c.push("Burned parchment and scorched red sealing wax sit in the cold grate.");
        if (truthy(s.gbp_found_pan)) c.push("The frying pan's base has been scrubbed clean of soot beside a bowl of dark water.");
        if (truthy(s.gbp_deduced_soot)) c.push("The dead man was a courier whose dispatches were burned; someone scrubbed soot from the pan afterward to mix makeshift ink or wash away evidence.");
        return c;
      },
      active: function (s) { return s.gbp_stage === "active"; }
    },
    {
      id: "ashrun_forge",
      title: "Sparks in the Holt",
      place: "Ashrun Holt",
      giver: "Durgan, the burnt smithy",
      goal: function (s) {
        var st = Number(s.ahf_stage) || 0;
        if (st === 1) return "Speak with Durgan at the burnt smithy off Ashrun Holt's work track and inspect the ruin.";
        if (st === 2) return "Follow the footprints downhill from the burnt smithy toward the Ashrun bridge.";
        if (st === 3) return "Follow the blood trail from the Ashrun bridge into the village cabins.";
        if (st === 4) return "Return to Durgan at the burnt smithy.";
        return "Find who burned down Durgan's smithy in Ashrun Holt.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.ahf_clue_torch)) c.push("A charred pine knot soaked in resin was thrown onto the bark roof.");
        if (truthy(s.ahf_clue_tracks)) c.push("Heavy footprints lead downhill from the woodpile toward the Ashrun bridge.");
        if (truthy(s.ahf_clue_boot)) c.push("A snapped leather boot and three deep claw grooves mark the clay bank beneath the bridge, with blood leading back to the cabins.");
        if (truthy(s.ahf_lacedon_cleared)) c.push("The lacedons lurking beneath the haulers' bridge have been put down.");
        return c;
      },
      active: function (s) { var st = Number(s.ahf_stage) || 0; return st >= 1 && st < 5; }
    },
    {
      id: "fallowmere_bell",
      title: "The Bell in the Beans",
      place: "Fallowmere",
      giver: function (s) {
        if (s.fm_bell_first === "board" || truthy(s.fm_bell_contract)) {
          return truthy(s.fm_know_head) ? "Aubrey Fenn, the Village Head's Hall" : "The Village Head's Hall";
        }
        return truthy(s.met_piers_weller) ? "Piers Weller, The Grey Gander" : "A ploughman at The Grey Gander";
      },
      goal: function (s) {
        var st = Number(s.fm_bell_stage) || 0;
        var head = truthy(s.fm_know_head) ? "Aubrey Fenn" : "the village head";
        if (st === 2) {
          return "Report back to " + head + " at Fallowmere's Village Head's Hall.";
        }
        return "Go out to Fallowmere's western bean strip after sundown and deal with what rose by the hawthorn hedge (or gather leads in the village first).";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.met_piers_weller)) {
          c.push("Piers Weller's plough hooked an old iron helmet and a cracked bronze bell beside the west thorn hedge; after dark, a figure in rusted mail stood up out of the ditch.");
        }
        if (truthy(s.fm_bell_clue_bell)) {
          c.push("The cracked bronze bell carries the closed-doorway mark of Veyra the Dawn-Warden, buried to hold a hasty war grave quiet. Inside the helmet rim is a Meridian three-headed hawk and the scratched name E. Crowe, 4th.");
        }
        if (truthy(s.fm_bell_clue_orders)) {
          c.push("Aubrey Fenn's thirty-year-old parish roll marks that corner as the Pikeman's Bank, where a wounded Meridian corporal held the west hedge during the Broken Crown War waiting on a relief cart that never returned.");
        }
        if (truthy(s.fm_bell_clue_ione)) {
          c.push("Ione Brackett warned that old war dead do not yield to threats; a hard strike or blessed water can put them down, and the bank by the big thorn root gives firm footing.");
        }
        if (truthy(s.fm_bell_clue_tube)) {
          c.push("A brass dispatch tube under the hedge roots holds a faded Meridian order: Corporal Edmon Crowe, Fourth Banner, to hold the west hedge line until properly relieved.");
        }
        if (truthy(s.fm_bell_prep_ground)) {
          c.push("A dry root bank along the hawthorn hedge gives solid footing and cover clear of the muddy bean furrows.");
        }
        return c;
      },
      active: function (s) {
        var st = Number(s.fm_bell_stage) || 0;
        return st >= 1 && st < 5;
      }
    },
    {
      id: "barolo_sour_casks",
      title: "The Sour Casks",
      place: "Barolo",
      giver: function (s) {
        return (truthy(s.met_margot_durnell) || truthy(s.ba_know_margot)) ? "Margot Durnell, Durnell Yard" : "House Durnell (Contract Board)";
      },
      goal: function (s) {
        var st = Number(s.ba_sc_stage) || 0;
        if (st === 1) return "Follow the cart road off Barolo's Vineyard Roads to Durnell Yard.";
        if (st === 2) return "Gather leads in Barolo or watch for the night handoff along the broad lane at dusk or night.";
        if (st === 3) return "Report back to Margot Durnell at Durnell Yard.";
        return "Find out why House Durnell's reserve wine casks are turning to vinegar.";
      },
      clues: function (s) {
        var c = [];
        if (Number(s.ba_sc_stage) >= 2) c.push("Four of House Durnell's ten reserve barrels have turned to sharp vinegar before the wine goes to Langston.");
        if (truthy(s.ba_sc_clue_swap) && !truthy(s.ba_sc_clue_cat)) c.push("The spoiled liquid is thin, watered vinegar. Someone drained the good reserve wine out and topped the barrels up for weight.");
        if (truthy(s.ba_sc_clue_cat)) c.push("The cellar cat saw a yard hand open the back door after dark for a carter. Two small barrels went out and sharp-smelling vinegar went back in.");
        else if (truthy(s.ba_sc_clue_inside)) c.push("Fresh beeswax hides pry marks on the plugs, and chalk dust on the inside bolt shows someone opened the back cellar door from within after dark.");
        if (truthy(s.ba_sc_lead_giles)) c.push("Odalie Hollowell says Durnell's cellar hand, Giles Stroud, paid off heavy Red Stave dice debts three nights ago, while a Langston buyer parked an empty cart behind her yard.");
        if (truthy(s.ba_sc_lead_buyer)) c.push("A Barolo Market seller saw a Durnell yard hand buy two jugs of cheap sour vinegar and four oak plugs, while a Langston buyer's cart waited off the broad lane after dusk.");
        if (truthy(s.ba_sc_clue_handoff)) c.push("Narrow handcart tracks lead from Durnell's back cellar door to a walled stone tool hut fifty paces down the broad vineyard lane.");
        return c;
      },
      active: function (s) {
        var st = Number(s.ba_sc_stage) || 0;
        return st >= 1 && st < 4;
      }
    },
    {
      id: "barolo_false_mark",
      title: "The False Mark",
      place: "Barolo",
      giver: function (s) {
        return s.ba_fm_patron === "hobart" ? "Hobart Thring, the Village Head's Hall" : "Cellan Durnell, Durnell Yard";
      },
      goal: function (s) {
        var st = Number(s.ba_fm_stage) || 0;
        if (st === 0 && s.ba_fm_patron === "hobart") return "Give Hobart Thring your answer at the Village Head's Hall before dusk.";
        if (st === 0) return "Give Cellan Durnell your answer at Durnell Yard before dusk.";
        if (st === 1) return "Ask around Barolo, then ride out for the stone bridge on the Langston road at dusk.";
        if (st === 2) return "Get past Lester Pym's crew at the stone bridge on the Langston road.";
        if (st === 3) return "Take the forged branding iron and Pym's buying book from the old wine barn.";
        return "Stop Lester Pym selling forged House Durnell barrels in Langston.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.ba_fm_saw_barrel)) c.push("A Langston taproom keeper poured out a barrel at Barolo Market with House Durnell's mark burned into it, shouting the name of the buyer who sold it: Lester Pym.");
        if (truthy(s.ba_fm_knows_loan)) c.push("Cellan Durnell borrowed twenty silver for the south strip beside House Veyre's wall. If his wagons miss the Langston delivery, he sells two wagon teams to cover it.");
        if (truthy(s.ba_fm_prep_tracks)) c.push("Whoever cut Durnell's harness knew draught tackle, and the horse's shoes were packed with red clay, not Barolo's pale chalk.");
        if (truthy(s.ba_fm_knows_flaw)) c.push("The forged brand slipped on the upper vine leaf, leaving a small triangular nick no real Durnell barrel carries.");
        if (truthy(s.ba_fm_kestner_named)) c.push("Odalie Hollowell saw Pym drinking with Derrick Kestner, a bruiser from Langston's wagon lanes who won't hold the bridge past dawn without silver in hand.");
        else if (truthy(s.ba_fm_knows_kestner_debt)) c.push("Giles Stroud says Pym pays his road hands in paper debt slips, due only after the Dunmow buyer opens her purse.");
        return c;
      },
      active: function (s) {
        if (truthy(s.ba_fm_finished)) return false;
        var st = Number(s.ba_fm_stage) || 0;
        return st >= 1 || (s.ba_fm_patron !== "none" && s.ba_fm_patron !== undefined && s.ba_fm_patron !== "" && !truthy(s.ba_fm_declined));
      }
    },
    {
      id: "barolo_last_wagon_home",
      title: "The Last Wagon Home",
      place: "Barolo",
      giver: "Margot Durnell, Durnell Yard",
      goal: function (s) {
        var st = Number(s.ba_lw_stage) || 0;
        if (st === 1) return "Follow Ewart's dog up the quarry track with Margot.";
        if (st === 2) return "Help Margot free the mules and secure the wagon.";
        if (st === 3) return "Free Ewart's foot from beneath the axle.";
        if (st === 4) return "Bring Ewart back to Durnell Yard.";
        return "Find out what happened to the last wagon due back at Durnell Yard.";
      },
      clues: function (s) {
        var c = ["Ewart Renshaw drove the last of Margot's three wagons out of the vineyard. The other two got back an hour before his dog came home alone."];
        if (Number(s.ba_lw_stage) >= 2) c.push("His wagon is stuck under a chalk arch in the old quarry, with his foot under the axle.");
        return c;
      },
      active: function (s) { var st = Number(s.ba_lw_stage) || 0; return st >= 1 && st < 5; }
    },
    {
      id: "barolo_a_wedding_in_barolo",
      title: "A Wedding in Barolo",
      place: "Barolo",
      giver: "Kitto Merriden, Belward House",
      goal: function (s) {
        if (Number(s.ba_aw_step) === 3) return "Help Kitto ask his father to stay for supper.";
        if (Number(s.ba_aw_step) === 2) return "Help Kitto get a moment alone with his father.";
        return "Help Edlyn and Kitto put the family table back in order.";
      },
      clues: function (s) {
        var c = ["Kitto wanted his father beside him at his wedding supper. Godfrey saw his name at the far end of the table."];
        if (Number(s.ba_aw_step) >= 2) c.push("Edlyn's mother moved the place cards to give the couple time to eat.");
        if (Number(s.ba_aw_step) === 3) c.push("Godfrey asked Aldwin for a lift home after the vows.");
        return c;
      },
      active: function (s) { return s.ba_aw_favour === "helping"; }
    },
    {
      id: "barolo_a_yard_of_our_own",
      title: "A Yard of Our Own",
      place: "Barolo",
      giver: "Margot Durnell, Durnell Yard",
      goal: function (s) {
        switch (Number(s.ba_yo_stage)) {
          case 1: return "Meet Margot on the Vineyard Roads between 08:00 and 15:30 to inspect Merriden's Freight Yard.";
          case 2: return "Meet Margot and the growers at Barolo Market between 08:00 and 15:00.";
          case 3: return "Go to Durnell Yard and agree with Margot how you'll run the business.";
          case 4: return "Bring 50 Gold Crowns to Hobart's study in the Village Head's Hall between 10:00 and noon on a working day.";
        }
      },
      clues: function (s) {
        var c = ["Three growers need a wagon to Hartwell. Margot reckons fifty gold would buy Aldwin's yard and get it running."];
        if (Number(s.ba_yo_stage) >= 2) c.push("Aldwin wants to keep his home, garden and access to the road and well for life.");
        if (Number(s.ba_yo_stage) >= 3) c.push("The return load of oil makes the weekly run profitable.");
        if (Number(s.ba_yo_stage) >= 4) c.push("Margot will manage the business for thirty percent of the profit. Hobart needs time to send for both of them.");
        return c;
      },
      active: function (s) { return Number(s.ba_yo_stage) >= 1 && Number(s.ba_yo_stage) <= 4; }
    },
    {
      id: "broadmead_mare",
      title: "The Mare on the Down",
      place: "Broadmead",
      giver: "Knight-Sergeant Dagny Marren, the Remount Yard",
      goal: function (s) {
        var st = Number(s.bm_mare_stage) || 0;
        if (st === 1) return "Report to the Remount Yard gate across Broadmead's stream.";
        if (st === 2) return "Search the stream crossing and the hills behind Broadmead for the missing spotted mare.";
        if (st === 3) return "Check the shepherds' fold on the down for word of the mare.";
        if (st === 4) return "Recover the mare from the commons pound and bring her back to the Remount Yard.";
        return "Find the missing spotted mare and bring her back unharmed to Broadmead's Remount Yard.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.bm_mare_prep_groom)) c.push("Myles Buckman lost the mare at the stream crossing when a loose wooden pen fence spooked her; she bolted upslope toward the hills.");
        if (truthy(s.bm_mare_prep_shoe)) c.push("Every shoe forged at the Remount Yard carries a small crescent notch at the toe.");
        if (truthy(s.bm_mare_has_halter)) c.push("You took a spare rope halter from the yard's saddle room.");
        if (truthy(s.bm_mare_clue_led)) c.push("Someone led the spotted mare upslope on foot rather than letting her run loose.");
        if (truthy(s.bm_mare_clue_calm)) c.push("You picked up how the mare reacts when spooked, making her easier to steady.");
        if (Number(s.bm_mare_stage) >= 4) c.push("A commons shepherd called Thistle penned the mare in the stone commons pound up the ridge.");
        if (truthy(s.bm_mare_clue_grievance)) c.push("Thistle is holding her under old grazing custom to make the yard recognize the commons' rights.");
        return c;
      },
      active: function (s) { var st = Number(s.bm_mare_stage) || 0; return st >= 1 && st < 5; }
    },
    {
      id: "palmcote_short_weight",
      title: "Short Weight",
      place: "Palmcote",
      giver: function (s) {
        return truthy(s.met_lina_verner) ? "Lina Verner, Palmcote" : "A runaway picker on Palmcote's lane";
      },
      goal: function (s) {
        if (Number(s.pc_sw_stage) === 1) return "Get the runaway picker clear of the estate patrol by the stone well.";
        if (Number(s.pc_sw_stage) === 2) {
          var where = s.pc_sw_shelter === "room" ? "your room at The Green Branch" : "the lower terrace drying shed";
          return "Return to Lina Verner in " + where + " and decide how to deal with Bailiff Kelm and the rigged weights.";
        }
        return "See the matter of Bailiff Kelm and House Ferrand's scale weights through in Palmcote.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.pc_sw_saw_yard)) c.push("At the olive yard, House Ferrand's bailiff declared a full basket twelve pounds short and ordered the picker up to the pressing house at dusk.");
        if (truthy(s.pc_sw_noticed_weight)) c.push("The bailiff's brass scale weight landed with a dead, heavy thud, heavier than honest brass of its size.");
        if (truthy(s.met_lina_verner)) c.push("Lina Verner fled Bailiff Kelm's pressing house with his three brass weights and four silver marks; Kelm still holds the debt note he made her sick mother Berta sign for the back rent.");
        if (truthy(s.pc_sw_proof_verified)) c.push("The brass weights are bored hollow and packed with lead shot under dark wax, cheating the pickers, the big house and the Viscountess's cut.");
        if (truthy(s.pc_sw_knows_layout)) c.push("The pressing house sits below the manor's outer wall with a low shutter over the oil chute at the back, held by an iron pin.");
        if (!truthy(s.pc_sw_patrol_alive)) c.push("Kelm's two yard hands and estate hound were killed during the chase in the lane.");
        return c;
      },
      active: function (s) {
        var st = Number(s.pc_sw_stage) || 0;
        return st >= 1 && st < 5;
      }
    },
    {
      id: "oxworth_horn_hide",
      title: "Horn & Hide",
      place: "Oxworth",
      giver: function (s) {
        return truthy(s.met_daven_marsh) ? "Daven Marsh, The Yoke & Horn" : "A cattle buyer at The Yoke & Horn";
      },
      goal: function (s) {
        if (truthy(s.ox_hh_book_read)) {
          if (truthy(s.ox_hh_daven_dead)) return "Bring Daven Marsh's double tax books to Bram Tallow at the Village Head's Hall.";
          return "Decide what to do with Daven Marsh's double tax books: bring them to Bram Tallow, or confront Marsh at The Yoke & Horn.";
        }
        if (truthy(s.ox_hh_has_bag)) return "Bring the trophy and saddlebag back to Daven Marsh at The Yoke & Horn.";
        return "Track down the beast in the south sinkholes outside Oxworth and recover Daven Marsh's saddlebag.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.ox_hh_vera_met_tip)) c.push("Vera Marsh warned you that her husband has two tax books inside his locked saddlebag, charging Oxworth herders double as foreign stock, and invited you to her upstairs room at night while he throws dice below.");
        if (truthy(s.ox_hh_prep_bram)) c.push("Bram Tallow says the south pasture sits over collapsed limestone pits; armored burrowers there feel heavy footsteps through the dirt and spit burning bile.");
        if (truthy(s.ox_hh_prep_tracks)) c.push("Acid burns and wide scrape tracks show a ten-foot burrowing beast waiting beneath the cracked rock ledge.");
        if (truthy(s.ox_hh_vera_bedded)) c.push("You spent a night with Vera Marsh in Daven's own upstairs room while he threw bone dice below.");
        if (truthy(s.ox_hh_beast_dead)) c.push("You killed the giant burrower in the south sinkholes and took one of its hooked front jaws as proof.");
        if (truthy(s.ox_hh_book_read)) c.push("Marsh's saddlebag holds two tax books showing he pocketed over forty silver marks by marking local Oxworth herds as foreign stock.");
        if (truthy(s.ox_hh_daven_dead)) c.push("Daven Marsh died fighting in the cart yard behind The Yoke & Horn.");
        return c;
      },
      active: function (s) {
        var st = Number(s.ox_hh_stage) || 0;
        return st >= 2 && st < 5;
      }
    },
    {
      id: "millstow_tar_and_teeth",
      title: "Tar & Teeth",
      place: "Millstow",
      giver: function (s) {
        return truthy(s.met_orik) ? "Orik, the Lake Landing" : "Millstow's lakeside rumors";
      },
      goal: function (s) {
        var st = Number(s.ml_tt_stage) || 0;
        if (st === 1) return "Follow the reedy shore track south of Millstow to the old flooded boathouse, or gather local prep from Orik, Willem, and Merrit.";
        if (st === 2) return "Clear the Lake Jaw from the southern cove and decide how to deal with Sabine Kess's smuggling crew.";
        return "Finish matters in Millstow's southern cove.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.ml_tt_prep_orik)) c.push("Orik identified the hull-gouging predator as a twelve-foot Lake Jaw that hates burning pine-pitch smoke, and gave you a tar-soaked pitch bundle.");
        if (truthy(s.ml_tt_prep_willem)) c.push("Willem learned the smugglers' lantern signal: two low blinks through green glass, pause, then two more.");
        if (truthy(s.ml_tt_prep_merrit)) c.push("Merrit confirmed Hartwell posted a 3-silver seizure bonus on top of Millstow's 7-silver pool if the Dunmow contraband crates are turned in intact.");
        if (truthy(s.met_sabine_kess)) c.push("Dunmow quartermaster Sabine Kess and her crew stole Orik's oak planks to patch their black-tarred skiff, but the Lake Jaw trapped them inside the southern cove.");
        if (truthy(s.ml_tt_sabine_bedded)) c.push("During a quiet hour in the loft, Sabine Kess let slip that her strongbox key sits under a loose floorboard beside the chest.");
        if (truthy(s.ml_tt_pier_oil)) c.push("Sabine mentioned a cask of cheap lamp-oil lashed to the third piling on the lower pier.");
        if (truthy(s.ml_tt_beast_dead)) c.push("You killed the Lake Jaw in the southern cove and took a foot-long serrated fang as proof.");
        return c;
      },
      active: function (s) {
        var st = Number(s.ml_tt_stage) || 0;
        return st >= 1 && st < 5;
      }
    },
    {
      id: "hartwell_one_door_too_many",
      title: "One Door Too Many",
      place: "Hartwell",
      giver: function (s) {
        return truthy(s.met_osbert) ? "Osbert Waddon, the oil storehouse" : "Hartwell Hall Contract Board";
      },
      goal: function (s) {
        var st = String(s.ht_od_stage || "");
        if (st === "lead" || st === "terms") {
          return truthy(s.met_osbert)
            ? "Return to Osbert Waddon's oil storehouse off Hartwell's climbing street during working hours if you decide to take the cellar contract."
            : "Visit the oil storehouse with the blue loading doors off Hartwell's climbing street during working hours.";
        }
        if (st === "active" || st === "doors") return "Investigate the two identical cellar doors beyond the barred gate and find out what attacked Ellis.";
        if (st === "proof") return "Look into the brass bowl marked with a running hare before heading back down to clear the cellar.";
        if (st === "clear") {
          return (s.ht_od_fate === "contained" || s.ht_od_fate === "killed")
            ? "Settle up at Osbert Waddon's desk upstairs."
            : "Contain or kill the mimic in the oil cellar so the storehouse crew can safely reach the jars.";
        }
        return "Finish the oil storehouse contract in Hartwell.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.met_osbert)) c.push("Osbert Waddon paid for one oak cellar door marked with a carved fish; there are now two identical doors beyond the barred gate.");
        if (truthy(s.ht_od_sleeve)) c.push("The clear slime on Ellis Thacker's torn sleeve eases its grip briefly before drawing tight again.");
        if (truthy(s.ht_od_heard_taps)) c.push("The creature responds to two sharp metal taps, like a spoon striking a brass bowl.");
        if (truthy(s.ht_od_read)) c.push("You saw how far the mimic can stretch across the stone floor before it has to let go.");
        if (s.ht_od_proof === "receipt") c.push("You copied Osbert's purchase-book entry proving he bought a young guard mimic delivered as an oak strongbox.");
        if (s.ht_od_proof === "admission") c.push("Osbert admitted in front of his own men that he bought the mimic to guard the oil and cut its feed before it vanished.");
        if (s.ht_od_proof === "witness") c.push("Wilf Henshaw agreed to testify that he watched Osbert buy the mimic the same night Osbert dismissed him.");
        if (truthy(s.ht_od_cord)) c.push("You restored the pull cord to the empty storeroom's sliding door.");
        if (s.ht_od_fate === "contained") c.push("You trapped the mimic alive and made the oil room safe.");
        if (s.ht_od_fate === "killed") c.push("You killed the mimic in the storage aisle and opened the real oil-room door.");
        return c;
      },
      active: function (s) {
        var st = String(s.ht_od_stage || "");
        return st === "lead" || st === "terms" || st === "active" || st === "doors" || st === "proof" || st === "clear";
      }
    },
    {
      id: "hartwell_room_fours_baggage",
      title: "Room Four's Baggage",
      place: "Hartwell",
      giver: function (s) { return "Renata Dray, The Golden Press"; },
      goal: function (s) {
        return "Check what is inside the tool chest in Room Four, and get Renata Dray's unwanted visitors out of The Golden Press before dawn.";
      },
      clues: function (s) {
        var c = ["A guest who signed in as Lukas was found dead outside the north gate. His tool chest is still in Room Four."];
        if (truthy(s.ht_rb_found_slip)) c.push("A work slip signed M.C., found in Lukas's pack, offers fifty silver for two steel stamps with a horse on both sides.");
        if (truthy(s.ht_rb_found_stamps)) c.push("Two coin-stamps carved with House Gault's horse and six silver-washed copper blanks were hidden under the chisel tray.");
        if (truthy(s.ht_rb_read_letter)) c.push("Lukas wrote to Greta: claim the chest, keep the chisels, and get rid of the oilcloth bundle under the tray.");
        if (truthy(s.ht_rb_knows_myriad)) c.push("Martin Crake works for The Myriad out of Dunmow.");
        if (truthy(s.ht_rb_heard_plan)) c.push("Crake means to come back through the stable yard after closing, with a bowman on the hay-loft ledge.");
        return c;
      },
      active: function (s) {
        var st = Number(s.ht_rb_stage);
        return st >= 1 && st < 5;
      }
    },
    {
      id: "redvein_singing_tunnel",
      title: "The Singing Tunnel",
      place: "Redvein",
      giver: function (s) {
        return truthy(s.met_overseer_berek) ? "Taskmaster Berek, The Eastcut Market" : "The Gather House notice rail";
      },
      goal: function (s) {
        if (Number(s.rv_st_stage) === 1) return "Speak with Taskmaster Berek beside the barred South Tunnel at The Eastcut Market.";
        if (Number(s.rv_st_stage) === 3) return "Decide whether to report back to Taskmaster Berek or bring the five brass shift tags and his wall mark to Mara Venn.";
        return "Clear whatever is killing miners in the Old South Tunnel at Redvein's Eastcut.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.rv_st_berek_nervous)) c.push("Taskmaster Berek grew tense warning you not to poke behind the rotted wooden wall at the far end of the South Tunnel.");
        if (truthy(s.rv_st_clue_wounds)) c.push("The dead hauler's coat showed both bite marks and square iron pick punctures, and reeked of explosive mine gas.");
        if (truthy(s.rv_st_clue_missing)) c.push("Six winters ago, five miners led by Malkin vanished from the South Tunnel; Berek claimed they ran off to the Ironcrags so their widows got no burial coin.");
        if (truthy(s.rv_st_has_berek_seal)) c.push("The old oak wall was spiked shut from the outside under Taskmaster Berek's brass mark, with fingernail scratches deep on the inside planks.");
        if (truthy(s.rv_st_has_tags)) c.push("The flooded chamber is clear, and you recovered all five brass miner shift tags: Malkin, Peder, Wess, Gerric, and Bren.");
        return c;
      },
      active: function (s) {
        var st = Number(s.rv_st_stage) || 0;
        return st >= 1 && st < 5;
      }
    },
    {
      id: "redvein_old_debt",
      title: "Old Debt on the Ridge",
      place: "Redvein",
      giver: "Ilyra Fen, The Red Lantern",
      goal: function (s) {
        if (Number(s.rv_od_stage) === 1) return "Meet Ilyra Fen by the rear stable gate of The Red Lantern when you are ready to climb to the Stone Lookout.";
        return "Go up to the Stone Lookout above Redvein with Ilyra Fen and deal with Soren and his crew.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.met_soren)) c.push("Ten years ago, Soren sold Ilyra and her late husband Haldor out to Baron Karr's riders over a buried box of highland silver. Only Ilyra knows where Haldor hid it.");
        if (truthy(s.met_soren)) c.push("Soren's scout spotted Ilyra's scarred eye at The Red Lantern and bolted up the trail toward the roofless Stone Lookout.");
        return c;
      },
      active: function (s) {
        var st = Number(s.rv_od_stage) || 0;
        return st >= 1 && st < 5;
      }
    },
    {
      id: "varren_errand", title: "Varren's Errand", place: "Port Valen",
      giver: "Sergeant Varren, the Carrion Compound",
      goal: function (s) {
        if (s.slasher_quest_stage === "resolved" && !truthy(s.slasher_reported)) return "Return to Sergeant Varren at the Carrion Compound and tell him Trent has been taken.";
        if (!truthy(s.slasher_trent_met)) return "Speak with Captain Bronner Trent at the militia post on the Trunk Road.";
        if (truthy(s.slasher_alibi_known)) return "Follow the evidence from the militia post and decide what it proves.";
        return "Follow the leads from Captain Trent's post and find out who is behind the killings.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.slasher_trent_met)) c.push("Captain Trent says Ulrich of Avir is responsible for the killings.");
        if (truthy(s.slasher_alibi_known)) c.push("Accounts place Ulrich in Alderford during the most recent killings.");
        if (truthy(s.slasher_survivor_known)) c.push("A wounded mercenary connected to the case is being tended in the Althea chapel.");
        return c;
      },
      active: function (s) { return s.slasher_quest_stage === "active" || (s.slasher_quest_stage === "resolved" && !truthy(s.slasher_reported)); }
    },
    {
      id: "silt_gate", title: "Silt-Gate Contraband", place: "The Silt-Gates",
      giver: "Dockmaster Voss, Harbor Quayside",
      goal: function (s) {
        if (truthy(s.has_silt_gate_payout_slip) && !truthy(s.kestrel_slip_turned_in)) return "Bring the broker's payout slip to Kestrel in the watchtower.";
        if (!truthy(s.silt_gate_recon_done)) return "Scout the Silt-Gates drainage channel in Dredge-End and see what moves through it after dark.";
        return "Return to the Silt-Gates after dark when the flood tide rises to intercept the drop.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.kestrel_silt_briefed)) c.push("Voss confirmed untaxed steel and rum are slipping through the Silt-Gates at full flood tide late at night or pre-dawn.");
        if (truthy(s.silt_gate_lookout_spotted)) c.push("A lookout with a shuttered tin lantern watches the cut from the cross-beams; the far shadow-line along the kerb stays out of his sight.");
        if (truthy(s.silt_gate_winch_jammed)) c.push("You jammed the street-side water-gate winch so the gates will lock shut behind any boat once the tide turns.");
        if (truthy(s.silt_gate_recon_done) && !truthy(s.silt_gate_lookout_spotted) && !truthy(s.silt_gate_winch_jammed)) c.push("Tidemarks and charcoal signs show a flat-bottomed boat can only clear the arch during the two hours around midnight.");
        if (truthy(s.has_silt_gate_payout_slip)) c.push("You recovered the broker's wax-vellum payout slip naming Sergeant Kray and Watchman Pell.");
        return c;
      },
      active: function (s) {
        return s.silt_gate_quest_stage === "active" || (s.silt_gate_quest_stage === "resolved" && truthy(s.has_silt_gate_payout_slip) && !truthy(s.kestrel_slip_turned_in));
      }
    },
    {
      id: "dry_lion", title: "The Dry Lion", place: "Middle Ward",
      giver: function (s) { return truthy(s.met_tomas_saye) ? "Tomas Saye, Water Inspector" : "The city water inspector, Conduit Square"; },
      goal: function (s) {
        if (truthy(s.dry_lion_branch_found)) {
          return "Tell " + (truthy(s.met_tomas_saye) ? "Tomas Saye" : "the water inspector") + " at Conduit Square what you found before he shuts the main valve.";
        }
        return "Investigate the fountain trench and surrounding lines in Conduit Square to find where the water is going.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.dry_lion_joint_found_early)) c.push("An unauthorized scrap-lead sleeve over a filed-down city stamp is weeping water into the trench.");
        else if (truthy(s.dry_lion_fittings_done)) c.push("The central pipe in the trench has an unmapped, weakened joint that is leaking heavily.");
        if (truthy(s.dry_lion_residents_trust)) c.push("Brown seepage leads down an alley off Locksmiths' Close to a tenement yard standpipe where the residents pointed out a bubbling flagstone.");
        else if (truthy(s.dry_lion_water_trace_done)) c.push("Brown seepage runs down an alley off Locksmiths' Close toward a tenement yard, though the residents bolted their doors at the sight of the city badge.");
        if (truthy(s.dry_lion_marda_support) || truthy(s.dry_lion_merrin_support)) c.push("Both Marda's bakehouse and Merrin's bathhouse lines held pressure during the valve test; the loss is elsewhere.");
        else if (truthy(s.dry_lion_coordination_done)) c.push("The valve test at the bakehouse and baths ended in steam and tempers, leaving the bathhouse line marked for an audit.");
        return c;
      },
      active: function (s) { return s.dry_lion_quest_stage === "active"; }
    },
    {
      id: "when_the_water_runs", title: "When the Water Runs", place: "Middle Ward",
      giver: function (s) {
        if (s.dry_lion_resolution === "city_sealed") return "Tomas Saye, Conduit Square";
        if (s.dry_lion_resolution === "failed") return "Mother Marda & Nadi Venn, Conduit Square";
        return "Nadi Venn, Locksmiths' Close";
      },
      goal: function (s) {
        if (s.wwr_prep_choice && !s.wwr_table_choice) {
          return "Confront rent-collector Esmond Keldmer at his table under the covered porch off Locksmiths' Close.";
        }
        return "Gather leverage in Conduit Square before the landlord's collector opens his rent book under the covered porch.";
      },
      clues: function (s) {
        var c = [];
        if (s.dry_lion_resolution === "line_registered") {
          c.push("Tomas Saye's dated inspection slip puts the city water debt on the landlord's head, not the rooms.");
        }
        if (s.wwr_prep_choice === "city" && truthy(s.wwr_prep_succeeded)) {
          c.push("Tomas pulled the stamped lot sheet confirming twenty years of unpaid water fees (two gold crowns plus Magistrates' fines).");
        } else if (s.wwr_prep_choice === "city") {
          c.push("The older water roll was locked at Civic Heights, leaving you without a stamped debt sheet.");
        }
        if (truthy(s.wwr_tap_exposed)) {
          c.push("Tomas noticed the yard is still drawing water off the main; a quiet off-the-books settlement is no longer possible.");
        }
        if (s.wwr_prep_choice === "yard" && truthy(s.wwr_prep_succeeded)) {
          c.push("Nadi holds twelve years of monthly rent receipts listing the water fee, backed by Marda and Merrin.");
        } else if (s.wwr_prep_choice === "yard") {
          c.push("The tenants feared the hired guards and kept their old rent receipts locked indoors.");
        }
        if (s.wwr_prep_choice === "collector" && truthy(s.wwr_prep_succeeded)) {
          c.push("You overheard Keldmer briefing his guard: his employer authorized up to one gold crown to keep the building out of Magistrates' Court.");
        } else if (s.wwr_prep_choice === "collector") {
          c.push("One of the hired guards spotted you on the stair landing, putting the rent-collector on his guard.");
        }
        return c;
      },
      active: function (s) { return s.wwr_quest_stage === "active"; }
    },
    {
      id: "a_key_for_every_door", title: "A Key for Every Door", place: "Middle Ward",
      giver: "Mistress Kess & Master Vael, Locksmiths' Close",
      goal: function (s) {
        if ((Number(s.a_key_evidence) || 0) >= 2) return "Bring your findings to Mistress Kess and Master Vael at Locksmiths' Close (or gather more leads first).";
        return "Investigate how someone entered Hesta Rook's locked room at Terrace Lodgings without marking the lock.";
      },
      progress: function (s) { return [{ label: "Leads gathered", have: Number(s.a_key_evidence) || 0, need: 2 }]; },
      clues: function (s) {
        var c = [];
        if (truthy(s.a_key_lock_found)) c.push("Hesta's lock is unmarked, but lamp soot in the key's widest notch shows someone pressed a wax impression of it.");
        else if (truthy(s.a_key_lock_done)) c.push("Hesta's lock is unmarked and its inner teeth are smooth; it was opened with a working key.");
        if (truthy(s.a_key_runner_trust)) c.push("Three tenants handed their keys to a boy with a canvas satchel and double-knotted brass thread at his wrist (a dockside warehouse mark) after getting forged notices in Vael's name.");
        else if (truthy(s.a_key_records_done)) c.push("Three tenants got forged notices offering free lock oiling in Vael's name and briefly handed their keys to a boy with a canvas satchel.");
        if (truthy(s.a_key_mark_found)) c.push("You planted word in the close of a baited second-landing room left empty after second bell tomorrow.");
        if (truthy(s.a_key_runner_done)) c.push("The double-knotted brass thread on the boy's wrist comes from the dockside warehouses; Kess can name his counting house if you catch him.");
        return c;
      },
      active: function (s) { return s.a_key_quest_stage === "active"; }
    },
    {
      id: "the_dry_vault",
      title: "The Dry Vault",
      place: function (s) {
        if (truthy(s.dv_rudge_found) || truthy(s.dv_fountain_traced)) {
          return "Harbor Quayside · Rudge & Sons (Dusk or Night)";
        }
        return "Middle Ward & Cargo Quay";
      },
      giver: function (s) {
        if (s.dv_entry_mode === "cold_lead") {
          return truthy(s.met_ruth_hollis) ? "Hollis & Ruth Hollis, Lantern Lane" : "Hollis, Lantern Lane";
        }
        return truthy(s.met_ruth_hollis) ? "Master Vael & Ruth Hollis, Locksmiths' Close" : "Master Vael, Locksmiths' Close";
      },
      goal: function (s) {
        if (truthy(s.dv_rudge_found) || truthy(s.dv_fountain_traced)) {
          return "Go to Harbor Quayside at dusk or night and slip into the quayside street beside Rudge & Sons (or finish any remaining leads first).";
        }
        if (!truthy(s.dv_lead_wharf_done) && !truthy(s.dv_lead_fountain_done)) {
          return "Trace the knotted brass wrist cord at Cargo Quay by day, or check the lion fountain in Conduit Square at dusk or night.";
        }
        if (!truthy(s.dv_lead_wharf_done)) {
          return "Trace the knotted brass wrist cord along the shipping houses at Cargo Quay by day.";
        }
        return truthy(s.dv_has_passphrase)
          ? "Go to Conduit Square at dusk or night and try the errand boy's signal by the south lion spout."
          : "Go to Conduit Square at dusk or night and watch the lion fountain from Mother Marda's eaves.";
      },
      clues: function (s) {
        var c = [];
        if (s.dv_entry_mode === "sting") {
          c.push("Vael lent you a dummy leather book for the lion fountain drop, and Ned confirmed the wharf cord clue.");
        } else if (s.dv_entry_mode === "watch_tip") {
          c.push("The cooperating errand boy tied the job to a wharf shipping house using brass wrist cord; Sergeant Lund alerted the customs gate patrol.");
        } else if (s.dv_entry_mode === "cold_lead") {
          c.push("Hollis hired you to track the buyer using the lion fountain passphrase you heard in Locksmiths' Close.");
        } else if (s.dv_entry_mode === "copied_race") {
          c.push("Someone opened a customs cash-box on the quay without a scratch using the torn sheets passed to the pail-carrier.");
        } else if (s.dv_entry_mode === "stolen_race") {
          c.push("Someone opened a customs cash-box and a trunk-road strongbox cleanly using Vael's stolen pattern book.");
        }
        if (truthy(s.dv_asked_ruth)) {
          c.push("Someone at the docks has been buying surplus rope and sailcloth ahead of Ruth Hollis's cart all season, and pried at Hollis's rear shutter after dark.");
        }
        if (truthy(s.dv_asked_hesta)) {
          c.push("The three entered rooms in Terrace Lodgings belonged to Vael's apprentice, a customs man, and Hesta Rook; the thief likely mistook her sister's engraved seal for a mint mark.");
        }
        if (truthy(s.dv_asked_vael)) {
          c.push("Three shipping houses just landward of the Cargo Quay customs gate tie double-knotted brass cord on their errand boys: Bell & Quay, Mallow Freight, and Rudge & Sons.");
        }
        if (truthy(s.dv_creel_named)) {
          c.push("Doran Creel, chief buyer at Rudge & Sons, has been buying ahead of Ruth Hollis and is short on his accounts before the owner's quarterly check.");
        } else if (truthy(s.dv_rudge_found)) {
          c.push("The knotted brass wrist cord traced back to Rudge & Sons just landward of the Cargo Quay customs gate.");
        }
        if (truthy(s.dv_fountain_traced)) {
          c.push("You traced the man in the grey coat from Conduit Square's lion fountain down to Rudge & Sons' side yard.");
        }
        if (truthy(s.dv_vault_prepped)) {
          c.push("Chalk sighting marks behind Hollis & Daughters showed how the buyer's hired men place their watch.");
        }
        if (truthy(s.dv_alley_secured)) {
          c.push("You fitted extra iron onto the rear shutter behind Hollis & Daughters.");
        }
        if (truthy(s.dv_watch_ready) && s.dv_entry_mode !== "watch_tip") {
          c.push("The Lantern Lane patrol passed word to the customs gate Watch to answer a whistle by Rudge & Sons.");
        }
        if (truthy(s.dv_creel_alerted)) {
          c.push("Word reached Rudge & Sons that someone is asking after their yard; the gate will be watched closely tonight.");
        }
        return c;
      },
      active: function (s) {
        return s.dv_quest_stage === "active";
      }
    },
    {
      id: "rotten_rib", title: "The Rotten Rib", place: "Iron Wharves",
      giver: "Ysolde Ostrand, the Carrion Compound",
      goal: function (s) {
        if (!truthy(s.has_rotten_rib_splinter)) return "Speak with the shipwright at Slipway Two about the delayed timber.";
        return "Find proof of what happened to the heartwood meant for Slipway Two.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.has_rotten_rib_splinter)) c.push("The timber in the ship's fourth rib is fresh-cut spruce, not cured heartwood.");
        if (truthy(s.rotten_rib_ledger_clue)) c.push("Bay Four's papers show the heartwood was cleared for Slipway Two, but the bay is empty.");
        return c;
      },
      active: function (s) { return s.rotten_rib_quest_stage === "active"; }
    },
    {
      id: "muffled_bell", title: "The Muffled Bell", place: "The Pier",
      active: function (s) { return s.bell_quest_stage === "active"; }
    },
    {
      id: "stolen_shroud", title: "The Stolen Shroud", place: "The Alley Shrine",
      active: function (s) { return s.shroud_quest_stage === "active"; }
    },
    {
      id: "quiet_block", title: "The Quiet Block", place: "Fishmongers' Slip",
      giver: "Wenna Rusk, Fishmongers' Slip",
      goal: "Return to the Fishmongers' Slip auction (Pre-Dawn or Morning) and decide how to handle Thale's buyers' ring before Wenna Rusk's last two baskets of brill go under the bell.",
      clues: function (s) {
        var c = [];
        if (truthy(s.fish_met_wenna)) c.push("Wenna Rusk says Thale and two other buyers who eat at his table never bid against each other on her catch, halving her price.");
        if (truthy(s.fish_saw_signals)) c.push("You spotted the ring's signals: two fingers to Thale's cap brim claims the lot, while a scratched ear or a glance at the boots keeps the other two out.");
        if (truthy(s.fish_ring_wary)) c.push("Thale caught you watching the half circle; the buyers' ring is wary of you.");
        return c;
      },
      active: function (s) { return s.fish_quest_stage === "active"; }
    },
    {
      id: "toll_register", title: "Toll Register Delivery", place: "Gilded Scales",
      goal: function (s) {
        if (truthy(s.read_alderford_bounty_board)) return "Bring the Grey Waterway Toll Register to the Gilded Scales Counting House in Alderford (or another interested authority).";
        return "Find someone in Alderford or Port Valen willing to buy or make use of the Grey Waterway Toll Register.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.read_alderford_bounty_board)) c.push("The Alderford bounty board lists a standing Gilded Scales reward for the Sinks customs vellum at the Counting House.");
        if (truthy(s.studied_customs_vellum)) c.push("Studying the register revealed old imperial toll exemptions and waterway entries.");
        if (truthy(s.asked_ch_commutation)) c.push("Orlov's parish register shows Saint Althea's chapel is paying a four-silver labor commutation against its wool sales.");
        return c;
      },
      active: function (s) { return truthy(s.found_customs_vellum) && !truthy(s.turned_in_customs_vellum); }
    },
    {
      id: "lyra_errand", title: "Five Silver", place: "Dredge-End & the Compound",
      giver: "Lyra, Dredge-End",
      goal: function (s) {
        var coin = (Number(s.gold) || 0) * 100 + (Number(s.silver) || 0) * 10 + (Number(s.copper) || 0);
        if (coin >= 50) return "Bring 5 Silver Marks to Lyra in the Vanguard barracks at the Carrion Compound from dusk onward.";
        return "Gather 5 Silver Marks and bring them to Lyra in the Vanguard barracks at the Carrion Compound from dusk onward.";
      },
      progress: function (s) {
        var coin = (Number(s.gold) || 0) * 100 + (Number(s.silver) || 0) * 10 + (Number(s.copper) || 0);
        return [{ label: "Silver Marks", have: Math.floor(coin / 10), need: 5 }];
      },
      clues: function (s) {
        var c = [];
        var left = (Number(s.lyra_start_day) + Number(s.lyra_deadline_days)) - Number(s.campaign_day);
        if (left > 1) c.push(left + " days remaining before her term runs out.");
        else if (left === 1) c.push("1 day remaining before her term runs out.");
        else if (left === 0) c.push("Final day before her term runs out.");
        else if (!isNaN(left)) c.push("Her deadline has passed; find her in the barracks to settle the matter.");
        c.push("She is out on harbor detail during the day and only in quarters from dusk onward.");
        return c;
      },
      active: function (s) { return s.lyra_quest_stage === "active"; }
    },
    {
      id: "lyra_nine_court", title: "The Silvered Thread",
      giver: "Lyra",
      place: function (s) {
        if (s.nine_court_stage === "alderford_lead") return "Alderford · The River Wharf";
        if (s.nine_court_stage === "rennick_house") return "Alderford · The Mill Bank";
        if (s.nine_court_stage === "barrow") return truthy(s.has_morvath_signet) ? "Alderford · Port Valen" : "The Ashstone Barrow";
        if (s.nine_court_stage === "ring_done") return "Dredge-End · The Open Hand";
        if (s.nine_court_stage === "lyra_papers") return truthy(s.ab_office_papers) ? "Dredge-End · The Open Hand" : "The Ashstone Barrow";
        if (s.nine_court_stage === "rescued") return "Dredge-End · The Open Hand";
        if (s.nine_court_stage === "appraising") {
          if (Number(s.campaign_day) >= Number(s.nine_court_drop_day) + 2) return "Middle Ward · Lantern Lane";
          return "Dredge-End · The Open Hand";
        }
        if (truthy(s.nine_court_pawn_seen)) return "Middle Ward · Lantern Lane";
        return "Dredge-End · The Open Hand";
      },
      goal: function (s) {
        if ((s.nine_court_stage === "alderford_lead" || s.nine_court_stage === "rennick_house") && truthy(s.has_morvath_signet) && truthy(s.nc_ring_named)) return (Number(s.campaign_day) <= Number(s.nc_rescue_day) ? "Come back tomorrow and tell" : "Tell") + " Lyra, in Angel's cellar at The Open Hand, where you found Severin Morvath's ring. Angel will buy it once Lyra has heard.";
        if (s.nine_court_stage === "alderford_lead") return "Travel upriver to Alderford and investigate how Rennick is clearing House Morvath's cargo onto the barges.";
        if (s.nine_court_stage === "rennick_house") return "Go up to Rennick's house on the mill bank after dark: the green door above the sawyards.";
        if (s.nine_court_stage === "barrow") {
          if (truthy(s.has_morvath_signet)) return "Decide who gets Severin Morvath's ring: Osric Rennick at his house after dark, or Corisande at bay eleven by day. Or take it to Lyra in Angel's cellar and tell her what happened" + (truthy(s.nc_ring_named) ? "; Angel will buy it once Lyra has heard." : ".");
          return "Find Severin Morvath in the Ashstone Barrow, off the forest road toward the salt marsh, and his gold signet ring.";
        }
        if (s.nine_court_stage === "ring_done") return "Go down to Angel's cellar at The Open Hand and tell Lyra what happened at the barrow.";
        if (s.nine_court_stage === "lyra_papers") {
          if (truthy(s.ab_office_papers)) return "Take Severin's letter case to Lyra at The Open Hand.";
          return "Search the Ashstone Barrow for the place Severin Morvath worked, and find who he paid to kill Lyra's aunt.";
        }
        if (s.nine_court_stage === "rescued") return "Bring Simeon Penn back to Angel's cellar beneath The Open Hand in Dredge-End.";
        if (s.nine_court_stage === "appraising") {
          if (Number(s.campaign_day) >= Number(s.nine_court_drop_day) + 2) return "A runner arrived from Simeon Penn. Go to his shop on Lantern Lane in the Middle Ward.";
          return "Give Simeon Penn two days to trace the thread's materials, then check back at The Open Hand.";
        }
        if (truthy(s.nine_court_pawn_seen)) return "Carry the sealed thread to Simeon Penn's shop on Lantern Lane in the Middle Ward.";
        return "Meet Lyra at The Open Hand in Dredge-End to examine what her aunt left behind.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.nine_court_backroom_asked_item)) c.push("Angel identified the thread as flax spun with a reverse twist and treated with resin and ground bone.");
        if (truthy(s.nine_court_simeon_met) && s.nine_court_stage !== "active") c.push("Simeon Penn identified the resin as bitter myrrh-gum and agreed to trace the materials.");
        var part2 = ["alderford_lead", "rennick_house", "barrow", "ring_done", "lyra_papers"].indexOf(s.nine_court_stage) !== -1;
        if (s.nine_court_stage === "rescued" || part2) c.push("Three armed men cornered Simeon in his Lantern Lane shop before you and Lyra pulled him clear.");
        if (part2) c.push("Simeon's manifest scrap logs black myrrh-gum and bone shard to House Morvath, cleared out of Alderford by the wharf tollreeve Rennick.");
        var ringOpen = part2 && !truthy(s.nc_ring_paid); // both offers end when the ring changes hands
        if (ringOpen && truthy(s.nc_cori_met)) c.push("Corisande Morvath, Severin's daughter, will pay seven gold crowns for his signet ring at bay eleven on the customs quay in Port Valen.");
        if (part2 && truthy(s.nc_osric_told)) c.push("Osric Rennick clears the cargo for his uncle, Severin Morvath.");
        if (ringOpen && truthy(s.nc_osric_told)) c.push("Osric wants his uncle dead, and offered five gold crowns for the ring.");
        if (part2 && s.nc_morvath_head === "osric") c.push("Osric Rennick has Severin's signet ring.");
        if (part2 && s.nc_morvath_head === "corisande") c.push("Corisande Morvath has her father's signet ring.");
        if (part2 && s.nc_morvath_head === "sold") c.push("Angel bought the Morvath signet ring.");
        if (s.nine_court_stage === "lyra_papers" && truthy(s.ab_office_papers)) c.push("Severin's accounts list three crowns to someone called Grell for 'the spinner matter, settled.'");
        return c;
      },
      active: function (s) {
        return s.nine_court_stage && s.nine_court_stage !== "unstarted" && s.nine_court_stage !== "part2_done" && s.nine_court_stage !== "resolved" && s.nine_court_stage !== "failed" && s.nine_court_stage !== "declined";
      }
    },
    {
      id: "second_road", giver: "Simeon Penn",
      title: function (s) { return s.dab_murals === "read" ? "The Second Road" : "Severin's Amulet"; },
      place: function (s) { return secondRoadLead(s)[0]; },
      goal: function (s) { return secondRoadLead(s)[1]; },
      clues: function (s) {
        var c = ["Simeon copied the marks on Severin's amulet. Much of the writing has worn away."];
        if (truthy(s.ab_overheard)) c.push("You heard Severin's crew say they stole the amulet from Marlow's storeroom.");
        else if (truthy(s.ab_office_journal)) c.push("Severin's journal calls the piece from Marlow's storeroom his way down.");
        if (truthy(s.ab_x3_open)) c.push("The amulet opened the arched doors in the crypt.");
        if (s.ab_shrine_read === "passed") c.push("The shrine bears Azhmerel's name. An old story says later emperors had his face cut from the walls.");
        if (s.dab_murals === "seen" || s.dab_murals === "read") c.push("A carving shows an emperor giving a woman an amulet just like Severin's.");
        if (s.dab_murals === "read") {
          c.push("The Via Secunda served Azhmerel. They could raise only those who had agreed in life. They had to spare the living any harm in the raising and bury the dead again afterwards.");
        }
        if (truthy(s.sp_card_shown)) c.push("The hand on Anneth's card matches the letter to Severin. The measurements fit a robe. The last strip is the collar.");
        if (truthy(s.dab_r5_stones)) c.push("The stones left you with a memory of a dying person in a robe sewn with bone and gum, and the power to capture a soul.");
        if (truthy(s.dab_r5_stones) && (truthy(s.dab_r5_chest) || truthy(s.dab_r5_gem))) c.push("A soul gem can hold a captive soul.");
        return c;
      },
      active: function (s) { return Number(s.sp_home_day) > 0 && !(Number(s.sp_research_day) > 0); }
    },
    {
      id: "fire_on_kilnshore", title: "Fire on Kilnshore",
      giver: "Clemency",
      place: function (s) { return s.dm_kf_state === "active" ? "Dunmow · Kilnshore" : "Dunmow Hall · Castle Hill"; },
      goal: function (s) {
        if (s.dm_kf_state !== "active") return (s.dm_kf_state === "all_safe" ? "Both rescued. " : "Tansy rescued. ") +
          (Number(s.campaign_day) > Number(s.dm_kf_incident_day) ? "Give your name at the public counters for the reward." : "Ask at the public counters from tomorrow onward.");
        return ["", "Get the buckets past the cart.", "Reach Tansy and her father from next door.",
          "Bridge the windows with the workbench top.", "Help Tansy and Perkin across the alley.",
          "Help the watch contain the fire.", "Join the families at the pier shelter."][Number(s.dm_kf_step)];
      },
      clues: function (s) {
        var c = ["The outside stairs caught fire. Tansy cannot get her father down alone."];
        if (Number(s.dm_kf_step) >= 2) c.push("Clemency's workbench has a removable top long enough to span the alley.");
        if (truthy(s.dm_kf_perkin_named)) c.push("Perkin needs support to stand.");
        if (Number(s.dm_kf_step) >= 4) c.push("A shutter hook sticks out beside Perkin's left boot.");
        if (s.dm_kf_state === "one_short") c.push("The watch recovered Perkin's body under the window.");
        return c;
      },
      active: function (s) { return s.dm_kf_state === "active" || (!truthy(s.dm_kf_paid) && (s.dm_kf_state === "all_safe" || s.dm_kf_state === "one_short")); }
    },
    {
      // A Man of His Word (dunmow/a_man_of_his_word.txt): one contained evening at the Plum & Boar. Listed from Lionel's offer to either ending.
      id: "man_of_his_word", title: "A Man of His Word",
      giver: "Lionel",
      place: "Dunmow · the Plum & Boar, Larkridge",
      goal: function (s) {
        if (s.dm_mw_state === "offered") return "Two men at the Plum & Boar need someone to stand in for a duel. Find out what Lionel is offering.";
        switch (Number(s.dm_mw_step)) {
          case 2: return "Follow Lionel upstairs and meet the man he challenged.";
          case 3: return "Hear what Everard Marchmont wants.";
          case 4: return "Find out what Juliana wants to happen tonight.";
          case 5: return "Talk to Lionel before Everard is ready in the yard.";
        }
        return truthy(s.dm_mw_withdrew) ? "See how Lionel does against Everard in the yard." : "Fight Everard in the yard until Linnea calls a halt.";
      },
      clues: function (s) {
        var c = [];
        if (s.dm_mw_state === "active") c.push("Lionel pays ten silver marks if you win the duel, six if you settle it without a fight, and nothing if you lose.");
        if (Number(s.dm_mw_step) >= 4) c.push("Lionel stood up in the dining room and lied about Everard's sister." + (Number(s.dm_mw_step) >= 6 ? "" : " If he takes it back in front of the same people, Everard will go home."));
        else if (truthy(s.dm_mw_fore)) c.push("The quarrel is about something Lionel said about the other man's sister.");
        else if (truthy(s.dm_mw_knows_family)) c.push("The quarrel is about something Lionel said about the other man's family.");
        if (truthy(s.dm_mw_knows_magic)) c.push("Everard throws frost as he comes at you and has a ward that stops a blade. If a humming blow lands, stay still until the humming stops.");
        if (truthy(s.dm_mw_terms)) c.push("Juliana wants two sentences from Lionel: that he lied about her, and that he made the whole thing up.");
        if (truthy(s.dm_mw_fabian)) c.push("Fabian will stand up with Lionel and tell Juliana he's sorry.");
        if (truthy(s.dm_mw_read)) c.push("Everard's sword drops and leaves his ribs open every time he casts.");
        return c;
      },
      active: function (s) { return s.dm_mw_state === "offered" || s.dm_mw_state === "active"; }
    },
    {
      // The Empty Chair (dunmow/oatcroft/the_empty_chair.txt): Wilmot at the Blue Heron in Oatcroft. Listed while he waits for an answer, and through the one evening.
      id: "empty_chair", title: "The Empty Chair",
      giver: "Wilmot, steward to Lady Constance Amory",
      place: function (s) { return Number(s.oc_ec_stage) === 1 ? "Oatcroft · the Blue Heron" : "Oatcroft · the Amory villa"; },
      goal: function (s) {
        if (Number(s.oc_ec_stage) === 1) return "Wilmot needs a fourteenth guest at Lady Constance Amory's table. Give him an answer at the Blue Heron before dusk.";
        return "Sit at Lady Constance's table as Felix Drury, a timber buyer from Dunmow, until the evening is over.";
      },
      clues: function (s) {
        var c = [];
        if (Number(s.oc_ec_stage) === 1) return c;
        if (truthy(s.met_jessamy_lorimer)) c.push("Jessamy Lorimer is paying Felix Drury three gold crowns to witness a paper after dessert. One false name makes the whole paper worthless.");
        if (truthy(s.oc_ec_told_debt)) c.push("Peregrine owes money to Jessamy, who lends to people that nobody else will lend to.");
        if (truthy(s.oc_ec_told_roof)) c.push("Lady Constance thinks that the paper is to get the roof mended. Peregrine read it to her.");
        if (truthy(s.oc_ec_knows_paper)) c.push("The paper gives the house and everything in it to Peregrine, from today.");
        return c;
      },
      active: function (s) { return Number(s.oc_ec_stage) === 2 || (Number(s.oc_ec_stage) === 1 && s.oc_ec_offer === "think"); }
    },
    {
      // Show of Hands (timbermouth/barleycross/show_of_hands.txt): Wenna Hart's notice in Barleycross. One contained day, from the yes to the vote.
      id: "show_of_hands", title: "Show of Hands",
      giver: "Wenna Hart, the Gathering Hall", place: "Barleycross",
      goal: function (s) {
        if (truthy(s.met_sefton_strickland)) return "The village votes tonight at the Gathering Hall. Decide what to do about Emmet Rowe's paper.";
        return "Find out who is giving Emmet Rowe the money, and what they get for it, before the village votes tonight.";
      },
      clues: function (s) {
        var c = ["Emmet Rowe wants to be village head. He has promised to pay what every family owes for seed, and he can't pay for his own."];
        if (!truthy(s.met_sefton_strickland)) c.push("A man in a good coat has been standing at the common pasture since morning.");
        if (truthy(s.bc_sh_clue_lane)) c.push("Emmet gave every house in the village a new silver mark, for luck.");
        if (truthy(s.bc_sh_clue_yard)) c.push("A friend in Timbermouth lent Emmet money and asked him not to say who he is. Emmet signed a paper for it, and he wouldn't say what was in it.");
        if (truthy(s.bc_sh_clue_book)) c.push("Wenna has been paying families' seed debts herself for years, and hasn't told anybody. She stopped this spring.");
        if (truthy(s.met_sefton_strickland)) c.push("Sefton Strickland lent Emmet eight gold crowns. If Emmet wins, he has to put the pasture up for sale to pay the seed debts. If he loses and can't pay it back, Strickland gets his farm.");
        if (truthy(s.bc_sh_paper) && !truthy(s.bc_sh_bought)) c.push("You have Strickland's copy of the paper.");
        return c;
      },
      active: function (s) { return Number(s.bc_sh_stage) === 1; }
    },
    {
      // Any Questions (timbermouth/barleycross/any_questions.txt): Emmet Rowe's second loan paper. Listed from the yes to the end; after an evening deal with Strickland, until Emmet's letter.
      id: "any_questions", title: "Any Questions",
      giver: "Emmet Rowe, Barleycross",
      place: function (s) { return (truthy(s.bc_aq_missed) || truthy(s.bc_aq_epilogue)) ? "Barleycross" : "Timbermouth · the Factor's Hall"; },
      goal: function (s) {
        if (truthy(s.bc_aq_epilogue)) return "Strickland has burned his paper. Go back to Barleycross and see Emmet Rowe.";
        var left = (Number(s.bc_aq_hearing_day) || 0) - (Number(s.campaign_day) || 0);
        if (truthy(s.bc_aq_missed) || left < 0) return "The hearing went ahead without you. Go to Barleycross and find out what happened.";
        if (left === 0) return "Judith Thorley hears Emmet Rowe's case at the Factor's Hall today, before the Hall shuts.";
        return "Help Emmet Rowe prove that he never signed Strickland's second loan. The hearing is " + (left === 1 ? "tomorrow." : "in " + left + " days.");
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.bc_aq_epilogue)) return c;
        if (!truthy(s.bc_aq_hall_done)) c.push("The Factor's Hall has to have a copy of every loan. Emmet says that he only signed one, so there shouldn't be a copy of the second.");
        else c.push("The Hall has copies of both loans, and they've both been stamped.");
        if (truthy(s.bc_aq_proof)) c.push("There's only one loan in the daybook for that day. There should be two.");
        if (truthy(s.bc_aq_hall_done) && s.bc_aq_nance === "none") c.push("Philippa Nance makes the copies and writes the daybook. She works in the records room at the back of the Hall.");
        if (truthy(s.bc_aq_account)) c.push("Philippa Nance forged the second loan because Strickland asked her to.");
        if (truthy(s.bc_aq_nineteen)) c.push("If Strickland gets caught, he'll name her, and nineteen families could lose their homes.");
        if (truthy(s.bc_aq_wenna)) c.push("Wenna Hart is coming to the hearing.");
        else c.push("Emmet hasn't told Wenna Hart about the second loan.");
        if (s.bc_sh_ending === "bought" && !truthy(s.bc_aq_gold_told)) c.push("Emmet doesn't know that you took Strickland's gold crown.");
        return c;
      },
      active: function (s) { return (Number(s.bc_aq_stage) === 1 && truthy(s.bc_aq_accepted)) || truthy(s.bc_aq_epilogue); }
    },
    {
      id: "sound_ash", title: "Sound Ash",
      giver: "Imke Pruett", place: "Timbermouth",
      goal: function (s) {
        if (Number(s.tm_sa_stage) >= 2) {
          if (s.tm_sa_tibbet === "alive") return "Take Tibbet back to the Split Pine and tell Imke Pruett what you found.";
          return "Stop Tibbet's wagon on the hill out of town before the wheel breaks.";
        }
        return "Find out what broke Garth Pruett's wheel, then show Edda Roan the spoke. The Pruetts' room is only paid for three nights.";
      },
      clues: function (s) {
        var c = ["Garth Pruett drove a freight wagon for Ludo Prosser. The back wheel broke and the wagon crushed his leg. The broken spoke has Roan's mark on it, and Edda Roan told Imke the wheel was sound."];
        if (truthy(s.met_ludo_prosser)) c.push("Prosser says Garth rushed the oxen. He wasn't there to see it. If the wheel was bad, he owes Garth two gold crowns.");
        if (truthy(s.tm_sa_clue_wheel)) c.push("The wheel's spokes are loose, and the broken one is damp in the middle. The wood wasn't dry when it was made.");
        if (truthy(s.tm_sa_clue_garth)) c.push("Garth was walking his oxen up the first hill out of town with a full load. Nobody could have rushed them.");
        if (truthy(s.tm_sa_clue_lane)) c.push(truthy(s.tm_sa_smith_told)
          ? "The smith had to take the iron tires off Edda's last batch and fit them again, because the wood had shrunk."
          : "Edda's dry ash is nearly used up, and a stack of this year's wood has gone from her shed.");
        if (truthy(s.tm_sa_edda_told)) c.push("Edda sold the wheels knowing the wood was wet. Three sets are in her shed, and the last is on Tibbet's wagon.");
        else if (truthy(s.tm_sa_late)) c.push("Edda threw you out. The smith says Tibbet's wagon has wheels from the same batch.");
        return c;
      },
      active: function (s) { return Number(s.tm_sa_stage) >= 1 && s.tm_sa_ending === "none"; }
    },
    {
      id: "marlows_amulet", title: "Marlow's Amulet",
      giver: "Simeon Penn", place: "Timbermouth",
      goal: "Take the amulet back to Marlow at the general store in Timbermouth, between morning and dusk on a working day.",
      clues: function (s) {
        var c = ["Severin's accounts show he paid Rook's men to take the amulet from Marlow's storeroom."];
        if (truthy(s.tm_amulet_foreshadowed)) c.push("Clara Marlow showed you the empty stand in the shop. They never found out who took it.");
        return c;
      },
      active: function (s) { return truthy(s.ma_told) && !(Number(s.ma_day) > 0); }
    },
    {
      id: "three_crowns", title: "Three Crowns",
      giver: "Lyra",
      place: function (s) {
        var day = Number(s.campaign_day);
        if (s.tc_stage === "ready" || s.tc_stage === "caught") return "Dredge-End · Upper Gangways";
        if (s.tc_stage === "done") return "Middle Ward · Lantern Lane";
        if (s.tc_stage === "home") return day >= Number(s.tc_done_day) + 2 ? "Dredge-End · Upper Gangways" : "Dredge-End";
        if (s.tc_stage === "leads" && !truthy(s.tc_knows_next) && truthy(s.tc_tried_cobb) && truthy(s.tc_tried_ede) && truthy(s.tc_tried_lantern)) return "Dredge-End · Upper Gangways";
        return "Dredge-End · The Open Hand";
      },
      goal: function (s) {
        var day = Number(s.campaign_day);
        if (s.tc_stage === "ready" || s.tc_stage === "caught") return "Catch Joss Grell in Ede Marrick's room.";
        if (s.tc_stage === "done") return "Take the card from Anneth's workbox to Simeon, at his shop off Lantern Lane, between morning and afternoon.";
        if (s.tc_stage === "home") {
          if (day >= Number(s.tc_done_day) + 2) return "Call on Lyra and the children at Anneth's rooms, on the Upper Gangways, between morning and dusk.";
          return "Give Lyra and the children a couple of days to settle.";
        }
        if (s.tc_stage === "leads") {
          if (truthy(s.tc_knows_next)) return "Talk to Lyra and Angel over the Open Hand, by day, about how to catch Grell.";
          if (truthy(s.tc_tried_cobb) && truthy(s.tc_tried_ede) && truthy(s.tc_tried_lantern)) return "Sit with Lyra on Ede Marrick's landing, on the Upper Gangways, at dusk or at night.";
          return "Find out how Grell works, and who he's going to kill next.";
        }
        if (day >= Number(s.tc_part2_day) + 3) return "Go up and see Lyra over the Open Hand, by day. She's been asking for you.";
        return "Angel is asking around for Grell, the man who was paid three crowns to kill Lyra's aunt. Look in at the Open Hand in a day or two.";
      },
      clues: function (s) {
        var c = [];
        if (s.tc_stage === "leads" && !truthy(s.tc_knows_next)) {
          if (!truthy(s.tc_tried_cobb)) c.push("Cobb, the steward, does his rounds on the Upper Gangways at dusk, and he always has the rent book with him.");
          if (!truthy(s.tc_tried_ede)) c.push("Ede Marrick lives across the landing from Anneth's rooms, on the Upper Gangways. She's in all day.");
          if (!truthy(s.tc_tried_lantern)) c.push("Grell plays cards at the Black Lantern from dusk. Lyra will meet you on Lamp Stair.");
        }
        if (s.tc_stage === "leads" && truthy(s.tc_knows_next)) c.push("Grell is going to kill Ede Marrick next, because she saw him leave Anneth's rooms.");
        if (Number(s.sp_home_day) && !truthy(s.sp_card)) c.push("Simeon would like to know what Grell took out of Anneth's workbox.");
        if (truthy(s.sp_card)) c.push("The card is a list of sizes that somebody wanted Anneth's thread for, in neat handwriting that isn't hers. Every size is ticked but the last.");
        if (truthy(s.tc_proof_book)) c.push("Lyra has Anneth's page from the rent book. The false debt on it is in Grell's writing, dated six days before she died.");
        if (truthy(s.tc_ede_told)) c.push("Ede saw Grell come out of Anneth's rooms before dawn and lock the door with his own key.");
        if (truthy(s.tc_has_key)) c.push("You have Grell's key to Ede's door. The one on his ring came out of Angel's jar.");
        if (truthy(s.tc_warned) && s.tc_stage === "leads") c.push("Grell has heard that somebody is asking about him.");
        if (s.tc_stage === "home" || s.tc_stage === "done") {
          if (s.tc_ending === "killed") c.push("Grell is dead.");
          else c.push("The Port Watch has Grell.");
        }
        return c;
      },
      active: function (s) {
        if (s.tc_stage === "unstarted") return s.nine_court_stage === "part2_done";
        if (s.tc_stage === "done") return truthy(s.sp_card) && !truthy(s.sp_card_shown); // the card from Anneth's workbox is still to go to Simeon
        return !!s.tc_stage;
      }
    },
    {
      id: "black_oath_night_list", title: "The Night List",
      giver: function (s) { return truthy(s.black_oath_edra_named) ? "Edra" : "The Woman Upstairs"; },
      place: function (s) {
        if (s.black_oath_night_list_stage === "resolved") return "Completed";
        if (s.black_oath_night_list_stop === "boat_sheds") return "Dredge-End · The Boat-Sheds";
        if (s.black_oath_night_list_stop === "alley_shrine") return "Dredge-End · Flooded Lower Steps";
        if (s.black_oath_night_list_stop === "lamp_stair") return "Dredge-End · Lamp Stair";
        if (s.black_oath_night_list_stop === "return" || s.black_oath_night_list_stop === "ambush") return "Dredge-End · Duckboard Market";
        return "Dredge-End";
      },
      goal: function (s) {
        if (s.black_oath_night_list_stage === "resolved") {
          if (s.black_oath_night_list_resolution === "completed") return "The night delivery circuit has been settled and your cut paid.";
          return "The run went sour in the lane; a purse was lost to alley skimmers.";
        }
        if (s.black_oath_night_list_stop === "boat_sheds") return "Collect two tied leather purses from the back sill of the third boat-shed.";
        if (s.black_oath_night_list_stop === "alley_shrine") return "Trade the first purse for an oilcloth packet at the flooded shrine steps.";
        if (s.black_oath_night_list_stop === "lamp_stair") return "Deliver the packet behind the Lamp Stair cookshop and collect the return purse.";
        if (s.black_oath_night_list_stop === "return" || s.black_oath_night_list_stop === "ambush") return "Carry the collected coin and parcel safely back to the room above Duckboard Market.";
        return "Complete the night delivery circuit for the woman above Duckboard Market.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.black_oath_night_list_clue_sheds)) c.push("The boat-shed drop pays regular syndicate dues directly into the Oath's clearinghouse.");
        if (truthy(s.black_oath_night_list_clue_shrine)) c.push("The flooded steps under the alley shrine are a blind drop for waterborne contraband.");
        if (truthy(s.black_oath_night_list_clue_skimmers)) c.push("Alley skimmers and desperate dock-hands stake out late couriers in the drain cuts around Lamp Stair.");
        if (s.black_oath_night_list_resolution === "completed") c.push("You delivered the run without incident and proved yourself a reliable courier to the Black Oath.");
        else if (s.black_oath_night_list_resolution === "failed") c.push("You were jumped in the narrow lane and lost one of the purses before reaching the safehouse.");
        return c;
      },
      active: function (s) { return s.black_oath_night_list_stage === "active"; }
    },
    {
      id: "black_oath_short_purse", title: "The Short Purse",
      giver: function (s) { return truthy(s.black_oath_edra_named) ? "Edra" : "The Woman Upstairs"; },
      place: function (s) {
        if (s.short_purse_stage === "completed") return "Completed";
        if (s.short_purse_resolution && s.short_purse_resolution !== "none") return "Dredge-End · Duckboard Market";
        if (truthy(s.short_purse_clue_orren)) return "Dredge-End · High Wharf Ramp";
        if (truthy(s.short_purse_clue_derry)) return "Dredge-End · Lamp Stair";
        return "Dredge-End · Boat-Sheds";
      },
      goal: function (s) {
        if (s.short_purse_stage === "completed") return "The slip fund has been settled and Tessa Kell's buyout secured.";
        if (s.short_purse_resolution && s.short_purse_resolution !== "none") return "Return the twenty-four coppers to the woman upstairs above Duckboard Market.";
        if (truthy(s.short_purse_clue_orren)) return "Confront Orren at his toll-post and recover the twenty-four coppers.";
        if (truthy(s.short_purse_clue_derry)) return "Track down young Derry at Lamp Stair and find what he did with the coppers.";
        return "Find where the twenty-four coppers from the boat-shed slip fund went.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.short_purse_clue_wire)) c.push("The tin's lock was slipped open with an oiled copper wire, not smashed.");
        else if (truthy(s.short_purse_clue_lock)) c.push("The tin's lock was not forced; whoever took the coin had a tool or a key, and knew where the box was kept.");
        if (truthy(s.short_purse_clue_derry)) c.push("Young Derry, Joram's sixteen-year-old partner, took the coppers and bolted toward Lamp Stair clutching his coat.");
        if (truthy(s.short_purse_clue_orren)) c.push("Orren extorted the twenty-four coppers from Derry as an illegal arrears payment, then threatened to chain the skiff anyway.");
        if (s.short_purse_resolution === "recovered_enforced") c.push("You backed down Orren with iron authority, forcing him to return the twenty-four coppers in full.");
        else if (s.short_purse_resolution === "covered_pocket") c.push("You covered the twenty-four coppers from your own pouch, shielding Derry from exposure.");
        else if (s.short_purse_resolution === "brokered_compromise") c.push("You trapped Orren in an illegal shakedown, reclaiming twelve coppers while the boat crew rallied to pool the rest.");
        else if (s.short_purse_resolution === "failed_muscle") c.push("Orren resisted your demands with armed guards; the woman upstairs sent heavy enforcers to break his door, docking your cut for the lack of finesse.");
        return c;
      },
      active: function (s) { return s.short_purse_stage === "active"; }
    },
    {
      id: "black_oath_third_vote", title: "The Third Vote",
      giver: function (s) { return truthy(s.met_cade) ? "Cade, the Black Oath" : "Korrigan"; },
      place: function (s) {
        if (s.third_vote_stage === "completed") return "Completed";
        if (s.third_vote_stage === "active") return "Dredge-End · Lamp Stair Water-Gate";
        return "Dredge-End · Upper Gangways";
      },
      goal: function (s) {
        if (s.third_vote_stage === "completed") return "Cade dropped his objection and you swore into the Black Oath before the Table.";
        if (s.third_vote_stage === "active") return "Meet Cade at the seawall water-gate steps off Lamp Stair on Tideday at Dusk or Night and ride muscle on his marsh pickup.";
        return "Tell Korrigan at the Gangway Loft whenever you are ready to be walked down to the First Chair.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.met_yara)) c.push("Edra and Korrigan approved your promotion to Sworn, and First Chair Yara's vote does not count under Oath law.");
        if (truthy(s.met_cade) && s.third_vote_stage === "active") c.push("Cade used his Chair's objection to block your swearing-in, demanding you ride muscle on his Tideday night pickup off a marsh ship before he drops it.");
        if (s.third_vote_stage === "completed") {
          c.push("You survived the ten-man ambush aboard the smuggling barque, brought the cargo back whole, and paid your silver mark into the burial fund.");
          if (truthy(s.third_vote_all_lived)) c.push("Every one of Cade's crew came off the barque alive.");
          c.push("You are Sworn to the Black Oath, and The Blind Arch off Lamp Stair opens to your knock.");
        }
        return c;
      },
      active: function (s) { return s.third_vote_stage === "active"; }
    },
    {
      id: "innocent_smile", title: "The Innocent Smile", place: "Valen Reach",
      giver: "Alyndra, the Wanderer",
      goal: function (s) { return "Meet Alyndra at first light and travel the coastal bluffs to the Imperial vault." },
      clues: function (s) {
        var c = [];
        if (truthy(s.aly_monologue)) c.push("Alyndra gave you a tragic tale that sounded like it's been praticed to perfection.");
        if (truthy(s.aly_knife_work)) c.push("Despite her innocent demeanor, Alyndra is skilled with a knife and possess a duelist rapier.");
        if (truthy(s.aly_hands)) c.push("You suspect that Alyndra has lived a much tougher life than she initially informed you about.");
        if (truthy(s.aly_gear_prepared)) c.push("Despite her claims of being a former barmaid with only a few months on the road, she carries her gear with the unthinking economy of someone much more experienced.");
        return c;
      },
      active: function (s) { return s.aly_quest_stage === "active"; }
    },
    {
      id: "marlcross_early_bird",
      title: "No Early Bird",
      place: "Marlcross",
      giver: "Hanna Croft, The Wayfarer's Rest",
      goal: function (s) {
        var st = Number(s.mc_eb_stage) || 0;
        if (st === 1) return "Get Hanna Croft clear of the drunken carters by the threshing yard.";
        if (st === 2) return "Walk Hanna Croft safely home to her grandmother's cottage south of Marlcross.";
        if (st === 3) {
          if (truthy(s.mc_eb_has_bottle) || truthy(s.has_wine)) {
            return "Climb up to the windmill on Marlcross's ridge at dusk or night to meet Hanna Croft.";
          }
          return "Find a bottle of wine (Tamsin Pike at the Wayfarer's Rest may have one) and meet Hanna Croft at the windmill on the ridge at dusk or night.";
        }
        return "See Hanna Croft safely home in Marlcross.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.mc_eb_brawled_carters)) c.push("You drove three drunken road carters off Hanna beside the threshing yard.");
        else if (Number(s.mc_eb_stage) >= 2) c.push("You got the drunken carters off Hanna by the threshing yard without a brawl.");
        if (truthy(s.mc_eb_saw_black_dogs)) c.push("Hungry ridge wolves prowl the southern ox pasture and slope once the village lamps go out.");
        if (Number(s.mc_eb_stage) >= 3) c.push("Hanna reached her grandmother's cottage safely and asked you to meet her at the windmill on the ridge after sundown with wine.");
        if (truthy(s.mc_eb_has_bottle)) c.push("You bought a stoppered bottle of cellar wine from Tamsin Pike.");
        return c;
      },
      active: function (s) {
        var st = Number(s.mc_eb_stage) || 0;
        return st >= 1 && st < 5;
      }
    },

    {
      id: "timbermouth_lovely_letter",
      title: "A Lovely Letter",
      place: "Timbermouth",
      giver: function (s) {
        if (s.tm_ll_first === "loran") return "Loran, the Bowyer's Bench";
        if (s.tm_ll_first === "callum") return "Callum Mercer, The Split Pine";
        return "Timbermouth";
      },
      goal: function (s) {
        var st = Number(s.tm_ll_stage) || 0;
        if (st === 2) {
          if (s.tm_ll_winner === "loran") return "Tell Loran at the bowyer's bench in Workshops' Lane that Clara wants to see him.";
          if (s.tm_ll_winner === "callum") return "Tell Callum Mercer at The Split Pine that Clara wants to see him.";
        }
        if (truthy(s.tm_ll_has_loran_fake) && truthy(s.tm_ll_has_callum_fake)) {
          return "Bring the two forged letters to Clara Marlow at Marlow's General Store.";
        }
        if (truthy(s.tm_ll_honest_loran)) return "Deliver Loran's honest note to Clara Marlow at Marlow's General Store.";
        if (truthy(s.tm_ll_honest_callum)) return "Deliver Callum Mercer's honest note to Clara Marlow at Marlow's General Store.";
        return "Decide what to do with the forged letter meant for Clara Marlow at Marlow's General Store.";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.tm_ll_has_loran_fake)) c.push("Loran at the bowyer's bench wrote an insulting fake letter signed in Callum Mercer's name.");
        if (truthy(s.tm_ll_has_callum_fake)) c.push("Callum Mercer at The Split Pine wrote an insulting fake letter signed in Loran's name.");
        if (truthy(s.tm_ll_read_letter)) c.push("The forged letter's wording and ink are clumsy enough that Clara might spot who really wrote it.");
        if (truthy(s.tm_ll_honest_loran)) c.push("You talked Loran out of the forgery and took a plain, honest note for Clara instead.");
        if (truthy(s.tm_ll_honest_callum)) c.push("You talked Callum out of the forgery and took an honest note for Clara instead.");
        if (Number(s.tm_ll_stage) === 2) {
          c.push(s.tm_ll_winner === "loran"
            ? "Clara Marlow told you to send Loran her way after closing."
            : "Clara Marlow told you to send Callum Mercer her way after closing.");
        }
        return c;
      },
      active: function (s) {
        var st = Number(s.tm_ll_stage) || 0;
        return st >= 1 && st < 5;
      }
    },
    {
      id: "six_miles_east", title: "Six Miles East", place: "Esthorpe",
      giver: "Owen Yardley, Dennholt escort",
      active: function (s) { return Number(s.eth_sme_stage) >= 1 && Number(s.eth_sme_stage) <= 4; },
      goal: function (s) {
        var stage = Number(s.eth_sme_stage);
        if (stage === 1) return "Make up to two stops in Esthorpe or take Kellan east now.";
        if (stage === 2) return "Reach the Old Shearing Barn three miles east on the Oxworth road.";
        if (truthy(s.eth_sme_receipt)) return "Bring the signed receipt to Owen at The Bent Bow for six silver marks.";
        if (truthy(s.eth_sme_bought) || truthy(s.eth_sme_loss) || stage === 4) return "Report to Owen at The Bent Bow.";
        return "Keep Kellan in custody until the guards from Hartwell arrive. Get a signed receipt.";
      },
      clues: function (s) {
        var c = ["The guards from Hartwell are bringing a barred cart to the boundary stone. Look for a gold stag on forest green."];
        if (truthy(s.eth_sme_prep_hugh)) c.push("Hugh expects two short horn blasts and promised another silver mark for delivery.");
        if (truthy(s.eth_sme_prep_orla)) c.push("Orla showed you the sunken track and warned you about the west loft window.");
        if (truthy(s.eth_sme_knows_leak)) c.push("Owen recognized the grey coat with yellow stitching worn at the sheds by Hartwell’s cart gate.");
        if (truthy(s.eth_sme_knows_three)) c.push("Kellan expected three people on the ridge.");
        if (truthy(s.eth_sme_knows_stash) || truthy(s.eth_sme_bargain)) c.push("Kellan offered ten marks under the fieldstones north of the barn.");
        return c;
      }
    },
    {
      id: "caldby_hold_fold",
      title: "Hold the Fold",
      place: "Caldby",
      giver: function (s) {
        return truthy(s.met_ewan_hurst) ? "Ewan Hurst, The Bellwether" : "An older shepherd at The Bellwether";
      },
      goal: function (s) {
        var st = Number(s.cb_hf_stage) || 0;
        if (st === 2) return "Hold the West Slope Fold against the wolf pack and bring Nolan and Lyle Hurst back alive.";
        return "Prepare for dusk in Caldby or up at the West Slope Fold, then hold the flock with Nolan and Lyle Hurst.";
      },
      clues: function (s) {
        var c = [];
        if (Number(s.cb_hf_stage) >= 1) {
          c.push("Grey wolves out of the Azure Lake woods have hit Ewan Hurst's west fold twice in four nights; Ewan pooled five silver marks with three neighbors to hold the ewes and bring both his sons back alive.");
        }
        if (truthy(s.cb_hf_prep_colm)) {
          c.push("Colm Wetherby says three neighbor families share that fold's breeding ewes, Ewan's wool clip is pledged to a Harwick buyer, and Harwick's quartermaster put Nolan on the next levy roll.");
        }
        if (truthy(s.cb_hf_prep_dagna)) {
          c.push("Dagna Copperpot says thick pine smoke and iron clatter turn ordinary wolves, and young Lyle shoots straightest from behind a stone wall.");
        }
        if (truthy(s.cb_hf_prep_wall)) {
          c.push("You mended the broken west hurdle, narrowing the breach into a tight gap.");
        }
        if (truthy(s.cb_hf_knows_bait)) {
          c.push("Nolan secretly dragged a stillborn lamb outside the west gap two nights ago, drawing four wolves led by a massive scarred grey alpha.");
        }
        if (truthy(s.cb_hf_prep_fire)) {
          c.push("You stacked resinous pine brush along the wood edge outside the west gap.");
        }
        if (truthy(s.cb_hf_boys_steady)) {
          c.push("Nolan agreed to hold the stone wall beside you and keep Lyle up on the raised bank with his sling.");
        }
        return c;
      },
      active: function (s) {
        var st = Number(s.cb_hf_stage) || 0;
        return st >= 1 && st < 5;
      }
    },
    {
      id: "addercombe_uncut_coat",
      title: "The Uncut Coat",
      place: "Addercombe",
      giver: function (s) { return "Rafe Sutton, The Old Levy Store"; },
      goal: function (s) {
        var st = Number(s.adc_uc_stage) || 0;
        if (st >= 3) return "Take what you found on the Dennholt road back to Rafe Sutton.";
        if (truthy(s.adc_uc_corbin_done)) {
          if (truthy(s.adc_uc_knows_pryce_name)) return "Find Sergeant Halden Pryce's camp a mile south on the Dennholt road and learn what his watch book hides.";
          return "Follow the soldier's sergeant south on the Dennholt road and learn what happened to Toby Barker.";
        }
        return "Ask the soldier at The Old Stirrup how Toby Barker's coat left Carrowmark.";
      },
      clues: function (s) {
        var c = [];
        if (Number(s.adc_uc_stage) >= 1) {
          c.push("Rafe Sutton bought back a studded gambeson he patched himself for Toby Barker, the Addercombe levy boy Carrowmark reported lost on border watch. It has no cut and no blood, its white-thorn badge was picked off, and both cuffs carry shackle rust.");
        }
        if (truthy(s.met_corbin_moss) && truthy(s.adc_uc_knows_hanging)) {
          c.push("Corbin Moss, the discharged Harwick levy who sold the coat, says Sergeant Halden Pryce worked Harwick's men double night watches at Iron Gap until Toby broke and ran, and that Toby was hanged in Carrowmark's yard.");
        } else if (truthy(s.adc_uc_corbin_done)) {
          c.push("The soldier who sold the coat wouldn't talk and went south down the Dennholt road to his sergeant.");
        }
        if (truthy(s.adc_uc_knows_pryce_name)) {
          c.push("Sergeant Halden Pryce of Carrowmark is resting his horses a mile south on the Dennholt road, carrying the garrison's watch book.");
        }
        if (truthy(s.adc_uc_prep_marion)) {
          c.push("Marion Cole's copy of Carrowmark's note, signed by Sgt. H. Pryce, says Toby was lost on border watch with his kit, and four months of his pay never came home.");
        }
        if (truthy(s.adc_uc_prep_mabel)) {
          c.push("Mabel Pryor saw three riders in Gault blue and gold go south with a grey mule; they meant to stop at the split pine a mile down the road.");
        }
        if (truthy(s.adc_uc_horse_tip)) {
          c.push("Pryce's bay gelding says the heavy man keeps his papers in the satchel by the tree.");
        }
        return c;
      },
      active: function (s) {
        var st = Number(s.adc_uc_stage) || 0;
        return st >= 1 && st < 4;
      }
    },
    {
      // Double Watch (harwick/addercombe/double_watch.txt, forts/carrowmark_watch.txt)
      id: "addercombe_double_watch",
      title: "Double Watch",
      place: "Addercombe",
      giver: function (s) { return "Marion Cole, The Reeve's Hall"; },
      goal: function (s) {
        var st = Number(s.adc_dw_stage) || 0;
        if (st >= 3) {
          if (s.adc_dw_ending === "fair_watch") return "Take Tove's family to Lady Hollis at Dennholt, and swear to what you saw at Harwick Castle.";
          if (s.adc_dw_ending === "sent_back") return "Swear to what you saw at Harwick Castle.";
          if (s.adc_dw_ending === "silence") return "Go to Harwick Castle, and swear that the watches were even.";
          return "Go back to Addercombe and tell Marion Cole.";
        }
        if (st >= 2) return "Stand three nights on the low post at Iron Gap, and count who else stands them.";
        if (Number(s.adc_dw_wagon_day) > 0) return "Be at Addercombe's muster yard before nine in the morning, when the supply wagon leaves for Carrowmark.";
        return "Go up to Thorne Hall with Elinor and ask Sir Gervase for Toby Barker's place.";
      },
      clues: function (s) {
        var c = [];
        if (Number(s.adc_dw_stage) >= 1) {
          c.push("Lord Ashdown says every man at Carrowmark stands guard the same number of nights, and that Addercombe's numbers were stolen and changed. Somebody has to stand three nights up there, count who else does, and swear to it in Harwick.");
        }
        if (truthy(s.met_bennet_cole) && Number(s.adc_dw_stage) < 3) {
          c.push(Number(s.adc_dw_stage) >= 2
            ? "Marion's son Bennet Cole is on the low post with you, and so is Hew Sayer, a shepherd from Caldby."
            : "Marion's son Bennet Cole is going up on the same wagon.");
        }
        if (Number(s.adc_dw_wagon_day) > 0) {
          c.push(truthy(s.adc_dw_letter)
            ? "Sir Gervase gave you the white thorn badge and a letter that says you're a man of House Thorne. If Lord Ashdown has a complaint, he has to bring it to Sir Gervase's court."
            : "Sir Gervase won't put his name behind you. You're going up on Marion's word.");
        }
        if (truthy(s.adc_dw_beast_named)) {
          c.push("Pryce says it's a leucrotta. It learns what people say, and says it back to them to lure them outside.");
        } else if (truthy(s.adc_dw_mimic) || truthy(s.adc_dw_knows_toby)) {
          c.push("Something out in the fog repeats the voices it has heard. It can't answer a question.");
        }
        if (truthy(s.adc_dw_proof)) {
          c.push(s.adc_dw_ending === "silence"
            ? "Lord Ashdown burned the page you took from the watch book."
            : "You took a page from the watch book. Harwick's men stand three nights in four, and every one of them has made his mark beside it.");
        }
        if (truthy(s.adc_dw_pine)) {
          c.push("Nine chewed belts are lying in a crack in the cliff above the stream, some with Harwick's crimson still caught in the buckles.");
        }
        if (truthy(s.adc_dw_knows_toby)) {
          c.push("Toby Barker ran to the gate and begged, and Lord Ashdown told them to leave it shut.");
        }
        if (truthy(s.adc_dw_pryce_help) && !(Number(s.adc_dw_stage) >= 3)) {
          c.push("Sergeant Pryce has put two men he trusts over the gate.");
        }
        return c;
      },
      active: function (s) {
        var st = Number(s.adc_dw_stage) || 0;
        return st >= 1 && st < 4;
      }
    },
    {
      id: "stolen_raven", title: "Under a Stolen Raven",
      place: function (s) {
        var st = Number(s.sr_stage) || 0;
        if (st === 3) return "Port Valen · The Carrion Compound";
        if (st === 2) return "The Splitjaw Ravines";
        return "Whitefold · The White Ram";
      },
      giver: "Captain Joshua Vane, the Carrion Compound",
      goal: function (s) {
        var st = Number(s.sr_stage) || 0;
        if (st === 3) return "Report to Captain Vane at the contract office in the Carrion Compound by day.";
        if (st === 2) return "Find Sergeant Penrose's detachment in the Splitjaw Ravines and recover the strongbox.";
        return "Meet Corporal Ros Hay and her squad at the White Ram in Whitefold.";
      },
      clues: function (s) {
        var c = [];
        if ((Number(s.sr_stage) || 0) >= 2) c.push("The deserters come down to Whitefold's outer pasture for sheep at dusk.");
        if (truthy(s.sr_knows_split)) c.push("Penrose has eleven loyalists with him; six others only went along and may lay down their arms for a hearing.");
        if (truthy(s.sr_knows_track)) c.push("A narrow goat track runs above the gully rim that the lookouts do not watch.");
        return c;
      },
      active: function (s) {
        var st = Number(s.sr_stage) || 0;
        return st >= 1 && st <= 3 && !truthy(s.sr_report_done);
      }
    }

  ];

  // Hiring Hall jobs, courier parcels and bounties are listed under their own heading.
  window.QUESTLOG.forEach(function (q) {
    if (/^(hall_|courier_|bounty_)/.test(q.id)) { q.group = "job"; }
  });
})();
