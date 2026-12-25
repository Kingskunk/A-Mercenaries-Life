# City of Dunmow — City & District Plan

## Status

Planning document only (work in progress). Nothing below is final canon until approved and implemented in game scenes, `lorebook-data.js`, and `overworld-data.js`.

---

## 1. City Overview & Established Canon

Before building out the districts, here is everything already set in the game and in [WESTERN_VALE_NOBILITY_PLAN.md](WESTERN_VALE_NOBILITY_PLAN.md):

- **Scale:** Population **~4,500** (`tools/market_defs.json`). Not a sprawling metropolis like Port Valen — Dunmow is a **feudal capital and large walled town**, tight enough to cross on foot in 10 to 15 minutes, with steep roofs crowded inside a high pale-stone wall.
- **Ruler & Government:** Held **directly** by **Countess Avelina Gault** (House Gault: golden horse on deep blue). Countess Avelina sits at **Dunmow Castle** and handles Vale-wide rule, vassals, and high court, while an appointed **Mayor** (or **City Steward**) runs the city's day-to-day affairs from **Dunmow Hall** across the plaza (same pattern as Langston Hall, Hartwell Hall, and Harwick Hall). The hall's **Records & Deeds Office** is notoriously slow: petitioners can wait a year for a hearing, and papers get thrown out over a single false witness.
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
                      [ North / Reedmere Gate ]
                                  |
         AZURE             +------+------+
          LAKE             |  POOR WARD  |  <-- Clay barges, kilns,
                           | (Kilns &    |      bleaching yards, smoke
     [Pleasure/Ferry       |  Mudshore)  |      (downwind / low flats)
        Jetties]           +------+------+
           |                      |
     +-----+-------+       +------+------+
     | WEALTHY WARD|       | MIDDLE WARD |  <-- Main Market Square,
     | (Lake Ridge |-------| (Looms &    |--- [ East / Vale Gate ]
     |  Townhouses)|       |  Market)    |      (Fold Crossing road)
     +-----+-------+       +------+------+
           |                      |
     +-----+----------------------+------+
     |            CIVIC WARD             |  <-- High stone rise:
     |   (Dunmow Castle, Courts,         |      Castle, Chancery,
     |    Records Office, Garrison Yard) |      Temple, Granaries
     +-----------------------------------+
```

*(Note: Compass orientation of the Castle vs. Kiln shore can easily be flipped depending on which side of the shoreline feels best — the key medieval rule is that the **Wealthy Ward and Castle stay upwind and uphill** of the pottery kilns and flax-retting yards.)*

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

### A. The Civic District
**Working Name Ideas:** *Castle Hill* · *The Bail* · *The High Yard* · *Gault's Rise*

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

### B. The Wealthy District
**Working Name Ideas:** *The West Terrace* · *Lakeward* · *Stonewall* · *Crownwalk*

- **Setting & Architecture:** Set along the clean, breezy ridge overlooking Azure Lake, just below the castle and well upwind of the kilns. Instead of showy seaside palaces, this is old feudal comfort: tall **pale-stone townhouses with steep slate roofs**, walled carriage yards, iron-studded gates, small private orchards, and stone steps leading down to guarded lake jetties where private skiffs and the Oatcroft summer boats moor.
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

### C. The Middle Class District
**Working Name Ideas:** *The Loomward* · *Marketgate* · *Broadstreet* · *The Shambles & Looms*

- **Setting & Architecture:** The crowded, noisy heart of Dunmow, stretching from the main **East / Vale Gate** across the level ground toward the castle ramp. Timber-framed two- and three-story buildings with plaster walls, overhanging upper floors ("two rooms over a shop"), steep shingled roofs, and painted wooden trade signs creaking over cobbled streets and tight alleys.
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

### D. The Poor District
**Working Name Ideas:** *Kilnshore* · *Sootbank* · *The Clayflats* · *Lower Shore*

- **Setting & Architecture:** Low, damp ground tucked against the outer wall and the **working shore of Azure Lake**, downwind from the rest of the city so the smoke blows out over the reeds and water. Rutted mud-and-gravel lanes, sagging timber tenements leaned right up against the inner city wall, blackened brick **pottery kilns**, long wooden drying sheds, and weathered timber jetties jutting into shallow grey water.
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

Suggested placement for Dunmow's core playable shops and services so every district has a real reason to visit while staying true to medieval town layout and game accessibility:

| Store / Service | Suggested District | Why It Belongs There |
|---|---|---|
| **Bank (Gilded Scales Branch)** | **Civic District** *(facing the Castle plaza / Records Office)* | Keeps banking accessible to all players without a wealthy-ward gate (same lesson as Port Valen's Civic Heights), and shows House Gault keeping the Scales right under the Countess's eye. |
| **Temple / Church (Church of the True Sun & Radiant Chapterhouse)** | **Civic District** *(on Castle Hill plaza)* | Feudal capital seat of the **Church of the True Sun** (Sun-Father for oaths and high justice, side shrine to **Saint Althea** for weavers and working folk, daily healing rites), with an attached **Chapterhouse of the Order of Radiant Light** handling burial wards and Vale dispatches (ties back to Langston / Solaine). |
| **Bookstore (Bookseller & Stationer)** | **Civic District** *(beside the Records Office)* | Hand-copied books, parchment, sealing wax, legal sheets, maps, and arcane primers serve court clerks, nobles, and mages, and give the Civic plaza a second practical stop alongside the Bank. *(Could also sit on the upper lane of the Wealthy District if preferred.)* |
| **Jewelry (Goldsmith & Signet-Cutter)** | **Wealthy District** | Nobles buy signet rings, silver clasps, dowry pieces, and arcane focus gems here — and cash-poor gentry quietly come here to appraise or offload heirlooms. |
| **Clothing — Fine Tailor** | **Wealthy District** | Bespoke Dunmow linen coats, court dress, and house liveries (the tier Emeric Maddern's coat came from). Pairs with the Jeweler on the ridge. |
| **Food #1 — Upscale Supper House / Dining Room** | **Wealthy District** | Candlelit dining parlor serving Oatcroft boar and venison, buttered lake pike, Barolo reserve wine, and Dunmow plum brandy. Gives the Wealthy District a lively social hub for court gossip and noble business. |
| **Clothing — Linen Draper & Outfitter** | **Middle Class District** *(Weaver's Row)* | Everyday shirts, wool cloaks, sturdy boots, and practical Dunmow linen right where the looms run. *(Can be merged into one clothing shop if we prefer fewer storefronts.)* |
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

### Proposed Names (Cross-Referenced for Zero Collisions)

Every name below was checked against all existing districts, overworld tiles, lorebook entries, inns, taverns, and shops across Port Valen, Timbermouth, Alderford, Langston, Harwick, Hartwell, and all Vale villages.

#### Districts
*(Avoids Port Valen's Heights / Quarter / Ward / Terrace / Dredge / Wharves and overworld names like Greybank Rise, Fellgate, Stonewatch.)*

| Role | Primary Pick | Runner-Up | Notes |
|---|---|---|---|
| **Civic District** | **Castle Hill** | **Crown Hill** | Plain, feudal, anchored on Dunmow Castle. |
| **Wealthy District** | **Larkridge** | **Highshore** | Breeze-and-ridge feel above Azure Lake; **Larkridge** avoids sharing "-shore" with Kilnshore, while **Highshore / Kilnshore** creates a deliberate high-vs-low pair. |
| **Middle Class District** | **Loomgate** | **Broadmarket** | Ties directly to Dunmow's linen trade and main land gate. |
| **Poor District** | **Kilnshore** | **Sootbank** | Grounds the ward in Dunmow's pottery kilns and lakeshore. |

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
| **Poor** | Brothel / Parlor House | **Cherry Tree House** | Building euphemism *(no "The")* | Sybil's Parlor |

*(Also noted from the audit: `East Gate`, `North Gate`, and `Market Square` already appear in other towns — we can give Dunmow's gates distinct names like **The Vale Gate** and **The Kiln Gate**, and call its market plaza **Loom Square** or **The Market Cross** once we finalize.)*

---

## 5. Storekeepers & Business Proprietors

The primary NPC the player deals with at each store or business. Every name, surname, and physical silhouette has been checked against all existing lorebooks (`lorebook-data.js`, `lorebook-port-valen.js`, `lorebook-langston.js`, `lorebook-hartwell.js`, `lorebook-harwick.js`, `lorebook-timbermouth.js`) and `startup.txt` so no name collides and no physical description echoes another merchant in the game. Written to `NARRATIVE_GUIDELINES.md` §6 (2–3 concrete lasting cues, no wash-off marks, plain everyday wording).

### Castle Hill (Civic District)

- **Gilded Scales Exchange (Bank) — Dallin Breck** *(Dwarf man, late 40s)*
  A broad, compact dwarf man in his late forties with fair freckled skin, pale blue eyes, and a thick copper beard braided into two neat tails tucked inside his coat. He wears a dark green wool vest over crisp white sleeves with two thick silver rings on his right hand, and rests a thumb missing its nail along the edge of his brass scale.
  *(Distinct from Port Valen's Maris Quillon & Corwin Ashe, and from older grey-bearded dwarf smiths.)*

- **Telford Books & Paper (Bookstore & Stationer) — Barnaby Telford** *(Halfling man, early 30s)*
  A slight, quick-moving halfling man in his early thirties with a sharp chin, bright hazel eyes, and a mop of unruly dark red hair sticking up at the crown. He wears a worn brown wool jacket with leather patches at the elbows, a flat ivory bookmark tucked into his breast pocket.
  *(Distinct from Port Valen bookseller Aldren Saye and older halfling draper Tobias Selby.)*

### Larkridge (Wealthy District)

- **Hargrave & Son, Goldsmiths (Jeweler & Signet-Cutter) — Gilbert Hargrave** *(Human man, late 50s)*
  A compact, immaculate human man in his late fifties with a smooth bald head, bushy white eyebrows, calm brown eyes, and a wide, neatly waxed white mustache over a bare chin. He wears a spotless dark slate wool coat with silver buttons and clean white cuffs, holding a small folding brass magnifying glass in his palm rather than on his eye.
  *(Distinct from Port Valen jeweler Cassia Rell and bald bearded smith Ivo Thwaite.)*

- **Velvet Cuff Tailors (Fine Tailor) — Bastian Crewe** *(Tiefling man, mid-30s)*
  A slim, upright tiefling man in his mid-thirties with warm amber skin, straight pale horns sweeping cleanly back from his brow, wavy dark brown hair cut neatly at the collar, and steady dark eyes. He wears a tailored burgundy linen shirt with tight buttoned cuffs and a row of thin brass tailoring pins stuck neatly along his left forearm sleeve.
  *(Distinct from Port Valen tailor Idris Fenwick, Hartwell clothier Ilsa Darrow, and every existing female tiefling NPC.)*

- **The Plum & Boar (Upscale Supper House) — Linnea Arden** *(Elf woman, appears mid-40s)*
  A poised, graceful elf woman who looks to be in her mid-forties, with warm golden-brown skin, high cheekbones, and rich chestnut hair twisted into a low knot behind her pointed ears. She has calm dark green eyes, a faint crescent scar near her collarbone, and wears a cream linen blouse beneath a fitted dark navy vest.
  *(Distinct from pale-haired elf NPCs Alyndra and Sable, and from Valen/Vale innkeepers Honora Lisle, Renata Dray, and Ione Brackett.)*

### Loomgate (Middle Class District)

- **The Three Chestnuts (Main Coaching Inn) — Gideon Platt** *(Human man, early 50s)*
  A stocky, broad-chested human man in his early fifties with a clean-shaved jaw, thick reddish-brown sideburns fading to grey, a flat nose, and deep crinkles around bright amber eyes. He is missing the top joint of his left little finger, and works behind the tap in a faded blue checked shirt with the sleeves rolled to his elbows and a wide leather belt.
  *(Distinct from Harlan Vetch, Willem Halstead, and every female Vale innkeeper.)*

- **Corner Oven Bakehouse (Bakehouse & Cookshop) — Jasper Briggs** *(Human man, late 20s)*
  A tall, lanky human man in his late twenties with a narrow sun-freckled face, bright blue eyes, and curly straw-blond hair pushed back off his forehead with a plain leather band. Pale oven-burn marks crisscross his long forearms below the rolled sleeves of a loose white linen shirt and a heavy striped cloth apron.
  *(Opposite Port Valen's Mother Marda in age, gender, and build; distinct from young bearded herbalist Tomlin.)*

- **Rope & Crock Provisions (General Store) — Hilda Griggs** *(Dwarf woman, late 30s)*
  A solidly built dwarf woman in her late thirties with thick black hair cut blunt at her jaw, light freckles across the bridge of her nose, and sharp grey-green eyes. She wears a sturdy mustard-yellow canvas vest packed with pockets over a plain cream shirt, with a brass key hanging on a cord around her neck.
  *(Distinct from older grey-braided dwarf women Sigrin, Dagna, and Yara, and from human/half-orc general store owners Hollis, Marlow, Pell, Webb, and Prowse.)*

- **Vale Gate Smithy (Blacksmith) — Gorm Taggart** *(Half-Orc man, mid-30s)*
  A heavy-shouldered half-orc man in his mid-thirties with smooth slate-grey skin, neat blunt lower tusks, and calm dark brown eyes. His coarse black hair is shaved close at the sides and tied into a short stub at the back, and he wears a thick brown leather apron over bare muscular arms marked by a row of pale, healed link scars around his right wrist.
  *(Distinct from dwarf/human smiths Torvald, Durgan, Halda, Holt, and Thwaite, and from green-skinned half-orcs Olof, Joan Prowse, and Brinna.)*

- **Loomgate Drapery (Everyday Linen Draper) — Miriam Clough** *(Human woman, early 50s)*
  A heavyset, brisk human woman in her early fifties with dark brown skin, warm dark eyes, a wide gap-toothed smile, and short natural black hair coiled tight against her scalp. She wears a loose bleached linen tunic over a dark indigo skirt, with a notched wooden yardstick tucked through her wide leather belt.
  *(Distinct from Ilsa Darrow, Tobias Selby, Idris Fenwick, and Cassia Rell.)*

- **Sabra's Still-Room (Herbalist / Apothecary) — Sabra Oakes** *(Human woman, late 40s)*
  A lean, wiry human woman in her late forties with warm olive-tan skin, sharp cheekbones, keen dark eyes, and short silver-streaked dark curls left loose around her ears. She wears a long ochre linen smock buttoned down the front and a plain soft leather belt pouch, with small silver hoops in both ears.
  *(Distinct from frail elderly herbalist Master Ambrose and young bearded herbalist Tomlin.)*

### Kilnshore (Poor District)

- **Bent Penny Pawn (Pawn Shop / Fence) — Niles Fisk** *(Half-Elf man, late 50s — appears early 40s)*
  A short, narrow-shouldered half-elf man who looks to be in his early forties, with thinning sandy-blond hair combed straight back from a wide forehead, bright restless green eyes, and a neat pointed chin marked by a small pale cleft scar. He wears a faded brown wool coat with patched cuffs and two plain brass rings on his long, nimble left fingers.
  *(Distinct from gaunt spectacled appraiser Simeon Penn and dark-haired half-elf enforcer Martin Crake.)*

- **Cherry Tree House (Brothel / Parlor House) — Sybil Harker** *(Human woman, early 50s)*
  A plump, sharp-eyed human woman in her early fifties with fair rosy skin, rich auburn hair piled loose with carved wooden pins, lively dark brown eyes, and a small mole beside her upper lip. She speaks with a low, raspy laugh and wears a deep teal wool dress under a dark knitted shawl, with a heavy ring of brass keys tucked into her waist sash.
  *(Distinct from slender raven-haired Angel, lean dark-haired Ilyra Fen, and stern spectacled landlady Mistress Kess.)*

---

## 6. Layer 1 Hub Descriptions (Place Only)

Draft Layer 1 ("Place") descriptions for each district hub, written to `NARRATIVE_GUIDELINES.md` and `QUEST_DESIGN_RULES.md` §5 rules: fixed geography, architecture, landmarks, and lingering smells only (no weather, no time of day or light, no people or active crowds, no em dashes).

### Civic District (Layer 1)

The road climbs from the lower town through a broad stone gatehouse onto the highest ground inside Dunmow's walls, where wide pale paving stones replace the cobbles. At the top of the rise stands Dunmow Castle, a square stone stronghold behind thick outer walls and corner watchtowers, with House Gault's deep blue banners bearing the golden horse hung above the main gate. Beside the castle forecourt sit long stables with slate roofs, a gravel muster yard ringed by hitching rails, and squat windowless stone granaries with heavy barred doors.

Across the open square stand the stone halls that run the city and the Vale. Dunmow Hall rises broad and two stories tall behind worn stone steps and wide arched doors bearing House Gault's arms, with tall upstairs windows overlooking the square and wooden notice boards bolted beneath its deep front eaves. Tucked beside its east wall sits a small bookseller and stationer's shop, its display window stacked with bound books, rolled maps, and bundles of blank parchment. Opposite stands the Gilded Scales Exchange, a solid grey stone building with brass balance scales hung above oak doors braced with bronze. At the far end of the square rises the Minster of the True Sun, its pale stone tower topped by a carved sunburst, with a covered side shrine to Saint Althea near the steps and a quiet walled cloister along its north wing marked with the closed doorway and rising sun of the Order of Radiant Light. Beyond the low stone wall along the western edge of the rise, Azure Lake stretches wide and flat past the steep roofs of the city below.

### Wealthy District (Layer 1)

This quarter runs along the high ridge overlooking Azure Lake, just below the castle hill and well above the smoky flats to the north. Wide streets of clean, even cobbles wind between tall pale stone townhouses with steep slate roofs, iron gates, and walled courtyards shaded by clipped hedges and fruit trees. Narrow cobbled lanes branch behind the main rows toward smaller stone cottages and carriage houses, while a set of broad stone steps drops down the western bank to a gated wooden landing built for private boats and the ferry across to Oatcroft.

Along the upper street where the ridge meets the road to the castle, polished brass signs hang above quiet storefronts. A goldsmith and jeweler's shop sits behind barred glass windows lined with velvet trays and silver clasps, next door to a fine tailor's parlor displaying bolts of bleached linen and folded wool coats in deep blue and forest green. Across the cobbles stands a handsome timber and stone supper house with curtained upper windows, brass lamps mounted beside its carved front door, and the faint smell of roasted meat, spiced wine, and wood polish lingering around its porch. The air along the ridge carries lake water, damp stone, garden earth, and horse hay from the private stables behind the courtyard walls.

### Middle Class District (Layer 1)

Inside the East Gate, the main road from the Vale opens onto level ground packed with two and three story buildings of plaster and heavy timber. Their upper floors overhang the cobbled lanes beneath steep shingled roofs, with family rooms and attic windows stacked directly above ground floor shops, workshops, and narrow residential courtyards tucked behind the storefronts. Just inside the gate stands a wide coaching inn with an arched stone wagon entrance, fenced stables, and a painted wooden sign overhanging the cobbles, opposite a stone smithy whose brick chimney and open forge yard smell of coal, iron, and scorched hoof. Farther in, the street widens into Market Square around a stone town well, a roofed market hall, public weighing scales, and a general store stacked to its eaves with barrels, coils of rope, clay jugs, and iron lanterns.

From the north side of the square, the lanes narrow into Weaver's Row, where long timber workshops hold broad wooden looms and shelves of rolled Dunmow linen beside a linen draper's shop hung with practical cloaks, shirts, and sturdy leather boots. On the corner opposite the market hall stands a low brick bakehouse and cookshop with wide chimneys and wooden counter shutters that carry the smell of yeast, baked bread, roasted mutton, and thick stew. Down a quiet stone side lane off the square sits a sheltered herbalist's still-room, its eaves hung with dried lake reeds, forest roots, and bundled herbs beneath a painted mortar and pestle sign, filling the alley with sharp pine resin, dried thyme, and crushed mint.

### Poor District (Layer 1)

Below the weaving lanes, the ground drops to the flat, damp shore along the northern edge of Azure Lake, hemmed in on the east by the city's outer stone wall. The cobbles give way to rutted dirt and gravel tracks flanked by sagging timber tenements built right against the inside of the wall, their weathered boards patched with spare planks and laundry ropes strung from window to window. Along the open yards nearer the water stand rows of squat, round brick pottery kilns stained black around their vents, beside long wooden drying sheds stacked with pale unbaked clay pots and roof tiles. Beyond the kilns lie muddy clay pits and shallow wooden troughs used to soak and bleach rough flax, leaving the low lanes heavy with the sharp smells of charcoal smoke, wet clay, sour reeds, and damp earth.

Along the lakeshore itself, weathered wooden piers and cargo slips reach out into the shallow water where wide flat barges from Reedmere tie up beside smaller fishing boats and wooden racks for drying nets. Small, damp brick and timber cottages crowd the muddy alleys behind the shore alongside cheap bunkhouses and basement drinking rooms. Near the barge landing sits a cramped pawnbroker's shop with barred windows crowded with old brass kettles, hand tools, dented helmets, and secondhand coats, its heavy back door opening onto a narrow dead-end alley. Two turns down toward the wall stands a crooked timber house with shuttered windows, red glass lanterns hanging over the front door, and a plain unpainted side entrance tucked out of sight behind a woodpile.

---

## 7. Keeping Dunmow Distinct from Port Valen

| Aspect | Port Valen | Dunmow |
|---|---|---|
| **Size & Feel** | Sprawling merchant-port metropolis | Compact medieval feudal capital (~4,500, large walled town feel) |
| **Power** | Merchant councils, Factors, Gilded Scales | Feudal Countess (House Gault), landed vassals, slow courts & bloodlines |
| **Waterfront** | Ocean harbor, tide-gates, iron wharves, big ships | Freshwater **Azure Lake**, flat clay barges, fishing skiffs, pleasure ferries |
| **Wealthy Class** | Merchant patricians & shipping magnates | Old-blood nobility & landed gentry (some rich, some quietly broke) |
| **Working Engine** | Docks, warehousing, sea trade, finance | Linen looms, clay pottery kilns, grain/livestock market, garrison supply |
| **Poor Quarter** | Industrial dock slums & organized syndicate (Black Oath) | Sooty kiln-workers, mudshore fishermen, rural migrants, back-room lenders & lake smugglers |

---

## 8. Next Decisions to Work Through

Once the overall 4-district shape feels right, we can fill out the next layer together:

1. **Final District Names:** Pick or tweak names for each of the four districts (and the city's two main gates + the castle's name).
2. ~~Faith & Temple~~ — **Settled:** Temple of the True Sun (Sun-Father high altar + Saint Althea side shrine) with an attached **Chapterhouse of the Order of Radiant Light** in the Civic District.
3. **Magic & Arcane Shops:** Decide how prominent magic is on the street (e.g. one formal mage/reagent shop in the Wealthy Ward + one practical apothecary/enchanter in the Middle Ward + underground hedge-work in the Poor Ward?).
4. **Core Places of Interest (Hub Menus):** Decide how many playable locations each district gets (e.g. 3–5 per district: inn, shops, market, civic hall/contract board, guild/craft hub, shady spot).
5. **Local Factions & Friction:** Decide if Dunmow has a homegrown underworld/smuggler ring (or loose local crews rather than a Port Valen-style syndicate), plus key guild or court rivalries.
6. **Named NPCs & Existing Callbacks:** Place canonical faces (Countess Avelina, Jessamy, Felix Drury, Lady Harcourt, etc.) and build out the district cast.
