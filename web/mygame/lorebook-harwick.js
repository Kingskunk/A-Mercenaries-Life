/*
 * LOREBOOK: HARWICK & ESTHORPE -- the villages and towns under the Viscounty of Harwick (House Reyner) and the people who run their halls, inns, and lodges.
 *
 * Same entry format as lorebook-data.js. This file appends to window.LOREBOOK, so it loads after lorebook-data.js.
 * Every entry unlocks when the player reaches the place or learns the person's name, and reveals later facts only when their matching scene flags are set.
 *
 * Places: Harwick (incorporating The Grey Ram), Esthorpe (incorporating The Gathering Hall, The Bent Bow, Esthorpe Market, and The Archery Lodge), Addercombe, Dennholt, and Caldby (incorporating The Gathering Hall, The Bellwether, and Caldby Market).
 * People: Hugh Carver, Petra Larkin, Orla Finch, Rafe Sutton, Mabel Pryor, Marion Cole, Otis Harrow, Sergeant Merek Corbett, Colm Wetherby, Dagna Copperpot, Ewan Hurst, Nolan Hurst, Lyle Hurst, and Elspeth Ashby.
 */
(function () {
  "use strict";

  var L = window.LOREBOOK;
  if (!L || !L.entries) return;
  function truthy(v) { return v === true || v === "true"; }

  Array.prototype.push.apply(L.entries, [

    /* ------------------------------------------------------------------ PLACES */

    {
      id: "esthorpe", category: "places", title: "Esthorpe",
      sub: "A farming and archery hamlet on open grassland under Harwick",
      tags: ["Esthorpe", "Harwick", "Western Vale", "Trade", "Lodging"],
      aliases: [
        "Esthorpe", "The Gathering Hall", "Gathering Hall", "Muster Roll",
        "The Bent Bow", "Bent Bow", "Esthorpe Market",
        "The Archery Lodge", "Archery Lodge", "Target Banks", "Champions' Board"
      ],
      link: ["Esthorpe", "Bent Bow", "Esthorpe Market", "Archery Lodge"],
      unlock: function (s) { return truthy(s.eth_seen) || truthy(s.eth_arrival_seen); },
      body: function (s) {
        var out = [
          "A small, unwalled hamlet on open grassland under the Viscounty of Harwick, six miles east of Harwick and six miles west of [[oxworth|Oxworth]], with the grey hills and Dennholt lying seven miles to the south. Plain cottages of fieldstone and dark timber ring a broad grass green and a roofed stone well, backed by fenced hen-runs, wicker poultry coops, and grey geese.",
          "Esthorpe raises laying birds, eggs, and geese for the road and neighboring garrisons, and holds a long tradition of supplying archers and scouts under House Reyner's banner. Halfway along the six-mile road east to [[oxworth|Oxworth]], the three-mile boundary stone beside the Old Shearing Barn bears Reyner's silver hawk facing Esthorpe and Falwick's gold stag facing Oxworth."
        ];
        if (truthy(s.eth_hall_seen)) {
          if (truthy(s.met_es_head)) {
            out.push("The Gathering Hall sits on the west edge of the green behind a wide porch. Inside, village head [[hugh_carver|Hugh Carver]] handles hamlet business beneath a long parchment Muster Roll listing three generations of local bowmen, while Harwick road postings and village errands hang on the back notice rack.");
          } else {
            out.push("The Gathering Hall sits on the west edge of the green behind a wide porch, holding two heavy trestle tables, a weathered parchment Muster Roll of local names, and a slatted wooden notice rack.");
          }
        }
        if (truthy(s.eth_bb_seen)) {
          if (truthy(s.met_petra)) {
            out.push("The Bent Bow is Esthorpe's low stone inn across from the well, run by [[petra_larkin|Petra Larkin]]. Its flagstone common room serves roast chicken and barley broth, downs barley ale, upstairs rooms, evening bone dice, and a cobbled stable yard behind the wall.");
          } else {
            out.push("The Bent Bow is Esthorpe's low stone inn across from the well, serving hot chicken broth, downs barley ale, upstairs rooms, evening bone dice, and a cobbled stable yard behind the wall.");
          }
        }
        if (truthy(s.eth_market_seen)) {
          out.push("Esthorpe Market fills a gravel yard beside the hedged paddocks and road bend under patched canvas awnings, where sellers weigh eggs, wrapped poultry, goose feathers, and passing road goods around an iron beam-scale.");
        }
        if (truthy(s.eth_lodge_seen)) {
          if (truthy(s.met_orla)) {
            out.push("The Archery Lodge sits along the northern edge of the green, opening out onto three grass-mounded straw target banks. Inside, bowyer [[orla_finch|Orla Finch]] works a bench stacked with bows, ash staves, and grey goose feathers, and oversees Esthorpe's seasonal bow matches from spring through autumn.");
          } else {
            out.push("The Archery Lodge sits along the northern edge of the green, opening onto three grass-mounded straw target banks where seasonal bow matches are held from spring through autumn.");
          }
          if (Number(s.eth_tourney_wins) > 0) {
            out.push("Your name stands carved into the Lodge's cedar Champions' Board with " + Number(s.eth_tourney_wins) + (Number(s.eth_tourney_wins) === 1 ? " seasonal tourney win." : " seasonal tourney wins."));
          }
        }
        return out;
      },
      see: ["western_vale", "oxworth", "hugh_carver", "petra_larkin", "orla_finch"]
    },

    /* ------------------------------------------------------------------ PEOPLE */

    {
      id: "owen_yardley", category: "people", title: "Owen Yardley",
      sub: "Dennholt escort", role: "Escort under Sergeant Corbett", tags: ["Esthorpe", "Dennholt"],
      aliases: ["Yardley"], link: ["Owen Yardley", "Owen"], unlock: "met_owen_yardley",
      body: function (s) {
        var out = ["A broad human man in his late thirties, Owen rides escort from Dennholt in House Gault’s blue and gold. He reached [[esthorpe|Esthorpe]] on foot after an ambush killed his fellow rider."];
        if (truthy(s.eth_sme_receipt) || s.eth_sme_ending === "delivered") out.push("The guards from Hartwell signed for his prisoner at the Old Shearing Barn.");
        return out;
      }
    },
    {
      id: "kellan_brook", category: "people", title: "Kellan Brook",
      sub: "Prisoner from Dennholt", role: "Smuggler", tags: ["Esthorpe", "Dennholt"],
      aliases: ["Kellan"], link: ["Kellan Brook", "Kellan"], unlock: "met_kellan_brook",
      body: function (s) {
        var out = ["A wiry human man in his late thirties, Kellan is serving a sentence for smuggling at the Dennholt quarry. He was summoned to give evidence at Hartwell Keep."];
        if (truthy(s.eth_sme_message)) out.push("He sent word of the journey through a limestone driver.");
        if (truthy(s.eth_sme_knows_leak) || truthy(s.eth_sme_bargain)) out.push("Lady Hollis offered to shorten his sentence if he testified against a buyer in Hartwell.");
        return out;
      }
    },
    {
      id: "bryn_caldwell", category: "people", title: "Bryn Caldwell",
      sub: "Kellan’s former lieutenant", role: "Rider", tags: ["Esthorpe"],
      aliases: ["Bryn"], link: ["Bryn Caldwell", "Bryn"], unlock: "met_bryn_caldwell",
      body: function () { return ["A human woman in her early thirties with a pale scar along one cheekbone. She used to ride second to Kellan Brook. At the Old Shearing Barn she offered ten silver marks for his freedom."]; }
    },
    {
      id: "hugh_carver", category: "people", title: "Hugh Carver",
      sub: "Village head of Esthorpe",
      role: "Village Head, The Gathering Hall (Esthorpe)",
      tags: ["Esthorpe", "Harwick"],
      aliases: ["Hugh", "Carver", "village head", "Muster Roll"],
      link: ["Hugh Carver", "Hugh"],
      unlock: "met_es_head",
      body: function (s) {
        var out = [
          "The village head of [[esthorpe|Esthorpe]], a spare, straight-backed human man in his early sixties with a sun-lined face, cropped iron-grey hair, and a pale scar pulling across the joint of his left thumb. Wearing a mended dark-green wool vest with a brass Reyner service clasp shaped like a hawk pinned at his collar, he works from the front trestle table in the Gathering Hall beneath Esthorpe's parchment Muster Roll."
        ];
        if (truthy(s.eth_gh_asked_village)) {
          out.push("He describes Esthorpe as a plain, proud hamlet under Viscount Baldric Reyner of Harwick: raising eggs, poultry, and goose feathers for the road while answering Harwick's summons by name off the family Muster Roll rather than like strangers.");
        }
        if (truthy(s.eth_gh_asked_service)) {
          out.push("He marched twenty-two seasons as a bowman and ridge scout under Harwick's banner until a damp bowstring snapped in frost at full draw and tore his left thumb stiff, ending his years on the line.");
        }
        if (truthy(s.eth_gh_asked_post)) {
          out.push("When his thumb retired him from war bows, Esthorpe's households put him in the village head's chair because he knew every family on the Muster Roll by face and voice and would hold Harwick's muster clerks and passing Dennholt riders to proper form.");
        }
        return out;
      },
      see: ["esthorpe", "petra_larkin", "orla_finch"]
    },

    {
      id: "petra_larkin", category: "people", title: "Petra Larkin",
      sub: "Innkeeper of The Bent Bow",
      role: "Innkeeper, The Bent Bow (Esthorpe)",
      tags: ["Esthorpe", "Harwick", "Lodging"],
      aliases: ["Petra", "Larkin", "innkeeper", "Bent Bow"],
      link: ["Petra Larkin", "Petra"],
      unlock: "met_petra",
      body: function (s) {
        var out = [
          "The sturdy, warm-mannered human innkeeper of The [[esthorpe|Bent Bow]] in her late forties, with ruddy cheeks, keen dark eyes, thick chestnut-and-grey hair braided tight under a clean kerchief, and a worn oak cudgel hooked neatly beneath her plank sideboard."
        ];
        if (truthy(s.eth_bb_asked_village)) {
          out.push("She sees a steady stream of Oxworth cattle drovers, Harwick wool wagons, and Dennholt limestone carters rolling past the green, alongside visiting bowmen during the seasonal shoots and Oxworth's retired former village head who moved down the lane.");
        }
        if (truthy(s.eth_bb_asked_self)) {
          out.push("Raised in Esthorpe tending geese and laying hens, she bought the corner stone house twelve years ago using her own egg savings and her late husband's muster pay after he failed to return from a wet autumn scout watch for House Reyner.");
        }
        if (truthy(s.eth_bb_asked_cudgel)) {
          out.push("She refuses to allow drawn steel over her flagstones, noting that one solid rap of her oak cudgel against the counter ends most quarrels between Harwick levy men and Dennholt escort riders before a stool even tips.");
        }
        return out;
      },
      see: ["esthorpe", "hugh_carver", "orla_finch", "bram_tallow"]
    },

    {
      id: "orla_finch", category: "people", title: "Orla Finch",
      sub: "Bowyer and fletcher of The Archery Lodge",
      role: "Bowyer & Fletcher, The Archery Lodge (Esthorpe)",
      tags: ["Esthorpe", "Harwick", "Trade"],
      aliases: ["Orla", "Finch", "bowyer", "fletcher", "Archery Lodge"],
      link: ["Orla Finch", "Orla"],
      unlock: "met_orla",
      body: function (s) {
        var out = [
          "The wiry, blunt-spoken halfling bowyer and fletcher running The [[esthorpe|Archery Lodge]] in her late thirties, with wind-tanned skin, sharp grey-green eyes, short-cropped dark hair clear of a bowstring, and a stiff leather shooting tab looped at her belt. She trades hunting bows, shortbows, and longbows from her bench and presides over Esthorpe's seasonal bow matches."
        ];
        if (truthy(s.eth_lg_asked_lodge)) {
          out.push("She credits Esthorpe's lodge to goose wings and local pride: stiff grey pinion feathers from the village coops, straight ash staves from Harwick and Caldby's wood-edge, and three generations of Reyner bowmen who built a dry bench beside the target banks.");
        }
        if (truthy(s.eth_lg_asked_self)) {
          out.push("Trained under a bowyer in Harwick, she spent eight seasons riding scout and repairing bows for Viscount Reyner's companies before taking over Esthorpe's bench from its aging fletcher ten years ago.");
        }
        if (truthy(s.eth_lg_asked_craft)) {
          out.push("She judges bowmen by whether they read the grass for downs wind instead of fighting the gust, and bars parlor magic from her chalk shooting line.");
        }
        if (Number(s.eth_tourney_wins) > 0) {
          out.push("She has carved your name onto the top column of the Lodge's cedar Champions' Board after your seasonal match victory.");
        }
        return out;
      },
      see: ["esthorpe", "hugh_carver", "petra_larkin"]
    },

    {
      id: "addercombe", category: "places", title: "Addercombe",
      sub: "A manor village at the foot of the southern mountain ridge under Harwick",
      tags: ["Addercombe", "Harwick", "Western Vale", "Trade"],
      aliases: [
        "Addercombe", "Addercombe Market", "The Old Levy Store", "Old Levy Store",
        "The Old Stirrup", "Old Stirrup", "The Reeve's Hall", "Reeve's Hall",
        "muster yard", "Thorne Hall"
      ],
      link: ["Addercombe", "Addercombe Market", "Old Levy Store", "Old Stirrup", "Reeve's Hall"],
      unlock: function (s) { return truthy(s.adc_seen) || truthy(s.adc_arrival_seen); },
      body: function (s) {
        var out = [
          "A small manor village tucked into a sheltered fold at the foot of the southern mountain ridge, six miles south of Harwick and seven miles northwest of Dennholt. Plain fieldstone cottages crowd the lower lane beside a stone-walled muster yard lined with iron cart rings, backed by terraced apple trees and straw beehives rising toward a weathered stone manor house on the rocky shoulder above.",
          "House Thorne holds Addercombe from House Reyner by knight-service, sending household men-at-arms rather than coin. Unlike other Vale villages, Addercombe is a manor governed through Thorne Hall's manor court, where Sir Gervase Thorne's old armour and a torn imperial cohort banner from the [[grey_rising|Grey Rising]] hang on the wall. Once a year at the autumn court, the village householders choose their reeve by show of hands for the knight to confirm."
        ];
        if (truthy(s.adc_th_been_up)) {
          out.push("You have a room of your own at Thorne Hall, up the hill from the village, with a bed, a washbasin and an oak chest that nobody else will open. In the yard you can train with the men-at-arms, and there's a slate by the door with the day's paid work on it.");
        }
        if (truthy(s.adc_market_seen)) {
          out.push("Addercombe Market fills the cobbled muster yard behind the stone wall and roofed well, where canvas-awning trestles trade orchard apples, clay jars of honey, grain, and passing road provisions in front of the wide stone storehouse.");
        }
        if (truthy(s.adc_levy_seen)) {
          if (truthy(s.met_rafe)) {
            out.push("The Old Levy Store opens straight onto the muster yard cobbles. Inside, retired quartermaster [[rafe_sutton|Rafe Sutton]] buys back surplus kit from discharged levies, patches worn leather and mail, and sells plain arms and armor from the timber racks.");
          } else {
            out.push("The Old Levy Store opens straight onto the muster yard cobbles, its timber racks lined with mended gambesons, iron skullcaps, and plain levy arms.");
          }
        }
        if (truthy(s.adc_os_seen)) {
          if (truthy(s.met_mabel)) {
            out.push("The Old Stirrup is Addercombe's low stone inn across from the muster yard wall, run by [[mabel_pryor|Mabel Pryor]]. Its flagstone common room serves pork, barley, and apple stew, hard orchard cider, upstairs rooms, evening bone dice, and a cobbled stable yard out back.");
          } else {
            out.push("The Old Stirrup is Addercombe's low stone inn across from the muster yard wall, serving pork and apple stew, hard orchard cider, upstairs rooms, evening bone dice, and a cobbled stable yard out back.");
          }
        }
        if (truthy(s.adc_hall_seen)) {
          if (truthy(s.met_marion)) {
            out.push("The Reeve's Hall sits uphill from the bend below Thorne Hall's drive. Inside, reeve [[marion_cole|Marion Cole]] handles village business, harvest records, and muster-cost accounts beside a locked oak chest, while Harwick road postings hang on the slatted notice rack.");
          } else {
            out.push("The Reeve's Hall sits uphill from the bend below Thorne Hall's drive, holding two heavy trestle tables, a locked oak chest, and a slatted wooden notice rack on the back wall.");
          }
        }
        return out;
      },
      see: ["western_vale", "esthorpe", "marion_cole", "rafe_sutton", "mabel_pryor"]
    },

    {
      id: "rafe_sutton", category: "people", title: "Rafe Sutton",
      sub: "Retired quartermaster of The Old Levy Store",
      role: "Quartermaster, The Old Levy Store (Addercombe)",
      tags: ["Addercombe", "Harwick", "Trade"],
      aliases: ["Rafe", "Sutton", "quartermaster", "Old Levy Store"],
      link: ["Rafe Sutton", "Rafe"],
      unlock: "met_rafe",
      body: function (s) {
        var out = [
          "The thick-shouldered human quartermaster running The [[addercombe|Old Levy Store]] in his late fifties, with cropped grey hair, a stubbled jaw, hands scarred from iron rings and stitching awls, a heavy waxed leather apron over a faded wool coat, and a stiff left knee propped on a low wooden stool."
        ];
        if (truthy(s.adc_lv_asked_yard)) {
          out.push("When Viscount Baldric Reyner calls the muster out of Harwick, recruits come through Addercombe's walled yard to be counted and fitted out. Between musters, Rafe buys back worn kit from discharged men, mends what holds, and sells it from his racks.");
        }
        if (truthy(s.adc_lv_asked_service)) {
          out.push("He served thirty years ago as baggage and kit master under Sir Roland Thorne, Sir Gervase's father, in the Grey Rising, taking an imperial wagon wheel across his left knee in the battle that broke Emperor Cassivar's army. He remembers that Sir Gervase was twenty-four when he took the torn imperial banner hanging in Thorne Hall. Six of his father's men-at-arms, all from Addercombe, charged with him, and three of them died getting him to it.");
        }
        if (truthy(s.adc_lv_asked_books)) {
          out.push("Because Sir Gervase Thorne refuses merchant money and counting-house credit, he lets Rafe handle Thorne Hall's accounts: selling surplus apples, honey, and old kit, and quietly squaring what the Hall owes the village against tenant dues with the reeve before open court.");
        }
        if (s.adc_uc_ending === "quiet_roster") {
          out.push("He found his own stitching in a studded gambeson bought back off the road: Toby Barker's coat. Once he knew Toby had been hanged at Carrowmark, he burned it in his stove, passed [[halden_pryce|Sergeant Halden Pryce]]'s watch counts to [[marion_cole|Marion Cole]], and kept the rope from Toby's mother.");
        } else if (s.adc_uc_ending === "exposed_all") {
          out.push("He found his own stitching in a studded gambeson bought back off the road: Toby Barker's coat. When the truth came back from the Dennholt road, he carried the coat, the hanging and [[halden_pryce|Sergeant Halden Pryce]]'s watch counts to the Reeve's Hall himself, so Toby's mother heard it from him first.");
        } else if (s.adc_uc_ending === "hush_silver") {
          out.push("He found his own stitching in a studded gambeson bought back off the road and asked for help tracing it. He was told it was a mix-up out of Harwick, and he has been cool ever since.");
        } else if (s.adc_uc_ending === "lost" || s.adc_uc_ending === "missed") {
          out.push("He found his own stitching in a studded gambeson bought back off the road, Toby Barker's coat, but the trail went cold on the Dennholt road, and he let the matter drop.");
        }
        return out;
      },
      see: ["addercombe", "grey_rising"]
    },

    {
      id: "mabel_pryor", category: "people", title: "Mabel Pryor",
      sub: "Innkeeper of The Old Stirrup",
      role: "Innkeeper, The Old Stirrup (Addercombe)",
      tags: ["Addercombe", "Harwick", "Lodging"],
      aliases: ["Mabel", "Pryor", "innkeeper", "Old Stirrup"],
      link: ["Mabel Pryor", "Mabel"],
      unlock: "met_mabel",
      body: function (s) {
        var out = [
          "The wiry, dry-humored human innkeeper of The [[addercombe|Old Stirrup]] in her early fifties, with sun-freckled cheeks, silver-streaked brown hair pinned under a plain linen cap, and a heavy wool apron."
        ];
        if (truthy(s.adc_os_asked_village)) {
          if (s.adc_uc_ending === "exposed_all") {
            out.push("She sees Addercombe swing between quiet orchard months and muster season, when Harwick recruits fill her benches and hayloft while the cottages feed the road. She remembers Toby Barker, and like the rest of the street she now knows he was hanged at Carrowmark, not lost on watch.");
          } else {
            out.push("She sees Addercombe swing between quiet orchard months and muster season, when Harwick recruits fill her benches and hayloft while the cottages feed the road. She still remembers Toby Barker, whose widowed mother down the street received only his belt-knife and a three-line note from Carrowmark.");
          }
        }
        if (truthy(s.adc_os_asked_self)) {
          out.push("Her late husband Tom was a wheelwright who spent thirty years mending levy carts and orchard wagons across the street. When he died six winters ago, she nailed his iron wagon-hub bracket over the hearth and ran the taproom on her own.");
        }
        if (truthy(s.adc_os_asked_cider)) {
          out.push("She presses hard cider from lower-slope windfalls, settles Thorne Hall's muster tabs with the old levy store in apples, firewood, and patched silver, and notes that Elinor Thorne always pays for her own mug in coin after sparring up in the yard.");
        }
        return out;
      },
      see: ["addercombe", "rafe_sutton"]
    },

    {
      id: "marion_cole", category: "people", title: "Marion Cole",
      sub: "Reeve of Addercombe",
      role: "Reeve, The Reeve's Hall (Addercombe)",
      tags: ["Addercombe", "Harwick"],
      aliases: ["Marion", "Cole", "reeve", "Reeve's Hall"],
      link: ["Marion Cole", "Marion"],
      unlock: "met_marion",
      body: function (s) {
        var out = [
          "The reeve of [[addercombe|Addercombe]], a composed human woman in her late forties with dark hair threaded with silver tied back in a knot, steady grey eyes, weathered hands, and a plain wool shawl over dark linen. She works from the nearer trestle table in The Reeve's Hall beside a locked oak chest."
        ];
        if (truthy(s.adc_rh_asked_manor)) {
          out.push("She explains that Addercombe is a true manor held from Viscount Baldric Reyner by knight-service under Sir Gervase Thorne, whose court sits at Thorne Hall for rents and field disputes. The white thorn branch on black at the manor drive is the mark of House Thorne. Each autumn after the apple harvest, the cottage householders name a reeve by show of hands and Sir Gervase confirms the choice.");
        }
        if (truthy(s.adc_rh_asked_post)) {
          if (s.adc_uc_ending === "exposed_all") {
            out.push("In her sixth year as reeve, she records every bushel and every man muster season takes from the cottages and raises those costs at Thorne Hall's court rather than going over Sir Gervase's head to Harwick. Toby Barker's name sat at the top of her sheet until his mother asked her to strike it.");
          } else {
            out.push("In her sixth year as reeve, she records every bushel and every man muster season takes from the cottages and raises those costs at Thorne Hall's court rather than going over Sir Gervase's head to Harwick. Toby Barker, pulled into Carrowmark's garrison and never returned, sits at the top of her sheet.");
          }
        }
        if (s.adc_uc_ending === "quiet_roster" || s.adc_uc_ending === "exposed_all") {
          out.push("She keeps [[halden_pryce|Sergeant Halden Pryce]]'s watch counts from Iron Gap in her oak chest, proof that Harwick's levy stood three night watches for every one Carrowmark's garrison stood, and " + (Number(s.adc_dw_stage) >= 4 ? (s.adc_dw_ending === "fair_watch" || s.adc_dw_ending === "sent_back" ? "you swore to them in front of the Viscount." : "Harwick has never acted on them.") : "means to put them before Harwick at the next muster."));
        }
        if (truthy(s.adc_dw_bennet_dead)) {
          out.push("Her son [[bennet_cole|Bennet]] was killed on the low post at Iron Gap. She went up the hill to tell Sir Gervase herself.");
        } else if (truthy(s.adc_rh_asked_son)) {
          out.push("Her son Bennet Cole serves as one of Sir Gervase's six household men-at-arms and grew up sparring with Elinor Thorne in the manor yard, making every muster argument personal for her.");
        }
        return out;
      },
      see: ["addercombe", "rafe_sutton", "mabel_pryor"]
    },

    {
      id: "elinor_thorne", category: "people", title: "Elinor Thorne",
      sub: "Heir to Thorne Hall",
      role: "Sir Gervase Thorne's daughter (Addercombe)",
      tags: ["Addercombe", "Harwick"],
      aliases: ["Elinor"],
      link: ["Elinor Thorne", "Elinor"],
      unlock: "met_elinor_thorne",
      body: function (s) {
        var out = [
          "A tall, wiry human woman of about twenty with fair skin, short copper hair and pale blue eyes, usually with a wooden practice blade under her arm. She's Sir Gervase Thorne's only child, and she'll have [[addercombe|Addercombe]] after him.",
          "She brought Lord Ashdown's letter down the hill to [[marion_cole|Marion Cole]] when her father wouldn't answer it. She offered to go up to [[carrowmark|Carrowmark]] and count the watches herself, and he refused."
        ];
        if (truthy(s.adc_th_asked_hall)) {
          out.push("When Thorne Hall is hers, she wants to fill it with anybody who'd like to learn how to fight, wherever they were born.");
        }
        if (truthy(s.adc_th_asked_magic)) {
          out.push("The sword came easily to her, and the magic didn't. She was seven when she started trying to light a candle, and fourteen when it worked.");
        }
        if (truthy(s.adc_th_asked_sea)) {
          out.push("She has been to every hall in the Vale, always standing behind her father. She'd like to see the sea.");
        }
        return out;
      },
      see: ["addercombe", "marion_cole"]
    },

    {
      id: "gervase_thorne", category: "people", title: "Sir Gervase Thorne",
      sub: "Knight of Addercombe",
      role: "Head of House Thorne, Thorne Hall (Addercombe)",
      tags: ["Addercombe", "Harwick"],
      aliases: ["Gervase", "Sir Gervase", "House Thorne"],
      link: ["Sir Gervase Thorne", "Gervase Thorne", "Gervase"],
      unlock: "met_gervase_thorne",
      body: function (s) {
        var out = [
          "A tall, very straight human man in his fifties with cropped grey hair, a fair face gone red from the weather, and his daughter [[elinor_thorne|Elinor]]'s pale blue eyes. He can wake a dying fire with a wave of his hand. He holds [[addercombe|Addercombe]] from Viscount Reyner, and he pays for it with men of his own house instead of coin."
        ];
        if (truthy(s.adc_dw_names_said)) {
          out.push(truthy(s.adc_th_names_seen) ? "Six men-at-arms charged with him when he took the imperial banner that hangs in Thorne Hall, and three of them died: Dan Cutler, Peter Lowe and Amis Dunn. He put off cutting their names into the stone over the door for thirty years. They're up there now." : "Six men-at-arms charged with him when he took the imperial banner that hangs in Thorne Hall, and three of them died: Dan Cutler, Peter Lowe and Amis Dunn. He meant to have their names cut into the stone over the door, and there has been something else to pay for every year since.");
        }
        if (truthy(s.adc_dw_letter)) {
          out.push("He gave you Toby Barker's place, a white thorn badge, and a letter that says you answer to his court.");
        }
        if (truthy(s.hall_gault_vouched_thorne)) {
          out.push("He stood up for you in front of the Viscount, and he has spoken for you on your Contractor's Insignia.");
        }
        if (truthy(s.adc_th_asked_roof)) {
          out.push("The roof of his hall would cost eleven crowns, four silver and six coppers to mend. He has four crowns put by.");
        }
        if (truthy(s.adc_th_asked_boy)) {
          out.push("As a boy he wanted to study magic in a city with a library. He never told his family.");
        }
        if (truthy(s.adc_th_asked_stand)) {
          out.push("He had a bad stammer when he was a boy, and he still chooses his words before he says them. People take it for pride.");
        }
        if (s.adc_dw_ending === "silence") {
          out.push("He put his name behind Marion's count, and you swore in front of the Viscount that it was wrong.");
        }
        return out;
      },
      see: ["addercombe", "elinor_thorne", "cecily_thorne", "grey_rising"]
    },

    {
      id: "cecily_thorne", category: "people", title: "Lady Cecily Thorne",
      sub: "Lady of Thorne Hall",
      role: "Sir Gervase Thorne's wife (Addercombe)",
      tags: ["Addercombe", "Harwick"],
      aliases: ["Cecily", "Lady Cecily", "Lady Thorne"],
      link: ["Lady Cecily Thorne", "Lady Cecily", "Cecily Thorne", "Cecily"],
      unlock: "met_cecily_thorne",
      body: function (s) {
        var out = [
          "A small, freckled human woman of about fifty with brown eyes and copper hair going white, usually with her sleeves rolled up. She's married to [[gervase_thorne|Sir Gervase Thorne]], and [[elinor_thorne|Elinor]] is their daughter. She runs the house at Thorne Hall, and she'll feel your forehead before she asks you how you are."
        ];
        if (truthy(s.adc_th_asked_from)) {
          out.push("She grew up in Dunmow, over a street where the carts came in before dawn. The quiet of the hill kept her awake her whole first winter, so she unhooked a shutter on the stairs to have something to listen to.");
        }
        if (truthy(s.adc_th_asked_nurse)) {
          out.push("She spent three years looking after the sick in a house in Dunmow, and they asked her to stay and run it one day. Sir Gervase asked her to marry him the same week.");
        }
        return out;
      },
      see: ["addercombe", "gervase_thorne", "elinor_thorne"]
    },

    {
      id: "bennet_cole", category: "people", title: "Bennet Cole",
      sub: "Man-at-arms of Thorne Hall",
      role: "Man-at-arms, Thorne Hall (Addercombe)",
      tags: ["Addercombe", "Harwick"],
      aliases: ["Bennet"],
      link: ["Bennet Cole", "Bennet"],
      unlock: "met_bennet_cole",
      body: function (s) {
        var out = [
          "A broad-shouldered human in his early twenties with light brown skin, curly dark brown hair and the steady grey eyes of his mother, [[marion_cole|Marion Cole]]. He serves [[gervase_thorne|Sir Gervase Thorne]], and he asked to go up to [[carrowmark|Carrowmark]] before his turn came."
        ];
        if (truthy(s.adc_dw_sparred)) {
          out.push("He's fast, strong and honest with a practice blade. You fought him three rounds in the yard at Thorne Hall while Sir Gervase watched.");
        }
        if (truthy(s.adc_dw_bennet_dead)) {
          out.push(truthy(s.adc_dw_ran) ? "He was killed on the low post at Iron Gap, on the third night. There was one place inside the gate, and you took it." : "He was killed on the low post at Iron Gap, on the third night, standing in front of a little girl.");
        } else if (truthy(s.adc_dw_finished)) {
          out.push(s.adc_dw_ending === "lost" ? "He stood all three nights at Iron Gap. You left before he did." : "He stood three nights with you on the low post at Iron Gap, and he came home.");
        }
        if (truthy(s.adc_th_asked_why)) {
          out.push("He reads slowly, because the letters won't stay where he left them, and the other children used to laugh. The first time somebody showed him a move with a blade, he had it at once.");
        }
        if (truthy(s.adc_th_asked_wood)) {
          out.push("If he weren't a man-at-arms, he'd make chairs.");
        }
        return out;
      },
      see: ["marion_cole", "elinor_thorne", "addercombe"]
    },

    {
      id: "corbin_moss", category: "people", title: "Corbin Moss",
      sub: "Discharged Harwick levy soldier",
      role: "Discharged levy, on the road to Dennholt",
      tags: ["Addercombe", "Harwick", "Carrowmark"],
      aliases: ["Corbin", "Moss"],
      link: ["Corbin Moss", "Corbin"],
      unlock: "met_corbin_moss",
      body: function (s) {
        var out = [
          "A lean, tired human in his late twenties with cropped brown hair, a pale scar along his right jaw, and heavy marching boots. Discharged from Harwick's levy after a turn at [[carrowmark|Carrowmark]], he sold a studded gambeson at The [[addercombe|Old Levy Store]] in Addercombe on his way south to look for guard work at Dennholt."
        ];
        if (truthy(s.adc_uc_knows_hanging)) {
          out.push("He served under [[halden_pryce|Sergeant Halden Pryce]] at Iron Gap, where Harwick's levy stood double night watches while Carrowmark's own garrison kept behind the gate. He saw Toby Barker break, run, and hang in the castle yard, and drew Toby's coat from the garrison store without knowing whose it had been.");
        }
        return out;
      },
      see: ["halden_pryce", "rafe_sutton", "carrowmark"]
    },

    {
      id: "halden_pryce", category: "people", title: "Halden Pryce",
      sub: "Sergeant of the Carrowmark garrison",
      role: "Sergeant, Carrowmark garrison",
      tags: ["Carrowmark", "House Gault", "Harwick"],
      aliases: ["Pryce", "Sergeant Pryce", "Halden", "Sgt. H. Pryce"],
      link: ["Halden Pryce", "Sergeant Halden Pryce", "Sergeant Pryce", "Halden", "Pryce"],
      unlock: "adc_uc_knows_pryce_name",
      body: function (s) {
        var out = [
          "A sergeant of the [[carrowmark|Carrowmark]] garrison who ran the watch rotations at Iron Gap and signed the three-line note that told Addercombe Toby Barker was lost on border watch."
        ];
        if (truthy(s.adc_uc_met_pryce)) {
          out.push("A thick-shouldered human man in his early forties with a square jaw stubbled grey, wearing a weathered blue and gold surcoat over mail. He says he hid Toby's hanging to spare the boy's mother and Sir Gervase's pride, and his own name with it.");
        }
        if (truthy(s.adc_uc_knows_hanging)) {
          out.push("His watch book shows Harwick's levy standing three night watches for every one stood by Carrowmark's garrison, and a line scored through twice: Toby Barker, deserted his post, hanged in the yard, his pay forfeit.");
        }
        if (truthy(s.adc_dw_knows_toby)) {
          out.push("He was the sergeant on the gate the night Toby Barker begged to be let in, and Lord Ashdown ordered it left shut.");
        }
        if ((s.adc_dw_ending === "fair_watch" || s.adc_dw_ending === "sent_back") && truthy(s.adc_dw_pryce_help) && truthy(s.adc_dw_finished)) {
          out.push("He swore to the real watch book in front of [[baldric_reyner|Viscount Reyner]]. He's Harwick's sergeant at Carrowmark now.");
        }
        if (s.adc_uc_ending === "hush_silver") {
          out.push("He paid six silver marks out of his own purse to see Toby's coat burn on his campfire, and rode on to Dennholt.");
        }
        return out;
      },
      see: ["corbin_moss", "carrowmark", "marion_cole"]
    },

    {
      id: "hew_sayer", category: "people", title: "Hew Sayer",
      sub: "Shepherd of Caldby",
      role: "Shepherd, on Harwick's levy at Carrowmark",
      tags: ["Caldby", "Harwick", "Carrowmark"],
      aliases: ["Hew"],
      link: ["Hew Sayer", "Hew"],
      unlock: "met_hew_sayer",
      body: function (s) {
        var out = [
          "A stocky, red-cheeked dwarf of about sixty, with a brown beard in one thick braid. He keeps sheep at [[caldby|Caldby]], and he went up to [[carrowmark|Carrowmark]] in place of a younger man who had been hurt there, and who has children. He's a man of few words, and he wears a lump of his own wool in each ear when it gets dark."
        ];
        if (truthy(s.adc_dw_bennet_hurt) && !truthy(s.adc_dw_ran)) {
          out.push("He threw burning sticks at the thing in the fog until it let go of Bennet Cole.");
        }
        return out;
      },
      see: ["caldby", "carrowmark", "bennet_cole"]
    },

    {
      id: "corin_ashdown", category: "people", title: "Lord Corin Ashdown",
      sub: "Castellan of Carrowmark",
      role: "Marcher castellan of Carrowmark, sworn to Countess Gault",
      tags: ["Carrowmark", "House Gault"],
      aliases: ["Lord Ashdown", "Corin Ashdown"],
      link: ["Lord Corin Ashdown", "Lord Ashdown", "Corin"],
      unlock: "met_ashdown",
      body: function (s) {
        var out = [
          "A lean human man close to sixty, with dark brown skin, short white hair and beard, and dark eyes that hardly move. He has held [[carrowmark|Carrowmark]] for eighteen years. He is always polite, and he can make himself heard across a castle yard without raising his voice."
        ];
        if (truthy(s.adc_dw_knows_toby)) {
          out.push("He ordered the gate left shut while Toby Barker begged outside it, and then he had Toby hanged for running.");
        }
        if (truthy(s.adc_dw_finished) && s.adc_dw_ending !== "lost") {
          out.push("He knew for months that a leucrotta was hunting in the pass. He put Harwick's men out on the low post so that it would go there and not to his gate, and he told nobody why.");
        }
        return out;
      },
      see: ["carrowmark", "halden_pryce", "house_gault"]
    },

    {
      id: "tove_moberg", category: "people", title: "Tove Moberg",
      sub: "Farm worker from Stenmark",
      role: "Ran from Baron Karr's land with her family",
      tags: ["Stenmark", "Carrowmark"],
      aliases: ["Tove", "Liv", "Arne", "Moberg"],
      link: ["Tove Moberg", "Tove"],
      unlock: "met_tove_moberg",
      body: function (s) {
        var out = [
          "A thin human woman in her thirties with a pale, chapped face, wary and practical. She came over the pass from [[stenmark|Stenmark]] at night with her daughter Liv, who is eight and missing two front teeth, and her old father Arne. Baron Karr's men had taken their seed grain for the tax."
        ];
        if (truthy(s.adc_dw_arne_dead)) out.push("Arne was killed at the low post, holding his blanket out wide in front of Liv.");
        if (s.adc_dw_ending === "fair_watch") out.push("They live in the cottage behind the well at [[dennholt|Dennholt]]. Lady Hollis would rather nobody mentioned it.");
        else if (s.adc_dw_ending === "sent_back") out.push("Lord Ashdown sent them back over the pass on a grain wagon.");
        else if (s.adc_dw_ending === "silence") out.push("They work in the kitchen at [[carrowmark|Carrowmark]]. Nobody came over the pass that night, if anybody asks.");
        return out;
      },
      see: ["stenmark", "carrowmark"]
    },

    {
      id: "baldric_reyner", category: "people", title: "Viscount Baldric Reyner",
      sub: "Viscount of Harwick",
      role: "Head of House Reyner, Harwick Castle",
      tags: ["Harwick", "House Reyner"],
      aliases: ["Viscount Reyner", "Baldric", "Reyner"],
      link: ["Viscount Baldric Reyner", "Viscount Reyner", "Baldric"],
      unlock: "met_reyner",
      body: function (s) {
        var out = [
          "A wide human man with a thick neck and a heavy grey mustache, who shouts when he's in a good mood and goes quiet when he isn't. He rules [[harwick|Harwick]] and the villages around it, and he listens better standing up."
        ];
        if (s.adc_dw_ending === "fair_watch" || s.adc_dw_ending === "sent_back") {
          out.push("After you swore to what you saw at Iron Gap, he made Lord Ashdown agree that Harwick's men stand one night in two, under a sergeant of their own. He can't get Ashdown thrown out, because nobody else could hold the castle.");
        } else if (s.adc_dw_ending === "silence") {
          out.push("He has believed for ten years that Harwick's men were being worked to death at Carrowmark. You swore to him that the watches were even.");
        }
        return out;
      },
      see: ["harwick", "carrowmark"]
    },

    {
      id: "perrin_hollis", category: "people", title: "Lady Perrin Hollis",
      sub: "Castellan of Dennholt",
      role: "Marcher castellan of Dennholt, sworn to Countess Gault",
      tags: ["Dennholt", "House Gault"],
      aliases: ["Lady Hollis", "Perrin"],
      link: ["Lady Perrin Hollis", "Lady Hollis", "Lady Perrin", "Perrin"],
      unlock: "met_perrin_hollis",
      body: [
        "A small, olive-skinned human woman in her forties, with black hair in a plain knot, tired dark eyes and usually a pen in her hand. She holds [[dennholt|Dennholt]] for the Countess, and nobody but the Countess can tell her what to do there.",
        "She gave Tove Moberg's family an empty cottage, and she left a blank on the page where she should have written down where they came from."
      ],
      see: ["dennholt", "tove_moberg"]
    },

    {
      id: "carrowmark", category: "places", title: "Carrowmark",
      sub: "Crown marcher fortress at the mouth of Iron Gap",
      role: "Border fortress on the Stenmark pass",
      tags: ["Carrowmark", "Western Vale", "House Gault", "Fort"],
      aliases: ["Carrowmark", "Carrowmark Castle", "Iron Gap", "Ashdown", "Lord Corin Ashdown"],
      link: ["Carrowmark"],
      unlock: "cm_seen",
      body: [
        "A heavy stone marcher fortress at the mouth of Iron Gap, where the open downs of the [[western_vale|Western Vale]] give way to the bare slopes of the Ironcrags. Built behind a rock-cut ditch, a walled barbican, and a deep gate passage with two portcullises and murder holes overhead, it opens into a wide outer bailey ringed by a thick, towered curtain with hooded throwing engines facing the valley. Barracks, an armoury, stables, and a smithy line the yard, while the keep rises inside an inner ward and the far gate, behind its own ditch and drawbridge, bars the road up into Iron Gap.",
        "Held directly for Countess Avelina Gault by marcher castellan Lord Corin Ashdown, whose pennant of a white tower on rust red flies above the gate beside [[house_gault|House Gault]]'s golden horse on deep blue. Standing Gault household men hold the barbican and gates alongside seasonal levies rotated in from the Vale's vassal houses. The far gate is barred to all traffic except [[gilded_scales|Gilded Scales]] convoys moving bar iron down from [[stenmark|Stenmark]] and sealed grain sacks back up the pass under Crown and Scales inspection. Inside the gate passage hangs a Vale bounty board behind a wire grille, paid out by the gate tower's paymaster.",
        "The Iron Gap constabulary works out of the castle too. Its constables are House Gault's. They police the road through the Vale end of the pass and put out warrants for crimes committed there."
      ],
      see: ["western_vale", "house_gault", "stenmark", "gilded_scales", "dennholt"]
    },

    {
      id: "dennholt", category: "places", title: "Dennholt",
      sub: "Crown marcher castle village & penal limestone quarry",
      role: "Castle village on the highland edge",
      tags: ["Dennholt", "Western Vale", "House Gault", "Fort"],
      aliases: ["Dennholt", "Dennholt Castle", "Dennholt Castle Gate", "The Pick and Bridle", "Dennholt Market"],
      link: ["Dennholt"],
      unlock: "dnh_seen",
      body: function (s) {
        var out = [
          "A small grey stone fortress and castle village perched where the open downs give way to bare highland rock, seven miles south of [[esthorpe|Esthorpe]] and seven miles southeast of [[addercombe|Addercombe]]. Low slate-roofed cottages for carters, quarry hands, and off-duty guards huddle below the ramparts beside a white-dusted wagon stand and a thick-walled stone inn, while a wide pale limestone quarry cuts into the stepped ridge above."
        ];
        out.push("Unlike the villages of Harwick and Hartwell, Dennholt is a Crown marcher castle held directly for Countess Avelina Gault by castellan Lady Perrin Hollis. Prisoners sent from across the realm work its limestone benches under armed warders, supplying cut building stone to the downs while garrison escort riders patrol the rough highland border beyond.");
        if (truthy(s.dnh_market_seen)) {
          out.push("Dennholt Market gathers on the white-dusted cobbled bend below the castle ramp, where stone carters load dressed limestone pallets for Esthorpe and Addercombe while supply wagons unload coarse grain, barley loaves, roots, and salt for the garrison and penal quarry.");
        }
        if (truthy(s.dnh_pb_seen)) {
          out.push("Opposite the wagon stand sits The Pick and Bridle, a squat stone taproom run by retired dwarven stone-dresser [[otis_harrow|Otis Harrow]], serving mutton potage, dark upland ale, and dry upstairs rooms to limestone carters, off-duty escort riders, and visiting bounty hunters.");
        }
        if (truthy(s.dnh_gate_seen)) {
          out.push("At the top of the cobbled ramp, Dennholt Castle Gate mounts House Gault's golden horse on deep blue beside Lady Perrin Hollis's black heron on ash-grey. The gate garrison wears the Countess's blue and gold. A shingle-hooded bounty board bolted beside the guardroom window posts Western Vale warrants for contractors registered in the Vale, overseen by gatehouse watch officer [[merek_corbett|Sergeant Merek Corbett]].");
        }
        return out;
      },
      see: ["esthorpe", "addercombe", "house_gault", "carrowmark", "otis_harrow", "merek_corbett"]
    },

    {
      id: "otis_harrow", category: "people", title: "Otis Harrow",
      sub: "Innkeeper of The Pick and Bridle",
      role: "Innkeeper, The Pick and Bridle (Dennholt)",
      tags: ["Dennholt", "Western Vale", "Lodging"],
      aliases: ["Otis", "Harrow", "innkeeper", "Pick and Bridle"],
      link: ["Otis Harrow", "Otis"],
      unlock: "met_otis",
      body: function (s) {
        var out = [
          "The broad-shouldered dwarven innkeeper of The [[dennholt|Pick and Bridle]], with a neatly cropped grey beard, a chalk-pale scar across his left forearm, rolled wool sleeves, and a stiff right knee. Two worn iron stone-wedges and a coiled leather halter hang on a peg behind his sideboard."
        ];
        if (truthy(s.dnh_pb_asked_village)) {
          out.push("He describes Dennholt as a plain working hamlet under Lady Perrin Hollis's banner, too small for a village head, living on cut limestone rolling out and staple rations rolling in. He respects Lady Hollis for running a disciplined castle with honest rations and no appetite for border skirmishes.");
        }
        if (truthy(s.dnh_pb_asked_wedges)) {
          out.push("He worked twenty years as a free master stone-dresser on Dennholt's limestone benches until a wet-winter block slip shattered his right knee. Lady Hollis paid his hurt-silver and let him take over the taproom below the ramp; he still knows the free quarry hands by their hammer ring and has no love for watching men work rock in chains.");
        }
        if (truthy(s.dnh_pb_asked_crowd)) {
          out.push("His benches split between limestone teamsters, supply drivers, off-duty garrison escort riders, and the occasional bounty hunter bound for Dennholt Castle Gate. He enforces one simple rule indoors: leave the chains, the politics, and the steel out on the cobbles.");
        }
        return out;
      },
      see: ["dennholt"]
    },

    {
      id: "merek_corbett", category: "people", title: "Sergeant Merek Corbett",
      sub: "Gatehouse Sergeant of Dennholt Castle Gate",
      role: "Gatehouse Sergeant, Dennholt Castle Gate",
      tags: ["Dennholt", "Western Vale", "House Gault", "Fort"],
      aliases: ["Merek", "Corbett", "Sergeant Corbett", "gatehouse sergeant"],
      link: ["Sergeant Merek Corbett", "Sergeant Corbett", "Corbett", "Merek"],
      unlock: "met_corbett",
      body: function (s) {
        var out = [
          "The lean, weathered gatehouse sergeant at [[dennholt|Dennholt Castle Gate]], in his forties, wearing a scuffed mail shirt under a deep-blue tabard with House Gault's golden horse stitched at the shoulder. He oversees the gate watch and pays out completed Western Vale bounties at the guardroom window."
        ];
        if (truthy(s.dnh_gt_asked_castle)) {
          out.push("He notes that while [[carrowmark|Carrowmark]] guards Iron Gap, Dennholt watches rough goat-track and smuggler country; Countess Avelina turned the fort to double use by sending convicted hands to cut building limestone so the garrison pays for its own grain.");
        }
        if (truthy(s.dnh_gt_asked_hollis)) {
          out.push("Having served under Lady Perrin Hollis for eleven years since transferring off the Dunmow road watch, he respects her for inspecting prisoner rations weekly and refusing to let border friction escalate into needless deaths.");
        }
        if (truthy(s.dnh_gt_asked_audience)) {
          out.push("He keeps the inner ward closed to unannounced callers without dispatches from Dunmow or Harwick, directing independent contractors to the shingle-hooded bounty board bolted beside his window.");
        }
        return out;
      },
      see: ["dennholt", "otis_harrow"]
    },

    {
      id: "caldby", category: "places", title: "Caldby",
      sub: "A hill-farming and wool village at the edge of the Azure Lake woods under Harwick",
      tags: ["Caldby", "Harwick", "Western Vale", "Trade", "Lodging"],
      aliases: [
        "Caldby", "The Gathering Hall", "Gathering Hall", "pasture chart",
        "The Bellwether", "Bellwether", "Caldby Market"
      ],
      link: ["Caldby", "The Bellwether", "Bellwether", "Caldby Market"],
      unlock: function (s) { return truthy(s.cb_seen) || truthy(s.cb_arrival_seen); },
      body: function (s) {
        var out = [
          "A sturdy hill-farming and wool village under the Viscounty of Harwick, tucked into the lee of bare foothills where the road from Harwick bends north toward Oatcroft. Eighty or ninety fieldstone cottages step up the slope around a gravel crossroads and a granite trough fed by a hill stream, with stone sheepfolds on the outer pasture and the Azure Lake woods pressing right up to the western fences.",
          "Caldby trades raw wool, straight ash staves from the wood-edge, charcoal, hides, and salted hill meat along the Harwick and Oatcroft roads."
        ];
        if (truthy(s.cb_hall_seen)) {
          if (truthy(s.met_cb_head)) {
            out.push("The Gathering Hall faces the crossroads behind a sheltered plank porch. Inside, village head [[colm_wetherby|Colm Wetherby]] handles flock records and grazing bounds beside a charcoal pasture chart pinned to the timber post, while Harwick road postings and village errands hang on the rear notice rack.");
          } else {
            out.push("The Gathering Hall faces the crossroads behind a sheltered plank porch, holding two heavy trestle tables, a charcoal pasture chart pinned to the front post, and a slatted wooden notice rack on the rear wall.");
          }
        }
        if (truthy(s.cb_bw_seen)) {
          if (truthy(s.met_dagna)) {
            out.push("The Bellwether is Caldby's squat stone inn on the crossroads, run by [[dagna_copperpot|Dagna Copperpot]] beneath a tarnished brass sheep-bell hung over the door. Its flagstone taproom serves mutton, barley, and turnip stew, dark hill ale, upstairs rooms, evening bone dice, and a cobbled stable yard behind the wall.");
          } else {
            out.push("The Bellwether is Caldby's squat stone inn on the crossroads beneath a tarnished brass sheep-bell, serving mutton stew, dark hill ale, upstairs rooms, evening bone dice, and a cobbled stable yard behind the wall.");
          }
        }
        if (truthy(s.cb_market_seen)) {
          out.push("Caldby Market sets up its plank trestles and weathered awnings on the sloped gravel in front of the broad shearing shed, anchored by a hanging iron weigh-beam where sellers weigh raw fleece sacks, bundled ash staves, charcoal, pelts, and plain highland provisions.");
        }
        if (truthy(s.cb_hf_finished)) {
          if (s.cb_hf_ending === "deterred" || s.cb_hf_ending === "both_saved") {
            out.push("After grey wolves out of the Azure Lake woods threatened the Hurst fold on the west slope, you stood the wall with Ewan Hurst's sons and brought both boys and all four families' breeding ewes through the night unharmed.");
          } else if (s.cb_hf_ending === "one_lost") {
            out.push("During a night wolf attack on the west slope, you helped hold the shared breeding flock at the Hurst fold, though one of Ewan Hurst's sons fell beside the stone wall.");
          } else if (s.cb_hf_ending === "both_lost") {
            out.push("After both of Ewan Hurst's sons fell defending the west slope fold, Ewan sold his surviving ewes to neighbors and left Caldby.");
          } else if (s.cb_hf_ending === "fold_lost") {
            out.push("Wolves broke the Hurst family's west slope fold in the dark, killing half the breeding ewes and costing Ewan Hurst his pasture share.");
          }
        }
        return out;
      },
      see: ["western_vale", "esthorpe", "addercombe", "colm_wetherby", "dagna_copperpot"]
    },

    {
      id: "oatcroft", category: "places", title: "Oatcroft",
      sub: "A grain and fishing village with a row of noble summer villas on Azure Lake",
      tags: ["Oatcroft", "Western Vale"],
      aliases: ["Oatcroft", "The Lakefront", "villas", "Blue Heron", "inn", "Upturned Skiff", "alehouse", "Village Head's Hall", "notice board"],
      link: ["Oatcroft", "The Blue Heron", "the Blue Heron", "The Upturned Skiff", "the Upturned Skiff"],
      unlock: function (s) { return truthy(s.oc_seen) || truthy(s.oc_arrival_seen); },
      body: function (s) {
        var out = [
          "A village of thatched cottages around a rough green, with grain fields on one side, a dark wood on the other and Azure Lake behind. Two carved stone gateposts mark where the cart ruts end and a gravel drive runs down to the water."
        ];
        if (truthy(s.oc_lakefront_seen)) out.push("The Lakefront is a row of pale stone villas with columns, lawns, boathouses and iron railings. The village fishermen share the single plank landing at the near end. Old mooring posts run on from it, under the first railing and across the lawn.");
        if (truthy(s.oc_market_seen)) out.push("Oatcroft Market is two rows of trestles at the lake end of the green. The front row, by the gateposts, sells the best cheese, butter and eggs to the villas. The back row sells grain, fish, firewood and everything else to the village. Prices for good food and wine climb in summer, when the villas are full.");
        if (truthy(s.oc_bh_seen)) out.push("The Blue Heron is the lakeside inn, the first house past the gateposts, run by [[honora_lisle|Honora Lisle]] in what was once her family's villa. It is always open. A room costs 8 copper bits a day in spring and autumn, 12 in summer for the attic, and 4 in winter, when most of the house is shut up.");
        if (truthy(s.met_garrick)) out.push("The Upturned Skiff is the fishermen's alehouse, an old net store beside the smoking sheds with a holed skiff nailed over the door, run by [[garrick_tench|Garrick Tench]]. It opens at midday and closes before dawn. It sells ale and smoked fish, and there's a dice game from dusk. It has no beds.");
        if (truthy(s.met_marta)) out.push("The village head's hall is the biggest building on the green. [[marta_berrin|Marta Berrin]] hears complaints there from the village and the villas, and the notice board hangs on the back wall. It is open from morning until late afternoon, except on the rest day and in dangerous weather.");
        if (truthy(s.oc_hl_asked_ropes)) out.push("Nine knotted ropes hang in the hall, one for each year the shore has been measured, with a knot for every ten yards where the village can still bring in a boat. The village has lost ninety yards since the first.");
        if (truthy(s.oc_us_asked_tables)) out.push("The villagers who work at the villas and the ones who fish sit at separate tables in the Skiff. They fought there two summers ago, and every summer more railings go up along the shore and leave less room for the boats.");
        if (truthy(s.oc_lf_asked_villas)) out.push("The largest villa is the Countess's summer house, and she holds the village directly. Families who want her favor take the houses beside it. They come in summer, some stay for the boar hunting in autumn, and the villas are shut up for the winter.");
        if (truthy(s.oc_lf_asked_shore)) out.push("The village once had four landings. Each new villa's papers said the shore went with the land.");
        if (truthy(s.oc_lf_asked_village)) out.push("Villagers who work in the villas earn well in summer and nothing in winter. The villas pay double for bread without asking, so double is what everyone pays.");
        return out;
      },
      see: ["western_vale", "house_gault", "caldby", "millstow", "honora_lisle", "garrick_tench", "tilda_oatcroft", "marta_berrin", "constance_amory"]
    },

    {
      id: "marta_berrin", category: "people", title: "Marta Berrin",
      sub: "Village head of Oatcroft",
      role: "Village head (Oatcroft)",
      tags: ["Oatcroft"],
      aliases: ["Marta", "Berrin", "village head"],
      link: ["Marta Berrin", "Marta"],
      unlock: "met_marta",
      body: function (s) {
        var out = [
          "The village head of [[oatcroft|Oatcroft]], a short, solid dwarf woman of about sixty with a thick grey braid. She is patient and speaks slowly, and she lets people finish before she answers. On your first visit she made a fisherman pay for the paint he'd scraped off a villa's railing, and then told the villa's man in writing that the railing was four yards too long."
        ];
        if (truthy(s.oc_hl_asked_countess)) out.push("Every spring she writes to the Countess about the shore and sends her measurements. A secretary always answers, in the same words, that the Countess is considering it.");
        if (truthy(s.oc_hl_asked_chisel)) out.push("She is a stonecutter. She came to Oatcroft thirty years ago to make the two gateposts at the top of the drive, met her husband and stayed. The villas later paid her by the yard to cut the stone under three of their railings, and she told the village so before they chose her.");
        return out;
      },
      see: ["oatcroft", "house_gault"]
    },

    {
      id: "dunmow", category: "places", title: "Dunmow",
      sub: "House Gault's seat on Azure Lake",
      tags: ["Dunmow", "Western Vale"],
      aliases: ["Dunmow", "Loomgate", "Loom Square", "Vale Gate", "Weaver's Row", "Castle Hill", "Larkridge", "Kilnshore"],
      link: ["Dunmow", "Loomgate"],
      unlock: function (s) { return truthy(s.dm_loomgate_seen) || truthy(s.dm_castle_hill_seen) || truthy(s.dm_larkridge_seen) || truthy(s.dm_kilnshore_seen); },
      body: function (s) {
        var out = ["From the Vale Gate you can see the golden horse of [[house_gault|House Gault]] flying over Dunmow Castle."];
        if (truthy(s.dm_loomgate_seen)) out.push("The road runs between the Three Chestnuts and Vale Gate Smithy into Loom Square. The well stands opposite the market hall. Weaver's Row runs north from the square, past the workshops where the city's linen is woven.");
        if (truthy(s.met_gideon)) out.push("[[gideon_platt|Gideon Platt]] runs the Three Chestnuts just inside the Vale Gate, offering roast beef, chestnut brown ale, upstairs rooms, evening bone dice and cobbled stables.");
        if (truthy(s.met_gorm)) out.push("[[gorm_taggart|Gorm Taggart]] runs Vale Gate Smithy opposite the Three Chestnuts, forging weapons, armour and iron fittings from Stenmark bar iron.");
        if (truthy(s.dm_market_seen)) out.push("Loom Square Market fills the cobbles around the town well and brass weighing post from morning until dusk, trading Dunmow linen, Kilnshore pottery, lake fish and Vale farm produce.");
        if (truthy(s.met_jasper)) out.push("[[jasper_briggs|Jasper Briggs]] runs Corner Oven Bakehouse off Loom Square from before dawn until dusk, baking barley loaves, hot mutton pies and lake perch pasties in twin brick ovens.");
        if (truthy(s.met_hilda)) out.push("[[hilda_griggs|Hilda Griggs]] runs Rope & Crock Provisions on the corner of Weaver's Row. A clay jug hangs from a coil of rope above the door.");
        if (truthy(s.met_miriam)) out.push("[[miriam_clough|Miriam Clough]] keeps Loomgate Drapery on Weaver's Row, opposite the lane marked by a mortar and pestle. She sells linen tunics, wool coats and travelling clothes.");
        if (truthy(s.met_sabra)) out.push("[[sabra_oakes|Sabra Oakes]] runs Sabra's Still-Room down the side lane opposite the drapery, under a painted mortar and pestle. She brews and sells tonics, bandages, potions and brewing gear.");
        if (truthy(s.dm_castle_hill_seen)) out.push("On Castle Hill the city's business is done at Dunmow Hall, across the square from the Gilded Scales Exchange. The sunburst above the Minster of the True Sun marks the way to the shrine of Saint Althea and the Radiant Cloister.");
        if (truthy(s.met_weyland)) out.push("[[beric_weyland|Captain Beric Weyland]] holds the outer gatehouse of Dunmow Castle, guarding the cut threshold line and posting the Western Vale's wanted notices at the watch-box.");
        if (truthy(s.met_balfour)) out.push("[[eamon_balfour|Mayor Eamon Balfour]] runs the city's day-to-day business from his upstairs office in Dunmow Hall, above the House Gault public counters and Contract Board.");
        if (truthy(s.met_fenner)) out.push("[[cordelia_fenner|Chief Magistrate Cordelia Fenner]] presides over morning and midday sittings of the Magistrates' Court inside Dunmow Hall, holding civil and criminal cases to strict witness rules.");
        if (truthy(s.met_barnaby)) out.push("[[barnaby_telford|Barnaby Telford]] runs Telford Books & Paper wedged against Dunmow Hall's east wall on Castle Hill, selling parchment, manuals, reading glasses and checked scrollwork from a locked glass cabinet.");
        if (truthy(s.met_dallin)) out.push("[[dallin_breck|Dallin Breck]] works behind the rail of the Gilded Scales Exchange on Castle Hill, handling Gilded Scales letters of credit and Contractor's Insignia seals while Factor Laurence Vernet oversees wholesale grain-for-iron trade upstairs.");
        if (truthy(s.met_esther)) out.push("[[esther_bramley|Canon Esther Bramley]] runs the Minster of the True Sun at the far end of Castle Hill, presiding over Sun-Father oaths, daily healing rites and the Saint Althea side shrine off the north aisle.");
        if (truthy(s.met_theron)) out.push("[[theron_selwyn|Prior Theron Selwyn]] holds the Radiant Cloister along the Minster's north walk, overseeing the Order of Radiant Light's Vale burial rolls and boundary wards behind a locked outer door.");
        if (truthy(s.dm_larkridge_seen)) out.push("The townhouses of Larkridge stand behind iron gates and high garden walls. The steps beyond the Plum & Boar lead down to the landing for Oatcroft.");
        if (truthy(s.met_gilbert)) out.push("[[gilbert_hargrave|Gilbert Hargrave]] runs Hargrave & Son, Goldsmiths on the upper street of Larkridge, beneath a hanging brass ring. He cuts signet rings, sets fine clasps and buys and sells gems and jewellery.");
        if (truthy(s.met_linnea)) out.push("[[linnea_arden|Linnea Arden]] runs the Plum & Boar across the cobbles from Hargrave & Son on Larkridge, serving roast Oatcroft boar, buttered lake pike, Barolo reserve and Dunmow plum brandy in a candlelit dining room.");
        if (truthy(s.dm_kilnshore_seen)) out.push("The barges from Reedmere unload beside the pottery kilns in Kilnshore. Beyond the drying sheds, the lane follows the city wall to the Kiln Gate.");
        if (truthy(s.met_niles)) out.push("[[niles_fisk|Niles Fisk]] runs Bent Penny Pawn near the Kilnshore barge slips, buying weapons, armour, silver and odd finds no questions asked and selling pledged tools, levy kit and lockpicks.");
        if (truthy(s.met_maude)) out.push("[[maude_harker|Maude Harker]] runs Cherry Tree House behind the plank fence in Kilnshore's wall lane from dusk until dawn, pouring spiced cherry wine and letting private upstairs chambers.");
        return out;
      },
      see: ["house_gault"]
    },

    {
      id: "hilda_griggs", category: "people", title: "Hilda Griggs",
      sub: "Keeper of Rope & Crock Provisions",
      role: "Shopkeeper, Weaver's Row (Dunmow)",
      tags: ["Dunmow", "Loomgate", "Shop"],
      aliases: ["Hilda", "Griggs", "Rope & Crock Provisions", "Rope & Crock"],
      link: ["Hilda Griggs", "Hilda"],
      unlock: "met_hilda",
      body: function (s) {
        var out = ["A stocky dwarf woman in her late thirties who runs Rope & Crock Provisions on Weaver's Row in [[dunmow|Dunmow]]. She has black hair cut straight at the jaw, grey-green eyes and freckles across her nose. She wears a mustard-yellow vest and a brass key on a cord."];
        if (truthy(s.dm_store_asked_shop)) out.push("Hilda came to Dunmow to mind her uncle's shop for a fortnight when he fell ill. After his death she bought it from her aunt and paid it off over seven years.");
        if (truthy(s.dm_store_asked_family)) out.push("Her cousin Dallin Breck works at the Gilded Scales Exchange. They argue over supper about the credit she gives her neighbours in winter.");
        if (truthy(s.dm_store_asked_pottery)) out.push("She buys her pottery from three yards in Kilnshore that use clay brought down from Reedmere by barge.");
        return out;
      },
      see: ["dunmow"]
    },

    {
      id: "miriam_clough", category: "people", title: "Miriam Clough",
      sub: "Keeper of Loomgate Drapery",
      role: "Draper, Weaver's Row (Dunmow)",
      tags: ["Dunmow", "Loomgate", "Shop"],
      aliases: ["Miriam", "Clough", "Loomgate Drapery"],
      link: ["Miriam Clough", "Miriam"],
      unlock: "met_miriam",
      body: function (s) {
        var out = ["Miriam keeps Loomgate Drapery on Weaver's Row in [[dunmow|Dunmow]]. A heavyset human woman in her early fifties, she has dark brown skin, short, tightly coiled black hair and a wide gap-toothed smile. She wears a bleached linen tunic and an indigo skirt, with a notched yardstick tucked through her belt."];
        if (truthy(s.dm_draper_asked_home)) out.push("She was twenty-two when Count Renald had Reedmere burnt during the Grey Rising. Her family spent the winter with a weaver in Dunmow. When her parents went home to rebuild, Miriam stayed to learn the trade.");
        if (truthy(s.dm_draper_asked_husband)) out.push("Her late husband was a carter who helped her open the shop. He built the cutting table and sawed three inches off each leg to suit her height.");
        if (truthy(s.dm_draper_asked_apprentices)) out.push("Miriam stood for Bastian Crewe, a young tiefling from Port Valen, when the guild questioned his application. He now runs Velvet Cuff Tailors on Larkridge and still comes down for tea once a month.");
        return out;
      },
      see: ["dunmow"]
    },

    {
      id: "sabra_oakes", category: "people", title: "Sabra Oakes",
      sub: "Herbalist of Sabra's Still-Room",
      role: "Herbalist, Weaver's Row (Dunmow)",
      tags: ["Dunmow", "Loomgate", "Shop"],
      aliases: ["Sabra", "Oakes", "Sabra's Still-Room", "Still-Room"],
      link: ["Sabra Oakes", "Sabra"],
      unlock: "met_sabra",
      body: function (s) {
        var out = ["Sabra runs Sabra's Still-Room down the side lane opposite Loomgate Drapery in [[dunmow|Dunmow]]. A lean, wiry human woman in her late forties, she has warm olive-tan skin, sharp cheekbones, keen dark eyes and short silver-streaked dark curls. She wears a long ochre linen smock, a soft leather belt pouch and small silver hoops in both ears."];
        if (truthy(s.dm_still_asked_origin)) out.push("She grew up on the woods edge near Oatcroft, where her grandmother taught her midwifery and herb craft. Twenty-two years ago she crossed Azure Lake on the ferry and rented her workroom off Weaver's Row.");
        if (truthy(s.dm_still_asked_rounds)) out.push("Twice a week she walks down to Kilnshore with a covered basket to treat kiln-stokers' lung coughs, deliver winter bandages from Canon Esther at the Minster and tend discreet households near the wall.");
        if (truthy(s.dm_still_asked_herbs)) out.push("She brings forest roots and oak bark across from Oatcroft, cuts lake reeds herself and sells dried thyme, juniper and cordial roots uphill to Linnea Arden at the Plum & Boar.");
        return out;
      },
      see: ["dunmow"]
    },

    {
      id: "gilbert_hargrave", category: "people", title: "Gilbert Hargrave",
      sub: "Master of Hargrave & Son, Goldsmiths",
      role: "Goldsmith, Larkridge (Dunmow)",
      tags: ["Dunmow", "Larkridge", "Shop"],
      aliases: ["Gilbert", "Hargrave", "Hargrave & Son", "Hargrave & Son, Goldsmiths"],
      link: ["Gilbert Hargrave", "Gilbert"],
      unlock: "met_gilbert",
      body: function (s) {
        var out = ["Gilbert runs Hargrave & Son, Goldsmiths on the upper street of Larkridge in [[dunmow|Dunmow]]. A compact, immaculate human man in his late fifties, he has a smooth bald head, bushy white eyebrows, calm brown eyes and a neatly waxed white mustache. He wears a slate wool coat with silver buttons and carries a folding magnifying lens."];
        if (truthy(s.dm_jeweler_asked_son)) out.push("His only son left the bench six years ago to enlist as a House Gault escort rider at Carrowmark. Gilbert has left the '& Son' sign painted over the door while the bench waits.");
        if (truthy(s.dm_jeweler_asked_family)) out.push("He is the third generation of his family to hold the Larkridge shop. He keeps strict discretion over which gentry households along the ridge have run short of coin.");
        if (truthy(s.dm_jeweler_asked_seals)) out.push("He cuts house signets backwards into gold and steel for Dunmow Hall's wax, and crafts silver cloak clasps and buttons for Bastian Crewe next door at Velvet Cuff Tailors.");
        return out;
      },
      see: ["dunmow"]
    },

    {
      id: "gorm_taggart", category: "people", title: "Gorm Taggart",
      sub: "Smith of Vale Gate Smithy",
      role: "Blacksmith, Loomgate (Dunmow)",
      tags: ["Dunmow", "Loomgate", "Shop"],
      aliases: ["Gorm", "Taggart", "Vale Gate Smithy"],
      link: ["Gorm Taggart", "Gorm"],
      unlock: "met_gorm",
      body: function (s) {
        var out = ["Gorm runs Vale Gate Smithy opposite the Three Chestnuts in [[dunmow|Dunmow]]. A heavy-shouldered half-orc man in his mid-thirties, he has slate-grey skin, blunt lower tusks, calm brown eyes and black hair shaved close at the sides. He wears a thick leather apron over bare arms marked by a ring of pale link scars around his right wrist."];
        if (truthy(s.dm_smith_asked_scars)) out.push("He spent five years working as a striker in Stenmark's highland iron pits, where a snapped hoist chain left the ring of scars around his wrist.");
        if (truthy(s.dm_smith_asked_dunmow)) out.push("Eight years ago he rode through Iron Gap guarding a Gilded Scales bar-iron wagon and heaved a fallen stack off Dallin Breck's hand in Dunmow's yard. Dallin signed his city sponsorship paper and fronted his first coal credit.");
        if (truthy(s.dm_smith_asked_iron)) out.push("He works imported Stenmark steel brought down through Iron Gap. When border fighting near Carrowmark stalls the convoys, he rations clean stock, makes hardware for Hilda Griggs and buys solid salvage downhill.");
        return out;
      },
      see: ["dunmow"]
    },

    {
      id: "barnaby_telford", category: "people", title: "Barnaby Telford",
      sub: "Bookseller of Telford Books & Paper",
      role: "Bookseller & Stationer, Castle Hill (Dunmow)",
      tags: ["Dunmow", "Castle Hill", "Shop"],
      aliases: ["Barnaby", "Telford", "Telford Books & Paper", "Telford Books"],
      link: ["Barnaby Telford", "Barnaby"],
      unlock: "met_barnaby",
      body: function (s) {
        var out = ["Barnaby runs Telford Books & Paper wedged beside Dunmow Hall on Castle Hill in [[dunmow|Dunmow]]. A slight, nimble halfling man in his early thirties, he has a sharp chin, bright hazel eyes and unruly dark red hair sticking up at the crown. He wears a worn brown wool jacket with leather elbow patches and keeps a flat ivory bookmark in his breast pocket."];
        if (truthy(s.dm_books_asked_wing)) out.push("He spent his twenties copying land writs in Dunmow Hall's records basement before his bookbinder aunt died five years ago and left him the narrow shop next door.");
        if (truthy(s.dm_books_asked_fenner)) out.push("Magistrate Cordelia Fenner still buys clean law digests from him while suspecting he coaches petitioners waiting on the Hall steps on how to keep their papers from getting thrown out.");
        if (truthy(s.dm_books_asked_scrolls)) out.push("He trades checked spell scrolls supplied by House Gault seal checkers, Larkridge tutors and passing casters, and quietly buys salvaged books and old maps that wash uphill from Niles Fisk's pawnshop in Kilnshore.");
        return out;
      },
      see: ["dunmow"]
    },

    {
      id: "clemency_wickes", category: "people", title: "Clemency Wickes",
      sub: "Potter of Kilnshore", role: "Potter of Kilnshore",
      tags: ["Dunmow", "Kilnshore"], aliases: ["Clemency"], link: ["Clemency Wickes", "Clemency"],
      unlock: "met_clemency_wickes",
      body: function (s) {
        var out = ["Clemency lives beside the pottery steps in [[dunmow|Dunmow]]. She has dark brown skin, close grey curls and a split in her left eyebrow. It was her idea to use the top of her workbench to bridge the alley."];
        if (s.dm_kf_state === "all_safe") out.push("She offered the Dallows a room in her house.");
        if (s.dm_kf_state === "one_short") out.push("She took Tansy in after the fire.");
        return out;
      }
    },
    {
      id: "tansy_dallow", category: "people", title: "Tansy Dallow",
      sub: "Laundress of Kilnshore", role: "Laundress of Kilnshore",
      tags: ["Dunmow", "Kilnshore"], aliases: ["Tansy"], link: ["Tansy Dallow", "Tansy"],
      unlock: "met_tansy_dallow",
      body: function (s) {
        var out = ["Tansy takes in washing on Kilnshore in [[dunmow|Dunmow]]. She has warm brown skin and wears her black hair in two long plaits. She helped her father onto the sill before she crossed the alley."];
        if (s.dm_kf_state === "all_safe") out.push("She helped you pull Perkin through the window.");
        if (s.dm_kf_state === "one_short") out.push("She waited by the pier with her father's walking stick until the watch brought him back.");
        return out;
      }
    },
    {
      id: "perkin_dallow", category: "people", title: "Perkin Dallow",
      sub: "Retired boatman of Kilnshore", role: "Retired boatman of Kilnshore",
      tags: ["Dunmow", "Kilnshore"], aliases: ["Perkin"], link: ["Perkin Dallow", "Perkin"],
      unlock: "met_perkin_dallow",
      body: function (s) {
        var out = ["Perkin is Tansy's father. He has close white hair and a left knee that turns inward. He walks with a stick. He showed you how to rig a knotted handhold across the alley in [[dunmow|Dunmow]]."];
        if (s.dm_kf_state === "all_safe") out.push("He hauled himself across the plank one knot at a time.");
        if (s.dm_kf_state === "one_short") out.push("He died when the upstairs window gave way. The watch recovered his body.");
        return out;
      }
    },
    {
      id: "warin_holbeck", category: "people", title: "Warin Holbeck",
      sub: "Sergeant of the Dunmow watch", role: "Sergeant of the Dunmow watch",
      tags: ["Dunmow", "Kilnshore"], aliases: ["Holbeck"], link: ["Warin Holbeck", "Sergeant Holbeck", "Holbeck", "Warin"],
      unlock: "met_warin_holbeck",
      body: function (s) {
        var out = ["A tall man with black hair greying at the temples, Sergeant Holbeck commands the watch at the fire on Kilnshore in [[dunmow|Dunmow]]. He cleared the alley below the windows and sent for a ladder."];
        if (s.dm_kf_state === "all_safe") out.push("He recorded the rescue of both Dallows for Dunmow Hall.");
        if (s.dm_kf_state === "one_short") out.push("He told Tansy the watch had found her father and recorded her rescue for the Hall.");
        return out;
      }
    },
    {
      id: "niles_fisk", category: "people", title: "Niles Fisk",
      sub: "Pawnbroker of Bent Penny Pawn",
      role: "Pawnbroker & Fence, Kilnshore (Dunmow)",
      tags: ["Dunmow", "Kilnshore", "Shop"],
      aliases: ["Niles", "Fisk", "Bent Penny Pawn", "Bent Penny"],
      link: ["Niles Fisk", "Niles"],
      unlock: "met_niles",
      body: function (s) {
        var out = ["Niles runs Bent Penny Pawn near the barge slips in Kilnshore in [[dunmow|Dunmow]]. A short, slight half-elf man who looks to be in his early forties, he has thinning sandy blond hair combed straight back, restless green eyes and a pale cleft scar on his pointed chin. He wears a faded brown wool coat with patched cuffs and two plain brass rings on his left hand."];
        if (truthy(s.dm_pawn_asked_valen)) out.push("He grew up in Port Valen's dock wards and fled upriver fifteen years ago after a wharf broker settled a ledger dispute with a boat hook across his chin.");
        if (truthy(s.dm_pawn_asked_lenders)) out.push("He avoids lending at steep interest so he does not cross Jessamy Lorimer, and quietly passes early word of city watch sweeps down the lane toward the house by the cherry tree.");
        if (truthy(s.dm_pawn_asked_buyers)) out.push("He routes salvaged iron uphill to the Vale Gate forge, sells damp ledgers and old maps to Barnaby Telford beside Dunmow Hall, and buys discreet heirloom silver sent down from Larkridge.");
        return out;
      },
      see: ["dunmow"]
    },

    {
      id: "jasper_briggs", category: "people", title: "Jasper Briggs",
      sub: "Baker of Corner Oven Bakehouse",
      role: "Baker & Cook, Loomgate (Dunmow)",
      tags: ["Dunmow", "Loomgate", "Shop"],
      aliases: ["Jasper", "Briggs", "Corner Oven Bakehouse", "Corner Oven"],
      link: ["Jasper Briggs", "Jasper"],
      unlock: "met_jasper",
      body: function (s) {
        var out = ["Jasper runs Corner Oven Bakehouse off Loom Square in [[dunmow|Dunmow]]. A tall, lanky human man in his late twenties, he has a narrow sun-freckled face, bright blue eyes and curly straw blond hair pushed back with a leather band. Pale oven burns crisscross his long forearms below the rolled sleeves of a white linen shirt and a heavy striped apron."];
        if (truthy(s.dm_bake_asked_mill)) out.push("He is the second son of a Millstow grain miller who walked to Dunmow at sixteen, apprenticed nine years at the Corner Oven and scraped together the lease three years ago when the old baker's knees gave out.");
        if (truthy(s.dm_bake_asked_baskets)) out.push("He supplies dawn bread to Gideon Platt at the Three Chestnuts and finds excuses every afternoon to carry warm buns up Weaver's Row to Miriam Clough's drapery, where Miriam nudges her youngest apprentice out to fetch the basket.");
        if (truthy(s.dm_bake_asked_ovens)) out.push("He buys stone-ground flour off his older brother's Millstow carts, fires twin brick ovens from before dawn through the midday weaver rush for hot mutton pies and banks the coals under ash before dusk.");
        return out;
      },
      see: ["dunmow"]
    },

    {
      id: "linnea_arden", category: "people", title: "Linnea Arden",
      sub: "Hostess of The Plum & Boar",
      role: "Proprietor, The Plum & Boar (Dunmow)",
      tags: ["Dunmow", "Larkridge", "Dining"],
      aliases: ["Linnea", "Arden", "The Plum & Boar", "Plum & Boar"],
      link: ["Linnea Arden", "Linnea"],
      unlock: "met_linnea",
      body: function (s) {
        var out = ["Linnea runs the Plum & Boar on the upper street of Larkridge in [[dunmow|Dunmow]]. A poised, graceful elf woman who looks to be in her mid-forties, she has warm golden-brown skin, high cheekbones, rich chestnut hair twisted in a low knot and calm dark green eyes, with a faint crescent scar near her collarbone above a cream blouse and fitted navy vest."];
        if (truthy(s.dm_pb_asked_road)) out.push("She spent thirty years riding between Port Valen, Langston and Dunmow as a wholesale wine and spice buyer, taking her collarbone scar from a highwayman's arrow near Coombe Gap before buying her stone Larkridge house eight years ago.");
        if (truthy(s.dm_pb_asked_gentry)) out.push("She keeps Larkridge's gentry civil by remembering both their favorite vintages and every secret dropped behind her curtains, repeating neither for free.");
        if (truthy(s.dm_pb_asked_cellar)) out.push("Beneath her dining floor sits a cool warded wine cellar stocked with Barolo reserve and Dunmow plum brandy; she buys table linens from Bastian Crewe across the cobbles and culinary herbs from Sabra Oakes down in Loomgate.");
        return out;
      },
      see: ["dunmow"]
    },

    // A Man of His Word (dunmow/a_man_of_his_word.txt): the four people in the quarrel at the Plum & Boar.
    {
      id: "lionel_wraxall", category: "people",
      title: function (s) { return truthy(s.dm_mw_knows_wraxall) ? "Lionel Wraxall" : "Lionel"; },
      sub: "A young man of Larkridge", role: "Young nobleman, Larkridge (Dunmow)",
      tags: ["Dunmow", "Larkridge"], aliases: ["Lionel"], link: ["Lionel Wraxall", "Lionel"],
      unlock: "met_lionel",
      body: function (s) {
        var out = ["A human man in his early twenties with light brown skin, dark curls, hazel eyes and a soft, round face. He'd been drinking when he challenged a man to a duel at the [[linnea_arden|Plum & Boar]] in [[dunmow|Dunmow]], and offered you money to fight it for him."];
        if (truthy(s.dm_mw_knows_wraxall)) out.push("He wears a heavy signet ring that's too big for his finger. His father says a Wraxall doesn't go back on his word.");
        if (truthy(s.met_juliana)) out.push("[[juliana_marchmont|Juliana Marchmont]] turned him down three times. He told a full dining room that her family had been trying to marry her off for years and nobody would have her. He made it up.");
        if (s.dm_mw_ending === "apology") out.push("He stood up in front of the same people and said it was a lie. Then he went home to tell his father.");
        if (s.dm_mw_duel === "won") out.push("You won his duel for him and he paid you ten silver marks. He never took back what he said.");
        if (s.dm_mw_duel === "lost") out.push("You lost his duel, and he left without paying you. He never took back what he said.");
        if (s.dm_mw_duel === "walked") out.push("You refused to fight for him. Everard cut him across the arm, and he promised never to say Juliana's name again.");
        return out;
      },
      see: ["dunmow", "fabian_larkridge"]
    },
    {
      id: "fabian_larkridge", category: "people", title: "Fabian",
      sub: "Lionel's friend", role: "Lionel's friend, Larkridge (Dunmow)",
      tags: ["Dunmow", "Larkridge"], aliases: ["Fabian"], link: ["Fabian"],
      unlock: "met_fabian",
      body: function (s) {
        var out = ["A freckled half-elf who looks about the same age as his friend, with copper hair tied back. He's [[lionel_wraxall|Lionel]]'s friend, and he tried to talk him into leaving [[dunmow|Dunmow]] until the duel blew over."];
        if (truthy(s.dm_mw_fabian)) out.push("He laughed at what Lionel said about [[juliana_marchmont|Juliana]], and she saw him do it. He agreed to stand up and tell her he was sorry.");
        if (truthy(s.dm_mw_fabian) && s.dm_mw_ending === "apology") out.push("He did, in front of the whole room.");
        return out;
      },
      see: ["dunmow", "lionel_wraxall"]
    },
    {
      id: "everard_marchmont", category: "people", title: "Everard Marchmont",
      sub: "Swordsman of Larkridge", role: "Nobleman and swordsman, Larkridge (Dunmow)",
      tags: ["Dunmow", "Larkridge"], aliases: ["Everard"], link: ["Everard Marchmont", "Everard"],
      unlock: "met_everard",
      body: function (s) {
        var out = ["A tall human man with dark brown skin, close-cropped black hair and straight, heavy brows. The top of his left ear is missing. [[lionel_wraxall|Lionel]] insulted his sister at the [[linnea_arden|Plum & Boar]] in [[dunmow|Dunmow]], and he asked for it to be taken back."];
        if (truthy(s.dm_mw_knows_magic)) out.push("He spent six years on the wall at Carrowmark. He fights with a sword in one hand and frost in the other.");
        if (s.dm_mw_ending === "apology") out.push("When Lionel admitted the lie, he shook his hand and said they were finished.");
        if (s.dm_mw_duel === "won") out.push("You beat him in the yard behind the Plum & Boar. He kept his word and dropped the matter.");
        if (s.dm_mw_duel === "lost") out.push("He beat you in the yard behind the Plum & Boar, and told you that you'd picked the wrong man to stand up for.");
        if (s.dm_mw_duel === "walked") out.push("He fought Lionel in the yard behind the Plum & Boar and ended it with one cut.");
        return out;
      },
      see: ["dunmow", "juliana_marchmont"]
    },
    {
      id: "juliana_marchmont", category: "people", title: "Juliana Marchmont",
      sub: "Everard's sister", role: "Noblewoman, Larkridge (Dunmow)",
      tags: ["Dunmow", "Larkridge"], aliases: ["Juliana"], link: ["Juliana Marchmont", "Juliana"],
      unlock: "met_juliana",
      body: function (s) {
        var out = ["[[everard_marchmont|Everard]]'s sister, a human woman in her mid-twenties with the same dark brown skin and straight, heavy brows, and a thick black braid. [[lionel_wraxall|Lionel]] asked her to go riding with him three times. She said no each time, and he lied about her to a full room at the [[linnea_arden|Plum & Boar]] in [[dunmow|Dunmow]]."];
        if (truthy(s.dm_mw_terms)) out.push("She told you she only wanted two sentences from him, said to the same people who heard the lie.");
        if (s.dm_mw_ending === "apology") out.push("She got them. She stayed for supper in the middle of the same ten guests.");
        if (s.dm_mw_ending === "first_blood") out.push("After the fight in the yard she told the ten guests the truth herself. She had been waiting for one of them to say it.");
        return out;
      },
      see: ["dunmow", "everard_marchmont"]
    },

    {
      id: "gideon_platt", category: "people", title: "Gideon Platt",
      sub: "Innkeeper of The Three Chestnuts",
      role: "Innkeeper, The Three Chestnuts (Dunmow)",
      tags: ["Dunmow", "Loomgate", "Lodging"],
      aliases: ["Gideon", "Platt", "The Three Chestnuts", "Three Chestnuts"],
      link: ["Gideon Platt", "Gideon"],
      unlock: "met_gideon",
      body: function (s) {
        var out = ["Gideon runs the Three Chestnuts just inside the Vale Gate in [[dunmow|Dunmow]]. A stocky, broad-chested human man in his early fifties, he has a clean-shaved jaw, reddish-brown sideburns fading to grey, a flat nose and bright amber eyes, missing the top joint of his left little finger. He works behind the desk in a faded blue checked shirt with rolled sleeves."];
        if (truthy(s.dm_tc_asked_war)) out.push("He rode with House Gault's cavalry during the Grey Rising thirty years ago, losing his fingertip to winter frostbite outside Dunmow's walls before marrying the old Vale Gate innkeeper's daughter after the war.");
        if (truthy(s.dm_tc_asked_peace)) out.push("He drinks with old road-watch sergeants to keep his taproom peaceful, enforces strict rules over his benches and stable lads, and sends restless off-duty riders downhill toward Kilnshore with a warning to behave.");
        if (truthy(s.dm_tc_asked_road)) out.push("He buys dawn table loaves from Jasper Briggs at the Corner Oven, sends thrown shoes and broken rims across the street to Gorm Taggart, and hears news off every wagon rolling in from Fold Crossing.");
        return out;
      },
      see: ["dunmow"]
    },

    {
      id: "maude_harker", category: "people", title: "Maude Harker",
      sub: "Proprietor of Cherry Tree House",
      role: "Parlor Mistress, Cherry Tree House (Dunmow)",
      tags: ["Dunmow", "Kilnshore", "Parlor"],
      aliases: ["Maude", "Harker", "Cherry Tree House", "Cherry Tree"],
      link: ["Maude Harker", "Maude"],
      unlock: "met_maude",
      body: function (s) {
        var out = ["Maude runs Cherry Tree House behind a high plank fence and an old cherry tree along Kilnshore's wall lane in [[dunmow|Dunmow]], open from dusk until dawn. A plump, sharp-eyed human woman in her early fifties with fair rosy skin, rich auburn hair pinned loose with carved wood and a small mole beside her upper lip, she wears a deep teal wool dress under a dark shawl with a heavy ring of brass keys tucked in her sash."];
        if (truthy(s.dm_ct_asked_war)) out.push("She worked Dunmow's garrison baggage kitchens during the Grey Rising thirty years back, saved her wages instead of spending them on camp sutlers, and bought the crooked wall-lane house ten years ago.");
        if (truthy(s.dm_ct_asked_rules)) out.push("She enforces strict house rules with a former barge hauler minding the door and pays Sabra Oakes twice a week in honest silver to tend her staff's health without gossip.");
        if (truthy(s.dm_ct_asked_side_door)) out.push("Larkridge regulars pay double to slip through her plain side gate behind the woodpile, while Niles Fisk passes her early word whenever the city watch plans a sweep along the shore.");
        return out;
      },
      see: ["dunmow"]
    },

    {
      id: "dallin_breck", category: "people", title: "Dallin Breck",
      sub: "Chief Teller of the Gilded Scales Exchange",
      role: "Chief Teller, Gilded Scales Exchange (Dunmow)",
      tags: ["Dunmow", "Castle Hill", "Gilded Scales"],
      aliases: ["Dallin", "Breck", "Gilded Scales Exchange", "Laurence Vernet"],
      link: ["Dallin Breck", "Dallin"],
      unlock: "met_dallin",
      body: function (s) {
        var out = ["Dallin serves as Chief Teller at the Gilded Scales Exchange across from Dunmow Hall on Castle Hill in [[dunmow|Dunmow]], handling Gilded Scales letters of credit and Contractor's Insignia seals from morning until dusk. A broad, compact dwarf man in his late forties with fair freckled skin, pale blue eyes and a thick copper beard braided into two tails, he wears a forest green vest over white sleeves and two silver rings on his right hand, missing the nail of his right thumb."];
        if (truthy(s.dm_ex_asked_hand)) out.push("He spent fifteen years running Gilded Scales bar-iron convoys out of Stenmark through Iron Gap until a shifted load pinned his hand in Dunmow's yard eight years ago; Gorm Taggart heaved the bars off, and Dallin repaid him by signing his city sponsorship slip and advancing his first coal credit.");
        if (truthy(s.dm_ex_asked_family)) out.push("He is the older cousin of Hilda Griggs at Rope & Crock Provisions, arguing affectionately with her every rest day over letting Loomgate neighbors run winter chalk tabs.");
        if (truthy(s.dm_ex_asked_trade)) out.push("Upstairs above his counter, Factor Laurence Vernet negotiates wholesale Vale grain, flax and wool against Stenmark iron moving through Iron Gap, while Dallin keeps the counting floor's weights and letters straight.");
        return out;
      },
      see: ["dunmow"]
    },

    {
      id: "eamon_balfour", category: "people", title: "Mayor Eamon Balfour",
      sub: "Mayor of Dunmow",
      role: "Mayor, Dunmow Hall (Dunmow)",
      tags: ["Dunmow", "Castle Hill", "House Gault"],
      aliases: ["Eamon", "Balfour", "Mayor Balfour", "Dunmow Hall"],
      link: ["Eamon Balfour", "Mayor Balfour", "Mayor Eamon Balfour", "Eamon"],
      unlock: "met_balfour",
      body: function (s) {
        var out = ["Eamon Balfour serves as Countess Avelina Gault's appointed Mayor of [[dunmow|Dunmow]], holding screened petitioner hours in his upstairs office at Dunmow Hall on Castle Hill. A heavy, weathered human man in his early sixties with iron-grey hair, a clipped grey-and-white beard and steady brown eyes, he wears a plain blue wool coat pinned with House Gault's brass chain of office and favors a stiff right hip."];
        if (truthy(s.dm_hl_asked_guild)) out.push("He came up through Dunmow's linen weavers' guild alongside Miriam Clough before serving as city treasurer under old Count Renald; Countess Avelina confirmed him as Mayor twelve years ago because he has no noble house of his own to favor.");
        if (truthy(s.dm_hl_asked_city)) out.push("He spends his days balancing north wall snowmelt drains, polite iron-tariff letters with Factor Laurence Vernet and competing petitions from Harwick and Hartwell envoys.");
        if (truthy(s.dm_hl_asked_castle)) out.push("He oversees city upkeep, public contracts and tax rolls inside Dunmow Hall while high noble disputes, treason and formal appeals cross the paving to Countess Avelina's court at Dunmow Castle.");
        return out;
      },
      see: ["dunmow", "house_gault"]
    },

    {
      id: "cordelia_fenner", category: "people", title: "Chief Magistrate Cordelia Fenner",
      sub: "Chief Magistrate of Dunmow Hall",
      role: "Chief Magistrate, Dunmow Hall (Dunmow)",
      tags: ["Dunmow", "Castle Hill", "House Gault"],
      aliases: ["Cordelia", "Fenner", "Magistrate Fenner", "Magistrates' Court"],
      link: ["Cordelia Fenner", "Magistrate Fenner", "Chief Magistrate Cordelia Fenner", "Chief Magistrate Fenner", "Cordelia"],
      unlock: "met_fenner",
      body: function (s) {
        var out = ["Cordelia Fenner presides over morning and midday sittings of the Magistrates' Court in Dunmow Hall in [[dunmow|Dunmow]], guarded by a bailiff at the public rail and armed Gault warders by the dock. A tall, straight-backed human woman in her late forties with warm brown skin, sharp eyes and thick black hair streaked white at the front in a braided crown roll, she wears a high-collared black wool robe trimmed in dark blue and holds a polished oak gavel beneath her left arm. She enforces two-witness filing rules and tests suspect deeds for charmed ink regardless of a petitioner's rank."];
        return out;
      },
      see: ["dunmow", "house_gault"]
    },

    {
      id: "esther_bramley", category: "people", title: "Canon Esther Bramley",
      sub: "Canon of the Minster of the True Sun",
      role: "Canon, Minster of the True Sun (Dunmow)",
      tags: ["Dunmow", "Castle Hill", "Faith"],
      aliases: ["Esther", "Bramley", "Canon Esther", "Canon Bramley", "Minster of the True Sun"],
      link: ["Esther Bramley", "Canon Esther", "Canon Esther Bramley", "Esther"],
      unlock: "met_esther",
      body: function (s) {
        var out = ["Esther Bramley serves as Canon of the Minster of the True Sun on Castle Hill in [[dunmow|Dunmow]], tending the Sun-Father's nave and the Saint Althea side shrine off the north aisle. A sturdy, square-jawed human woman in her early fifties with rich dark skin, calm brown eyes and greying black hair braided tight beneath a crisp white-and-gold linen veil, she wears a heavy white wool robe belted with a braided gold cord, a worn brass sunburst at her throat, and her sleeves pinned cleanly above her wrists. She offers daily healing rites for five coppers, waived when a purse is empty."];
        if (truthy(s.dm_mn_asked_war)) out.push("After the Grey Rising she spent fifteen years tending wounded Gault riders and displaced Reedmere families in field infirmaries and winter barns before Countess Avelina named her Canon fourteen years ago.");
        if (truthy(s.dm_mn_asked_kilnshore)) out.push("She turns Larkridge vanity donations into plain Loomgate linen and sends surplus bandages and winter broth kettles down to Kilnshore twice a week with [[sabra_oakes|Sabra Oakes]].");
        if (truthy(s.dm_mn_asked_cloister)) out.push("She administers high oaths for House Gault and the Magistrates' Court while maintaining a cool, candid truce with [[theron_selwyn|Prior Theron Selwyn]] in the Radiant Cloister next door.");
        return out;
      },
      see: ["dunmow", "sabra_oakes", "theron_selwyn"]
    },

    {
      id: "theron_selwyn", category: "people", title: "Prior Theron Selwyn",
      sub: "Prior of the Radiant Cloister",
      role: "Prior, Radiant Cloister (Dunmow)",
      tags: ["Dunmow", "Castle Hill", "Faith", "Order of Radiant Light"],
      aliases: ["Theron", "Selwyn", "Prior Theron", "Prior Selwyn", "Radiant Cloister"],
      link: ["Theron Selwyn", "Prior Theron", "Prior Theron Selwyn", "Theron"],
      unlock: "met_theron",
      body: function (s) {
        var out = ["Theron Selwyn has held the Radiant Cloister of the Order of Radiant Light on Castle Hill in [[dunmow|Dunmow]] for twenty years, receiving callers only in the outer parlor from morning through afternoon behind a brass bell and iron wicket. A tall, spare elf man appearing in his late thirties with pale olive skin, jaw-length black hair threaded with early silver and sharp amber eyes above gaunt cheeks, he wears an undyed white wool mantle fastened with a dark bronze pin showing Veyra's closed doorway before a rising sun."];
        if (truthy(s.dm_cl_asked_order)) out.push("He maintains the Vale's burial rolls and coordinates Veyra's boundary ward renewals across an overstretched network of rural parishes with too few sworn novices.");
        if (truthy(s.dm_cl_asked_minster)) out.push("He respects [[esther_bramley|Canon Esther Bramley]]'s discipline with the living, yet holds the Cloister's walls high because he believes mainstream parish priests forget what stirs in old ground when burial wards fail.");
        if (truthy(s.dm_cl_asked_langston)) out.push("After Mayor Tanya Anathram's report from Langston, he dispatched Edric Merrow and his last two spare novices south, carrying rigid guilt over leaving Solaine alone at that temple so long.");
        else if (truthy(s.dm_cl_asked_parishes)) out.push("He worries quietly over solitary keepers left unassisted at outlying southern Vale temples while his petitions for fresh novices go unanswered.");
        return out;
      },
      see: ["dunmow", "esther_bramley"]
    },

    {
      id: "beric_weyland", category: "people", title: "Captain Beric Weyland",
      sub: "Captain of the Outer Gate, Dunmow Castle",
      role: "Gate Captain, Dunmow Castle (Dunmow)",
      tags: ["Dunmow", "Castle Hill", "House Gault"],
      aliases: ["Beric", "Weyland", "Captain Weyland", "Dunmow Castle"],
      link: ["Beric Weyland", "Captain Weyland", "Captain Beric Weyland", "Beric"],
      unlock: "met_weyland",
      body: function (s) {
        var out = ["Beric Weyland holds the outer gatehouse of Dunmow Castle on Castle Hill in [[dunmow|Dunmow]], enforcing the cut threshold line and paying out Western Vale bounties from the coffer beneath the watch-box bench. A broad, weathered human knight-captain in his late forties with sun-browned skin, a short greying dark beard, steady dark eyes and a pale nick across his left cheekbone, he wears House Gault's blue surcoat with the golden horse, gilded spurs and a leather dispatch case at his side."];
        if (truthy(s.dm_cs_asked_access)) out.push("He bars anyone past the gatehouse groove without a castle writ, noble crest or direct summons, routing city business and formal appeals to [[eamon_balfour|Mayor Eamon Balfour]] and Dunmow Hall across the paving.");
        if (truthy(s.dm_cs_asked_garrison)) out.push("A twenty-year veteran of House Gault's household horse, he earned the scar on his cheekbone chasing raiders out of Iron Gap ten winters ago and oversees the capital's remounts and dispatch riders.");
        if (truthy(s.dm_cs_asked_border)) out.push("With Gault riders stretched across Carrowmark, Dennholt and Iron Gap escort duties, he relies on the watch-box wanted board to pay independent Insignia holders to clear road thieves and beasts.");
        return out;
      },
      see: ["dunmow", "house_gault", "eamon_balfour"]
    },

    {
      id: "reedmere", category: "places", title: "Reedmere",
      sub: "A flax and clay village on Azure Lake",
      tags: ["Reedmere", "Western Vale"],
      aliases: ["Reedmere", "The Clay Landing", "The Gathering Hall", "Gathering Hall", "clay pits", "flax"],
      link: ["Reedmere"],
      unlock: function (s) { return truthy(s.rm_seen); },
      body: function (s) {
        var out = [
          "A large village on one long, straight street, which runs down from the flax fields to Azure Lake. Its brick houses are all the same and look about the same age. A long barn stands halfway down beside the village pump, and the inn is at the top of the hill. In autumn the flax rots in ponds by the lake, and you can smell the village before you see it."
        ];
        if (truthy(s.rm_landing_seen)) out.push("The Clay Landing is the shore at the bottom of the street, where clay is dug out of the bank and loaded onto barges at a wooden pier. The flax ponds are farther along. You can fish from the pier, but the water isn't fit to drink.");
        if (truthy(s.rm_market_seen)) out.push("Reedmere Market is held around the pump in front of the barn, on every day but the rest day. The villagers sell flax, clay and fish from their own kitchen tables, and everything else is sold off the backs of carts. Flax and clay are cheap here all year.");
        if (truthy(s.met_ysanne)) out.push("The long barn by the pump is the Gathering Hall, where the village beats its flax. The village head, [[ysanne_rushby|Ysanne Rushby]], works at a bench in the middle of it, and the notice board is just inside the doors. It is open from morning until late afternoon, except on the rest day and in dangerous weather.");
        if (truthy(s.met_dorrit)) out.push("The Dry Step is the inn at the top of the street, run by [[dorrit_pottle|Dorrit Pottle]]. It has beds, fish stew, honey beer and a stable yard, and it's open at every hour. In a bad storm half the street comes up the hill to sit in it.");
        if (truthy(s.rm_ds_asked_step)) out.push("The inn's big stone doorstep is all that's left of the inn before it. The lake flooded the lower end of the old village some springs, but it never reached the step, so everybody slept at the inn until the water went down.");
        if (truthy(s.rm_ds_asked_pot)) out.push("The old count burned the village himself in the war, with magic, so the Emperor's army would find no roof or food there. He gave everybody two days to pack and found them beds in Dunmow. He was killed that spring, but his people paid for every house.");
        if (truthy(s.rm_ds_asked_roof)) out.push("When the villagers came home, half the people at the inn's tables were soldiers from Dunmow who had been promised houses here. The two sides wouldn't talk to each other at first.");
        if (truthy(s.rm_cl_asked_pits)) out.push("Nine old clay pits have flooded and are part of the lake now. The good clay lies so low that every pit has to be pumped while it's dug, and once the clay runs out, the lake takes it.");
        if (truthy(s.rm_cl_asked_father)) out.push("After the war, soldiers from Dunmow were promised houses here and work in the clay pits, and they got both. The clay has been getting worse ever since, and it pays less.");
        return out;
      },
      see: ["western_vale", "house_gault", "oatcroft", "millstow", "ysanne_rushby", "emeric_maddern", "tobiah_loomis", "dorrit_pottle", "perpetua_pottle"]
    },

    {
      id: "dorrit_pottle", category: "people", title: "Dorrit Pottle",
      sub: "Innkeeper of the Dry Step",
      role: "Innkeeper, The Dry Step (Reedmere)",
      tags: ["Reedmere"],
      aliases: ["Dorrit", "Pottle", "innkeeper", "Dry Step"],
      link: ["Dorrit Pottle", "Dorrit"],
      unlock: "met_dorrit",
      body: function (s) {
        var out = [
          "The innkeeper of the [[reedmere|Dry Step]] in Reedmere, a very tall, wide-shouldered tiefling woman in her early twenties, with violet skin, a round face, small horns that curl close to her head and a thick black braid. She is so quiet that people have to ask her to say things twice. She apologizes first, and then asks if everything is all right."
        ];
        if (truthy(s.rm_ds_had_stew)) out.push("Her fish stew is very good. She doesn't know what to do when somebody tells her so.");
        if (truthy(s.rm_ds_asked_inn)) out.push("[[perpetua_pottle|Perpetua]] gave her the keys at breakfast one day and told everybody she'd retired. Dorrit has cooked there since she could see over the table, but she finds it hard to tell people no.");
        if (truthy(s.rm_ds_asked_step)) out.push("She has a list of where everybody would sleep if the lake ever came up the hill. She can fit in two hundred and twelve people, and worries about the other six hundred.");
        if (truthy(s.rm_ds_asked_chair)) out.push("She lets Perpetua go on telling her what to do, because the old woman ran the inn for forty-six years and Dorrit doesn't want her to feel useless.");
        if (truthy(s.rm_ds_asked_proud)) out.push("Her mother cooked at the inn and her father dug clay. They both died of a fever within a week when she was six, and Perpetua brought her up.");
        return out;
      },
      see: ["reedmere", "perpetua_pottle"]
    },

    {
      id: "perpetua_pottle", category: "people", title: "Perpetua Pottle",
      sub: "Retired innkeeper, by her own account",
      role: "Former innkeeper, The Dry Step (Reedmere)",
      tags: ["Reedmere"],
      aliases: ["Perpetua", "Pottle", "Dry Step"],
      link: ["Perpetua Pottle", "Perpetua"],
      unlock: "met_perpetua",
      body: function (s) {
        var out = [
          "An old halfling woman who sits by the fire at the [[reedmere|Dry Step]] in Reedmere, tiny and round, with a red shawl and a cloud of white curls. She is loud, kind and bossy, and wants to know if everybody has eaten. She gave the inn to [[dorrit_pottle|Dorrit Pottle]] and says she has retired."
        ];
        if (truthy(s.rm_ds_asked_pot)) out.push("When the village was emptied in the war, she took her pots and left her clothes behind. She was given a lady's bedroom in Dunmow, stood it for six days, and then went and cooked in the castle kitchen for the rest of the winter.");
        if (truthy(s.rm_ds_asked_roof)) out.push("She served supper in the new inn before it had a roof. The villagers and the soldiers from Dunmow wouldn't talk to each other, so she gave them one spoon between two. There were three weddings by the next summer.");
        if (truthy(s.rm_ds_asked_proud)) out.push("She never had children of her own. She took Dorrit in at six years old, when her parents died, and nobody ever came to ask for her. She thinks Dorrit's stew is better than hers ever was, and hasn't told her.");
        return out;
      },
      see: ["reedmere", "dorrit_pottle"]
    },

    {
      id: "ysanne_rushby", category: "people", title: "Ysanne Rushby",
      sub: "Village head of Reedmere",
      role: "Village head (Reedmere)",
      tags: ["Reedmere"],
      aliases: ["Ysanne", "Rushby", "village head"],
      link: ["Ysanne Rushby", "Ysanne"],
      unlock: "met_ysanne",
      body: function (s) {
        var out = [
          "The village head of [[reedmere|Reedmere]], a tall, lean elf with weathered brown skin, cropped black hair going silver and boots up to her thighs. She works at a bench in the Gathering Hall with everybody else, gives short, plain orders, and hands something to hold to anyone who comes to argue."
        ];
        if (truthy(s.rm_fh_asked_night)) out.push("She only needs four hours of sleep, so she bakes through the rest of the night and leaves the loaves on people's doorsteps without saying who they're from. The bread is terrible.");
        if (truthy(s.rm_fh_asked_desk)) out.push("She keeps her desk at home. If she sat at it, she says, people would bring her paper.");
        if (truthy(s.rm_fh_asked_long)) out.push("She has been village head since before [[emeric_maddern|Emeric Maddern]] was born, and he is nearly seventy. She forgets how fast people grow old. Last spring she knocked at the Loomis house to ask an old neighbor about a ladder, and remembered too late that he'd been dead three years.");
        return out;
      },
      see: ["reedmere", "emeric_maddern", "tobiah_loomis"]
    },

    {
      id: "emeric_maddern", category: "people", title: "Emeric Maddern",
      sub: "Flax grower in Reedmere",
      role: "Flax grower, Reedmere",
      tags: ["Reedmere"],
      aliases: ["Emeric", "Maddern"],
      link: ["Emeric Maddern", "Emeric"],
      unlock: "met_ysanne",
      body: function (s) {
        var out = [
          "A flax grower in [[reedmere|Reedmere]], a tall, thin human man of nearly seventy who stands very straight, with a trimmed white beard and a good blue coat buttoned up to his neck. He is formal and polite to everybody, and more polite the angrier he gets. He sorts finished flax at a table by the doors of the Gathering Hall."
        ];
        if (truthy(s.rm_fh_asked_cart)) out.push("He lends his cart to anybody who needs it. His wife used to ask people in when they brought it back. Since she died he still cooks for two, and he had come to think that people didn't care for him.");
        if (truthy(s.rm_fh_asked_coat)) out.push("His daughter chose the coat and told him to wear it every day. He once saved a bottle of wine from his wedding until it turned to vinegar, and he promised his wife he'd drink the next one while it was good.");
        if (truthy(s.rm_fh_asked_horse)) out.push("His first grandchild is on the way, and he is carving it a wooden horse. It looks like a dog. He was cold to his daughter's husband at first, and has never found the right moment to tell him he was wrong.");
        return out;
      },
      see: ["reedmere", "ysanne_rushby", "tobiah_loomis"]
    },

    {
      id: "tobiah_loomis", category: "people", title: "Tobiah Loomis",
      sub: "Clay digger who speaks for the others",
      role: "Clay digger, Reedmere",
      tags: ["Reedmere"],
      aliases: ["Tobiah", "Loomis", "digger", "Clay Landing"],
      link: ["Tobiah Loomis", "Tobiah"],
      unlock: "met_tobiah",
      body: function (s) {
        var out = [
          "A clay digger at the [[reedmere|Clay Landing]] in Reedmere, a thickset human man in his late twenties with dark brown skin, a shaved head, a short black beard and a very loud voice. He is warm and impatient, starts sentences he doesn't finish, and talks for the other diggers when something needs saying."
        ];
        if (truthy(s.rm_cl_asked_father)) out.push("His father was a soldier from Dunmow who was given a house and work in the pits after the war. He died four years ago, still digging. Tobiah is angry about it and can't think of anybody to be angry with.");
        if (truthy(s.met_ysanne)) out.push("His two small boys kicked the block out from under [[emeric_maddern|Emeric Maddern]]'s cart at the top of the hill and rode it all the way down the street into the reeds. Nobody was hurt, but it broke a wheel, and Tobiah has promised to mend it.");
        if (truthy(s.rm_cl_asked_boys)) out.push("He has two sons, six and four. The older one wants to dig, and Tobiah has promised him there'll still be clay when he's grown up.");
        return out;
      },
      see: ["reedmere", "emeric_maddern", "ysanne_rushby"]
    },

    {
      id: "garrick_tench", category: "people", title: "Garrick Tench",
      sub: "Landlord of the Upturned Skiff",
      role: "Landlord, The Upturned Skiff (Oatcroft)",
      tags: ["Oatcroft"],
      aliases: ["Garrick", "Tench", "alehouse", "Upturned Skiff"],
      link: ["Garrick Tench", "Garrick"],
      unlock: "met_garrick",
      body: function (s) {
        var out = [
          "The landlord of the [[oatcroft|Upturned Skiff]] in Oatcroft, a very large half-orc man of about forty with small, worried eyes, a soft face, and two fingers missing from his left hand. He is kind and answers questions honestly. He always warns people about the low beam inside his door a moment too late."
        ];
        if (truthy(s.oc_us_asked_boat)) out.push("He fished for eleven years, until a pleasure boat from one of the villas ran into his skiff and sank it. He lost the fingers in the same accident. The owner, a lord, sent him two silver marks for a boat worth about sixty. He and his wife sold his nets and opened the alehouse, with the sunk skiff over the door.");
        if (truthy(s.oc_us_asked_villas)) out.push("A villa owner wants to buy the alehouse and knock it down for a boathouse. Garrick has refused, but the man keeps writing and offers more each time.");
        if (truthy(s.oc_us_asked_winter)) out.push("Asked what people do for money in the winter, he said some of them go out at night. Then a fisherman turned round to look at him, and he wouldn't say any more.");
        return out;
      },
      see: ["oatcroft"]
    },

    {
      id: "tilda_oatcroft", category: "people", title: "Tilda",
      sub: "Dickon's mother, of Oatcroft",
      role: "Villager (Oatcroft)",
      tags: ["Oatcroft"],
      aliases: ["Tilda", "Dickon"],
      link: ["Tilda"],
      unlock: "met_tilda",
      body: function (s) {
        var out = [
          "A thin, strong human woman of about forty-five who drinks at the fishermen's table in the [[oatcroft|Upturned Skiff]], with her hair tied up in a red cloth and small white scars on her knuckles. She is blunt and serious. Her son Dickon works in the kitchen of the Blue Heron.",
          "Her father tied up his boat at the landing beside the Lisle house until [[honora_lisle|Honora Lisle's]] grandfather closed it off for a lawn. He had to sell the boat, and the family went hungry for two winters."
        ];
        if (s.oc_us_tilda_answer === "admitted") out.push("You told her that Honora admits what was done to them. She said it was the first time she'd heard of a Lisle admitting it.");
        if (s.oc_us_tilda_answer === "posts") out.push("She says only the planks of the old landing rotted. The oak posts are still sound, and she doesn't think Honora knows.");
        if (s.oc_us_tilda_answer === "ask") out.push("You told her to go and talk to Honora herself. She said she would think about it.");
        return out;
      },
      see: ["oatcroft", "honora_lisle"]
    },

    {
      id: "honora_lisle", category: "people", title: "Honora Lisle",
      sub: "Innkeeper of the Blue Heron",
      role: "Innkeeper, The Blue Heron (Oatcroft)",
      tags: ["Oatcroft", "Lodging"],
      aliases: ["Honora", "Lisle", "innkeeper", "Blue Heron"],
      link: ["Honora Lisle", "Honora"],
      unlock: "met_honora",
      body: function (s) {
        var out = [
          "The innkeeper of the [[oatcroft|Blue Heron]] in Oatcroft, a tall, straight-backed human woman of about fifty with grey in her brown hair, in a very good dress that is ten years old and carefully looked after. She was raised as a lady in the house she now runs as an inn. She is formal and exact, and takes jokes at face value."
        ];
        if (truthy(s.oc_bh_asked_pictures)) out.push("Her father died owing four hundred crowns. Selling the pictures, the silver, the carriage and the horses raised three hundred and ten, so fifteen years ago she began letting the bedrooms to pay the rest. She made the last payment six years ago. One of the pictures was of her mother, and she was never able to buy it back.");
        if (truthy(s.oc_bh_asked_guests)) out.push("She says people come to Oatcroft in summer for connections, because a chance meeting on the shore can save a year of waiting to be heard in Dunmow. The well-established families rent villas. Those hoping to be known stay with her.");
        if (truthy(s.oc_bh_asked_lady)) out.push("Her grandfather railed off one of the village's boat landings to make a lawn. She took the railing down when she opened the inn, but the landing had rotted away and she can't afford to build another. The village still blames her family. Her kitchen boy, Dickon, is the grandson of a fisherman who had to sell his boat because of it.");
        if (truthy(s.oc_bh_asked_countess)) out.push("The Countess dines at the inn once each summer. Her guards search the house and the cellar an hour ahead, and she pays for their meals as well as her own.");
        if (truthy(s.oc_bh_asked_winter)) out.push("The inn lives through the winter on what it earned in the summer. Its cellar has a door of its own onto the lake and room for sixty barrels. She has four, and would like to meet an honest wine merchant who needs dry storage.");
        return out;
      },
      see: ["oatcroft", "house_gault"]
    },

    // The Empty Chair (dunmow/oatcroft/the_empty_chair.txt): the people at Lady Constance's table.
    {
      id: "constance_amory", category: "people", title: "Lady Constance Amory",
      sub: "Owner of the fourth villa at Oatcroft",
      role: "Noblewoman (Oatcroft)",
      tags: ["Oatcroft"],
      aliases: ["Constance", "Amory", "fourth villa"],
      link: ["Lady Constance Amory", "Lady Constance", "Constance"],
      unlock: "met_constance_amory",
      body: function (s) {
        var out = ["The owner of the fourth villa along the lakefront at [[oatcroft|Oatcroft]]. She has never sat down to dinner with thirteen at the table since the night her husband was lost on the lake, nineteen years ago. When Honora Lisle had to sell her father's pictures, Lady Constance was the only neighbor who came to call."];
        if (truthy(s.met_jessamy_lorimer)) out.push("A small, very upright old human woman with white hair pinned up with combs, and grey, clouded eyes. She was born in the house, and she sang in all the great houses of the Vale when she was twenty. She can steady every candle in a room with a turn of her wrist.");
        if (s.oc_ec_ending === "read_out") out.push("She has been losing her sight for two years and hid it from everybody. Her nephew tried to have her sign the house away, and told her that the paper was for the roof. You read it out in front of the whole table, and she tore it up. There's a chair for you at her table in spring, summer and autumn, at dusk.");
        if (s.oc_ec_ending === "owned_up") out.push("Her nephew tried to have her sign the house away, and told her that the paper was for the roof. You made him tell her the truth himself, and they burned the paper together. There's a chair for you at her table in spring, summer and autumn, at dusk.");
        if (s.oc_ec_ending === "wrong_name") out.push("She signed the house away without knowing it. You signed as Felix Drury, so the paper was worthless, and she still knows nothing about it. There's a chair for Master Drury at her table in spring, summer and autumn, at dusk.");
        if ((s.oc_ec_ending === "lost" || s.oc_ec_ending === "sold") && truthy(s.oc_ec_honora_told)) out.push("She has lost the house, and lives in two rooms over a shop in Dunmow. She tells people that it's only until the roof is finished.");
        return out;
      },
      see: ["oatcroft", "wilmot_oatcroft", "peregrine_amory", "rosalind_harcourt", "jessamy_lorimer", "honora_lisle"]
    },

    {
      id: "wilmot_oatcroft", category: "people", title: "Wilmot",
      sub: "Steward to Lady Constance Amory",
      role: "Steward (Oatcroft)",
      tags: ["Oatcroft"],
      aliases: ["Wilmot", "steward"],
      link: ["Wilmot"],
      unlock: "met_wilmot",
      body: function (s) {
        var out = ["Steward to [[constance_amory|Lady Constance Amory]] at [[oatcroft|Oatcroft]], a thin human man close to sixty with light brown skin and a long, mournful face. When a guest dropped out of a dinner for fourteen, he went looking for somebody to take the empty chair."];
        if (s.oc_ec_prep === "lady" || s.oc_ec_ending === "wrong_name") out.push("He has worked for her for twenty-six years.");
        if (truthy(s.oc_ec_told_debt)) out.push("He writes all of her letters now, and she only signs them.");
        if ((s.oc_ec_ending === "lost" || s.oc_ec_ending === "sold") && truthy(s.oc_ec_honora_told)) out.push("He lost his place when she lost the house.");
        return out;
      },
      see: ["oatcroft", "constance_amory"]
    },

    {
      id: "peregrine_amory", category: "people", title: "Peregrine Amory",
      sub: "Lady Constance's nephew",
      role: "Nobleman (Oatcroft)",
      tags: ["Oatcroft"],
      aliases: ["Peregrine", "Amory"],
      link: ["Peregrine Amory", "Peregrine"],
      unlock: "met_peregrine_amory",
      body: function (s) {
        var out = ["The nephew of [[constance_amory|Lady Constance Amory]], and all the family she's got."];
        if (truthy(s.met_jessamy_lorimer)) out.push("A human man of about thirty with fair skin, sandy hair and a round, friendly face. He greeted you as his old friend Felix Drury, and he had never met Felix Drury in his life.");
        if (truthy(s.oc_ec_told_debt)) out.push("He tried to borrow two hundred crowns from Lady Harcourt, and half of Dunmow has refused him. He went to [[jessamy_lorimer|Jessamy Lorimer]] instead.");
        if (s.oc_ec_ending === "owned_up") out.push("He owed six hundred crowns, mostly from cards. He told his aunt the truth himself, sold his horses, his boat and his house, and came to live with her at Oatcroft.");
        return out;
      },
      see: ["oatcroft", "constance_amory", "jessamy_lorimer"]
    },

    {
      id: "rosalind_harcourt", category: "people", title: "Lady Rosalind Harcourt",
      sub: "Lady Constance's neighbor at Oatcroft",
      role: "Noblewoman (Oatcroft)",
      tags: ["Oatcroft"],
      aliases: ["Rosalind", "Harcourt", "Lady Harcourt"],
      link: ["Lady Harcourt", "Lady Rosalind Harcourt", "Lady Rosalind", "Rosalind Harcourt", "Rosalind"],
      unlock: "met_rosalind_harcourt",
      body: function (s) {
        var out = ["She has the villa next door to [[constance_amory|Lady Constance Amory]] at [[oatcroft|Oatcroft]], and she asks a lot of questions."];
        if (truthy(s.met_jessamy_lorimer)) out.push("A human woman of sixty or so with dark brown skin, a heavy silver braid and a ring on nearly every finger.");
        if (truthy(s.oc_ec_told_debt)) out.push("Lady Constance used to write to her every week. Now she talks about her garden whenever Lady Harcourt asks what's wrong.");
        if (s.oc_ec_ending === "read_out") out.push("She read the paper out to her friend by the light of one of her rings, twice. She goes over in the mornings to read her the letters.");
        return out;
      },
      see: ["oatcroft", "constance_amory"]
    },

    {
      id: "jessamy_lorimer", category: "people", title: "Jessamy Lorimer",
      sub: "Moneylender",
      role: "Moneylender",
      tags: ["Oatcroft", "Dunmow"],
      aliases: ["Jessamy", "Lorimer", "moneylender"],
      link: ["Jessamy Lorimer", "Jessamy"],
      unlock: "met_jessamy_lorimer",
      body: function (s) {
        var out = ["A half-elf woman of about forty with brown skin, green eyes and black hair cut level with her jaw. She paid Felix Drury three gold crowns to witness a paper at [[constance_amory|Lady Constance Amory's]] dinner. She says that one false name makes a whole paper worthless."];
        if (truthy(s.oc_ec_told_debt)) out.push("She lends money to people that nobody else will lend to, and [[peregrine_amory|Peregrine Amory]] is one of them.");
        if (s.oc_ec_ending === "read_out" || s.oc_ec_ending === "owned_up") out.push("He owes her six hundred crowns. She meant to be paid with his aunt's house.");
        return out;
      },
      see: ["oatcroft", "peregrine_amory"]
    },

    {
      id: "colm_wetherby", category: "people", title: "Colm Wetherby",
      sub: "Village head of Caldby",
      role: "Village Head, The Gathering Hall (Caldby)",
      tags: ["Caldby", "Harwick"],
      aliases: ["Colm", "Wetherby", "village head", "pasture chart"],
      link: ["Colm Wetherby", "Colm"],
      unlock: "met_cb_head",
      body: function (s) {
        var out = [
          "The village head of [[caldby|Caldby]], a stocky, broad human man in his late fifties with rough greying hair, steady hazel eyes, a plain sheepskin waistcoat over coarse grey wool, and a carved horn whistle hanging on a cord at his collar. Plain-spoken and stubborn, he works from the front trestle table in the Gathering Hall beside Caldby's charcoal pasture chart."
        ];
        if (truthy(s.cb_gh_asked_pasture)) {
          out.push("He says Caldby's flocks have grazed the high pasture above the village by custom for four generations, though Viscount Reyner's parchment claims those slopes for Harwick. Every muster season, Harwick's quartermasters demand hill carts and pack mules right during shearing, and the bailiff threatens to cap flock numbers on the ridge if the village holds back its beasts. Without a manor lord like [[addercombe|Addercombe]] has, the village relies on the notched pasture chart as its proof.");
        }
        if (truthy(s.cb_gh_asked_woods)) {
          out.push("He values the Azure Lake timberline for the straight ash staves it sends to [[esthorpe|Esthorpe]]'s bowyers and the charcoal mounds that bring steady silver from Harwick, even though boar and grey wolves test the outer folds after first frost whenever Harwick's muster pulls young shepherds off the ridge.");
        }
        if (truthy(s.cb_gh_asked_self)) {
          out.push("After thirty years working his family's flocks on the ridge, he walked down to Harwick in late autumn sleet five winters ago and sat on the gatehouse steps until the bailiff released six requisitioned pack mules needed to haul winter salt before lambing. The village householders put him in the village head's chair the next spring and would not take no for an answer.");
        }
        return out;
      },
      see: ["caldby", "dagna_copperpot", "addercombe"]
    },

    {
      id: "dagna_copperpot", category: "people", title: "Dagna Copperpot",
      sub: "Innkeeper of The Bellwether",
      role: "Innkeeper, The Bellwether (Caldby)",
      tags: ["Caldby", "Harwick", "Lodging"],
      aliases: ["Dagna", "Copperpot", "dwarf", "innkeeper", "Bellwether"],
      link: ["Dagna Copperpot", "Dagna"],
      unlock: "met_dagna",
      body: function (s) {
        var out = [
          "The stout, broad-shouldered dwarf innkeeper of The [[caldby|Bellwether]] in her late sixties, with ruddy, weathered cheeks, keen brown eyes, grey and dark hair braided tight and pinned with a bone comb, a heavy wool vest over a coarse apron, and a slight limp from an old leg injury."
        ];
        if (truthy(s.cb_bw_asked_village)) {
          out.push("She says Caldby's trade stays steady between raw fleece for Harwick's looms, straight ash staves for [[esthorpe|Esthorpe]]'s bowyers, and charcoal off the wood-edge, with trouble flaring every muster season when Harwick's quartermasters demand carts and pack mules at the same time shepherds need them for the high pasture.");
        }
        if (truthy(s.cb_bw_asked_self)) {
          out.push("She spent thirty years driving pack-mule trains off the southern quarry roads into Harwick's yards until an early-winter rockslide pinned her leg against a boulder and ended her days climbing loose mountain rock. She bought the stone crossroads house so the road would come to her instead, noting that her younger sister runs a drovers' house over east in [[oxworth|Oxworth]].");
        }
        if (truthy(s.cb_bw_asked_bell)) {
          out.push("The brass sheep-bell hung over her lintel came off an old lead ram that guided forty ewes down off the high pasture through an autumn whiteout ten years ago. Whenever mountain fog or snow shuts the village down at dusk, she steps under the eaves and gives the clapper three slow pulls to guide carters and shepherds in toward the hearth.");
        }
        if (truthy(s.cb_bw_asked_sigrin)) {
          out.push("She is the older sister of [[sigrin_copperpot|Sigrin Copperpot]], who left the quarry roads twenty years ago with her husband to open The Yoke & Horn in [[oxworth|Oxworth]]. Dagna jokes that the two of them hold down opposite ends of the hill road and insists Caldby mutton still beats Hartwell beef.");
        }
        return out;
      },
      see: ["caldby", "colm_wetherby", "sigrin_copperpot"]
    },

    {
      id: "ewan_hurst", category: "people", title: "Ewan Hurst",
      sub: "Hill shepherd of Caldby's west slope",
      role: "Shepherd, Caldby",
      tags: ["Caldby", "Harwick"],
      aliases: ["Ewan", "Hurst", "west fold"],
      link: ["Ewan Hurst", "Ewan"],
      unlock: "met_ewan_hurst",
      body: function (s) {
        var out = [
          "A weathered human hill shepherd in his late fifties living in [[caldby|Caldby]], wearing a thick grey wool coat and walking with an oak stick after a mule kick left his left knee splinted. Plainspoken and stubborn, he tends sixty breeding ewes shared with three neighbor households whose sons were called up by Harwick's levy."
        ];
        if (s.cb_hf_ending === "deterred" || s.cb_hf_ending === "both_saved") {
          out.push("After you stood the west slope fold and brought both [[nolan_hurst|Nolan]] and [[lyle_hurst|Lyle]] back unharmed, he paid the pooled five silver marks and met his Harwick wool advance on time.");
        } else if (s.cb_hf_ending === "one_lost") {
          out.push("Though you saved the shared flock on the west slope, losing one of his sons left him grey and hollowed out; he paid three silver marks out of what remained after the grave.");
        } else if (s.cb_hf_ending === "both_lost") {
          out.push("After both his sons died holding the west slope fold, he paid two silver marks for the saved ewes and went quiet." + (Number(s.campaign_day) >= (Number(s.cb_hf_done_day) || 0) + 3 ? " Three days later he sold his surviving flock to neighbors and left Caldby for a cousin's cottage down the Harwick road." : ""));
        } else if (s.cb_hf_ending === "fold_lost") {
          out.push("After wolves tore through half the breeding ewes on the west slope, he defaulted on his Harwick wool advance and lost his ridge pasture share.");
        }
        return out;
      },
      see: ["caldby", "nolan_hurst", "lyle_hurst", "colm_wetherby"]
    },

    {
      id: "nolan_hurst", category: "people", title: "Nolan Hurst",
      sub: "Elder son of Ewan Hurst",
      role: "Shepherd, Caldby",
      tags: ["Caldby", "Harwick"],
      aliases: ["Nolan", "Hurst"],
      link: ["Nolan Hurst", "Nolan"],
      unlock: "met_nolan_hurst",
      body: function (s) {
        var out = [
          "The elder son of [[ewan_hurst|Ewan Hurst]] in [[caldby|Caldby]], a stocky, proud young human man in his early twenties with heavy dark brows, a stubbled jaw, and a rough ash spear."
        ];
        if (truthy(s.cb_hf_prep_colm)) {
          out.push("Harwick's quartermaster put his name on the next levy roll after Ewan refused to surrender his best pack mule.");
        }
        if (truthy(s.cb_hf_knows_bait)) {
          out.push("Hoping to kill the pack leader alone and prove the ridge needed him, he secretly dragged a stillborn lamb outside the west fold gap, drawing four wolves led by a massive scarred grey alpha.");
        }
        if (s.cb_hf_ending === "deterred" || s.cb_hf_ending === "both_saved") {
          out.push("He came back off the west slope whole alongside [[lyle_hurst|Lyle]], and [[colm_wetherby|Colm Wetherby]] used the intact four-family flock counts to push his Harwick levy slip back a season." + (truthy(s.cb_hf_nolan_secret_kept) ? " Grateful that you kept his baited lamb quiet from his father, he gave you two sacks of his own clipped wool." : ""));
        } else if (s.cb_hf_ending === "one_lost" && !truthy(s.cb_hf_nolan_alive)) {
          out.push("He fell beside the broken west hurdle defending the shared ewes against the wolf pack.");
        } else if (s.cb_hf_ending === "one_lost" && truthy(s.cb_hf_nolan_alive)) {
          out.push("After his younger brother [[lyle_hurst|Lyle]] died beside the stone wall, the loud pride drained out of him for good.");
        } else if (s.cb_hf_ending === "both_lost") {
          out.push("He fell beside the west fold gap holding off the wolf pack alongside his brother.");
        } else if (s.cb_hf_ending === "fold_lost") {
          out.push(truthy(s.cb_hf_nolan_abandoned) ? "After charging alone into the dark gap, he died trying to hold off the wolf pack." : "He survived the broken fold, though the loss of half the breeding ewes left him grim and silent.");
        }
        return out;
      },
      see: ["caldby", "ewan_hurst", "lyle_hurst", "colm_wetherby"]
    },

    {
      id: "lyle_hurst", category: "people", title: "Lyle Hurst",
      sub: "Younger son of Ewan Hurst",
      role: "Shepherd, Caldby",
      tags: ["Caldby", "Harwick"],
      aliases: ["Lyle", "Hurst"],
      link: ["Lyle Hurst", "Lyle"],
      unlock: "met_lyle_hurst",
      body: function (s) {
        var out = [
          "The younger son of [[ewan_hurst|Ewan Hurst]] in [[caldby|Caldby]], a lean, freckled seventeen-year-old human youth carrying a braided leather cord sling. Quieter and more observant than his older brother [[nolan_hurst|Nolan]], he followed Nolan up to the west fold rather than let him face the dark alone."
        ];
        if (s.cb_hf_ending === "deterred" || s.cb_hf_ending === "both_saved") {
          out.push("He walked back into Caldby unharmed beside Nolan after the fold held through the night.");
        } else if (s.cb_hf_ending === "one_lost" && !truthy(s.cb_hf_lyle_alive)) {
          out.push("He died beside the stone wall when a flanking wolf broke past the west fold gap.");
        } else if (s.cb_hf_ending === "one_lost" && truthy(s.cb_hf_lyle_alive)) {
          out.push("After Nolan fell by the broken hurdle, Lyle set down his sling, took up his brother's iron spearhead, and grew hard overnight.");
        } else if (s.cb_hf_ending === "both_lost") {
          out.push("He died beside the stone wall during the night wolf attack on the west slope fold.");
        } else if (s.cb_hf_ending === "fold_lost") {
          out.push("He made it down from the broken west fold alive, shaken by the slaughter of the shared flock.");
        }
        return out;
      },
      see: ["caldby", "ewan_hurst", "nolan_hurst"]
    },

    /* ------------------------------------------------------------------ HARWICK (the town) */

    {
      id: "harwick", category: "places", title: "Harwick",
      sub: "A walled wool and leather town, seat of the Viscounty of Harwick",
      tags: ["Harwick", "Western Vale", "Lodging"],
      aliases: ["Harwick", "Harwick Castle", "The Grey Ram", "Grey Ram", "Harwick Hall", "Harwick Market", "Prowse's General Store", "Thwaite's Forge"],
      link: ["Harwick", "Grey Ram", "Harwick Hall", "Harwick Market", "Prowse's General Store", "Thwaite's Forge", "Harwick Castle", "old arena"],
      unlock: function (s) { return truthy(s.hk_seen) || truthy(s.hk_arrival_seen); },
      body: function (s) {
        var out = [
          "A walled town on rising ground in the Western Vale, seat of the Viscounty of Harwick under House Reyner. Its main street climbs from the road gate between low houses of timber and grey stone, past working yards where hides dry on frames and fleece waits in bales for the wool wagons, to an arch in the upper wall. Above it all, on a crag of its own, stands Harwick Castle: old, scarred by sieges, and patched in newer stone wherever its lord could afford it.",
          "Harwick is poorer than Hartwell and prouder of it. It lives on wool, leather, and the levy, and the smell of the tan pits reaches the gate."
        ];
        if (truthy(s.hk_gr_seen)) {
          if (truthy(s.met_elspeth)) {
            out.push("The Grey Ram is a long, low inn just inside the road gate, run by [[elspeth_ashby|Elspeth Ashby]]. Its common room serves pork and leek pie and brown ale, with rooms up the stair and a big cobbled yard for carters and wool wagons.");
          } else {
            out.push("The Grey Ram is a long, low inn just inside the road gate, serving pork and leek pie and brown ale, with rooms up the stair and a big cobbled yard for carters and wool wagons.");
          }
          if (truthy(s.hk_gr_bath_seen)) {
            out.push("Out back, the Grey Ram keeps a bath house of wooden tubs and copper boilers. A soak costs three copper while the fires burn, from morning to dusk, and a night in one of the rooms upstairs pays for one.");
          }
        }
        if (truthy(s.hk_hall_seen)) {
          out.push("Harwick Hall is the town's plain grey stone civic hall, one long room under House Gault's banners. Its clerks sell and mark the Contractor's Insignia, read a contractor's standing with House Gault, and write up the muster rolls and what each yard owes toward the levy. The Contract Board on its left wall carries letters and road work for the villages. The hall is open from morning to the end of the afternoon, and shut on the rest day.");
          if (truthy(s.met_hadley) || truthy(s.met_hk_steward)) {
            out.push("At the far end of the room, " + (truthy(s.met_hadley) ? "[[mabry_hadley|Bailiff Mabry Hadley]]" : "the town bailiff") + " has her desk at the head of the stair down to the cells, and a back stair climbs to the office of " + (truthy(s.met_hk_steward) ? "[[edwin_garside|Steward Edwin Garside]]" : "the town steward") + ", who runs the town for House Reyner.");
          }
        }
        if (truthy(s.hk_market_seen)) {
          out.push("Harwick Market fills a sloping square of grey setts below the upper wall. Plain stalls sell food and everyday goods beside Harwick Hall, and hide wagons unload at the top of the square. Its cloth hall is where the town's wool is measured, and every bolt is stamped with the Reyner seal for a fee, one of the Viscount's few steady incomes. The market is open from morning to dusk, and empty on the rest day.");
        }
        if (truthy(s.hk_store_seen)) {
          out.push("Prowse's General Store is a narrow shop on the market square, run by [[joan_prowse|Joan Prowse]]. It sells rope, lanterns, oil, pots, camp kits and rations, with wool caps, wool cloaks and linen bandages by the door for the levy boys.");
        }
        if (truthy(s.hk_smith_seen)) {
          out.push("Thwaite's Forge stands in a yard off the market square, run by [[ivo_thwaite|Ivo Thwaite]]. He makes plain levy work: pikes and halberds, iron skullcaps, shields, ring mail and tools, and he shoes the castle's horses.");
        }
        if (truthy(s.hk_castle_seen)) {
          out.push("Harwick Castle stands on its own crag above the upper wall, older and bigger than any keep in the Vale and patched in newer stone, with one tower bricked up. A silver hawk on crimson flies over the gate for House Reyner. The smaller pennant bears three silver keys on dark teal for House Penn. The gate is held by [[ralf_cotter|Sergeant Ralf Cotter]] for the castellan, Lord Aldric Penn. Petitions go through Harwick Hall, not the gate. The Western Vale's wanted notices hang beside the arch, and bounties are paid out there by day and through the postern wicket by night.");
        }
        if (truthy(s.hk_arena_seen)) {
          out.push("Below the castle crag lies the old arena, a ring of worn stone tiers that the Viscount's grandfather built for tourneys when House Reyner was rich. [[royce_bellamy|Royce Bellamy]] runs it now. The castle's sergeants try their recruits there, anyone may fight a bout for a small purse once a day, and once a season, outside winter, the town fills the tiers for a tournament.");
        }
        return out;
      },
      see: ["western_vale", "elspeth_ashby", "dennholt"]
    },

    {
      id: "elspeth_ashby", category: "people", title: "Elspeth Ashby",
      sub: "Innkeeper of The Grey Ram",
      role: "Innkeeper, The Grey Ram (Harwick)",
      tags: ["Harwick", "Lodging"],
      aliases: ["Elspeth", "Ashby", "innkeeper", "Grey Ram"],
      link: ["Elspeth Ashby", "Elspeth"],
      unlock: "met_elspeth",
      body: function (s) {
        var out = [
          "The blunt, solidly built human innkeeper of [[harwick|The Grey Ram]] in Harwick, in her forties, with a weathered, freckled face, brown hair going grey under a linen cap, and sharp hazel eyes. She runs her house from the hearth with a ladle in her hand."
        ];
        if (truthy(s.hk_gr_asked_self)) {
          out.push("She wove cloth for twenty years. Her first husband, a weaver, died of the damp in the weaving sheds, and she then married the man who owned the Grey Ram. He has been dead four winters, and the inn is hers.");
        }
        if (truthy(s.hk_gr_asked_levy)) {
          out.push("She feeds the young levy men from the villages on credit, chalking what they owe along the end of a beam. The Viscount's man has promised for two years that it will be paid when the levy money comes in.");
        }
        if (truthy(s.hk_gr_asked_bath)) {
          out.push("She bought the bath house boilers from a dyer who was closing his shop, so that fleece men and tanners would wash before they sat on her benches. The fires go out at dark to save wood.");
        }
        return out;
      },
      see: ["harwick"]
    },

    {
      id: "joan_prowse", category: "people", title: "Joan Prowse",
      sub: "Keeper of Prowse's General Store",
      role: "Shopkeeper, Prowse's General Store (Harwick)",
      tags: ["Harwick", "Shop"],
      aliases: ["Joan", "Prowse", "Prowse's General Store"],
      link: ["Joan Prowse", "Joan"],
      unlock: "met_joan",
      body: function (s) {
        var out = [
          "A tall, heavy-shouldered half-orc woman in her forties who runs [[harwick|Prowse's General Store]] on Harwick's market square, with grey-green skin, short lower tusks and black hair tied back under a kerchief."
        ];
        if (truthy(s.hk_st_asked_self)) {
          out.push("The shop was her mother's before her, and she has run it for nineteen years. The town was slow to accept a half-orc behind the counter, until it learned she gives honest weight and no credit to anyone but the castle.");
        }
        if (truthy(s.hk_st_asked_credit)) {
          out.push("House Reyner owes her eleven Gold Crowns for flour, lamp oil and rope going back to last spring. She still sends goods up to the castle, because if she stopped, the castle would buy from Hartwell and she would lose the trade as well as the debt.");
        }
        if (truthy(s.hk_st_asked_levy)) {
          out.push("Her wool caps and bandages are bought by the levy boys from the villages, who come in at each muster with a few coppers each. The castle gives them a spear and a coat, and nothing else.");
        }
        return out;
      },
      see: ["harwick"]
    },

    {
      id: "ivo_thwaite", category: "people", title: "Ivo Thwaite",
      sub: "Smith of Thwaite's Forge",
      role: "Blacksmith, Thwaite's Forge (Harwick)",
      tags: ["Harwick", "Shop"],
      aliases: ["Ivo", "Thwaite", "Thwaite's Forge"],
      link: ["Ivo Thwaite", "Ivo"],
      unlock: "met_ivo",
      body: function (s) {
        var out = [
          "A broad human smith in his fifties who runs [[harwick|Thwaite's Forge]] off Harwick's market square, with a short grey beard, a bald head and thick forearms marked with old burn scars. He asks for coin up front."
        ];
        if (truthy(s.hk_sm_asked_coin)) {
          out.push("For six years he took the castle's levy slips as payment, and nobody in Harwick will give him a copper for the box of them he still has. Now everyone pays coin first, though he still shoes the castle's horses.");
        }
        if (truthy(s.hk_sm_asked_strikers)) {
          out.push("He works alone. It takes him a year to train a lad to strike for him, and every muster calls his strikers up. He has trained six, and none came back to the forge.");
        }
        if (truthy(s.hk_sm_asked_stock)) {
          out.push("He makes what the levy buys: pike heads, iron caps and shields for farm lads who will stand in a line. He sends anyone who wants a sword to Hartwell.");
        }
        return out;
      },
      see: ["harwick"]
    },

    {
      id: "ralf_cotter", category: "people", title: "Ralf Cotter",
      sub: "Sergeant at the gate of Harwick Castle",
      role: "Levy sergeant, Harwick Castle",
      tags: ["Harwick", "Garrison"],
      aliases: ["Ralf", "Cotter", "Sergeant Cotter"],
      link: ["Ralf Cotter", "Sergeant Cotter", "Ralf"],
      unlock: "met_cotter",
      body: function (s) {
        var out = [
          "A lean human levy sergeant in his forties with a greying brown beard and a broken nose, who holds the gate of [[harwick|Harwick Castle]] for Lord Aldric Penn. He is a soldier who came up through the levy, not a knight."
        ];
        if (truthy(s.hk_kc_asked_garrison)) {
          out.push("The castle keeps about thirty paid men. At each muster he drills the village lads all season, and then the Crown takes the trained ones for Carrowmark and Dennholt and leaves him new recruits.");
        }
        if (truthy(s.hk_kc_asked_audience)) {
          out.push("He lets no one in to see the Viscount without a summons or a noble seal, and sends everyone else to Steward Garside at Harwick Hall.");
        }
        return out;
      },
      see: ["harwick"]
    },

    {
      id: "royce_bellamy", category: "people", title: "Royce Bellamy",
      sub: "Arena Master of Harwick's old arena",
      role: "Arena Master, Harwick",
      tags: ["Harwick", "Arena"],
      aliases: ["Royce", "Bellamy", "Arena Master"],
      link: ["Royce Bellamy", "Bellamy", "Royce"],
      unlock: "met_bellamy",
      body: function (s) {
        var out = [
          "A heavy-set, bald human in his sixties who runs [[harwick|Harwick's]] old arena and walks with a limp. He matches fighters for bouts, holds the season's tournament, and lets nobody die on his sand: a beaten fighter yields."
        ];
        if (truthy(s.hk_ar_asked_self)) {
          out.push("He fought in the ring as a young sellsword and won the tournament two seasons running, until a pike wound to the knee ended it. The old Viscount gave him the arena to run rather than turn him out, twenty years ago.");
        }
        if (truthy(s.hk_ar_asked_magic)) {
          out.push("Bows and magic are allowed in his ring, but the first rows stay empty, and a fighter who shoots or casts into the crowd is out for the season.");
        }
        return out;
      },
      see: ["harwick"]
    },

    {
      id: "mabry_hadley", category: "people", title: "Mabry Hadley",
      sub: "Bailiff of Harwick",
      role: "Bailiff, Harwick Hall",
      tags: ["Harwick"],
      aliases: ["Mabry", "Hadley", "Bailiff Hadley"],
      link: ["Mabry Hadley", "Bailiff Hadley", "Mabry"],
      unlock: "met_hadley",
      body: function (s) {
        var out = [
          "A broad-shouldered human woman in her fifties, grey hair cropped short, who handles order inside [[harwick|Harwick's]] walls from a desk at Harwick Hall. Fights, theft, short measures and yard waste are hers; the cells under the hall hold whoever she takes until the steward hears the case. Bounties go to the castle gate, not to her."
        ];
        if (truthy(s.hk_hb_asked_mules)) {
          out.push("She is the bailiff who turned loose six of Caldby's mules for Colm Wetherby: the quartermaster had taken them for the levy without a signed order.");
        }
        return out;
      },
      see: ["harwick"]
    },

    {
      id: "edwin_garside", category: "people", title: "Edwin Garside",
      sub: "Town Steward of Harwick",
      role: "Town Steward for House Reyner, Harwick Hall",
      tags: ["Harwick", "House Reyner"],
      aliases: ["Edwin", "Garside", "Steward Garside"],
      link: ["Edwin Garside", "Steward Garside", "Edwin"],
      unlock: "met_hk_steward",
      body: function (s) {
        var out = [
          "A thin human man in his forties, grey at the temples, in a patched brown coat, who runs [[harwick|Harwick]] for House Reyner from a small office above Harwick Hall. Most of his desk is the levy: the men, carts and mules the castle wants each season, and the money to feed them."
        ];
        if (truthy(s.hk_hs_asked_money)) {
          out.push("House Reyner's soldiers garrison the Crown castles at Carrowmark and Dennholt, and Dunmow pays late and short for them, so the Viscount owes money to half the shops on the market square.");
        }
        if (s.hall_gault_vouched_by === "garside") {
          out.push("He can speak for a Proven contractor toward Vouched with House Gault.");
        }
        return out;
      },
      see: ["harwick"]
    }

  ]);
})();
