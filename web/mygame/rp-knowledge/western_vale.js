/*
 * RP KNOWLEDGE: THE WESTERN VALE. What the Vale's own people know of their lords and country, past the realm pool's
 * entries on its towns. Facts from lorebook-data.js (house_gault, western_vale) and WESTERN_VALE_NOBILITY_PLAN.md.
 * Format: rp-knowledge/registry.js.
 */
RPKnowledge.pool("western_vale", {
  title: "The Western Vale",
  entries: [
    {
      id: "miriam_clough", title: "Miriam Clough", aliases: ["Loomgate Drapery", "Bastian Crewe", "Velvet Cuff Tailors"], see: "miriam_clough",
      common: "Miriam Clough keeps Loomgate Drapery on Weaver's Row in Dunmow. She's a human woman with short, tightly coiled black hair and a gap-toothed smile. She grew up in Reedmere and learned to weave in Dunmow. She trained Bastian Crewe, the tiefling who now dresses the gentry at Velvet Cuff Tailors on Larkridge."
    },
    {
      id: "hilda_griggs", title: "Hilda Griggs", aliases: ["Rope & Crock Provisions", "Rope and Crock", "Weaver's Row"], see: "hilda_griggs",
      common: "Hilda Griggs runs Rope & Crock Provisions at the foot of Weaver's Row in Dunmow. Look for the clay jug hanging from a coil of rope. She's a brisk dwarf woman with black hair cut at the jaw and a brass key round her neck. She buys her pots from the yards in Kilnshore."
    },
    {
      id: "sabra_oakes", title: "Sabra Oakes", aliases: ["Sabra's Still-Room", "Still-Room", "Sabra"], see: "sabra_oakes",
      common: "Sabra Oakes runs Sabra's Still-Room down the side lane opposite the drapery on Weaver's Row in Dunmow, under a painted mortar and pestle. She's a wiry human woman with short silver-streaked curls and an ochre smock, plainspoken and strict about doses. She grew up near Oatcroft and walks down to Kilnshore twice a week to tend the kiln workers."
    },
    {
      id: "gilbert_hargrave", title: "Gilbert Hargrave", aliases: ["Hargrave & Son", "Hargrave & Son, Goldsmiths", "Gilbert Hargrave"], see: "gilbert_hargrave",
      common: "Gilbert Hargrave runs Hargrave & Son, Goldsmiths on the upper street of Larkridge in Dunmow, next door to Velvet Cuff Tailors. He's a compact, immaculate human man with a bald head and a waxed white mustache who cuts house signets and trades in gems and jewellery. His son left the bench years ago to ride for House Gault up at Carrowmark, though Gilbert has never painted over the sign."
    },
    {
      id: "gorm_taggart", title: "Gorm Taggart", aliases: ["Vale Gate Smithy", "Gorm Taggart", "Gorm"], see: "gorm_taggart",
      common: "Gorm Taggart runs Vale Gate Smithy inside the Vale Gate in Dunmow, across from the Three Chestnuts. He's a quiet, heavy-shouldered half-orc with slate-grey skin and a ring of chain scars around his right wrist from Stenmark's iron pits. He won't haggle, works clean Scales bar iron through Dallin Breck and sells arms, armour and hardware."
    },
    {
      id: "barnaby_telford", title: "Barnaby Telford", aliases: ["Telford Books & Paper", "Telford Books", "Barnaby Telford"], see: "barnaby_telford",
      common: "Barnaby Telford runs Telford Books & Paper wedged beside Dunmow Hall on Castle Hill in Dunmow. He's a fast-talking halfling with unruly dark red hair who used to copy writs in the Hall's records basement. He sells parchment, wax, reading glasses, manuals and checked spell scrolls from a locked glass cabinet."
    },
    {
      id: "niles_fisk", title: "Niles Fisk", aliases: ["Bent Penny Pawn", "Bent Penny", "Niles Fisk"], see: "niles_fisk",
      common: "Niles Fisk runs Bent Penny Pawn near the barge slips in Kilnshore in Dunmow. He's a slight half-elf with thinning sandy hair and a small cleft scar on his chin who left Port Valen's docks years back. He buys weapons, silver and odd goods no questions asked, and sells pledged levy kit, tools and lockpicks."
    },
    {
      id: "house_gault", title: "House Gault", aliases: ["the Gaults", "the Countess", "Countess Avelina", "Avelina Gault", "the golden horse"], see: "house_gault",
      common: "The great lords of the Vale, at Dunmow. A Countess heads the house now. Their riders pass on the roads now and then, their arms are a golden horse on blue, and the taxes go up to them in the end.",
      learned: "Countess Avelina Gault holds the Vale from Dunmow. Under her are two viscounties, Hartwell under House Falwick and Harwick under House Reyner, and the Crown castles at Carrowmark and Dennholt, sworn to her directly. Gault fields mounted riders and archers, keeps no harbor or fleet, and sends its hemp, wool and wine to the sea on Scales barges. It has no ore of its own, so its iron comes from Stenmark or on Scales wagons.",
      secret: "In the Grey Rising, the Countess's father, Count Renald Gault, promised Baron Karr freedom from Gault's overlordship for his help against Emperor Cassivar. Renald died of his wounds after the battle that broke Cassivar's field army, and the peace that followed shorted Karr on the border land the promise implied. Gault's court knows it, never admits it, and keeps the old quarrel as leverage. It is why the border sees skirmishes but never war."
    },
    {
      id: "house_reyner", title: "House Reyner", aliases: ["Reyner", "the Reyners", "the Viscount of Harwick", "Viscount Reyner", "Baldric Reyner", "the silver hawk"], see: "western_vale",
      common: "The house that holds the Viscounty of Harwick, in the west of the Vale, under the Gaults. Its arms are a silver hawk on crimson. Harwick's musters send farm lads to the Crown castles every season, and folk say the house owes money all over its own town.",
      learned: "Viscount Baldric Reyner holds Harwick and the villages of Caldby, Esthorpe and Addercombe from Countess Gault; arms, a silver hawk on crimson. Three generations of border service give the viscounty a soldier's cast: its levies rotate through Carrowmark and Dennholt, and Dunmow pays late and short for them. Lord Aldric Penn keeps Harwick Castle and its musters, and Sir Gervase Thorne holds Addercombe from Reyner by knight-service."
    },
    {
      id: "vale_roads", title: "The Vale roads", aliases: ["Coombe Gap", "Iron Gap", "the wagon road"],
      common: "The Vale's wagons go east to the river through Coombe Gap. East past Carrowmark, Iron Gap climbs into the Crags, where the Baron's men take tolls.",
      learned: "Coombe Gap, Gault's road, takes the Vale's wagons east toward the river. East past Carrowmark, Iron Gap climbs into Stenmark; Carrowmark, a Gault fortress, watches the mouth of the pass, and there is no direct trade with Karr: what crosses goes through the Gilded Scales."
    }
  ],
  rumors: {
    valen_reach: { common: "everything in Port Valen costs double, and the Scales would sell their own mothers by weight." },
    port_valen: { common: "everything in Port Valen costs double, and the Scales would sell their own mothers by weight." },
    stenmark: { common: "the Baron's riders would take the seed corn from a dying man." }
  }
});
