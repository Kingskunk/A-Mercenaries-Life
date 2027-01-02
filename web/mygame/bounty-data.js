/*
 * bounty-data.js: the bounty engine and its words (Resources & Quest/BOUNTY_PLAN.md). Moved out of overworld-data.js 2026-12-04 so that file holds the map alone.
 *
 * Loads after overworld-data.js and adds its functions to the same window.Overworld object, so scenes still call Overworld.bountyBoard(...) and the rest. It reads the map
 * through what overworld-data.js exports: nodes, route, coinText, hash100 and dangerOfNode. The board page is scenes/forts/bounty_board.txt, the hunt scenes/forts/bounty_hunt.txt.
 */
(function (root) {
  var O = root.Overworld;
  var NODES = O.nodes, route = O.route, coinText = O.coinText, hash100 = O.hash100, dangerOf = O.dangerOfNode;

  // ── Bounties (2026-12-04, Resources & Quest/BOUNTY_PLAN.md; the board page is forts/bounty_board.txt) ──────────────────────────────────────────────────────────────────────────
  // One board per REGION, shared by every fort of that region, worked out from the day alone: nothing about the board is saved, so every fort, every visit and every replay shows the same
  // postings. Each region has a few LANES; a lane is an endless chain of postings, each up for 15 to 30 days, taken down early on a hidden claim day (another hunter brought it in, about 4%
  // a day), then a gap of 1 to 6 days before the lane's next posting. Only what the player signs is saved (bty1_ to bty3_, forts/bounty_board.txt). A new region is one BOUNTY_REGIONS entry.
  var BOUNTY_REGIONS = {
    reach: {
      territory: "scales", gov: "scales", lanes: 5, salt: 11, name: "the Valen Reach",
      areas: ["sj", "lf", "ua", "bx", "hm", "rf"],   // the Reach's hunting grounds; Deep Longshade (dl) is left out because a dungeon unlocks it
      words: { roads: "the Reach roads", militia: "the Scales militia", lockup: "a Scales lockup" },
      payAt: "Fellgate, Stonewatch, the Black Sinks Gatehouse, or the watch in Port Valen, Alderford or Timbermouth",
      boards: ["fg", "sw", "bs"],   // the tiles with this region's board (a prisoner in tow may be taken in there; PRISONER_CAMP_PLAN.md)
      holds: ["pv", "af", "tm"],    // the town tiles whose jail takes prisoners and proof and pays out, with no board (FORTS_AND_JAILS_PLAN.md); each also has a BOUNTY_HOLDS entry
      needText: "The notices are marked for bearers of a Contractor's Insignia, and you carry none. Any Hiring Hall or Factor's Hall in the Valen Reach issues the disc."
    },
    vale: {
      territory: "gault", gov: "gault", lanes: 5, salt: 23, name: "the Western Vale",
      areas: ["cp", "sh", "tf", "gg"],   // the Western Vale's hunting grounds (The Chalk Plains, The Scar Hills, The Tangled Forest, The Gullet Gorge)
      words: { roads: "the Vale roads", militia: "the Vale's patrols", lockup: "a Vale lockup" },
      payAt: "Dennholt, Carrowmark, Langston Hall, Hartwell Keep, Harwick Castle or Dunmow",
      boards: ["fw", "fn"],
      holds: ["lg", "ht", "hk", "dm"],
      needText: "The notices are marked for bearers of a Contractor's Insignia registered with House Gault. The clerks at any town hall in the Western Vale can register a disc you carry or issue one already registered."
    },
    // Stenmark (2027-01-01, STENMARK_PLAN.md "The forts in the game"): one board for the four forts. names and people pick its outlaws from Stenmark's own people.
    karr: {
      territory: "karr", gov: "karr", lanes: 5, salt: 37, name: "Stenmark", names: "stenmark", people: "karr_village",
      areas: ["wn", "cd", "se", "vwn", "vw", "vws"],   // the Whin Hills, Coldhearth, the Spear Road and the Vermilion Weald (wild: beasts only, bountyLives)
      words: { roads: "the Stenmark roads", militia: "the Red Wardens", lockup: "a Stenmark lockup" },
      payAt: "Drossgate, Wolfscar, Harrock or Fenward",
      boards: ["dt", "ws", "hr", "fe"],
      holds: [],
      needText: "These notices are only for people with a Contractor's Insignia registered with House Karr. The Muster Hall in Black Pike can register the one you carry or sell you one."
    }
  };
  var BOUNTY_LIFE = [15, 30], BOUNTY_GAP = [1, 6], BOUNTY_CLAIM_PCT = 4, BOUNTY_SIGHT_MILES = 25, BOUNTY_PROTECT_DAYS = 10;
  // The quarry. An outlaw is named by the name generator and can be in any area; a beast has no name and only lives on the kinds of ground listed. pay is in silver marks, the low half for a
  // danger 2 area and the high half for danger 3. Each posting picks one of its crimes from its seed, or from the region's own list when the quarry has one (karr: Stenmark has no coaching yards, ferries, barley or chapels). {roads}, {militia} and {lockup} are filled from the region's words.
  // Fights (BOUNTY_PLAN.md step 4): an outlaw fights as one of its lead types (combat_types.txt apply_type_*), with companions from BOUNTY_COMPANIONS in a danger 3 area; a beast is the
  // library "beast" type with hp, ac and atk rolled from its ranges, count of them (a pack). The variety pass (2026-12-04, the user: more variety than any other contract job).
  var BOUNTY_QUARRY = [
    { id: "road_thief", pay: [6, 8], lead: ["knifeman", "swordsman", "archer"], crimes: [
      "For robbing wagons on {roads}.",
      "For stopping a carrier's cart on {roads} and taking the strongbox.",
      "For holding up travellers on {roads} at knifepoint."] },
    { id: "horse_thief", pay: [5, 7], lead: ["spearman", "knifeman", "slinger"], crimes: [
      "For stealing horses from a coaching yard.",
      "For taking a farmer's plough team in the night.",
      "For stealing a post horse from a stable yard."], karr: [
        "For stealing two horses from an inn's stable.",
        "For stealing the ponies off an ore cart and leaving the driver to walk.",
        "For stealing a Red Warden's horse while the Warden was asleep beside it."] },
    { id: "drover_killer", pay: [8, 10], lead: ["axeman", "maceman", "knifeman"], crimes: [
      "For killing a drover in a quarrel over wages.",
      "For stabbing a man to death outside an alehouse.",
      "For killing a shepherd and driving the flock off to sell."] },
    { id: "deserter", pay: [7, 9], lead: ["swordsman", "spearman", "guard"], crimes: [
      "For deserting {militia} with a month's pay.",
      "For deserting {militia} and taking a sergeant's sword.",
      "For deserting {militia} and wounding a sentry on the way out."], karr: [
        "For deserting {militia} and taking a Lieutenant's sword.",
        "For deserting {militia} and wounding a sentry on the way out.",
        "For deserting {militia} in the middle of a fight."] },
    { id: "barn_burner", pay: [5, 7], lead: ["knifeman", "axeman", "slinger"], crimes: [
      "For setting fire to a hay barn.",
      "For burning a neighbour's barley rick over a feud.",
      "For setting fire to a mill with the miller's family asleep inside."], karr: [
        "For setting fire to a hay barn.",
        "For setting fire to a charcoal burner's hut over an argument about money.",
        "For burning down a storehouse full of the Baron's grain."] },
    { id: "escaped_prisoner", pay: [7, 9], lead: ["maceman", "knifeman", "axeman"], crimes: [
      "For breaking out of {lockup} on the way to trial.",
      "For escaping {lockup} and injuring a guard.",
      "For slipping a prisoner's chain on the road to trial."], karr: [
        "For breaking out of {lockup}.",
        "For escaping {lockup} and injuring a guard.",
        "For escaping on the way to the Red Wardens, still painted red."] },
    { id: "toll_robber", pay: [6, 8], lead: ["maceman", "axeman", "swordsman"], crimes: [
      "For beating a toll keeper senseless and taking the toll box.",
      "For robbing a toll house and setting fire to the barrier.",
      "For taking a ferry's fares at knifepoint."], karr: [
        "For robbing one of the Baron's tax collectors.",
        "For beating up a tax collector and throwing the money box down a well.",
        "For dressing up as a tax collector and emptying three farms."] },
    { id: "coiner", pay: [6, 8], lead: ["knifeman", "swordsman", "hedge_mage"], crimes: [
      "For passing false coin in the markets.",
      "For clipping silver coins and selling the shavings.",
      "For making false coin, and for striking the officer sent to make the arrest."] },
    { id: "grave_robber", pay: [5, 7], lead: ["hookman", "knifeman", "maceman"], crimes: [
      "For digging up the newly buried and selling what they wore.",
      "For robbing graves in a chapel yard.",
      "For breaking into a family tomb and taking the rings off the dead."], karr: [
        "For digging up the newly buried and selling what they wore.",
        "For digging up soldiers' graves and selling the boots.",
        "For breaking into a family tomb and taking the rings off the dead."] },
    { id: "bear", beast: true, title: "A rogue bear", short: "the rogue bear", grounds: ["forest", "hills"], pay: [6, 8], hp: [19, 26], ac: 11, atk: [4, 5], crimes: [
      "It has killed sheep and mauled a shepherd.",
      "It has broken into two cattle sheds and killed a calf in each.",
      "It has torn open beehives and hurt a man who tried to drive it off."], karr: [
        "It has killed sheep and mauled a shepherd.",
        "It has broken into two cattle sheds and killed a calf in each.",
        "It has broken into a storehouse for the salt meat and hurt a man who tried to drive it off."] },
    { id: "boar", beast: true, title: "A great boar", short: "the great boar", grounds: ["forest", "plains"], pay: [5, 7], hp: [12, 17], ac: 11, atk: [3, 4], crimes: [
      "It has gored a farmhand.",
      "It has ripped up a season's turnips and charged a cart.",
      "It has killed a farm dog and gored a horse."] },
    { id: "snake", beast: true, title: "A giant snake", short: "the giant snake", grounds: ["marsh"], pay: [5, 7], hp: [13, 18], ac: 12, atk: [4, 5], crimes: [
      "It has taken goats along the marsh edge.",
      "It has killed a calf at the water's edge.",
      "It has dragged a dog into the reeds."] },
    { id: "wildcat", beast: true, title: "A great wildcat", short: "the great wildcat", grounds: ["forest", "hills"], pay: [5, 7], hp: [10, 14], ac: 13, atk: [4, 5], crimes: [
      "It has taken lambs from the folds three nights running.",
      "It has killed a hunting dog and laid open its owner's arm.",
      "It has killed hens and lambs and clawed a boy who went after it."] },
    { id: "spider", beast: true, title: "A giant spider", short: "the giant spider", grounds: ["forest"], pay: [6, 8], hp: [14, 20], ac: 13, atk: [4, 5], crimes: [
      "It has taken goats and left them wrapped in the trees.",
      "A charcoal burner was found bound in its web, barely alive.",
      "It has killed a pony on a forest track."], karr: [
        "It has taken goats and left them wrapped in the trees.",
        "It has come out of the forest three nights running and carried off a goat each time.",
        "A Red Warden was found bound in its web, barely alive."] },
    { id: "dogs", beast: true, title: "A pack of feral dogs", short: "the dog pack", grounds: ["hills", "forest", "plains"], tameGround: true, pay: [5, 7], count: 3, hp: [5, 7], ac: 12, atk: [3, 3], crimes: [
      "The pack has killed a flock of sheep in a single night.",
      "The pack has attacked a shepherd and chased a cart for a mile.",
      "The pack has been taking lambs and pulling down calves."] },
    { id: "toad", beast: true, title: "A giant toad", short: "the giant toad", grounds: ["marsh"], pay: [5, 7], hp: [16, 22], ac: 11, atk: [3, 4], crimes: [
      "It has swallowed ducks and geese whole and taken a dog.",
      "It has dragged a goat into a pool.",
      "It has knocked a fowler into the water and tried to swallow his leg."] },
    { id: "bat", beast: true, regions: ["vale"], title: "A giant bat", short: "the giant bat", grounds: ["hills", "forest"], pay: [6, 8], hp: [18, 24], ac: 13, atk: [4, 4], crimes: [
      "It has dropped onto lambs after dusk and carried them up to the cliffs.",
      "It has struck a post rider's horse on a hill road at twilight.",
      "It has taken sheep from an upland fold three evenings running."] },
    { id: "wasp", beast: true, regions: ["vale"], title: "A giant wasp", short: "the giant wasp", grounds: ["forest", "plains"], pay: [5, 7], hp: [12, 16], ac: 12, atk: [4, 5], crimes: [
      "It has stung a plough horse dead and driven woodcutters out of the copse.",
      "It has carried off a lamb and left a shepherd feverish from its sting.",
      "It has driven carters off a timber track near its nest."] }
  ];
  // Each lead type's own health in the fight library (combat_types.txt apply_type_*), for the named outlaw's tougher figure; keep in step if a type's max_hp changes.
  var BOUNTY_TYPE_HP = { knifeman: 10, swordsman: 10, archer: 7, spearman: 10, slinger: 6, axeman: 10, maceman: 10, guard: 8, hedge_mage: 22, hookman: 10 };
  var BOUNTY_LEAD_HP_CAP = 30;
  // Companions for an outlaw in a danger 3 area: one, and now and then two.
  var BOUNTY_COMPANIONS = ["knifeman", "slinger", "archer", "axeman", "spearman", "maceman", "hookman"];
  // The hunt's lines (forts/bounty_hunt.txt), picked by bountyLine from the bounty's seed so one bounty always reads the same way and the next reads differently. Lines that can come up
  // again within one bounty (a search, a failed search, a failed ask) also mix in the day and hour, so a second try reads differently from the first. Tokens: {short} the quarry as the
  // button names it (an outlaw's name, "the rogue bear"), {seen} the settlement it was last seen near, {area} and {here} the hunting ground it is in and the one being searched, as prose
  // ("the Splitjaw Ravines"), {dir} the compass way of a failed lead. Pools named for a kind of ground end in _marsh, _hills, _forest or _plains; trail_ pools are one per beast.
  var BOUNTY_TEXT = {
    askIntroOutlaw: [
      "You go round {seen} asking after {short}, with the name and the crime from the notice: at the well, in a doorway or two, among anyone with time to stand and talk.",
      "You work your way through {seen} with the notice's description, stopping at doorsteps and yard gates to ask after {short}.",
      "You start at the busiest corner of {seen} and ask after {short}, then follow the talk from one door to the next.",
      "You ask after {short} in {seen}: who has seen a stranger lately, who sold food to one, and which way the stranger went."],
    askIntroBeast: [
      "You go round {seen} asking after {short}: who lost stock, where it was taken, and which way the thing went after.",
      "You ask in {seen} about {short}, and everyone has a story, though most of them are about someone else's loss.",
      "You find the people in {seen} who lost animals to {short} and ask each of them where it happened.",
      "You walk the edges of {seen}, asking at every fold and pen about {short}."],
    askOutlaw: [
      "A carter loading sacks says {short} came through a few days ago, bought bread, asked no one anything, and went off toward {area}.",
      "A woman drawing water at the well remembers the face. {short} filled a waterskin there two days back and took the way toward {area}.",
      "An old man mending a fence takes his time about it, but he saw {short} cut across the fields toward {area} at first light.",
      "The smith looks up from the anvil. {short} paid him to mend a buckle and asked how far it was to {area}.",
      "A girl minding geese points the way without being asked twice: {short} went toward {area}, walking fast.",
      "The alewife caught {short} sleeping in her woodshed and chased the stranger off before dawn, toward {area}."],
    askBeast: [
      "A herder points the way. The thing came down out of {area} for the stock, and that is where it went back to.",
      "A farmer shows you the gap it tore in his fence. The tracks lead back toward {area}.",
      "A shepherd's boy saw it at dusk, heading back toward {area} and dragging something with it.",
      "Two men arguing at a gate agree on one thing: it comes from {area}, and it goes back there.",
      "An old woman's husband saw it cross the far field at dawn, going toward {area}, and he has not slept well since.",
      "A man with a pair of hounds says they would not follow the trail past the last field, the one that faces {area}."],
    askPaid: [
      "A boy of ten or so takes the coins, bites one, and remembers seeing {short} heading off toward {area}.",
      "A thin man on a bench pockets the coins, glances round, and tells you {short} went toward {area} two days ago.",
      "An old woman counts the coins twice, then points the way: {short} went off toward {area}, and good riddance."],
    askFail: [
      "An hour goes by, and nobody has much to say. One man thinks {short} went off {dir} out of {seen}, though he could not swear to it.",
      "Most doors stay shut, and most answers are shrugs. A woman at the well says only that it was {dir}, she thinks.",
      "You hear three stories and none of them agree, except that the way out was somewhere to the {dir}.",
      "A drunk at a gate is sure of it: {dir}. Nobody else will say anything at all."],
    search_marsh: [
      "You spend two hours working through {here}, testing every step, looking for any sign of {short}.",
      "You wade creek after creek across {here}, searching the mud banks for any sign of {short}.",
      "For two hours you move from one firm island to the next across {here}, watching the reeds for any sign of {short}."],
    search_hills: [
      "You spend two hours working across {here}, looking for any sign of {short}.",
      "You climb and drop across the slopes of {here} for two hours, looking for any sign of {short}.",
      "You work along the stony ground of {here}, checking every hollow and overhang for sign of {short}."],
    search_forest: [
      "You spend two hours moving through {here}, looking for any sign of {short}.",
      "You work slowly between the trees of {here}, reading the ground and the undergrowth for sign of {short}.",
      "For two hours you follow game trails through {here}, hoping one of them crosses the path of {short}."],
    search_wild: [
      "You spend two hours moving between the huge trunks of {here}, looking for any sign of {short}.",
      "You follow one animal trail after another through {here}, looking for any sign of {short}.",
      "For two hours you check the ground in {here}, brushing the needles aside wherever they look disturbed, hoping for some sign of {short}."],
    search_ruin: [
      "You spend two hours going from house to house in {here}, looking for any sign of {short}.",
      "You check every doorway and broken wall in {here}, looking for any sign of {short}.",
      "You work your way through {here} one empty room at a time, looking for any sign of {short}."],
    search_woodroad: [
      "You spend two hours in the trees along {here}, looking for any sign of {short}.",
      "You follow every small path that leads off {here}, looking for any sign of {short}.",
      "You walk along {here} and back again, checking the ground on both sides for any sign of {short}."],
    search_plains: [
      "You spend two hours crossing and recrossing the open grass of {here}, looking for any sign of {short}.",
      "You walk long lines across {here}, the wind in your face, looking for any sign of {short}.",
      "You check every dip and hollow of {here} for sign of {short}, though the grass hides little."],
    searchNothing: [
      "The ground gives you nothing you can read.",
      "Two hours, and nothing: no tracks, no droppings, no broken stems.",
      "Every track you find belongs to sheep, deer or birds.",
      "You find a print or two, but they lead nowhere and you lose them.",
      "Nothing. Either the ground is too hard or you are looking in the wrong place."],
    searchNothing_wild: [
      "The needles lie thick on the ground, and nothing you find in them is a track you can read.",
      "Two hours, and nothing: no tracks, no droppings, no fur caught on the bark.",
      "You find plenty of tracks. Most of them are deer, and one set you don't recognize at all, but none of them are what you came for.",
      "You find a print or two, but they lead nowhere and you lose them."],
    searchWrong: [
      "Your search is thorough. Whatever you are hunting has not been this way.",
      "You cover the ground properly and find no sign of {short} at all. It has not been here.",
      "There are tracks of every kind here, and none of them were made by {short}.",
      "You are sure of it by the end: {short} has not passed this way."],
    trailOutlaw_hills: [
      "In a hollow out of the wind you find the ring of a small fire, a gnawed bone and boot prints pressed into the soft ground, a day old at most. Someone is living rough out here, and not far off.",
      "Under an overhang you find a bed of cut bracken and the bones of a rabbit, still greasy. Boot prints lead away up a gully.",
      "A thin line of smoke rises from behind a ridge, gone almost as soon as you see it. Below it, fresh boot prints cross a patch of mud."],
    trailOutlaw_forest: [
      "Beside a fallen trunk you find a shelter of cut branches and a fire pit, the ashes still warm under the top layer.",
      "A snare set by someone who knows how lies beside the trail, with fresh boot prints all around it.",
      "Someone has been cutting saplings with a blade, not an axe. The cuts are pale and fresh, and a path of broken stems leads deeper in."],
    trailOutlaw_marsh: [
      "On a low island among the reeds, someone has flattened a sleeping place and left fish bones beside a cold fire.",
      "A pole has been cut and stripped for feeling the way across soft ground. Its marks lead off between the pools.",
      "Boot prints sink deep in the mud at the creek's edge, filled with water but not yet crumbled."],
    trailOutlaw_ruin: [
      "In one of the empty houses, someone has hung a blanket over the window. Behind it there's a bed of straw, and it's still dry.",
      "You find boot prints in the dust on a doorstep. They go in and out, and some of them are from this morning.",
      "There's a pile of fresh rabbit bones behind a wall, and a thin line of smoke coming from the last house in the row."],
    trailOutlaw_woodroad: [
      "A few steps off the road, someone has piled up branches to hide behind. You can see every cart that comes around the bend from there.",
      "You find a footpath that isn't on any map, and there are fresh boot prints all along it.",
      "There's an empty purse lying under a bush, and another one a little further in. You follow the purses."],
    trailOutlaw_plains: [
      "In the lee of an old earth bank you find a scrape in the turf, a cold fire and a crust of bread.",
      "A line of trampled grass crosses the open ground, too straight for any animal.",
      "By a lone thorn tree someone has slept, and a scrap of cloth hangs caught on the thorns."],
    trail_bear: [
      "Claw marks score a trunk higher than your head, and a torn fleece lies in the bracken below.",
      "A rotten log has been ripped open for grubs, and huge prints sink deep in the soft earth beside it.",
      "You find droppings full of berries and wool, and a tuft of coarse brown fur caught on a thorn."],
    trail_boar: [
      "The ground is ploughed up in long furrows, and tusk scrapes show pale on the roots.",
      "A wallow of churned mud stinks of animal, and fresh hoof prints the size of your palm lead away from it.",
      "Bark is rubbed off a trunk at waist height, smeared with mud and coarse bristle."],
    trail_snake: [
      "A broad, smooth track runs through the reeds, flattened as if a log had been dragged there, and ends at dark water.",
      "A shed skin as long as a cart lies tangled in the rushes, pale and papery.",
      "Bones lie on a mud bank, picked clean, beside a wide groove leading into the water."],
    trail_wildcat: [
      "The remains of a lamb lie wedged high in the fork of a tree, and claw marks run up the bark to reach it.",
      "Prints as wide as your palm cross a patch of soft ground, with no claw marks showing. Something heavy walks quietly here.",
      "A musky smell hangs around a cleft in the rocks, and feathers and small bones lie scattered at its mouth."],
    trail_spider: [
      "Thick grey threads stretch between the trees, and something wrapped in them hangs turning slowly.",
      "A wide web strung across a hollow glitters with dew, and the dried husk of a goat lies beneath it.",
      "Pale silk lines the mouth of a dark hollow under the roots, and nothing living moves near it."],
    trail_dogs: [
      "Paw prints of every size churn a muddy patch, crossing and recrossing, and a half eaten sheep lies beyond them.",
      "You hear them before you see any sign: distant barking that breaks into howls and then stops.",
      "A gnawed calf's leg lies in the open, and a trodden path through the grass leads to a den under a bank."],
    trail_toad: [
      "A pool is ringed with flattened rushes, and something huge has left wide, wet prints on the mud bank.",
      "Duck feathers float on still water, and a deep croak rolls across the marsh, too loud for any frog.",
      "A trail of crushed reeds leads from one pool to the next, wide enough for a wheelbarrow."],
    trail_bat: [
      "Dark droppings coat the stone beneath a rocky overhang, and clean-picked lamb bones lie scattered in the scree below.",
      "Deep claw scrapes score the bark high up a dead oak, with torn fleece caught on the lowest branch.",
      "Wide, swept marks brush the dust outside a cleft in the rock, and the air from inside smells sharp and sour."],
    trail_wasp: [
      "Strips of chewed grey bark hang in damp rags beneath a hollow limb, where a papery nest swells as wide as a cask.",
      "A dead hare lies wedged under a thorn bush, stiff and unmarked save for a single black puncture behind the ear.",
      "A dry, steady buzz hums from a split trunk above the grass, and no bird comes near the clearing."],
    // Speak with Animals on the search (bounty_hunt.txt bh_hunt_animals): who is asked, by the ground's kind, then what it says. A beast remembers the last day, so in the right
    // area it has seen the quarry, and in any other it has not.
    animals_marsh: [
      "A heron stands one-legged in the shallows. It turns a yellow eye on you while you ask it about {short}.",
      "A frog on a mat of weed hears you out about {short}, its throat pulsing.",
      "You ask a moorhen picking along the reed edge about {short}, and it stops to listen."],
    animals_hills: [
      "A raven on a heap of stones cocks its head while you ask it about {short}.",
      "You ask a hare, crouched flat in the bracken, about {short}.",
      "A wheatear on a boulder flicks its tail at you, then hears you out about {short}."],
    animals_forest: [
      "A jay scolds you from a branch until you ask it about {short}, and then it listens.",
      "A red squirrel halfway down a trunk stops to hear what you want with {short}.",
      "You ask a blackbird turning leaves under a holly about {short}."],
    animals_wild: [
      "A raven is watching you from a dead branch. It hears you out while you ask it about {short}.",
      "A red squirrel stops halfway down a trunk and stays there while you ask it about {short}.",
      "You ask an owl about {short}. It turns its head most of the way around before it bothers to look at you."],
    animals_ruin: [
      "A crow is sitting on a broken chimney. It tilts its head while you ask it about {short}.",
      "You ask a stoat in a hole in the wall about {short}, and it stands up on its back legs to listen.",
      "An owl opens one eye when you ask it about {short}. It doesn't look happy to be woken up."],
    animals_woodroad: [
      "A red squirrel stops halfway down a tree to hear what you want with {short}.",
      "You ask a jay about {short}, and it stops screeching for long enough to listen.",
      "A fox is trotting along the edge of the road. It sits down while you ask it about {short}."],
    animals_plains: [
      "A lark drops out of the sky onto a tussock near you, and you ask it about {short}.",
      "You ask a hare sitting up in the long grass about {short}.",
      "A crow walking the open turf stops and looks at you sideways while you ask it about {short}."],
    animalsSeen: [
      "It has seen one: a two-legs who sleeps on the ground and eats what it catches, not far from here. It shows you the way in its own fashion, and the way is good.",
      "Yes, it says: the lone one, not long since, over that way. You go that way.",
      "It knows the one you mean, and does not think much of it. It tells you where the smoke was, and you go and look."],
    animalsSeenBeast: [
      "It knows the thing at once, and does not like to speak of it. It tells you where the thing lies up, and you go and look.",
      "Its fear answers before it does. That one is here, it says, over that way, and you should not go.",
      "Everything here knows that one. It tells you where, quickly, and is gone before you can thank it."],
    animalsNone: [
      "It has seen nothing like that in the last day, and it would know. You are hunting in the wrong place.",
      "Nothing of the kind, it says, and loses interest in you. Whatever you are hunting has not passed this way.",
      "It thinks about it, then says no: nothing like that, not here. You ask two more, and they say the same."],
    // Step 4: closing in, the fight's way in, and how it ends. {seen} after a retreat is the new sighting.
    closeOutlaw_hills: [
      "The trail ends at a fold in the hillside, where a ragged shelter of stones and bracken sits out of the wind. {short} is there, crouched over a small fire.",
      "From a ridge you look down into a gully. {short} sits below, back against the rock, cleaning a blade.",
      "Smoke drifts from a cave mouth halfway up a slope, and a figure moves inside it: {short}."],
    closeOutlaw_forest: [
      "Through the trees you make out a clearing with a lean-to of branches. {short} is there, splitting kindling.",
      "Wood smoke drifts between the trunks. Ahead, beside a fallen oak, {short} sits mending a boot.",
      "A rope is strung between two trees with clothes drying on it, and beneath it {short} lies asleep on a bed of fern."],
    closeOutlaw_marsh: [
      "On an island of firm ground among the reeds, {short} is gutting fish beside a smoky fire.",
      "A punt is pulled up on a mud bank, and on the bank above it {short} sits watching the water.",
      "Between the reed beds you spot a hut of bundled rushes. {short} steps out of it to look at the sky."],
    closeOutlaw_ruin: [
      "The trail leads to a house that still has some of its roof. You look in through the window, and {short} is there, feeding a small fire.",
      "You come around the end of a wall, and {short} is sitting on a doorstep, cutting up an apple.",
      "You can hear somebody humming in one of the empty houses. You look through a crack in the wall, and it's {short}."],
    closeOutlaw_woodroad: [
      "The path ends at a small camp behind a fallen tree, close enough to hear the road. {short} is there, stirring a pot.",
      "You spot {short} up on the bank above the road, watching the bend for the next cart.",
      "There's a tent of old wagon cloth between two trees. {short} is sitting in front of it, counting coins."],
    closeOutlaw_plains: [
      "In the lee of an old earth bank, {short} sits on a pack, chewing bread and watching the open ground.",
      "A lone figure walks the turf ahead, stopping now and then to look back: {short}.",
      "Under a thorn tree, {short} lies stretched out with a hat pulled over the face."],
    closeMates1: [
      "{short} is not alone. Someone else is there too, armed and awake.",
      "A second figure sits a little apart, a weapon across the knees."],
    closeMates2: [
      "Two others share the camp, and neither looks friendly.",
      "{short} has company: two more, both armed."],
    closeBeast: [
      "The trail ends where the ground opens out, and there it is: {short}, bigger than the notice made it sound.",
      "You smell it before you see it. Then {short} moves, not twenty paces off, and you hold still.",
      "Fresh sign leads you to its lair, and {short} is at home.",
      "Something shifts ahead and you stop. It is {short}, busy with a kill and not yet looking your way."],
    sneakWin: [
      "You get close enough to hear {short} breathing before anything notices you.",
      "Step by careful step you close the distance, and nothing turns your way."],
    sneakFail: [
      "A stone shifts under your boot, and {short} turns toward the sound.",
      "A bird breaks cover ahead of you, and {short} is ready before you are close."],
    bluffWin: [
      "You walk in with your hands open and a tired story about the road. {short} waves you toward the fire and looks away, and that is your moment.",
      "{short} listens to your story, half believes it, and turns to fetch a cup. You do not wait for the cup."],
    bluffFail: [
      "Halfway through your story, {short} stops listening and reaches for a weapon.",
      "{short} has heard that story before, from the last hunter who came looking."],
    baitWin: [
      "You set the bait under a log propped to fall. It drags at the bait, the log comes down, and it fights its way out from under, hurt and furious.",
      "You stake the bait beside a pit scraped out and covered with branches. It goes through the cover with a crash and claws its way out, bleeding."],
    baitFail: [
      "It circles the bait, catches your scent on the wind, and comes for you instead.",
      "The trap drops too early, and it comes at you with nothing to slow it."],
    callFail: [
      "{short} laughs, and the laugh turns into a charge.",
      "For a moment {short} might give up. Then the moment passes."],
    direct: [
      "You go straight in.",
      "You stop hiding and close the distance."],
    surrender: [
      "{short} looks at you for a long moment, then lets the weapon fall. \"All right. All right.\"",
      "\"Not worth dying for,\" {short} says, and holds out both wrists.",
      "{short} spits, swears, and kneels in the dirt."],
    surrenderMates: [
      "Whoever was with {short} backs off and is gone before you can stop them.",
      "The others take one look and run."],
    winOutlaw: [
      "{short} goes down and stays down.",
      "It is over quickly at the end. {short} lies still.",
      "{short} falls, and the quiet comes back."],
    winBeast: [
      "{short} gives a last heave and lies still.",
      "The fight goes out of {short} all at once, and it sinks down and is still.",
      "{short} lies still at last."],
    insignia: [
      "You press your Insignia to the body. The lines of the notice light across the disc once and go dark.",
      "You touch the disc to the body. It warms, the notice's words flare in thin lines of light, and then the metal is plain again."],
    retreat: [
      "You break away and put ground between you, and nothing follows far.",
      "You get clear, breathing hard, and circle back later. The place is empty.",
      "You back off until it is safe to run, and run."],
    moved: [
      "The disc at your belt warms against you. When you look, the notice on it has changed: last seen near {seen}.",
      "Later, the Insignia warms in your hand, and the notice's last line has rewritten itself: last seen near {seen}."],
    // The binding (PRISONER_CAMP_PLAN.md, Phase B): with a hemp rope from the pack, or a belt when there is none (a strap is easier to work loose at camp).
    bindRope: [
      "You take the hemp rope from your pack and bind {short}'s wrists in front, with a long lead left over for your hand.",
      "You knot {short}'s wrists together with your hemp rope and keep the long end wrapped round your fist."],
    bindStrap: [
      "You have no rope, so you strap {short}'s wrists together with your belt and hold the free end.",
      "With no rope in your pack, you buckle your belt tight round {short}'s wrists and keep a grip on the tail."],
    bolt: [
      "As you pull the last knot tight, {short} drives a shoulder into you and runs.",
      "{short} waits until your grip shifts, then twists free of your hand and bolts.",
      "{short} stumbles, falls, and comes up running."],
    caught: [
      "You run {short} down within fifty paces and bring them down hard.",
      "{short} gets a dozen strides before you are on them, and the fight goes out of them in the dirt."],
    halted: [
      "\"Stop.\" {short} stops.",
      "Your voice cracks across the ground like a whip, and {short} stands where they are."],
    escaped: [
      "{short} is faster than you, and the ground does the rest. Within a minute you have lost sight of them.",
      "By the time you are on your feet, {short} is gone."],
    // Taken alive: the prisoner walks with the player now (btyN_held "tow") until handed in at a board of the region or tied at the camp.
    led: [
      "{short} gets up when you pull on the lead and falls in a pace behind you. The Insignia warms once against you.",
      "You give the lead a tug, and {short} comes, sullen and silent. The Insignia warms against you."],
    // Step 5, the hand-in (forts/bounty_board.txt bb_hand): what is said over the reward, after the place's own payer sentence (bty_payer_line). No line names who pays, so a fort's
    // sergeant and a town barracks' clerk both fit. The payer sentence already hands over the coin, so these lines never count it out again. An outlaw taken alive (btyN_alive, set when bound, bounty_hunt.txt bh_bound) has its own pool.
    handInOutlaw: [
      "A glance at the notice, a longer glance at you. \"That's one name we can take off the wall.\"",
      "\"Good. The roads are a little quieter for it.\"",
      "The paper notice on the board gets a line of charcoal through the name.",
      "\"There's a farm or two that'll want to hear about this.\""],
    handInAlive: [
      "\"Taken alive. That's the harder way, and it pays a little better for it.\"",
      "\"Brought in on a rope and still breathing. Good work.\"",
      "\"Breathing, too. The court likes that better than a body.\""],
    handInBeast: [
      "\"The farms out that way will sleep easier tonight.\"",
      "A nod at the notice. \"Someone's flock is safe for a while, then.\"",
      "\"How big was it, in the end?\" The question is half idle, and your answer gets a low whistle.",
      "\"There are herders who'll stand you a drink for that, if you're passing.\""]
  };
  // One line from a pool, filled in. salt keeps the pools independent; a pool named for a kind of ground falls back to _hills when the kind has no pool of its own.
  function bountyLine(pool, seed, salt, tokens) {
    var lines = BOUNTY_TEXT[pool];
    if (!lines) lines = BOUNTY_TEXT[pool.replace(/_wild$/, "_forest")] || BOUNTY_TEXT[pool.replace(/_[a-z]+$/, "_hills")] || [""];
    var line = lines[hash100(Math.floor(Number(seed) || 0), salt) % lines.length];
    var out = String(line).replace(/\{(\w+)\}/g, function (m, w) { return tokens && tokens[w] != null ? String(tokens[w]) : m; });
    return out.charAt(0).toUpperCase() + out.slice(1);   // a line that opens with "{short}" for a beast ("the rogue bear") starts a sentence
  }
  // The ground a text pool is named for: the tile's kind, or "wild" on a tile nobody goes into (overworld-data.js wild), which falls back to _forest.
  function bountyGround(id) { var n = NODES[String(id)]; return !n ? "hills" : n.wild ? "wild" : n.kind; }
  // Whether a quarry can be on a tile: a beast on its own kinds of ground, an outlaw anywhere. A wild tile holds beasts only, and not one that lives off farms and roads (tameGround).
  function bountyLives(Q, id) { var n = NODES[id]; return !!n && (!Q.grounds || Q.grounds.indexOf(n.kind) >= 0) && (!n.wild || (!!Q.beast && !Q.tameGround)); }
  // The fight for a bounty (step 4 reads this): outlaw lead type and companions, or a beast's numbers, all from the seed so a retreat and a return meet the same quarry.
  function bountyFight(quarry, seed, danger) {
    var Q = null;
    for (var i = 0; i < BOUNTY_QUARRY.length; i++) if (BOUNTY_QUARRY[i].id === quarry) Q = BOUNTY_QUARRY[i];
    if (!Q) return null;
    var s = Math.floor(Number(seed) || 0);
    function roll(r, salt) { return r[0] + hash100(s, salt) % (r[1] - r[0] + 1); }
    if (Q.beast) return { beast: true, count: Q.count || 1, hp: roll(Q.hp, 71), ac: Q.ac, atk: roll(Q.atk, 73) };
    var mates = [];
    if (Number(danger) >= 3) {
      mates.push(BOUNTY_COMPANIONS[hash100(s, 77) % BOUNTY_COMPANIONS.length]);
      if (hash100(s, 79) % 100 < 30) mates.push(BOUNTY_COMPANIONS[hash100(s, 83) % BOUNTY_COMPANIONS.length]);
    }
    // A named outlaw is tougher than a hired hand of the same type: its type's health (combat_types.txt apply_type_*) times 1.5 to 2 from the seed, no more than BOUNTY_LEAD_HP_CAP.
    var lead = Q.lead[hash100(s, 75) % Q.lead.length], base = BOUNTY_TYPE_HP[lead] || 10;
    var hp = Math.min(BOUNTY_LEAD_HP_CAP, Math.round(base * (150 + hash100(s, 85) % 51) / 100));
    return { beast: false, lead: lead, hp: hp, mates: mates };
  }
  function bountySeed(region, lane, k) {
    var base = (Number(BOUNTY_REGIONS[region].salt) || 1) * 7919 + lane * 104729 + k * 613;
    for (var c = 0; c < region.length; c++) base += region.charCodeAt(c) * 59;
    return base;
  }
  // The settlements a sighting can name for an area: villages, towns and cities of the region within BOUNTY_SIGHT_MILES by road, nearest first; an area with none that close takes its nearest two.
  var bountySightCache = {};
  function bountySightings(region, area) {
    var key = region + ":" + area;
    if (bountySightCache[key]) return bountySightCache[key];
    var R = BOUNTY_REGIONS[region], all = [];
    if (!R || !NODES[area]) return [];
    Object.keys(NODES).forEach(function (id) {
      var n = NODES[id];
      if (n.empty || n.territory !== R.territory || !(n.kind === "village" || n.kind === "town" || n.kind === "city")) return;
      var r = route(area, id);
      if (r.ok) all.push({ id: id, miles: r.miles });
    });
    all.sort(function (a, b) { return a.miles - b.miles; });
    var near = all.filter(function (q) { return q.miles <= BOUNTY_SIGHT_MILES; });
    bountySightCache[key] = (near.length ? near : all.slice(0, 2)).map(function (q) { return q.id; });
    return bountySightCache[key];
  }
  function bountyWords(text, R) { return String(text).replace(/\{(\w+)\}/g, function (m, w) { return R.words[w] || m; }); }
  // The person behind an outlaw's seed, from the region's own names and peoples: { race, full, gender }, or null with no name generator. The notice and the fight's voice (combat-audio.js) both read it.
  function bountyPerson(region, seed) {
    var R = BOUNTY_REGIONS[region], N = root.NameGen;
    if (!R || !N || typeof N.pickRace !== "function" || typeof N.make !== "function") return null;
    var race = N.pickRace(seed, R.people || "village"), made = N.make(race, "any", R.names || "marches", seed);
    return made && made.full ? { race: race, full: made.full, gender: made.gender } : null;
  }
  // One posting, k-th in its lane, starting on day t and coming down on day end (live while t <= day < end). avoid lists quarry ids it must not be: the lane's previous posting and whatever the
  // lower lanes show on its first day, so one quarry is never posted twice at once.
  function bountyMake(region, lane, k, t, end, avoid) {
    var R = BOUNTY_REGIONS[region], s = bountySeed(region, lane, k);
    var pool = BOUNTY_QUARRY.filter(function (q) {
      if (q.regions && q.regions.indexOf(region) < 0) return false;
      if (q.grounds && !R.areas.some(function (a) { return bountyLives(q, a); })) return false;
      return true;
    });
    var qi = hash100(s, 31) % pool.length;
    var Q = pool[qi], areas = [];
    for (var tries = 0; tries < pool.length; tries++) {
      Q = pool[(qi + tries) % pool.length];
      if (avoid.indexOf(Q.id) >= 0) continue;
      areas = R.areas.filter(function (a) { return bountyLives(Q, a); });
      if (areas.length) break;
    }
    var area = areas[hash100(s, 41) % areas.length], sights = bountySightings(region, area), seen = sights[hash100(s, 43) % sights.length];
    var lo = Q.pay[0], hi = Q.pay[1], mid = Math.floor((lo + hi) / 2), hard = dangerOf(NODES[area]) >= 3;
    var silver = hard ? mid + hash100(s, 47) % (hi - mid + 1) : lo + hash100(s, 47) % (mid - lo + 1);
    var who = Q.title, short = Q.short, look = "", crimes = Q[region] || Q.crimes, crime = bountyWords(crimes[hash100(s, 61) % crimes.length], R);
    // The notice's heading: a beast is a HUNT under its name in title case ("Rogue Bear", "Pack of Feral Dogs"); an outlaw is a BOUNTY under their name.
    var head = Q.beast ? Q.title.replace(/^(A|An)\s+/, "").replace(/\b[a-z]+/g, function (w) { return w === "of" ? w : w.charAt(0).toUpperCase() + w.slice(1); }) : "";
    if (!Q.beast) {
      who = BOUNTY_FALLBACK_NAMES[hash100(s, 53) % BOUNTY_FALLBACK_NAMES.length];
      // One seed, one person: make() and look() resolve the gender from the same seed. Clothes are left out, since an outlaw on the run changes them, and so are expressions (a smile, a frown), which a notice cannot describe.
      try { var person = bountyPerson(region, s); if (person) { who = person.full; look = root.NameGen.look(person.race, "any", s, "clothes expression").full + "."; } } catch (e) { }
      short = who; head = who;
    }
    // The notice's text: an outlaw's description, then the crime as "Wanted for ..."; a beast's crime as it is.
    var lead = look ? look + " Wanted " + crime.charAt(0).toLowerCase() + crime.slice(1) : crime;
    return {
      key: region + ":" + lane + ":" + k, region: region, lane: lane, k: k, seed: s, quarry: Q.id, beast: !!Q.beast, who: who, short: short, head: head, look: look, lead: lead, crime: crime,
      area: area, areaName: NODES[area].name, seen: seen, seenName: NODES[seen].name, pay: silver * 10, payText: coinText(silver * 10), payAt: R.payAt, gov: R.gov, start: t, end: end
    };
  }
  var BOUNTY_FALLBACK_NAMES = ["Jory Tallow", "Hal Brenner", "Wat Fenley", "Ned Carrow", "Sim Rooke", "Dace Morrow"];
  // Each region's postings, built once in order of their first day across all its lanes and extended as later days are asked for, so a new posting can avoid every quarry already up.
  // Each lane starts a little before day 0, so the board is full when the game begins.
  var bountyChains = {};
  function bountyChain(region, lane, day) {
    var R = BOUNTY_REGIONS[region], c = bountyChains[region];
    if (!c) { c = bountyChains[region] = { lanes: [] }; for (var L = 1; L <= R.lanes; L++) c.lanes[L] = { list: [], t: -(hash100(bountySeed(region, L, -1), 3) % 25) }; }
    for (; ;) {
      var next = 0;
      for (var m = 1; m <= R.lanes; m++) if (!next || c.lanes[m].t < c.lanes[next].t) next = m;
      var ln = c.lanes[next];
      if (ln.t > day) break;
      var k = ln.list.length, s = bountySeed(region, next, k);
      var life = BOUNTY_LIFE[0] + hash100(s, 5) % (BOUNTY_LIFE[1] - BOUNTY_LIFE[0] + 1), up = life;
      for (var d = 1; d < life; d++) if (hash100(s, 300 + d) % 100 < BOUNTY_CLAIM_PCT) { up = d; break; }
      var avoid = k ? [ln.list[k - 1].quarry] : [];
      for (var j = 1; j <= R.lanes; j++) { var last = c.lanes[j].list[c.lanes[j].list.length - 1]; if (j !== next && last && last.start <= ln.t && ln.t < last.end) avoid.push(last.quarry); }
      var p = bountyMake(region, next, k, ln.t, ln.t + up, avoid);
      ln.list.push(p);
      ln.t = p.end + BOUNTY_GAP[0] + hash100(s, 7) % (BOUNTY_GAP[1] - BOUNTY_GAP[0] + 1);
    }
    return c.lanes[lane].list;
  }
  // The posting a lane shows on a day, or null in a gap.
  function bountyLane(region, lane, day) {
    day = Math.floor(Number(day) || 0);
    var list = bountyChain(region, lane, day);
    for (var i = list.length - 1; i >= 0; i--) { if (list[i].start <= day) return day < list[i].end ? list[i] : null; }
    return null;
  }
  // The region's board on a day: the live posting of each lane, in lane order.
  // A newer posting in a lane always starts after the previous one leaves.
  // Keep only the highest closed sequence per lane, even when older prisoners arrive later.
  function bountyClose(stats, prefix) {
    var key = String(stats[prefix + "key"] || ""), split = key.lastIndexOf(":");
    if (split < 1) return;
    var lane = key.slice(0, split), sequence = Number(key.slice(split + 1));
    var closed = JSON.parse(stats.bty_closed || "{}");
    if (closed[lane] === undefined || closed[lane] < sequence) {
      closed[lane] = sequence;
      stats.bty_closed = JSON.stringify(closed);
    }
  }
  function bountyBoard(region, day, stats) {
    var R = BOUNTY_REGIONS[region], out = [];
    if (!R) return out;
    var closed = JSON.parse((stats && stats.bty_closed) || "{}");
    for (var lane = 1; lane <= R.lanes; lane++) {
      var p = bountyLane(region, lane, day), last = closed[region + ":" + lane];
      if (p && (last === undefined || p.k > last)) out.push(p);
    }
    return out;
  }
  // The region a tile's board belongs to: the one whose territory the tile is in ("" when none).
  function bountyRegionOf(id) {
    var n = NODES[id];
    if (!n) return "";
    for (var r in BOUNTY_REGIONS) if (BOUNTY_REGIONS[r].territory === n.territory) return r;
    return "";
  }
  // Where a quarry goes after a retreat or an escape (forts/bounty_hunt.txt): another hunting ground of the region it can live on, never the one it left, and a new sighting there.
  function bountyMove(region, quarry, from, seed, day) {
    var R = BOUNTY_REGIONS[region], Q = null;
    for (var i = 0; i < BOUNTY_QUARRY.length; i++) if (BOUNTY_QUARRY[i].id === quarry) Q = BOUNTY_QUARRY[i];
    if (!R || !Q) return null;
    var areas = R.areas.filter(function (a) { return a !== from && bountyLives(Q, a); });
    if (!areas.length) areas = [from];
    var s = Math.floor(Number(seed) || 0) + Math.floor(Number(day) || 0) * 131;
    var area = areas[hash100(s, 91) % areas.length], sights = bountySightings(region, area), seen = sights[hash100(s, 93) % sights.length];
    return { area: area, areaName: NODES[area].name, seen: seen, seenName: NODES[seen].name };
  }
  // Arms the fight library for a bounty (forts/bounty_hunt.txt bh_fight): who is in it, their names and numbers (999 leaves a number to the type, as combat.txt reads it). p is the slot's prefix ("bty1_"); bait halves a beast's health; a lead
  // still wounded from a fight earlier the same day starts with the health it had left. A hurt start sets max_hp_override too, so the fight bar shows the true maximum (3/7, not 3/3).
  var BOUNTY_TYPE_WORDS = { knifeman: "Knife Fighter", slinger: "Slinger", archer: "Archer", axeman: "Axeman", spearman: "Spearman", maceman: "Mace Fighter", hookman: "Hook Fighter", swordsman: "Swordsman", guard: "Brawler", hedge_mage: "Hedge Mage" };
  function bountyArm(stats, p, bait, lure) {
    var f = bountyFight(stats[p + "quarry"], stats[p + "seed"], dangerOf(NODES[stats[p + "area"]]));
    if (!f) return 0;
    function slot(n, key) { return n === 1 ? "combat_enemy_" + key + "_override" : "combat_enemy" + n + "_" + key + "_override"; }
    for (var n = 1; n <= 6; n++) stats["combat_lib_" + n] = "";
    var wounded = Number(stats[p + "wound_hp"]) > 0 && Number(stats[p + "wound_day"]) === Number(stats.campaign_day);
    var count = 1;
    if (f.beast) {
      count = f.count;
      var title = String(stats[p + "who"]).replace(/^(A|An)\s+/, "").replace(/^pack of /i, "").replace(/s$/, "");
      var name = title.replace(/\b\w/g, function (c) { return c.toUpperCase(); }), hp = bait ? Math.ceil(f.hp / 2) : f.hp;
      for (var b = 1; b <= count; b++) {
        stats["combat_lib_" + b] = "beast";
        stats[slot(b, "name")] = name; stats[slot(b, "epithet")] = count > 1 ? "the " + title.toLowerCase() : String(stats[p + "short"]);
        stats[slot(b, "hp")] = hp; stats[slot(b, "max_hp")] = f.hp; stats[slot(b, "ac")] = f.ac; stats[slot(b, "atk")] = f.atk;
      }
    } else {
      // Minor Illusion drew one mate off before the fight (forts/bounty_hunt.txt bh_close): the last of them is not there.
      if (lure && f.mates.length) f.mates = f.mates.slice(0, -1);
      stats.combat_lib_1 = f.lead; stats[slot(1, "name")] = String(stats[p + "who"]); stats[slot(1, "epithet")] = String(stats[p + "who"]);
      stats[slot(1, "hp")] = f.hp; stats[slot(1, "max_hp")] = f.hp; stats[slot(1, "ac")] = 999; stats[slot(1, "atk")] = 999;
      f.mates.forEach(function (t, i) {
        var m = i + 2, w = BOUNTY_TYPE_WORDS[t] || "Outlaw";
        stats["combat_lib_" + m] = t; stats[slot(m, "name")] = "Outlaw " + w; stats[slot(m, "epithet")] = "the " + w.toLowerCase();
        stats[slot(m, "hp")] = 999; stats[slot(m, "max_hp")] = 999; stats[slot(m, "ac")] = 999; stats[slot(m, "atk")] = 999;
      });
      count = 1 + f.mates.length;
    }
    if (wounded) stats[slot(1, "hp")] = Number(stats[p + "wound_hp"]);
    return count;
  }
  // The last day a signed bounty stays the player's: its natural end or BOUNTY_PROTECT_DAYS after signing, whichever is later (after that another hunter has brought it in).
  function bountyUntil(end, signedDay) { return Math.max(Math.floor(Number(end) || 0) - 1, Math.floor(Number(signedDay) || 0) + BOUNTY_PROTECT_DAYS); }
  // The compass way from one tile to another, in eight points ("north-west"), for a failed lead (forts/bounty_hunt.txt). The map is drawn north up, y growing southward.
  var BOUNTY_POINTS = ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"];
  function bountyDirection(from, to) {
    var a = NODES[from], b = NODES[to];
    if (!a || !b) return "";
    var deg = Math.atan2(b.x - a.x, a.y - b.y) * 180 / Math.PI;
    return BOUNTY_POINTS[Math.round(((deg + 360) % 360) / 45) % 8];
  }
  // Whether a tile is one of a region's hunting grounds, where the hunt button shows.
  function bountyIsGround(region, id) { var R = BOUNTY_REGIONS[region]; return !!(R && R.areas.indexOf(id) >= 0); }

  // ── PRISONERS (PRISONER_CAMP_PLAN.md, Phase B, 2026-12-04) ──
  // A slot's prisoner is btyN_held: "tow" (walking with the player) or "camp" (tied at the pitched camp), "" for none. btyN_rope says whether a hemp rope binds them (true) or a belt (false).
  // A prisoner left tied at camp rolls once a day to get loose: BOUNTY_TIED_ESCAPE_PCT, by what binds them.
  var BOUNTY_TIED_ESCAPE_PCT = { rope: 15, strap: 30 };
  function bountyHeld(stats, where) {
    var out = [], day = Number(stats.campaign_day);
    for (var j = 1; j <= 3; j++) {
      var p = "bty" + j + "_", on = stats[p + "on"] === true || stats[p + "on"] === "true";
      if (on && day <= Number(stats[p + "until"]) && String(stats[p + "held"]) === where) out.push({ n: j, p: p, short: String(stats[p + "short"]), region: String(stats[p + "region"]) });
    }
    return out;
  }
  function namesOf(list) {
    var a = list.map(function (h) { return h.short; });
    return a.length <= 1 ? (a[0] || "") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
  }
  // Every tile with a bounty board: a prisoner in tow may be taken in there.
  function bountyBoardTiles() { var t = []; for (var r in BOUNTY_REGIONS) (BOUNTY_REGIONS[r].boards || []).forEach(function (b) { t.push(b); }); return t; }
  // ── JAILS (Resources & Quest/FORTS_AND_JAILS_PLAN.md, 2026-12-04): a town place that takes a prisoner in tow, or proof of a dead quarry, and pays the bounty like a board, but posts
  // nothing. Its tile is in its region's holds list, and its words are here, keyed by tile: place (what it is called in prose, "the Port Watch"), payer (who pays out there, a sentence
  // with no coin in it; the board's bty_payer_line), look (one line for the jail's page). The shared page is forts/bounty_hold.txt; the hand-in is bounty_board.txt bb_hand_do.
  // More fields: town (its name, for "Go on into ..."), title (the page's ◈ title), walk (minutes from the tile to the jail's door, for a player arriving with a prisoner in tow), scenery (the backdrop key; sceneryNight, if set, after dark), and Day / Night
  // versions of look, payer, take (the prisoner led away, {short}) and desk (the line on stepping up from the town's own page); look has {who}, the prisoners on the rope. Night is Dusk to Pre-Dawn.
  var BOUNTY_HOLDS = {
    pv: {
      title: "THE PORT WATCH HEADQUARTERS", place: "the Port Watch", town: "Port Valen", walk: 15, scenery: "civic_port_watch",
      deskDay: "You step up to the duty desk and lay your Insignia on the counter.",
      deskNight: "You step up to the hatch, and the sentry behind it looks you over.",
      lookDay: "You lead {who} up through the city on the rope, and people step out of your way all the way to Civic Heights. In the Watch gatehouse passage, the line at the duty desk parts to let you through.",
      lookNight: "You lead {who} up through the dark streets on the rope to Civic Heights. The Watch gatehouse is shut but for the hatch in its wall, and the sentry behind it is on his feet before you reach it.",
      payerDay: "The duty sergeant holds your Insignia up to the light from the passage, sees the notice marked done, and counts the reward out of a locked drawer under the desk.",
      payerNight: "The sentry calls the night sergeant to the hatch. She holds your Insignia to the lantern, sees the notice marked done, and counts the reward out through the hatch.",
      takeDay: "Two sentries take {short} off your rope and walk them across the yard to the barred stair.",
      takeNight: "The sentry unbars the inner gate, and two night men take {short} off your rope and walk them across the dark yard to the barred stair."
    },
    af: {
      title: "ALDERFORD GATEHOUSE", place: "the gatehouse guardroom", town: "Alderford", walk: 5, scenery: "alderford_gatehouse_guardroom",
      deskDay: "You walk back up to the palisade gate and show your Insignia at the guardroom door beside the arch, and a gatekeeper takes you in.",
      deskNight: "You walk up to the gate, where the gatekeeper under the lamp looks at your Insignia and unbars the guardroom door beside the arch.",
      lookDay: "The two Scales gatekeepers stop the line of carts when they see {who} on your rope, and one of them takes you in through a side door of the gatehouse to the guardroom.",
      lookNight: "The gate is open only at its wicket, and the gatekeeper under the lamp holds you there while he looks at {who}. Then he unbars the guardroom door beside the arch and takes you in.",
      payerDay: "The guard serjeant lays your Insignia on the gold-rimmed reading stone on his table until the notice shows marked done, and counts the reward out of the strongbox under it.",
      payerNight: "The night serjeant holds your Insignia to the lantern, sees the notice marked done, and counts the reward out of the guardroom's strongbox.",
      takeDay: "Two guards take {short} off your rope and lock them in the cell at the back of the guardroom.",
      takeNight: "Two guards take {short} off your rope and lock them by lantern light in the cell at the back of the guardroom."
    },
    tm: {
      title: "TIMBERMOUTH WATCH POST", place: "the watch post", town: "Timbermouth", walk: 5, scenery: "timbermouth_watch_post",
      deskDay: "You walk back down to the watch post at the road end and show your Insignia to the grey coat at its door, and he lets you in.",
      deskNight: "You walk back down to the lantern at the watch post, and the grey coat under it gets up to look at your Insignia, then lets you in.",
      lookDay: "The watchman at the road end sees {who} on your rope and stops leaning on his staff. He opens the watch post's door and waves you to bring them inside.",
      lookNight: "The watchman under the lantern at the road end gets to his feet when he sees {who} on your rope, takes the lantern off its hook, and lets you into the watch post.",
      payerDay: "The watch serjeant inside sets your Insignia on a quartz reading stone set in gold on the table until the notice shows marked done, and counts the reward out of an iron box chained to the wall.",
      payerNight: "The serjeant of the night watch holds your Insignia to the lantern, sees the notice marked done, and counts the reward out of an iron box chained to the wall.",
      takeDay: "Two of the watch take {short} off your rope and lock them in the post's one cell, behind a door of iron straps.",
      takeNight: "Two of the night watch take {short} off your rope and lock them by lantern light in the post's one cell, behind a door of iron straps."
    },
    lg: {
      title: "LANGSTON HALL", place: "the Langston Watch", town: "Langston", walk: 10, scenery: "langston_watch_room",
      deskDay: "You hold up your Insignia to the Watch officer by the doors, and he takes you through to the watch room behind the mayor's table.",
      deskNight: "You hold up your Insignia to the Watch officer by the doors, and he takes his lantern and leads you through the dark chamber to the watch room.",
      lookDay: "You lead {who} in through Langston's gate on the rope and up the cobbled street, and the market crowd draws back to stare. A Watch officer meets you on the Hall steps and takes you straight through the chamber, past the clerks' counters, to the watch room at the back.",
      lookNight: "You lead {who} up through Langston's sleeping streets on the rope, under the lamps, to the Hall on the market square. The officer at the doors sends a boy running up the inner passage, and the officer of the night watch comes out to meet you with a lantern.",
      payerDay: "The officer of the watch sets your Insignia on the gold-inlaid reading stone on his table until the notice shows marked done, and counts the reward out of the watch room's strongbox.",
      payerNight: "The night officer holds your Insignia to his lantern, sees the notice marked done, and unlocks the watch room's strongbox to count out the reward.",
      takeDay: "Two Watch officers take {short} off your rope and lead them down the stair to the lockup under the watch room.",
      takeNight: "Two of the night watch take {short} off your rope and lead them by lantern down the stair to the lockup under the watch room."
    },
    dm: {
      title: "DUNMOW HALL WATCH ROOM", place: "the Dunmow Watch", town: "Dunmow", walk: 15, scenery: "langston_watch_room",
      deskDay: "You show your Insignia to the Gault sergeant by the hall doors, and he waves you through to the bailiff's watch room off the lower stair.",
      deskNight: "You show your Insignia at the barred side wicket of Dunmow Hall, and the night sergeant raises his lantern before drawing the bolt.",
      lookDay: "You lead {who} in through Dunmow's Vale Gate on the rope and uphill to Castle Hill while looms and market carts go quiet in your wake. Two Gault men-at-arms meet you on the Hall steps and take you straight to the watch room off the courtroom stair.",
      lookNight: "You lead {who} uphill through Dunmow's shadowed lanes on the rope to Castle Hill. At Dunmow Hall's barred side wicket, a night warder calls the duty sergeant out with a lantern before unbolting the heavy timber.",
      payerDay: "The watch sergeant lays your Insignia on a quartz reading stone set in gold until the warrant shows done, then counts the reward from a chained iron box beside the cell keys.",
      payerNight: "The night sergeant holds your Insignia to his lantern, checks the warrant against the hall book, and unlocks the watch room's strongbox to count out the reward.",
      takeDay: "Two Gault warders take {short} off your rope and march them down the stone steps to the holding cells beneath the courtroom.",
      takeNight: "Two night warders take {short} off your rope and lead them by lantern light down the stone steps to the holding cells beneath the courtroom."
    },
    ht: {
      title: "HARTWELL KEEP", place: "Hartwell Keep", town: "Hartwell", walk: 15, scenery: "hartwell_keep",
      deskDay: "You show your Insignia at the watch-box beside the arch, and the halberdier on duty sends in for the captain of the gate.",
      deskNight: "You step up to the postern wicket, and the halberdier behind the grille raises his lantern to your Insignia.",
      lookDay: "You lead {who} in through Hartwell's cart gate on the rope and up the cobbled rise, past press-house doors where the workers stop to watch. The halberdiers at the keep's arch have the captain of the gate out of his watch-box before you reach the apron.",
      lookNight: "You lead {who} up Hartwell's lantern-lit rise on the rope to the keep. The iron grille is down across the arch, and the halberdier at the postern wicket looks at the rope before he looks at you, then sends for the serjeant of the night watch.",
      payerDay: "The captain turns your Insignia over at the watch-box, sees the notice marked done, and counts the reward out of the garrison's coffer under the dispatch board.",
      payerNight: "The serjeant holds your Insignia to the lantern through the wicket, sees the notice marked done, and passes the reward out between the bars a coin at a time.",
      takeDay: "Two halberdiers take {short} off your rope and march them in under the gate-grille to the keep's lower lockup.",
      takeNight: "The postern opens on its chain, and two of the night watch take {short} off your rope and lead them through to the keep's lower lockup."
    },
    hk: {
      title: "HARWICK CASTLE", place: "Harwick Castle", town: "Harwick", walk: 15, scenery: "hartwell_keep",
      deskDay: "You show your Insignia at the guardroom door beside the arch, and the sentry sends in for the gate sergeant.",
      deskNight: "You step up to the postern wicket, and the sentry behind the bars holds his lantern up to your Insignia.",
      lookDay: "You lead {who} in through Harwick's road gate on the rope and up the main street, past the yards where the tanners stop work to watch, then up the steps of the crag road. The pikemen at the castle gate send for the gate sergeant before you reach the top.",
      lookNight: "You lead {who} up through Harwick's dark streets on the rope and climb the crag road to the castle. The grate is down across the arch, and the sentry at the postern wicket raises his lantern and calls down the sergeant.",
      payerDay: "The gate sergeant turns your Insignia over, sees the notice marked done, and counts the reward out of a strongbox in the guardroom.",
      payerNight: "The sergeant holds your Insignia to the lantern through the wicket, sees the notice marked done, and passes the reward out between the bars.",
      takeDay: "Two pikemen take {short} off your rope and march them in under the grate to the cells beneath the gatehouse.",
      takeNight: "The postern opens on its chain, and two of the night watch take {short} off your rope and lead them down to the cells beneath the gatehouse."
    }
  };
  function bountyHoldTiles() { var t = []; for (var r in BOUNTY_REGIONS) (BOUNTY_REGIONS[r].holds || []).forEach(function (h) { t.push(h); }); return t; }
  function bountyHold(tile) { return bountyHoldTiles().indexOf(tile) >= 0 ? (BOUNTY_HOLDS[tile] || null) : null; }
  // The jail page's words, set on stats (forts/bounty_hold.txt bhd_load): Day or Night by the period, and which slots are prisoners in tow.
  function bountyHoldLoad(stats, tile) {
    var J = bountyHold(tile) || {}, p = String(stats.time_period), night = p === "Dusk" || p === "Night" || p === "Pre-Dawn", tow = bountyHeld(stats, "tow");
    stats.bhd_title = J.title || ""; stats.bhd_walk = Number(J.walk) || 0; stats.scenery_subplace = (night && J.sceneryNight) || J.scenery || "";
    stats.bhd_look = String((night ? J.lookNight : J.lookDay) || "").replace(/\{who\}/g, namesOf(tow));
    stats.bty_payer_line = String((night ? J.payerNight : J.payerDay) || "");
    stats.bty_take_line = String((night ? J.takeNight : J.takeDay) || "");
    stats.bhd_desk = String((night ? J.deskNight : J.deskDay) || ""); stats.bhd_town = J.town || "";
    stats.bhd_towing = tow.length > 0;
    // A prisoner wanted in another region: the jail lets them to its door but will not take them (its region pays only its own bounties).
    var here = bountyRegionOf(tile), away = tow.filter(function (h) { return h.region && h.region !== here; });
    stats.bhd_wrong = away.length ? "Nobody here will take " + namesOf(away) + " off your rope. The " + (away.length > 1 ? "notices" : "notice") + " on your Insignia " + (away.length > 1 ? "are" : "is") + " from " + ((BOUNTY_REGIONS[away[0].region] || {}).name || "another region") + ", and the bounty is paid there." : "";
    for (var j = 1; j <= 3; j++) stats["bhd_tow" + j] = tow.some(function (h) { return h.n === j; });
  }
  // The tile page's facts while prisoners are about (overworld.txt ow_here): who walks on the rope, whether this place's gates are shut to them, who is tied at the camp.
  function bountyTowState(stats, tile) {
    var tow = bountyHeld(stats, "tow"), camp = bountyHeld(stats, "camp"), n = NODES[tile] || {};
    var settled = !n.empty && ["city", "town", "village", "fort"].indexOf(n.kind) >= 0, hold = bountyHoldTiles().indexOf(tile) >= 0, board = hold || bountyBoardTiles().indexOf(tile) >= 0;
    var who = namesOf(tow), many = tow.length > 1;
    return {
      towing: tow.length > 0,
      text: tow.length ? who + (many ? " walk" : " walks") + " at the end of your rope, hands bound." : "",
      shut: tow.length > 0 && !board,
      hold: tow.length > 0 && hold,   // a jail town with a prisoner in tow: its way in goes to the jail's door first (FORTS_AND_JAILS_PLAN.md 3.2)
      shutText: (tow.length && settled && !board) ? "No gate here will let you through with " + (many ? "prisoners" : "a prisoner") + " on a rope. " + who + (many ? " belong" : " belongs") + " at a fort with a bounty board or a town watch that takes prisoners, or tied at your camp." : "",
      campTied: camp.length > 0,
      campNames: namesOf(camp)
    };
  }
  // Coming back to the camp (overworld.txt, "Return to your camp."): each prisoner tied there rolls once for every day away. Worked out from the seed and the days, so it is the same on a
  // replay. A prisoner who got loose lets go of the slot's done and alive marks, loses the alive pay, and is moved on to a new sighting like any escape (bountyMove). Returns the page's lines.
  function bountyCampReturn(stats) {
    var lines = [], esc = [], day = Number(stats.campaign_day);
    bountyHeld(stats, "camp").forEach(function (h) {
      var p = h.p, from = Number(stats[p + "tied_day"]) || day, rope = stats[p + "rope"] === true || stats[p + "rope"] === "true";
      var pct = rope ? BOUNTY_TIED_ESCAPE_PCT.rope : BOUNTY_TIED_ESCAPE_PCT.strap, gone = false;
      for (var d = from + 1; d <= day && !gone; d++) if (hash100(Number(stats[p + "seed"]) + d * 31, 97) % 100 < pct) gone = true;
      if (!gone) { lines.push(h.short + " is still tied to the tree at the edge of the camp, and looks up as you come in."); return; }
      lines.push(rope ? "The rope hangs cut and frayed from the tree at the edge of the camp, and " + h.short + " is gone." : "Your belt lies at the foot of the tree, its buckle worked open, and " + h.short + " is gone.");
      if (!rope) stats.camp_belt_back = true;
      bountyLetGo(stats, p);
      esc.push("[🐾 " + h.short + " has escaped: last seen near " + stats[p + "seen_name"] + "]");
    });
    stats.camp_return_banner = esc.join(" ");
    return lines.join(" ");
  }
  // A prisoner gets away (a cut rope at camp, a slipped knot in the night, mates who came for them): the slot lets go of done and alive and of the alive pay, and the quarry moves on to a
  // new sighting like any escape (bountyMove), so the bounty can be hunted again.
  function bountyLetGo(stats, p, reason) {
    if (root.Insignia && stats[p + "held"]) root.Insignia.incident(stats, stats[p + "gov"], reason || "escaped");
    var m = bountyMove(String(stats[p + "region"]), String(stats[p + "quarry"]), String(stats[p + "area"]), stats[p + "seed"], Number(stats.campaign_day));
    if (m) { stats[p + "area"] = m.area; stats[p + "area_name"] = m.areaName; stats[p + "seen"] = m.seen; stats[p + "seen_name"] = m.seenName; }
    stats[p + "held"] = ""; stats[p + "done"] = false; stats[p + "alive"] = false; stats[p + "found"] = false; stats[p + "lead"] = false; stats[p + "asked"] = false;
    stats[p + "wound_hp"] = 0; stats[p + "pay"] = Math.max(0, Number(stats[p + "pay"]) - 10); stats[p + "pay_text"] = O.coinText(stats[p + "pay"]);
  }
  // ── NIGHTS WITH A PRISONER (PRISONER_CAMP_PLAN.md, Phase C, 2026-12-04) ──
  // When the player beds down (overworld.txt ow_camp_pre) with a prisoner in tow, or tied at this camp, and no stranger has come to the fire, there is a BOUNTY_NIGHT_PCT chance that the
  // night brings something: a try at the knots (ropes), a bribe offered once per prisoner (bribe), or, only when the outlaw's mates ran at the surrender (btyN_mates_loose), the mates coming
  // back for their friend (mates). Seeded by the clock, like the camp's other events. force ("prisoner_ropes" and so on, ow_event_force) picks one for a test.
  var BOUNTY_NIGHT_PCT = 30, BOUNTY_NIGHT_KINDS = [["ropes", 45], ["bribe", 25], ["mates", 30]];
  function bountyNightPlan(stats, seed, force) {
    var here = String(stats.ow_pos), s = Math.floor(Number(seed) || 0);
    var present = bountyHeld(stats, "tow").concat(String(stats.camp_tile) === here ? bountyHeld(stats, "camp") : []);
    if (!present.length) return null;
    var forced = /^prisoner_/.test(String(force || "")) ? String(force).slice(9) : "";
    if (!forced && hash100(s, 137) % 100 >= BOUNTY_NIGHT_PCT) return null;
    var h = present[hash100(s, 131) % present.length];
    function yes(v) { return v === true || v === "true"; }
    var kinds = BOUNTY_NIGHT_KINDS.filter(function (k) { return k[0] === "ropes" || (k[0] === "bribe" && !yes(stats[h.p + "bribed"])) || (k[0] === "mates" && yes(stats[h.p + "mates_loose"])); });
    if (forced) return kinds.some(function (k) { return k[0] === forced; }) ? { kind: forced, n: h.n } : null;
    var total = 0, r;
    kinds.forEach(function (k) { total += k[1]; });
    r = hash100(s, 139) % total;
    for (var i = 0; i < kinds.length; i++) { if (r < kinds[i][1]) return { kind: kinds[i][0], n: h.n }; r -= kinds[i][1]; }
    return null;
  }
  // The bribe: half again the slot's reward, hidden where the outlaw says. Taking it lets them go and gives up the bounty.
  function bountyBribe(stats, p) { return Math.round(Number(stats[p + "pay"]) * 1.5); }
  // Mates who came back for a prisoner (bh_night_mates): the same companions who ran at the surrender (bountyFight's mates for this quarry), armed as the fight's enemies.
  function bountyArmMates(stats, p) {
    var f = bountyFight(stats[p + "quarry"], stats[p + "seed"], dangerOf(NODES[stats[p + "area"]]));
    if (!f || f.beast || !f.mates.length) return 0;
    function slot(n, key) { return n === 1 ? "combat_enemy_" + key + "_override" : "combat_enemy" + n + "_" + key + "_override"; }
    for (var n = 1; n <= 6; n++) stats["combat_lib_" + n] = "";
    f.mates.forEach(function (t, i) {
      var m = i + 1, w = BOUNTY_TYPE_WORDS[t] || "Outlaw";
      stats["combat_lib_" + m] = t; stats[slot(m, "name")] = "Outlaw " + w; stats[slot(m, "epithet")] = "the " + w.toLowerCase();
      stats[slot(m, "hp")] = 999; stats[slot(m, "max_hp")] = 999; stats[slot(m, "ac")] = 999; stats[slot(m, "atk")] = 999;
    });
    return f.mates.length;
  }
  // The camp page's line for prisoners present (overworld/camp.txt camp_hub).
  function bountyCampLine(stats) {
    var tied = bountyHeld(stats, "camp"), tow = bountyHeld(stats, "tow"), out = [];
    if (tied.length) out.push(namesOf(tied) + (tied.length > 1 ? " sit" : " sits") + " tied to a tree at the edge of the camp.");
    if (tow.length) out.push(namesOf(tow) + (tow.length > 1 ? " sit" : " sits") + " on the ground nearby with bound hands, the rope's end tied off to your pack.");
    return out.join(" ");
  }

  var exportsOf = { bountyClose: bountyClose, bountyHoldLoad: bountyHoldLoad, bountyHolds: BOUNTY_HOLDS, bountyHoldTiles: bountyHoldTiles, bountyHold: bountyHold, bountyRegions: BOUNTY_REGIONS, bountyQuarry: BOUNTY_QUARRY, bountyBoard: bountyBoard, bountyPerson: bountyPerson, bountyRegionOf: bountyRegionOf, bountySightings: bountySightings, bountyUntil: bountyUntil, bountyDirection: bountyDirection, bountyIsGround: bountyIsGround, bountyGround: bountyGround, bountyLine: bountyLine, bountyFight: bountyFight, bountyMove: bountyMove, bountyArm: bountyArm, bountyHeld: bountyHeld, bountyBoardTiles: bountyBoardTiles, bountyTowState: bountyTowState, bountyCampReturn: bountyCampReturn, bountyCampLine: bountyCampLine, bountyTiedEscapePct: BOUNTY_TIED_ESCAPE_PCT, bountyLetGo: bountyLetGo, bountyNightPlan: bountyNightPlan, bountyBribe: bountyBribe, bountyArmMates: bountyArmMates };
  for (var k in exportsOf) O[k] = exportsOf[k];
})(typeof window !== "undefined" ? window : global);
