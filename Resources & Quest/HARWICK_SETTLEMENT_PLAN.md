# Harwick Settlement Plan

**Status: APPROVED by the designer, 2026-12-18. Being built one piece at a time (section 6). Built so far: the hub, map door and weather zone, the Grey Ram, and Harwick Hall piece A (clerks' counter and Contract Board).**

Harwick is the seat of the Viscounty of Harwick (House Reyner) under Countess Avelina Gault. It is a town of about 2,000, the second Vale town after Hartwell. Its map tile `hk` already exists, but nothing can be entered from it yet. Sources: `WESTERN_VALE_NOBILITY_PLAN.md` (House Reyner, Thorne, the villages, trade table), `overworld-data.js` (`hk`), and the village scenes in `scenes/harwick/`.

Lines marked **(invented)** are new detail first proposed here, now approved. No **(decide)** questions remain.

---

## 1. What is already fixed

- **Size and rank:** town, pop. 2,000, viscounty seat. `market_defs.json` lists it as "a border market town".
- **Trade:** wool cloth (major, woven from Caldby's fleece) and leather (major, tanned from Vale hides, including Oxworth's).
- **Map text:** a plain, solidly walled market town on rising ground. Timber and grey stone, little ornament, tannery smell on the wind, yards busy with weavers and tanners.
- **Roads:** Caldby 7 mi, Esthorpe 6 mi, Addercombe 6 mi, the Mossway junction (`rn7`) 6 mi, the Scar Hills 4 mi of rough ground to the south.
- **House Reyner:**
  - Viscount Baldric Reyner: soldierly, three generations of border service. His grievance is that the Crown castles (Carrowmark, Dennholt) are filled with his levies but answer to Dunmow.
  - Viscountess Isabel Reyner, born Veyre of Barolo, Lucan's sister.
  - Garreth Reyner, the unmarried heir. The Falwick match is the obvious one; Baldric privately prefers Elinor Thorne.
  - Lord Aldric Penn, Baldric's cousin and castellan of Harwick Castle. The Crown castles draw their men from his garrison.
- **Already said in other scenes, so Harwick must match it:**
  - The village scenes mention "Harwick's quartermaster", who takes carts and mules from Caldby at shearing time; a clerk who keeps the muster rolls and levy slips; and a bailiff. Colm Wetherby once sat on the gatehouse steps until the bailiff gave back six mules.
  - How this plan reads them: the quartermaster is the Viscount's levy officer, working for House Reyner out of the castle, not a town officer, and stays offstage and unnamed. The clerk is one of the Harwick Hall clerks. The bailiff is Mabry Hadley at Harwick Hall; Colm waited on the gatehouse steps, which doesn't mean she works there. No village line needs changing.
  - The Viscount's court hears serious crime sent up from Addercombe's manor court.
  - Harwick wool buyers take pledged clips. Raw hides come up from Oxworth to Harwick's tanneries.
  - A Harwick bowyer trained Orla Finch. The bowyer stays offstage and unnamed; Harwick needs no bow shop for this.
  - Esthorpe's spring archery match is led by "a quiet levy archer out of Harwick". The archer's name is generated fresh each season, so Harwick has no fixed champion to match.
  - Dennholt's old taproom landlord retired to Harwick.
  - Courier dispatches and road work for the three villages come out of Harwick.

### Border correction

The Vale has one mountain pass, the Iron Gap. Carrowmark guards it, and Carrowmark answers to Dunmow, not to Reyner. So Harwick holds no pass. Its role is to raise and train the men the Crown castles use. That is the whole of Baldric's grievance.

Captain Shaw's line in `hartwell_keep.txt:229` ("holding mountain passes against Stenmark") contradicts this and needs a one-line fix (see section 7).

---

## 2. Identity: what makes Harwick not Hartwell

| | Hartwell | Harwick |
| --- | --- | --- |
| Money | Rich, trade money, oil pressing | Cash-poor, proud, in debt |
| Look | Climbing cobbled streets, a compact keep, merchant townhouses | Plain wall, low timber and grey stone, working yards, little ornament |
| Who runs the town | The Hall and its steward, contracts and road warrants | The Hall and its steward too, but under a debt-pressed Viscount: much of the steward's work is levy business. |
| Smell and noise | Oil presses, market bustle | Tan pits, looms, drill calls from the castle yard |
| Attitude | Looks down on Harwick's debt-ridden pride | Looks down on Hartwell's trade money |

**(decided 2026-12-18)** No named trade streets or one-trade lanes. The tan pits and weaving sheds are background in the hub's street layer (the smell on the wind, wool wagons at the gate), not places the player enters.

**(invented)** The town's rhythm follows the muster calendar. In muster season the streets fill with recruits from the villages, the inn is full, and carts and mules crowd the gate. Out of season it is a quiet wool-and-leather town with too few young men in it.

---

## 3. Places (a town has a handful)

Seven places, the same as Hartwell. The bath is part of the Grey Ram, not a place of its own. Every town needs a notice board, an inn and a way out (`CONTENT_WORKFLOW.md` 2.1). Here those are Harwick Hall, the Grey Ram and the road gate.

### 3.1 Harwick Hall (the civic hall: notice board, clerks, bailiff, steward)

The town's civic hall, the same role as Hartwell Hall and Langston Hall. Anything a town hall does elsewhere happens here too: the Contract Board, clerks' business and future civic services such as property. Harwick's own flavour is that much of the hall's business is levy business.

- **Look (invented):** a plain two-storey hall of grey stone on the market square, with little ornament.
- **Main chamber:** the clerks' counter and the Contract Board (courier dispatches and road work for the villages). The clerks also keep the muster rolls and levy slips.
- **The bailiff's desk:** **Bailiff Mabry Hadley (invented, name decided 2026-12-18)**, a human woman in her fifties, keeps the town's order, its lockup and its board. She is the bailiff Colm faced down over the mules.
- **The steward's office (upstairs):** **Steward Edwin Garside (invented, name decided 2026-12-18)**, Town Steward for House Reyner and the man in charge of the town. Same pattern as Hartwell's Harland Kemp: the player asks a clerk, waits on the benches, and is shown up the back stair (a `met_hk_steward` flag, closed to callers late in the day). He can speak for the player toward Vouched, as Kemp does. **(invented)** Middle-aged, careful with coin because there is none to spare; much of his desk is the Viscount's levy quotas and the debts that come with them.
- **No quartermaster on the menu.** The "Harwick's quartermaster" the village scenes mention is the Viscount's levy officer, who works for House Reyner out of Harwick Castle, not for the town. He stays offstage and unnamed; those village lines need no change.
- **The lockup:** a short row of cells under the hall. The Forts and Jails plan's town jail (prisoners and proof for full pay) would go here when that engine is built.
- Indoors. Open Morning to Afternoon; shut at dusk, at night, in dangerous weather and on the rest day, the same as Hartwell Hall.
- **The gatehouse** stays scenery: guards at the arch and the steps where Colm sat. It isn't a place on the menu.

### 3.2 The Grey Ram (inn and bath): **(invented)**

A long, low inn inside the gate, with a big yard for carters and wool wagons, and a bath house out back. Packed at muster time, half empty in the off season. **(decided 2026-12-18)** No other town has an inn and bath in one.

- Always open. It is the storm shelter (`QUEST_DESIGN_RULES.md`, Severe Weather Shelter).
- Rooms, meals, water, waiting.
- **The bath (decided 2026-12-18):** a soak works like Port Valen's Conduit Baths (`port_valen_middle_ward.txt`, mw_baths_inside): 3 copper and 45 minutes, it resets the hygiene clock (`minutes_since_wash`, `hygiene_stage`) and grants Freshly Bathed (+1 CHA for 8 hours). A night's room includes a free soak the next morning. The bath fires are lit from Morning to Dusk; the inn itself stays open all night.
- **Art and sound:** the common room and the room use the coaching inn pictures (`generic_coaching_inn`, `generic_coaching_inn_room`, 2026-12-18), with the tavern and village-room sounds; the bath room reuses `middle_ward_bathhouse` and the `bathhouse_ambience` loop.
- **Innkeeper Elspeth Ashby (invented, name decided 2026-12-18):** human woman, forties, a weaver's widow who married into the inn. Blunt, and fond of the levy boys, whom she feeds on credit the Viscount is slow to repay.
- **Background regulars, not new people:** Dennholt's retired landlord drinks here.

### 3.3 Harwick Market (trade hub `hk_market`)

A market square inside the wall with a covered cloth hall on one side, where wool cloth is measured and sealed, and hide wagons unloading at the other end.

- Outdoors. Shut at night, on the rest day and in severe weather, button still shown with the reason.
- The trade hub already exists as data (`market_defs.json` `hk`); this place gives it a door.
- Unnamed stallholders and a cloth-sealer. **(invented):** the cloth-sealer stamps every bolt with the Reyner seal for a fee, one of the Viscount's few reliable incomes.

### 3.4 The general store: **(invented)**

**(decided 2026-12-18)** A general store on the market square, like Marlow's General Store in Timbermouth. It sells everyday travel and household goods, and buys what it sells.

- Indoors, on the square. Same hours as the market, shut on the rest day.
- **Keeper: Joan Prowse (invented, name decided 2026-12-18)**, a half-orc woman who keeps the castle supplied on credit she doubts she'll see paid. It ties her to the Viscount's debts the way Elspeth Ashby's levy credit does.
- **Stock (decided 2026-12-18):** the travel kit every general store carries (rope, torches, lamp oil, lantern, tool kit, shovel, tinderbox, water jug, cooking pot, chalk, camp kit, oilcloth, lye soap, trail rations), without the lute, plus three goods for recruits from a wool town: `wool_cloak`, `wool_cap` and `linen_bandage`. All are existing items.
- Art exists already: the generic shop pictures (`generic_trade_shop`, `generic_trade_shop_open`).

### 3.5 The blacksmith: **(invented)**

**(decided 2026-12-18)** A blacksmith's forge off the market square, in place of a clothing store, since Hartwell already has one. It sells smith's goods and buys what it sells.

- Indoors, off the square. Same hours as the general store; the forge is cold on the rest day.
- **How it differs from the other smiths:** Hartwell's Anvil & Bit works imported Scales iron into fine arms and armour, and Port Valen's Halda's Forge sells heavy plate. Harwick's smith does plain levy work: spear and pike heads, arrowheads, iron caps, mending mail for recruits, and shoeing the castle's horses. **(invented)** Most of that is done for the castle on the Viscount's slow credit, so the forge is busy and short of coin at once.
- **Stock (decided 2026-12-18):** existing items only, no new ones. The designer wants a distinct selection, not new equipment. Polearms and plain iron for the levy: `pike`, `halberd`, `glaive`, `shield`, `ring_mail`, `torvald_iron_sallet` (Iron Skullcap), `light_hammer`, `war_pick`, `handaxe`, `iron_crowbar`. Each item is sold elsewhere too, but no other smith has this mix: Torvald's leans to axes and hammers, the Anvil & Bit to swords and plate, Halda's Forge to heavy arms and armour, and Addercombe's Old Levy Store to second-hand leather and spears.
- **Keeper: Ivo Thwaite (invented, name decided 2026-12-18)**, a broad human smith in his fifties who loses his strikers to the muster every season and won't take the levy's slips as payment any more.
- Art and sound exist already: `generic_workshop_smithy` (used by Torvald's, the Anvil & Bit and Halda's Forge) and the `blacksmith` ambience loop.

Both shops use the existing items' prices.

### 3.6 Harwick Castle (the Viscount's seat, court and garrison): **(invented)**

An old castle on the high ground at the top of the town, built for a richer age and now kept up on too little money. A curtain wall with a gatehouse of its own, a square keep, a barracks yard, and a postern gate that opens down onto the old arena. Bigger and older than Hartwell Keep, and plainly worse kept: patched roofs, one tower shut up, half-empty stables, and a barracks that only fills at muster time.

- **The garrison:** Lord Aldric Penn, the castellan, commands the castle, its garrison and the town walls from here (see section 4). The levies drill under his officers in the castle yard.
- **Shape (decided 2026-12-18): gate only, like Hartwell Keep** (`hartwell/hartwell/hartwell_keep.txt`). The player reaches the gatehouse and no further: no bailey entry, no court days. The Viscount's court and the family rooms stay offstage, like the nobility (out of scope for this plan).
- **By day:** the gate officer by the arch, a look through the raised grate into the bailey, and the wanted board.
- **By night:** the grate is down and a sentry at the postern wicket turns the player away.
- **Gate officer (invented):** a levy sergeant under Penn, not a knight-captain. **Sergeant Ralf Cotter (name decided 2026-12-18).** Worn down by drilling recruits that the Crown castles keep drawing off. Like Captain Shaw, he sends petitions on to Harwick Hall.
- **Bailey view:** the opposite of Hartwell's well-kept yard: patched roofs, one tower shut up, half-empty stables, and barracks that only fill at muster time.
- **Bounties:** the same wanted board and bounty hand-in as Hartwell Keep (`forts/bounty_board`, `forts/bounty_hold` `bhd_desk`), giving the Vale a second hand-in place. It needs its own entry in `bounty-data.js`, like Hartwell Keep's `ht` entry.
- **Sound:** reuse Hartwell Keep's wind-against-stone loop (`ambience.js`, `hartwell_keep`). Art waits, as decided in section 5.
- **Name (decided 2026-12-18):** plain "Harwick Castle".

### 3.7 The old arena (below the castle): **(invented)**

**(decided 2026-12-18)** An old arena replaces the Muster Field, which had no gameplay of its own. No other town has one.

A ring of worn stone tiers below the castle, built when the Reyners still held tourneys. The levy's sergeants now use it to try fighters, and the town bets on the season's tournament.

- Outdoors, with the full sky layer. Shut at night and in severe weather.
- **Keeper (decided 2026-12-18):** Royce Bellamy, an old Arena Master, invented.
- **The loop (decided 2026-12-18):** the arena runs on the reusable tournament engine, `ARENA_TOURNAMENT_ENGINE_PLAN.md`, which holds the rules for bouts, tournaments and betting. In short:
  - **Gear:** fighters bring their own weapons and armour; companions sit out.
  - **Fights:** the loser yields, and the player yields at 1 hit point, so a loss never costs a life.
  - **Everyday bouts:** 1 vs 1 for a small purse, easy, fair or hard, and one a day counts as the day's training session.
  - **Seasonal tournament:** 32 places, team rounds of 4v4, 4v4, 2v2, 2v2, then a 1 vs 1 final, once a season by day and not in winter. The winner takes a larger purse and goes on the champions' board, and a rival who beats the player returns.
  - **Betting:** on the seasonal tournament only, joined or not, on any named fighter or on yourself.
- **Art (decided 2026-12-18):** generate one arena picture; alias to an existing outdoor picture until it exists.
- **Rules (decided 2026-12-18):** every arena rule, number and edge case is settled in `ARENA_TOURNAMENT_ENGINE_PLAN.md`.

---

## 4. Lord Aldric Penn (decided 2026-12-18)

Pennborough is dropped, as Rourkethwaite became Rourke House in Hartwell (2026-11-28). The designer doesn't want land that exists only off the map. Penn is plain Lord Aldric Penn, Baldric's cousin and castellan of Harwick Castle. He lives at the castle, commands its garrison and the town walls, and stays offstage like the town's other nobility. `WESTERN_VALE_NOBILITY_PLAN.md` is updated to match.

---

## 5. Technical setup (from `CONTENT_WORKFLOW.md` section 2)

- Tile `hk` (exists). Scene folder `web/mygame/scenes/harwick/harwick/`. Label prefix `hk_` (unused).
- Weather: add `harwick: "vale"` to `DISTRICT_ZONE` in `overworld-data.js`.
- Door from the map: an option under `*if (ow_pos = "hk")` in `overworld/overworld.txt`.
- Hub: copy `hartwell/oxworth/oxworth.txt`'s shape (`hk_arrive`, `hk_enter`, `hk_header`, `hk_layers`, `hk_return`, `hk_menu`, `hk_walk_time`).
- Lorebook: a Harwick place entry and an entry per keeper, in `lorebook-harwick.js`. There is no lorebook entry yet for Harwick, House Reyner or Baldric, so those need writing too.
- **Art (made and approved 2026-12-18):** `Harwick_Day.png` and `Harwick_Night.png`, key `harwick`, 2048x1152. The tile `hk` matches the key by name, so it needs no `ALIAS`. The picture looks up the main street, past working yards with a wool wagon and hides on frames, to the town wall and its gate arch, with the castle on its crag above. **The hub prose must match it:** mention the wall and the gate arch, and describe the castle as old and siege-worn, patched where its lord can afford it, not a ruin (designer, 2026-12-18). Every indoor place reuses existing art (inn, bath, shop, smithy, hall). The old arena gets one new picture of its own (3.7). Castle art waits until a quest needs it. Until the hub picture exists, alias the tile and hub to the generic town street.

---

## 6. Suggested build order (one piece at a time)

1. ~~Approve this plan (places, names).~~ Done 2026-12-18.
2. ~~Hub + map door + weather zone (`harwick.txt`, the place, sky and street layers).~~ Done 2026-12-18. The hub's only button is the road gate until the places are built.
3. ~~The Grey Ram (inn and bath: the inn is needed for the storm shelter rule).~~ Built 2026-12-18 on branch `grey-ram` (`harwick/harwick/grey_ram.txt`): common room, room, bath house and yard. The free soak is earned by a night's sleep in the room and can be used any time the fires are lit while the room lasts. Harwick joins the sidebar's Town card once Harwick Hall gives it a notice board.
4. Harwick Hall (notice board: the third required service). **Piece A built 2026-12-18** (`harwick/harwick/harwick_hall.txt`): the clerks' counter (buy, mark and read the Contractor's Insignia under House Gault) and the Contract Board (`COURIER_TILES` `hk`); Harwick is now on the sidebar's Town card. **Piece B built 2026-12-18:** Bailiff Mabry Hadley's desk by the cell stair (name, her work, muster-season trouble, and Caldby's six mules once Colm has told that story) and Steward Edwin Garside upstairs (the clerk and the benches, 15 minutes once Proven and 40 otherwise; his work, the town's debts, the villages, Hartwell; and, once the player is Proven, he speaks for them toward Vouched by setting `hall_gault_vouched`, the first place in the game that sets it). No quest condition yet: the designer will gate it on a Harwick quest once one is written (2026-12-18), as Hartwell's Steward Kemp is gated on its village quests.
5. Harwick Market. **Built 2026-12-18** (`harwick/harwick/harwick_market.txt`): trade hub `hk_market` (purse 3000, depth 4: smaller than Hartwell's), the cloth hall and its sealer in the street layer, open Morning to Dusk; own day/night pair `Harwick_Market_Day/_Night.png` with the market sound bed.
6. The general store and the blacksmith. **Built 2026-12-18:** `harwick/harwick/general_store.txt` (Prowse's General Store, Joan Prowse, trade key `hkstore`) and `harwick/harwick/forge.txt` (Thwaite's Forge, Ivo Thwaite, `hksmith`), each with three one-time talk topics; both keep the market's hours.
7. Harwick Castle. **Built 2026-12-18** (`harwick/harwick/harwick_castle.txt`): gate only, with Sergeant Ralf Cotter (name, audience, garrison, who gives orders, the village roads with Caldby's Hold the Fold news), the bailey seen through the grate by day, the postern wicket by night, and the Vale's wanted board and bounty hand-in (bty_origin `hk`, BOUNTY_HOLDS.hk, a prisoner in tow goes straight up from the map tile). Uses Hartwell Keep's picture and sound until castle art is made.
8. The old arena. **Pieces A and B built 2026-12-18** (`harwick/harwick/harwick_arena.txt`): the place (open Morning to Afternoon, shut at night and in severe weather), Royce Bellamy with six one-time topics (name, what goes on, bows and magic near the crowd, who built it, who fights, his own story), the champions' board, and everyday bouts (easy, fair, hard; one a day, counted as the day's training; NameGen foes scaled to character_level; no fleeing, yield at 1 HP). Own day/night pair `Harwick_Arena_Day/_Night.png`. **The seasonal tournament (piece C) built 2026-12-18**: the bracket engine `arena-data.js` and the tournament pages in `harwick_arena.txt` (ARENA_TOURNAMENT_ENGINE_PLAN.md 8a, 8b). **Betting (piece D) built 2026-12-18** (ARENA_TOURNAMENT_ENGINE_PLAN.md 8c): bets at Bellamy's booth before the first round, as a fighter or from the tiers.
9. Lorebook entries, written alongside each place.
10. The wagon lot and caravan escorts. **Built 2026-12-20 on branch `harwick-escorts`:** a yard `hk` in `caravan-data.js` CARAVAN_YARDS on the shared lot scene (`port_valen/radiant/caravan_lot.txt`), with wool wagons outside the road gate, and two lines in CARAVAN_LINES: Harwick to Langston, made up on Marketday (the wool buyers fill the wagons on market day), and Langston to Harwick, made up on Hearthday (Langston's other lines are Marketday and Forgeday). Each way is 43 miles and three days by the map (out by Esthorpe, Oxworth and Broadmead; back by Fallowmere, Dennholt and Esthorpe), so the master says "Three days" (the new `days` field) and the fee works out to 3 silver 2 copper. As in Langston and Hartwell the lot is not a hub button: `harwick.txt hk_lot` is reached from the Town card and from Harwick Hall's Contract Board, which shows the line's sheet on the day it makes up. No Harwick to Hartwell line.

Quests are not in this plan. Natural hooks for later, noted only:
- The levy's cost to the villages (Caldby's mules, Toby Barker).
- The cloth seal as income.
- Elspeth Ashby's unpaid credit.
- The Harwick bowyer who trained Orla Finch (offstage).
- The Garreth match.

---

## 7. Fix outside this plan (done)

`web/mygame/scenes/hartwell/hartwell/hartwell_keep.txt:229`: Captain Shaw said Reyner is "holding mountain passes against Stenmark", but Harwick holds no pass. **Done:** the line now reads "We aren't Viscount Reyner up at Harwick, drilling levies for the Crown castles." (commit f803b5c)
