# City of Dunmow — City & District Plan

## Status

The four district hubs are playable in `web/mygame/scenes/dunmow/`. Each has first-visit prose, weather, street activity, a day/night backdrop and a discovery flag. The other proposals below remain in planning unless implemented in the game.

City Navigation starts in Loomgate after the five-minute walk through the Vale Gate. Walking between wards uses distance-from-Loomgate math (`loomgate = 0`, `kilnshore = 5`, `larkridge = 5`, `castle_hill = 10` → 5, 10, or 15 minutes depending on origin and destination). Staying or leaving costs no time. Kilnshore exits through the Kiln Gate. Both gates return to the Dunmow tile. A map shortcut unlocks after visiting each hub and costs the same as walking there through the Vale Gate (`5m` Loomgate, `10m` Larkridge/Kilnshore, `15m` Castle Hill). Sidebar Travel (`T`, `citytravel.js`, `gen_city_data.js`, `gen_city_places.js`) is wired across all four districts and 17 city places (Places + Districts tabs, free return to current ward hub, and measured real-page walk minutes in `tools/city_places_extra.json`).

Rope & Crock Provisions on Weaver's Row is playable in `web/mygame/scenes/dunmow/rope_and_crock.txt`. Hilda Griggs trades through the `dmstore` counter and has three one-time conversations. Her neighbours' winter tabs are part of her story. The player pays at the counter.

Loomgate Drapery on Weaver's Row is playable in `web/mygame/scenes/dunmow/loomgate_drapery.txt`. Miriam Clough trades through the `dmdraper` counter and has three one-time conversations. Bastian Crewe still runs Velvet Cuff Tailors on Larkridge. His shop appears in the street description and in Miriam's account of his apprenticeship. It has no entry choice or trade panel.

Sabra's Still-Room off Weaver's Row is playable in `web/mygame/scenes/dunmow/sabras_still_room.txt`. Sabra Oakes trades through the `dmstill` counter (standard herbalist remedies, potions and brewing gear plus grease flasks and potions of barkskin, with herbalist reagent/supply buyback) and has three one-time conversations covering her Oatcroft upbringing, her Kilnshore rounds and her herb sources.

Hargrave & Son, Goldsmiths on Larkridge is playable in `web/mygame/scenes/dunmow/hargrave_goldsmiths.txt`. Gilbert Hargrave trades through the `dmjeweler` counter (the full 20-item gem and jewellery stock and jeweler buyback) using the `generic_goldsmith_shop` interior backdrop (shared with Port Valen's Bright Setting), and has three one-time conversations covering his son at Carrowmark, his family's three generations on Larkridge and signet-cutting alongside Bastian Crewe.

Vale Gate Smithy in Loomgate is playable in `web/mygame/scenes/dunmow/vale_gate_smithy.txt`. Gorm Taggart trades through the `dmsmith` counter (20-item city arms, armour and plate stock with full 41-item smith buyback) from Morning through Afternoon, and has three one-time conversations covering his Stenmark pit scars, saving Dallin Breck's hand and Carrowmark iron shortages.

Loom Square Market in Loomgate is playable in `web/mygame/scenes/dunmow/loom_square_market.txt`. It runs Dunmow's open commodity market (`dm_market`, city market purse 8000c, depthMult 5, linen and pottery major makers, fish minor maker) around the town well and brass weighing posts from Morning through Dusk using the `town_market` backdrop and open-market ambience.

Telford Books & Paper on Castle Hill is playable in `web/mygame/scenes/dunmow/telford_books.txt`. Barnaby Telford trades through the `dmbooks` counter (27 spell scrolls split regionally with Port Valen's Ink & Lamp — 15 shared staples plus 12 Dunmow specialties — alongside The Hearth Book, Primer of Wards, Spectacles and Chalk Sticks, with full 43-item buyback) from Morning through Afternoon using the `generic_bookshop` interior backdrop and bookshop ambience (both shared with Port Valen's Ink & Lamp), and has three one-time conversations covering leaving the Hall's records wing, Magistrate Fenner and the filing line, and his locked scroll cabinet.

Bent Penny Pawn in Kilnshore is playable in `web/mygame/scenes/dunmow/bent_penny_pawn.txt`. Niles Fisk trades through the `dmpawn` counter (11 pledged secondhand tools, levy kit and rogue goods including Lockpick Set and Padlock, with full 88-item no-questions-asked pawn buyback) from Morning through Dusk using the `generic_pawnshop` interior backdrop (shared with Port Valen's Open Hand), and has three one-time conversations covering fleeing Port Valen's wharves, staying clear of Jessamy Lorimer and the watch, and routing salvaged goods uphill.

Corner Oven Bakehouse off Loom Square is playable in `web/mygame/scenes/dunmow/corner_oven_bakehouse.txt`. Jasper Briggs serves hot counter food (Warm Caraway & Honey Roll, Hot Mutton Pie, Lake Perch Pasty & Barley Stew) plus packable fresh barley loaves and an open communal oven cooking site (`dm_bakehouse`) from Pre-Dawn through Afternoon using the `middle_ward_bakehouse` backdrop, and has three one-time conversations covering leaving Millstow for the lease, his afternoon baskets to Weaver's Row, and feeding twin brick ovens.

The Plum & Boar on Larkridge is playable in `web/mygame/scenes/dunmow/plum_and_boar.txt`. Linnea Arden serves upscale plates (Buttered Lake Pike, Roast Oatcroft Boar in Sour Plum Sauce, Venison Saddle) and cellar pours (Barolo Reserve Red, Dunmow Plum Brandy) with 6-hour buffs from Morning through Night using the `generic_supper_house` Day/Night backdrop and `private_supper` ambience, with polite dirty-arrival seating and three one-time conversations covering her thirty years on the wine road, Larkridge gentry behind drawn drapes, and her warded cellar and local suppliers.

The Three Chestnuts in Loomgate is playable in `web/mygame/scenes/dunmow/three_chestnuts.txt` (completing every planned Loomgate business). Gideon Platt runs Dunmow's always-open coaching inn and severe-weather shelter just inside the Vale Gate, serving roast beef trenchers and chestnut brown ale, private upstairs rooms (5c/24h with sleep, basin wash and room training), evening bone dice at Dusk and Night, and a cobbled stable yard wired to `stable_yard`, using `generic_town_inn`, `generic_town_inn_room` and `generic_town_stable` backdrops, with three one-time conversations covering his Grey Rising frostbite, keeping peace at the gate and the Vale wagon traffic.

The Oatcroft Lake Ferry is playable in both directions between Larkridge (`web/mygame/scenes/dunmow/larkridge.txt`) and Oatcroft's Lakefront (`web/mygame/scenes/dunmow/oatcroft/lakefront.txt`), routed through `web/mygame/scenes/overworld/river_transport.txt` (`dunmow_to_oatcroft` / `oatcroft_to_dunmow`, completing every planned Larkridge stop). It runs Morning through Afternoon in fair or light weather (closed Dusk–Pre-Dawn, Fog, and severe weather), takes 2 hours across Azure Lake, and charges 3c on foot, 6c with a horse, or 1s with a wagon (keeping owned horses with the player without altering stable state).

Cherry Tree House in Kilnshore is playable in `web/mygame/scenes/dunmow/cherry_tree_house.txt` (completing every planned Kilnshore stop). Maude Harker runs the discreet parlor house along the city wall lane from Dusk through Pre-Dawn (open every night, including Hallowday and severe weather), with three one-time conversations covering her Grey Rising baggage-kitchen savings, running a clean house with Sabra Oakes's twice-weekly rounds, and the plain side gate behind the woodpile; a 5c spiced cherry wine pour that clears Routine Malaise; and upstairs private chambers with unnamed rotating companions (1s private hour or 2s overnight rest, shorter fade-to-black prose plus optional `[Roleplay]` via `cherry_tree_generic`, `Carnal Warmth` grooming boon, and basin hygiene reset), reusing `dredge_corve_parlor` and `dredge_corve_private_chamber` art and ambience.

Gilded Scales Exchange on Castle Hill is playable in `web/mygame/scenes/dunmow/gilded_scales_exchange.txt`. Chief Teller Dallin Breck handles the shared Gilded Scales Letter of Credit (open at 10+ Gold Crowns, deposit, draw, and full redemption) and Contractor's Insignia seals (1s fresh disc or free Scales registration/rank check) from Morning through Afternoon (closed Dusk–Pre-Dawn, Hallowday, and severe weather), reusing `shared_factors_hall` Day/Night art and `factors_hall` ambience, with Factor Laurence Vernet remaining off-screen upstairs and three one-time conversations covering his Stenmark iron-convoy injury and Gorm Taggart, his cousin Hilda Griggs, and the Vale's grain-for-iron trade.

Dunmow Hall on Castle Hill is playable in `web/mygame/scenes/dunmow/dunmow_hall.txt`. Open Morning through Afternoon (closed Dusk–Pre-Dawn, Hallowday, and severe weather) behind Gault halberdiers and an escorted stair landing, it houses the House Gault Public Counters (Insignia issue, free Gault registration, and rank checks), the live Contract Board (`cr_origin "dm"`, registered in `contracts-data.js` and `notice_board.txt`, including the Forgeday Wagon Escort line to Hartwell linked to Dunmow's Vale Gate Wagon Lot via `caravan-data.js`, `caravan_lot.txt`, and `loomgate.txt dm_lot`, paired with Hartwell's Greyday return line to Dunmow), Watch bounty turn-in (`bty_origin "dm"` via `bounty-data.js` and `bounty_hold.txt`), Mayor Eamon Balfour's screened upstairs office (`langston_meeting_hall_office`, 3 one-time topics plus House Gault Vouching), and the observation-only Magistrates' Court (`civic_magistrates_court`, Morning–Midday sittings presided over by Chief Magistrate Cordelia Fenner behind a bailiff-guarded rail with 3 rotating hearings and the court rules board).

Minster of the True Sun & Radiant Cloister on Castle Hill are playable in `web/mygame/scenes/dunmow/minster_and_cloister.txt`, linked internally by the covered north walk. The Minster stays open at all hours (`civic_cathedral_nave`, `cathedral` ambience) with Canon Esther Bramley on duty Morning through Dusk offering daily Cure Wounds healing rites (5c, waived if broke), three one-time conversations (Grey Rising infirmaries, Kilnshore rounds with Sabra Oakes, and court oaths / the Cloister truce), pews, and Saint Althea's side shrine (`civic_saint_althea_chapel`, `chapel` ambience, `codex_saint_althea` unlock, shared daily Sanctuary Vigil via `af_chapel_vigil_day`). The Radiant Cloister (`langston_true_sun_temple_library`, `temple_hall` + `home_room` ambience) is a closed monastic chapterhouse admitting callers via a lay porter to its outer parlor Morning through Afternoon (shut Dusk–Pre-Dawn, Hallowday, and severe weather), with Prior Theron Selwyn's three one-time topics (Vale burial rolls, cool truce with Canon Esther, and outlying parishes / dynamic *Wolves of Langston* & Solaine aftermath callback).

Dunmow Castle's outer gatehouse on Castle Hill is playable in `web/mygame/scenes/dunmow/dunmow_castle.txt` (completing every planned stop across all four Dunmow districts). Open 24/7 with custom `dunmow_castle_gate` Day/Night art and `hartwell_keep` ambience, it provides Dunmow's Western Vale Wanted Board and 24/7 bounty payout (`forts/bounty_board bb_open`, `bty_origin "dm"`), a daytime glance past the raised grate into House Gault's cavalry yard, a barred night wicket sentry after dusk, and Captain Beric Weyland (three one-time conversations covering gate access/Dunmow Hall routing, House Gault's cavalry and Iron Gap scar, and the Crown castles/wanted board). Inner-ward castle court access and quests remain separate work.

---

## 1. City Overview & Established Canon

Before building out the districts, here is everything already set in the game and in [WESTERN_VALE_NOBILITY_PLAN.md](WESTERN_VALE_NOBILITY_PLAN.md):

- **Scale:** Population **~4,500** (`tools/market_defs.json`). Not a sprawling metropolis like Port Valen — Dunmow is a **feudal capital and large walled town**, tight enough to cross on foot in 10 to 15 minutes, with steep roofs crowded inside a high pale-stone wall.
- **Ruler & Government:** Held **directly** by **Countess Avelina Gault** (House Gault: golden horse on deep blue). Countess Avelina sits at **Dunmow Castle** and handles Vale-wide rule, vassals, and high court, while appointed **Mayor Eamon Balfour** runs the city's day-to-day affairs from **Dunmow Hall** across the plaza (same direct-demesne Mayor pattern as Langston Hall). The hall's **Records & Deeds Office** and **Magistrates' Court** are famously strict and slow: petitioners can wait a year for a castle appeal, and papers get thrown out over a single false witness.
- **Geography:** Built on the **eastern shore of Azure Lake** with open grassland stretching east and south.
  - **Roads:** Northeast to **Reedmere** (flax & clay village); southeast to **Fold Crossing** (toward Millstow, Hartwell, and the wider Vale).
  - **Lake Traffic:** No sea harbor and no fleet — only flat-bottomed barges bringing flax and clay down from Reedmere, fishing boats, and lake ferries crossing southwest to **Oatcroft** (where the Countess and court families keep summer villas).
  - **Climate:** Cool lakeside grassland (`climate: -1`), misty mornings off the water, hard winters when roads can snow shut.
- **Core Economy:**
  - **Linen (Major):** Woven from Reedmere's flax. Tailors, drapers, weavers, and bleaching yards are a major pillar of city life.
  - **Pottery (Major):** Fired from Reedmere's clay using forest charcoal. Kilns, tileworks, crocks, and glazed wares.
  - **Lake Fishing (Minor):** Perch, pike, and lake fish landed at small timber jetties.
  - **Regional Trade:** Wine buyers (including elven merchants), timber buyers (such as Felix Drury), horse/cattle buyers, a **Gilded Scales** presence moving imported Stenmark iron in and Vale goods out, and local specialties like **Dunmow plum brandy**.
- **Military & Law:** Standing **Gault household garrison** (deep blue and gold), mounted riders and archers, the Dunmow road watch, and the city's central lockup/muster yards.
- **Magic in Dunmow:** In Caldren, **magic runs in noble blood** as an ordinary birthright, while commoners can still learn it. Unlike small Vale villages (where magic is rare and mistrusted), Dunmow is large enough and noble enough to have **household enchanters, warded vaults, reputable reagent/magic shops**, and quiet low-end hedge-magic on the side streets.
- **Existing Story Ties:**
  - **The Grey Rising (30 years ago):** Count Renald burned Reedmere to starve the imperial legions and billeted its villagers in Dunmow homes over the winter; some Dunmow soldiers were later resettled in Reedmere.
  - **Oatcroft / *The Empty Chair*:** Lady Harcourt owns a townhouse here; Peregrine Amory owed money to half the city; **Jessamy** lends to desperate borrowers nobody else will touch; **Felix Drury** is a Dunmow timber buyer; Lady Constance may rent "two rooms over a shop" here.
  - **Reedmere & Vale Migration:** Young folk from the villages drift into Dunmow when village work dries up, chasing loom, kiln, or domestic service jobs.
  - **Lake Smuggling:** Untaxed goods move by boat across Azure Lake between Dunmow, Millstow, and back coves.

---

## 2. Physical Layout (How the City Sits)

A feudal lakeside town of 4,500 naturally stacks by **elevation, wind, and access**: the Countess takes the high stone rise; the nobility takes the breezy, clean-air ridge overlooking the lake; the guilds and markets anchor the flat ground behind the main land gates; and the smoky kilns, wet clay yards, and cramped tenements sit downhill and downwind along the working shore.

```text
                      [ Kiln Gate -> Reedmere ]
                                  |
         AZURE             +------+------+
          LAKE             |  KILNSHORE  |  <-- Clay barges, kilns,
                           | (Poor Ward) |      bleaching yards, smoke
     [Pleasure/Ferry       +------+------+      (downwind / low flats)
        Landing]                  |
           |                      |
     +-----+-------+       +------+------+
     |  LARKRIDGE  |       |  LOOMGATE   |  <-- Loom Square, Weaver's Row,
     | (Wealthy    |-------| (Middle     |--- [ Vale Gate -> Fold Crossing ]
     |  Ridge)     |       |  Ward)      |
     +-----+-------+       +------+------+
           |                      |
     +-----+----------------------+------+
     |            CASTLE HILL            |  <-- High stone rise:
     |   (Dunmow Castle, Dunmow Hall,    |      Minster of the True Sun,
     |    Gilded Scales Exchange)        |      Radiant Cloister
     +-----------------------------------+
```

*(Note: Compass orientation of the Castle vs. Kiln shore can easily be flipped depending on which side of the shoreline feels best — the key medieval rule is that the **Wealthy Ward and Castle stay upwind and uphill** of the pottery kilns and flax-retting yards.)*

### Hub District & Overworld Entry

- **Primary Hub District:** **Loomgate** (the Middle Class District) is the main district you enter from the overworld through the **Vale Gate** (matching Port Valen's Middle Ward entry pattern in `overworld.txt`).
- **Why Loomgate:**
  - It sits directly on the main Vale road from **Fold Crossing** (`ox`, 6 miles) and connects in a single 5–10 minute walk to all three other wards (**Castle Hill** uphill, **Larkridge** west, **Kilnshore** north).
  - A traveler stepping off the road immediately hits the core road services right inside the gate: **The Three Chestnuts** (inn & stables), **Vale Gate Smithy**, and **Loom Square** (market and bakehouse). **Weaver's Row** branches north to the general store, drapery and still-room.
- **Direct Entry & Special Arrivals (matching Port Valen's overworld pattern):**
  - Once discovered, the overworld arrival menu can offer direct-entry shortcuts to **Castle Hill**, **Larkridge**, **Loomgate**, or **Kilnshore** (plus a direct route up to **Dunmow Hall** on Castle Hill if arriving with a bounty prisoner in tow).
  - *Optional flavor:* Arriving from **Reedmere** (`rm`, 7 miles) can enter through the **Kiln Gate** into **Kilnshore** (or simply default to Loomgate for convenience), and any future lake ferry crossing from **Oatcroft** would naturally land at **Larkridge's** ferry steps.

### Where the ~4,500 People Actually Live

A medieval walled town doesn't separate "homes" from "work" into suburbs — almost everyone lives inside the walls, stacked right on top of or directly behind where they work:

| District | Rough Pop | Main Housing Types |
|---|---|---|
| **Civic District** | ~300–400 | Castle household & servant garrets, garrison barracks over stables/towers, a few stone cottages for senior clerks & clergy |
| **Wealthy District** | ~500–600 | 40–60 walled stone townhouses (each holding 8–15 people counting live-in servants/grooms), back-lane mews cottages, winter apartments for visiting gentry |
| **Middle Class District** | ~2,000–2,200 | **Over-the-shop flats** (shop/loom on the ground floor, family on the second, apprentices in the attic) + quiet timber row-houses in residential back-lanes and courtyards |
| **Poor District** | ~1,400–1,600 | Wall-side timber tenements split into single-room rentals, small damp clay/brick cottages around the kilns and jetties, cheap bunkhouses & cellar rooms for laborers and migrants |

*(Outside the walls: only a thin scatter of drovers' pens, seasonal market sheds, and a few huts near the East Gate — with cold Vale winters and border patrols, almost everyone sleeps inside the stone wall if they can.)*

---

## 3. The Four Districts

### A. Castle Hill (Civic District)

- **Setting & Architecture:** The highest, oldest ground inside the walls, paved in pale dressed stone and separated from the lower town by an inner gatehouse and a broad forecourt. **Dunmow Castle** dominates the skyline — thick pale-stone curtain walls, corner watchtowers, blue-and-gold banners snapping in the lake wind, and long slate-roofed stables built for House Gault's cavalry. Clustered around the castle's outer square sit the heavy stone buildings of feudal administration.
- **Who Lives & Works Here:** Countess Avelina Gault and her household, court stewards, bailiffs, scribes, heralds, judges, temple clergy, and the standing Gault garrison (knights, riders, archers, and warders).
- **Housing:** Not a public neighborhood (~300–400 residents). The Countess, courtiers, and household servants live inside Dunmow Castle (servants in attic garrets and service wings); soldiers sleep in barracks over the stables and wall-towers; a handful of married sergeants, senior chancery clerks, and clergy occupy small stone cottages tucked against the inner wall.
- **What You Find Here:**
  - **Dunmow Castle (Outer & Inner Wards):** The Countess's seat, great hall, barracks, armory, muster yard, stables for warhorses bred at Broadmead, and the great stone kitchens. Access to the inner ward requires business, rank, or a writ.
  - **Dunmow Hall (City Hall):** The player's main civic hub, run day-to-day by an appointed **Mayor** or **City Steward** answering to the Countess (matching Langston Hall, Hartwell Hall, and Harwick Hall). Houses everything under one roof:
    - **Public Counters:** Contractor's Insignia, House Gault registration, and standing/rank business.
    - **The Contract Board:** City and Vale courier postings, caravan escorts, bounties, and official notices.
    - **Records & Deeds Office:** Property deeds (for player housing if added), land charters, debt papers, and court rolls (ties directly into *The Empty Chair*'s "records office in Dunmow" and gives investigative quests a real archive to check).
    - **Courtroom, Crown Magistrates & Bailiff's Desk:** Appointed **Magistrates (Judges)** hear everyday civil and criminal cases under House Gault's seal — debt disputes, forged contracts (like *The Empty Chair*'s witness paper being thrown out in a full room), guild fights, lake smuggling, and serious crimes sent up from Vale villages before sentencing offenders to fines, lockup, or hard labor at Dennholt's limestone quarry. Gives the player a real place to hand in live suspects, present evidence, or contest a dispute. *(Countess Avelina only hears high noble disputes, treason, and rare appeals at **Dunmow Castle** — which is why getting a judgment reviewed in Dunmow can take a year.)*
    - **Mayor's / City Steward's Office (Upstairs):** Day-to-day city governance, House Gault vouching/commissions, city-level quests, and the formal bridge up to Countess Avelina's court.
  - **The Crown Granaries & Tithe Barns:** Thick-walled stone storehouses — the same ones House Gault barred shut when the Empire collapsed thirty years ago.
  - **The Temple of the True Sun & Radiant Chapterhouse:** Pale-stone temple of the **Church of the True Sun** on the castle plaza, where feudal oaths and knightings are sworn under the **Sun-Father** and clerics offer daily healing rites. Holds a well-tended side shrine to **Saint Althea of the Shroud** (patroness of loom, needle, herb, and bandage — deeply popular with Dunmow's weavers). Attached along the temple's quiet north wing sits a **Chapterhouse / Cloister of the Order of Radiant Light** (the order Solaine belonged to in Langston), overseeing Vale burial rites, ward renewals, and the Order's regional dispatches — an easy, organic callback for players who finished *Wolves of Langston* without needing to put Solaine's closed penitent house in the middle of the city.
- **D&D / Medieval Fantasy Touch:** Practical feudal magic treated as state infrastructure: a **Court Enchanter / Seal-Keeper** whose staff checks high-value charters for forgery and maintains protective wards on the treasury and granaries, plus Gault's noble-blooded officers drilling sword-and-spell work alongside regular men-at-arms.
- **Vibe & Local Tension:** Formal, deliberate, stone-cold in winter, smelling of wet limestone, saddle leather, iron oil, and sealing wax. Everyone here is either waiting for an audience, protecting a privilege, or trying to get a petition past a tired clerk. Visiting envoys from Harwick (pushing for border troops) and Hartwell (pushing for a market charter) quietly rub shoulders on the same cold benches.

---

### B. Larkridge (Wealthy District)

- **Setting & Architecture:** Set along the clean, breezy ridge overlooking Azure Lake, just below the castle and well upwind of the kilns. Instead of showy seaside palaces, this is old feudal comfort: tall **pale-stone townhouses with steep slate roofs**, walled carriage yards, iron-studded gates, small private orchards, and stone steps leading down to guarded lake landings where private skiffs and the Oatcroft summer boats moor.
- **Who Lives & Works Here:** Landed Vale gentry and minor noble families keeping a winter house in the capital (plus visiting Reyner, Falwick, Ashdown, or Veyre retainers), wealthy wool/linen/wine merchants trying to buy social standing, senior court officers, private financiers, and master artisans serving the upper class.
- **Housing:** Roughly 500–600 people across 40–60 walled stone townhouses and their back-lanes. Each big house holds a full household — family on the main floors, cooks, maids, grooms, and retainers in the attics or rooms over the stables. Narrow **mews lanes** behind the big houses hold smaller stone cottages for married retainers, laundresses, and private tutors, alongside a few respectable townhouses split into let apartments for visiting country nobles attending court.
- **What You Find Here:**
  - **Noble & Gentry Townhouses:** Walled residences like Lady Harcourt's house or the Amory house — half home, half status symbol, staffed by cooks, grooms, and retainers in house colors.
  - **Private Boat Landing / Oatcroft Ferry Pier:** Clean stone quay where the Countess's barge and gentry boats leave for Oatcroft's summer villas.
  - **Luxury & Arcane Shops:** Fine linen drapers and bespoke tailors (the kind Emeric Maddern's coat came from), imported wine cellars, master saddlers and bloodstock horse brokers, and a **respectable Magic & Reagent Shop / Apothecary** selling spell components, warded lockboxes, minor enchanted goods, and alchemical tonics to noble spellcasters and well-funded travelers.
  - **Quiet Parlors & Private Credit:** Upscale inns, supper houses, and counting parlors where discreet loans, dowries, and estate leases are negotiated behind curtained windows.
- **D&D / Medieval Fantasy Touch:** Because noble lines carry magic in the blood, subtle domestic enchantment is normal here — ever-burning carriage lanterns, frost-warded wine cellars, family signet wards on courtyard gates, and tutors hired to teach young nobles safe spellwork.
- **Vibe & Local Tension:** Quiet cobbles, clipped hedges, brass knockers, and watchmen who actually patrol on schedule. Beneath the polite dinners lies sharp social friction: **old-blood families short on coin** (mortgaging horses and townhouses) vs. **new merchant money** trying to marry or lend its way into respectability. Muddy mercenary boots get suspicious looks here unless you have a patron's letter or a heavy purse.

---

### C. Loomgate (Middle Class District)

- **Setting & Architecture:** The crowded, noisy heart of Dunmow, stretching from the main **Vale Gate** across the level ground toward the castle ramp. Timber-framed two- and three-story buildings with plaster walls, overhanging upper floors ("two rooms over a shop"), steep shingled roofs, and painted wooden trade signs creaking over cobbled streets and tight alleys.
- **Who Lives & Works Here:** Guild masters and journeymen (weavers, tailors, potters' factors, smiths, wheelwrights, coopers, bakers, brewers), shopkeepers, innkeepers, clerks, carters, independent merchants (like timber buyer Felix Drury), and traveling traders from Langston, Hartwell, Harwick, and Port Valen.
- **Housing:** The residential bulk of the city (~2,000–2,200 people). On the main streets, nearly every craftsman **lives above their shop** — workshop or loom on the ground floor, family rooms on the second, apprentices and journeymen under the rafters (and spare upper flats rented out, like *"two rooms, over a shop"*). Behind the noisy market lanes sit quieter **residential side-streets and gated courtyards** lined with narrow timber-and-plaster row-houses for clerks, married journeymen, carters, and widows, with small back yards for herbs, chickens, or a pig. Coaching inns and taprooms provide rooms for travelers and mercenaries.
- **What You Find Here:**
  - **The Great Market Square:** Open cobbled square with a timber-framed covered market hall, public weighing scales, town well, and livestock pens set up on market days. Farmers from Fold Crossing, Millstow, and Oatcroft bring grain, apples, cheese, and cattle right through the East Gate.
  - **Weaver's Row & The Linen Halls:** The city's signature trade — workshops clacking with broad looms from dawn to dusk, spinning rooms, dyers' vats, and guild halls stamping bolts of Dunmow linen for export.
  - **The Craft Lanes:** Smiths (working carefully with expensive imported iron), bowyers and fletchers supplying Gault's archers, saddlers, cobblers, bakers, and **a working-price hedge-enchanter / potion-brewer** selling practical charms, mending work, healing draughts, and lantern oils.
  - **Coaching Inns & Taprooms:** Busy roadside inns near the East Gate with wide carriage arches, stabling for drovers and merchants, common rooms loud with Vale gossip, and casks of local ale and **Dunmow plum brandy**.
  - **The Gilded Scales Counting House:** A modest, well-guarded stone office (no grand bank — House Gault keeps them on a leash) handling letters of credit, iron shipments from Stenmark via Carrowmark, and export contracts to Port Valen.
- **D&D / Medieval Fantasy Touch:** Guild rivalry mixed with practical magic — guilds strictly regulate who can use minor magic in craftwork (e.g., whether an enchanted loom or fire-warded forge breaks guild fairness rules), while adventurers and travelers buy gear, rations, mounts, and rumors in the same square.
- **Vibe & Local Tension:** Bustling, practical, proud of honest work, smelling of hot bread, wet wool and linen, woodsmoke, forge coal, and horse manure. Guild masters fight to keep outsiders and Hartwell competitors from undercutting their prices, while shopkeepers grumble about Countess Avelina's gate tolls and the rising cost of Stenmark iron.

---

### D. Kilnshore (Poor District)

- **Setting & Architecture:** Low, damp ground tucked against the outer wall and the **working shore of Azure Lake**, downwind from the rest of the city so the smoke blows out over the reeds and water. Rutted mud-and-gravel lanes, sagging timber tenements leaned right up against the inner city wall, blackened brick **pottery kilns**, long wooden drying sheds, and weathered timber piers jutting into shallow grey water.
- **Who Lives & Works Here:** Kiln-stokers, clay-haulers, flax-beaters, bleachers, lake fishermen, barge hands from Reedmere, washwomen, day-laborers, rural young folk who came to Dunmow looking for work, discharged soldiers and widows from the Grey Rising or border levies, beggars, and quiet street-level operators.
- **Housing:** Roughly 1,400–1,600 people packed tight. Old timber-and-plaster **tenements** lean right against the inside of the outer curtain wall, subdivided into single-room family rentals sharing courtyard wells and privies. Between the kilns and fish jetties sit rows of small, damp **brick-and-timber cottages** (often owned by kiln-masters who dock rent from wages, or by landlords living up on the Wealthy Ridge). Along the barge landing sit cheap **straw-tick bunkhouses, attic lofts, and cellar rooms** rented by the night or week to seasonal hands, visiting barge crews, and village youth just off the road.
- **What You Find Here:**
  - **The Kilnyards & Tileworks:** Rows of beehive brick kilns burning charcoal day and night to fire Reedmere clay into jugs, bowls, roof tiles, and storage jars. Hot, dusty, lung-choking work that pays by the load.
  - **The Barge Slips & Fish Jetties:** Flat-bottomed barges unloading wet grey clay, bundled flax, and charcoal; battered lake skiffs landing pike and perch; net-mending sheds and fish-smoking racks.
  - **The Retting & Bleaching Flats:** Damp yards along the water where rough flax is soaked, beaten, and laid out to bleach before going uphill to the Loomward. Smells sharply of wet reed and sour lye.
  - **Tenements, Bunkhouses & Cheap Taprooms:** Crowded boarding rooms rented by the week or night, soup kitchens, pawnshops, second-hand rag-and-iron stalls, and low-ceilinged drinking cellars.
  - **Back-Room Lenders & Lake Runners:** Unregistered moneylenders (the world **Jessamy** operates in, lending to broke gentry and desperate laborers alike), fence-cellars, and boatmen who move untaxed crates across Azure Lake after dark.
- **D&D / Medieval Fantasy Touch:** Unlicensed street-level magic and superstition — bone-charm peddlers, hedge-healers mixing swamp herbs with a scrap of cantrip craft, stories of strange things pulled up in deep lake nets or lurking in abandoned clay pits, and smugglers using fog or simple illusions to slip past the lake watch.
- **Vibe & Local Tension:** Soot on the laundry, pale clay dust on every boot, lake fog clinging past midday, and the constant smell of charcoal smoke, wet reeds, and frying fish. Hardworking, tight-knit, and cynical about the high hill. Watchmen walk in pairs after dark, mostly caring if trouble spills uphill or threatens the kiln taxes. Plenty of quiet resentment toward the Countess's levy calls and toward wealthy landlords who own the tenements from up on the ridge.

---

## 4. Core Stores & Services Placement

Give a second business of the same kind a menu choice only when it offers a distinct reason to visit. Food and dining are the usual exception. Other businesses can appear in street descriptions, conversations and local history.

| Store / Service | Suggested District | Why It Belongs There |
|---|---|---|
| **Bank (Gilded Scales Branch)** | **Civic District** *(facing the Castle plaza / Records Office)* | Keeps banking accessible to all players without a wealthy-ward gate (same lesson as Port Valen's Civic Heights), and shows House Gault keeping the Scales right under the Countess's eye. |
| **Temple / Church (Church of the True Sun & Radiant Chapterhouse)** | **Civic District** *(on Castle Hill plaza)* | Feudal capital seat of the **Church of the True Sun** (Sun-Father for oaths and high justice, side shrine to **Saint Althea** for weavers and working folk, daily healing rites), with an attached **Chapterhouse of the Order of Radiant Light** handling burial wards and Vale dispatches (ties back to Langston / Solaine). |
| **Bookstore (Bookseller & Stationer)** | **Civic District** *(beside the Records Office)* | Hand-copied books, parchment, sealing wax, legal sheets, maps, and arcane primers serve court clerks, nobles, and mages, and give the Civic plaza a second practical stop alongside the Bank. *(Could also sit on the upper lane of the Wealthy District if preferred.)* |
| **Jewelry (Goldsmith & Signet-Cutter)** | **Wealthy District** | Nobles buy signet rings, silver clasps, dowry pieces, and arcane focus gems here — and cash-poor gentry quietly come here to appraise or offload heirlooms. |
| **Clothing — Fine Tailor (background)** | **Wealthy District** | Bastian makes bespoke coats, court dress and house liveries next door to the goldsmith. |
| **Food #1 — Upscale Supper House / Dining Room** | **Wealthy District** | Candlelit dining parlor serving Oatcroft boar and venison, buttered lake pike, Barolo reserve wine, and Dunmow plum brandy. Gives the Wealthy District a lively social hub for court gossip and noble business. |
| **Clothing — Linen Draper & Outfitter** | **Middle Class District** *(Weaver's Row)* | Miriam sells the full range of ordinary clothing and weather gear. Fenwick's five unique enchanted pieces remain in Port Valen. |
| **Inn (Main Coaching Inn)** | **Middle Class District** *(just inside the East / Vale Gate)* | Classic medieval gate-inn with a carriage yard, stables, taproom pouring ale and Dunmow plum brandy, and upstairs rooms — natural first stop for travelers coming off the Vale road. |
| **Food #2 — Bakehouse & Cookshop** | **Middle Class District** *(Market Square)* | Hot meat pies, fresh loaves, roast mutton, lake-fish pastries, and thick stews for copper bits — quick everyday food for weavers, carters, market folk, and travelers. |
| **General Store** | **Middle Class District** *(Market Square)* | Everyday supplies, rations, rope, lanterns, oil, clay crocks, and travel tools right where townsfolk, farmers, and carters already trade. |
| **Blacksmith** | **Middle Class District** *(near the East Gate / Wagon Yard)* | Close to the gate and coaching inn for horseshoes, wagon rims, and arms/armor repair, away from linen sheds and upwind ridges. Because iron is imported from Stenmark, a Dunmow smith is a respected guild craftsman rather than a scrap-beater. |
| **Still-Room & Physic (Herbalist / Apothecary)** | **Middle Class District** *(quiet lane off Market Square)* | Matches Port Valen's **Still-Room & Physic** (`shop_buyer "herbalist"`): sells healing/resistance potions, alchemist's fire, salves, tonics, and empty vials, drawing herbs from Oatcroft's woods and Azure Lake's reeds. *(Could alternatively sit in the Wealthy District as a finer noble Apothecary.)* |
| **Pawn Shop / Fence** | **Poor District** *(near the Barge Slips & Tenements)* | Publicly a rag, brass, and pledge shop buying tools, surplus kit, and household goods from kiln workers and broke soldiers; behind a back door, a discreet fence moving hot goods and untaxed cargo off the Azure Lake night boats. |
| **Brothel / Parlor House** | **Poor District** *(lower lanes near the wall / shore)* | Serves barge hands, kiln-workers, off-duty soldiers, and discreet uphill visitors slipping down after dark (with a quiet side-door for men in plain cloaks). Gives the Poor District a second active hub alongside the Pawn Shop / Fence. |

### At a Glance by District
- **Civic:** Dunmow Castle, **Dunmow Hall (City Hall)**, **Minster of the True Sun & Radiant Cloister**, **Gilded Scales Exchange**, **Telford Books & Paper**
- **Wealthy:** **Jeweler**, **Fine Tailor**, **Upscale Supper House / Dining Room**, Noble Townhouses & Oatcroft Ferry Pier
- **Middle Class:** **Coaching Inn**, **Bakehouse & Cookshop**, **General Store**, **Blacksmith**, **Linen Draper**, **Still-Room & Physic**, Market Square & Weaver's Row
- **Poor:** **Pawn Shop / Fence**, **Brothel / Parlor House**, Kilnyards, Barge Slips & Tenements *(+ optional cheap bunkhouse/taproom or small Saint Althea charity shrine if desired)*

### Locked-In Names (Cross-Referenced for Zero Collisions)

Every district, gate, plaza, and business name below was checked against all existing districts, overworld tiles, lorebook entries, inns, taverns, and shops across Port Valen, Timbermouth, Alderford, Langston, Harwick, Hartwell, and all Vale villages.

#### Districts, Gates & Main Plaza
*(Avoids Port Valen's Heights / Quarter / Ward / Terrace / Dredge / Wharves, overworld names like Greybank Rise / Fellgate / Stonewatch, and generic names like East Gate / North Gate / Market Square.)*

- **Districts:** **Castle Hill** *(Civic)* · **Larkridge** *(Wealthy)* · **Loomgate** *(Middle Class)* · **Kilnshore** *(Poor)*
- **City Gates:** **Vale Gate** *(southeast road to Fold Crossing)* · **Kiln Gate** *(north road to Reedmere)*
- **Main Plaza & Craft Lane:** **Loom Square** · **Weaver's Row**

#### Landmarks, Shops & Businesses

Varied across six natural naming styles — **institutional**, **location/landmark**, **family firm**, **single owner**, **trade/feature brand (no "The")**, **colloquial/euphemism**, and **painted-sign `"The ..."`** (used sparingly for hospitality only) — so no two storefronts in the same district share a formula. Every name and surname was cross-referenced against all scenes, lorebooks, and `startup.txt` with zero hits.

| District | Role | Primary Pick | Style | Runner-Up |
|---|---|---|---|---|
| **Civic** | Castle | **Dunmow Castle** | Institutional *(canonical)* | — |
| **Civic** | City Hall | **Dunmow Hall** *(houses Public Counters, Contract Board, Records & Deeds Office, Bailiff, & Mayor/Steward's Office)* | Institutional *(matches Langston / Hartwell / Harwick Hall)* | — |
| **Civic** | Temple & Cloister | **Minster of the True Sun** *(with **Radiant Cloister**)* | Institutional | Dunmow Sun Minster |
| **Civic** | Bank (Gilded Scales) | **Gilded Scales Exchange** | Institutional / Guild | Dunmow Scales Exchange |
| **Civic** | Bookstore & Stationer | **Telford Books & Paper** | Family surname | Castle Hill Bindery |
| **Wealthy** | Jeweler & Signet-Cutter | **Hargrave & Son, Goldsmiths** | Family firm | Calder Goldsmiths |
| **Wealthy** | Fine Tailor | **Velvet Cuff Tailors** | Feature / brand *(no "The")* | Chalk & Shear Tailoring |
| **Wealthy** | Upscale Supper House | **The Plum & Boar** | Painted sign *(hospitality)* | White Swan Supper House |
| **Middle** | Main Coaching Inn | **The Three Chestnuts** | Painted sign *(hospitality)* | Three Chestnuts Inn |
| **Middle** | Bakehouse & Cookshop | **Corner Oven Bakehouse** | Landmark / building | Hettie's Bakehouse |
| **Middle** | General Store | **Rope & Crock Provisions** | Goods pair *(no "The")* | Salt & Tallow Goods |
| **Middle** | Blacksmith | **Vale Gate Smithy** | Gate / location | Redding's Smithy |
| **Middle** | Everyday Linen Draper | **Loomgate Drapery** | District + trade | Weaver's Row Linen |
| **Middle** | Still-Room & Physic | **Sabra's Still-Room** | Owner first name | Linden's Physic & Herbs |
| **Poor** | Pawn Shop / Fence | **Bent Penny Pawn** | Colloquial nickname *(no "The")* | Judd's Pawn & Pledge |
| **Poor** | Brothel / Parlor House | **Cherry Tree House** | Building euphemism *(no "The")* | Maude's Parlor |

*(Also noted from the audit: `East Gate`, `North Gate`, and `Market Square` already appear in other towns — we can give Dunmow's gates distinct names like **The Vale Gate** and **The Kiln Gate**, and call its market plaza **Loom Square** or **The Market Cross** once we finalize.)*

---

## 5. Storekeepers & Business Proprietors

The primary NPC the player deals with at each store or business. Every name, surname, and physical silhouette has been checked against all existing lorebooks (`lorebook-data.js`, `lorebook-port-valen.js`, `lorebook-langston.js`, `lorebook-hartwell.js`, `lorebook-harwick.js`, `lorebook-timbermouth.js`) and `startup.txt` so no name collides and no physical description echoes another merchant in the game. Written to `NARRATIVE_GUIDELINES.md` §6 (2–3 concrete lasting cues, no wash-off marks, plain everyday wording).

### Castle Hill (Civic District)

- **Gilded Scales Exchange (Bank) — Dallin Breck, Chief Teller** *(Dwarf man, late 40s)*
  A broad, compact dwarf man in his late forties with fair freckled skin, pale blue eyes, and a thick copper beard braided into two neat tails tucked inside his coat. He wears a dark green wool vest over crisp white sleeves with two thick silver rings on his right hand, and rests a thumb missing its nail along the edge of his brass scale.
  - **Role Note:** Dallin runs the public **Deposits & Letters** counter (the person the player deals with day-to-day, like Teller Maris Quillon in Port Valen). Above him, **Factor Laurence Vernet** (background character — an appointed Gilded Scales merchant lord from a lesser Scales house, holding a private upstairs office and a townhouse in Larkridge) oversees the Vale's wholesale grain-for-iron trade with House Gault and rarely comes down to the public counter.
  - **Backstory:** Spent fifteen years running Gilded Scales bar-iron convoys down from Stenmark through Iron Gap. Eight years ago, while unloading in Dunmow, a stack of iron bars shifted and pinned his right hand; a young half-orc striker riding down on the wagon, **Gorm Taggart**, heaved the load off before it took more than Dallin's thumbnail. Too battered for the road afterward, Dallin took the Dunmow Exchange desk and signed Gorm's sponsorship slip to stay inside the walls. He is strictly by-the-book on weights and ledgers, and bickers warmly over Sunday supper with his younger cousin **Hilda Griggs**, who insists on letting Loomgate neighbors run a chalk tab.
  - **Personality & Voice:** Methodical, stubbornly literal, and politely unmovable. Treats rules and weights like load-bearing walls, immune to flattery or noble bluster, and respects anyone who brings clean numbers and honors a deal. Speaks in even, clipped sentences with no small talk until the coin is counted. *(Sample: "Count it again. Doesn't matter whose signet is on the wax if the silver is two bits light.")*
  *(Distinct from Port Valen's Maris Quillon & Corwin Ashe, and from older grey-bearded dwarf smiths.)*

- **Telford Books & Paper (Bookstore & Stationer) — Barnaby Telford** *(Halfling man, early 30s)*
  A slight, quick-moving halfling man in his early thirties with a sharp chin, bright hazel eyes, and a mop of unruly dark red hair sticking up at the crown. He wears a worn brown wool jacket with leather patches at the elbows, a flat ivory bookmark tucked into his breast pocket.
  - **Mechanical Role:** Books, maps, parchment, and Dunmow's locked **Scroll Cabinet** (licensed spell scrolls bought and sold, matching Port Valen's *Ink & Lamp* trade panel).
  - **Backstory:** Worked through his twenties as a junior copyist inside Dunmow Hall's records wing until his bookbinder aunt died five years ago and left him the cramped shop leaning against the hall's east wall. Realizing there was more silver in selling parchment, wax, legal sheets, and maps to petitioners waiting in line than copying writs for a copper a page, he never looked back. He stays friendly with the junior scribes inside Dunmow Hall (making him quick to hear about delayed appeals and thrown-out papers) and quietly buys water-stained ledgers, old maps, and estate volumes that wash into **Niles Fisk's** pawnshop without asking how they got there.
  - **Personality & Voice:** Fast-talking, nosy, and cheerfully cynical about bureaucracy. Loves knowing how the city's paperwork works without having to sit in the basement anymore, gets easily sidetracked by odd maps or fresh rumors, and talks quickly with conspiratorial side remarks. *(Sample: "Oh, you want the blue wax for a land appeal, not the red. Use red and the registrar won't even break the string until autumn.")*
  *(Distinct from Port Valen bookseller Aldren Saye and older halfling draper Tobias Selby.)*

### Larkridge (Wealthy District)

- **Hargrave & Son, Goldsmiths (Jeweler & Signet-Cutter) — Gilbert Hargrave** *(Human man, late 50s)*
  A compact, immaculate human man in his late fifties with a smooth bald head, bushy white eyebrows, calm brown eyes, and a wide, neatly waxed white mustache over a bare chin. He wears a spotless dark slate wool coat with silver buttons and clean white cuffs, holding a small folding brass magnifying glass in his palm rather than on his eye.
  - **Backstory:** Third-generation Larkridge goldsmith, proud of the `"& Son"` painted on his sign even though his only son walked away from the bench six years ago to enlist as a Gault household escort rider up at Carrowmark. Gilbert refuses to paint over the sign, telling himself the boy will come home once the border quiets down. Having watched too many old-blood Larkridge families run short of coin behind closed gates, he maintains a quiet, mutually useful understanding with **Niles Fisk** in Kilnshore: when a gentleman needs heirloom silver turned into coin without the ridge gossiping, Gilbert weighs it honestly and sends the servant downhill to Niles. He also trades steady referrals with **Bastian Crewe** next door whenever a noble orders matching silver cloak clasps for a new coat.
  - **Personality & Voice:** Formal, quietly proud, old-fashioned, and deeply private about his own hurt. Carries a soft-spoken dignity that makes loud customers drop their voices, and stiffens or changes the subject if anyone brings up Carrowmark or his son. Speaks in measured, mostly uncontracted sentences without ever raising his voice. *(Sample: "That clasp is solid silver, sir, not plated pewter. If you want it priced like scrap, there are shops downhill that will oblige you.")*
  *(Distinct from Port Valen jeweler Cassia Rell and bald bearded smith Ivo Thwaite.)*

- **Velvet Cuff Tailors (Fine Tailor) — Bastian Crewe** *(Tiefling man, mid-30s)*
  A slim, upright tiefling man in his mid-thirties with warm amber skin, straight pale horns sweeping cleanly back from his brow, wavy dark brown hair cut neatly at the collar, and steady dark eyes. He wears a tailored burgundy linen shirt with tight buttoned cuffs and a row of thin brass tailoring pins stuck neatly along his left forearm sleeve.
  - **Backstory:** Drifted north from Port Valen fifteen years ago at twenty with a roll of needles and no guild papers. **Miriam Clough** took him into the back room of *Loomgate Drapery*, taught him how Dunmow linen cuts and wears, and quietly backed his guild bond when older loom masters wanted a tiefling kept off the roll. Today Bastian dresses Larkridge gentry and minor courtiers (and supplies fine table linens to **Linnea Arden** across the cobbles), though he still walks downhill once a month to have tea with Miriam and buy her finest unbleached bolts.
  - **Personality & Voice:** Perfectionist, observant, and coolly composed after years of shrugging off Larkridge snubs. Doesn't grovel to nobles or look down on commoners, judging people mainly by posture and whether they respect good craft; real warmth shows only when talking about his work or Miriam. Smooth, crisp, direct speech while unconsciously sizing up your shoulders and collar. *(Sample: "Stand still a second. Your left shoulder sits half an inch lower than your right, and whoever cut that coat didn't bother fixing it.")*
  *(Distinct from Port Valen tailor Idris Fenwick, Hartwell clothier Ilsa Darrow, and every existing female tiefling NPC.)*

- **The Plum & Boar (Upscale Supper House) — Linnea Arden** *(Elf woman, appears mid-40s)*
  A poised, graceful elf woman who looks to be in her mid-forties, with warm golden-brown skin, high cheekbones, and rich chestnut hair twisted into a low knot behind her pointed ears. She has calm dark green eyes, a faint crescent scar near her collarbone, and wears a cream linen blouse beneath a fitted dark navy vest.
  - **Backstory:** Spent thirty years riding the roads between Port Valen, Langston, and Dunmow as a wholesale wine and spice buyer; the crescent scar by her collarbone came from a bandit arrow near Coombe Gap twenty years back. Done with wet roads and forged casks, she bought a stone Larkridge house eight years ago and turned its ground floor into Dunmow's best supper house, pouring Barolo reserve, Dunmow plum brandy, and Oatcroft roast boar. She buys her table linens from **Bastian Crewe** and her dried herbs, juniper, and cordial roots from **Sabra Oakes** — and because Larkridge gentry talk freely behind drawn curtains after a second bottle, she hears more court gossip than half the staff in Dunmow Hall.
  - **Personality & Voice:** Unflappable, cosmopolitan, and quietly amused by human urgency. Nothing in a dining room rattles her, and she handles rowdy guests or unpaid tabs with calm, firm authority. Remembers everyone's favorite vintage and everyone's secrets, giving neither away for free. Smooth, unhurried cadence. *(Sample: "Sit by the back window if you want to eat. Sit near the hearth if you want to hear who's borrowing money this week.")*
  *(Distinct from pale-haired elf NPCs Alyndra and Sable, and from Valen/Vale innkeepers Honora Lisle, Renata Dray, and Ione Brackett.)*

### Loomgate (Middle Class District)

- **The Three Chestnuts (Main Coaching Inn) — Gideon Platt** *(Human man, early 50s)*
  A stocky, broad-chested human man in his early fifties with a clean-shaved jaw, thick reddish-brown sideburns fading to grey, a flat nose, and deep crinkles around bright amber eyes. He is missing the top joint of his left little finger, and works behind the tap in a faded blue checked shirt with the sleeves rolled to his elbows and a wide leather belt.
  - **Backstory:** Rode with House Gault's household cavalry during the Grey Rising thirty years ago, losing the tip of his left little finger to frostbite during the hard winter march outside Dunmow. When the war ended, he married the daughter of the old Vale Gate innkeeper and eventually took over *The Three Chestnuts*. He still drinks with old road-watch sergeants, buys his morning bread and pies at dawn from **Jasper Briggs**, and quietly remembers **Maude Harker** from the garrison baggage kitchens thirty years back — neither mentions it aloud, though Gideon still sends green off-duty riders down to Cherry Tree House with a word to behave.
  - **Personality & Voice:** Boisterous, bluff, and old-soldier practical. Welcomes travelers with a big voice, long road stories, and a heavy pour, but snaps to dead-flat calm the second someone starts trouble or stiffs a stable hand. Loud, hearty, blunt speech that cuts straight to brass tacks when it matters. *(Sample: "Boots off the bench, friend. I don't care how far you rode, the wood still costs me money to scrub.")*
  *(Distinct from Harlan Vetch, Willem Halstead, and every female Vale innkeeper.)*

- **Corner Oven Bakehouse (Bakehouse & Cookshop) — Jasper Briggs** *(Human man, late 20s)*
  A tall, lanky human man in his late twenties with a narrow sun-freckled face, bright blue eyes, and curly straw-blond hair pushed back off his forehead with a plain leather band. Pale oven-burn marks crisscross his long forearms below the rolled sleeves of a loose white linen shirt and a heavy striped cloth apron.
  - **Backstory:** Second son of a **Millstow** grain miller who walked to Dunmow at sixteen because the mill could only feed one heir. He spent nine years apprenticing at *Corner Oven Bakehouse* (earning his forearm scars pulling forty loaves an hour from a low brick oven before sunrise) and took over the lease three years ago when the old baker's knees gave out. He still buys flour off his older brother's Millstow carts, supplies morning loaves to **Gideon Platt's** inn, and finds thin excuses every afternoon to carry warm buns across the square to *Loomgate Drapery* — where **Miriam Clough** pretends to grumble while quietly steering her favorite apprentice his way.
  - **Personality & Voice:** Earnest, perpetually sleep-deprived, and eager to prove he can hold his lease without crawling back to Millstow. Friendly to a fault, easily flustered when teased about Miriam's shop, and fiercely particular about fresh crust. Warm, slightly hurried cadence that brightens immediately when talking about grain or baking. *(Sample: "Give me two minutes on the mutton pies, they're just coming out. You don't want the morning tray, the crust's gone soft.")*
  *(Opposite Port Valen's Mother Marda in age, gender, and build; distinct from young bearded herbalist Tomlin.)*

- **Rope & Crock Provisions (General Store) — Hilda Griggs** *(Dwarf woman, late 30s)*
  A solidly built dwarf woman in her late thirties with thick black hair cut blunt at her jaw, light freckles across the bridge of her nose, and sharp grey-green eyes. She wears a sturdy mustard-yellow canvas vest packed with pockets over a plain cream shirt, with a brass key hanging on a cord around her neck.
  - **Backstory:** Younger cousin of **Dallin Breck**. Came to Dunmow twelve years ago to mind her ailing uncle's dry-goods shop and bought it outright from his widow. She buys clay crocks straight from Kilnshore's pottery yards, hemp rope off Esthorpe and Addercombe carts, and hinges and nails from **Gorm Taggart**. Practical and stubborn, she lets working Loomgate families run a short chalk tab through lean winter weeks — a habit that starts friendly arguments with Dallin every Sunday dinner.
  - **Personality & Voice:** Bossy, fiercely pragmatic, and impatient with excuses, yet quietly generous on her own strict terms. Runs her shop like clockwork, snaps at neighbors if they try to get misty-eyed over her chalk tab, and genuinely enjoys winning an argument. Brisk, punchy sentences that cut off rambling with practical questions. *(Sample: "Don't tell me what you think you need, tell me where you're walking and how long you're out. I'll hand you the right rope.")*
  *(Distinct from older grey-braided dwarf women Sigrin, Dagna, and Yara, and from human/half-orc general store owners Hollis, Marlow, Pell, Webb, and Prowse.)*

- **Vale Gate Smithy (Blacksmith) — Gorm Taggart** *(Half-Orc man, mid-30s)*
  A heavy-shouldered half-orc man in his mid-thirties with smooth slate-grey skin, neat blunt lower tusks, and calm dark brown eyes. His coarse black hair is shaved close at the sides and tied into a short stub at the back, and he wears a thick brown leather apron over bare muscular arms marked by a row of pale, healed link scars around his right wrist.
  - **Backstory:** Worked through his early twenties as a smelter striker in **Stenmark's** highland iron pits, where a snapped hoist chain left the ring of link scars around his right wrist. Eight years ago he rode down through Iron Gap on a Gilded Scales iron convoy and pulled a fallen stack of bar iron off **Dallin Breck's** hand in Dunmow's yard; Dallin returned the favor by signing his city sponsorship slip and advancing his first coal credit. Now Gorm runs *Vale Gate Smithy*, buying honest Scales bar iron through Dallin and supplying hardware to **Hilda Griggs** — though whenever border fights at Carrowmark choke the Stenmark road, he has to ration steel and buy usable scrap off **Niles Fisk**.
  - **Personality & Voice:** Quiet, patient, slow to trust, and deeply proud of honest steel. Won't haggle or rise to bluster — if someone tries to intimidate him, he just stares until they hear how foolish they sound. Keeps politics out of his forge yard despite resenting border skirmishes. Low, steady voice with very few words and long comfortable silences. *(Sample: "Bad temper on that blade. Cheap steel too. I can grind a clean edge on it, but don't block a heavy axe with it.")*
  *(Distinct from dwarf/human smiths Torvald, Durgan, Halda, Holt, and Thwaite, and from green-skinned half-orcs Olof, Joan Prowse, and Brinna.)*

- **Loomgate Drapery (Everyday Linen Draper) — Miriam Clough** *(Human woman, early 50s)*
  A heavyset, brisk human woman in her early fifties with dark brown skin, warm dark eyes, a wide gap-toothed smile, and short natural black hair coiled tight against her scalp. She wears a loose bleached linen tunic over a dark indigo skirt, with a notched wooden yardstick tucked through her wide leather belt.
  - **Backstory:** Born in **Reedmere**. At twenty-two, when old Count Renald burned Reedmere during the Grey Rising to starve the imperial legions, Miriam's family was billeted inside Dunmow over the winter. While her parents went back north to rebuild, Miriam stayed as a weaver's apprentice, married a Loomgate carter (now passed), and built *Loomgate Drapery* into the ward's main plain-linen house. She still buys flax bolts from her Reedmere kin, mentored **Bastian Crewe** before he climbed to Larkridge, and keeps a sharp motherly eye on **Jasper Briggs** whenever he loiters by her counter.
  - **Personality & Voice:** Sharp-tongued, warm underneath, deeply rooted in community memory, and completely unimpressed by social airs. Having lost everything once when Reedmere burned, she hates waste and snobbery, yet quietly sponsors green apprentices and sends winter parcels north. Crisp, lively speech full of teasing and unsolicited practical advice. *(Sample: "Stop rubbing the cuff like you're buying silk. That's Reedmere flax, woven tight. Wash it cold and it'll outlast your boots.")*
  *(Distinct from Ilsa Darrow, Tobias Selby, Idris Fenwick, and Cassia Rell.)*

- **Sabra's Still-Room (Herbalist / Apothecary) — Sabra Oakes** *(Human woman, late 40s)*
  A lean, wiry human woman in her late forties with warm olive-tan skin, sharp cheekbones, keen dark eyes, and short silver-streaked dark curls left loose around her ears. She wears a long ochre linen smock buttoned down the front and a plain soft leather belt pouch, with small silver hoops in both ears.
  - **Backstory:** Raised on the forest edge near **Oatcroft**, where her grandmother taught her midwifery and herb craft before Sabra crossed Azure Lake to open a tiny workroom in Dunmow twenty-two years ago. She brews salves, tonics, and potions from Oatcroft roots and lake reeds, sells dried culinary herbs and cordial infusions up on Larkridge to **Linnea Arden**, and walks down to Kilnshore twice a week with a covered basket to treat kiln-stokers' lung coughs and look after the women at *Cherry Tree House* for **Maude Harker** — paid in honest silver and strict discretion.
  - **Personality & Voice:** Calm, unsentimental, clinically observant, and fiercely protective of privacy. Treats lords, mercenaries, kiln-stokers, and brothel girls with the exact same matter-of-fact manner, never shocked and never gossips; only gets sharp when someone ignores dosing instructions or wastes coin on fake street charms. Quiet, clear, plainspoken cadence. *(Sample: "Take half before you sleep and half at dawn. If you drink the whole bottle at once to feel brave, you'll spend tomorrow throwing up in a ditch.")*
  *(Distinct from frail elderly herbalist Master Ambrose and young bearded herbalist Tomlin.)*

### Kilnshore (Poor District)

- **Bent Penny Pawn (Pawn Shop / Fence) — Niles Fisk** *(Half-Elf man, late 50s — appears early 40s)*
  A short, narrow-shouldered half-elf man who looks to be in his early forties, with thinning sandy-blond hair combed straight back from a wide forehead, bright restless green eyes, and a neat pointed chin marked by a small pale cleft scar. He wears a faded brown wool coat with patched cuffs and two plain brass rings on his long, nimble left fingers.
  - **Backstory:** Grew up in Port Valen's dock wards and fled upriver and west into the Vale fifteen years ago after a bad debt with a wharf broker left him with the cleft scar on his chin. Publicly he takes tools, brassware, and discharged levy kit on pledge near the barge slips; through his dead-end back alley he moves untaxed crates off the Azure Lake night boats, sells salvaged old books and maps up the hill to **Barnaby Telford**, moves scrap iron to **Gorm Taggart** during Carrowmark shortages, and quietly buys heirloom silver sent downhill by **Gilbert Hargrave** from Larkridge gentry trying to avoid **Jessamy Lorimer's** ruthless loan terms. He also tips off **Maude Harker** whenever the city watch plans a Kilnshore sweep.
  - **Personality & Voice:** Twitchy-smart, calculating, perpetually hedging his bets, and allergic to unnecessary violence. Watches the door and the price margin at the same time, quick to sidestep or cut a deal rather than fight, and genuinely wary of both Jessamy Lorimer and the watch. Speaks low, quick, and roundabout in careful hypotheticals until he trusts you. *(Sample: "Nice buckle. Shame about the scratch. If a man didn't care where it came from, he might offer four silver. Hypothetically.")*
  *(Distinct from gaunt spectacled appraiser Simeon Penn and dark-haired half-elf enforcer Martin Crake.)*

- **Cherry Tree House (Brothel / Parlor House) — Maude Harker** *(Human woman, early 50s)*
  A plump, sharp-eyed human woman in her early fifties with fair rosy skin, rich auburn hair piled loose with carved wooden pins, lively dark brown eyes, and a small mole beside her upper lip. She speaks with a low, raspy laugh and wears a deep teal wool dress under a dark knitted shawl, with a heavy ring of brass keys tucked into her waist sash.
  - **Backstory:** Worked in the baggage kitchens behind Dunmow's garrison during the Grey Rising thirty years ago (where she first knew **Gideon Platt**, then a young Gault rider). Ten years ago she bought the crooked timber house near Kilnshore's wall, left it with no sign beyond the courtyard cherry tree, and cut a plain side entrance behind the woodpile for uphill regulars who pay double not to be seen on the main lane. She pays **Sabra Oakes** to tend her staff's health, pays **Niles Fisk** for early word on watch sweeps, and holds more quiet leverage over Larkridge's respectable households than anyone else on the shore.
  - **Personality & Voice:** Earthy, razor-sharp, fiercely protective of her staff, and coolly realistic about men and money. Greets paying customers with easy warmth and a raspy laugh while watching every corner of her parlor, shifting from hospitable banter to pure iron the moment someone tests a house rule. *(Sample: "Buy a drink, keep your hands where they're invited, and leave your sword by the coat rack. Simple rules, and I only explain them once.")*
  *(Distinct from slender raven-haired Angel, lean dark-haired Ilyra Fen, and stern spectacled landlady Mistress Kess.)*

### Civic & Temple Leadership (Castle Hill)

- **Dunmow Hall — Mayor Eamon Balfour** *(Human man, early 60s)*
  *(Recommendation: titled **Mayor** rather than City Steward, matching Langston as House Gault's direct demesne and keeping his city office distinct from Countess Avelina's personal castle household.)*
  A heavy-set, broad-faced human man in his early sixties with tanned weathered skin, thick iron-grey hair brushed back off a wide forehead, a clipped grey-and-white beard framing a firm jaw, and steady dark brown eyes. He wears a plain deep-blue wool coat pinned with a heavy brass chain of office bearing House Gault's golden horse, walking with a slight stiffness in his right hip.
  - **Backstory:** Came up through Dunmow's linen weavers' guild as a young man before serving as city treasurer under old Count Renald. Countess Avelina confirmed him as Mayor twelve years ago because he knows every guild ledger, wall drain, and kiln tax by heart and has no noble house of his own to favor. He remembers **Miriam Clough** from his guild days, spars politely with **Factor Laurence Vernet** over iron tariffs, and watches visiting agents from Harwick and Hartwell closely.
  - **Personality & Voice:** Steady, patient, weary of noble posturing, and deeply practical about keeping four thousand five hundred people fed and taxed through Vale winters. Listens twice as long as he talks and never makes a promise he has not priced out. *(Sample: "The Countess worries about Iron Gap. I worry about whether the north wall drains hold when the snow melts. Tell me which one you're here about.")*
  *(Distinct from Langston's towering scarred half-orc Mayor Tanya Anathram, lean Steward Harland Kemp, and thin patched-coat Steward Edwin Garside.)*

- **Dunmow Hall Courtroom — Chief Magistrate Cordelia Fenner** *(Human woman, late 40s)*
  A tall, straight-backed human woman in her late forties with warm brown skin, sharp dark eyes, and thick black hair streaked cleanly with white at the front, pulled back into a tight braided roll at the crown. She wears a high-collared black wool robe trimmed in dark blue and carries a polished oak gavel tucked under one arm rather than resting on the bench.
  - **Backstory:** Trained in old imperial contract law in Port Valen before Countess Avelina recruited her nine years ago to tackle Dunmow Hall's case backlog. The queue still runs months long because she refuses to wave through sloppy deeds or paid-off witnesses (she is the judge who threw out the false-witness paper mentioned in *The Empty Chair* in front of a full room). She remembers **Barnaby Telford** from his copyist days and buys clean legal digests from his shop, though she suspects he coaches petitioners on the filing line.
  - **Personality & Voice:** Crisp, exacting, dry, and allergic to emotional speeches or incomplete paperwork. Judges Larkridge gentry and Kilnshore stokers by the same ink on the page. Speaks in clean, clipped, formal sentences. *(Sample: "Save the speech about your family's honor. Show me two living witnesses who signed in the same room, or take your paper off my bench.")*
  *(Distinct from short-haired Bailiff Mabry Hadley, small olive-skinned Lady Perrin Hollis, and spectacled Mistress Kess.)*

- **Minster of the True Sun — Canon Esther Bramley** *(Human woman, early 50s)*
  A sturdy, square-jawed human woman in her early fifties with rich dark skin, calm brown eyes, and greying black hair braided tight beneath a crisp white-and-gold linen veil. She wears a heavy white wool robe belted with a braided gold cord, a small worn brass sunburst at her throat, and keeps her sleeves pinned cleanly above her wrists.
  - **Backstory:** Spent her twenties and thirties tending wounded soldiers and displaced villagers in field infirmaries after the Grey Rising before being named Canon of Dunmow's Minster fourteen years ago. She presides over oaths and high services at the Sun-Father's altar for Countess Avelina's court, gives daily healing rites to anyone who drops five coppers in the dish (or sits quietly without them), and personally tends the Saint Althea side shrine — sending surplus linen bandages and broth kettles down to Kilnshore with **Sabra Oakes** during hard winters.
  - **Personality & Voice:** Grounded, warm without being soft, brisk in a crisis, and blunt with rich donors who try to buy penance instead of doing the work. Clear, reassuring, plainspoken cadence. *(Sample: "Put five coppers in the dish if you have them, and sit on the bench if you don't. Bleeding on the flagstones helps neither of us.")*
  *(Distinct from elderly lean tonsured clerics Deacon Harl Vey and Edric Merrow.)*

- **Radiant Cloister (Order of Radiant Light) — Prior Theron Selwyn** *(Elf man, appears late 30s)*
  A tall, spare elf man who looks to be in his late thirties, with pale olive skin, straight black hair threaded with early silver cut level at his jaw, and sharp amber eyes set deep above gaunt cheeks. He wears a plain undyed white wool mantle fastened at the shoulder with a dark bronze pin showing Veyra's closed doorway before a rising sun.
  - **Backstory:** Has held the Dunmow Chapterhouse of the **Order of Radiant Light** for twenty years, maintaining the Vale's burial rolls, coordinating ward renewals, and stretching an ever-shrinking handful of clerics across too many parishes. It was Theron who dispatched **Edric Merrow** and the last two available novices down to Langston after **Solaine's** crisis, and he still carries quiet guilt over leaving Solaine alone there so long. Polite but cool toward **Canon Esther Bramley** next door: she thinks the Order hoards its rites behind locked cloister walls, while he thinks mainstream priests forget what stirs in old ground when the wards fail.
  - **Personality & Voice:** Severe, duty-bound, exhausted behind immaculate posture, and fiercely protective of the Order's standing and dead-ward secrets. Speaks softly, slowly, and mostly uncontracted, weighing every admission before speaking. *(Sample: "The Order does not discuss its sisters in open doorways. If you have business with the burial rolls, step inside and shut the latch.")*
  *(Distinct from gentle elderly Edric Merrow, young anxious Solaine, and golden-brown elf Linnea Arden.)*

### How the Cast Interweaves (At a Glance)

- **The Grey Rising Generation (30 years ago):** **Miriam Clough** (billeted from burned Reedmere), **Gideon Platt** (Gault cavalry, frostbitten finger), **Maude Harker** (garrison baggage kitchens), and **Canon Esther Bramley** (post-war field infirmaries) all carry the memory of that war.
- **Civic & Guild Friction:** **Mayor Eamon Balfour** came up through the weavers' guild alongside **Miriam Clough** and spars over iron tariffs with **Factor Laurence Vernet**; **Magistrate Cordelia Fenner** buys legal texts from ex-copyist **Barnaby Telford** while suspecting he tips off petitioners on the filing queue; **Canon Esther Bramley** sends winter bandages down to Kilnshore with **Sabra Oakes** while keeping a cool peace with **Prior Theron Selwyn** next door.
- **The Iron & Credit Triangle:** **Gorm Taggart** saved **Dallin Breck's** hand unloading Stenmark iron eight years ago → Dallin sponsored Gorm into Dunmow and supplies his iron; **Hilda Griggs** is Dallin's cousin and buys hardware from Gorm while clashing with Dallin over giving neighbors credit.
- **Uphill / Downhill Linen & Luxury:** **Miriam Clough** trained **Bastian Crewe** → Bastian now tailors for Larkridge beside **Gilbert Hargrave** (mutual referrals) and supplies table linens to **Linnea Arden** across the street.
- **Quiet Back-Door Network:** **Niles Fisk** connects all four wards from the bottom up — handling discreet gentry silver from **Gilbert Hargrave**, selling salvaged ledgers/maps to **Barnaby Telford**, feeding scrap iron to **Gorm Taggart** in shortages, warning **Maude Harker** about watch sweeps, and competing for desperate borrowers with **Jessamy Lorimer**.
- **Everyday Community Ties:** **Jasper Briggs** (Millstow miller's son) supplies **Gideon Platt's** inn and courts an apprentice under **Miriam Clough**; **Sabra Oakes** (from Oatcroft) supplies herbs to **Linnea Arden** up on Larkridge and tends **Maude Harker's** staff down in Kilnshore.

---

## 6. Magic & Arcane Presence

In Caldren, **magic runs in noble blood** as an ordinary imperial birthright while commoners can still learn it (`WESTERN_VALE_NOBILITY_PLAN.md`). Unlike small Vale villages — where magic is rare and mistrusted — Dunmow treats magic as a normal, quiet part of capital life, shaped by **feudal class** rather than flashy wizard towers:

- **Castle Hill (State & Sacred Magic):**
  - **Dunmow Castle:** House Gault carries magic in its blood. State magic is practical infrastructure: warded granaries and treasury vaults, a household **Court Enchanter / Seal-Keeper** who checks major land patents and charters for magical forgery, and spell-trained officers drilling alongside regular Gault riders in the muster yard.
  - **Dunmow Hall:** Public counters use gold-tipped styluses and quartz reading stones to wake and sign **Contractors' Insignias**; Magistrate Cordelia Fenner knows how to spot magically altered ink on disputed deeds.
  - **Telford Books & Paper (Scrolls):** Houses Dunmow's locked **Scroll Cabinet** (licensed spell scrolls bought and sold, matching Port Valen's *Ink & Lamp* trade model), fed by court clerks, noble tutors, and traveling casters.
  - **Minster of the True Sun & Radiant Cloister:** Daily divine healing rites from **Canon Esther Bramley** at the Minster; grave and boundary wards maintained across the Vale by **Prior Theron Selwyn** and the Order of Radiant Light.
- **Larkridge (Aristocratic & Domestic Magic):**
  - Treated like good tailoring or bloodstock horses — quiet comforts rather than spectacle: frost-proof carriage lamps at courtyard gates, cool warded wine cellars (including *The Plum & Boar*), signet-locked strongboxes, and private tutors teaching young nobles safe spellwork.
  - **Hargrave & Son, Goldsmiths (Focuses & Gems):** Sells rings, clasps, loose stones, and gold/gemstone focuses used by noble casters and Insignia-reading officials.
- **Loomgate (Working & Practical Magic):**
  - Ordinary townsfolk are used to seeing casters pass through and treat magic as an expensive tool rather than a monster.
  - **Sabra's Still-Room (Potions & Alchemy):** Stocks healing potions, resistance potions, heroism potions, alchemist's fire, empty vials, and practical salves/tonics (matching *Ambrose's Still-Room* in Port Valen).
- **Kilnshore (Hedge-Craft & Back-Alley Goods):**
  - No licensed arcane trade — only folk charms, Saint Althea river-pebbles tied to fishing nets, unlicensed hedge-remedies, and **Niles Fisk** quietly buying unverified scrolls, stray focuses, or odd trinkets in his back alley (flipping the clean ones uphill to **Barnaby Telford** or **Gilbert Hargrave**).

**Settled Shop Split (No Standalone Retail Magic Shop):** Dunmow's mechanical arcane trade stays cleanly divided across **Telford Books & Paper** (locked Scroll Cabinet on Castle Hill), **Hargrave & Son, Goldsmiths** (gems, rings, and focuses on Larkridge), and **Sabra's Still-Room** (potions, vials, and alchemical goods in Loomgate), with **Niles Fisk** handling unverified back-alley finds in Kilnshore. This matches Port Valen's existing `gear_catalog.json` trade panels without duplicating inventory, keeps magic grounded in real feudal trades rather than a retail "magic boutique," gives casters a reason to visit every ward, and keeps rare enchanted gear special for quests or noble commissions.

---

## 7. Layer 1 Hub Descriptions (Place Only)

Draft Layer 1 ("Place") descriptions for each district hub, written to `NARRATIVE_GUIDELINES.md` and `QUEST_DESIGN_RULES.md` §5 rules: fixed geography, architecture, landmarks, and lingering smells only (no weather, no time of day or light, no people or active crowds, no em dashes).

### Castle Hill — Civic District (Layer 1)

The road climbs from the lower town through a broad stone gatehouse onto the highest ground inside Dunmow's walls, where wide pale paving stones replace the cobbles. At the top of the rise stands Dunmow Castle, a square stone stronghold behind thick outer walls and corner watchtowers, with House Gault's deep blue banners bearing the golden horse hung above the main gate. Beside the castle forecourt sit long stables with slate roofs, a gravel muster yard ringed by hitching rails, and squat windowless stone granaries with heavy barred doors.

Across the open square stand the stone halls that run the city and the Vale. Dunmow Hall rises broad and two stories tall behind worn stone steps and wide arched doors bearing House Gault's arms, with tall upstairs windows overlooking the square and wooden notice boards bolted beneath its deep front eaves. Tucked beside its east wall sits Telford Books & Paper, a narrow timber and stone shop with bound books, rolled maps, and bundles of blank parchment stacked behind its front window. Opposite stands the Gilded Scales Exchange, a solid grey stone building with brass balance scales hung above oak doors braced with bronze. At the far end of the square rises the Minster of the True Sun, its pale stone tower topped by a carved sunburst, with a covered side shrine to Saint Althea near the steps and the quiet walled Radiant Cloister along its north wing marked with the closed doorway and rising sun of the Order of Radiant Light. Beyond the low stone wall along the western edge of the rise, Azure Lake stretches wide and flat past the steep roofs of the city below.

### Larkridge — Wealthy District (Layer 1)

Larkridge runs along the high shelf overlooking Azure Lake, just below Castle Hill and well above the smoky flats to the north. Wide streets of clean, even cobbles wind between tall pale stone townhouses with steep slate roofs, iron gates, and walled courtyards shaded by clipped hedges and fruit trees. Narrow cobbled lanes branch behind the main rows toward smaller stone cottages and carriage houses, while a set of broad stone steps drops down the western bank to a gated wooden landing built for private boats and the ferry across to Oatcroft.

Along the upper street where the ridge meets the road up to Castle Hill, polished brass signs hang above quiet storefronts. Hargrave & Son, Goldsmiths sits behind barred glass windows lined with velvet trays and silver clasps, next door to Velvet Cuff Tailors displaying bolts of bleached linen and folded wool coats in deep blue and forest green. Across the cobbles stands The Plum & Boar, a handsome timber and stone supper house with curtained upper windows, brass lamps mounted beside its carved front door, and the faint smell of roasted meat, spiced wine, and wood polish lingering around its porch. The air along the ridge carries lake water, damp stone, garden earth, and horse hay from the private stables behind the courtyard walls.

### Loomgate — Middle Class District (Layer 1)

Inside the Vale Gate, the main road from Fold Crossing opens onto level ground packed with two and three story buildings of plaster and heavy timber. Their upper floors overhang the cobbled lanes beneath steep shingled roofs, with family rooms and attic windows stacked directly above ground floor shops, workshops, and narrow residential courtyards tucked behind the storefronts. Just inside the gate stands The Three Chestnuts, a wide coaching inn with an arched stone wagon entrance, fenced stables, and a painted wooden sign overhanging the cobbles, opposite Vale Gate Smithy, whose brick chimney and open forge yard smell of coal, iron, and scorched hoof. Farther in, the street widens into Loom Square around a stone town well, a roofed market hall, public weighing scales, and Rope & Crock Provisions stacked to its eaves with barrels, coils of rope, clay jugs, and iron lanterns.

From the north side of Loom Square, the lanes narrow into Weaver's Row, where long timber workshops hold broad wooden looms and shelves of rolled Dunmow linen beside Loomgate Drapery, its windows hung with practical cloaks, shirts, and sturdy leather boots. On the corner opposite the market hall stands Corner Oven Bakehouse, a low brick cookshop with wide chimneys and wooden counter shutters that carry the smell of yeast, baked bread, roasted mutton, and thick stew. Down a quiet stone side lane opposite Loomgate Drapery sits Sabra's Still-Room, its eaves hung with dried lake reeds, forest roots, and bundled herbs beneath a painted mortar and pestle sign, filling the alley with sharp pine resin, dried thyme, and crushed mint.

#### Loomgate Hub Menu (Player Choices)

Enter Dunmow and the Devhub start open City Navigation with Loomgate as the current district. The city overview is followed by weather, light and a view from the current district. Choosing **Loomgate** to stay here opens the square at no extra time cost. Once the square has been visited, the Loomgate shortcut on the map skips the district picker.

Focused strictly on the planned buildings, market, neighboring wards, and city exit (no filler "look around" or "get your bearings" buttons; the town well is handled via `fresh_water_page`). All button labels stay under 100 characters, avoid advertising shop stock, and show closed reasons at zero time cost when shut.

| # | Hub Button (Open) | Hours | Closed Label Pattern | Walk |
|---|---|---|---|---|
| 1 | **[b]The Three Chestnuts[/b]**: the coaching inn and stables by the Vale Gate. | Always open *(severe-weather shelter)* | Never closes | `[~5 min]` |
| 2 | **[b]Corner Oven Bakehouse[/b]**: `@{(met_jasper) Jasper Briggs's\|the}` brick cookshop off Loom Square. | Pre-Dawn – Afternoon | *ovens banked for the night* / *shut for the rest day* | `[~5 min]` |
| 3 | **[b]Loom Square Market[/b]**: the open market hall and weighing scales. | Morning – Dusk | *stalls packed for the night* / *shut for the rest day* / *empty in the weather* | `[~5 min]` |
| 4 | **[b]Vale Gate Smithy[/b]**: `@{(met_gorm) Gorm Taggart's\|the}` forge across from the inn. | Morning – Afternoon | *forge banked until morning* / *shut for the rest day* / *shut against the weather* | `[~5 min]` |
| 5 | **Weaver's Row** for provisions, the drapery and Sabra's Still-Room. | Always | None | No extra time |
| 6 | `[Travel: Head to another district]` *(routes to **Dunmow: City Navigation** hub: Castle Hill, Larkridge, Loomgate, Kilnshore)* | Always | — | `[~10 min]` per ward leg |
| 7 | Leave Dunmow through the Vale Gate. | Always | — | *(Overworld)* |

#### Weaver's Row

| # | Hub Button (Open) | Hours | Closed Label Pattern | Walk |
|---|---|---|---|---|
| 1 | **[b]Rope & Crock Provisions[/b]**: `@{(met_hilda) Hilda Griggs's\|the corner}` shop at the entrance to Weaver's Row. | Morning – Dusk | *shut until morning* / *shut for the rest day* / *barred against the weather* | `[~5 min]` |
| 2 | **[b]Loomgate Drapery[/b]**: `@{(met_miriam) Miriam Clough's\|the}` linen shop on Weaver's Row. | Morning – Dusk | *shut until morning* / *shut for the rest day* / *barred against the weather* | `[~5 min]` |
| 3 | **[b]Sabra's Still-Room[/b]**: down the side lane opposite the drapery. | Morning – Dusk | *stills banked until morning* / *shut for the rest day* / *shut against the weather* | `[~5 min]` |
| 4 | Return to Loom Square. | Always | None | No extra time |

### Kilnshore — Poor District (Layer 1)

Below Weaver's Row, the ground drops to the flat, damp shore along the northern edge of Azure Lake, hemmed in on the east by the city's outer stone wall and the road out through the Kiln Gate toward Reedmere. The cobbles give way to rutted dirt and gravel tracks flanked by sagging timber tenements built right against the inside of the wall, their weathered boards patched with spare planks and laundry ropes strung from window to window. Along the open yards nearer the water stand rows of squat, round brick pottery kilns stained black around their vents, beside long wooden drying sheds stacked with pale unbaked clay pots and roof tiles. Beyond the kilns lie muddy clay pits and shallow wooden troughs used to soak and bleach rough flax, leaving the low lanes heavy with the sharp smells of charcoal smoke, wet clay, sour reeds, and damp earth.

Along the lakeshore itself, weathered wooden piers and cargo slips reach out into the shallow water where wide flat barges from Reedmere tie up beside smaller fishing boats and wooden racks for drying nets. Small, damp brick and timber cottages crowd the muddy alleys behind the shore alongside cheap bunkhouses and basement drinking rooms. Near the barge landing sits Bent Penny Pawn, a cramped shop with barred windows crowded with old brass kettles, hand tools, dented helmets, and secondhand coats, its heavy back door opening onto a narrow dead-end alley. Two turns down toward the wall stands a crooked, unmarked timber house with shuttered windows, red glass lanterns hanging over the front door, an old cherry tree leaning over its courtyard fence, and a plain unpainted side entrance tucked out of sight behind a woodpile.

---

## 8. Keeping Dunmow Distinct from Port Valen

| Aspect | Port Valen | Dunmow |
|---|---|---|
| **Size & Feel** | Sprawling merchant-port metropolis | Compact medieval feudal capital (~4,500, large walled town feel) |
| **Power** | Merchant councils, Factors, Gilded Scales | Feudal Countess (House Gault), landed vassals, slow courts & bloodlines |
| **Waterfront** | Ocean harbor, tide-gates, iron wharves, big ships | Freshwater **Azure Lake**, flat clay barges, fishing skiffs, pleasure ferries |
| **Wealthy Class** | Merchant patricians & shipping magnates | Old-blood nobility & landed gentry (some rich, some quietly broke) |
| **Working Engine** | Docks, warehousing, sea trade, finance | Linen looms, clay pottery kilns, grain/livestock market, garrison supply |
| **Poor Quarter** | Industrial dock slums & organized syndicate (Black Oath) | Sooty kiln-workers, mudshore fishermen, rural migrants, back-room lenders & lake smugglers |

---

## 9. Next Decisions to Work Through

1. ~~Final District, Gate & Shop Names~~ — **Settled:** **Castle Hill**, **Larkridge**, **Loomgate**, **Kilnshore**; gates **Vale Gate** and **Kiln Gate**; plaza **Loom Square**; all 16 landmarks/businesses locked in and woven into Layer 1 prose.
2. ~~Faith & Temple~~ — **Settled:** **Minster of the True Sun** (Canon Esther Bramley; Sun-Father high altar + Saint Althea side shrine) with the attached **Radiant Cloister** of the Order of Radiant Light (Prior Theron Selwyn) on Castle Hill.
3. ~~Core Civic & Commercial Cast~~ — **Settled:** **Mayor Eamon Balfour** & **Magistrate Cordelia Fenner** (Dunmow Hall), **Factor Laurence Vernet** (background), and all 13 primary storekeepers with collision-checked names, appearances, backstories, and voices.
4. ~~Magic & Arcane Shops~~ — **Settled:** Split cleanly across **Telford Books & Paper** (scrolls), **Hargrave & Son** (gems/focuses), **Sabra's Still-Room** (potions/alchemy), and **Minster of the True Sun** (healing rites) — no standalone retail magic shop.
5. **Existing Callbacks & Castle Court:** Place Countess Avelina Gault's court presence plus canonical Dunmow residents (**Jessamy Lorimer**, **Felix Drury**, **Lady Harcourt**, etc.) when ready.
6. *(Deferred for later)* Quest hooks and any local guild/underworld details.
