/*
 * RP KNOWLEDGE: THE GREY MARCHES (kingdom-wide pool). What people living in the Marches know of this kingdom, its four
 * regions/duchies, and its places. Characters from other kingdoms do not include this pool (they only share a future
 * continent-level pool unless traveled). Inside this kingdom pool:
 *   - Capitals & realm-wide facts (Port Valen, Dunmow, the four regions): no commonIn — known across the whole kingdom.
 *   - Major road/market towns (Alderford, Timbermouth, Langston, Hartwell, Brandreth, Gryke): commonIn includes
 *     "grey_marches" plus their own region/local pools — known at common level across the kingdom, and upgraded to
 *     learned for learned characters of their own region/town.
 *   - Small villages & hamlets (Barleycross, Ashrun Holt, Redvein, Oxworth, Palmcote, etc.): commonIn lists only their
 *     own region/local pools — unknown outside their region unless a character has grey_marches: "learned".
 * Format: rp-knowledge/registry.js.
 */
RPKnowledge.pool("grey_marches", {
  title: "The Grey Marches",
  entries: [

    /* ------------------------------------------------------------------ THE REALM */

    {
      id: "grey_marches", title: "The Grey Marches", aliases: ["the Marches", "the frontier", "the borderland"], see: "grey_marches",
      common: "The frontier country on Caldren's southern coast, split by the Grey River, which runs south to Port Valen. Four powers hold it: the Gaults at Dunmow (grain, hemp, horses), the Scales in Port Valen (money, barges, tolls), the Baron up in Stenmark (iron) and the warlord in the bog (peat). None of them can close a road without going short.",
      learned: "The frontier country on the southern edge of Caldren, between the coast and the northern highlands: highland valleys north of the Grey River, downland and farms west of it, peat bog and reed flats east of it. Countess Avelina Gault holds the Western Vale from Dunmow; the Gilded Scales' Council of Factors governs the Valen Reach from the free city of Port Valen; Baron Aldous Karr holds Stenmark, between the Ironcrags and the Coldspine; Warlord Skell holds the Great Sedge from Gryke. Iron, grain and fuel tie them together: each holds something the others need. Most titles rest on imperial patents nobody has renewed since the legions left."
    },
    {
      id: "grey_river", title: "The Grey River", aliases: ["the Grey", "the river"], see: "grey_river",
      common: "The great river of the Marches, running south to Port Valen and the sea. Barges and tolls on it belong to the Scales.",
      learned: "The river that splits the Marches, running south from the weir at Alderford to Port Valen, where it meets the Ashrun and spreads into the estuary. The Gilded Scales hold its barges and toll-gates."
    },
    {
      id: "meridian_empire", title: "The Meridian Empire", aliases: ["the Empire", "the legions", "imperial"], see: "meridian_empire",
      common: "The Empire ruled here once. Its legions left about thirty years ago and never came back. The great stone causeways, weirs and river booms are what it left.",
      learned: "The Empire took its name from Meridian, its heartland on Caldren. It was failing for centuries before it fell: bureaucratic rot, warring client kingdoms, rebellions and border wars. Its legions withdrew thirty years ago and its center went silent without ever giving up its frontier holdings. Its former territories are now divided among successor states, free cities, and local lords."
    },
    {
      id: "broken_crown_war", title: "The Broken Crown War", aliases: ["the old war", "the war"], see: "broken_crown_war",
      common: "The old war folk still curse, about thirty years back, when the Marches and the other provinces rose against the Empire.",
      learned: "The Broken Crown War was a series of overlapping revolts for independence across the Empire's territories thirty years ago. Local lords and cities fought under their own leaders. The Crown lacked the money and troops to put the revolts down, and fighting reached the Meridian heartland before imperial rule collapsed."
    },

    {
      id: "church_true_sun", title: "The Church of the True Sun", aliases: ["the Church", "the True Sun", "the Sun-Father", "Sun-Father", "the High Prelate"], see: "church_true_sun",
      common: "The church of the Marches. It honors many gods and saints and gives the high altar to the Sun-Father, god of oaths, rulers and high justice. Its cathedral stands above the Council Hall in Port Valen, and chapels and roadside shrines keep their own devotions. Out in the country, folk often pray first to his daughter, Saint Althea. Stenmark has none of his temples and keeps three older gods: Haldr, Varn and Yrsa.",
      learned: "The recognized church of Port Valen and the parishes round it. It honors many gods and saints and holds the Sun-Father highest in oaths, rulers and high justice. High Prelate Odran Marrow speaks for it before the Council, the merchant houses and visiting lords; deacons keep its records and rites, and sisters and friars do the work of its chapels. Within it, Veyra the Dawn-Warden guards the threshold of the dead, and the Order of Radiant Light keeps old wards in her name."
    },
    {
      id: "saint_althea", title: "Saint Althea", aliases: ["Althea", "the Mender", "Althea of the Shroud"], see: "saint_althea",
      common: "Saint Althea the Mender, daughter of the Sun-Father and the frontier's own saint: patroness of needle, loom, herb and bandage, and of those who mend what violence tears. Weavers, watermen and common folk pray to her first, and rivermen leave pebbles polished by the current at her altar before the downriver run."
    },
    {
      id: "contractors_insignia", title: "The Contractor's Insignia", aliases: ["Insignia", "the Insignia", "an Insignia", "contractor's disc"], see: "contractors_insignia",
      common: "The palm-sized brass disc that halls in the Reach and the Vale sell to hired hands for a silver mark. It is bound to its bearer and cannot be forged, and it shows their name, their standing with each realm or house that registered them, and any open contract. Clerks read and sign it with a touch of gold or a gemstone.",
      learned: "The enchanted credential used across most of the civilized world to track hired hands; in the Reach and the Vale it is a brass disc sold for a silver mark. It binds to the bearer's soul, so not even magic that changes a face can forge it, and it carries their name, their standing with each realm or institution that registered them, and the terms of any open contract. Officials wake and read it with a gold or gemstone focus; mages need none."
    },
    {
      id: "letters_of_credit", title: "Letters of Credit", aliases: ["Letter of Credit", "a letter of credit", "the bank", "banking", "the counting house", "a deposit"], see: "letters_of_credit",
      common: "The Gilded Scales keep money for anyone with ten Gold Crowns or more to put down. The sum goes in their book and on a sealed Letter of Credit, and the head house in Port Valen and the Factor's Halls at Alderford and Timbermouth all pay out and take in against the same letter. A robber can take a purse, but not what is on a letter.",
      learned: "The Gilded Scales' banking, built so river trade can move without coin chests on roads full of bandits. Merchants and companies leave coin at a counting house and take a wax-sealed Letter of Credit, opened at ten Gold Crowns or more, and the sum is kept in the counter's book. The head house in Port Valen and the Factor's Halls at Alderford and Timbermouth pay out and take in against the same letter."
    },

    /* ------------------------------------------------------------------ THE FOUR REGIONS */

    {
      id: "western_vale", title: "The Western Vale", aliases: ["the Vale", "the Gaults", "Gault country"], see: "western_vale",
      common: "The open farm country west of the Grey River: grain, hemp, vineyards, sheep and horses. The Gaults rule it from Dunmow, a walled city on a lake.",
      learned: "Open grassland and river-fed farms west of the Grey, with market towns such as Fallowfield and Langston. House Gault rules it from Dunmow on Azure Lake. Coombe Gap leads east to the river; Iron Gap climbs east into Baron Karr's Stenmark."
    },
    {
      id: "valen_reach", title: "The Valen Reach", aliases: ["the Reach", "the Scales", "the free city"], see: "valen_reach",
      common: "The coastal and inland country run from Port Valen, from the salt flats up through the river towns to the Coldspine foothills. The Scales run its trade, barges and tolls.",
      learned: "The coastal and inland territory governed from Port Valen, a free city since the Old Charter of Meridian, spanning the tidal flats, eastern grainlands, the Grey and Ashrun valleys, the Longshade edge and the southern Coldspine foothills. It has no king or hereditary ruler: the Gilded Scales' Council of Factors governs through factors, customs houses, toll collectors and courts, and relies on local militias and chartered sellswords rather than a standing army. Formal documents style it the Free City of Port Valen and the Valen Reach."
    },
    {
      id: "stenmark", title: "Stenmark", aliases: ["the Ironcrags", "the Crags", "Baron", "Karr", "the highlands"], see: "stenmark",
      common: "The high country under the Ironcrags, where the iron comes from. The Baron there is a hard man, and his tax riders take grain by force.",
      learned: "Baron Aldous Karr's barony, high open country between the Ironcrags in the north, where the mines and forges are, and the Coldspine in the south. Karr's Keep stands twelve miles north of the market town of Brandreth. His guards hold the roads south through Black Pike Gate and west through Iron Gap. His steel tax has emptied some of the highland shops."
    },
    {
      id: "great_sedge", title: "The Great Sedge", aliases: ["the Sedge", "the bog", "the fen", "the warlord", "Skell"], see: "great_sedge",
      common: "The bog country east of the causeway: peat, reeds, eels and black water. A warlord holds it, and only the fen people know the dry paths.",
      learned: "Peat bog, reed beds and black meres east of the causeway. Warlord Skell holds it from Gryke, an old legion fort sinking into the fen, and takes tribute in peat, eels and spearmen. Its towns stand on piles; its brushwood tracks are known only to the fen people."
    },

    /* ------------------------------------------------------------------ THE VALEN REACH */

    {
      id: "port_valen", title: "Port Valen", aliases: ["Valen", "the port", "the city"], see: "port_valen",
      common: "The big port city where the Grey River meets the sea, full of ships, sellswords and Scales money. It climbs the slope behind its harbor in grey stone terraces, rich at the top and poor down by the canal.",
      learned: "A free city since the Old Charter of Meridian, where the Grey and the Ashrun meet and spread into the estuary. From Civic Heights its Council and factors administer the whole Reach. It runs down in layers: the Heights and the Patrician Quarter, the workshops of the Middle Ward, the harbor quays, and Dredge-End by the canal, old, poor and run by the Black Oath."
    },
    {
      id: "alderford", title: "Alderford", aliases: ["the weir"], see: "alderford", commonIn: ["grey_marches", "valen_reach", "stenmark"],
      common: "A river town at the old imperial weir where the highland road meets the head of the Grey. Sawmills, curing lofts and barges loading salt fish for the run downriver.",
      learned: "A small salt-and-plank town built around an imperial limestone weir at the head of the Grey, where the highland road comes down from Stenmark. Salt comes up the High Grey Road from Valen; the river catch is cured and packed into firkins for the barges. The Scales' barges and freight rates carry the power there, not the town."
    },
    {
      id: "whitefold", title: "Whitefold", aliases: [], see: "whitefold", commonIn: ["valen_reach", "redvein"],
      common: "A sheep-and-quarry village at the southern foot of the Coldspine, north of Alderford: fold yards and lambing sheds, and lime kilns under a pale quarry face.",
      learned: "Low stone steadings on the pale ground under the Coldspine, where the Limestone Cut road meets the foothill road to Redvein. Its work is split between the flocks, baled at the shared Fleecefold, and the quarry's cut stone and lime."
    },
    {
      id: "redvein", title: "Redvein", aliases: [], see: "redvein", commonIn: ["valen_reach", "redvein"],
      common: "A mining village in the Coldspine foothills north of Alderford, under red spoil heaps. Ore goes down to Alderford by wagon.",
      learned: "A mining village in a fold of the Coldspine's southern foothills on the Eastcut Road. Ore is sorted, weighed and sold at the yard before the mine mouths; the Gather House handles its public business and the Red Lantern is its inn."
    },
    {
      id: "timbermouth", title: "Timbermouth", aliases: [], see: "timbermouth", commonIn: ["grey_marches", "valen_reach", "timbermouth"],
      common: "A timber road town at the edge of the Longshade forest, on the Ashrun. Sawmill, ash timber and a Scales factor's hall.",
      learned: "A road town of timber houses around a paved square at the edge of the Longshade, with roads toward the river, the forest and the farm country. The Ashrun turns its sawmill, graded ash stands under open sheds, and the Gilded Scales keep a factor's hall on the square."
    },
    {
      id: "barleycross", title: "Barleycross", aliases: [], see: "barleycross", commonIn: ["valen_reach", "timbermouth"],
      common: "A farming village near Timbermouth where four farm roads meet: barley, oats, hay and a grain mill on the brook.",
      learned: "An unwalled village of some forty farmsteads around a broad common, with a grain mill on the brook and a timber Gathering Hall. Households sell farm goods from baskets at their gates."
    },
    {
      id: "ashrun_holt", title: "Ashrun Holt", aliases: ["the Holt"], see: "ashrun_holt", commonIn: ["valen_reach", "timbermouth"],
      common: "A village of log houses in a clearing in the Longshade, where cutters, charcoal burners and trappers live. A great old ash hung with ribbons stands at its middle.",
      learned: "A village of log houses in a clearing in the Longshade, where cutters, charcoal burners and trappers live. A great old ash hung with ribbons stands at its middle. A forest village where the Ashrun comes out from under the trees. Families stack marked log decks on the stream bank and send timber down to Timbermouth; carters wait by the stream to buy."
    },
    {
      id: "longshade", title: "The Longshade", aliases: ["the forest"], see: "longshade", commonIn: ["valen_reach", "timbermouth"],
      common: "The great dark forest west of Timbermouth, where the Ashrun begins. Folk keep to its edge.",
      learned: "A vast, dense forest of pine, oak and ash fed by the Ashrun's headwaters. Cutters, charcoal burners and trappers work its outer edge around Ashrun Holt; few go deep under the canopy."
    },
    {
      id: "brinewick", title: "Brinewick", aliases: [], see: "brinewick", commonIn: ["valen_reach"],
      common: "A salt village out on the tidal flats, inside an earth bank: brine beds and peat-fired pan sheds.",
      learned: "A village inside an earthen bank where the road meets the tidal flats. It makes salt by standing brine in shallow beds and boiling it in peat-fired pan sheds; salt and fish trade at its loading slip, and the raised Tide House is its refuge and council room."
    },
    {
      id: "marlcross", title: "Marlcross", aliases: ["the Milling Fair"], see: "marlcross", commonIn: ["valen_reach", "marlcross"],
      common: "A rye village on the eastern high ground where the High Grey Road meets three farm tracks. Its yearly Milling Fair is known for pies, prizes and a very public contest.",
      learned: "A rye village on the eastern high ground where the High Grey Road meets three farm tracks. Its yearly Milling Fair is known for pies, prizes and a very public contest. A village around an old stone cross and the Cross Hall. Its rye is weighed on the Grain Green and goes on to the drying floors, the windmill and raised storehouses."
    },
    {
      id: "black_sinks", title: "The Black Sinks Causeway", aliases: ["the causeway", "the Black Sinks", "the Sinks", "Black Sinks Gatehouse", "the gatehouse"], see: "black_sinks", commonIn: ["valen_reach", "great_sedge"],
      common: "The old imperial road across the Sinks, between the bog and the range: the only ground there that still carries wheels. Gilded Scales militia keep the gatehouse at its eastern end and check the wagons that pass.",
      learned: "An imperial dike-road across the Sinks with a squat gatehouse at its eastern end. The Iron Carrion company took the gatehouse back from an Aruaca war party for Valen, and Gilded Scales militia hold it now, checking cargo, toll papers and wagons before they pass to the eastern tracks."
    },

    {
      id: "stonewatch", title: "Stonewatch", aliases: [], commonIn: ["valen_reach", "stenmark"],
      common: "The Gilded Scales' fort across the one gap in the Coldspine that wagons can use, north of the Crossfield Road. Everything that goes between the highlands and the lowlands passes under its walls, and Scales militia check cargo, toll papers and travellers."
    },
    {
      id: "fellgate", title: "Fellgate", aliases: [], commonIn: ["valen_reach", "western_vale", "timbermouth"],
      common: "A Gilded Scales fort at the western end of the Longshade, where the forest runs up against the foot of the Coldspine and leaves a wagon one narrow strip of ground. The timber road ends under its walls, Scales militia check travellers going on west, and the caravans between Timbermouth and Langston spend a night in its yard."
    },

    /* ------------------------------------------------------------------ THE WESTERN VALE */

    {
      id: "dunmow", title: "Dunmow", aliases: ["Azure Lake"], see: "house_gault",
      common: "The Gaults' walled city, on the shore of a great lake in the west of the Vale.",
      learned: "House Gault's walled seat on the shore of Azure Lake, with a wood along the lake's southwest side. Gault kept its storehouses shut and its gates manned when the legions left, and has held it since."
    },
    {
      id: "langston", title: "Langston", aliases: ["Langston Hall"], see: "langston", commonIn: ["grey_marches", "western_vale", "langston"],
      common: "A walled market town on the Vale's wagon road, held for the Countess: timber-framed houses with jutting upper floors around a cobbled market square and an old stone fountain, with a chapel tower above the roofs. Its mayor, a scarred half-orc woman, hears disputes in Langston Hall up the steps from the square. The Pickled Hen is its inn, a pale limestone Sun Temple stands on its eastern edge, and wool, hemp and grain wagons make up at the lot outside its gate.",
      learned: "A walled trading town on the Vale's wagon road, held directly by the Countess rather than any viscount; Gault's arms hang over Langston Hall, where Mayor Tanya Anathram, a half-orc, hears disputes. The Pickled Hen is its inn, the Order of Radiant Light keeps its Sun Temple, and wool, hemp and grain wagons make up at the lot outside its gate. The villages of Fallowmere, Barolo and Broadmead lie around it, and the Countess's Remount Yard is across the stream from Broadmead."
    },
    {
      id: "fallowmere", title: "Fallowmere", aliases: [], see: "fallowmere", commonIn: ["western_vale", "fallowmere"],
      common: "A quiet farming village west of Langston's fields, around a green and a goose pond. Its carts feed Langston with grain, beans and greens.",
      learned: "A village of whitewashed, thatched cottages on level farmland at the western edge of Langston's fields. Aubrey Fenn is its village head; the Grey Gander is its inn."
    },
    {
      id: "barolo", title: "Barolo", aliases: [], see: "barolo", commonIn: ["western_vale", "barolo"],
      common: "The wine village on a chalk rise east of Langston, among terraces of vines, with manor houses looking out over the Vale.",
      learned: "A stone-built village of growers and the centre of a wider vineyard country, east of Langston. Three houses dominate it: Veyre at the old manor on the crest, the Durnell wine merchants on the cart road, and Avenel at the lower farm. Hobart Thring is its village head; the Red Stave is its inn."
    },
    {
      id: "broadmead", title: "Broadmead", aliases: [], see: "broadmead", commonIn: ["western_vale"],
      common: "A sheep and cattle village on a damp meadow under a bare down, north-west of Langston. Drovers move flocks and wool carts from it to the Vale road.",
      learned: "A stone-and-thatch village along one rutted street and a humped bridge, its meadows cut up by fences of every age: branded post-and-rail around the best grass, older walls and hedges up toward the common on the down. Who may graze where is a running quarrel there."
    },
    {
      id: "hartwell", title: "Hartwell", aliases: ["the Viscountess", "Viscountess Odile", "Odile Falwick", "the patrol"], commonIn: ["grey_marches", "western_vale", "hartwell"],
      common: "The town where the villages under it sell their olives, oil, cattle and hides. The Viscountess Odile Falwick governs it, and her patrol rides the roads around it. Above her are the Gaults at Dunmow.",
      learned: "The viscounty town, seat of Viscountess Odile Falwick of House Falwick, who answers to Countess Avelina Gault. The downland, hillside and lakeside villages under it, Oxworth, Palmcote and Millstow among them, send their goods to its storehouses and markets. Minor noble houses with estates in those villages, such as House Ferrand, live in Hartwell, not on their land."
    },
    {
      id: "oxworth", title: "Oxworth", aliases: ["the cattle village", "the salting yard", "Yoke & Horn"], see: "oxworth", commonIn: ["western_vale", "hartwell", "oxworth"],
      common: "The cattle village on the open down west of Hartwell: holding pens, a salting shed and an inn called the Yoke & Horn. It lives on grass, salt and tallow.",
      learned: "A cattle and salting village on the down west-northwest of Hartwell, built around a rutted drove road. Bram Tallow, the village head, keeps the hall; Sigrin Copperpot keeps the Yoke & Horn. It cures salted beef and tallow for Hartwell's storehouses."
    },
    {
      id: "palmcote", title: "Palmcote", aliases: ["the olive village"], see: "palmcote", commonIn: ["western_vale", "hartwell", "palmcote"],
      common: "The olive village on a sunny slope above Hartwell: one steep lane of pale stone houses and terraces of olive trees all round. Everyone there picks, carts or presses olives.",
      learned: "A hillside olive village under Hartwell, a single steep lane with drystone terraces. Nora Greer is its village head. House Ferrand owns the estate at the crest: the terraces, the leases and the pressing house."
    },
    {
      id: "millstow", title: "Millstow", aliases: ["Azure Lake", "the milling village", "the windmills", "Turning Sail", "The Turning Sail"], see: "millstow", commonIn: ["western_vale", "hartwell", "millstow"],
      common: "The lakeside milling village on Azure Lake north-west of Hartwell: two windmills on the grassy rise, low cottages along the shore, a boat landing and an inn called The Turning Sail. It grinds grain and sends flour, barley loaves and lake perch down the Hartwell road.",
      learned: "A lakeside milling village on the southeastern shore of Azure Lake under Hartwell. Merrit Appleby, a halfling woman, is its village head; Willem Halstead keeps The Turning Sail, and Orik the boatwright patches flat-bottomed skiffs at the Lake Landing for Millstow, Oatcroft and Reedmere."
    },

    {
      id: "reedmere", title: "Reedmere", aliases: ["the Dry Step", "Reedmere Gathering Hall"], commonIn: ["western_vale", "hartwell", "millstow"],
      common: "A large flax and clay village on Azure Lake: one long, straight street of matching brick houses, running down from the flax fields to the water. It smells terrible in autumn, when the flax is left to rot in ponds. Its flat-bottomed skiffs put in at Millstow's landing.",
      learned: "A village of about eight hundred on Azure Lake, held by Countess Avelina Gault herself with no lord in between. It grows flax for linen and digs clay for Dunmow. After the Grey Rising, Dunmow gave houses and work in the clay pits to some of its old soldiers, and their children dig there now. The best clay is gone, and the pits that have been dug out fill with water and become part of the lake. The clay goes to Dunmow by barge from the Clay Landing, where Tobiah Loomis, a digger and a soldier's son, speaks for the others. On every working day there is a market around the village pump, where people sell flax, clay and fish from their own kitchen tables and carts bring in the rest. The long barn beside the pump is the Gathering Hall, where the villagers beat their flax. The village head, Ysanne Rushby, an elf who has held the post longer than anyone alive can remember, works at a bench there with everybody else, and the notice board is by the doors. Emeric Maddern, an old and very formal flax grower, lends his cart to anybody who asks. The inn at the top of the street is the Dry Step, which belongs to Dorrit Pottle, a very quiet young tiefling woman known for her fish stew. Perpetua Pottle, the old halfling woman who ran it for forty-six years and brought her up, gave it to her, and still sits by the fire telling everybody what to do."
    },
    {
      id: "oatcroft", title: "Oatcroft", aliases: ["the Blue Heron", "the Upturned Skiff"], commonIn: ["western_vale", "hartwell", "millstow", "harwick"],
      common: "A grain and fishing village on the southwestern shore of Azure Lake, where the Vale's rich families have summer villas along the water. The villas are full in summer and shuttered in winter. The road from Harwick runs to it by Caldby, and its skiffs cross to Millstow's landing.",
      learned: "A village of about six hundred on the southwestern shore of Azure Lake, held by Countess Avelina Gault herself with no lord in between. Her summer house stands in the middle of a row of noble villas, and families who want her favor take houses beside it. They come in spring and summer, hunt boar in the autumn and leave before winter. The villas pay the villagers good wages in season and nothing after it. They have pushed up the price of bread and fish, and their railings have closed off all but one of the old boat landings. Honora Lisle rents rooms and serves meals at the Blue Heron, the lakeside inn, which was her family's villa until the money ran out. Garrick Tench, a half-orc who used to fish, runs the Upturned Skiff, the fishermen's alehouse by the smoking sheds. It opens at midday and has no beds. The villagers who work at the villas and the ones who fish have sat at separate tables there since they fought over the shore. Marta Berrin, a dwarf stonecutter, is the village head. She measures the shore every year and writes to the Countess about the railings."
    },
    {
      id: "harwick", title: "Harwick", aliases: ["the Viscounty of Harwick", "Harwick Hall"], see: "harwick", commonIn: ["grey_marches", "western_vale", "harwick"],
      common: "A walled wool and leather town on rising ground in the west of the Vale, under an old castle on a crag of its own. The Viscount of Harwick, of House Reyner, holds it. Hides dry on frames and fleece waits in bales in its yards, and an old arena below the castle holds bouts every day and a tournament each season.",
      learned: "The seat of the Viscounty of Harwick, held by Viscount Baldric Reyner under Countess Gault, with Lord Aldric Penn of House Penn keeping the castle and its levy. Caldby, Esthorpe and the manor of Addercombe answer to it, and its musters man the Crown castles at Carrowmark and Dennholt. It lives on wool, leather and the levy, and is poorer than Hartwell and prouder of it."
    },
    {
      id: "esthorpe", title: "Esthorpe", aliases: ["the Archery Lodge", "the Bent Bow"], see: "esthorpe", commonIn: ["western_vale", "harwick", "oxworth"],
      common: "A small hamlet of fieldstone cottages around a green and a roofed well on the open grassland between Harwick and Oxworth. It raises laying hens, eggs and geese for the road and the garrisons, and is known for its archers: bow matches are shot at its Archery Lodge from spring to autumn.",
      learned: "A hamlet under Harwick, six miles from both Harwick and Oxworth, whose bowmen have shot for House Reyner for three generations. Halfway to Oxworth, a boundary stone by the Old Shearing Barn shows Reyner's silver hawk on one face and Falwick's gold stag on the other. Hugh Carver is its village head, Petra Larkin keeps the Bent Bow, and Orla Finch, a bowyer, runs the Archery Lodge."
    },
    {
      id: "addercombe", title: "Addercombe", aliases: ["Thorne Hall", "House Thorne", "Sir Gervase Thorne", "the Old Stirrup"], see: "addercombe", commonIn: ["western_vale", "harwick"],
      common: "A manor village in a sheltered fold at the foot of the mountain ridge south of Harwick: apple terraces, straw beehives and a walled muster yard, under a stone manor on the shoulder above. Levy recruits are counted and fitted out in its yard.",
      learned: "A true manor, held from House Reyner by Sir Gervase Thorne of Thorne Hall by knight-service rather than coin, with its own manor court; the householders choose their reeve at the autumn court for the knight to confirm. Marion Cole is reeve, Mabel Pryor keeps the Old Stirrup, and Rafe Sutton buys and sells old levy kit at the Old Levy Store."
    },
    {
      id: "caldby", title: "Caldby", aliases: ["the Bellwether"], see: "caldby", commonIn: ["western_vale", "harwick"],
      common: "A hill-farming and wool village stepped up a slope in the bare foothills, where the road from Harwick bends north toward Oatcroft, with the Azure Lake woods right against its fences. It sells raw wool, ash staves, charcoal, hides and salted hill meat.",
      learned: "A hill-farming and wool village under Harwick, stepped up a slope where the road bends north toward Oatcroft, with the Azure Lake woods against its fences. Colm Wetherby is its village head and Dagna Copperpot keeps the Bellwether. Its flocks have grazed the high pasture by custom for four generations, though the Viscount's parchment claims those slopes for Harwick."
    },
    {
      id: "carrowmark", title: "Carrowmark", aliases: ["Lord Ashdown", "House Ashdown"], see: "carrowmark", commonIn: ["western_vale", "harwick", "stenmark"],
      common: "The Countess's great stone fortress at the mouth of Iron Gap, where the Vale's downs give way to the Ironcrags. Its far gate is shut to everyone but the Gilded Scales' convoys, iron coming down the pass and grain going up.",
      learned: "A marcher fortress held directly for Countess Gault by Lord Corin Ashdown, whose white tower on rust red flies beside Gault's golden horse. Gault household men and seasonal levies from the Vale's houses hold it. Only Scales convoys pass the far gate, bar iron down from Stenmark and sealed grain back up, under Crown and Scales inspection. House Gault's Iron Gap constables work out of the castle, police the road at the Vale end of the pass and put out warrants."
    },
    {
      id: "dennholt", title: "Dennholt", aliases: ["Lady Hollis", "House Hollis", "the Pick and Bridle", "the penal quarry"], see: "dennholt", commonIn: ["western_vale", "harwick"],
      common: "A small grey stone castle where the downs meet the highland rock, over a white limestone quarry worked by prisoners sent from across the realm. Carters, quarrymen and off-duty guards live in the village below its walls.",
      learned: "A Crown marcher castle held for Countess Gault by Lady Perrin Hollis, whose black heron on ash-grey flies beside the golden horse. Prisoners cut building stone on its quarry benches under armed warders, and its riders patrol the rough highland edge, crossed by shepherds and smugglers rather than armies. Otis Harrow, a dwarf, keeps the Pick and Bridle."
    },

    /* ------------------------------------------------------------------ STENMARK AND THE SEDGE */

    {
      id: "vermilion_weald", title: "The Vermilion Weald", aliases: ["the Weald"], see: "vermilion_weald", commonIn: ["stenmark"],
      common: "The big forest east of Stenmark, named for its red-brown bark. Monsters and fey come out of it, and the Baron has forts along the edge.",
      learned: "A forest more than thirty miles long between Stenmark's eastern edge and the sea, named for the reddish-brown bark of its trees. Farther in, the ground turns to bog. Monsters, beasts and fey come out of it, and the Red Wardens hold three forts along its western edge to stop them."
    },
    {
      id: "brandreth", title: "Brandreth", aliases: ["Karr's Keep"], see: "karrs_keep", commonIn: ["grey_marches", "stenmark"],
      common: "Stenmark's market town, where the barony's iron ore is smelted into bars. Its furnaces never all go out, and half the houses are built of black slag because a fire took the old thatched ones in 411. Karr's Keep, the Baron's granite fortress, stands twelve miles north of it.",
      learned: "A town of about 2,200, twelve miles south of Karr's Keep by road, with the biggest market in Stenmark. It began about 600 years ago as a furnace at a stream crossing. A fire from the furnaces burned a third of it in 411 and killed fifty-two people, and thatch has been against the law since. The Baron lends the furnaces to seven families, who live well, while the furnace workers rent single rooms. A Steward appointed by the Baron runs the town with about sixty guards, and every village's dues are brought there and counted in autumn."
    },
    {
      id: "black_pike", title: "Black Pike", aliases: [], commonIn: ["valen_reach", "stenmark"],
      common: "The town at Stenmark's southern gate, seven miles north of Stonewatch, squeezed between a black peak and a ravine. Nearly all the food going north passes through it. Travelers pay a toll going in, and the guards search everyone coming out for runaways. Sixty-one people starved there in the winter of 413 with a full storehouse beside the gate.",
      learned: "A town of about 1,300, mostly human and halfling, that began as a toll on the south road about 500 years ago. The Empire built its wall and gate, and an unpaid garrison handed them to House Karr in 398 for a cartload of bread. In the winter of 413 snow closed the road from Stonewatch for nine weeks. The Steward wouldn't open the forts' storehouse without the Baron's word, and sixty-one people died before it came. Every household still leaves a loaf on the storehouse steps on the first night of heavy snow. The Steward runs the town and the gate with a sergeant and forty guards. Steel is smuggled south past them, and sometimes runaways, because some of the guards take bribes."
    },
    {
      id: "ashbrook", title: "Ashbrook", aliases: [], see: "ashbrook", commonIn: ["stenmark"],
      common: "A poor tenant-farming village in the high valleys. The Baron's riders burned it when his tax collectors came for the grain, salting cellars and all.",
      learned: "A tenant village in the high valley foothills, burned by Karr's riders while his collectors seized the grain tax by force. It is the example people give of the Baron's tax."
    },
    {
      id: "haverdale", title: "Haverdale", aliases: [], commonIn: ["stenmark"],
      common: "Stenmark's farm village, six miles from Brandreth: whitewashed houses on four straight lanes, and spears hung over the doors. The Baron's family gave the farms to people who fought for them in the Rising. A wet summer in 426 rotted the oats, and half the village has owed the Baron since.",
      learned: "A village of about 450, human and halfling, on the best farmland in Stenmark. The Empire settled retired soldiers there about 250 years ago, partly to watch House Karr. After the Grey Rising the Karrs drove them out and gave the farms to their own veterans. The dues didn't change after the wet summer of 426, so about half the village is in debt to the Baron, some of those veterans included."
    },
    {
      id: "stainbeck", title: "Stainbeck", aliases: [], commonIn: ["stenmark"],
      common: "An iron-mining village seven miles from the Baron's fort at Drossgate, on a stream that runs rust-brown. It grew up around a long house where travelers snowed in at Iron Gap could shelter, which is the village inn now. Gault's patrols have raided it twice, and people there don't trust anyone who comes in from the west.",
      learned: "A mining village of about 600, mostly human with some dwarves, digging iron ore near Iron Gap. It began about 300 years ago as a shelter for stranded travelers. Gault's patrols have raided it twice since the Grey Rising, and nine people died in the second raid. Afterward the Baron posted thirty soldiers and a sergeant there, in a stone barracks, and built a ditch and a chest-high wall on the west side. The wall covers the mine and the ore wagons but leaves the last row of houses outside it, and the village resents that."
    },
    {
      id: "argill", title: "Argill", aliases: [], commonIn: ["stenmark"],
      common: "A silver and coal village seven miles from Karr's Keep, begun as a camp for the Empire's convicts. The coal under the east end caught fire around 388 and still burns, and snow never settles on that street. The guards search everyone who leaves the mine.",
      learned: "A mining village of about 550 that digs silver and coal for the Baron. The Empire sent convicts there from every province about 400 years ago, and their descendants are the most mixed people in Stenmark. A coal seam under the east end caught fire around 388 and still burns, so a row of houses stands empty. Anyone caught with stolen silver is sentenced to the Red Wardens."
    },
    {
      id: "kolgarth", title: "Kolgarth", aliases: [], commonIn: ["stenmark"],
      common: "A dwarven steel village seven miles from Karr's Keep, with stone houses built into the slope and turf on the roofs. The steel tax has closed about a third of its forges, and those families went south. The dwarves are polite to strangers and tell them nothing.",
      learned: "A village of about 500, three in four of them dwarves, and the main source of Stenmark's steel. A dwarven clan wintered its goats there about 900 years ago. Eleven of its thirty forges have closed since 418 because of the steel tax. The Baron's Overseer collects the tax, but the dwarves settle their quarrels among themselves."
    },
    {
      id: "kettleby", title: "Kettleby", aliases: [], commonIn: ["stenmark"],
      common: "A noisy ironware village between Brandreth and the fort at Harrock, known for pots, nails and hinges. The Baron's soldiers moved five border hamlets there after the Rising, and the five have argued ever since. A bad well killed forty people in the winter of 420, and every well has been kept locked from then on.",
      learned: "A village of about 500, settled in 399 when Karr's soldiers cleared five hamlets off the eastern border to build the forts. Each hamlet still keeps its own green and picks someone to speak for it. It makes pots, nails and hinges, and it is the best off of Stenmark's villages. Forty people, mostly children, died of fever from a bad well in the winter of 420."
    },
    {
      id: "hawkrigg", title: "Hawkrigg", aliases: [], commonIn: ["stenmark"],
      common: "A windy ridge village of low stone houses under a broken beacon tower, seven miles from Black Pike, with the barony's main stone quarry below it. Its last Overseer hid how many grown people lived there, so that fewer were sent to the forts, and was painted red for it in 426. People there are kind to travelers and go quiet around the Baron's men.",
      learned: "A village of about 350 that quarries limestone for Stenmark's buildings, forts and furnaces. It descends from six families the Empire paid to keep a beacon on the ridge about 200 years ago. Its last Overseer under-reported the village for the muster for six years and was sentenced to the Red Wardens in 426, and the village had to make up the shortfall at once. The new Overseer came from Brandreth and is not liked."
    },
    {
      id: "thursby", title: "Thursby", aliases: [], commonIn: ["stenmark"],
      common: "A walled timber village near the Vermilion Weald, seven miles from the fort at Fenward. People have sworn oaths at its tall stone, sacred to Haldr One-Hand, since before the Empire. Something came out of the Weald one winter night in 424 and took twenty houses. The gate shuts at dusk, but nobody is left outside it.",
      learned: "A log village of about 400, human and half-orc, close to the western edge of the Weald. It grew up around an oath stone of Haldr One-Hand that is older than the Empire. The Empire built a temple of the Sun-Father over the stone, and the village pulled it down after the Grey Rising. Twenty houses were lost to an attack out of the Weald in the winter of 424. Everyone over fourteen takes a turn on the wall."
    },
    {
      id: "wetherfell", title: "Wetherfell", aliases: [], commonIn: ["stenmark"],
      common: "A sheep village under the Coldspine, six miles from Black Pike, its huts scattered over a mile of hillside. A spring blizzard in 419 killed eleven shepherds and most of the flock. People there are shy, but they never refuse anyone a bowl and a place by the fire.",
      learned: "A village of about 300, human and halfling, that began about 150 years ago as summer huts for Black Pike's shepherds. It sells wool and a little cheese and butter. A blizzard in the spring of 419 killed eleven shepherds and two sheep in three, and the village is still paying for the new flock. It is poor and quiet, and the Baron keeps no guards there."
    },
    {
      id: "keldrow", title: "Keldrow", aliases: [], commonIn: ["stenmark"],
      common: "A half-empty village under the Coldspine, and the only place in Stenmark that makes salt. The water comes out of the mountain warm and salty, and people boil it away in iron pans. The spring, the pans and the salt all belong to the Baron. Families who fell too far behind with what they owed were sent to the mine at Stainbeck, and about 150 people are left. Soldiers guard the salt, and look through everybody's pack on the way out.",
      learned: "A village that had about 300 people and has about 150, with thirty of its sixty houses lived in. It grew up around a warm salt spring about 200 years ago. It owes the Baron eighty sacks a month. His forts get theirs first, to salt meat for the winter, and he sells the rest. The spring has been getting weaker for years, so the same water makes less salt, but the Baron still wants eighty sacks. Eight soldiers and a sergeant guard it. Every honest sack carries the Overseer's stamp, a mountain with three lines under it, and salt without the stamp is stolen."
    },
    {
      id: "drossgate", title: "Drossgate", aliases: [], commonIn: ["stenmark"],
      common: "The Baron's fort at the Stenmark end of Iron Gap, built on a black bank of furnace waste. It's there to stop House Gault's raids, and only Gilded Scales wagons are let through. A length of the wall slid down in the thaw of 421 and took eight soldiers with it.",
      learned: "Karr's western fort, built in 399, the year after his house won its independence and needed a wall against House Gault. Furnace waste was tipped across the valley to make a bank, and the stone wall was added on top later. The bank still shifts, and a slide in the spring of 421 killed eight soldiers. A captain holds it with about 120 of the Baron's own soldiers, not Red Wardens. The Gilded Scales have a treaty with the Baron for sole use of the pass, and only their wagons are allowed through."
    },
    {
      id: "coldhearth", title: "Coldhearth", aliases: [], commonIn: ["stenmark"],
      common: "An abandoned iron-mining village at the end of a rough track off Orecart Cross. When the ore ran out the last families put out the fire and swept the hearth in every house, as people in Stenmark do when they leave a home for good. Nobody lives there now.",
      learned: "An iron-mining village, about 200 years old when it was abandoned in 387. The ore had been running thin for years. The last four families left together, after sweeping the hearth in every house. About forty roofless stone houses stand around a flooded mine mouth. It had another name once, and a few older people in Stainbeck still know it."
    },
    {
      id: "gryke", title: "Gryke", aliases: ["the sinking fort"], see: "great_sedge", commonIn: ["grey_marches", "great_sedge"],
      common: "The warlord's seat: an old legion fort out in the fen, slowly sinking into it.",
      learned: "The warlord's seat: an old legion fort out in the fen, slowly sinking into it. The legion fort whose garrison dissolved where it stood thirty years ago. Skell took command of the ruins and holds the Sedge from there."
    }
  ]
});
