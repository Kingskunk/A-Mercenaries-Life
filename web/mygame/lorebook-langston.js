/*
 * LOREBOOK: LANGSTON & THE WESTERN VALE -- the walled market town of Langston, the villages of Barolo, Broadmead, and Fallowmere, and their people.
 *
 * Same entry format as lorebook-data.js (see the header there). This file only adds to window.LOREBOOK, so it must be loaded after lorebook-data.js. Every entry unlocks the moment the player
 * reaches the place or learns the name (the flags the scenes already set), and says only what that first meeting showed. Everything that comes later goes in its own gated paragraph, one fact per
 * flag, so a player who has not reached a scene reads nothing of it. Where a fact depends on a choice, the paragraph says only what that player did.
 *
 * Places: Langston (incorporating Langston Hall, the Pickled Hen, and the Cord & Kettle), Barolo (incorporating the Hall, Red Stave, Market, and Vineyard Roads), Broadmead (incorporating the Hall, Crooked Halter, Longfold Fair, and Remount Yard), Fallowmere (incorporating the Hall, Grey Gander, and Market on the Green), the Sun Temple, and Roi's Grove.
 * People: Mayor Tanya Anathram, Tomlin, Roi Sunderhammer, Solaine, Harlan Vetch, Ansel Reed, Hobart Thring, Odalie Hollowell, Mardred Birchstone, Olof, Dagny Marren, Myles Buckman, Thistle, Aubrey Fenn, Ione Brackett, Edric Merrow, and Maybelline.
 * Factions: The Order of Radiant Light, House Veyre, House Durnell, and House Avenel.
 */
(function () {
  "use strict";

  var L = window.LOREBOOK;
  if (!L || !L.entries) return;
  function truthy(v) { return v === true || v === "true"; }

  Array.prototype.push.apply(L.entries, [

    /* ------------------------------------------------------------------ PLACES */

    {
      id: "langston", category: "places", title: "Langston",
      sub: "A walled market town in the Western Vale",
      tags: ["Langston", "Western Vale", "House Gault", "Trade", "Lodging"],
      aliases: [
        "market square", "fountain", "chapel tower", "wagon bays", "town hall", "Western Vale road",
        "Langston Hall", "the Hall", "contract board", "Pickled Hen", "The Pickled Hen", "inn", "tavern",
        "Cord & Kettle", "The Cord & Kettle", "general store"
      ],
      link: ["Langston", "Langston Hall", "Pickled Hen", "Cord & Kettle"],
      unlock: function (s) { return truthy(s.langston_seen) || truthy(s.langston_arrival_seen); },
      body: function (s) {
        var out = [
          "A compact trading town inside a low stone wall on the wagon road through the [[western_vale|Western Vale]]. Timber-framed houses with jutting upper floors crowd the cobbled streets, and the main street opens into a market square around a weathered stone fountain. Covered stalls and wagon bays stand by the gate.",
          "A broad flight of shallow steps climbs from the square toward the Hall, and a tall chapel tower shows above the roofs beyond it. From the upper lanes the wall gives way to open pasture and fields, with old forest along the southern horizon."
        ];
        if (truthy(s.wol_met_mayor) || Number(s.wol_funeral_day) > 0) {
          out.push("The day you reached it, Langston was burying one of its own: a young woman named [[maybelline|Maybelline]], who had been killed.");
        }
        if (truthy(s.wol_chapter_6_complete)) {
          out.push("Her killer was named before the whole town in the square, and Langston has gone back to its ordinary work.");
        }
        if (truthy(s.lg_hall_seen)) {
          out.push("Langston Hall is a dressed-stone hall on the upper side of the market square beneath the carved arms of [[house_gault|House Gault]]. The public chamber has benches, a long table where Mayor [[anathram|Anathram]] hears petitions, and shuttered counters where town clerks work beside notices of tolls, levies and militia service. A Contract Board hangs by the doors.");
          if (truthy(s.hall_gault_registered)) {
            out.push("The clerks registered your Insignia with House Gault at no charge. The Countess likes to know who is hired in her Vale.");
          }
        }
        if (truthy(s.lg_hen_seen)) {
          out.push("The Pickled Hen is the town's broad timber-framed inn off the market square, marked by its painted sign of a white hen on a green crock. Its common room offers hot lamb stew, ale, dice games, and private rooms looked after by [[harlan_vetch|Harlan Vetch]].");
          if (truthy(s.wol_chapter_1_complete)) {
            out.push("Mayor Anathram arranged for the town to pay for your room and meals at the Hen while you worked for her.");
          }
        }
        if (truthy(s.lg_store_seen)) {
          out.push("The Cord & Kettle is a narrow corner shop just off the market square, with shelves climbing to the ceiling stocked with rope, lanterns, tools and camp supplies kept by [[ansel_reed|Ansel Reed]].");
        }
        return out;
      },
      see: ["western_vale", "house_gault", "barolo", "broadmead", "fallowmere", "anathram", "harlan_vetch", "ansel_reed", "true_sun_temple", "rois_grove"]
    },
    {
      id: "barolo", category: "places", title: "Barolo",
      sub: "A vineyard village on a sheltered rise in the Western Vale",
      tags: ["Barolo", "Western Vale", "House Gault", "Trade"],
      aliases: [
        "Barolo", "vineyard village", "vineyards", "the hill", "Red Stave", "The Red Stave",
        "Village Head's Hall", "Barolo Market", "Vineyard Roads", "the Stave", "Durnell Yard",
        "Veyre", "House Veyre", "Lady Maelin", "Lady Maelin Veyre", "Lucan Veyre", "Lucan", "stone house",
        "Durnell", "House Durnell", "Master Cellan", "Master Cellan Durnell", "Cellan Durnell", "cart lane yard",
        "Avenel", "House Avenel", "Mistress Tressa", "Mistress Tressa Avenel", "Tressa Avenel", "Garran Avenel", "Garran"
      ],
      link: ["Barolo", "Red Stave", "Barolo Market", "Vineyard Roads", "Durnell Yard", "House Veyre", "House Durnell", "House Avenel"],
      unlock: function (s) { return truthy(s.ba_seen) || truthy(s.ba_arrival_seen); },
      body: function (s) {
        var out = [
          "A stone-built village on a sheltered chalk rise east of [[langston|Langston]], surrounded by long terraced lines of vines. It is both a working community of growers and the centre of a wider vineyard country where manors look out across the Western Vale. Whitewashed cottages and stone steadings cluster along narrow paved lanes, and the air smells of earth, vine leaves, fermenting must and woodsmoke.",
          "A stone arch marks the top of the hill track where carts bring grapes down to the presses and freight wagons roll out toward the Vale road."
        ];
        if (truthy(s.ba_hall_seen)) {
          out.push("The Village Head's Hall is a plain stone house near the center of the village. In its public room, [[hobart_thring|Hobart Thring]] hears petitions and records land boundaries, while the village Contract Board hangs beside the door under House Gault's shield.");
        }
        if (truthy(s.ba_rs_seen)) {
          out.push("The Red Stave is the village's two-storey inn with a cobbled court and a stove-warmed hall kept by [[odalie_hollowell|Odalie Hollowell]], serving hot meals, cellar wine, evening dice games, and private rooms upstairs.");
        }
        if (truthy(s.ba_market_seen)) {
          out.push("Barolo Market occupies the paved yard where the village street meets the road from the arch. Under open canopies, growers, carters and merchants weigh fruit, table grapes and wine casks for shipment across the Vale.");
        }
        if (truthy(s.ba_vr_seen)) {
          out.push("The Vineyard Roads branch from a stone trough into the surrounding slopes: stepped roads, cart roads and narrow paths running between stone walls, tool huts and seventy-odd family plots.");
        }
        if (truthy(s.ba_know_veyre)) {
          var veyre = "<b>House Veyre.</b> One of the three major vineyard houses of Barolo, holding the old stone manor at the crest of the hill. Their arms are a gold cluster of grapes on a purple field, carved beside the manor steps. The house is headed by Lady Maelin Veyre, a proud widow who holds strictly to her family's honour and debts.";
          if (truthy(s.ba_know_lucan)) veyre += " Her son, Lucan Veyre, is heir to the estate and will take the stone house after her.";
          if (truthy(s.ba_know_house_wants)) veyre += " Lady Maelin persistently asks the village head to uphold her family's ancient, unwritten privileges in any dispute that touches her land.";
          out.push(veyre);
        }
        if (truthy(s.ba_know_durnell)) {
          var durnell = "<b>House Durnell.</b> Wine merchants on the cart road. " + (truthy(s.met_cellan_durnell) ? "[[cellan_durnell|Master Cellan Durnell]]" : "Master Cellan Durnell") + " earned his first money hauling freight. The family buys grapes and wine from local growers, makes wine of its own and sells under the Durnell mark. Its wagons carry only the house's own goods.";
          if (truthy(s.ba_know_margot) || truthy(s.met_margot_durnell)) durnell += " His daughter, [[margot_durnell|Margot Durnell]], manages the cellars, orders and deliveries.";
          if (truthy(s.ba_know_house_wants)) durnell += " Master Cellan quietly seeks social recognition to match his wealth, hoping to see 'landed gentry' written beside his name in the Hall's posting book.";
          if (truthy(s.ba_durnell_leverage)) durnell += " Warning House Veyre and House Avenel about a Langston broker poaching Barolo reserve wine earned the Durnells quiet respect along the hill.";
          out.push(durnell);
        }
        if (truthy(s.ba_know_avenel)) {
          var avenel = "<b>House Avenel.</b> Holding the farm at the end of the lower lane, led by Mistress Tressa Avenel, who grew up among the rows and knows every small grower and their kin by name.";
          if (truthy(s.ba_know_garran)) avenel += " Her nephew, Garran Avenel, is the designated heir to the Avenel lands and is eager to see his standing recognized.";
          if (truthy(s.ba_know_house_wants)) avenel += " While Mistress Tressa urges the village head to protect the interests of the common growers, Garran continually presses for the advancement of the Avenel name.";
          out.push(avenel);
        }
        if (truthy(s.ba_durnell_yard_seen)) {
          out.push("Durnell Yard sits along the cart road behind a stone wall and double timber gate: a busy courtyard of oak barrels, wine wagons, loading skids, and a stone wine barn built into the hillside, run day to day by [[margot_durnell|Margot Durnell]].");
        }
        if (truthy(s.ba_sc_finished)) {
          if (s.ba_sc_ending === "turned_in") {
            out.push("After you caught [[giles_stroud|Giles Stroud]] skimming House Durnell's reserve barrels to pay his dice debts, Margot Durnell put him on the village roll to work off the spoiled casks and left the yard gate open to you.");
          } else if (s.ba_sc_ending === "quiet_leverage") {
            out.push("By handling House Durnell's cellar theft quietly and naming the Langston wine-broker poaching Barolo's reserve, you gave Margot Durnell standing with the other estates on the hill and kept the yard gate open to you.");
          } else if (s.ba_sc_ending === "bribed") {
            out.push("You took silver to blame the soured wine on bad oak staves. Margot believed you and invited you back to the yard.");
          } else if (s.ba_sc_ending === "bribed_caught" || s.ba_sc_ending === "escaped") {
            out.push("Margot barred you from Durnell Yard after the failed cellar job.");
          }
        }
        if (truthy(s.ba_fm_finished)) {
          if (s.ba_fm_ending === "ruined_public") {
            out.push("When [[lester_pym|Lester Pym]] tried to sell forged House Durnell barrels to a Dunmow buyer, you shamed him in front of her in the old wine barn on the Langston road. Barolo's real wine reached Langston on time, and the hill's prices held.");
          } else if (s.ba_fm_ending === "cleared_force") {
            out.push("You broke [[derrick_kestner|Derrick Kestner]]'s crew in the old wine barn on the Langston road and took [[lester_pym|Lester Pym]]'s forged House Durnell brand. Barolo's real wine got through, though Langston's bailiffs are asking about the fighting.");
          } else if (s.ba_fm_ending === "sold_out") {
            out.push("Lester Pym's forged House Durnell barrels were sold and poured in Langston, and Barolo's genuine wine was turned away at three inns. Growers on the hill blame the falling prices on whoever let Pym through.");
          } else if (s.ba_fm_ending === "failed") {
            out.push("Lester Pym's crew held the Langston road until his forged House Durnell barrels were sold. Barolo's genuine wine reached town too late, and the village has petitioned Langston Hall over the loss.");
          }
        }
        if (truthy(s.ba_lw_finished)) {
          out.push("You and Margot Durnell brought her driver [[ewart_renshaw|Ewart Renshaw]] home from the old chalk quarry above the vineyard lanes, where the road under a short stone arch gave way beneath his wagon.");
        } else if (truthy(s.ba_lw_news)) {
          out.push("Ewart Renshaw, a driver for House Durnell, was trapped under his wagon in the old chalk quarry above the vineyard lanes. The yard hands sawed through the axle and brought him home.");
        }
        if (truthy(s.ba_aw_met_couple)) out.push("Belward House stands among the vines above the Vineyard Roads. The Belwards held [[edlyn_belward|Edlyn]] and [[kitto_merriden|Kitto]]'s wedding there.");
        if (truthy(s.ba_yo_open_seen)) out.push("Barolo Freight Yard stands on the Broadmead road. [[margot_durnell|Margot Durnell]] books a weekly wagon to Hartwell, carrying wine out and oil back.");
        else if (truthy(s.ba_yo_owned)) out.push("The old yard on the Broadmead road has changed hands. [[aldwin_merriden|Aldwin Merriden]] still lives in the house.");
        else if (truthy(s.ba_aw_knows_yard)) out.push("Merriden's Freight Yard stands on the Broadmead road outside Barolo. [[aldwin_merriden|Aldwin Merriden]] still lives there and wants to sell the property to someone who'll put the wagons back on the road.");
        return out;
      },
      see: ["western_vale", "house_gault", "broadmead", "fallowmere", "hobart_thring", "odalie_hollowell", "margot_durnell", "langston"]
    },
    {
      id: "broadmead", category: "places", title: "Broadmead",
      sub: "A sheep and horse-breeding village in the open downs of the Western Vale",
      tags: ["Broadmead", "Western Vale", "House Gault", "Trade"],
      aliases: [
        "Broadmead", "meadow village", "the downs", "Crooked Halter", "The Crooked Halter",
        "Village Head's Hall", "Longfold Fair", "fairground", "Remount Yard", "the Halter", "Sun Pillar", "the Pillar"
      ],
      link: ["Broadmead", "Crooked Halter", "Longfold Fair", "Remount Yard", "Sun Pillar"],
      unlock: function (s) { return truthy(s.bm_seen) || truthy(s.bm_arrival_seen); },
      body: function (s) {
        var out = [
          "A stone-and-thatch village settled on a broad meadow of damp green grass along a shallow stream, under a long, bare down in the [[western_vale|Western Vale]], north-west of [[langston|Langston]]. The village runs along one rutted street crossed by a humped stone bridge. Fences of every age divide the grass: tall post-and-rail fences with a brand cut deep into every post run around the best meadows, while older dry-stone walls and thorn hedges wander up the slopes toward the open common on the down.",
          "The air smells of wool, hay, wet earth, dung and woodsmoke. Drover tracks connect the village holding pens to the Vale road, where sheep flocks, cattle, and wool carts move toward Langston and the river."
        ];
        if (truthy(s.bm_hall_seen)) {
          out.push("The Village Head's Hall sits at the head of the street, a long, low house of timber and stone under deep thatch beside the hurdle pens of the petition yard. Inside, [[mardred_birchstone|Mardred Birchstone]] works behind a plank counter beneath a rail of iron brand-marks, settling grazing disputes and recording brands. The village Contract Board hangs beside the study door under a narrow slate roof.");
        }
        if (truthy(s.bm_ch_seen)) {
          out.push("The Crooked Halter is the village's long, low inn near the bridge, with a halter hanging crooked from its bracket. Kept by [[olof|Olof]], its common room has heavy trestle tables, harness hanging from the walls, hot pie off the hearth, bitter downland ale, dice games at night, and simple rooms under the thatch.");
        }
        if (truthy(s.bm_fair_seen)) {
          out.push("Longfold Fair occupies a narrowing fold of the meadow below the village, filled with hurdle pens, an open-sided wool hall with a weigh-master's scale, and stone dairy stalls stacked with cheese wheels. At its far end, a weathered standing stone called the Sun Pillar rises from a low mound, its ancient sun disc worn smooth.");
        }
        if (truthy(s.bm_ry_seen)) {
          out.push("The Remount Yard stands across the stream on a slight rise, behind a wall of dressed grey stone and a shut iron gate. Marked by a tall navy banner bearing a single golden horse, it is a fortified post of [[house_gault|House Gault]] where troopers and grooms under Knight-Sergeant [[dagny_marren|Dagny Marren]] train and stable cavalry mounts. The gate remains barred to strangers without business or a writ from [[langston|Langston Hall]].");
        }
        if (truthy(s.bm_hl_asked_holders) || truthy(s.bm_hl_asked_commons) || truthy(s.bm_hl_asked_sides)) {
          out.push("Tension runs quietly through the village: eight or nine tenant families hold leases from Langston Hall to raise the Countess's mares on fenced meadows, while thrice as many common shepherds and dairy folk graze the open downs by ancient custom without a scrap of paper.");
        }
        if (truthy(s.bm_ry_open)) {
          if (String(s.bm_mare_how) === "settled") {
            out.push("After you settled the ridge pound claim over the stray mare Magpie at [[mardred_birchstone|Mardred Birchstone]]'s counter, the gate guards admit you inside the Remount Yard on Knight-Sergeant [[dagny_marren|Dagny Marren]]'s word.");
          } else {
            out.push("After you brought the stray mare Magpie back unharmed from the ridge pound, the gate guards admit you inside the Remount Yard on Knight-Sergeant [[dagny_marren|Dagny Marren]]'s word.");
          }
          if (truthy(s.bm_mare_commons_cold)) {
            out.push("Taking the mare from the commons pound without answering the shepherds' grazing grievance left a cool reception among the hill folk.");
          }
        } else if (truthy(s.bm_mare_finished)) {
          if (String(s.bm_mare_ending) === "lost") {
            out.push("The Remount Yard's stray mare bolted hurt off the ridge before you could bring her home, leaving the yard gate shut to you and costing " + (truthy(s.bm_mare_prep_groom) ? "the young groom [[myles_buckman|Myles Buckman]]" : "a young stable groom") + " his job.");
          } else if (String(s.bm_mare_how) === "brawled") {
            out.push("You recovered the Remount Yard's stray mare by fighting the shepherd [[thistle|Thistle]] at the ridge pound; Knight-Sergeant [[dagny_marren|Dagny Marren]] paid three marks for the horse, though the yard gate remains shut to you and the hill folk stay cool toward you.");
          }
        }
        return out;
      },
      see: ["western_vale", "house_gault", "fallowmere", "mardred_birchstone", "olof", "dagny_marren", "myles_buckman", "thistle", "langston", "barolo"]
    },
    {
      id: "fallowmere", category: "places", title: "Fallowmere",
      sub: "A farming village on level land at the western edge of Langston's fields",
      tags: ["Fallowmere", "Western Vale", "House Gault", "Trade"],
      aliases: [
        "Fallowmere", "farming village", "the strips", "village pond", "the pond", "the green",
        "Grey Gander", "The Grey Gander", "Village Head's Hall", "market on the green"
      ],
      link: ["Fallowmere", "Grey Gander"],
      unlock: function (s) { return truthy(s.fm_seen) || truthy(s.fm_arrival_seen); },
      body: function (s) {
        var out = [
          "A quiet farming village on level farmland at the western edge of [[langston|Langston]]'s fields in the [[western_vale|Western Vale]]. Whitewashed plaster-and-timber cottages with deep thatch ring a wide green around a shallow, reed-fringed pond where a flock of grey geese picks along the bank. At the near side stands a covered well under a shingle roof, and hedged strips of wheat, barley and beans run flat to the horizon.",
          "The village's main work is feeding Langston: farm carts roll out along the street at first light loaded with grain, beans and greens, and the air smells of hay, wet reeds and woodsmoke."
        ];
        if (truthy(s.fm_hall_seen)) {
          out.push("The Village Head's Hall stands at the head of the street, a long thatched house with a covered bench beneath a lean-to outside where neighbours wait with boundary disputes. Inside, [[aubrey_fenn|Aubrey Fenn]] keeps the field rolls and the village Contract Board beside the study door.");
        }
        if (truthy(s.fm_gg_seen)) {
          out.push("The Grey Gander is a long, low inn facing the green with a painted goose on an iron bracket and a wide arch leading to its cart yard. Kept by [[ione_brackett|Ione Brackett]], its taproom serves home-brewed barley beer, bean pottage, goose pie, hard rye loaves, and evening dice games for visiting carters.");
        }
        if (truthy(s.fm_market_seen)) {
          out.push("The market on the green consists of trestle tables and a heavy two-pan grain scale on a timber platform between the pond and the street, where villagers buy and sell grain sacks, beans, vegetables, rope and farm tools under canvas awnings.");
        }
        if (truthy(s.fm_bell_finished)) {
          if (s.fm_bell_ending === "relieved") {
            out.push("At the western edge of the bean strips, a rusted spear now stands upright by the hawthorn corner where an old war dead was finally relieved from watch.");
          } else if (s.fm_bell_ending === "consecrated") {
            out.push("A newly marked corner stone now seals the hawthorn ditch at the western edge of the bean strips where an old soldier rose after dark.");
          } else if (s.fm_bell_ending === "slain") {
            out.push("After a dead soldier rose beside the western hawthorn hedge, you put the body down in the furrows so the bean strips could be ploughed again.");
          } else if (s.fm_bell_ending === "fled_field") {
            out.push("After an unburied dead soldier drove everyone off the western bean strip, [[aubrey_fenn|Aubrey Fenn]] sent to Langston Hall for militia spears.");
          }
        }
        return out;
      },
      see: ["western_vale", "house_gault", "aubrey_fenn", "ione_brackett", "piers_weller", "langston", "barolo", "broadmead"]
    },
    {
      id: "true_sun_temple", category: "places", title: "The Sun Temple",
      within: "langston",
      sub: "The limestone temple on Langston's eastern edge",
      tags: ["Langston", "Faith"], aliases: ["chapel", "chapel tower", "temple", "sun temple", "spire", "rotunda", "mausoleum", "cemetery"],
      link: ["True Sun temple", "True Sun Temple"],
      unlock: "wol_chapter_5_started",
      body: function (s) {
        var out = [
          "A limestone temple with a tall spire topped by a sunburst, on the eastern edge of Langston. Its pale stone is scoured smooth by the weather and stands out against the timber and whitewash around it. In front is a courtyard with an altar left open to the sky, ringed by theater-style seating under a tile roof."
        ];
        {
          out.push("Inside, a round rotunda has benches along its walls, old tapestries high on the stone and a sunburst mosaic in the floor. Passages lead off toward a library, quarters, a dining hall and a kitchen, and a cemetery lies behind. Its door is open at any hour.");
        }
        if (truthy(s.wol_ch5_letter_shown)) {
          out.push("A mausoleum at the center of the cemetery holds an enchanted altar that preserves the dead until their burial.");
        }
        if (truthy(s.wol_chapter_6_complete)) {
          out.push("The cemetery is open to visitors, and fresh flowers keep appearing at Maybelline's grave.");
        }
        if (truthy(s.wol_cleric_met)) {
          out.push("The temple now has a caretaker and two novices. The caretaker gives a healing rite once a day for an offering of 5 copper bits, and a novice sits the night's vigil by the mortuary stair.");
        }
        return out;
      },
      see: ["langston", "order_radiant_light", "veyra_dawn_warden", "edric_merrow", "solaine"]
    },
    {
      id: "rois_grove", category: "places", title: "Roi's Grove",
      sub: "A druid's clearing south-west of Langston",
      tags: ["Langston", "Western Vale"], aliases: ["grove", "the grove", "forest track", "overhang"],
      link: ["Roi's Grove"],
      unlock: "wol_chapter_3_complete",
      body: function (s) {
        var out = [
          "A clearing among old, broad trees, reached from Langston and from the Western Vale road by a seldom-used dirt track. A rock overhang shelters a bed of hides and a ring of blackened stones, and the air smells of leaf litter, bark and green growing things."
        ];
        if (truthy(s.wol_roi_cured)) {
          out.push("[[roi|Roi Sunderhammer]] lives here. On most days he works in or near the clearing, and on some he is away in the forest or at the market.");
        }
        return out;
      },
      see: ["roi", "langston", "western_vale"]
    },

    /* ------------------------------------------------------------------ PEOPLE */

    {
      id: "anathram", category: "people", title: "Mayor Tanya Anathram",
      sub: "Mayor of Langston",
      role: "Mayor of Langston, Langston Hall",
      tags: ["Langston"], aliases: ["mayor", "Tanya", "Anathram", "half-orc", "Buttercup"],
      link: ["Mayor Anathram", "Mayor Tanya Anathram", "Tanya Anathram", "Anathram", "Tanya"],
      unlock: "wol_met_mayor",
      body: function (s) {
        var out = [
          "Mayor of Langston: an imposing, heavily muscled half-orc woman in her mid-forties with a commanding noble bearing and a guttural Orcish accent. Pale olive-green skin is crisscrossed by old battle scars across her jaw and broad hands, with prominent lower tusks framing a firm, determined mouth beneath a hard, unyielding stare.",
          "Thick charcoal-black hair with a bold silver streak down the center is pulled back into a severe high queue with an iron ring, framing piercing amber-yellow eyes. Impeccably dressed in a tailored, high-collared forest-green and black velvet coat with silver buttons bearing Langston's seal, she has little patience for small talk and is rarely seen without Buttercup, her massive mastiff war-dog, hearing petitions and disputes at the long table in [[langston|Langston Hall]]."
        ];
        if (["offered", "active", "complete"].indexOf(String(s.wol_quest_stage)) >= 0) {
          out.push("A very large dog goes with her.");
        }
        if (truthy(s.wol_mayor_dog_trained)) {
          out.push("The dog, Buttercup, is a trained attack and guard dog, not merely an obedient pet.");
        }
        if (truthy(s.wol_chapter_1_complete)) {
          out.push("She hired you to find whoever killed Maybelline: thirty silver marks when the threat is ended or the killer is in her custody, two marks of it paid in advance, and your room and meals at the Pickled Hen paid by the town while you worked.");
        }
        if (truthy(s.wol_ch4_gifts_given)) {
          out.push("In her own house she told you she was once a bandit leader called the Wolf of the Road, and that two men she once rode with had come to Langston to use it against her. She has made a different life here.");
          if (truthy(s.wol_ch4_evidence_kept)) {
            out.push("You kept the poster and the warrant from the Iron Gap constabulary that named her.");
          } else if (truthy(s.wol_ch4_warrant_resolved)) {
            out.push("You left the poster and the warrant to burn in her fire.");
          }
        }
        if (truthy(s.wol_chapter_6_complete) && String(s.wol_ch6_accused) === "mayor") {
          out.push("You named her as Maybelline's killer before the town. She cut your fee.");
        }
        return out;
      },
      see: ["langston", "house_gault", "roi", "tomlin", "solaine"]
    },
    {
      id: "tomlin", category: "people", title: "Tomlin",
      sub: "Langston's herbalist, Maybelline's fiancé",
      role: "Herbalist, western edge of Langston",
      tags: ["Langston"], aliases: ["herbalist", "workroom", "garden", "cottage", "fiancé", "fiance"],
      link: ["Tomlin"],
      unlock: "wol_met_tomlin",
      body: function (s) {
        var out = [
          "Langston's herbalist, engaged to Maybelline before her death, who spoke at her funeral. A tall, handsome human in his late twenties with an easy, magnetic grace, he has smooth sun-warmed tan skin, a sculpted jawline, and a neatly trimmed dark brown beard and mustache.",
          "Wavy dark chestnut-brown hair falls loosely across his brow in a deliberate, artful fringe, framing warm honey-brown eyes that convey gentle sorrow and quiet charm. He wears a practical forest-green wool tunic over a cream linen shirt, supple calfskin boots, and leather gloves, equally at home tending his crowded herb rows or working the brewing bench."
        ];
        if (Number(s.wol_funeral_day) > 0) {
          out.push("After the funeral he asked how you had known Maybelline and told you to come to his home for whatever you needed.");
        }
        if (truthy(s.wol_chapter_2_complete)) {
          out.push("He lives at the western end of town beside a crowded herb garden. His workroom sells herbs, tonics and scents, and he buys ingredients and the tools of his trade.");
        }
        if (truthy(s.wol_tomlin_affair_seen)) {
          out.push("Days after the funeral he was with another young woman at his cottage.");
        }
        if (truthy(s.wol_tomlin_asked_alibi)) {
          out.push("He says he spent the night Maybelline died at the Pickled Hen, among many who saw him.");
        }
        if (truthy(s.wol_tomlin_philters_given)) {
          out.push("He gave you the flasks of scent he had made as a wedding gift for Maybelline, because he could not bear to keep them.");
        }
        if (truthy(s.wol_chapter_6_complete)) {
          out.push("He was badly torn in the attack that followed the accusation and recovered at his cottage.");
          out.push(truthy(s.wol_ch6_tomlin_tended) ? "You pressed your hands over his wounds in the temple courtyard before help reached him." : "You ran into the temple courtyard after him.");
        }
        return out;
      },
      see: ["langston", "maybelline", "roi", "solaine"]
    },
    {
      id: "roi", category: "people", title: "Roi Sunderhammer",
      sub: "The druid of Langston's grove",
      role: "Druid, assigned to Langston by his circle",
      tags: ["Langston", "Western Vale"], aliases: ["druid", "dwarf", "grove", "polypox"],
      link: ["Roi Sunderhammer", "Roi"],
      unlock: "wol_met_roi",
      body: function (s) {
        var out = [
          "The druid of Langston's grove: a stocky, barrel-chested Mountain Dwarf in his early seventies who moves with surprisingly springy, loping agility. He is bald, with weather-beaten bronze skin and a broad, bulbous nose.",
          "A thick, bristly reddish-brown beard braided with dried river grass and willow twigs frames bright, mischievous hazel-green eyes that sparkle with nature magic. Draped in a rough-spun homespun tunic layered with patched deer-hide and badger pelts, horn buttons, and leather gaiters, he commands dancing motes of druidic fire over his calloused palms."
        ];
        if (truthy(s.wol_met_mayor) || Number(s.wol_funeral_day) > 0) {
          out.push("He spoke at Maybelline's funeral. His circle assigned him to Langston, and he acts as its spiritual counsel and its guide among the forces of nature.");
        }
        if (truthy(s.wol_chapter_3_started)) {
          out.push("He lives in [[rois_grove|a grove]] south-west of the town.");
        }
        if (truthy(s.wol_polypox_recipe)) {
          out.push("He was sick with polypox, a disease of shapechangers that loosens their hold on their form and can bring fevers and delirium. The cure is a tea of sage, hornwort and wolfsbane.");
        }
        if (truthy(s.wol_roi_cured)) {
          out.push("You helped him brew the cure, and he is well again.");
        }
        if (truthy(s.wol_roi_silverstar_given)) {
          out.push("He gave you the Silverstar, a brooch with one charge of Remove Curse. He said it was a gift to him from Solaine.");
        }
        if (truthy(s.wol_roi_asked_circle)) {
          out.push("A pack of wolves came down from the hills in the winter, hungry, and took the road for a larder. He has been teaching them otherwise.");
        }
        if (truthy(s.wol_roi_asked_solaine)) {
          out.push("He counted Solaine a friend, and has gone back through every conversation they had.");
        }
        return out;
      },
      see: ["rois_grove", "solaine", "tomlin", "anathram"]
    },
    {
      id: "solaine", category: "people", title: "Solaine",
      sub: "The cleric of Langston's temple",
      role: "Cleric of the Church of the True Sun",
      tags: ["Langston", "Faith"], aliases: ["cleric", "custodian", "Order of Radiant Light"],
      link: ["Solaine"],
      unlock: "wol_met_solaine",
      body: function (s) {
        var out = [
          "Custodian of Langston's temple and a cleric of the Church of the True Sun. A petite, slender young human woman in her early twenties, she has fair porcelain skin, delicate features, and dark circles of deep exhaustion and hidden torment beneath wide, troubled sky-blue eyes.",
          "Fine golden-blonde hair is parted in the middle and falls in soft waves past her shoulders. She wears a pristine white ceremonial robe embroidered with gold-thread sunburst motifs around the high collar and cuffs, with a heavy golden sun amulet resting at her breast. Though hurried and visibly anxious on the street, she conducts church rites with rigid, formal dignity."
        ];
        if (truthy(s.wol_chapter_5_started)) {
          out.push("She looks after the [[true_sun_temple|True Sun Temple]] on the eastern edge of town.");
        }
        if (truthy(s.wol_ch5_asked_alone)) {
          out.push("She is the only member of the [[order_radiant_light|Order of Radiant Light]] at the temple. She told you the old magic needs only one caretaker to renew its rites, and that she sees her order only on the pilgrimage to its enclave.");
        }
        if (truthy(s.wol_ch5_asked_tomlin)) {
          out.push("She and Tomlin were lovers. She says she was called back to her order and came home to find him engaged to another.");
        }
        if (truthy(s.wol_ch6_solaine_cured)) {
          out.push("She is a werewolf. She changed before the whole town in the square, carried Tomlin off toward the temple, and the Silverstar broke her curse in the lair beneath it.");
        }
        if (truthy(s.wol_ch6_asked_maybelline)) {
          out.push("In the lair she told you she had killed Maybelline, and gave her reasons.");
        }
        if (truthy(s.wol_cleric_solaine_told) || truthy(s.wol_solaine_notice_read)) {
          out.push("The Hall found her guilty of Maybelline's killing. With the consent of Maybelline's parents and of the Order, she was given into its custody to serve a penance for life in a closed house of the Order, stripped of every office.");
        }
        return out;
      },
      see: ["true_sun_temple", "order_radiant_light", "roi", "tomlin", "maybelline"]
    },
    {
      id: "harlan_vetch", category: "people", title: "Harlan Vetch",
      sub: "Innkeeper of the Pickled Hen",
      role: "Innkeeper, the Pickled Hen (Langston)",
      tags: ["Langston", "Lodging"], aliases: ["innkeeper", "Harlan", "Vetch", "Master Vetch"],
      link: ["Harlan Vetch", "Master Vetch", "Harlan"],
      unlock: "met_harlan_vetch",
      body: function (s) {
        var out = [
          "The thickset, burly innkeeper of the [[langston|Pickled Hen]] in his late fifties, slightly heavy at the waist with a grounded, watchful presence behind the plank counter. He has a ruddy, lived-in face lined with cautious furrowed brows, clean-shaven jowls, and shrewd dark peat-brown eyes that constantly track the front door and patrons' hands.",
          "Balding with a fringe of coarse salt-and-charcoal hair around his ears, he wears a faded brown wool vest over an off-white homespun shirt, a heavy greased linen apron with deep front pockets, and a stout leather belt carrying iron till keys."
        ];
        if (truthy(s.wol_chapter_1_complete)) {
          out.push("Mayor Anathram arranged for the town to pay for your room and meals at the Hen while you worked for her.");
        }
        if (truthy(s.wol_chapter_6_complete)) {
          out.push("He wrote down the accusation in the market square at the mayor's request, because her aide was ill.");
        }
        return out;
      },
      see: ["langston", "anathram"]
    },
    {
      id: "ansel_reed", category: "people", title: "Ansel Reed",
      sub: "Keeper of the Cord & Kettle",
      role: "Storekeeper, the Cord & Kettle (Langston)",
      tags: ["Langston", "Trade"], aliases: ["Ansel", "Reed", "storekeeper", "shopkeeper"],
      link: ["Ansel Reed", "Ansel"],
      unlock: "met_ansel_reed",
      body: function (s) {
        var out = [
          "Keeper of the [[langston|Cord & Kettle]] off Langston's market square: a broad, heavy-framed human tradesman in his mid-fifties with thick, capable hands and a calm, straight-speaking demeanor. Weathered tan skin and faint creases across a wide, honest brow are framed by coarse iron-grey hair cut in a practical brush cut.",
          "Discerning slate-grey eyes peer over wire-rimmed half-moon spectacles when measuring goods. Wearing a durable navy-blue woollen smock over a dark tunic and an oilcloth shop apron with brass measuring notches, he measures cord against the marks on his counter and tells customers plainly whether he has what they need for road, camp, or repair."
        ];
        return out;
      },
      see: ["langston"]
    },
    {
      id: "hobart_thring", category: "people", title: "Hobart Thring",
      sub: "Village head of Barolo",
      role: "Village Head, the Village Head's Hall (Barolo)",
      tags: ["Barolo", "House Gault"], aliases: ["Hobart", "Thring", "village head"],
      link: ["Hobart Thring", "Hobart"],
      unlock: function (s) { return truthy(s.ba_know_head) || truthy(s.ba_hl_head_opened); },
      body: function (s) {
        var out = [
          "The village head of [[barolo|Barolo]], a tall, lean human in his mid-fifties with a stooped posture earned through decades hunched over parchment rolls and ledgers. His thin iron-grey hair recedes at the temples. He has pale, parchment-toned skin, a narrow aquiline nose, and squint lines around his mild slate-blue eyes. He peers through silver-rimmed spectacles as he works unhurriedly with split goose quill and drying blotter.",
          "Clad in a dark plum woollen tunic over an unbleached linen shirt and a worn leather vest fitted with quill slots, he sits at a window table in the Village Head's Hall, writing down what he hears as he listens because he forgets what has not been recorded. He is known as slow, fair, and careful with every boundary and contract."
        ];
        if (truthy(s.ba_hl_asked_post)) {
          out.push("He was once the clerk to the old village head. When his predecessor died at the table mid-sentence, Hobart was the only one who could read the hand; Mayor [[anathram|Anathram]] confirmed his appointment under the Countess's seal that spring.");
        }
        if (truthy(s.ba_hl_asked_growers)) {
          out.push("Most of his days are spent settling path disputes and press schedules for the seventy-odd small growers who bring their grapes to the common press.");
        }
        if (truthy(s.ba_know_house_wants)) {
          out.push("He keeps a wary balance among the three big estates: Lady Maelin asks for ancient unwritten rights, Master Cellan hopes for a gentry title beside his name, and Mistress Tressa and her nephew pull between the small growers and family standing.");
        }
        return out;
      },
      see: ["barolo", "house_gault", "odalie_hollowell"]
    },
    {
      id: "margot_durnell", category: "people", title: "Margot Durnell",
      sub: "Heir to House Durnell, wine merchants of Barolo",
      role: "Yard Manager & Heir, House Durnell (Barolo)",
      tags: ["Barolo", "House Gault", "Trade"],
      aliases: ["Margot", "Durnell", "Durnell Yard"],
      link: ["Margot Durnell", "Margot"],
      unlock: "met_margot_durnell",
      body: function (s) {
        var out = [
          "Master Cellan Durnell's daughter and heir, a compact, capable human woman in her mid-twenties who runs the family's wine business at [[barolo|Durnell Yard]] along Barolo's cart road. She has sun-browned skin, dark brown hair pinned back with a wooden comb, and sharp hazel eyes. She wears a dark russet wool vest over linen with the sleeves rolled up."
        ];
        if (s.ba_sc_ending === "turned_in") {
          out.push("When you caught her barrelman [[giles_stroud|Giles Stroud]] siphoning House Durnell's reserve wine and topping the casks up with vinegar, she put Giles on Hobart Thring's roll to work off the loss and opened Durnell Yard's gate to you.");
        } else if (s.ba_sc_ending === "quiet_leverage") {
          out.push("When you settled her cellar theft quietly and brought her the Langston wine-broker's name and routes instead of a public scandal, she opened Durnell Yard's gate to you and promised discreet work once Cellan returns from Langston.");
        } else if (s.ba_sc_ending === "bribed") {
          out.push("She accepted your report blaming the spoiled reserve barrels on bad secondhand oak staves and invited you back for work.");
        } else if (s.ba_sc_ending === "bribed_caught") {
          out.push("She spotted the fresh wax and wine rings in her cellar after you lied about bad oak staves, refused your pay, and barred you from Durnell Yard.");
        } else if (s.ba_sc_ending === "escaped") {
          out.push("After two more reserve casks were stolen in the dark and Giles Stroud escaped, she closed Durnell Yard's gate to you.");
        }
        if (truthy(s.ba_dy_asked_cellan)) {
          out.push("While Cellan still hopes for a 'landed gentry' entry in Hobart Thring's book, Margot cares more for selling the family's wine and paying the yard hands on time.");
        }
        if (truthy(s.ba_fm_finished)) {
          if (s.ba_fm_ending === "ruined_public" || s.ba_fm_ending === "cleared_force") {
            if (s.ba_fm_patron === "hobart") {
              out.push(s.ba_fm_ending === "ruined_public"
                ? "After you exposed Lester Pym's forged barrels, Hobart told you Cellan had agreed to reopen Durnell Yard to you."
                : "After you cleared the Langston road for Hobart, Margot welcomed you back to Durnell Yard.");
            } else {
              out.push("You stopped Lester Pym selling forged Durnell barrels on the Langston road. The wagons got through and you remain welcome at Durnell Yard.");
            }
          } else {
            out.push("After Lester Pym's forged barrels were sold in Langston under her family's mark, she stopped answering the gate when you knock.");
          }
        }
        if (truthy(s.ba_lw_finished)) {
          out.push("She paid you five silver marks to go up to the old quarry with her when [[ewart_renshaw|Ewart Renshaw]] didn't come home. She got two frightened mules out from under the arch and worked beside you until he was free. Ewart taught her to drive.");
        } else if (truthy(s.ba_lw_declined)) {
          out.push("She asked you to go with her to look for her driver Ewart Renshaw. You turned her down, and she went up the quarry track with one of the yard hands.");
        }
        if (truthy(s.ba_lw_meal)) {
          out.push("Afterward she asked you up to Durnell House and fed you in the family kitchen. Her own rooms are at the top of the outside stair.");
          if (truthy(s.ba_lw_knows_gloves)) out.push("The child's driving gloves by the hearth are hers. Ewart cut them down from a pair of his when she was eight.");
          if (s.ba_lw_dance && s.ba_lw_dance !== "unknown") out.push("On a day to herself she goes dancing at the Red Stave, if she can find anyone to go with.");
        }
        if (truthy(s.ba_aw_knows_yard)) out.push("As a girl she went with her father to Merriden's Freight Yard when he still hauled goods for hire. She sat on two cushions to see over the front of a wagon.");
        if (truthy(s.ba_yo_owned)) out.push("She manages Barolo Freight Yard for a share of the profits. She still runs her family's wine yard and has arranged cover for two mornings a week.");
        else if (truthy(s.ba_yo_priced)) out.push("She has been visiting Aldwin Merriden to see whether she could make a living running freight.");
        if (truthy(s.ba_aw_met_couple)) out.push("She grew up with [[edlyn_belward|Edlyn Belward]]. The girls learnt to dance together at Belward House.");
        if (truthy(s.ba_aw_danced)) out.push("You danced together at Edlyn's wedding.");
        if (truthy(s.ba_aw_knows_honey)) out.push("Edlyn has saved her the corner of every birthday cake since they were girls. That's where the honey collects.");
        if (truthy(s.ba_aw_kiss)) out.push("You shared a kiss away from the dancers at Belward House.");
        else if (s.ba_aw_moment === "warm") out.push("You and Margot spoke privately about going out together.");
        return out;
      },
      see: ["barolo", "hobart_thring", "giles_stroud", "ewart_renshaw"]
    },
    {
      id: "ewart_renshaw", category: "people", title: "Ewart Renshaw",
      sub: "Driver at Durnell Yard, Barolo",
      role: "Wagon Driver, House Durnell (Barolo)",
      tags: ["Barolo", "Trade"],
      aliases: ["Ewart", "Renshaw", "Brindle"],
      link: ["Ewart Renshaw", "Ewart"],
      unlock: "met_ewart_renshaw",
      body: function (s) {
        if (truthy(s.ba_lw_declined)) return [
          "An older driver with deep brown skin and close grey curls. Margot introduced you at Belward House.",
          "The yard hands freed him from under his wagon at the quarry. He's teaching the younger drivers at Durnell Yard."
        ];
        var out = [
          "A driver for House Durnell in [[barolo|Barolo]], an older human man with deep brown skin and close grey curls. He taught [[margot_durnell|Margot Durnell]] to drive when she was small enough to stand on his boots. An old striped dog called Brindle rides beside him on the wagon."
        ];
        out.push("He took the old quarry road to beat the younger drivers home. A wheel broke through the cover of a drain, and the axle came down on his foot. He knocked on the rim with his belt buckle until you and Margot reached him.");
        if (s.ba_lw_ending === "driving") {
          out.push("You got him clear by hand. Once he's fit he wants to take one of the younger drivers out with him, starting with the long way round.");
        } else if (s.ba_lw_ending === "teaching") {
          out.push("The yard hands had to saw through the axle to free him. He won't go back out on the road. Margot is paying him the same wages to teach the younger drivers in the yard.");
        }
        if (truthy(s.ba_aw_spoke_ewart)) out.push(s.ba_lw_ending === "driving" ? "At Belward House he told you he was taking a younger driver out on his next short run." : "At Belward House you heard him advising a young driver on getting a pair of mules through the yard gate.");
        return out;
      },
      see: ["barolo", "margot_durnell"]
    },
    {
      id: "edlyn_belward", category: "people", title: "Edlyn Belward",
      sub: "Belward House, Barolo",
      role: "Belward House (Barolo)",
      tags: ["Barolo"],
      aliases: ["Edlyn"],
      link: ["Edlyn Belward", "Edlyn"],
      unlock: "met_edlyn_belward",
      body: function (s) {
        var out = ["A young woman with warm brown skin, dark eyes and black curls. She grew up with [[margot_durnell|Margot Durnell]]. They learnt to dance on the terrace at Belward House."];
        if (truthy(s.ba_aw_attended)) out.push("You watched Edlyn and [[kitto_merriden|Kitto Merriden]] tie a blue ribbon around their hands as they exchanged their vows.");
        return out;
      },
      see: ["barolo"]
    },
    {
      id: "kitto_merriden", category: "people", title: "Kitto Merriden",
      sub: "Driver for House Durnell, Barolo",
      role: "Driver for House Durnell (Barolo)",
      tags: ["Barolo"],
      aliases: ["Kitto"],
      link: ["Kitto Merriden", "Kitto"],
      unlock: "met_kitto_merriden",
      body: function (s) {
        var out = ["A young man with thick dark hair and green eyes. He delivers the family's wine for [[margot_durnell|Margot Durnell]] in Barolo."];
        if (truthy(s.ba_aw_met_couple)) out.push("He left his father's vineyard to drive wagons. He hoped his wedding to [[edlyn_belward|Edlyn Belward]] would be their first meal together since the quarrel.");
        if (s.ba_aw_favour === "together") out.push("Godfrey apologised for what he said and agreed to sit beside his son.");
        if (s.ba_aw_favour === "apart") out.push("His father agreed to stay for supper but asked to sit with the growers.");
        return out;
      },
      see: ["barolo"]
    },
    {
      id: "godfrey_merriden", category: "people", title: "Godfrey Merriden",
      sub: "Vineyard owner, Barolo",
      role: "Vineyard owner (Barolo)",
      tags: ["Barolo"],
      aliases: ["Godfrey"],
      link: ["Godfrey Merriden", "Godfrey"],
      unlock: "met_godfrey_merriden",
      body: function (s) {
        var out = ["A grower with dark hair going grey at the temples and a deep cleft in his chin. He wanted his son [[kitto_merriden|Kitto]] to take over the vines."];
        if (s.ba_aw_favour === "together") out.push("He apologised to Kitto for telling him to take all his meals with the drivers.");
        if (s.ba_aw_favour === "apart") out.push("He chose a place with his neighbours on the lower lane for the wedding supper.");
        return out;
      },
      see: ["barolo"]
    },
    {
      id: "aldwin_merriden", category: "people", title: "Aldwin Merriden",
      sub: "Retired carrier, Barolo",
      role: "Retired carrier (Barolo)",
      tags: ["Barolo"],
      aliases: ["Aldwin"],
      link: ["Aldwin Merriden", "Aldwin"],
      unlock: "met_aldwin_merriden",
      body: function (s) {
        var out = ["Kitto's grandfather is a retired carrier with sparse white hair and a crooked nose."];
        if (truthy(s.ba_yo_owned)) out.push("He used to haul wine to Hartwell and Langston. When he sold the yard he kept the right to live in his house and tend his garden for the rest of his life.");
        else if (truthy(s.ba_aw_knows_yard)) out.push("He ran a small fleet of wagons from Merriden's Freight Yard on the Broadmead road, carrying mostly wine to Hartwell and Langston. He still lives in the house and wants to see the yard working again.");
        if (!truthy(s.ba_yo_owned) && (truthy(s.ba_aw_asked_yard) || Number(s.ba_yo_stage) >= 2)) out.push("The warehouse needs a new roof.");
        return out;
      },
      see: ["barolo"]
    },
    {
      id: "elfrida_belward", category: "people", title: "Elfrida Belward",
      sub: "Belward House, Barolo",
      role: "Belward House (Barolo)",
      tags: ["Barolo"],
      aliases: ["Elfrida"],
      link: ["Elfrida Belward", "Elfrida"],
      unlock: "met_elfrida_belward",
      body: function (s) {
        return ["Edlyn's mother, a woman with a long oval face and silver streaks in her dark hair. At her own wedding she spent so long thanking the guests that she missed her supper."];
      },
      see: ["barolo"]
    },
    {
      id: "rufin_belward", category: "people", title: "Rufin Belward",
      sub: "Belward House, Barolo",
      role: "Belward House (Barolo)",
      tags: ["Barolo"],
      aliases: ["Rufin"],
      link: ["Rufin Belward", "Rufin"],
      unlock: "met_rufin_belward",
      body: function (s) {
        return ["Edlyn's father, a man with deep brown skin, dark eyes and black curls. You met him at Belward House in the vineyards above Barolo."];
      },
      see: ["barolo"]
    },
    {
      id: "clarice_harlby", category: "people", title: "Clarice Harlby",
      sub: "Vine grower, Barolo",
      role: "Vine grower (Barolo)",
      tags: ["Barolo"],
      aliases: ["Clarice"],
      link: ["Clarice Harlby", "Clarice"],
      unlock: "met_clarice_harlby",
      body: function (s) {
        var out = ["A broad-shouldered woman with grey eyes, freckles and auburn hair. She grows grapes on the lower lane and helped teach Margot and Edlyn to dance."];
        if (truthy(s.ba_yo_seen)) out.push("She found a buyer for six casks of her own wine in Hartwell.");
        return out;
      },
      see: ["barolo"]
    },
    {
      id: "lambert_lydell", category: "people", title: "Lambert Lydell",
      sub: "Vine grower, Barolo",
      role: "Vine grower (Barolo)",
      tags: ["Barolo"],
      aliases: ["Lambert"],
      link: ["Lambert Lydell", "Lambert"],
      unlock: "met_lambert_lydell",
      body: function (s) {
        var out = ["A fair-haired man with prominent ears. He grows grapes on the lower lane near Clarice Harlby. The two of them taught Edlyn and Margot to dance."];
        if (s.ba_aw_supper === "growers") out.push("His mother taught him the opening figure from a stool beside the steps to Clarice's vineyard.");
        if (Number(s.ba_yo_stage) >= 3) out.push("The bend in his lane is too tight for a loaded wagon. He brings his casks down to the turning by cart.");
        return out;
      },
      see: ["barolo"]
    },
    {
      id: "garran_avenel", category: "people", title: "Garran Avenel",
      sub: "Heir to the Avenel vineyards, Barolo",
      role: "Heir to the Avenel vineyards (Barolo)",
      tags: ["Barolo"],
      aliases: ["Garran"],
      link: ["Garran Avenel", "Garran"],
      unlock: "met_garran_avenel",
      body: function (s) {
        var out = ["Tressa Avenel's nephew, a young man with chestnut hair, blue eyes and a long chin. Margot pointed him out to you at Belward House."];
        if (truthy(s.ba_aw_heard_garran)) out.push("Garran admitted that Cellan Durnell had asked him about marriage without mentioning Margot. She told Garran she didn't want to marry him.");
        return out;
      },
      see: ["barolo"]
    },
    {
      id: "cellan_durnell", category: "people", title: "Cellan Durnell",
      sub: "Wine merchant and head of House Durnell, Barolo",
      role: "Wine merchant, master of House Durnell (Barolo)",
      tags: ["Barolo", "House Gault", "Trade"],
      aliases: ["Cellan", "Master Durnell"],
      link: ["Cellan Durnell", "Cellan"],
      unlock: "met_cellan_durnell",
      body: function (s) {
        var out = [
          "Master of House Durnell and father of [[margot_durnell|Margot Durnell]], a thick-shouldered human in his late fifties with iron-grey hair combed straight back, a short grey beard and a well-cut charcoal riding coat. Over twenty years he went from hauling other people's goods to selling wine under his own name. He buys grapes and wine from the hill growers and sends his own casks to market. He pays wages on the day and remembers every favour and every slight."
        ];
        if (truthy(s.ba_fm_knows_loan)) {
          out.push("He borrowed twenty silver to bid on the south strip beside House Veyre's wall, and told almost no one. A missed Langston delivery would have cost him two wagon teams.");
        }
        if (s.ba_fm_patron === "hobart" && (s.ba_fm_ending === "ruined_public" || s.ba_fm_ending === "cleared_force")) {
          out.push("Hobart paid you for clearing the Langston road. Cellan's wagons made their delivery, and Durnell Yard is open to you again.");
        } else if (s.ba_fm_ending === "ruined_public") {
          out.push("When you ruined [[lester_pym|Lester Pym]]'s forged barrels in front of the Dunmow buyer, Cellan laughed loud enough to shake the yard's rafters and counted you a friend of the house.");
        } else if (s.ba_fm_ending === "cleared_force") {
          out.push("He paid you in full for clearing the Langston road, though he grumbles that the fighting cost him the Dunmow buyer.");
        } else if (s.ba_fm_ending === "sold_out") {
          out.push("Pym's forged barrels were poured in Langston under his mark. Cellan sold two wagon teams to cover his loan, and his yard gate is shut to you.");
        } else if (s.ba_fm_ending === "failed") {
          out.push("Pym's crew held the Langston road, and Cellan's genuine wine arrived too late. His yard gate is shut to you.");
        }
        return out;
      },
      see: ["barolo", "margot_durnell", "lester_pym"]
    },
    {
      id: "lester_pym", category: "people", title: "Lester Pym",
      sub: "Langston wine buyer who forged House Durnell's mark",
      role: "Wine Buyer (Langston)",
      tags: ["Barolo", "Langston", "Trade"],
      aliases: ["Pym"],
      link: ["Lester Pym", "Pym", "Lester"],
      unlock: "met_lester_pym",
      body: function (s) {
        var out = [
          "A lean human wine buyer out of Langston in his mid-forties, with pale narrow features, thinning sandy hair parted flat, restless hazel eyes and two silver rings. He paid a Durnell cellar hand to skim reserve wine, then had House Durnell's wheel-and-vine mark forged and burned into twelve barrels of dyed sour valley wine for a Dunmow buyer. He pays his road hands in paper debt slips."
        ];
        if (s.ba_fm_pym_fate === "patrol") {
          out.push("You left him bound at the old wine barn's gate, and a Langston patrol rider brought him in the next morning.");
        } else if (s.ba_fm_pym_fate === "broke") {
          out.push("You hammered his forged brand flat and drove him off the Langston road with nothing. No one in Barolo has seen him since.");
        } else if (s.ba_fm_ending === "ruined_public") {
          out.push("The Dunmow buyer walked out on him in the old wine barn, and his own hired crew left him with an empty strongbox.");
        } else if (s.ba_fm_ending === "sold_out") {
          out.push("He paid you eight silver marks to look away, and sold every forged barrel in Langston.");
        } else if (s.ba_fm_ending === "failed") {
          out.push("He sold every forged barrel in Langston and left town before anyone came asking.");
        }
        return out;
      },
      see: ["barolo", "cellan_durnell", "derrick_kestner", "langston"]
    },
    {
      id: "derrick_kestner", category: "people", title: "Derrick Kestner",
      sub: "Hired bruiser from Langston's wagon lanes",
      role: "Hired Muscle (Langston)",
      tags: ["Barolo", "Langston"],
      aliases: ["Kestner"],
      link: ["Derrick Kestner", "Kestner", "Derrick"],
      unlock: "met_derrick_kestner",
      body: function (s) {
        var out = [
          "A heavy-shouldered human in his late thirties out of Langston's wagon lanes, with cropped dark hair, a twice-broken nose, scarred knuckles and a warhammer worn over battered studded leather. Lester Pym hired him and his crew to hold the stone bridge on the Langston road, and paid them mostly in promises."
        ];
        if (truthy(s.ba_fm_kestner_beaten)) {
          out.push("You beat him on the floor of the old wine barn, and his crew scattered into the dark.");
        } else if (s.ba_fm_ending === "ruined_public") {
          out.push("Once Pym's sale fell apart in front of the Dunmow buyer, he walked out of the old wine barn with his crew.");
        }
        return out;
      },
      see: ["lester_pym", "barolo", "langston"]
    },
    {
      id: "giles_stroud", category: "people", title: "Giles Stroud",
      sub: "Cellar hand at Durnell Yard",
      role: "Cellar hand & barrelman, House Durnell (Barolo)",
      tags: ["Barolo"],
      aliases: ["Giles", "Stroud", "barrelman", "cellar hand"],
      link: ["Giles Stroud", "Giles"],
      unlock: "met_giles_stroud",
      body: function (s) {
        var out = [
          "A broad-shouldered human cellar hand in his early thirties working House Durnell's barrels in [[barolo|Barolo]], with a pale anxious face, thinning light-brown hair under a wool cap, and a heavy canvas apron."
        ];
        if (truthy(s.ba_sc_lead_giles) || truthy(s.ba_sc_finished)) {
          out.push("Deep in debt from the night dice table at The Red Stave, he agreed to siphon House Durnell's reserve wine for a Langston road-buyer and refill the estate barrels with watered cheap vinegar.");
        }
        if (s.ba_sc_ending === "turned_in") {
          out.push("Entered on Hobart Thring's village roll by [[margot_durnell|Margot Durnell]], he is working off every spoiled barrel hauling staves in the yard.");
        } else if (s.ba_sc_ending === "quiet_leverage") {
          out.push("Spared a public trial in exchange for naming the Langston wine-broker and his routes, he remains under Margot Durnell's close eye.");
        } else if (s.ba_sc_ending === "bribed" || s.ba_sc_ending === "bribed_caught" || s.ba_sc_ending === "escaped") {
          out.push("He slipped out of Barolo in the dark after the night handoff.");
        }
        return out;
      },
      see: ["barolo", "margot_durnell", "odalie_hollowell"]
    },
    {
      id: "odalie_hollowell", category: "people", title: "Odalie Hollowell",
      sub: "Innkeeper of the Red Stave",
      role: "Innkeeper, the Red Stave (Barolo)",
      tags: ["Barolo", "Lodging"], aliases: ["Odalie", "Hollowell", "innkeeper", "the Stave"],
      link: ["Odalie Hollowell", "Odalie"],
      unlock: "met_odalie_hollowell",
      body: function (s) {
        var out = [
          "The lively, round-faced halfling innkeeper of the [[barolo|Red Stave]], in her early forties with a plump, energetic build. Her sun-warmed, rosy complexion is punctuated by dimpled cheeks and a quick, perceptive smile, while warm hazel eyes sparkle with sharp hospitality. A thick coronet braid of rich auburn hair bears a striking silver-grey streak across the crown.",
          "The innkeeper has stout forearms and has worked the wine press through many autumns. She wears a fitted wine-red woollen bodice over an embroidered gold-and-cream blouse, with a heavy canvas apron. She stands briskly on a wooden step behind the counter so she can oversee the taproom, a heavy iron ring of cellar keys clinking at her hip as she dries tall wine flutes."
        ];
        if (truthy(s.ba_rs_talk_opened)) {
          out.push("She keeps a sharp eye on the hall, knowing the people who grow the wine, the ones who haul it, and the ones who drink it.");
        }
        if (truthy(s.ba_rs_asked_houses)) {
          out.push("She pours for all three manor houses and prides herself on keeping their rivalries outside her doors.");
        }
        if (truthy(s.ba_rs_asked_self)) {
          out.push("She came up the river road as a cook with her mother's recipes and bought the inn on terms from its previous owner, paying off every coin.");
        }
        return out;
      },
      see: ["barolo", "hobart_thring"]
    },
    {
      id: "mardred_birchstone", category: "people", title: "Mardred Birchstone",
      sub: "Village head of Broadmead",
      role: "Village Head, the Village Head's Hall (Broadmead)",
      tags: ["Broadmead", "House Gault"], aliases: ["Mardred", "Birchstone", "dwarf", "village head"],
      link: ["Mardred Birchstone", "Mardred"],
      unlock: function (s) { return truthy(s.bm_know_head) || truthy(s.bm_hl_opened); },
      body: function (s) {
        var out = [
          "The village head of [[broadmead|Broadmead]], a sturdy dwarf woman in her mid-sixties with the solid, immovable frame of a veteran drover. Her weather-beaten, ruddy bronze face features a resolute, square jaw and blunt nose, complemented by piercing dark brown eyes that can identify a counterfeit brand at thirty paces. Heavy iron-grey braids are wound securely atop her head and fastened with scarlet wool cord.",
          "She wears a dun woollen vest over a coarse grey homespun shirt with sleeves rolled past thick, muscled forearms, alongside sturdy sheepskin breeches and scarred leather gaiters. Working at the plank counter in the Village Head's Hall with a massive grey drover hound sleeping across the threshold, she settles disputes with blunt, numbered points counted off on thick calloused fingers."
        ];
        if (truthy(s.bm_hl_asked_post)) {
          out.push("She walked cattle and sheep for the yard's buyers for thirty years, between Dunmow and the river, and knows every brand in the Vale. When the previous head retired, every man in the village pointed at her because a head who cannot read a brand can be lied to. She accepted the post under [[house_gault|House Gault]]'s charter to give her worn knees a rest, though she calls a desk the worse trade.");
        }
        if (truthy(s.bm_hl_asked_holders)) {
          out.push("She keeps count of the eight or nine families who raise the Countess's mares, noting they are skilled and careful under the yard's eye, though tired of folk treating the horses as gifts.");
        }
        if (truthy(s.bm_hl_asked_commons)) {
          out.push("She protects the customary rights of the shepherds and common folk whose grandmothers grazed the lower commons before the yard was built.");
        }
        if (truthy(s.bm_hl_asked_sides)) {
          out.push("In confidence she told you the dispute is over fences: every time the Home Meadow is fenced for the mares, the commons lose a strip of spring grazing. With paper on one side and custom on the other, she works to keep both sides believing she is half theirs to prevent a fight.");
        }
        if (String(s.bm_mare_how) === "settled") {
          out.push("When you and [[thistle|Thistle]] brought the stray mare Magpie to her counter, she ruled that the brand belonged to [[house_gault|House Gault]] while the pound fee stood by village custom, deducting one silver mark from the Remount Yard's hay account.");
        }
        return out;
      },
      see: ["broadmead", "house_gault", "olof", "dagny_marren", "thistle"]
    },
    {
      id: "olof", category: "people", title: "Olof",
      sub: "Innkeeper of the Crooked Halter",
      role: "Innkeeper, the Crooked Halter (Broadmead)",
      tags: ["Broadmead", "Lodging"], aliases: ["Olof", "half-orc", "innkeeper", "the Halter"],
      link: ["Olof"],
      unlock: "met_olof",
      body: function (s) {
        var out = [
          "The hulking half-orc innkeeper of the [[broadmead|Crooked Halter]], in his late forties with a massive, barrel-chested build. His mottled grey-green skin is leathery from decades in the high wind, framed by a broad, flat nose, weathered lower tusks chipped from trail grit, and deep-set, calm amber eyes that weigh how newcomers treat beasts before checking their coin.",
          "Grizzled charcoal-and-grey hair hangs in a thick, plaited braid over his left shoulder. He wears a scuffed brown leather jerkin over a rough dark wool shirt, his powerful forearms marked with pale rope-burn scars. An old crushed left hip leaves his leg stretched out stiffly beside his stool, allowing him to wipe heavy pewter mugs and slide ale across the stall-partition bar without having to rise."
        ];
        if (truthy(s.bm_ch_talk_opened)) {
          out.push("He describes the villagers as decent folk who do not always agree, keeps out of their disputes himself, and says he judges people by how they handle a dog.");
        }
        if (truthy(s.bm_ch_asked_self)) {
          out.push("He spent twenty-two years on the road as a drover, driving wool to Langston and cattle to the river, until a mare put her hoof through his hip outside Dunmow. Unable to walk the roads, he bought the Halter with his savings and his second-best horse when the previous owner wanted to sit down.");
        }
        if (truthy(s.bm_ch_asked_sergeant)) {
          out.push("He pointed you toward Knight-Sergeant [[dagny_marren|Dagny Marren]] at the Remount Yard, saying she is fair like a good farrier is fair, and trusts her because she speaks to the horse before looking at the rider.");
        }
        return out;
      },
      see: ["broadmead", "mardred_birchstone", "dagny_marren"]
    },
    {
      id: "dagny_marren", category: "people", title: "Dagny Marren",
      sub: "Knight-Sergeant of the Remount Yard",
      role: "Knight-Sergeant & Horse Trainer, the Remount Yard (Broadmead)",
      tags: ["Broadmead", "House Gault", "Military"], aliases: ["Dagny", "Marren", "Knight-Sergeant Marren", "Sergeant Marren", "Sergeant Dagny Marren", "trainer", "sergeant"],
      link: ["Knight-Sergeant Dagny Marren", "Dagny Marren", "Knight-Sergeant Marren", "Dagny", "Marren"],
      unlock: function (s) { return truthy(s.bm_know_sergeant) || truthy(s.bm_ry_met); },
      body: function (s) {
        var out = [
          "A tall, wiry human knight in her early forties who commands the [[broadmead|Remount Yard]] across the stream from Broadmead, managing the Countess's warhorses and schooling mounts under [[house_gault|House Gault]]. She has a weathered face, grey eyes and an old scar through her left eyebrow. She wears her short, greying brown hair tucked behind her ears.",
          "She wears a dark blue tunic under a leather vest and a pair of gilded spurs worn thin with use. Years on the reins have left pale grooves across her palms. She walks with a slight stiffness in her right knee. She speaks to horses with quiet authority before speaking to people, and counts every foal raised for the yard herself.",
          "The yard's gate remains barred to strangers without business or a writ from [[langston|Langston Hall]]."
        ];
        if (truthy(s.bm_ry_asked_self)) {
          out.push("She rode for Countess Gault for eleven years until a horse fell under her on the ice at Coombe Gap, injuring her knee. When the mayor in Langston needed someone who would sort horses by what they are rather than what they are worth, she was given the yard. She admits she misses riding every morning until she puts a saddle on a young horse.");
        }
        if (truthy(s.bm_ry_open)) {
          out.push("After you brought her stray mare Magpie home unharmed, she gave the gate troopers your name so you may step inside the yard and buy or sell a mount when she has a retired horse to spare.");
        } else if (String(s.bm_mare_ending) === "lost") {
          out.push("After the stray mare Magpie bolted hurt off the ridge, she dismissed " + (truthy(s.bm_mare_prep_groom) ? "the young groom [[myles_buckman|Myles Buckman]]" : "the young groom who lost her") + " and left the yard gate shut to you.");
        } else if (String(s.bm_mare_how) === "brawled") {
          out.push("She paid three silver marks when you brought Magpie back after fighting a shepherd on the ridge, though she left the yard gate closed to you over the trouble on her border.");
        }
        return out;
      },
      see: ["broadmead", "house_gault", "mardred_birchstone", "olof", "myles_buckman", "thistle"]
    },
    {
      id: "myles_buckman", category: "people", title: "Myles Buckman",
      sub: "Junior groom at the Remount Yard",
      role: "Junior Groom, the Remount Yard (Broadmead)",
      tags: ["Broadmead", "House Gault"], aliases: ["Myles", "Buckman", "junior groom", "groom", "stable lad"],
      link: ["Myles Buckman", "Myles"],
      unlock: "bm_mare_prep_groom",
      body: function (s) {
        var out = [
          "A lean, freckled human lad in his late teens from [[broadmead|Broadmead]]'s commons, taken on for the season as a junior groom at the Remount Yard under Knight-Sergeant [[dagny_marren|Dagny Marren]]. He has sandy brown hair and hazel eyes and works the stalls in a coarse undyed wool shirt under a scuffed leather apron.",
          "He was leading the spotted mare Magpie back from the stream crossing when a rattling farm cart tipped a wooden pen fence beside them. The wet lead rope ran through his hands as she bolted uphill onto the open slopes, blistering both palms. He warned you that banging wood spooks her and advised coming up low by her left shoulder."
        ];
        if (truthy(s.bm_mare_finished)) {
          if (String(s.bm_mare_ending) === "returned") {
            out.push("After you brought Magpie back unharmed to the Remount Yard, Knight-Sergeant Marren let him retain his place at the stables.");
          } else if (String(s.bm_mare_ending) === "lost") {
            out.push("After Magpie bolted hurt off the ridge, Knight-Sergeant Marren dismissed him from the Remount Yard before supper.");
          }
        }
        return out;
      },
      see: ["broadmead", "dagny_marren", "thistle"]
    },
    {
      id: "thistle", category: "people", title: "Thistle",
      sub: "Commons shepherd of Broadmead",
      role: "Shepherd, the Broadmead Commons",
      tags: ["Broadmead"], aliases: ["Thistle", "shepherd", "commons pound", "ridge pound"],
      link: ["Thistle"],
      unlock: function (s) { return Number(s.bm_mare_stage) >= 4; },
      body: function (s) {
        if (!truthy(s.bm_mare_met_thistle)) {
          return [
            "A shepherd of [[broadmead|Broadmead]]'s upper commons. Word at the shepherds' fold is that he found the Remount Yard's stray mare loose on the common grass and shut her inside the stone village pound on the ridge until the customary one-mark fee is paid."
          ];
        }
        var out = [
          "A lean, weatherbeaten human shepherd in his late forties who grazes flocks on the high downs above [[broadmead|Broadmead]]. Coarse dark hair streaked with silver frames a wind-tanned face and keen grey eyes, and he wears a faded brown wool jacket while leaning on a crooked ash staff.",
          "Finding the Remount Yard's stray mare Magpie loose on the common pasture, he shut her inside the fieldstone pound on the ridge and demanded the customary one-mark stray fee."
        ];
        if (truthy(s.bm_mare_clue_grievance) || truthy(s.bm_hl_asked_sides)) {
          out.push("With the Remount Yard fencing strips of the lower meadow each spring on Hall paper, he used the pound claim to make the yard recognize the shepherds' ancient grazing custom.");
        }
        if (truthy(s.bm_mare_finished)) {
          if (String(s.bm_mare_how) === "settled") {
            out.push("He walked Magpie down to [[mardred_birchstone|Mardred Birchstone]]'s counter with you and handed over her lead once Mardred entered the one-mark fee against the stables' hay account.");
          } else if (String(s.bm_mare_how) === "paid") {
            out.push("After you paid the one-mark pound fee out of your own purse, he slid the bar aside and handed Magpie over without a quarrel.");
          } else if (String(s.bm_mare_how) === "law") {
            out.push("Pressured into giving Magpie up without the pound fee, he let you take her off the ridge with cold resentment.");
          } else if (String(s.bm_mare_how) === "recovered") {
            out.push("During the confrontation at the pound, Magpie panicked over the crumbling corner wall; he left you to chase her down the slope on your own, resenting how the claim ended.");
          } else if (String(s.bm_mare_how) === "brawled") {
            out.push("When he barred the pound with his ash staff, you knocked him down in a scuffle by the stones and led Magpie away.");
          } else if (String(s.bm_mare_ending) === "lost") {
            out.push("During the confrontation at the pound, Magpie panicked over the crumbling corner wall and bolted hurt into the far valley.");
          }
        }
        return out;
      },
      see: ["broadmead", "mardred_birchstone", "dagny_marren", "myles_buckman"]
    },
    {
      id: "aubrey_fenn", category: "people", title: "Aubrey Fenn",
      sub: "Village head and surveyor of Fallowmere",
      role: "Village Head & Clerk, the Village Head's Hall (Fallowmere)",
      tags: ["Fallowmere", "House Gault"], aliases: ["Aubrey", "Fenn", "village head", "surveyor"],
      link: ["Aubrey Fenn", "Aubrey"],
      unlock: function (s) { return truthy(s.fm_know_head) || truthy(s.fm_hl_opened); },
      body: function (s) {
        var out = [
          "The village head and sole clerk of [[fallowmere|Fallowmere]], a lean, gangly human in his late thirties with a restless, slightly stooped frame. His narrow, earnest face is heavily freckled, framed by unruly curls of sandy-brown hair that spill over his ears. Wide, anxious hazel eyes blink rapidly when startled, accompanied by an apologetic, earnest expression.",
          "He wears a faded russet work coat over a homespun linen shirt, boots, and a knotted surveyor's cord constantly wound around his nervous fingers. Tucking brass measuring ells and parchment boundary rolls beneath his arm, he speaks in rapid, looping sentences that frequently double back on themselves."
        ];
        if (truthy(s.fm_hl_asked_post)) {
          out.push("He studied surveying in Langston with dreams of drawing grand maps of high ridges and rivers. When his booming father died, the elders found every field roll in Aubrey's hand and asked him to see out the autumn rent; he never left.");
        }
        if (truthy(s.fm_hl_asked_duties)) {
          out.push("He keeps the rolls, measures boundary lines with his cord, oversees ditch and road duties, and reports to [[langston|Langston Hall]] under [[house_gault|House Gault]]'s seal.");
        }
        if (truthy(s.fm_hl_asked_village)) {
          out.push("He takes quiet pride in the strips that feed Langston, pointing out that if a strip is out by half an ell, the miller and carter argue and the town goes hungry.");
        }
        if (truthy(s.fm_hl_praised)) {
          out.push("When told the village is lucky to have him, he flushed to his ears in genuine, flustered gratitude.");
        }
        return out;
      },
      see: ["fallowmere", "house_gault", "ione_brackett", "langston"]
    },
    {
      id: "piers_weller", category: "people", title: "Piers Weller",
      sub: "Ploughman of Fallowmere's western strips",
      role: "Ploughman, Fallowmere",
      tags: ["Fallowmere"],
      aliases: ["Piers", "Weller", "ploughman", "bean strip"],
      link: ["Piers Weller", "Piers"],
      unlock: "met_piers_weller",
      body: function (s) {
        var out = [
          "A plainspoken human ploughman in his mid-thirties who works the western bean strips outside [[fallowmere|Fallowmere]]. He has weathered skin, short sandy hair, coarse jaw stubble, and pale, tired eyes under sandy brows, wearing a heavy coarse wool work tunic over an undyed linen shirt.",
          "While turning the far corner by the hawthorn hedge, his ploughshare hooked a rusted Meridian helmet and a cracked bronze grave bell, waking a dead soldier in the ditch after dark."
        ];
        if (s.fm_bell_ending === "relieved" || s.fm_bell_ending === "consecrated") {
          out.push("Once the dead soldier was laid back to rest, Piers went back to sowing the western bean strip, leaving two wide paces untouched beside the hawthorn corner.");
        } else if (s.fm_bell_ending === "slain") {
          out.push("After you put the dead soldier down in the mud, Piers hammered out a new ploughshare and returned to the western strip, steering his ox clear of the hedge stones.");
        } else if (s.fm_bell_ending === "fled_field") {
          out.push("With the western hedge still barred after sundown, he lost time at sowing while the village waited for help from Langston.");
        }
        return out;
      },
      see: ["fallowmere", "aubrey_fenn", "ione_brackett"]
    },
    {
      id: "ione_brackett", category: "people", title: "Ione Brackett",
      sub: "Innkeeper of the Grey Gander",
      role: "Innkeeper, the Grey Gander (Fallowmere)",
      tags: ["Fallowmere", "Lodging"], aliases: ["Ione", "Brackett", "half-elf", "innkeeper", "the Gander"],
      link: ["Ione Brackett", "Ione"],
      unlock: "met_ione",
      body: function (s) {
        var out = [
          "The dry, unflappable half-elf innkeeper of the [[fallowmere|Grey Gander]], in her early fifties though carrying herself with the graceful endurance of someone ten years younger. She has a slender, tall frame, smooth light olive skin with subtle laugh lines at the corners of her mouth, and delicate, slightly pointed ears. Her deep sable hair is streaked with silver and drawn back into an austere, tidy coil at the nape of her neck.",
          "Cool, assessing amber-brown eyes take in everyone who enters, sizing them up with quiet precision. Wearing a dark slate-grey wool gown under a crisp linen apron, her lean forearms bear faint pale scars from decades tending boiling cauldrons and turning spit-roasts. She wipes pewter tankards in rhythmic, deliberate circles and addresses customers levelly by their trade before learning their names. She feeds the harvest crews and keeps a peaceful, orderly house."
        ];
        if (truthy(s.fm_gg_asked_self)) {
          out.push("She grew up at the inn as a potgirl after her father, a local reaper, died of a winter illness. The old landlord raised her, kept the taps for another decade, and left her the inn, the cask, and no debts. When asked about her mother, she brushes the question off simply as 'passing trade.'");
        }
        if (truthy(s.fm_gg_asked_dice) || truthy(s.fm_gg_dice_met)) {
          out.push("After dark, she brings down bone dice and a chalked slate from a high shelf for carters and field hands to play small-stakes games by the hearth.");
        }
        return out;
      },
      see: ["fallowmere", "aubrey_fenn"]
    },
    {
      id: "edric_merrow", category: "people", title: "Edric Merrow",
      sub: "The temple's new caretaker",
      role: "Cleric of the Order of Radiant Light, Langston",
      tags: ["Langston", "Faith"], aliases: ["cleric", "caretaker", "Wynne", "Tamsin", "novices"],
      link: ["Edric Merrow", "Cleric Merrow", "Edric"],
      unlock: "wol_cleric_met",
      body: function (s) {
        var out = [
          "A gentle, spare-framed human cleric in his early sixties who arrived to look after the [[true_sun_temple|True Sun Temple]] for the [[order_radiant_light|Order of Radiant Light]]. Weather-worn, kindly pale skin is etched with fine prayer lines around a straight nose and compassionate mouth, illuminated by calm, luminous pale grey eyes that convey humble devotion. His thin iron-grey hair is cut in a plain, austere tonsure.",
          "He wears a simple, spotless white woollen clerical robe neatly mended with coarse thread at both elbows, bound at the waist with a plain hemp cincture carrying cedarwood prayer beads. Walking in worn leather sandals with a slight, respectful stoop, he carries a wax writing tablet or brass holy water vessel as he tends the altars.",
          "He came with two novices: Wynne, who has taken on the burial register, and Tamsin, who sits with the dead. He gives a healing rite once a day for what a visitor can spare, and the temple's doors are open at any hour."
        ];
        if (truthy(s.wol_cleric_asked_temple)) {
          out.push("He says Veyra's ward was weak but holding when he came, and that fourteen burials had never been written down. The Order could spare him two novices and no more. He covers the temple and the surrounding villages of Barolo, Broadmead, and Fallowmere, and rides out two days in seven.");
        }
        if (truthy(s.wol_cleric_solaine_told)) {
          out.push("He told you the Order's escort had taken Solaine to its closed house, and that he spoke the dawn rite over her leaving himself.");
        }
        return out;
      },
      see: ["true_sun_temple", "order_radiant_light", "solaine"]
    },
    {
      id: "maybelline", category: "people", title: "Maybelline",
      sub: "A young woman of Langston",
      tags: ["Langston"], aliases: ["funeral", "fiancée", "grave"],
      link: ["Maybelline"],
      unlock: function (s) { return truthy(s.wol_met_mayor) || Number(s.wol_funeral_day) > 0; },
      body: function (s) {
        var out = [
          "A gentle young woman of Langston, barely nineteen at the time of her death, whose tragic killing shook the Western Vale. Remembered by her grieving parents and the whole town as 'a ray of sunshine,' she had a fair, rosy complexion, soft rounded features, and a sweet, disarming smile.",
          "Rich honey-amber wavy hair framed warm, gentle hazel eyes. She is remembered in her favorite lavender linen dress trimmed with delicate white lace, carrying freshly picked wild pink daisies or a light silk scarf. Her funeral was held at the Pickled Hen before she was laid to rest in the cemetery behind the True Sun Temple."
        ];
        if (truthy(s.wol_ep_asked_maybelline) || truthy(s.wol_chapter_6_complete)) {
          out.push("She is buried in the cemetery behind the temple, and fresh flowers keep appearing at her grave.");
        }
        return out;
      },
      see: ["tomlin", "anathram", "langston"]
    },

    /* ------------------------------------------------------------------ FACTIONS */

    {
      id: "order_radiant_light", category: "factions", title: "The Order of Radiant Light",
      sub: "The Church's wardens of Langston's temple",
      tags: ["Faith", "Langston"], aliases: ["Order", "Radiant Order", "enclave", "novices", "wards"],
      link: ["Order of Radiant Light", "Radiant Order"],
      unlock: function (s) { return truthy(s.wol_ch5_asked_temple) || truthy(s.wol_ch5_tapestry_lore) || truthy(s.wol_solaine_hymn_wrong) || truthy(s.wol_cleric_met); },
      body: function (s) {
        var out = [
          "The order of clerics in the [[church_true_sun|Church of the True Sun]] that raised the temple at Langston, long ago, in the name of [[veyra_dawn_warden|Veyra the Dawn-Warden]]. Its sworn keepers renew the rites that hold the dead in their graves."
        ];
        if (truthy(s.wol_ch5_asked_alone)) {
          out.push("The Order has an enclave elsewhere, and its members make pilgrimages to it. Once the temple held a whole community of clerics and acolytes, but by Solaine's day she was the only one.");
        }
        if (truthy(s.wol_cleric_asked_temple)) {
          out.push("The Order sent a cleric and two novices to cover the temple and the surrounding villages of Barolo, Broadmead, and Fallowmere, with a letter asking Langston for patience. It can spare no more.");
        }
        if (truthy(s.wol_cleric_solaine_told) || truthy(s.wol_solaine_notice_read)) {
          out.push("It took Solaine into its custody for a lifelong penance in a closed house of its own.");
        }
        return out;
      },
      see: ["church_true_sun", "veyra_dawn_warden", "true_sun_temple", "edric_merrow", "solaine"]
    }

  ]);
})();
