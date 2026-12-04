/*
 * LOREBOOK: HARWICK & ESTHORPE -- the villages and towns under the Viscounty of Harwick (House Reyner) and the people who run their halls, inns, and lodges.
 *
 * Same entry format as lorebook-data.js. This file appends to window.LOREBOOK, so it loads after lorebook-data.js.
 * Every entry unlocks when the player reaches the place or learns the person's name, and reveals later facts only when their matching scene flags are set.
 *
 * Places: Esthorpe (incorporating The Gathering Hall, The Bent Bow, Esthorpe Market, and The Archery Lodge).
 * People: Hugh Carver, Petra Larkin, and Orla Finch.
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
          "Esthorpe raises laying birds, eggs, and geese for the road and neighboring garrisons, and holds a long tradition of supplying archers and scouts under House Reyner's banner."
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
      id: "hugh_carver", category: "people", title: "Hugh Carver",
      sub: "Village head of Esthorpe",
      role: "Village Head, The Gathering Hall (Esthorpe)",
      tags: ["Esthorpe", "Harwick"],
      aliases: ["Hugh", "Carver", "village head", "Muster Roll"],
      link: ["Hugh Carver"],
      unlock: "met_es_head",
      body: function (s) {
        var out = [
          "The village head of [[esthorpe|Esthorpe]], a spare, straight-backed human man in his early sixties with a sun-lined face, cropped iron-grey hair, and a pale scar pulling across the joint of his left thumb. Wearing a mended dark-green wool vest with a brass Reyner service clasp pinned at his collar, he works from the front trestle table in the Gathering Hall beneath Esthorpe's parchment Muster Roll."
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
          "The wiry, blunt-spoken halfling bowyer and fletcher running The [[esthorpe|Archery Lodge]] in her late thirties, with wind-tanned skin, sharp grey-green eyes, short-cropped dark hair clear of a bowstring, resin- and dye-stained fingers, and a stiff leather shooting tab looped at her belt. She trades hunting bows, shortbows, and longbows from her bench and presides over Esthorpe's seasonal bow matches."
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
          "A small manor village tucked into a sheltered fold at the foot of the southern mountain ridge, six miles south of Harwick and seven miles northwest of Dennholt. Plain fieldstone cottages crowd the lower lane beside a stone-walled muster yard lined with iron cart rings, backed by terraced apple trees and straw beehives rising toward a weathered stone manor house on the rocky shoulder above."
        ];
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
      link: ["Rafe Sutton"],
      unlock: "met_rafe",
      body: function (s) {
        var out = [
          "The thick-shouldered human quartermaster running The [[addercombe|Old Levy Store]] in his late fifties, with cropped grey hair, a stubbled jaw, hands scarred from iron rings and stitching awls, a heavy waxed leather apron over a faded wool coat, and a stiff left knee propped on a low wooden stool."
        ];
        if (truthy(s.adc_lv_asked_yard)) {
          out.push("When Viscount Baldric Reyner calls the muster out of Harwick, recruits come through Addercombe's walled yard to be counted and fitted out. Between musters, Rafe buys back worn kit from discharged men, mends what holds, and sells it from his racks.");
        }
        if (truthy(s.adc_lv_asked_service)) {
          out.push("He served thirty years ago as baggage and kit master under Sir Roland Thorne in the Grey Rising, taking an imperial wagon wheel across his left knee in the battle that broke Emperor Cassivar's army. He remembers that three Addercombe tenants died holding the wagon line so Sir Roland could take the torn imperial banner hanging in Thorne Hall.");
        }
        if (truthy(s.adc_lv_asked_books)) {
          out.push("Because Sir Gervase Thorne refuses merchant money and counting-house credit, he lets Rafe handle Thorne Hall's accounts: selling surplus apples, honey, and old kit, and quietly squaring what the Hall owes the village against tenant dues with the reeve before open court.");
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
          "The wiry, dry-humored human innkeeper of The [[addercombe|Old Stirrup]] in her early fifties, with sun-freckled cheeks, silver-streaked brown hair pinned under a plain linen cap, and a heavy flour-dusted wool apron."
        ];
        if (truthy(s.adc_os_asked_village)) {
          out.push("She sees Addercombe swing between quiet orchard months and muster season, when Harwick recruits fill her benches and hayloft while the cottages feed the road. She still remembers Toby Barker, whose widowed mother down the lane received only his belt-knife and a three-line note from Carrowmark.");
        }
        if (truthy(s.adc_os_asked_self)) {
          out.push("Her late husband Tom was a wheelwright who spent thirty years mending levy carts and orchard wagons across the lane. When he died six winters ago, she nailed his iron wagon-hub bracket over the hearth and ran the taproom on her own.");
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
      link: ["Marion Cole"],
      unlock: "met_marion",
      body: function (s) {
        var out = [
          "The reeve of [[addercombe|Addercombe]], a composed human woman in her late forties with dark hair threaded with silver tied back in a knot, steady grey eyes, weathered hands stained with apple sap and ink, and a plain wool shawl over dark linen. She works from the nearer trestle table in The Reeve's Hall beside a locked oak chest."
        ];
        if (truthy(s.adc_rh_asked_manor)) {
          out.push("She explains that Addercombe is a true manor held from Viscount Baldric Reyner by knight-service under Sir Gervase Thorne, whose court sits at Thorne Hall for rents and field disputes. Each autumn after the apple harvest, the cottage householders name a reeve by show of hands and Sir Gervase confirms the choice.");
        }
        if (truthy(s.adc_rh_asked_post)) {
          out.push("In her sixth year as reeve, she records every bushel and every man muster season takes from the cottages and raises those costs at Thorne Hall's court rather than going over Sir Gervase's head to Harwick. Toby Barker, pulled into Carrowmark's garrison and never returned, sits at the top of her sheet.");
        }
        if (truthy(s.adc_rh_asked_son)) {
          out.push("Her son Bennet Cole serves as one of Sir Gervase's six household men-at-arms and grew up sparring with Elinor Thorne in the manor yard, making every muster argument personal for her.");
        }
        return out;
      },
      see: ["addercombe", "rafe_sutton", "mabel_pryor"]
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
          out.push("At the top of the cobbled ramp, Dennholt Castle Gate mounts House Gault's blue golden-horse banner beside Lady Perrin Hollis's ash-grey pennant. A shingle-hooded bounty board bolted beside the guardroom window posts Western Vale warrants for contractors registered in the Vale, overseen by gatehouse watch officer [[merek_corbett|Sergeant Merek Corbett]].");
        }
        return out;
      },
      see: ["esthorpe", "addercombe", "house_gault", "otis_harrow", "merek_corbett"]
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
      link: ["Sergeant Merek Corbett", "Sergeant Corbett", "Corbett"],
      unlock: "met_corbett",
      body: function (s) {
        var out = [
          "The lean, weathered gatehouse sergeant at [[dennholt|Dennholt Castle Gate]], in his forties, wearing a scuffed mail shirt under an ash-grey tabard stitched with House Gault's blue horse at the shoulder. He oversees the gate watch and pays out completed Western Vale bounties at the guardroom window."
        ];
        if (truthy(s.dnh_gt_asked_castle)) {
          out.push("He notes that while Carrowmark guards Iron Gap, Dennholt watches rough goat-track and smuggler country; Countess Avelina turned the fort to double use by sending convicted hands to cut building limestone so the garrison pays for its own grain.");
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
    }

  ]);
})();
