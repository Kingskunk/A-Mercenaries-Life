/*
 * LOREBOOK: TIMBERMOUTH -- the road town up the western arm of the river, north-west of Port Valen (a placeholder entry, 2026-10-07).
 *
 * Same entry format as lorebook-data.js (see the header there). This file only adds to window.LOREBOOK, so it must be loaded after lorebook-data.js. The entry unlocks on
 * timbermouth_seen, set the first time the player reaches the hub (scenes/timbermouth/timbermouth.txt), and says only what the arrival shows: the road town, the signboard, the
 * stacked ash, the Gilded Scales' banner over the Factor's Hall and the six places. Later developments go in a function body gated on the flag that records them, never in the
 * base text. The design record is quest/TIMBERMOUTH_PLAN.md, which is author-only and never loaded.
 */
(function () {
  "use strict";

  var L = window.LOREBOOK;
  if (!L || !L.entries) return;
  function truthy(v) { return v === true || v === "true"; }
  // Linnet Pellam is eight in the year of the farm deal (pf_deal_year, pellam_farm_deal.txt) and a year older each Aries, the calendar's new year.
  function linnetAge(s) { var y0 = Number(s.pf_deal_year) || 0, y = Number(s.calendar_year) || 0; return 8 + ((y0 > 0 && y > y0) ? (y - y0) : 0); }

  Array.prototype.push.apply(L.entries, [

    {
      id: "timbermouth", category: "places", title: "Timbermouth",
      sub: "A road town at the edge of the Longshade",
      tags: ["Timbermouth", "Valen Reach", "Gilded Scales", "Trade"], aliases: ["longshade", "longshade ash", "the longshade", "market", "sawmill", "factor's hall",
        "wagon lot", "carriers' lot", "wagon side", "the lot", "split pine inn", "inn", "stables", "stable yard", "room for the night",
        "workshops", "woodworkers' workshops", "roan's wheel shop", "wheelwright", "cooper", "wainwright", "bowyer",
        "general store", "marlow's", "general goods", "Timbermouth's Factor's Hall", "town hall", "counting house", "insignia", "notice board"],
      // Places of interest live here as gated paragraphs, not entries of their own (designer, 2026-11-29): the Wagon Lot, the Split Pine,
      // the Workshops' Lane, Marlow's General Store and the Timbermouth Factor's Hall.
      link: ["Timbermouth", "Split Pine Inn and Stables", "Split Pine Inn", "Split Pine", "Woodworkers' Workshops", "Roan's Wheel Shop",
        "Marlow's General Store", "Marlow's", "Timbermouth Factor's Hall", "Timbermouth's Factor's Hall"],
      unlock: function (s) {
        return truthy(s.timbermouth_seen) || truthy(s.tm_lot_seen) || truthy(s.tm_inn_seen) ||
          truthy(s.tm_works_seen) || truthy(s.tm_store_seen) || truthy(s.tm_hall_seen);
      },
      body: function (s) {
        var out = [
          "A road town of timber houses around a paved square, at the edge of the Longshade. Roads lead toward the river, the forest and the farm country, with only gateposts at their mouths.",
          "The Ashrun turns the sawmill below the town, and ranks of graded ash stand beneath open sheds. Workshops, the Market, the Split Pine and the Gilded Scales' Timbermouth Factor's Hall all open from the square."
        ];
        if (truthy(s.tm_hall_seen)) {
          out.push("The Timbermouth Factor's Hall is the Gilded Scales' local office and the only stone building on the square: a long, cool hall behind broad steps, under the river-serpent banner. Two clerks in black coats keep one long counter, the senior taking deposits and letters and the younger keeping the seals. A notice board by the door carries the forecast, the road notice and the postings, and a closed door at the back is the Town Factor's.");
          if (truthy(s.has_letter_of_credit)) {
            out.push("The Hall's counter keeps the same Letters of Credit as the Gilded Scales' head house in Port Valen, so a balance made in one can be drawn in the other.");
          }
          if (truthy(s.has_hall_insignia)) {
            out.push("The younger clerk issues the same brass insignia as Port Valen's Seals window, to anyone who has none, and reads the rank off it when it is shown.");
          }
        }
        if (truthy(s.tm_inn_seen)) {
          out.push("The Split Pine is a long two-storey house of dark timber at the road end of the square, with a split pine trunk standing by the door as its signpost. It offers beds and food, and an arch leads through to a cobbled yard with stalls and a lean-to for wagons." +
            (truthy(s.tm_inn_talk_house) ? " Rooms are kept one guest to a key." : ""));
        }
        if (truthy(s.tm_works_seen)) {
          out.push("The Workshops' Lane runs back from the square beside the sawmill: low, open-fronted shops with each bench set in the light of its doorway and its work hung in the rafters. A wheelwright's stands at the head of the lane, with a cooper's, a wainwright's and a bowyer's further down and a small forge at the far end." +
            (truthy(s.tm_roan_seen) ? " The wheelwright's counter gathers the lane's finished work, each piece branded with the bench that made it." : ""));
        }
        if (truthy(s.tm_store_seen)) {
          out.push("Marlow's General Store is a deep shop with a plank floor beside the Market's yard gate, under a board reading \"MARLOW. General goods, by weight and measure.\" Rope, lanterns and harness hang from its rafters and walls, sacks of feed and kegs of nails stand on the floor, and a beam-scale hangs over the counter.");
        }
        if (truthy(s.tm_lot_seen)) {
          out.push("The Wagon Lot is a fenced lot of trodden earth on the far side of the Market, open to the forest road, where wagons stand nose to tail and a lean-to keeps the oxen out of the worst of the weather. Caravans for Port Valen are made up there, and on another day for Alderford, by the farm road to Barleycross and the Crossfield Road with a night on the upland. The notice is pinned on the Factor's Hall board, and the wagon master pays only those who are in the column when it rolls.");
        }
        return out;
      },
      see: ["valen_reach", "gilded_scales", "ressa", "edda_roan", "marlow", "clara_marlow", "loran", "callum_mercer", "letters_of_credit", "scales_head_house", "wagon_yard", "longshade"]
    },

    {
      id: "longshade", category: "places", title: "The Longshade",
      sub: "The deep forest west of Timbermouth and the Ashrun",
      tags: ["Longshade", "Valen Reach", "Timbermouth"],
      aliases: ["Longshade", "the Longshade", "West Longshade", "Deep Longshade", "Bark's Glade", "Flùràlainn's Grove", "Watchtower", "Hidden Spring", "Root Hollow", "Trampled Clearing", "Circle of Ferns"],
      link: ["Longshade Forest", "Deep Longshade", "West Longshade", "Longshade"],
      unlock: function (s) {
        return truthy(s.timbermouth_seen) || truthy(s.ah_seen) || truthy(s.bc_seen) ||
          truthy(s.dg_seen_lsf_x1) || truthy(s.dg_seen_lsf_x2) ||
          truthy(s.lsf_trapper_met) || truthy(s.lsf_bark_met) || truthy(s.lsf_grove_seen);
      },
      body: function (s) {
        var out = [
          "A vast, dense forest stretching west of [[timbermouth|Timbermouth]] and [[barleycross|Barleycross]], fed by the headwaters of the Ashrun. Cutters, charcoal burners, and trappers work its outer edge around [[ashrun_holt|Ashrun Holt]], while narrow animal paths wind beneath a close canopy of pine, oak, and ash where open sky and wind quickly drop away."
        ];
        if (truthy(s.lsf_trapper_trust) && truthy(s.lsf_tower_viewed)) {
          out.push("A trapper named Thole lives in a log lodge beneath a thirty-foot timber lookout tower in a cut clearing. From its platform above the canopy you spotted a game trail running north into the deeper woods.");
        } else if (truthy(s.lsf_tower_viewed)) {
          out.push("In a cut clearing stands a log lodge with a thirty-foot timber lookout tower rising above the canopy; from its platform you spotted a game trail running north into the deeper woods.");
        } else if (truthy(s.lsf_trapper_trust)) {
          out.push("A trapper named Thole lives in a log lodge beneath a timber lookout tower in a cut clearing off the western trail.");
        } else if (truthy(s.lsf_trapper_met)) {
          out.push("A wary trapper lives in a log lodge beneath a timber lookout tower in a cut clearing off the western trail.");
        }
        if (truthy(s.lsf_spring_reached)) {
          out.push("Off the southeastern trails, a clear spring spills from a mossy seam of rock into a stone basin whose cold water eases deep fatigue.");
        }
        if (truthy(s.lsf_ferns_dug)) {
          out.push("Among the eastern trails lies a ring of ferns marking an old forest grave you uncovered.");
        }
        if (truthy(s.lsf_bear_healed) && truthy(s.lsf_cub_freed)) {
          out.push("In the northern woods, under the roots of a toppled pine, lives a brown bear you healed and reunited with her cub; the hollow is a safe place to rest.");
        } else if (truthy(s.lsf_bear_healed)) {
          out.push("In a hollow under the roots of a toppled pine in the northern woods, you eased a sick brown bear that still paces toward the east.");
        } else if (truthy(s.lsf_cub_freed)) {
          out.push("From a panther's tree in the northeastern woods you freed a stranded bear cub and sent it back toward its mother.");
        }
        if (truthy(s.lsf_bark_met)) {
          out.push("Deep beneath the boughs opens Bark's Glade, a hushed clearing around the ancient speaking oak [[bark|Bark]].");
        }
        if (truthy(s.lsf_grove_seen)) {
          out.push("Further along the northwest stream lies a secluded ring of broad trees around an old oak tended by the dryad [[fluralainn|Flùràlainn]].");
        }
        if (truthy(s.lsf_dubhar_dead)) {
          out.push("Since the poisoner by the northwest stream was put down, the water running out from the upper glades flows clear again.");
        }
        return out;
      },
      see: ["valen_reach", "timbermouth", "ashrun_holt", "barleycross", "bark", "fluralainn", "ashstone_barrow"]
    },

    {
      id: "ashstone_barrow", category: "places", title: "The Ashstone Barrow",
      sub: "A scorched stone tomb in a hill off the forest road",
      tags: ["Valen Reach", "Longshade"],
      aliases: ["Ashstone Barrow", "the Ashstone Barrow", "the barrow", "Coffin Hall", "Hall of Guardians", "Forgotten Shrine", "Factor's Office", "Webbed Hall", "Gilded Reliquary", "Weeping Cavern", "Emerald Artery", "Glacier's Spine", "Twin Crypt", "Deep Ashstone Barrow", "the deep barrow"],
      link: ["Ashstone Barrow", "The Ashstone Barrow"],
      unlock: function (s) {
        return truthy(s.ab_seen) || truthy(s.ab_x2_found) || truthy(s.nc_cori_met) || truthy(s.nc_osric_told);
      },
      body: function (s) {
        var out;
        if (truthy(s.ab_seen)) {
          out = [
            "An old stone tomb cut into a rocky hill off the forest road between the [[longshade|Longshade]] and the Brackwater Marshes. A broad stair climbs between ruined stone arches to a wall built into the hillside, every stone streaked black as if scorched long ago, with roots hanging over a dark doorway between two square pillars."
          ];
        } else if (truthy(s.ab_x2_found)) {
          out = [
            "An old stone tomb cut into a rocky hill between the [[longshade|Longshade]] and the Brackwater Marshes, with a hidden cave mouth opening onto a pool on the marsh side."
          ];
        } else if (truthy(s.nc_cori_met)) {
          out = [
            "An old tomb in a rocky hill up a track off the forest road toward the salt marsh. [[corisande_morvath|Corisande Morvath]] says its stones are black, and that her father [[severin_morvath|Severin]] went inside with a hired crew and has not come back out."
          ];
        } else {
          out = [
            "An old tomb off the forest road toward the salt marsh. [[rennick|Osric Rennick]] says his uncle [[severin_morvath|Severin Morvath]] went inside with Rook's hired thugs and a stolen amulet, and vanished."
          ];
        }
        if (truthy(s.ab_seen)) {
          if (s.ab_brigands === "dead") {
            out.push("Three brigands camped at the top of the stair beside the doorway until you killed them.");
          } else if (s.ab_brigands === "gone") {
            out.push("Three brigands camped at the top of the stair beside the doorway until you drove them off the hill.");
          } else {
            out.push("Three brigands camp at the top of the stair beside the doorway.");
          }
        }
        if (s.ab_shrine_read === "passed") {
          out.push("Past a hall of turning statues lies a buried shrine whose lettering under the soot names Azhmerel, the Keeper of the Unrotted, a god of the First Dynasty whose priests laid the dead in stone with their weapons and poured blood on the table so neither flesh nor iron would rot. Later emperors chiselled his face from the rock.");
        }
        if (truthy(s.ab_office_journal)) {
          out.push("In a chamber set up as a camp office, the Factor's green journal states that the barrow sits on a line of power in the ground: the dead laid on it rise and leave shards of bone veined with violet when broken, and deeper in a green growth weeps a black gum where that line runs close under the floor.");
        }
        if (truthy(s.dg_seen_asb_r8)) {
          out.push("Deeper beneath the hill, a cold stream runs through a high mossy cave lit by pale blue glowing mushrooms along the banks that weep a bitter black gum when cut.");
        }
        if (truthy(s.dg_seen_asb_r9)) {
          out.push("Beyond the stream lies a frozen cavern spanned by a natural stone bridge sheathed in pale ice, above a waterfall and a dark pool." + (s.ab_giant === "dead" ? " A young frost giant held the bridge until you killed it." : " A young frost giant sits halfway across the span."));
        }
        if (truthy(s.ab_x2_found) && truthy(s.ab_seen)) {
          out.push("From the pool below the falls, a hidden cave mouth opens out onto the Brackwater Marshes side of the hill.");
        }
        if (truthy(s.dg_seen_asb_r10)) {
          out.push("Past the frozen cavern lies the Twin Crypt, a vaulted hall ending at a pair of tall arched double doors of oak bound in iron, " + (truthy(s.ab_x3_open) ? "which opened for the dark amulet Severin wore." : "standing closed."));
        }
        if (truthy(s.dg_seen_dab_r1)) {
          out.push("Behind the doors, a warm passage leads into the deep barrow, where coals burn in a round chamber with nobody there to feed them.");
        }
        if (s.dab_murals === "seen") {
          out.push("The carved walls of a long hall in the deep barrow tell a story. A necromancer almost brought down an emperor, until a small band in hooded robes stopped him with dead soldiers of their own. Afterward they hunted others like him. The hieroglyphs match the ones on Severin's amulet.");
        } else if (s.dab_murals === "read") {
          out.push("The carved walls of a long hall in the deep barrow tell the story of the Via Secunda, the Second Road, an order of necromancers who served Azhmerel. They were founded after a necromancer almost destroyed the empire, and they hunted down anyone else who raised the dead. Their leaders wore amulets like Severin's.");
        }
        return out;
      },
      see: ["valen_reach", "longshade", "severin_morvath", "corisande_morvath", "rennick"]
    },

    {
      id: "ressa", category: "people", title: "Ressa Hale",
      sub: "Keeper of the Split Pine",
      role: "Innkeeper, the Split Pine (Timbermouth)",
      link: ["Ressa Hale", "Ressa"],
      tags: ["Timbermouth"], aliases: ["Ressa", "Hale", "keeper of the inn"],
      unlock: function (s) {
        return truthy(s.tm_inn_seen) || truthy(s.hale_ring_cassia_spoken) || truthy(s.hale_ring_oswin_spoken);
      },
      body: function (s) {
        var out;
        if (truthy(s.tm_inn_seen)) {
          out = [
            "A broad-shouldered human woman in her late forties with a long iron-grey braid and a weathered, wind-tanned face, her pale rope-burn scars showing along both forearms from eleven years hauling freight. Wearing a dark forest-green wool kirtle under a bleached-linen apron with a ring of brass keys at her belt, she stands behind the plank counter watching the yard. When you met her, she asked whether you needed a bed, food or room in the yard, and told you to mention an animal first."
          ];
        } else if (truthy(s.hale_ring_cassia_spoken)) {
          out = [
            "Cassia Rell identifies Ressa Hale as the keeper of the Split Pine in Timbermouth. She says Ressa had a family ring made from her parents' old gold."
          ];
        } else {
          out = [
            "Oswin Hale knew the ring as Ressa's at once. He says she lost it on the last freight run they made together, before she took the Split Pine in Timbermouth."
          ];
        }
        if (truthy(s.tm_inn_talk_brother)) {
          out.push("She and her brother Oswin drove freight along this road together for eleven years before they split it: he keeps the Wagoner's Rest at the Port Valen end, and she keeps the Split Pine at this one. She says her stew is the better.");
        }
        return out;
      },
      see: ["timbermouth", "oswin", "callum_mercer"]
    },

    {
      id: "edda_roan", category: "people", title: "Edda Roan",
      sub: "Wheelwright of the Workshops' Lane",
      role: "Wheelwright, Roan's Wheel Shop (Timbermouth)",
      link: ["Edda Roan", "Edda"],
      tags: ["Timbermouth"], aliases: ["Edda", "Roan", "wheelwright"],
      unlock: "tm_roan_seen",
      body: function (s) {
        var out = [
          "A square-built, muscular human woman in her mid-fifties with cropped bristling iron-grey hair, flint-grey eyes, and two old breaks in her left fingers that set crooked. Wearing a heavy split-cowhide work apron over an undyed smock, she works at a bench with a half-built wheel clamped before her."
        ];
        if (truthy(s.tm_works_talk_ash)) {
          out.push("She judges ash by sight and by sound: straight grain, run out nowhere, rings close together. Ash that grew fast looks as good as slow-grown wood, she says, and breaks like a carrot under load. She holds a stave to the ear and raps it to hear whether it is sound.");
        }
        if (s.tm_sa_ending === "named") {
          out.push("She sold Prosser two sets of wheels made from wet ash, and she knew it. Garth Pruett was crushed under one of them. When you said so in front of the wagoners at [[split_pine|the Split Pine]], she admitted it.");
        } else if (s.tm_sa_ending === "lost") {
          out.push("She sold Prosser two sets of wheels made from wet ash, and she knew it. One of them crushed [[garth_pruett|Garth Pruett]]'s leg and the other killed [[tibbet|Tibbet]]. She told the whole hall what she'd done. She doesn't make wheels now.");
        } else if (s.tm_sa_ending === "quiet" || s.tm_sa_ending === "sold") {
          out.push("She sold Prosser two sets of wheels made from wet ash, and she knew it. Garth Pruett was crushed under one of them. You didn't tell anybody.");
        } else if (truthy(s.tm_sa_edda_told)) {
          out.push("She told you she sold Prosser two sets of wheels made from wet ash, and that she knew it when she put her mark on them.");
        }
        return out;
      },
      see: ["timbermouth", "loran"]
    },

    {
      id: "imke_pruett", category: "people", title: "Imke Pruett",
      sub: "Garth Pruett's wife",
      role: "Wagon driver's wife (Timbermouth)",
      link: ["Imke Pruett", "Imke"],
      tags: ["Timbermouth"], aliases: ["Imke", "Pruett"],
      unlock: "met_imke_pruett",
      body: function (s) {
        var out = ["A freckled human woman in her thirties. Her husband [[garth_pruett|Garth]] was hurt when a wheel broke on his wagon, and his boss blamed him for it. She took the broken spoke round every table in [[split_pine|the Split Pine]] and asked the wagoners to help her."];
        if (s.tm_sa_ending === "named") out.push("You told the whole hall it was the wheels. Garth was paid what he was owed.");
        else if (s.tm_sa_ending === "quiet") out.push("You gave her three gold crowns and wouldn't say who they came from. She and Garth had to leave Timbermouth, because nobody there would give him a wagon.");
        else if (s.tm_sa_ending === "sold") out.push("You told her the wheels were sound. She knew it wasn't true. She and Garth left Timbermouth with nothing.");
        else if (s.tm_sa_ending === "lost") out.push("Garth's name was cleared and he was paid, but only after the same wheels had killed [[tibbet|Tibbet]].");
        return out;
      },
      see: ["garth_pruett", "ludo_prosser", "edda_roan"]
    },

    {
      id: "garth_pruett", category: "people", title: "Garth Pruett",
      sub: "A driver with a crushed leg",
      role: "Freight wagon driver (Timbermouth)",
      link: ["Garth Pruett", "Garth"],
      tags: ["Timbermouth"], aliases: ["Garth", "Pruett"],
      unlock: "met_imke_pruett",
      body: function (s) {
        var out = [truthy(s.met_garth_pruett)
          ? "A big human man with grey in his beard. He drove a freight wagon for [[ludo_prosser|Ludo Prosser]] until a back wheel broke on the first hill out of town and the wagon rolled onto his leg."
          : "[[imke_pruett|Imke Pruett]]'s husband. He drove a freight wagon for [[ludo_prosser|Ludo Prosser]] until a back wheel broke and the wagon rolled onto his leg."];
        if (truthy(s.tm_sa_clue_garth)) out.push("He was walking his oxen up the hill with a full load. He says nobody can rush an ox up a hill like that.");
        return out;
      },
      see: ["imke_pruett", "ludo_prosser"]
    },

    {
      id: "ludo_prosser", category: "people", title: "Ludo Prosser",
      sub: "Owns freight wagons",
      role: "Freight wagon owner (Timbermouth)",
      link: ["Ludo Prosser", "Prosser"],
      tags: ["Timbermouth"], aliases: ["Ludo", "Prosser"],
      unlock: "met_imke_pruett",
      body: function (s) {
        var out = ["A half-elf in a good wool coat. [[garth_pruett|Garth Pruett]] and [[tibbet|Tibbet]] drove for him. He said Garth broke the wheel by rushing the oxen, and he wouldn't pay him."];
        if (s.tm_sa_ending === "named" || s.tm_sa_ending === "lost") out.push("He paid Garth two gold crowns in the end, once [[edda_roan|Edda Roan]] had admitted the wheels were bad.");
        else if (s.tm_sa_ending === "sold") out.push("He paid you a gold crown to say the wheels were sound.");
        return out;
      },
      see: ["garth_pruett", "tibbet", "edda_roan"]
    },

    {
      id: "tibbet", category: "people", title: "Tibbet",
      sub: "Prosser's other driver",
      role: "Freight wagon driver (Timbermouth)",
      link: ["Tibbet"],
      tags: ["Timbermouth"], aliases: ["Tibbet"],
      unlock: function (s) { return Number(s.tm_sa_stage) >= 2 || s.tm_sa_ending === "lost"; },
      body: function (s) {
        var out = ["A human driver, nineteen years old. He drives for [[ludo_prosser|Ludo Prosser]], and his wagon had wheels from the same batch as [[garth_pruett|Garth Pruett]]'s."];
        if (s.tm_sa_tibbet === "dead") out = ["He drove for [[ludo_prosser|Ludo Prosser]], on wheels from the same batch as [[garth_pruett|Garth Pruett]]'s. One of them broke on the first hill out of town, and the wagon killed him. He was nineteen."];
        else if (s.tm_sa_tibbet === "alive") out.push("The wheel broke on the first hill out of town. You got him out alive.");
        return out;
      },
      see: ["ludo_prosser", "garth_pruett"]
    },

    {
      id: "barleycross", category: "places", title: "Barleycross",
      sub: "A farming village six miles from Timbermouth",
      tags: ["Barleycross", "Valen Reach", "Timbermouth", "Trade"], aliases: ["farming village", "farm country", "gathering hall", "the lane", "lane market", "common pasture"],
      link: ["Barleycross"],
      unlock: "bc_seen",
      body: function (s) {
        var out = [
          "An unwalled farming village spread around a broad common where four farm roads meet. Some forty farmsteads stand behind their hedges, with barley, oats, roots, hay meadows and pastures running out around them; a brook turns the grain mill at the southern edge, while the timber Gathering Hall faces the common."
        ];
        if (truthy(s.bc_lane_seen)) {
          out.push("The Lane is its one street, running south from the common between farmsteads of every size. By day, households put out watched baskets and crates at their gates, making an open market for farm goods; a traveller can also pay for a hayloft bed.");
        }
        if (truthy(s.bc_pasture_seen)) {
          out.push("The common pasture by the brook holds sheep and cattle, and a row of rail pens where families keep their working horses and mules.");
        }
        if (truthy(s.pf_owned)) {
          out.push("You own a half share in the Pellam farm at the far end of the Lane: a low farmhouse with the byre under the same roof, a strip of field behind it, and a straw bed for you in the loft. Merel Pellam runs it.");
        } else if (s.pf_stage === "sold") {
          out.push("The Pellam farm at the far end of the Lane was sold to a Timbermouth landholder, and its field has gone under his plough.");
        }
        return out;
      },
      see: ["valen_reach", "wenna_hart", "timbermouth", "alyndra"]
    },

    {
      id: "wenna_hart", category: "people", title: "Wenna Hart",
      sub: "Village head of Barleycross",
      role: "Village head, Barleycross",
      link: ["Wenna Hart", "Wenna"],
      tags: ["Barleycross"], aliases: ["Wenna", "Hart", "village head"],
      unlock: "bc_head_seen",
      body: function (s) {
        return [
          "A robust, apple-cheeked halfling woman in her early fifties with curly honey-brown hair salted with silver, wearing a worn sheepskin waistcoat over an ochre skirt. She is usually found on the bench outside the Gathering Hall with a folded packet of household papers across her knee, clogs swinging, and a cold cherrywood pipe between her teeth. She says she is village head because nobody else would take it.",
          "Her division is plain: village business belongs in the Hall, while idling belongs by the pond. Both, she says, keep people busy."
        ].concat(s.bc_sh_ending === "turned" ? ["Emmet Rowe stood against her for village head, and then read out the paper he had signed and told the Hall not to choose him. Every hand went up for her. She told them she wanted the job, and she is teaching Emmet to keep the seed book."]
          : s.bc_sh_ending === "exposed" ? ["Emmet Rowe stood against her for village head until you told the Hall what he had signed. Nearly every hand went up for her."]
            : s.bc_sh_ending === "close" ? ["She beat Emmet Rowe by three votes. With no money left for seed, she let Long Meadow to Sefton Strickland for ten years."]
              : s.bc_sh_ending === "bought" ? ["She beat Emmet Rowe by three votes, and nobody was more surprised than she was. With no money left for seed, she let Long Meadow to Sefton Strickland for ten years."] : []
        ).concat(s.bc_aq_ending === "answered" && truthy(s.bc_aq_wenna) ? ["She went to Timbermouth to speak up for Emmet at his hearing, and asked the whole Hall where the money had gone." + (s.bc_sh_ending === "close" || s.bc_sh_ending === "bought" ? " The village has Long Meadow back." : "")]
          : s.bc_aq_ending === "answered" ? ["She only heard about Emmet's hearing at Timbermouth afterward." + (s.bc_sh_ending === "close" || s.bc_sh_ending === "bought" ? " The village has Long Meadow back." : "")]
            : s.bc_aq_ending === "lost" ? ["Emmet and his family have lost their house to Strickland and gone to live in his wife's sister's barn."] : []
        ).concat(s.pf_winter === "fair" ? ["In the hard winter she came down to the Pellam farm for its spare grain, and you sold it to the Lane at the autumn price. She called it handsomely said."]
          : s.pf_winter === "lend" ? ["In the hard winter she came down to the Pellam farm for its spare grain, and laughed out loud when you lent it to Tam Garrow."]
            : s.pf_winter === "dear" ? ["In the hard winter she came down to the Pellam farm for its spare grain, and you sold it to the Timbermouth carters at double instead. She said it was your right."]
              : s.pf_winter === "keep" ? ["In the hard winter she came down to the Pellam farm for its spare grain, and you kept it for the farm."] : []);
      },
      see: ["barleycross", "emmet_rowe"]
    },
    {
      // Emmet Rowe (Show of Hands, timbermouth/barleycross/show_of_hands.txt).
      id: "emmet_rowe", category: "people", title: "Emmet Rowe",
      sub: "A farmer in Barleycross",
      role: "Smallholder, the north road, Barleycross",
      link: ["Emmet Rowe", "Emmet"],
      tags: ["Barleycross"], aliases: ["Emmet", "Rowe", "Biscuit"],
      unlock: function (s) { return truthy(s.met_emmet_rowe) || Number(s.bc_sh_stage) >= 1; },
      body: function (s) {
        var out = [(truthy(s.met_emmet_rowe) || Number(s.bc_sh_stage) >= 2)
          ? "A big human man in his thirties, with ears that stick out and a gap in his front teeth. He " + ((s.bc_sh_ending === "close" || s.bc_sh_ending === "bought") && truthy(s.bc_sh_visit) ? "had" : "has") + " a small farm up the north road with a cowshed that keeps falling down." + (s.bc_sh_ending === "exposed" || s.bc_sh_ending === "close" ? "" : " Everybody in Barleycross likes him.")
          : "He has a small farm up the north road from Barleycross. Wenna Hart says he would give you his last potato."];
        if (s.bc_sh_ending === "none") out.push("He wants to be village head, and he has promised to pay off what every family owes the village for seed.");
        else if (s.bc_sh_ending === "turned") out.push("He borrowed money from [[sefton_strickland|Sefton Strickland]] on a paper he couldn't read, and it would have sold the village's pasture. He stood up in the Hall and said so himself. The village gave him back the silver he had handed out, and it paid the debt. He helps Wenna with the seed book now, and she is teaching him to read it.");
        else if (s.bc_sh_ending === "exposed") out.push("He borrowed money from [[sefton_strickland|Sefton Strickland]] on a paper he couldn't read, and it would have sold the village's pasture. You told the whole Hall. He still has his farm, and he is working off what he owes.");
        else if (s.bc_sh_ending === "close") out.push("He lost the vote by three. " + (truthy(s.bc_sh_visit) ? "He couldn't pay back what he had borrowed from [[sefton_strickland|Sefton Strickland]], so his farm and his ox are Strickland's. He pays rent on the house, and works on Strickland's fences to do it." : "He owes [[sefton_strickland|Sefton Strickland]] eight gold crowns, and he hasn't got them."));
        else if (s.bc_sh_ending === "bought") out.push("He lost the vote by three, and laughed about it. " + (truthy(s.bc_sh_visit) ? "He couldn't pay back what he had borrowed from [[sefton_strickland|Sefton Strickland]], so his farm and his ox are Strickland's. He pays rent on the house, and thinks Strickland has been very good about it." : ""));
        if (s.bc_aq_ending === "answered") out.push("Strickland brought a second loan with Emmet's name on it, and Emmet had never signed it. At the hearing in Timbermouth he asked Strickland in front of everybody whether he had. " + (s.bc_sh_ending === "turned" ? "He got eight gold crowns out of it, and he bought Biscuit back." : s.bc_sh_ending === "exposed" ? "He got eight gold crowns out of it, which cleared the first loan, and Biscuit has come home." : "He got eight gold crowns out of it, and he bought his farm back with them. Biscuit had already been sold on."));
        else if (s.bc_aq_ending === "traded") out.push("Strickland brought a second loan with Emmet's name on it, and then took it back the day before the hearing. Emmet had a question ready for him, and never got to ask it.");
        else if (s.bc_aq_ending === "lost") out.push("Strickland brought a second loan with Emmet's name on it, and Judith Thorley ruled that he had to pay it. He lost his house, and he and his family have gone to live in his wife's sister's barn.");
        else if (Number(s.bc_aq_stage) === 1) out.push("Strickland says that Emmet owes him another eight gold crowns. The paper has Emmet's name on it, and he says that he never signed it.");
        return out.map(function (p) { return p.trim(); });
      },
      see: ["wenna_hart", "sefton_strickland", "barleycross"]
    },
    {
      id: "merel_pellam", category: "people", title: "Merel Pellam",
      sub: "Aldis Pellam's widow",
      role: "Farmer, the end of the Barleycross Lane",
      link: ["Merel Pellam", "Merel"],
      tags: ["Barleycross", "Longshade"], aliases: ["Merel", "Pellam", "Aldis", "Pellam farm", "overdue peddler"],
      unlock: "peddler_met_wife",
      body: function (s) {
        var out = [
          "Aldis Pellam's widow, a slender, weary human woman in her early thirties with pale strained skin, dull flaxen hair in a loose bun, and haunted grey-blue eyes. Wearing a faded brown homespun work dress under a heavily patched unbleached apron, she works the small farm at the end of the Barleycross Lane alone now, with her young daughter. She held herself steady while seeking word of Aldis, who farmed beside her and gathered between planting and harvest; he went deep into the Longshade alone to collect plants for Port Valen's apothecaries."
        ];
        if (s.peddler_stage === "active") {
          out.push("She does not expect anyone to bring him back. She wants to know where his journey ended, and whether it was quick.");
        } else if (s.peddler_stage === "resolved") {
          out.push(truthy(s.bc_pouch_returned)
            ? "She has the answer she sought, as well as the leaf-stitched pouch she made for Aldis before he left."
            : "She has the answer she sought about Aldis.");
        }
        if (s.pf_stage === "offered" || s.pf_stage === "agreed") {
          out.push("With no one to work the field beside her, she has put the farm up for sale. A buyer for a Timbermouth landholder has offered thirty gold for all of it.");
        } else if (truthy(s.pf_owned)) {
          out.push("She runs the farm now as your partner: she works the land, you put in the coin, and the two of you split what is left after the hands are paid. She signed the terms beside you in Wenna Hart's book.");
        } else if (s.pf_stage === "sold") {
          out.push("She sold the farm to a Timbermouth landholder and went down the river to her sister's with her daughter.");
        }
        if (truthy(s.pf_clearing_done)) out.push("You took her into the Longshade to the clearing where Aldis lies alone, and she has stood at his grave in the light and sown it with barley from the farm's own seed.");
        if (s.pf_winter === "fair" || s.pf_winter === "lend") out.push("When the hard winter came and the Lane ran short, the two of you shared the farm's store with the neighbours." + (s.pf_winter === "fair" ? " She said it was what she would have done." : ""));
        else if (s.pf_winter === "dear") out.push("When the hard winter came and the Lane ran short, you sold the farm's spare grain to the Timbermouth carters at double.");
        else if (s.pf_winter === "keep") out.push("When the hard winter came and the Lane ran short, you kept the farm's store for the farm.");
        if (truthy(s.pf_lover)) out.push("After the dancing at Harvest Home she walked you back down the Lane and asked, plainly, to come in: no promises, no 'us', the farm stays the farm. She still argues with you about the seed order.");
        if (truthy(s.pf_lover) && Number(s.pf_mv_count) > 0) out.push("Some nights, when Linnet is asleep, she crosses the yard and knocks at your cottage door. She is always gone before the cock crows.");
        else if (truthy(s.pf_lover_declined)) out.push(Number(s.pf_hh_asked) >= 2 ? "She has asked you twice, at Harvest Home, to let her in for the night, and you said no both times. She has said she will not ask again." : "At Harvest Home she asked to come in for the night, and you said no. She took it with a laugh, and said she would ask once more.");
        return out;
      },
      see: ["barleycross", "wenna_hart", "linnet_pellam"]
    },
    {
      id: "linnet_pellam", category: "people", title: "Linnet Pellam",
      sub: "Merel Pellam's daughter",
      role: "The Pellam farm, the end of the Barleycross Lane",
      link: ["Linnet Pellam", "Linnet"],
      tags: ["Barleycross"], aliases: ["Linnet", "Merel's daughter"],
      unlock: "met_linnet",
      // She is eight in the year of the farm deal (pf_deal_year) and a year older each Aries (the calendar's new year). From eleven the older portrait shows.
      portrait: function (s) { return linnetAge(s) >= 11 ? "portraits/linnet_pellam_older.webp" : "portraits/linnet_pellam.webp"; },
      body: function (s) {
        var age = linnetAge(s);
        return [
          "Merel and Aldis Pellam's daughter, a girl of " + (age <= 8 ? "about eight" : age) + " with her father's grey-blue eyes. She feeds the hens, hauls water from the yard well, and watches the lane from the bench by the door. She asks blunt questions and expects straight answers."
        ].concat(s.pf_linnet === "late" ? ["She set off alone for the Longshade to find her father's grave, and the Lane brought her home from its edge. She has not forgiven you for not being the one who found her."]
          : truthy(s.pf_linnet_ok) ? ["She once set off alone for the Longshade to find her father's grave. She asked you straight out what you are to her mother, and whether you will go away too, and took your answer."] : []);
      },
      see: ["merel_pellam", "barleycross"]
    },

    {
      // Tam Garrow (Pellam farm Phase 6a, timbermouth/barleycross/pellam_hedge.txt): the Pellams' neighbour across the side hedge.
      id: "tam_garrow", category: "people", title: "Tam Garrow",
      sub: "The Pellams' neighbour",
      role: "Smallholder, the Barleycross Lane",
      link: ["Tam Garrow"],
      tags: ["Barleycross"], aliases: ["Tam", "Garrow", "the Garrows"],
      unlock: "met_tam",
      body: function (s) {
        var out = [
          "An old halfling, small and broad, with a bald brown head, a fringe of white hair over his ears, white whiskers along his jaw, and hands as big and knotted as a man's. He works the smallholding beside the Pellam farm with his grown son, a cowshed and a pen of geese, and owns a rangy red cow with one horn and a taste for other people's fields. He gets up one knee at a time and says what his father said before him: the hedge between the two farms has always been the Pellams' to mend."
        ];
        if (s.pf_winter === "lend") out.push("In the hard winter you lent him seed grain and fed his beasts from the farm's store, and he gave his word to pay it back at harvest with a quarter over. He lends Merel his ox at ploughing.");
        else if (s.pf_winter === "dear") out.push("Since you sold the farm's grain to the Timbermouth carters in the hard winter, he is civil to you on the Lane, and no more.");
        else if (s.pf_garrow === "friendly") out.push("He took to you over the hedge, and lends Merel his ox at ploughing.");
        else if (s.pf_garrow === "cool") out.push("He is civil to you on the Lane, and no more.");
        return out;
      },
      see: ["merel_pellam", "barleycross"]
    },

    {
      // One of the nine Lesser Council Houses (port_valen_civic_heights.txt, the Council's structure). Opens with its head, Judith Thorley.
      id: "house_thorley", category: "factions", title: "House Thorley",
      sub: "A Council House seated at Timbermouth",
      link: ["House Thorley"],
      tags: ["Timbermouth", "Gilded Scales", "Trade"], aliases: ["Thorley", "grey ox", "Thorley wagons"],
      unlock: "met_judith_thorley",
      body: function (s) {
        var out = [
        "A merchant house seated at Timbermouth, and one of the nine Council Houses that govern the [[valen_reach|Valen Reach]] alongside the three Charter Houses of Port Valen. Its crest is a grey ox.",
        "The Thorleys made their money hauling other people's goods by road. Their seat on the Council is the newest of the nine. Its head, [[judith_thorley|Judith Thorley]], is the Factor of Timbermouth."
        ];
        if (truthy(s.tm_jt_asked_ox)) out.push("The house began with Judith's great-grandmother, who hauled other people's timber with one cart and one ox. Judith says that it now has more wagons than any other house on the Council. It sells nothing of its own. If a load is stolen or lost on the way, the Thorleys pay for it.");
        return out;
      },
      see: ["judith_thorley", "timbermouth", "gilded_scales", "council", "house_morzan"]
    },
    {
      id: "judith_thorley", category: "people", title: "Judith Thorley",
      sub: "The Factor of Timbermouth",
      role: "Factor, Timbermouth; head of House Thorley",
      link: ["Judith Thorley", "Factor Thorley"],
      tags: ["Timbermouth", "Gilded Scales"], aliases: ["Judith", "Thorley", "the Factor", "factor"],
      unlock: "met_judith_thorley",
      body: function (s) {
        var out = [
          "A human woman in her late forties, tall and wide in the shoulders, with short sandy hair going grey and a nose that was broken once and set crooked. She heads [[house_thorley|House Thorley]], and her office is at the back of the Timbermouth Factor's Hall."
        ];
        if (s.tm_jt_guard === "lydia") out.push("She asked you whom to hire as a guard for the Hall. She took Lydia Wray, who had been a guard at Alderford's Factor's Hall for six years, over her own nephew, Conrad Thorley.");
        else if (s.tm_jt_guard === "conrad") out.push("She asked you whom to hire as a guard for the Hall, and she took her nephew, Conrad Thorley. The other choice was Lydia Wray, who had been a guard at Alderford's Factor's Hall for six years.");
        if (truthy(s.tm_jt_asked_nose)) out.push("At twenty-two she drove one of her father's wagons. A wine merchant in Port Valen wouldn't pay for a delivery and slammed his door in her face, which broke her nose. His wife paid. Her father was the Factor before her, and he chose her over her brother because she had never come home without the money.");
        if (s.tm_jt_refused === "lied") out.push("She knows that the money behind Emmet Rowe was [[sefton_strickland|Sefton Strickland]]'s, and she " + (s.bc_aq_ending === "answered" ? "thought that you had lied to Wenna Hart about it, until you spoke up for Emmet at his hearing." : "thinks that you lied to Wenna Hart about it."));
        if (s.bc_aq_ending === "answered") out.push("At Emmet Rowe's hearing she found out that her own records clerk, [[philippa_nance|Philippa Nance]], had forged a loan for Strickland. Nance had taught her how to read a contract. She sent for the watch.");
        if (s.bc_aq_deeds === "signed") out.push("She is having nineteen old deeds signed again, one family at a time, and telling them that there was some trouble with the damp.");
        else if (s.bc_aq_deeds === "open") out.push(truthy(s.bc_aq_homes_told) ? "She had every old deed in the Hall checked in the open. Two families couldn't prove that their homes were theirs, and lost them." : "She is having every old deed in the Hall checked in the open.");
        else if (s.bc_aq_deeds === "hid") out.push("She asked you if there were any more forged papers, and you told her that you didn't know of any.");
        return out;
      },
      see: ["house_thorley", "timbermouth", "gilded_scales"]
    },
    {
      // Philippa Nance (Any Questions, timbermouth/barleycross/any_questions.txt).
      id: "philippa_nance", category: "people", title: "Philippa Nance",
      sub: "Records clerk at the Factor's Hall",
      role: "Records clerk, Timbermouth",
      link: ["Philippa Nance"],
      tags: ["Timbermouth", "Gilded Scales"], aliases: ["Nance", "Philippa", "the records clerk", "the forger"],
      unlock: "met_philippa_nance",
      body: function (s) {
        var out = [
          "A small, very upright human woman in her sixties with white hair pinned flat to her head. For thirty years she has copied and stamped every deed, loan and sale that comes into the Timbermouth Factor's Hall, and written each one in the daybook. She works in the records room at the back."
        ];
        if (truthy(s.bc_aq_account)) out.push("Years ago the damp ruined the deeds of nineteen families while she was looking after them. She wrote new ones and forged the names, so that nobody would lose a home over it. [[sefton_strickland|Sefton Strickland]] found out, and he has been asking her for favours ever since. One of them was a loan with [[emmet_rowe|Emmet Rowe]]'s name on it.");
        else if (truthy(s.bc_aq_nineteen)) out.push("She says that nineteen families are still in their houses because of her, and that she did the same for them as she did for [[sefton_strickland|Sefton Strickland]].");
        if (s.bc_aq_ending === "answered") {
          out.push(s.bc_aq_nance === "gone" ? "Strickland named her at Emmet Rowe's hearing. You had told her to leave, and she was out of town before anybody went to look for her."
            : s.bc_aq_deeds === "signed" ? "Strickland named her at Emmet Rowe's hearing. She works in the records room with a guard on the door now, finding the nineteen deeds for Judith Thorley."
              : "Strickland named her at Emmet Rowe's hearing, and the watch took her away.");
        } else if (s.bc_aq_nance === "gone" && s.bc_aq_ending !== "none") out.push("You told her to leave town before Emmet Rowe's hearing, and she did.");
        return out;
      },
      see: ["judith_thorley", "sefton_strickland", "emmet_rowe", "timbermouth"]
    },
    {
      // Jerrold Quayle (Pellam farm Phase 6a, timbermouth/barleycross/pellam_taxman.txt): the Factor's Hall assessor who comes for the land rate every Scorpio.
      id: "jerrold_quayle", category: "people", title: "Jerrold Quayle",
      sub: "Assessor for the Factor's Hall",
      role: "Assessor, Timbermouth",
      link: ["Jerrold Quayle"],
      tags: ["Barleycross", "Timbermouth"], aliases: ["Quayle", "the assessor", "the taxman", "land rate", "land tax"],
      unlock: "met_quayle",
      body: function (s) {
        var out = [
          "A tired human man somewhere past fifty, round in the middle, with a bald crown, a fringe of grey hair and a brown coat gone shiny at the elbows. He walks out from the Factor's Hall in Timbermouth every Scorpio with a grey donkey, a wax tablet and a notched rod as tall as he is, and counts the land rate on the Barleycross farms: the field by the rod, every animal, the store in the byre."
        ];
        if (truthy(s.pf_tax_refused)) out.push("He once hinted that a count is a matter of judgement and a coin in his hand. You told him to put it in writing for the Hall, and he has counted straight since.");
        else if (truthy(s.pf_tax_bribed)) out.push("A silver mark in his hand makes his count kinder.");
        return out;
      },
      see: ["merel_pellam", "barleycross"]
    },

    {
      id: "osmund_tredge", category: "people", title: "Osmund Tredge",
      sub: "Sefton Strickland's clerk",
      role: "Clerk, Timbermouth",
      link: ["Osmund Tredge"],
      tags: ["Barleycross", "Timbermouth"], aliases: ["Tredge", "the clerk", "Strickland's clerk"],
      unlock: "met_osmund",
      body: function (s) {
        var out = [
          "A thin, sallow human man in his forties, clean-shaven, with dark hair combed flat over a high forehead. He wears a good coat of blue town wool and blacked boots. He clerks for Sefton Strickland of Timbermouth, measures land with a knotted cord, and speaks in short, dry sentences, as if reading out a bill of goods."
        ];
        if (s.bs_stage === "won") out.push("He lost the hearing over Ruddock's strip at the Barleycross Gathering Hall, and took the news back to his master.");
        else if (s.bs_stage === "lost") out.push(s.bc_aq_ending === "answered" ? "His master's paper held for a while, and Ruddock's strip at Barleycross was Strickland's." : "His master's paper held, and Ruddock's strip at Barleycross is Strickland's.");
        if (s.bc_aq_ending === "answered") out.push("Strickland has been taken away in irons, so Tredge is looking for somebody else to clerk for.");
        return out;
      },
      see: ["sefton_strickland", "barleycross"]
    },

    {
      id: "sefton_strickland", category: "people", title: "Sefton Strickland",
      sub: "A Timbermouth landholder",
      role: "Landholder, Timbermouth",
      link: ["Sefton Strickland"],
      tags: ["Timbermouth", "Barleycross"], aliases: ["Strickland", "Master Strickland"],
      unlock: function (s) { return truthy(s.met_osmund) || truthy(s.met_sefton_strickland); },
      body: function (s) {
        var out = [truthy(s.met_sefton_strickland)
          ? "A landholder in Timbermouth, a human in his fifties with a short grey beard, very calm eyes and a dark red coat."
          : "A landholder in Timbermouth, known in Barleycross only through his clerk, Osmund Tredge."];
        if (truthy(s.met_sefton_strickland)) {
          out.push("He lent Emmet Rowe eight gold crowns to stand for village head of Barleycross. If Emmet won, he had to put the common pasture up for sale. If he lost, he owed the money the next day or his farm went with it.");
          if (s.bc_aq_ending !== "answered" && (s.bc_sh_ending === "close" || s.bc_sh_ending === "bought")) out.push("He has Long Meadow, the village's hay field across the brook, for ten years.");
          if (truthy(s.bc_sh_bought)) out.push("He gave you a gold crown to say there was nothing to find.");
        }
        if (truthy(s.met_osmund)) out.push("He bought Edwy Ruddock's paper claim to his uncle Abner's strip beside the Pellam farm" + (s.bs_stage === "won" || s.bs_stage === "lost" ? "." : s.bc_aq_ending === "answered" ? "." : ", and means to fence it."));
        if (s.bs_stage === "won") out.push("Wenna Hart ruled for the village custom, and the strip went to the Pellam farm.");
        else if (s.bc_aq_ending === "answered") { if (s.bs_stage === "lost") out.push("Judith Thorley tore up his paper for the strip, because the man who witnessed it was dead."); }
        else if (s.bs_field === "leased") out.push("The strip is his, and the Pellam farm works it on a lease of a gold crown a year.");
        else if (s.bs_stage === "lost") out.push("The strip is his, fenced, with his name burned into a board on the rail.");
        if (s.bc_aq_ending === "answered") out.push("He had [[philippa_nance|Philippa Nance]] forge a second loan with Emmet Rowe's name on it. When Emmet asked him about it at the Factor's Hall, he wouldn't answer, and then he had to. The watch took him away in irons, and everything he owned belongs to the Hall.");
        else if (s.bc_aq_ending === "traded") out.push("He had a second loan with Emmet Rowe's name on it, and Emmet had never signed it. He burned it, and paid you five gold crowns not to ask about it.");
        else if (s.bc_aq_ending === "lost") out.push("He brought a second loan with Emmet Rowe's name on it to the Factor's Hall, and he got Emmet's house with it.");
        return out;
      },
      see: ["osmund_tredge", "emmet_rowe", "barleycross"]
    },

    {
      id: "hob_farmhand", category: "people", title: "Hob",
      sub: "Farmhand at the Pellam farm",
      role: "Farmhand, the Barleycross Lane",
      link: ["Hob"],
      tags: ["Barleycross"], aliases: ["the farmhand"],
      unlock: "met_hob",
      body: function (s) {
        return ["A big, slow-moving human man, broad in the shoulder, with a weathered red face, a stubbled jaw and hands like spades. He worked harvests at the end of the Lane for Aldis Pellam before the player hired him, and knows the field leans to the left. He says little and looks a place over before he looks at the people in it."];
      },
      see: ["merel_pellam", "wat_farmhand"]
    },

    {
      id: "wat_farmhand", category: "people", title: "Wat",
      sub: "Second farmhand at the Pellam farm",
      role: "Farmhand, the Barleycross Lane",
      link: ["Wat"],
      tags: ["Barleycross"], aliases: ["the second farmhand"],
      unlock: "met_wat",
      body: function (s) {
        return ["A wiry young human man with a quick grin, hired from somewhere up the Lane. When you met him, he said he split his lip falling off a cart. Hob does not think much of him."];
      },
      see: ["hob_farmhand", "merel_pellam"]
    },

    {
      id: "davy_shepherd", category: "people", title: "Davy",
      sub: "Shepherd boy at the Pellam farm",
      role: "Shepherd, the Barleycross common",
      link: ["Davy"],
      tags: ["Barleycross"], aliases: ["the shepherd boy"],
      unlock: "met_davy",
      body: function (s) {
        return ["A gangling human boy of about twelve, with a crook taller than he is and a dog at his heels that sits when he looks at it. He has watched half the flocks on the Lane at one time or another, and says almost nothing."];
      },
      see: ["merel_pellam", "barleycross"]
    },

    {
      id: "ashrun_holt", category: "places", title: "Ashrun Holt",
      sub: "A forest village on the Ashrun",
      tags: ["Ashrun Holt", "Valen Reach", "Timbermouth"], aliases: ["forest village", "the holt", "longhouse", "the landing", "charcoal camp", "old ash"],
      link: ["Ashrun Holt"],
      unlock: "ah_seen",
      body: function (s) {
        var out = [
          "A village of log houses with bark roofs, scattered through a clearing in the Longshade where the Ashrun comes out from under the trees. A vast old ash stands at the middle of the clearing, its trunk wound with ribbons, cords and carved tokens, and the long Longhouse stands beside it. The beaten ground between the old ash and the porches is where the village trades: carters from Timbermouth wait along the stream side, and cutters, charcoal burners and trappers lay their goods out on sacking."
        ];
        if (truthy(s.ah_landing_seen)) {
          out.push("Below the houses a gravel shelf on the stream bank is stacked with decks of bark-stripped logs, each deck with its family's mark painted on the cut ends, beside a chute of squared planks leading to a run of ledges.");
        }
        if (truthy(s.ah_clearing_seen)) {
          out.push("A track runs out past the last houses to the charcoal camp, where earth-covered mounds of logs smoulder into charcoal beside a bunkhouse for cutters and travellers.");
        }
        return out;
      },
      see: ["valen_reach", "lysa_thorn", "timbermouth"]
    },

    {
      id: "lysa_thorn", category: "people", title: "Lysa Thorn",
      sub: "Speaker of Ashrun Holt",
      role: "Speaker, Ashrun Holt",
      link: ["Lysa Thorn"],
      tags: ["Ashrun Holt"], aliases: ["Lysa", "Thorn", "speaker"],
      unlock: "ah_speaker_seen",
      body: [
        "The speaker at Ashrun Holt's Longhouse: a tall, blade-straight human woman in her mid-forties with high cheekbones, sun-bronzed skin, and dark forest-amber eyes. A thick silver-brown plait hangs to her waist, and she carries a flat waxed-pine map case under one arm. When a visitor needs something from the village, she hears it and takes it to the households concerned. She studies the Longhouse's board of knotted cords."
      ],
      see: ["ashrun_holt"]
    },

    {
      id: "durgan", category: "people", title: "Durgan",
      sub: "Dwarf smith of Ashrun Holt",
      role: "Blacksmith, Ashrun Holt",
      link: ["Durgan"],
      tags: ["Ashrun Holt"], aliases: ["Durgan", "dwarf smith", "blacksmith"],
      unlock: "ahf_met_durgan",
      body: function (s) {
        var out = [
          "A stocky, broad-shouldered dwarf blacksmith brought up from Timbermouth by the haulers to mend axe heads, saw blades, log chains, and wagon tires in Ashrun Holt. His beard is streaked with iron grey. He wears a scorched leather apron over a coarse linen work shirt."
        ];
        if (s.ahf_ending === "returned_peaceful" || s.ahf_ending === "returned_subdued") {
          var rd = Number(s.ahf_resolved_day) || 0;
          if (rd > 0 && Number(s.campaign_day) >= rd + 4) {
            out.push("After his bark-roofed smithy was torched, you tracked down [[jory|Jory]] and brought him to answer for the arson. With the timber and charcoal debt paid, a fresh peeled-log shed and bark-shingle roof stand over the stone hearth, and Durgan's forge is lit again.");
          } else {
            out.push("After his bark-roofed smithy was torched, you tracked down [[jory|Jory]] and brought him to answer for the arson; Durgan is rebuilding the shed off the work track.");
          }
        } else if (s.ahf_ending === "bribed") {
          var bd = Number(s.ahf_resolved_day) || 0;
          if (bd > 0 && Number(s.campaign_day) >= bd + 2) {
            out.push("After his bark-roofed smithy burned down, Durgan did not believe your story of a drifter and hauled his salvaged anvil and tongs back toward Timbermouth.");
          } else {
            out.push("After his bark-roofed smithy burned down, Durgan packed his salvaged anvil and tongs onto a sled, unconvinced by your story of a drifter.");
          }
        }
        return out;
      },
      see: ["ashrun_holt", "lysa_thorn", "jory"]
    },

    {
      id: "jory", category: "people", title: "Jory",
      sub: "Woodcutter and charcoal hand in Ashrun Holt",
      role: "Resident, cabin by the charcoal track (Ashrun Holt)",
      link: ["Jory"],
      tags: ["Ashrun Holt"], aliases: ["Jory", "arsonist", "burnt smithy", "charcoal track"],
      unlock: function (s) { return Number(s.ahf_stage) >= 4; },
      body: function (s) {
        var out = [
          "A lean, nervous human woodcutter and charcoal hand in his late twenties with dark brown hair, a pale narrow face, and wary hazel-grey eyes, living in a low log cabin downwind of [[ashrun_holt|Ashrun Holt]]'s charcoal track. Resentful that Timbermouth's haulers brought [[durgan|Durgan]] up to take ironwork his uncle once mended for half the price, he drunkenly threw a resin-soaked pine knot onto the smithy's bark roof and had his left forearm raked by a lacedon under the Ashrun bridge while fleeing."
        ];
        if (s.ahf_ending === "returned_peaceful") {
          out.push("Persuaded to face the village rather than hide, he walked to the ruined smithy and agreed before [[lysa_thorn|Lysa Thorn]] to haul peeled logs and burn charcoal until the new shed and bellows were paid off.");
        } else if (s.ahf_ending === "returned_subdued") {
          out.push("Subdued in his cabin and marched to the ruined smithy, he was set by [[durgan|Durgan]] and [[lysa_thorn|Lysa Thorn]] to haul timber and burn charcoal until every burned shingle was replaced.");
        } else if (s.ahf_ending === "bribed") {
          out.push("You accepted twenty-five copper bits from his tin box and left him bandaging his arm in his cabin while telling [[durgan|Durgan]] a drifter set the fire.");
        }
        return out;
      },
      see: ["ashrun_holt", "durgan", "lysa_thorn"]
    },

    {
      id: "bark", category: "lore", title: "Bark",
      sub: "The ancient speaking oak at the heart of the Longshade",
      link: ["Bark"],
      tags: ["Longshade", "Folklore"], aliases: ["Bark", "old oak", "speaking tree", "Bark's Glade", "Heartwood Fruit"],
      unlock: "lsf_bark_met",
      body: function (s) {
        var out = [
          "An enormous ancient oak standing in a hushed glade deep within the [[longshade|Longshade]], with massive roots rising from the earth like buried beasts and knots at eye level gathered into a weathered face beneath two pale yellow eyes. His voice reaches listeners first as a vibration through the ground before rustling down dry and slow from the upper boughs."
        ];
        if (truthy(s.lsf_bark_asked_what)) {
          out.push("He says the Longshade grew around him and that the surrounding trees pass memories of stormwater, running beasts, and turning seasons through their roots.");
        }
        if (truthy(s.lsf_bark_accepted) && !truthy(s.lsf_corruption_cleared) && !truthy(s.lsf_bark_failed)) {
          out.push("You gave your word to search the northwest stream and end whatever was poisoning the forest's water.");
        }
        if (truthy(s.lsf_bark_reward)) {
          out.push("After you cleared the foul source on the northwest stream, he dropped five pale Heartwood Fruits from his boughs and promised five more with each turning season.");
        } else if (truthy(s.lsf_bark_failed)) {
          out.push("After you turned away from the burning grove, the forest trail north of the old crossing closed behind you.");
        }
        return out;
      },
      see: ["longshade", "fluralainn"]
    },

    {
      id: "fluralainn", category: "people", title: "Flùràlainn",
      sub: "Dryad of the Deep Longshade grove",
      role: "Dryad, Flùràlainn's Grove (Deep Longshade)",
      link: ["Flùràlainn"],
      tags: ["Longshade"], aliases: ["Flùràlainn", "Fluralainn", "dryad", "burning grove", "oak grove"],
      unlock: function (s) {
        return s.lsf_tree_state === "saved_by_player" || s.lsf_tree_state === "saved_by_dryad" ||
          truthy(s.dryad_early_seen) || truthy(s.dryad_first_met);
      },
      meter: function (s) {
        return truthy(s.dryad_bond_seeded) ? { stat: "dryad_bond", label: "Bond with Flùràlainn" } : null;
      },
      body: function (s) {
        var out = [
          "The dryad bound to the great central oak of a secluded ring deep in the [[longshade|Longshade]], a grove she says was hers before the oldest surrounding trees were seeds. Her skin is grey-brown and finely textured like smooth bark, warming with a light flush of green along her cheeks, and long ropes of deep forest-green hair frame clear, expressive eyes."
        ];
        if (s.lsf_tree_state === "saved_by_player") {
          out.push("When you first reached her clearing, her oak was burning from root to crown while poisoned Briarvine and Thornbranch sprite swarms shrieked and clashed overhead; you helped put out the fire before the tree was lost.");
        } else if (s.lsf_tree_state === "saved_by_dryad") {
          out.push("When you first reached her clearing, her oak was burning from root to crown while poisoned sprite swarms clashed overhead; spent to the edge of her strength, she extinguished the flames with her own bare hands.");
        }
        if (truthy(s.dryad_first_met)) {
          out.push("Once the season turned after the poisoner's death, copper-bright buds broke through the blackened bark and she welcomed you back to sit among the roots beside the clear stream.");
        }
        return out;
      },
      see: ["longshade", "bark"]
    },

    {
      id: "marlow", category: "people", title: "Jonas Marlow",
      sub: "Keeper of the general store",
      role: "Storekeeper, Marlow's General Store (Timbermouth)",
      link: ["Jonas Marlow", "Marlow"],
      tags: ["Timbermouth"], aliases: ["Jonas", "storekeeper", "shopkeeper"],
      unlock: "tm_marlow_seen",
      body: function (s) {
        var out = [
          "Jonas Marlow is a lean, slightly stooped human man in his early forties with straight mousy-brown hair parted on the side, an alert calculating gaze, and a shaved carpenter's pencil tucked behind each ear. In rolled-up shirtsleeves and a canvas apron, he weighs everything on a hanging scale and finishes a reading before he looks up. He sells by the pound, the yard or the pint."
        ];
        if (Number(s.ma_day) > 0) out.push("The amulet stolen from his storeroom had been in his family for generations. He'd told his sister it came from a trapper, because he meant to sell it to pay for the business she wants to start. You brought it back to him.");
        return out;
      },
      see: ["timbermouth", "clara_marlow"]
    },

    {
      id: "clara_marlow", category: "people", title: "Clara Marlow",
      sub: "Jonas Marlow's sister at the general store",
      role: "Shop hand, Marlow's General Store (Timbermouth)",
      link: ["Clara Marlow", "Clara"],
      tags: ["Timbermouth"], aliases: ["Clara", "Marlow's sister", "general store"],
      unlock: "met_tm_clara",
      body: function (s) {
        var out = [
          "Jonas Marlow's younger sister, a bright-eyed, practical human woman in her early twenties who sorts stock, weighs parcels, and minds the back shelves at [[timbermouth|Marlow's General Store]]. She pins her chestnut hair up with a wooden peg. She sees through town gossip far quicker than most people give her credit for."
        ];
        if (s.tm_ll_ending === "loran_wins" || s.tm_ll_ending === "loran_honest") {
          out.push("After a tangle of letters between two local suitors, she chose [[loran|Loran]]'s quiet company over [[callum_mercer|Callum Mercer]]'s verses.");
        } else if (s.tm_ll_ending === "callum_wins" || s.tm_ll_ending === "callum_honest") {
          out.push("After a tangle of letters between two local suitors, she chose [[callum_mercer|Callum Mercer]] over [[loran|Loran]].");
        } else if (s.tm_ll_ending === "exposed_both") {
          out.push("When you laid both forged letters on the counter, she laughed both suitors out of her mind and sent you off with road provisions for shooting straight.");
        } else if (s.tm_ll_ending === "won_clara") {
          out.push("After you cut through both suitors' clumsy schemes, she gave you a standing invitation to slip up the side stair behind Marlow's General Store after dark whenever you're in Timbermouth.");
        } else if (s.tm_ll_ending === "bluff_failed") {
          out.push("She spotted the forged hand on sight and sent you packing from the counter, wanting no part of either suitor's schemes.");
        }
        if (Number(s.ma_day) > 0) {
          out.push("You brought back the amulet that was stolen from the store. It was her father's, and his family's for generations before him. Her brother [[marlow|Jonas]] put it over her head and told her it was hers.");
        } else if (truthy(s.tm_amulet_foreshadowed)) {
          out.push("She quietly mentioned that someone slipped Marlow's back storeroom latch and took only an old amulet bartered in by a Longshade trapper, a heavy piece with three worn rings cut into its face.");
        }
        return out;
      },
      see: ["timbermouth", "marlow", "loran", "callum_mercer"]
    },

    {
      id: "loran", category: "people", title: "Loran",
      sub: "Bowyer's journeyman in Workshops' Lane",
      role: "Bowyer's hand, Workshops' Lane (Timbermouth)",
      link: ["Loran"],
      tags: ["Timbermouth"], aliases: ["Loran", "bowyer", "bowyer's hand", "elf"],
      unlock: "met_tm_loran",
      body: function (s) {
        var out = [
          "A lean elf journeyman in his late twenties working the bowyer's tillering bench down [[timbermouth|Timbermouth]]'s Workshops' Lane, with pale blond hair tied back in waxed hemp cord and a leather shooting bracer."
        ];
        if (s.tm_ll_ending === "loran_wins" || s.tm_ll_ending === "loran_honest") {
          out.push("After winning [[clara_marlow|Clara Marlow]]'s favour over [[callum_mercer|Callum Mercer]], he repaid your help with fire arrows and a sharp pointer on draw and stance.");
        } else if (truthy(s.tm_ll_finished)) {
          out.push("His scheme to edge [[callum_mercer|Callum Mercer]] out of [[clara_marlow|Clara Marlow]]'s favour backfired, leaving him scowling quietly over his ash staves.");
        }
        return out;
      },
      see: ["timbermouth", "edda_roan", "clara_marlow", "callum_mercer"]
    },

    {
      id: "callum_mercer", category: "people", title: "Callum Mercer",
      sub: "Wagoner's son and singer at the Split Pine",
      role: "Regular & lute-player, The Split Pine (Timbermouth)",
      link: ["Callum Mercer", "Callum"],
      tags: ["Timbermouth"], aliases: ["Callum", "Mercer", "singer", "lute"],
      unlock: "met_tm_callum",
      body: function (s) {
        var out = [
          "A charming, slightly vain young human man in his mid-twenties who lingers near the hearth of [[timbermouth|The Split Pine]] with a scratched maple lute propped against the bench, wavy dark hair, and an easy grin."
        ];
        if (s.tm_ll_ending === "callum_wins" || s.tm_ll_ending === "callum_honest") {
          out.push("After winning [[clara_marlow|Clara Marlow]]'s favour over [[loran|Loran]], he paid you out, bought a round, and sang your name loudly to the wagon crews.");
        } else if (truthy(s.tm_ll_finished)) {
          out.push("His scheme against [[loran|Loran]] for [[clara_marlow|Clara Marlow]]'s attention fell flat, leaving him plucking sour chords by the hearth.");
        }
        return out;
      },
      see: ["timbermouth", "ressa", "clara_marlow", "loran"]
    }

  ]);
})();
