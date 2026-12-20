/*
 * LOREBOOK: HARTWELL, OXWORTH & PALMCOTE -- the downland and hillside villages under the Viscounty of Hartwell and the people who run their halls and inns.
 *
 * Same entry format as lorebook-data.js. This file appends to window.LOREBOOK, so it loads after lorebook-data.js.
 * Every entry unlocks when the player reaches the place or learns the person's name, and reveals later facts only when their matching scene flags are set.
 *
 * Places: Oxworth (incorporating The Village Head's Hall, The Yoke & Horn, Oxworth Market, and The Salting & Cattle Yard) and Palmcote (incorporating The Gathering Hall, The Green Branch, and Palmcote Market).
 * People: Bramwell "Bram" Tallow, Sigrin Copperpot, Nora Greer, and Odda Pellam.
 */
(function () {
  "use strict";

  var L = window.LOREBOOK;
  if (!L || !L.entries) return;
  function truthy(v) { return v === true || v === "true"; }

  Array.prototype.push.apply(L.entries, [

    /* ------------------------------------------------------------------ PLACES */

    {
      id: "hartwell", category: "places", title: "Hartwell",
      sub: "A walled castle and market town, seat of the Viscounty of Hartwell",
      tags: ["Hartwell", "Western Vale", "Trade"],
      aliases: ["Hartwell", "Hartwell Keep", "House Falwick", "Hartwell Market", "The Golden Press", "Golden Press", "Hartwell Hall"],
      link: ["Hartwell", "Hartwell Keep", "Hartwell Market", "Golden Press", "Hartwell Hall"],
      unlock: function (s) { return truthy(s.ht_seen) || truthy(s.ht_arrival_seen); },
      body: function (s) {
        var out = [
          "A busy walled castle and market town rising among well-kept Western Vale fields, seat of the Viscounty of Hartwell under House Falwick. Inside its modest limestone curtain wall and broad cart gate sit arched olive press-houses that press Palmcote's harvest into oil, timber-and-stone storehouses, and cobbled lanes climbing around a central stone water conduit.",
          "Above the clustered roofs on the upper crest stands Hartwell Keep, a compact, square-towered stone castle flying House Falwick's banner over the town and its trade roads."
        ];
        if (truthy(s.ht_hall_seen)) {
          if (truthy(s.met_ht_steward)) {
            out.push("Hartwell Hall is House Falwick's timber-and-stone town hall beneath House Gault's golden-horse banners. Inside, Town Steward [[harland_kemp|Harland Kemp]] and his clerks handle oil-press weigh-rolls, road warrants, and village dispatches beside the ruled Contract Board.");
          } else {
            out.push("Hartwell Hall is House Falwick's timber-and-stone town hall beneath House Gault's banners, holding the clerks' counters and the ruled Contract Board.");
          }
        }
        if (truthy(s.ht_gp_seen)) {
          if (truthy(s.met_renata)) {
            out.push("The Golden Press is Hartwell's merchant inn along the climbing street, run by [[renata_dray|Renata Dray]]. Its flagstone common hall serves olive-roasted mutton, spiced perry, private rooms upstairs, and a cobbled stable yard through the stone arch.");
          } else {
            out.push("The Golden Press is Hartwell's merchant inn along the climbing street, serving olive-roasted mutton, spiced perry, private rooms upstairs, and a cobbled stable yard through the stone arch.");
          }
        }
        if (truthy(s.ht_market_seen)) {
          out.push("Hartwell Market spreads across a cobbled square off the main street under timber-and-canvas bays, where town merchants weigh out pressed olive oil, grain, hides, wool, and provisions beneath House Falwick's iron beam-scale.");
        }
        if (truthy(s.ht_terrace_seen)) {
          out.push("Stonehouse Lane climbs quietly beneath the outer wall of Hartwell Keep, lined with walled limestone townhouses including Ferrand House and the dark-shuttered carriage gate of Rourke House. Rourke bears a black boar on ochre.");
        }
        if (truthy(s.ht_keep_seen)) {
          if (truthy(s.met_ht_captain)) {
            out.push("Hartwell Keep crowns the upper town wall behind twin limestone drum-towers and an iron gate-grille watched by [[rowland_shaw|Knight-Captain Rowland Shaw]] and House Falwick's forest-green and gold garrison.");
          } else {
            out.push("Hartwell Keep crowns the upper town wall behind twin limestone drum-towers and an iron gate-grille flying House Falwick's gold stag on forest green beside House Gault's blue banner.");
          }
        }
        if (truthy(s.met_osbert)) {
          out.push("Past the first olive press up from the water conduit, a pair of blue loading doors marked with a painted oil jar open into [[osbert_waddon|Osbert Waddon]]'s oil storehouse, where iron trolley rails and a barred cellar gate descend to the lower vaults.");
        }
        if (s.ht_rb_ending === "sold") out.push("Talk of false silver has sellers in the market testing their coins.");
        return out;
      },
      see: ["western_vale", "oxworth", "palmcote", "millstow", "renata_dray"]
    },

    {
      id: "oxworth", category: "places", title: "Oxworth",
      sub: "A cattle and salting village on the open down under Hartwell",
      tags: ["Oxworth", "Hartwell", "Western Vale", "Trade", "Lodging"],
      aliases: [
        "Oxworth", "cattle lane", "The Village Head's Hall", "Village Head's Hall",
        "The Yoke & Horn", "Yoke & Horn", "Oxworth Market",
        "The Salting & Cattle Yard", "Salting & Cattle Yard", "salting shed"
      ],
      link: [
        "Oxworth", "Yoke & Horn", "Oxworth Market",
        "Salting & Cattle Yard"
      ],
      unlock: function (s) { return truthy(s.ox_seen) || truthy(s.ox_arrival_seen); },
      body: function (s) {
        var out = [
          "A squat cattle and herding village on the open down west-northwest of Hartwell, built around a wide, rutted cattle lane rather than a village green. Heavy split-rail holding pens with timber gates and stone troughs flank the approaches, while low cottages of rough fieldstone and dark timber huddle under deep thatch against the downs wind.",
          "At the head of the lane sits a timber-and-turf hall; across from the main pens stand market trestles, an iron beam-scale, a stone salting shed with brick chimneys, and a low stone inn hung with a carved wooden yoke and horn. Woodsmoke, damp hide, cold brine, and cattle hang heavy in the air."
        ];
        if (truthy(s.ox_hall_seen)) {
          if (truthy(s.met_ox_head)) {
            out.push("The Village Head's Hall sits off the lane behind a mud-scraped porch and hitching rail. Inside, [[bram_tallow|Bramwell \"Bram\" Tallow]] works from a scarred oak counter beneath shelves of horn tallies, settling fence claims and overseeing the Contract Board beside the back door.");
          } else {
            out.push("The Village Head's Hall sits off the lane behind a mud-scraped porch and hitching rail. Inside, a broad-shouldered village head handles fence claims at a scarred oak counter beneath shelves of horn tallies, with road postings pinned beside the back door.");
          }
        }
        if (truthy(s.ox_yh_seen)) {
          if (truthy(s.met_sigrin)) {
            out.push("The Yoke & Horn is Oxworth's low stone inn near the crossroads, run by [[sigrin_copperpot|Sigrin Copperpot]]. Its common room serves beef-and-root stew, dark barley ale, private rooms above the stables, and a small cart yard behind the house.");
          } else {
            out.push("The Yoke & Horn is Oxworth's low stone inn near the crossroads. Its common room serves beef-and-root stew, dark barley ale, private rooms above the stables, and a small cart yard behind the house.");
          }
          if (truthy(s.ox_yh_asked_dice) || truthy(s.ox_yh_dice_met)) {
            out.push("After dark, cattlemen and wagoners clear a table by the inn hearth for small-stakes bone dice games while the innkeeper watches the slate.");
          }
        }
        if (truthy(s.ox_market_seen)) {
          out.push("Oxworth Market fills the trampled yard beside the main cattle pens with canvas awnings, scarred butcher's blocks, and a heavy iron beam-scale weighing out salted beef, tallow tubs, raw hides, grain, cloth, and road gear.");
        }
        if (truthy(s.ox_yard_seen)) {
          out.push("The Salting & Cattle Yard pairs a long stone curing shed and stacked oak salt casks with hide-stretching racks and slatted holding pens, hiring steady backs by the half-day to haul salt or mend hurdles.");
        }
        if (truthy(s.ox_hh_beast_dead)) {
          out.push("A ten-foot armored burrower that dragged down cattle in the south sinkholes was killed outside the outer pens.");
        }
        if (s.ox_hh_ending === "exposed_to_bram") {
          out.push("Hartwell tax collector [[daven_marsh|Daven Marsh]] was caught with double tax books in Oxworth and hauled off in rope by local cattlemen.");
        }
        return out;
      },
      see: ["western_vale", "broadmead", "palmcote", "esthorpe", "bram_tallow", "sigrin_copperpot"]
    },

    {
      id: "palmcote", category: "places", title: "Palmcote",
      sub: "An olive-grove village on a sun-facing slope under Hartwell",
      tags: ["Palmcote", "Hartwell", "Trade", "Lodging"],
      aliases: [
        "Palmcote", "olive terraces", "olive groves", "Gathering Hall",
        "The Green Branch", "Green Branch", "Palmcote Market", "house on the hill", "the big house"
      ],
      link: ["Palmcote", "Green Branch", "Palmcote Market"],
      unlock: function (s) { return truthy(s.pc_seen) || truthy(s.pc_arrival_seen); },
      body: function (s) {
        var out = [
          "A hillside village climbing a single steep lane on a sheltered, south-facing slope under Hartwell. Low drystone walls hold the earth in stepped terraces planted with thick, knotted olive trees whose leaves show grey-green on top and pale underneath. Pale stone houses under red clay tile roofs sit close to the lane with benches and drying baskets by their doors.",
          "A roofed stone well stands where the lane bends, a flat earth yard holds stacked baskets and carts, and high at the crest behind a tall wall and dark trees rises a large grey stone manor house."
        ];
        if (truthy(s.pc_hall_seen)) {
          if (truthy(s.met_pc_head)) {
            out.push("The Gathering Hall is a wide timber-and-plaster building near the foot of the lane. Inside, village head [[nora_greer|Nora Greer]] works from a heavy trestle table with the leather-bound register, settling terrace-wall matters while road notices from Hartwell and local errands hang on a slatted wooden rack.");
          } else {
            out.push("The Gathering Hall is a wide timber-and-plaster building near the foot of the lane with two heavy trestle tables, an iron stove, and a slatted wooden notice rack holding road postings from Hartwell.");
          }
        }
        if (truthy(s.pc_gb_seen)) {
          if (truthy(s.met_odda)) {
            out.push("The Green Branch sits just above the hall with a leafy bough hung over its door. Run by [[odda_pellam|Odda Pellam]], its long red-tiled room has a clay bread oven built beside the hearth, serving bean-and-olive stew, watered red wine, upstairs rooms, and a cobbled stable yard behind the wall.");
          } else {
            out.push("The Green Branch sits just above the hall with a leafy bough hung over its door, offering hot stew, watered red wine, upstairs rooms, and a cobbled stable yard behind the wall.");
          }
        }
        if (truthy(s.pc_market_seen)) {
          out.push("Palmcote Market occupies a widening of the hillside lane under canvas awnings, where sellers weigh out olives, oil, honey, grain, vegetables, and cloth on counter scales.");
        }
        if (truthy(s.met_house_ferrand)) {
          out.push("The large grey manor at the crest belongs to [[house_ferrand|House Ferrand]], though villagers rarely speak the name aloud.");
        }
        if (s.pc_sw_ending === "exposed") {
          out.push("After [[bailiff_kelm|Bailiff Kelm]]'s rigged weights were exposed at the Gathering Hall, House Ferrand sent down a new man to work the scale.");
        } else if (s.pc_sw_ending === "raided") {
          out.push("Bailiff Kelm was found dead in the stone pressing house above the yard; the estate steward blamed road robbers and quietly hired a replacement.");
        }
        return out;
      },
      see: ["oxworth", "nora_greer", "odda_pellam"]
    },

    {
      id: "millstow", category: "places", title: "Millstow",
      sub: "A lakeside milling village on Azure Lake under Hartwell",
      tags: ["Millstow", "Hartwell", "Western Vale", "Trade"],
      aliases: ["Millstow", "Azure Lake", "lakeside lane", "Millstow Market", "The Turning Sail", "Turning Sail", "Gathering Hall"],
      link: ["Millstow", "Millstow Market", "Turning Sail"],
      unlock: function (s) { return truthy(s.ml_seen) || truthy(s.ml_arrival_seen); },
      body: function (s) {
        var out = [
          "A lakeside milling village on the southeastern shore of Azure Lake, north-west of Hartwell along the main road. Its gravel-and-earth lane runs between a reedy grassy verge along the water and a line of low fieldstone-and-timber cottages under moss-patched thatch and dark shingle roofs.",
          "Two stone-and-timber windmills stand on the grassy rise behind the cottages, catching the steady breeze off Azure Lake to grind grain for the surrounding farms and supply barley loaves, flour, mixed farm goods, and lake fish along the shore and down the Hartwell road."
        ];
        if (truthy(s.ml_hall_seen)) {
          if (truthy(s.met_ml_head)) {
            out.push("The Gathering Hall is a wide timber-and-plaster building just off the lakeside lane. Inside, village head [[merrit_appleby|Merrit Appleby]] keeps the grain-measure books and shore-mooring tallies at a heavy trestle table while road dispatches from Hartwell and village errands hang on a slatted notice rack.");
          } else {
            out.push("The Gathering Hall is a wide timber-and-plaster building just off the lakeside lane with two heavy trestle tables, an iron stove, and a slatted wooden notice rack holding road postings from Hartwell.");
          }
        }
        if (truthy(s.ml_ts_seen)) {
          if (truthy(s.met_willem)) {
            out.push("The Turning Sail is Millstow's stone-and-timber inn along the lakeside lane, run by [[willem_halstead|Willem Halstead]]. Its flagstone common room serves lake-perch stew from a hanging hearth cauldron, fresh barley bread, crisp apple cider, upstairs rooms, and a cobbled stable yard behind the wall.");
          } else {
            out.push("The Turning Sail is Millstow's stone-and-timber inn along the lakeside lane, serving lake-perch stew, fresh barley bread, apple cider, upstairs rooms, and a cobbled stable yard behind the wall.");
          }
        }
        if (truthy(s.ml_market_seen)) {
          out.push("Millstow Market fills a gravel yard between the fieldstone cottages and a low drystone lake wall, where timber stalls under patched canvas awnings and a hanging iron beam-scale trade grain, barley loaves, cheese, eggs, vegetables, cloth, ironware, and lake fish.");
        }
        if (truthy(s.ml_landing_seen)) {
          if (truthy(s.met_orik)) {
            out.push("The Lake Landing drops down to Azure Lake's reedy bank with a weathered wooden jetty, moored flat-bottomed skiffs, and a tarred-timber boatwright's shed tended by [[orik|Orik]], who builds and patches skiffs for Millstow, Oatcroft, and Reedmere.");
          } else {
            out.push("The Lake Landing drops down to Azure Lake's reedy bank with a weathered wooden jetty, moored flat-bottomed skiffs, and a tarred-timber boatwright's shed surrounded by stacked oak planks and pitch barrels.");
          }
        }
        return out;
      },
      see: ["western_vale", "oxworth", "palmcote", "merrit_appleby", "willem_halstead", "orik"]
    },

    /* ------------------------------------------------------------------ PEOPLE */

    {
      id: "bram_tallow", category: "people", title: "Bramwell \"Bram\" Tallow",
      sub: "Village head of Oxworth",
      role: "Village Head, the Village Head's Hall (Oxworth)",
      tags: ["Oxworth", "Hartwell"],
      aliases: ["Bramwell", "Bram", "Tallow", "village head"],
      link: ["Bramwell Tallow", "Bram Tallow", "Bram"],
      unlock: "met_ox_head",
      body: function (s) {
        var out = [
          "The village head of [[oxworth|Oxworth]], a broad-shouldered, barrel-chested human man in his late fifties with a weathered face, a heavy square jaw covered in coarse grey stubble, and steady grey eyes. A stiff leather brace wraps his crushed left forearm beneath a buttoned dark wool vest, and a brass-tipped, notched ash stick rests beside his rope-scarred knuckles on the oak counter.",
          "Blunt, steady, and plainspoken without ceremony, he sits in the public hall handling Oxworth's fence disputes, brand counts, and road postings."
        ];
        if (truthy(s.ox_hl_asked_post)) {
          out.push("He ran forty head of cattle on the south ridge for twenty years until an autumn bull crushed his left wrist against a pen rail; when the former village head retired to Esthorpe, Bram passed his grazing lease to his nephew and took the hall seat.");
        }
        if (truthy(s.ox_hl_asked_village)) {
          out.push("As he puts it, Oxworth lives on grass, salt, and bone-grease, curing salted beef and tallow for Hartwell's storehouses and sending raw hides north toward Harwick's tanners.");
        }
        if (truthy(s.ox_hl_asked_herds)) {
          out.push("During spring and autumn cattle drives, much of his morning work goes to walking out to trampled barley strips with a measuring stick and pricing fair damages before herders and grain farmers come to blows.");
        }
        if (truthy(s.ox_hl_asked_dues)) {
          out.push("Quietly, he admits Hartwell's gate collectors sometimes classify borderline Oxworth calves as outsider stock to extract stiffer silver dues before winter, leaving him to haggle back half the overcharge from the road steward.");
        }
        if (s.ox_hh_ending === "exposed_to_bram") {
          out.push("With [[daven_marsh|Daven Marsh]]'s double tax books in hand, he sent Oxworth cattlemen across the lane to bind Marsh for the Viscountess's road patrol, giving the village hard proof against Hartwell's inflated foreign-stock counts.");
        } else if (truthy(s.ox_hh_bram_goodwill) && truthy(s.ox_hh_daven_dead)) {
          out.push("After Daven Marsh died in the inn's cart yard, you brought Bram the taxman's double books to clear Oxworth's herd counts with Hartwell.");
        }
        return out;
      },
      see: ["oxworth", "esthorpe", "sigrin_copperpot"]
    },

    {
      id: "sigrin_copperpot", category: "people", title: "Sigrin Copperpot",
      sub: "Innkeeper of The Yoke & Horn",
      role: "Innkeeper, The Yoke & Horn (Oxworth)",
      tags: ["Oxworth", "Lodging"],
      aliases: ["Sigrin", "Copperpot", "dwarf", "innkeeper", "Yoke & Horn"],
      link: ["Sigrin Copperpot", "Sigrin"],
      unlock: "met_sigrin",
      body: function (s) {
        var out = [
          "The broad-shouldered, compact dwarf innkeeper of The [[oxworth|Yoke & Horn]] in her early sixties, with a hearty ruddy complexion, a cleft chin, and discerning dark brown eyes that size up strangers like steer ribs. Wearing thick dark-grey hair braided tight in twin plaits behind her ears and a heavy leather-trimmed apron over a green woollen tunic, she keeps an iron key ring and chalk tally slate at her hip.",
          "Brisk, practical, and good-humoured without idle chatter, she measures strangers the way a buyer eyes ribs in the pens, yet still sets a dish of pickled turnip slices on the house at a first proper introduction."
        ];
        if (truthy(s.ox_yh_asked_self)) {
          out.push("She came up from the quarry roads twenty years back with her husband, who worked the cattle crushes until a horned steer broke his leg crooked. They spent their savings on the corner stone house, hung a carved yoke and horn over the door, and split the chores: he tends the loft and woodpile while she tends the stewpot and coin.");
        }
        if (truthy(s.ox_yh_asked_work)) {
          out.push("She points steady hands looking for coin across the lane to the salting yard's salt-sacks and cattle hurdles, and travellers hunting road errands up to the Village Head's Hall board.");
        }
        if (truthy(s.ox_yh_asked_dice) || truthy(s.ox_yh_dice_met)) {
          out.push("Once the cattle pens shut at night, she lets wagoners and herders cast small-stakes bone dice by the hearth while watching the slate so nobody slips in a loaded pair.");
        }
        if (truthy(s.ox_yh_asked_dagna)) {
          out.push("Her older sister [[dagna_copperpot|Dagna Copperpot]] runs The Bellwether up at [[caldby|Caldby]] after a quarry-road rockslide ended her years driving pack mules. Sigrin laughs at Dagna's claim that hill mutton beats Hartwell beef and still asks after how her sister's stiff knee is holding up.");
        }
        return out;
      },
      see: ["oxworth", "bram_tallow", "dagna_copperpot"]
    },

    {
      id: "nora_greer", category: "people", title: "Nora Greer",
      sub: "Village head of Palmcote",
      role: "Village Head, the Gathering Hall (Palmcote)",
      tags: ["Palmcote", "Hartwell"],
      aliases: ["Nora", "Greer", "village head"],
      link: ["Nora Greer"],
      unlock: "met_pc_head",
      body: function (s) {
        var out = [
          "The village head of [[palmcote|Palmcote]], a spare, sun-browned human woman in her late fifties with silver-streaked dark hair pinned tight at the nape of her neck and deep lines around watchful brown eyes. She wears a neat slate-grey wool waistcoat over a cream linen shirt with rolled sleeves, resting a polished ash walking stick against the trestle table beside her knee.",
          "Calm, unhurried, and diplomatic, she sits in the Gathering Hall updating the leather-bound village register, hearing terrace-wall matters, and tending the slatted notice rack of Hartwell road postings and local errands."
        ];
        if (truthy(s.pc_gh_asked_village)) {
          out.push("She explains that Palmcote lives mainly by its olive terraces, supplemented by goats, kitchen plots, and carters coming up from Hartwell, promising fair treatment to travellers who respect the terrace walls and pay their way.");
        }
        if (truthy(s.pc_gh_asked_house)) {
          out.push("When asked about the manor at the crest, she calls it only the house on the hill, held by an old Viscounty family since before her father's time: their estate steward manages pressing-yard leases and harvest carts, while neither side troubles the other's gate.");
        }
        return out;
      },
      see: ["palmcote", "odda_pellam"]
    },

    {
      id: "odda_pellam", category: "people", title: "Odda Pellam",
      sub: "Innkeeper of The Green Branch",
      role: "Innkeeper, The Green Branch (Palmcote)",
      tags: ["Palmcote", "Lodging"],
      aliases: ["Odda", "Pellam", "innkeeper", "Green Branch"],
      link: ["Odda Pellam", "Odda"],
      unlock: "met_odda",
      body: function (s) {
        var out = [
          "The stout, broad-shouldered human innkeeper of The [[palmcote|Green Branch]] in her sixties, with a long grey braid slung over one shoulder, a sun-creased face, and a steady, unhurried gaze. Wearing a heavy linen apron tied high over a plain brown woollen kirtle with rolled sleeves, she bakes loaves in the hearthside clay oven, ladles bean-and-olive stew, and rents out the rooms upstairs."
        ];
        if (truthy(s.pc_gb_asked_village)) {
          out.push("Warm and direct at the counter, she slides newcomers a free dish of dark olives with a warning not to spit stones on her tiles, describing Palmcote as a quiet slope of olive groves and walled beehives hauling baskets down to Hartwell.");
        }
        if (truthy(s.pc_gb_asked_house)) {
          out.push("Asked about the manor above the trees, she lowers her voice and calls it simply the big house: its burned mark sits on every yard cart and its bailiff weighs the pickers' baskets, though its people never drink in her hall and she never climbs their hill.");
        }
        return out;
      },
      see: ["palmcote", "nora_greer"]
    },

    {
      id: "house_ferrand", category: "factions", title: "House Ferrand",
      sub: "The noble house above Palmcote",
      tags: ["Palmcote", "Hartwell"],
      aliases: ["Ferrand", "House Ferrand", "the big house", "house on the hill"],
      link: ["House Ferrand"],
      unlock: "met_house_ferrand",
      body: function (s) {
        var out = [
          "The noble house that owns the estate at [[palmcote|Palmcote]]: the large grey stone house behind the high wall at the crest, the olive terraces, the leases and the pressing house above the yard. Their arms show a green olive tree with three branches beneath a green bar on ivory. Their estate steward runs it, with a bailiff over the weighing yard. Most villagers call the estate simply the big house, though its burned olive-tree crest sits on every yard cart, lease and scale box."
        ];
        if (s.pc_sw_ending === "exposed") {
          out.push("After Bailiff Kelm's rigged weights were exposed before [[nora_greer|Nora Greer]], the estate steward paid Hartwell's fine quietly and sent down a new man to work the scale.");
        } else if (s.pc_sw_ending === "raided") {
          out.push("When Bailiff Kelm turned up dead beside hidden oil casks and missing weights, the estate steward blamed road robbers rather than draw the Viscountess's patrol up the hill.");
        }
        return out;
      },
      see: ["palmcote", "bailiff_kelm", "nora_greer"]
    },

    {
      id: "lina_verner", category: "people", title: "Lina Verner",
      sub: "Olive picker of Palmcote's lower terraces",
      role: "Olive picker, Palmcote",
      tags: ["Palmcote", "Hartwell"],
      aliases: ["Lina", "Verner", "Berta Verner"],
      link: ["Lina Verner", "Lina"],
      unlock: "met_lina_verner",
      body: function (s) {
        var out = [
          "A sun-tanned young human woman in her early twenties with dark braided hair and steady dark eyes, who works the rows of olive trees her sick mother Berta rents at the foot of [[palmcote|Palmcote]]. When [[bailiff_kelm|Bailiff Kelm]] used rigged scale weights to put them behind on the rent and locked her in the pressing house loft, she slipped out with his brass weights and skimmed purse."
        ];
        if (s.pc_sw_ending === "exposed") {
          out.push("With Kelm exposed before [[nora_greer|Nora Greer]], her mother's debt was struck from the village register and she remains in her own place two doors up from her mother's cottage.");
        } else if (s.pc_sw_ending === "raided" || s.pc_sw_ending === "heist") {
          out.push("With her mother's debt note burned to ash and Kelm's grip broken, she remains in her own place two doors up from her mother's cottage" + (truthy(s.pc_sw_lina_cold) ? ", though she turned cold after you took the whole purse she carried out." : "."));
        } else if (s.pc_sw_ending === "blackmail") {
          out.push("After you forced Kelm to burn her mother's debt note under threat of the Viscountess's patrol, she stayed in her own place beside her mother's cottage, free of his reach.");
        } else if (s.pc_sw_ending === "escaped") {
          out.push("You guided her down to a pre-dawn oil cart bound for Hartwell, where she meant to start fresh around the oil yards.");
        } else if (s.pc_sw_ending === "sold_out") {
          out.push("You gave her hiding place to Bailiff Kelm for seven silver marks, and his men dragged her back up the hill.");
        }
        if (Number(s.lv_trysts) > 0 && !truthy(s.pc_sw_lina_cold)) {
          out.push("She lives in her late father's old olive store on the lowest terrace, one whitewashed room with a hearth and a bed in the alcove. Her door is open to you for a meal or a night, and some weeks for more than that.");
        }
        if (truthy(s.pc_sw_lina_close) && !truthy(s.pc_sw_lina_cold)) {
          out.push("The night she hid in your upstairs room at The Green Branch left an unspoken closeness between you.");
        }
        return out;
      },
      see: ["palmcote", "bailiff_kelm", "house_ferrand", "odda_pellam"]
    },

    {
      id: "bailiff_kelm", category: "people", title: "Bailiff Kelm",
      sub: "Yard bailiff for House Ferrand",
      role: "Pressing-yard bailiff, Palmcote",
      tags: ["Palmcote", "Hartwell"],
      aliases: ["Kelm", "bailiff", "pressing house"],
      link: ["Bailiff Kelm", "Kelm"],
      unlock: "met_bailiff_kelm",
      body: function (s) {
        var out = [
          "A thickset human bailiff in his late forties with grey stubble, a heavy jaw, and a dark wool coat, overseeing [[house_ferrand|House Ferrand]]'s weighing scale and stone pressing house above [[palmcote|Palmcote]]."
        ];
        if (truthy(s.pc_sw_proof_verified)) {
          out.push("He bored out House Ferrand's brass scale weights and packed them with lead shot, so the villagers' baskets weighed light and he could sell the extra oil for himself.");
        }
        if (truthy(s.pc_sw_kelm_dead)) {
          out.push("He died fighting to protect his rigged scales and strongbox.");
        } else if (s.pc_sw_ending === "exposed") {
          out.push("Caught with rigged weights before [[nora_greer|Nora Greer]], he lost his post and the pressing house.");
        } else if (s.pc_sw_ending === "blackmail") {
          out.push("Under threat of the Viscountess's patrol seeing his rigged weights, he burned Berta Verner's debt note and paid five silver marks for his silence.");
        } else if (s.pc_sw_ending === "sold_out" || s.pc_sw_ending === "betrayed_early") {
          out.push("He paid you in silver to hand over Lina Verner and recover his missing box.");
        }
        return out;
      },
      see: ["palmcote", "house_ferrand", "lina_verner", "nora_greer"]
    },

    {
      id: "daven_marsh", category: "people", title: "Daven Marsh",
      sub: "Hartwell cattle buyer and tax collector",
      role: "Cattle buyer & tax collector, Hartwell",
      tags: ["Oxworth", "Hartwell", "Trade"],
      aliases: ["Daven", "Marsh", "tax collector", "cattle buyer"],
      link: ["Daven Marsh"],
      unlock: "met_daven_marsh",
      body: function (s) {
        var out = [
          "A loud, heavy-set human cattle buyer and tax collector out of Hartwell in his early forties, wearing fur-trimmed wool and traveling with two hired drovers. He hired you at The [[oxworth|Yoke & Horn]] to kill an armored beast in the south sinkholes and recover his locked leather saddlebag."
        ];
        if (truthy(s.ox_hh_book_read)) {
          out.push("Inside his saddlebag sat two sets of tax books proving he charged Oxworth herders double as foreign stock and pocketed more than forty silver marks behind Hartwell's back.");
        }
        if (truthy(s.ox_hh_daven_dead)) {
          out.push("He died fighting in the muddy cart yard behind The Yoke & Horn.");
        } else if (s.ox_hh_ending === "exposed_to_bram") {
          out.push("After you gave his double tax books to [[bram_tallow|Bramwell \"Bram\" Tallow]], Oxworth cattlemen bound him for the Hartwell road patrol.");
        } else if (s.ox_hh_ending === "extorted") {
          out.push("You forced him to pay heavily in the cart yard to buy back his crooked tax books before riding back to Hartwell.");
        } else if (s.ox_hh_ending === "paid_clean") {
          out.push("He paid six silver marks once you brought back the beast's jaw and his unopened saddlebag.");
        }
        return out;
      },
      see: ["oxworth", "vera_marsh", "bram_tallow"]
    },

    {
      id: "vera_marsh", category: "people", title: "Vera Marsh",
      sub: "Wife of Daven Marsh, of Hartwell",
      role: "Hartwell townswoman, visiting Oxworth",
      tags: ["Oxworth", "Hartwell"],
      aliases: ["Vera", "Marsh", "Widow Marsh"],
      link: ["Vera Marsh"],
      unlock: "met_vera_marsh",
      body: function (s) {
        var out = [
          "A tall, sharp-eyed human woman in her late twenties wearing dark green wool, married to [[daven_marsh|Daven Marsh]] for his stone house in Hartwell rather than his company. Dragged out to [[oxworth|Oxworth]] while he worked the cattle pens and night dice table, she quietly warned you about the rigged tax books inside his lost saddlebag."
        ];
        if (truthy(s.ox_hh_vera_bedded)) {
          out.push("While her husband threw bone dice downstairs at The Yoke & Horn, she invited you up to his rented room for the night.");
        }
        if (truthy(s.ox_hh_daven_dead)) {
          out.push("After Daven died in the cart yard, she slipped his gold signet ring off his finger and prepared to return to her house in Hartwell as Widow Marsh.");
        } else if (s.ox_hh_ending === "exposed_to_bram") {
          out.push("She watched Oxworth's cattlemen haul Daven away in rope without raising her voice, packing her trunks to return alone to Hartwell.");
        }
        return out;
      },
      see: ["oxworth", "daven_marsh", "sigrin_copperpot"]
    },

    {
      id: "willem_halstead", category: "people", title: "Willem Halstead",
      sub: "Innkeeper of The Turning Sail",
      role: "Innkeeper, The Turning Sail (Millstow)",
      tags: ["Millstow", "Hartwell", "Lodging"],
      aliases: ["Willem", "Halstead", "innkeeper", "Turning Sail"],
      link: ["Willem Halstead", "Willem"],
      unlock: "met_willem",
      body: function (s) {
        var out = [
          "The tall, lean human innkeeper of The [[millstow|Turning Sail]] in his late thirties, with pale skin, a neat brown beard flecked with grey, tied-back dark hair, and easygoing blue-grey eyes. He wears a heavy oatmeal linen shirt with rolled sleeves, a dark wool waistcoat, and an apron, with a faint oven burn scar across the back of his left hand."
        ];
        if (truthy(s.ml_ts_asked_self)) {
          out.push("Raised a baker's son in Hartwell, he married a Millstow miller's daughter and took over the old roadside house eight years ago. They split the work down the middle: she handles the morning baking, upstairs linen, and harvest help at her father's windmill while he tends the perch cauldron, cider cask, and common room.");
        }
        if (truthy(s.ml_ts_asked_traffic)) {
          out.push("He watches a steady mix of Hartwell grain wagons, Dunmow riders, and flat-bottomed skiffs putting in from Reedmere and Oatcroft, pointing travelers to the market yard or the lakeside landing for news.");
        }
        if (truthy(s.ml_ts_asked_lanterns)) {
          out.push("He has heard late boatmen coming in through the fog report hooded lanterns moving low along the southern cove toward the Oatcroft reeds, with locals split over whether it is night-poachers or smugglers running untagged goods across the lake.");
        }
        return out;
      },
      see: ["millstow"]
    },

    {
      id: "merrit_appleby", category: "people", title: "Merrit Appleby",
      sub: "Village head of Millstow",
      role: "Village Head, the Gathering Hall (Millstow)",
      tags: ["Millstow", "Hartwell"],
      aliases: ["Merrit", "Appleby", "village head"],
      link: ["Merrit Appleby", "Merrit"],
      unlock: "met_ml_head",
      body: function (s) {
        var out = [
          "The village head of [[millstow|Millstow]], a sturdy, round-cheeked halfling woman in her early fifties with sun-tanned skin, keen hazel eyes crinkling behind low-perched brass spectacles, and thick auburn-grey hair tucked under a plain linen kerchief. Wearing a faded blue wool vest over a shirt with rolled sleeves, she sits on a tall wooden chair with a worn leather satchel slung over its back.",
          "Crisp, practical, and briskly polite, she keeps Millstow's grain-measure books and shore-mooring tallies at the Gathering Hall while tending the slatted notice rack."
        ];
        if (truthy(s.ml_gh_asked_mills)) {
          out.push("She sums up Millstow in three words: wind, grain, and ovens. The two windmills on the rise grind grain for the southeastern shore, the bakers supply barley loaves for the Hartwell road, and lakeside skiffs bring in fresh perch.");
        }
        if (truthy(s.ml_gh_asked_roads)) {
          out.push("She lays out the four roads meeting Millstow (Hartwell, Fold Crossing, Verdant Way, and Maple Turn) alongside the calm-weather skiff crossings toward Dunmow, Reedmere, and Oatcroft.");
        }
        if (truthy(s.ml_gh_asked_trouble)) {
          out.push("She quietly notes two recent worries on the shore: fishing skiffs returning from the southern cove with slashed drift-nets and splintered lower planking, and lake-edge sheep bolting over a stone wall at night after something moved along the water.");
        }
        return out;
      },
      see: ["millstow", "willem_halstead", "orik"]
    },

    {
      id: "orik", category: "people", title: "Orik",
      sub: "Boatwright of Millstow's Lake Landing",
      role: "Boatwright, the Lake Landing (Millstow)",
      tags: ["Millstow", "Hartwell"],
      aliases: ["Orik", "boatwright", "Lake Landing", "boat-shed"],
      link: ["Orik"],
      unlock: "met_orik",
      body: function (s) {
        var out = [
          "The boatwright at [[millstow|Millstow]]'s Lake Landing, a broad-shouldered half-orc man in his mid-forties with weather-beaten olive-grey skin, blunted lower tusks, short black hair silvering at the temples, and steady brown eyes. Wearing a sleeveless oiled-leather vest over a coarse grey linen shirt with a canvas tool-roll belted at his hip, he works beside the tarred-timber boat-shed."
        ];
        if (truthy(s.ml_ld_asked_craft)) {
          out.push("After ten years hanging ribs on salt-water merchant hulls in Port Valen's shipyards, he settled on Azure Lake twelve years ago to build and patch flat-bottomed oak skiffs for Millstow, Oatcroft, and Reedmere.");
        }
        if (truthy(s.ml_ld_asked_lake)) {
          out.push("He warns travelers that afternoon winds swing hard out of the northwest across Azure Lake, reed beds choke the north and south banks, and any skiff caught by building clouds should hug the eastern shore back to Millstow's jetty.");
        }
        if (truthy(s.ml_ld_asked_hulls)) {
          out.push("He has patched two skiffs from the southern cove bearing deep, clean-angled waterline gouges unlike any rock scrape, and three nights back someone stole six lengths of seasoned oak planking and a small keg of pine pitch from his drying rack after sundown.");
        }
        return out;
      },
      see: ["millstow", "merrit_appleby", "willem_halstead", "sabine_kess"]
    },

    {
      id: "sabine_kess", category: "people", title: "Sabine Kess",
      sub: "Dunmow lake-smuggling quartermaster",
      role: "Smuggling quartermaster, Azure Lake",
      tags: ["Millstow", "Hartwell", "Dunmow", "Trade"],
      aliases: ["Sabine", "Kess", "quartermaster", "smuggler"],
      link: ["Sabine Kess", "Sabine"],
      unlock: "met_sabine_kess",
      body: function (s) {
        var out = [
          "A sharp-eyed human woman in her early thirties with dark hair pinned up by a carved bone pin, wearing an oiled canvas coat over dark wool and a silver-hilted dagger at her hip. Running untaxed Dunmow silver-ore and fine dyed wool across Azure Lake in black-tarred skiffs, she lifted six seasoned oak planks from [[orik|Orik]]'s rack after a twelve-foot Lake Jaw trapped her crew in Millstow's southern cove."
        ];
        if (truthy(s.ml_tt_sabine_bedded)) {
          out.push("While waiting out the beast's hunting wake in the boathouse loft over Dunmow plum brandy, you shared her blankets behind the crate stacks.");
        }
        if (!truthy(s.ml_tt_sabine_alive)) {
          out.push("She died in the bloody reckoning at Millstow's southern cove.");
        } else if (s.ml_tt_ending === "smuggler_deal") {
          out.push("After you killed the Lake Jaw, she paid you in stamped Dunmow silver and slipped out into the lake mist toward Oatcroft and Dunmow.");
        } else if (s.ml_tt_ending === "village_clean") {
          out.push("Confronted on the pier after the Lake Jaw fell, she cut her losses, abandoned Orik's oak and the Dunmow crates, and rowed back across Azure Lake alive.");
        }
        return out;
      },
      see: ["millstow", "orik", "merrit_appleby", "willem_halstead"]
    },

    {
      id: "renata_dray", category: "people", title: "Renata Dray",
      sub: "Innkeeper of The Golden Press",
      role: "Innkeeper, The Golden Press (Hartwell)",
      tags: ["Hartwell", "Lodging"],
      aliases: ["Renata", "Dray", "innkeeper", "Golden Press"],
      link: ["Renata Dray", "Renata"],
      unlock: "met_renata",
      body: function (s) {
        var out = [
          "The composed tiefling innkeeper of The [[hartwell|Golden Press]] in her mid-thirties, with warm bronze-red skin, swept-back dark horns, sleek black hair pinned neatly behind her ears, and cool pale-grey eyes. She wears a tailored dark plum wool waistcoat over crisp cream linen."
        ];
        if (truthy(s.ht_gp_asked_self)) {
          out.push("After ten years keeping books for a Port Valen Middle Ward shipping house, she bought the lease on The Golden Press six years ago, preferring Hartwell's practical oil merchants to Port Valen's guild inspectors.");
        }
        if (truthy(s.ht_gp_asked_falwick)) {
          out.push("She describes House Falwick's rule as a counting house with battlements: Viscountess Odile keeps clean cobbles, punctual watchmen, and sharp taxes, nursing a quiet rivalry with Langston over regional market charters.");
        }
        if (truthy(s.ht_gp_asked_town)) {
          out.push("She points travelers cleanly between Hartwell Market, Hartwell Hall, Hartwell Keep, Tradesmen's Row for town shops, and Stonehouse Lane beneath the keep wall.");
        }
        if (s.ht_rb_ending === "smashed") out.push("You cleared Room Four's trouble out of her hall before dawn, and she takes a copper off your room.");
        if (s.ht_rb_ending === "watch") out.push("You cleared Room Four's trouble out of her hall, with the watch sergeant on her doorstep by sunrise.");
        if (s.ht_rb_ending === "sold") out.push("She watched Crake walk out smiling, and has been cold with you since.");
        if (s.ht_rb_ending === "blood") out.push("Crake's men broke her upstairs door, and she shut her rooms to you while it was mended.");
        return out;
      },
      see: ["hartwell", "harland_kemp"]
    },

    {
      id: "the_myriad", category: "factions", title: "The Myriad",
      sub: "A crime guild out of Dunmow",
      tags: ["Western Vale", "Crime"],
      aliases: ["The Myriad", "Myriad"],
      link: ["The Myriad", "Myriad"],
      unlock: function (s) { return truthy(s.ht_rb_knows_myriad); },
      body: function (s) {
        var out = ["An organized crime guild operating out of Dunmow. Its enforcers run counterfeiting and debt work across the Western Vale."];
        if (s.ht_rb_ending === "smashed") out.push("Its man [[martin_crake|Martin Crake]] died in the stable yard of The Golden Press, and the coin-stamps he came for were hammered flat.");
        if (s.ht_rb_ending === "watch") out.push("Hartwell's watch took its coin-stamps as evidence, and [[martin_crake|Martin Crake]] left The Golden Press yard " + (truthy(s.ht_rb_crake_alive) ? "in irons." : "on a handcart."));
        if (s.ht_rb_ending === "sold") out.push("[[martin_crake|Martin Crake]] left Hartwell with the coin-stamps you sold him.");
        if (s.ht_rb_ending === "blood") out.push("[[martin_crake|Martin Crake]]'s crew left Hartwell with the tool chest.");
        return out;
      },
      see: ["martin_crake", "greta_brent"]
    },

    {
      id: "greta_brent", category: "people", title: "Greta Brent",
      sub: "Sister of Lukas Brent, from Dunmow",
      tags: ["Hartwell"],
      aliases: ["Greta", "Brent", "Greta Brent"],
      link: ["Greta Brent", "Greta"],
      unlock: function (s) { return truthy(s.met_greta_brent); },
      body: function (s) {
        var out = ["A human woman in her late twenties in a dusty brown wool cloak. Her brother Lukas took a room at The Golden Press and was found dead outside the north gate."];
        if (s.ht_rb_ending === "smashed") out.push("She went home to Dunmow with her father's chisels, and her brother's name stayed out of Hartwell Hall's books.");
        if (s.ht_rb_ending === "watch") out.push("The watch took her father's tool chest as evidence and summoned her to Hartwell Hall.");
        if (s.ht_rb_ending === "sold") out.push("She collected the chest from Room Four after Crake left, and wanted to know why he had gone so quietly.");
        if (s.ht_rb_ending === "blood") out.push("Crake's men carried off the chest, and she was left with nothing.");
        return out;
      },
      see: ["renata_dray"]
    },

    {
      id: "martin_crake", category: "people", title: "Martin Crake",
      sub: "Claimant at The Golden Press",
      tags: ["Hartwell"],
      aliases: ["Martin", "Crake", "Martin Crake"],
      link: ["Martin Crake", "Crake"],
      unlock: function (s) { return truthy(s.met_martin_crake); },
      body: function (s) {
        var out = ["A lean half-elf in his late thirties with a pale scar along his jaw, in a neat dark wool coat with brass buttons. He came to The Golden Press claiming a dead guest's tool chest against a debt."];
        if (truthy(s.ht_rb_knows_myriad)) out.push("He is an enforcer for [[the_myriad|The Myriad]].");
        if (s.ht_rb_ending === "smashed") out.push("He died in the stable yard of The Golden Press.");
        if (s.ht_rb_ending === "watch") out.push(truthy(s.ht_rb_crake_alive) ? "Hartwell's watch took him away in irons." : "He died in the stable yard of The Golden Press.");
        if (s.ht_rb_ending === "sold") out.push("He paid you fifteen silver marks for the coin-stamps and left before dawn.");
        if (s.ht_rb_ending === "blood") out.push("His crew broke open Room Four and left with the chest.");
        return out;
      },
      see: ["greta_brent", "renata_dray"]
    },

    {
      id: "harland_kemp", category: "people", title: "Harland Kemp",
      sub: "Town Steward of Hartwell",
      role: "Town Steward, Hartwell Hall (Hartwell)",
      tags: ["Hartwell", "Western Vale"],
      aliases: ["Harland", "Kemp", "Steward", "Town Steward"],
      link: ["Harland Kemp", "Steward Harland Kemp"],
      unlock: "met_ht_steward",
      body: function (s) {
        var out = [
          "The Town Steward of [[hartwell|Hartwell]] for House Falwick, a lean, brisk human man in his early fifties with silver-streaked dark hair combed flat and observant pale-blue eyes. Wearing a slate-blue wool coat fastened with House Falwick's brass clasp, he oversees the clerks' counters and Contract Board in Hartwell Hall."
        ];
        if (truthy(s.ht_hl_asked_duties)) {
          out.push("He handles oil-press weigh-rolls, road warrants, trade charters, and village dispatches from Palmcote, Oxworth, and Millstow, referring noble petitions up to Viscountess Odile Falwick at Hartwell Keep.");
        }
        if (truthy(s.ht_hl_asked_langston)) {
          out.push("He frames Hartwell's quiet friction with Langston diplomatically: House Falwick is sworn true to Countess Avelina, but Viscountess Odile believes a town pressing half the Vale's oil deserves regional market standing equal to Langston's old charter.");
        }
        return out;
      },
      see: ["hartwell", "renata_dray"]
    },

    {
      id: "tamsin_webb", category: "people", title: "Tamsin Webb",
      sub: "Outfitter of The Measure & Pack",
      role: "General storekeeper, Tradesmen's Row (Hartwell)",
      tags: ["Hartwell", "Trade"],
      aliases: ["Tamsin", "Webb", "Measure & Pack"],
      link: ["Tamsin Webb"],
      unlock: "met_tamsin",
      body: function (s) {
        var out = [
          "The trim, sharp-eyed human outfitter running The Measure & Pack on [[hartwell|Hartwell]]'s Tradesmen's Row, in her late forties with grey-streaked chestnut hair pinned tight, weathered hands, dark brown eyes, and an olive-green wool bodice under a canvas apron."
        ];
        if (truthy(s.ht_st_asked_road)) {
          out.push("She supplies Vale couriers, oil-wagon crews, and travelers bound north toward the Crags with rope, hooded lanterns, lamp oil, waxed oilcloth, and camp gear.");
        }
        return out;
      },
      see: ["hartwell", "gavin_holt"]
    },

    {
      id: "gavin_holt", category: "people", title: "Gavin Holt",
      sub: "Blacksmith of The Anvil & Bit",
      role: "Blacksmith & armorer, Tradesmen's Row (Hartwell)",
      tags: ["Hartwell", "Trade"],
      aliases: ["Gavin", "Holt", "Anvil & Bit", "smith"],
      link: ["Gavin Holt"],
      unlock: "met_gavin",
      body: function (s) {
        var out = [
          "The broad-shouldered human blacksmith running The Anvil & Bit on [[hartwell|Hartwell]]'s Tradesmen's Row, in his late forties with close-cropped brown hair, grey jaw stubble, steady dark-hazel eyes, and a scorched leather apron."
        ];
        if (truthy(s.ht_sm_asked_craft)) {
          out.push("After twelve years shoeing chargers and riveting mail for House Falwick's riders, he leased the town forge to keep the watchmen's blades dressed while forging practical weapons and armor for Vale travelers.");
        }
        if (truthy(s.ht_sm_asked_iron)) {
          out.push("Because House Gault has no local iron mines, every bar on his rack arrives from Stenmark via Gilded Scales wagons, making him eager to buy back sound blades, mail, and scrap steel.");
        }
        return out;
      },
      see: ["hartwell", "tamsin_webb", "ilsa_darrow"]
    },

    {
      id: "ilsa_darrow", category: "people", title: "Ilsa Darrow",
      sub: "Clothier of The Awl & Fleece",
      role: "Clothier & bootmaker, Tradesmen's Row (Hartwell)",
      tags: ["Hartwell", "Trade"],
      aliases: ["Ilsa", "Darrow", "Awl & Fleece", "clothier"],
      link: ["Ilsa Darrow"],
      unlock: "met_ilsa",
      body: function (s) {
        var out = [
          "The tall, lean half-elf clothier running The Awl & Fleece on [[hartwell|Hartwell]]'s Tradesmen's Row, in her early forties with raven hair braided back over slightly pointed ears, cool grey eyes, and a weathered brown leather work apron over a coarse grey knit sweater."
        ];
        if (truthy(s.ht_cl_asked_row)) {
          out.push("She works Broadmead wool and Oxworth oxhide into heavy coats, waxed hoods, and hobnailed boots built for riders crossing the cold Western Vale downs and border forts.");
        }
        if (truthy(s.ht_cl_asked_craft)) {
          out.push("She spent ten winters following a drover's circuit between Dunmow and the northern crags, mending boots, saddlebags, and greatcoats by campfire light before saving enough silver to lease a workroom in Hartwell.");
        }
        if (truthy(s.ht_cl_asked_road)) {
          out.push("She admits she still misses clean frost on the high downs at sunrise, though never enough to trade a dry timber floor and a drawing hearth for frozen boot-laces under canvas.");
        }
        return out;
      },
      see: ["hartwell", "tamsin_webb", "gavin_holt"]
    },

    {
      id: "rowland_shaw", category: "people", title: "Rowland Shaw",
      sub: "Knight-Captain of Hartwell Keep",
      role: "Knight-Captain of the Gate, Hartwell Keep (Hartwell)",
      tags: ["Hartwell", "House Falwick"],
      aliases: ["Rowland", "Shaw", "Knight-Captain Shaw", "Captain Shaw", "Captain Rowland Shaw", "Gate Captain"],
      link: ["Knight-Captain Rowland Shaw", "Knight-Captain Shaw", "Rowland Shaw"],
      unlock: "met_ht_captain",
      body: function (s) {
        var out = [
          "The lean, square-shouldered knight who commands the gate at [[hartwell|Hartwell Keep]], in his late forties with close-cropped grey-streaked brown hair, cool slate-blue eyes, a weathered jaw, and a plain steel gorget over House Falwick's forest-green and gold surcoat."
        ];
        if (truthy(s.ht_kp_asked_garrison)) {
          out.push("He oversees House Falwick's forty-man household company of riders and halberdiers, keeping the Palmcote, Oxworth, and Millstow roads patrolled and the press-house tax chests guarded.");
        }
        if (truthy(s.ht_kp_asked_family)) {
          out.push("He speaks with plain respect for Viscountess Odile Falwick, her merchant-connected consort Milo Falwick, and their sharp, hard-riding heir Wren Falwick.");
        }
        return out;
      },
      see: ["hartwell", "harland_kemp"]
    },

    {
      id: "osbert_waddon", category: "people", title: "Osbert Waddon",
      sub: "Owner of the oil storehouse off Hartwell's climbing street",
      role: "Oil merchant, Hartwell",
      tags: ["Hartwell", "Trade"],
      aliases: ["Osbert", "Waddon", "oil storehouse"],
      link: ["Osbert Waddon"],
      unlock: "met_osbert",
      body: function (s) {
        var out = [
          "A stout human merchant of about fifty with a narrow fringe of sandy hair and a deep cleft in his chin, who runs the blue-doored oil storehouse above the first press in [[hartwell|Hartwell]]."
        ];
        if (s.ht_od_proof === "receipt" || s.ht_od_proof === "admission" || s.ht_od_proof === "witness") {
          out.push("To save on night-watchman wages, he bought a young guard mimic disguised as an oak strongbox, cut its feed when it ate too much, and said nothing after it vanished into his cellar.");
        }
        if (s.ht_od_ending === "restitution") {
          out.push("Confronted with proof of the purchase, he paid [[ellis_thacker|Ellis Thacker]] three silver marks for his recovery and put [[wilf_henshaw|Wilf Henshaw]]'s night shift back in writing.");
        } else if (s.ht_od_ending === "silence") {
          out.push("He paid two extra silver marks to keep the purchase out of Hartwell Hall's records, leaving Ellis without sick pay and handing the night keys to one of his loaders.");
        } else if (s.ht_od_ending === "hungry_cellar") {
          out.push("After the cellar contract failed, he chained the blue loading doors and sold off his upper-floor oil stock at half price to hire a dearer hand.");
        }
        return out;
      },
      see: ["hartwell", "ellis_thacker", "wilf_henshaw"]
    },

    {
      id: "ellis_thacker", category: "people", title: "Ellis Thacker",
      sub: "Jar carrier at Osbert Waddon's oil storehouse",
      role: "Storehouse carrier, Hartwell",
      tags: ["Hartwell", "Trade"],
      aliases: ["Ellis", "Thacker"],
      link: ["Ellis Thacker"],
      unlock: "met_ellis",
      body: function (s) {
        var out = [
          "A long-armed young human loader at [[osbert_waddon|Osbert Waddon]]'s oil storehouse in [[hartwell|Hartwell]], with a nose broken well over to one side. He was mauled from wrist to elbow when he reached for the cellar latch and had to be hauled up the slope in the canvas sling."
        ];
        if (s.ht_od_ending === "restitution") {
          out.push("Osbert paid him three silver marks and put his place back in writing so he could let his arm heal for a full week without rushing back to the heavy jars.");
        } else if (s.ht_od_stage === "settled") {
          out.push("Paid strictly by the jar, he had to sit out a week without wages while his right arm healed.");
        }
        return out;
      },
      see: ["hartwell", "osbert_waddon", "wilf_henshaw"]
    },

    {
      id: "wilf_henshaw", category: "people", title: "Wilf Henshaw",
      sub: "Former night watchman at Hartwell's oil storehouse",
      role: "Night watchman, Hartwell",
      tags: ["Hartwell", "Trade"],
      aliases: ["Wilf", "Henshaw"],
      link: ["Wilf Henshaw"],
      unlock: "met_wilf",
      body: function (s) {
        var out = [
          "A thickset human man with grey curls and a deep notch in one ear who worked the night shift at [[osbert_waddon|Osbert Waddon]]'s oil storehouse in [[hartwell|Hartwell]] until Osbert paid him off mid-shift the night a dealer brought in a brass feeding bowl and an oak box."
        ];
        if (s.ht_od_ending === "restitution") {
          out.push("With Osbert's signed offer in his cap, he returned to his old night shift beside the loading bay.");
        } else if (s.ht_od_ending === "hungry_cellar") {
          out.push("After the storehouse shut its cellar, he took on work carrying flour for the baker downstairs from his lodging.");
        }
        return out;
      },
      see: ["hartwell", "osbert_waddon", "ellis_thacker"]
    }

  ]);
})();
