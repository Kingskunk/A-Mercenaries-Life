/*
 * RP KNOWLEDGE: HARWICK. The wool and leather town's people and places, as its own people know them. Facts from
 * lorebook-harwick.js. The town itself, its villages, the Crown castles and House Reyner are in the realm and Vale pools.
 * A character whose knowledge.home is "harwick" reaches this pool at learned; a character whose home runs a caravan to
 * Harwick reaches its common texts (rp.js knowledgeReach). Format: rp-knowledge/registry.js.
 */
RPKnowledge.pool("harwick", {
  title: "Harwick",
  entries: [
    {
      id: "harwick_castle", title: "Harwick Castle", aliases: ["the castle", "Lord Aldric Penn", "Aldric Penn", "Lord Penn", "House Penn", "Ralf Cotter", "Sergeant Cotter", "the levy", "the muster"], see: "harwick",
      common: "The old castle on its own crag above Harwick's upper wall, scarred by sieges and patched with newer stone, one tower bricked up. Lord Aldric Penn keeps it for the Viscount, and Sergeant Ralf Cotter, a broken-nosed levy man, holds the gate and sends anyone without a summons down to the Hall. The Vale's wanted notices hang beside the arch, and bounties are paid there.",
      learned: "The old castle on its own crag above Harwick's upper wall, scarred by sieges and patched with newer stone, one tower bricked up. Lord Aldric Penn of House Penn, three silver keys on teal, keeps it and its musters for Viscount Reyner, with about thirty paid men. Sergeant Ralf Cotter drills the village lads all season, and then the Crown takes the trained ones for Carrowmark and Dennholt and leaves him new recruits."
    },
    {
      id: "harwick_arena", title: "Harwick's arena", aliases: ["the arena", "the old arena", "Royce Bellamy", "Royce", "the tournament", "the tourney", "a bout", "bouts"], see: "royce_bellamy",
      common: "A ring of worn stone tiers below the castle crag, built for tourneys when House Reyner was rich. Royce Bellamy, a bald, limping former champion in his sixties, runs it: anyone may fight one bout a day for a small purse, a beaten fighter yields, and once a season outside winter the town fills the tiers for a tournament. Bows and spells are allowed, but anyone who shoots or casts into the crowd is out for the season."
    },
    {
      id: "grey_ram", title: "The Grey Ram", aliases: ["Grey Ram", "Elspeth Ashby", "Elspeth", "the bath house"], see: "elspeth_ashby",
      common: "The long, low inn just inside Harwick's road gate, with a big cobbled yard for carters and wool wagons and a bath house of wooden tubs out back, three copper a soak until the fires go out at dark. Elspeth Ashby keeps it, a blunt former weaver in her forties who feeds the young levy men on credit chalked along a beam."
    },
    {
      id: "harwick_hall", title: "Harwick Hall", aliases: ["Edwin Garside", "Steward Garside", "Garside", "Mabry Hadley", "Bailiff Hadley", "the steward"], see: "edwin_garside",
      common: "Harwick's plain grey stone hall under Gault's banners, where clerks sell and mark Contractor's Insignia, write up the muster rolls and keep a Contract Board. Bailiff Mabry Hadley keeps order inside the walls from a desk by the stair to the cells, and Steward Edwin Garside, thin and grey at the temples, runs the town for House Reyner from the office upstairs.",
      learned: "Harwick's plain grey stone hall under Gault's banners, where clerks sell and mark Contractor's Insignia, write up the muster rolls and keep a Contract Board. Bailiff Mabry Hadley keeps order inside the walls; Steward Edwin Garside runs the town for House Reyner, and most of his desk is the levy. Reyner's soldiers garrison the Crown castles, Dunmow pays late and short for them, and so the Viscount owes money to half the shops on the square."
    },
    {
      id: "harwick_market", title: "Harwick Market", aliases: ["the cloth hall", "the Reyner seal", "Prowse's", "Prowse's General Store", "Joan Prowse", "Thwaite's Forge", "Ivo Thwaite", "the tan pits"], see: "joan_prowse",
      common: "A sloping square of grey setts below the upper wall, empty on the rest day. Hide wagons unload at the top, and in the cloth hall every bolt of Harwick wool is measured and stamped with the Reyner seal for a fee. Joan Prowse, a half-orc, keeps the general store with honest weight and no credit, and Ivo Thwaite forges pikes, iron caps and shields for the levy and sends anyone who wants a sword to Hartwell."
    },
    {
      id: "harwick_wool", title: "Harwick wool", aliases: ["the wool wagons", "wool lots", "fleece", "hides", "leather"],
      common: "Harwick lives on wool, leather and the levy. Fleece comes in from the hill villages and waits in bales in the yards, the tan pits work the hides, and the smell of them reaches the gate."
    }
  ]
});
