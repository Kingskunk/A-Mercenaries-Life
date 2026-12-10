/*
 * RP WEEKLY SCHEDULES: WESTERN VALE (Palmcote, Oxworth, Hartwell).
 * Format: rp-schedules/registry.js.
 */
(function () {
  "use strict";

  RPSchedules.add("lina_verner", {
    Ironday: "Early shift on the upper terraces picking olives and sorting bruised fruit before the pressing-house scale opens.",
    Tideday: "Carries morning baskets down to the weighing yard, then checks on her mother Berta and hauls fresh water from the roofed well.",
    Marketday: "Helps load oil casks onto the Hartwell road carts at dawn, then picks up flour, salt, and greens when the village stalls set out.",
    Hearthday: "Full day on the middle terraces trimming suckers and gathering windfalls, followed by mending torn picking sacks by the hearth.",
    Forgeday: "Washes linen and work skirts at the roofed well in the morning, then helps Berta air bedding and stack firewood before the weekend.",
    Greyday: "Long picking shift before the rest day, settling her week's basket totals at the pressing house and fetching a fresh loaf from Odda Pellam's oven.",
    Hallowday: "Rest day off the terraces; sleeps past sunrise, shares a slow noon meal with her mother Berta, and sits by the fire soaking her sore feet."
  });

  function davenGone(s) {
    if (!s) return false;
    if (s.ox_hh_daven_dead === true || s.ox_hh_daven_dead === "true") return true;
    var e = s.ox_hh_ending;
    return e === "yard_blood" || e === "exposed_to_bram" || e === "fled_yard";
  }

  function davenAvoidsOxworth(s) {
    return davenGone(s) || (s && s.ox_hh_ending === "extorted");
  }

  RPSchedules.add("vera_marsh", {
    Ironday: "Goes over cattle and hide ledgers at her sideboard in Hartwell, checking the previous week's figures before the town clerks open.",
    Tideday: "Walks down to Hartwell Market and the guild clerks to settle salt, tallow, and cartage notes before packing her saddlebags for Oxworth.",
    Marketday: function (s) {
      if (s && s.ox_hh_ending === "exposed_to_bram" && !(s.ox_hh_daven_dead === true || s.ox_hh_daven_dead === "true")) {
        return "Rides out alone to Oxworth for Marketday to settle their hide contracts while Daven sits in Hartwell's lockup, taking the upstairs end room at The Yoke & Horn for the evening.";
      }
      if (s && s.ox_hh_ending === "extorted") {
        return "Rides out alone to Oxworth for Marketday since Daven refuses to show his face there anymore, bargaining hides and taking the upstairs end room at The Yoke & Horn for the evening.";
      }
      if (davenAvoidsOxworth(s)) {
        return "Rides out alone to Oxworth for Marketday to bargain hide and cattle accounts with the drovers, taking the upstairs end room at The Yoke & Horn for the evening.";
      }
      return "Rides out to Oxworth with her husband Daven for Marketday and sits upstairs at The Yoke & Horn while he drinks and throws bone dice below.";
    },
    Hearthday: function (s) {
      if (davenGone(s)) {
        return "Rides back along the six-mile road from Oxworth to Hartwell in the morning, airs out the townhouse on Stonehouse Lane, and records the Marketday bargains in her ledger.";
      }
      return "Rides back from Oxworth to Hartwell in the morning, records the Marketday figures at her sideboard, and has the parlor to herself while Daven is out at the counting-house and cattle yards until dusk.";
    },
    Forgeday: "Meets hide buyers and messengers from the merchant houses in Hartwell, sends out coin drafts, and stops by the vintner for red wine and cedar soap.",
    Greyday: "Quiet accounts day at the townhouse on Stonehouse Lane: balances the week's coin box, reads through next week's grazing contracts, and takes a hot bath.",
    Hallowday: "Rest day behind bolted blue shutters on Stonehouse Lane: sleeps late, drinks red wine by the small coal hearth, and refuses business callers."
  });
})();
