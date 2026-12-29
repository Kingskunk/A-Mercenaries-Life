/*
 * RP KNOWLEDGE: TIMBERMOUTH. The timber town's people and places, as its own people know them. Facts from
 * lorebook-timbermouth.js. A character whose knowledge.home is "timbermouth" reaches this pool at learned; a character
 * whose home runs a caravan to Timbermouth reaches its common texts (rp.js knowledgeReach). Format: rp-knowledge/registry.js.
 */
(function () {
  function truthy(v) { return v === true || v === "true"; }

  RPKnowledge.pool("timbermouth", {
    title: "Timbermouth",
    entries: [
      {
        id: "tm_factors_hall", title: "The Timbermouth Factor's Hall", aliases: ["the Factor's Hall", "Factor's Hall", "the river-serpent banner"], see: "timbermouth",
        common: "The Gilded Scales' office on the square and the only stone building in town, under the river-serpent banner. Two clerks in black coats keep its long counter: deposits and Letters of Credit, the seals, and brass Insignia for anyone who has none. Its board carries the forecast, the road notices and the caravan postings.",
        learned: "The Gilded Scales' office on the square and the only stone building in town, under the river-serpent banner. Two clerks in black coats keep its long counter: deposits and Letters of Credit, the seals, and brass Insignia for anyone who has none. A Letter of Credit there is the same as one at the head house in Port Valen. The Factor of Timbermouth, Judith Thorley, keeps the office at the back."
      },
      {
        id: "house_thorley", title: "House Thorley", aliases: ["the Thorleys", "Thorley", "Judith Thorley", "the Factor of Timbermouth", "the grey ox"], see: "judith_thorley",
        common: "The carrying house seated at Timbermouth, under a grey ox. The Thorleys haul other people's goods by road, sell nothing of their own, and pay for any load lost on the way. Judith Thorley, a broad woman in her late forties with a nose once broken and set crooked, heads it and is the Factor of Timbermouth.",
        learned: "The carrying house seated at Timbermouth, under a grey ox, and the newest of the nine Council Houses that sit with the three Charter Houses over the Valen Reach. The Thorleys haul other people's goods by road, sell nothing of their own, and pay for any load lost on the way; Judith Thorley says they run more wagons than any other house on the Council. She heads the house and is the Factor of Timbermouth, as her father was."
      },
      {
        id: "split_pine", title: "The Split Pine", aliases: ["Split Pine", "the Split Pine Inn", "Ressa", "Ressa Hale"], see: "ressa",
        common: "The long two-storey timber inn at the road end of the square, with a split pine trunk by the door and a cobbled yard for wagons. Ressa Hale keeps it, a broad woman with an iron-grey braid and rope scars on her forearms. She and her brother Oswin drove freight on the river road for eleven years before they split it: she keeps this end, he keeps the Wagoner's Rest outside Port Valen."
      },
      {
        id: "marlows_store", title: "Marlow's General Store", aliases: ["Marlow's", "the general store", "Jonas Marlow", "Jonas"], see: "marlow",
        common: "The deep, plank-floored shop beside the Market's yard gate that sells by weight and measure: rope, lanterns, harness, feed and nails, under a beam-scale. Jonas Marlow, lean and quiet with a pencil behind each ear, keeps the counter; his younger sister Clara keeps the books."
      },
      {
        id: "workshops_lane", title: "The Workshops' Lane", aliases: ["Workshops' Lane", "the wheelwright's", "Edda Roan", "Edda", "Roan's Wheel Shop", "the bowyer's"], see: "edda_roan",
        common: function (s) {
          var t = "The lane of open-fronted benches beside the sawmill: a wheelwright's at its head, then a cooper's, a wainwright's, a bowyer's and a small forge. Edda Roan, the wheelwright, a hard, square woman who judges ash by the sound it makes, gathers the lane's finished work at her counter.";
          if (Number(s.tm_sa_day) > 0 && s.tm_sa_ending === "named") return t + " Everyone knows she sold two sets of wheels of wet ash to Ludo Prosser, knowing it: one broke and crushed Garth Pruett's leg, and she let him take the blame. She admitted it at the Split Pine and lost her Port Valen order.";
          if (Number(s.tm_sa_day) > 0 && s.tm_sa_ending === "lost") return t + " Everyone knows she sold two sets of wheels of wet ash to Ludo Prosser, knowing it: one broke and crushed Garth Pruett's leg, and the other killed a young driver, Tibbet. She admitted it herself at the Split Pine, and she makes no wheels now.";
          return t;
        }
      },
      {
        id: "timber_trade", title: "The timber trade", aliases: ["the sawmill", "graded ash", "ash timber", "the timber sheds", "log rafts", "log riders"],
        common: "Timbermouth lives on the forest. The Ashrun turns the sawmill below the town, graded ash dries under open sheds, and log riders bring rafts of timber down the Ashrun. Slow-grown Longshade ash carries a load where fast-grown wood snaps, so wheelwrights and wainwrights across the Reach want it."
      },
      {
        id: "sefton_strickland", title: "Sefton Strickland", aliases: ["Strickland", "Sefton", "the landholder"], see: "sefton_strickland",
        common: function (s) {
          if (s.bc_aq_ending === "answered") return "A calm, grey-bearded landholder in a dark red coat who used to buy up land around Timbermouth and Barleycross and lend money against farms. He brought a false loan to the Factor's Hall with Emmet Rowe's name on it, and Rowe, a Barleycross farmer, asked him about it in front of everybody. The watch took him away in irons, and the Hall has his land now.";
          return "A calm, grey-bearded landholder in a dark red coat who buys up land around Timbermouth and Barleycross and lends money against farms.";
        }
      },
      {
        id: "ashstone_barrow", title: "The Ashstone Barrow", aliases: ["Ashstone Barrow", "the barrow", "the scorched tomb"], see: "ashstone_barrow",
        common: "An old stone tomb cut into a rocky hill off the forest road, between the Longshade and the Brackwater Marshes. A broad stair climbs between ruined arches to a dark doorway, every stone streaked black as if by a fire long ago. Brigands camp at the top of the stair, and sensible folk go round."
      }
    ]
  });
})();
