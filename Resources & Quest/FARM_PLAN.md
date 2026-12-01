# The Pellam Farm: plan

Status: **Phases 1 to 5 built 2026-11-30** (see §13); Phase 6 is next (drafted 2026-11-30). Numbers marked *(proposal)* are first guesses to tune.

## 1. What it is

After *Word of Aldis Pellam* (`overdue_peddler`), Merel Pellam means to sell the small farm at the end of the Barleycross Lane: she has a daughter to raise and no one to work the field. The player can buy into it as her **partner**. Merel stays on as **steward** with a share of what it makes, runs it while the player is away, and over about two years of game time the farm grows from one tired strip of field into a working holding with livestock, hired hands and extra land. Alongside it, the player earns Merel's trust until she takes him to bed now and then: a casual lover, not a romance (section 11).

The farm is the first entry in a wider **Holdings** system: a rail panel and a JS module that will later hold the Port Valen house, contracts, shares and other businesses.

## 2. Decisions so far (the designer, 2026-11-30)

- **Partnership**, not an outright purchase. Merel keeps her home and a stake; she is a partner, never the player's servant. This is what lets her trust grow honestly.
- **Management first, optional hands-on work.** The farm runs without the player. A few seasonal **work days** are offered, never required (section 6).
- **The daughter is Linnet**, eight at the start (name checked: unused in lore, scenes and RESERVED).
- **The account view is a rail panel called Holdings**, built like the quest journal, not a sidebar block. Merel's physical book in prose is the **account book**. (No "ledger" or "register" in new writing.)
- **Money stays at the farm until collected in person.** Settled weekly; the player collects from Merel. A Timbermouth factor who forwards it for a fee can come later.

## 3. Facts it builds on

- **Barleycross** (tile `fv`, Timbermouth region) is a farming village. The Lane market is `barley_farm` in `tools/market_defs.json` (purse 900, depth x3). Wenna Hart is the village head.
- **Calendar:** 12 months of 30 to 32 days. Spring = Aries, Taurus, Gemini; Summer = Cancer, Leo, Virgo; Autumn = Libra, Scorpio, Sagittarius; Winter = Capricorn, Aquarius, Pisces. `current_season` is set in `calendar.txt`.
- **World economy** (`world.js`): seasons, seeded shocks and named events (blight, murrain, fire, a regional hard winter) per settlement, deterministic from `world_seed`. The farm reads these, so a blight at Barleycross hits the player's field for the same reason it moves prices.
- **Port Valen holding** (`54_port_valen_holdings.txt`, `port_valen_holdings.txt`): the deed costs 80 gold; upgrades cost 6 to 12 silver. It earns nothing today. It becomes the second Holdings tab.
- **Income yardstick:** trading earns roughly 20 to 30 copper a day. The farm must sit near that, not above it (section 9).
- **Existing story hooks:** `bc_pouch_returned`, `bc_wenna_goodwill`, `lsf_dead_buried` (Aldis buried in the Longshade's Trampled Clearing), Odda Pellam at the Green Branch (Aldis's aunt), Ambrose in Port Valen (Aldis was his supplier), the drying frames at the farm.

## 4. The people

**Merel Pellam**, early thirties, widow, steward. Practical, proud, tired. She knows the land and the village; she does not know money beyond the Lane market. She keeps the account book and reports on each visit. Her mood and trust grow through shared work and kept promises, and fall when the player neglects the farm or takes more than the share agreed.

**Linnet Pellam**, eight at the start, about ten by the end. Feeds the hens, watches the gate, asks the player blunt questions. She ages with the calendar (a birthday beat each year). She is one of the trust gates: Merel brings no man into the house where her daughter sleeps until Linnet has accepted him. She stays out of danger in ordinary play so the one quest where she is in danger carries weight.

**Hired hands** (named when hired, section 7): day labourers at harvest, a year-round hand, later a shepherd boy and a dairymaid. Each has a wage and a line or two in Merel's reports.

## 5. The deal (Phase 1 quest: "The End of the Lane")

- **Trigger:** `peddler_stage = "resolved"` and at least a set time after the report *(proposal: 14 days)*. A "for sale" notice on the Barleycross notice post, and Merel mentions it if the player visits.
- **Merel's position:** she owes a little (seed, Aldis's funeral), the field went half-sown, and a Timbermouth buyer has offered a low price for the land alone. Selling means moving in with her sister.
- **The offer:** the player buys a half share and clears her debt *(proposal: 25 gold total, 20 with `bc_wenna_goodwill`; see section 14)*. Merel stays as steward and keeps her half of the profit. `bc_wenna_goodwill` lowers the price (Wenna forgives the seed debt she is owed) and a Persuasion or Insight check can shape the terms.
- **Terms written into the account book:** the split *(proposal: half each after wages and upkeep)*, what Merel may spend without asking *(proposal: upkeep and wages only)*, and what needs the player (land, livestock, buildings, hiring).
- **The player can decline.** The farm is sold to the Timbermouth buyer after a while and Merel leaves; the arc closes. One line from Wenna later.

## 6. The core loop

**The player decides by visit, the farm runs by week.**

On a visit, at the farm:
1. **Merel's report:** what grew, what was sold, what went wrong, what she spent, what is waiting. Short, in her voice, two to five lines.
2. **Collect** the player's share (coin held at the farm).
3. **Decide:** plant (per field, in season), buy or sell livestock, hire or let go, build, buy land, set what Merel sells and where.
4. **Optional work day** when one is in season (below).
5. **Merel and Linnet beats** if one is due (section 10).

**The weekly tick** (worked out from days elapsed when the player next arrives, like `world.js`, so nothing runs in the background): crops grow by season; livestock eat stores and produce (eggs, milk, wool, young); wages and upkeep are paid; Merel sells surplus at the Lane market within its purse; the player's share accrues; events apply.

**Work days** (optional, one day of game time, one skill check; success raises that season's yield, failure costs nothing but the day). Skipping one means Merel hires an extra hand, which shows as a wage line.
- Spring: ploughing and sowing (Athletics).
- Lambing, once there are sheep (Medicine or Animal Handling).
- Summer: haymaking (Athletics or Survival).
- Autumn: harvest (Athletics), then slaughter and salting (Survival).
- Winter: mending and hedging (an Artisan check, or Athletics).

Each work day carries a short scene with Merel or Linnet. This is where Merel's trust grows in small steps.

## 7. What the farm can become

| Stage | What | Notes |
| --- | --- | --- |
| Restore | Mend the gapped hedge, repair the byre, clear the weeded half of the field, buy or borrow a plough | First tasks after the deal. Cheap, quick payoffs. |
| Field crops | Barley, oats, rye, beans, roots, flax | Each with a sowing season and a harvest season. Flax feeds the cloth chain. |
| Garden | Kitchen garden, herbs | Small steady income; herbs tie to cooking and alchemy. |
| Small livestock | Hens, geese, pigs | Eggs and fowl; pigs eat scraps and are salted in autumn. Geese echo the Esthorpe markets. |
| Large livestock | A milk cow, an ox, sheep | Milk and cheese; the ox replaces the borrowed plough; wool feeds the cloth chain the markets already model. |
| Long payoff | An orchard, beehives | A year before they yield; suits a two-year arc. |
| Land | The neighbour's fallow strip, a common grazing lease from Wenna Hart, a woodlot | Each a small quest or negotiation, not just a purchase button. |
| Buildings | A barn (more stores), a drying shed (Aldis's frames, made permanent), a dovecote, a mill share | Barn capacity is what lets a harvest glut wait for a better price. |
| Workers | Harvest day labourers, a year-round hand, a shepherd boy, a dairymaid | Wages are the main running cost. Merel can only manage so many before an overseer is needed (a late upgrade). |

### 7a. A home of your own (the designer, 2026-11-30)

The straw bed in the loft over the byre is where the player starts, not where they stay. Building up a proper home on the farm is its own track, slow and paid for in stages, and it is what makes the farm feel like the player's homestead (and gives Merel a reason to visit them, not only the other way round). *(Proposal, to plan with Phase 5's buildings.)*

1. **The loft, made decent:** a raised bed frame, a wool mattress, a chest, a shutter on the gable. Cheap; the first thing a player can do.
2. **A cottage of the player's own** on the corner of the plot: a one-room cob cottage with a hearth (cooking at home), a proper bed (a better night's sleep than the loft), and a washtub.
3. **Improvements over time,** in the spirit of the Port Valen house upgrades: a second room, a kitchen garden, a porch and bench, a cellar for stores, glazed windows.
4. **Once built,** the cottage is the player's bed at the farm. It is also a gate: the Harvest Home night and every lover scene after it need it (§11).

The loft stays as the free fallback. Costs follow the labour-and-materials rule; the cottage itself is a few weeks of a builder's and a thatcher's work, so gold, not silver.

## 8. Ties to systems that already exist

- **Seasons and weather zones:** what can be sown or harvested; a hard winter costs fodder and thins the herd.
- **World events:** blight lowers a crop's yield; murrain kills stock; fire hits stores. Same seed, same days as the market events, so the player hears about it in the price rumors too.
- **Markets:** Merel sells only at the Lane, within its purse. Larger sales mean a wagon to Timbermouth, which uses the escort yards and lines.
- **Cooking, crafting, alchemy:** the farm's produce is usable as ingredients; the player can take goods from the stores instead of their share.
- **Ambrose's supplier contract:** the farm can pick up Aldis's old Longshade gathering trade for Ambrose. A hired gatherer goes in, or the player does. This ends Aldis's story well and is a separate holding line.
- **Insignia and boards:** none needed for farm work, but farm trouble can post to the Barleycross notice post.

## 9. Money (the designer's cap, 2026-11-30)

- **Rule:** the farm must not outearn trading. Active trading makes about 2 to 3 silver a day over the ~200 days a year a player trades (40 to 60 gold). A fully built farm pays the player **at most 20 to 30 gold a year** after every expense (wages, seed, feed, tax, bad seasons): about 5.5 to 8 copper a day over the 365-day calendar year. It is passive income on top of everything else, a return on the money put in, so it sits below a labourer's day wage on purpose.
- **Base farm** (one field, 12 hens; Phase 2, built): about 6.5 gold a year to the player (~1.8c a day).
- **Mid farm** (two fields, cow, pigs, a hand): about 12 to 15 gold a year.
- **Full farm** (land, sheep, cattle, orchard and bees yielding, barn, workers): 20 to 30 gold a year, the cap.
- **Wages:** a farmhand is about 5 copper a day with board and a bed in the village (below the 8 to 10 copper of town day labour, which includes no board). A year-round hand costs about 18 gold a year, so a full farm takes in roughly 60 to 80 gold to leave the player 20 to 30.
- **Payback:** each upgrade earns back its price over about one season. The big ones (land, orchard) take a year.
- **Pricing** follows the game's rule: labour days and materials against the common wage, not a points system.
- A good harvest held in the barn and sold in the lean months should beat selling at harvest. This is the farm's one real trading decision.

## 10. Quests along the way

Story quests, roughly in order (two years):

1. **The End of the Lane** (the deal, section 5).
2. **The Hedge and the Byre:** first repairs; a neighbour's cow keeps breaking through. Introduces the neighbours.
3. **First Harvest:** a work day, and the first time Merel lets her guard down with the player.
4. **Something at the Fold:** a wolf or fox takes hens or lambs; a fight at night.
5. **The Boundary Stone:** a neighbour claims the fallow strip by an old paper; Wenna Hart judges. Paper against custom, echoing Broadmead.
6. **The Taxman** (first time a quest, then yearly; section 10a).
7. **The Clearing** (the turn in her trust): Merel asks the player to take her to where Aldis lies (`lsf_dead_buried` changes the scene).
8. **Linnet Goes Missing:** she sets off toward the Longshade, the way her father did. Her acceptance of the player follows.
9. **The Hard Winter:** the village is short and the farm has stores. A choice between profit and neighbours.
10. **Harvest Home:** the festival and the dance.
11. **Harvest Home night:** Merel takes the player to bed for the first time. From then on she is a casual lover (section 11).

### 10a. The land tax (the designer, 2026-11-30)

The Reach has no lord: it answers to the Gilded Scales through the Factor's Hall in Timbermouth. So the tax is a plain **land rate**, collected once a year by an assessor from the Hall.

- **When:** once a year, after harvest *(proposal: in Scorpio, the middle month of Autumn)*. The first visit is a quest; after that it is a yearly event.
- **Only if there is something to tax.** The assessment counts land, livestock and stores. A farm with nothing taxable gets no visit.
- **How it is paid, in order:** coin held at the farm; then the player's purse if the player is there and chooses to pay; then **in kind**: stores first, then livestock (the least valuable first). Land is never taken.
- **Merel puts tax money by.** Through the year she holds back a share of the income for the tax, and the Holdings panel shows it as its own line, so the bill is never a surprise.
- **The player can argue the count.** Investigation or Persuasion against an over-counted herd or a wrong field measure lowers the bill; failure changes nothing. This echoes Daven Marsh's double books in Oxworth without repeating them.
- **When the player is away,** Merel pays from the farm's coin and reports what was taken, if anything.
- **The rate** *(proposal)*: about one tenth of a year's expected yield, so it stings in a bad year and is routine in a good one.

Smaller repeatable events (no quest entry): stolen sheep, a sick cow, a broken plough, a peddler at the gate, a good-price rumor from Timbermouth.

## 11. Merel as a lover (the designer, 2026-11-30)

This is **not a romance arc**. It is what the player has to do before Merel will take him to bed now and then. No courtship, no marriage, no happily-ever-after, and **no exclusivity**: the player is free with any other woman, and Merel neither asks nor minds.

- **Pacing by the calendar.** Nothing for at least one full season after the deal. She is newly widowed, and she is practical about it, not sentimental.
- **Earned by trust, not dialogue options.** A trust value moves with work days, fair shares, help in the hard winter, the Clearing, and Linnet.
- **Three gates:** the Clearing (section 10, quest 7), Linnet's acceptance (quest 8), and **a proper home of the player's own on the farm** (the cottage, §7a step 2; the designer, 2026-11-30). Merel takes no man to bed in a byre loft. The earlier trust beats play without the cottage; only the Harvest Home night (quest 11) and everything after it wait for it.
- **After that:** an occasional night at the farm, the way Lina Verner works in Palmcote (a bed, sometimes a meal, a timed benefit if wanted). Merel stays the farm's steward and partner; nothing about the business changes.
- **The player can decline** at Harvest Home and stay partners only; the farm runs the same.
- **Later:** an AI roleplay file for Merel (`rp.js`), using the knowledge pools and memory, like Lina Verner. Not part of the first phases.

## 12. The Holdings panel

- **A rail button "Holdings"** opening a full panel, like the quest journal (`questjournal.js`/`.css`). Not the sidebar: it is full, rebuilds every 400 ms, and folds into the strip on narrow screens.
- **Tabs, one per holding:** the Pellam farm, then the Port Valen house, later contracts and shares. A **Summary** tab shows the month's and all-time totals.
- **Per holding:** fields and what is planted, livestock, workers and wages, stores in the barn, this week's income and costs, Merel's share, coin waiting to be collected, and the last 8 to 12 weeks.
- **One module, `holdings.js`:** each holding is a table entry with its own weekly-tick rules, so a new business is data, not new code. ChoiceScript tells the story and settles coin and goods only, as with the trade panel.
- **No on-screen instructions** in the panel; it shows state.

## 13. Build order

Each phase is playable on its own and is agreed before it starts.

1. **The deal:** quest 1, the partnership flags, Merel and Linnet in the lorebook, the farm as a place. **Built 2026-11-30** (`quests/pellam_farm_deal.md`).
2. **The holdings engine and panel:** `holdings.js` with one holding, the weekly tick for one field and hens, Merel's report, collecting the share, the Holdings rail panel.
3. **Field crops and work days:** sowing and harvest by season, the work days, barn stores, world-event effects.
4. **Livestock.** **Built 2026-11-30** (`quests/pellam_farm_phase4.md`), with Something at the Fold (quest 4). Phases 2 and 3 likewise built (`phase2.md`, `phase3.md`).
5. **Land, buildings and workers.** **Built 2026-11-30** (`quests/pellam_farm_phase5.md`): hired hands, the barn, orchard, hives, mill share, grazing lease, the yearly tax, the player's cottage (5c), and The Boundary Stone (5d, `quests/pellam_boundary_stone.md`).
6. **Story quests and Merel's trust gates,** slotted between phases 3 and 5 as their triggers become available. **Spec drafted 2026-11-30, not approved** (`quests/pellam_farm_phase6.md`).
7. **The Port Valen house** as a second Holdings tab, then contracts and Ambrose's supplier line.
8. **Merel's AI roleplay file.**

## 14. Open questions, answered (the designer approved, 2026-11-30)

1. **Does the deal need *Word of Aldis Pellam* finished?** *Proposal: yes.* Merel offers a partnership only to the person who brought her word of Aldis; a stranger would just be a buyer. The posting never lapses, so no player is locked out, and it keeps the whole arc one story.
2. **The price.** *Proposal: 25 gold for the half share, which clears her debt; 20 gold with `bc_wenna_goodwill`* (Wenna forgives the seed debt she is owed). That is under a third of the Port Valen deed, which fits a tired half-farm, and it pays back over about the first year.
3. **A bed at the farm.** *Proposal: from Phase 1,* a straw bed in the loft over the byre (free sleep, as at the Port Valen house). A proper bed is a later building upgrade. Once Merel is a lover, the player can also spend the night in the farmhouse.
4. **Neglect.** *Proposal: no punishment beyond what is lost.* Merel keeps the farm running and the coin waits; the player simply misses work-day bonuses and decisions. After a long absence *(proposal: 60 days)* her first line on return is cooler and trust drops a little. The partnership never ends from absence alone; only taking more than the agreed share, or leaving the tax unpaid when the player could cover it, strains it seriously.
5. **Linnet's age and the pace.** *Proposal: she is eight at the deal and turns a year older each Aries,* so ten by the end of a two-year arc. Story beats are gated on time and season, not on how fast the player plays; a fast player waits for the season, a slow one finds them waiting.
6. **Other companions.** *Settled:* the game is solo play, so no companion handling. Merel never asks for exclusivity (section 11).
7. **The panel's look.** *Proposal: the quest journal's frame,* with its own tabs, so the rail panels read as one set.
