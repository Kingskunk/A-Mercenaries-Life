# Pellam farm, Phase 5: land, buildings, the cottage, hired hands

Status: **approved 2026-11-30 with the picks in §10. 5a built 2026-11-30** (`web/mygame/holdings.js` labour, hands and wages, the third field, the lease, barn, orchard, bees, mill share and the yearly tax; `tools/check_holdings.js` Phase 5 rules; the panel's work, buildings and tax rows). **5b built 2026-11-30**: in `pellam_farm.txt`, "Talk over hiring hands" (a farmhand, Hob; a second, Wat, only while the farm is short; a shepherd boy, Davy, with a flock; letting each go; each named the first time, later described) and "Talk over building and planting" (the barn, the orchard, three hives at half price; the mill share at full price); in `green.txt`, the grazing lease asked of Wenna Hart by day, once; Merel's report lines for the shortfall, apples, honey, the mill rent and the tax. Hob, Wat and Davy added to RESERVED. 6 `pf5_*` play scripts. **5c built 2026-11-30**: "[8 Gold Crowns] Have a cottage of your own built" in Merel's business menu (quoted once; three weeks); the yard shows it going up, then finished (`pf_cottage_done_page`); "Go into your cottage" opens the place `pf_cottage_home`: training, a hot wash in the tub (hygiene Clean), a private room's sleep with the permanent-home rule, the hearth and oven as a cooking site (`crafting.txt` "pellam_cottage"), well water; the Fold can wake you there. The panel lists it. 6 `pf5c_*` scripts. Backdrop key `pellam_cottage` falls back to the yard until `Wallpaper/Pellam_Cottage_Day/_Night.png` exist (the gen-image run timed out). **5d built 2026-11-30**: The Boundary Stone, `quests/pellam_boundary_stone.md`. Phase 5 is complete.

**As built (three farm-years, events off, every work day):** a fully stocked Phase 4 farm needs exactly Merel's 8 hands. Everything in Phase 5 with no hands: 19.9 gold a year (short: 62 percent of the work covered); with a farmhand: **22.7**, inside the cap. A farmhand hired for the third field alone loses money (the shortfall is small), a fair cost of over-hiring. The tax on a fully built farm is about 6.3 gold a year, mostly from the put-by. A week whose tax shortfall comes out of the share may show a negative share; nothing else can. Parent: `Resources & Quest/FARM_PLAN.md` §7, §7a, §9, §10, §10a, §11, §13 (Phase 5). Builds on Phases 2 to 4 (`quests/pellam_farm_phase2.md` to `phase4.md`, `web/mygame/holdings.js`). Numbers marked *(proposal)* are first guesses to tune.

## 1. What Phase 5 adds

The farm grows past what Merel can work alone, so it needs hired hands, and their wages become its biggest cost. Phase 5 also adds:

- **The player's own cottage.** This is the gate for Merel's lover scenes (FARM_PLAN §11).
- **The land tax,** collected once a year.

At the end of Phase 5 a fully built farm pays the player **20 to 30 gold a year** (the cap, FARM_PLAN §9).

Built in four pieces, each checked before the next:

- **5a. The engine and the panel:** labour, hands and wages, the third field, the grazing lease, the orchard, bees, the barn, the mill share, and the yearly tax.
- **5b. The farm pages:** hiring and letting go, building and planting, the lease (at the Hall), the mill share.
- **5c. The cottage:** building it, and the cottage as a place (bed, hearth, washtub).
- **5d. The Boundary Stone** (story beat 5): the quest that wins the fallow strip.

## 2. Labour: how much the farm can work *(proposals)*

Everything on the farm takes a share of the work, counted in **hands**:

| | hands |
| --- | --- |
| a field | 2 |
| a milk cow | 1 |
| the ox | 0.5 |
| every 10 sheep | 1 |
| pigs | 0.5 |
| geese | 0.5 |
| hens past a dozen | 0.5 |
| the orchard | 1 |
| beehives | 0.5 |

- **Merel, with Linnet's help and the player's work days,** covers **8 hands.** That is exactly a fully stocked Phase 4 farm, so nothing already built gets worse.
- **Past 8, the farm is short of hands:** every yield on the farm drops in proportion (8 of 10 hands covered means 80 percent of everything). Merel's report says so ("the beans went in late; the hedge is still down").
- **Hired hands cover the gap:**
  - **A farmhand:** +4 hands, **5 copper a day** with board and a bed in the village (FARM_PLAN §9), about **18 gold a year**.
  - **A shepherd boy:** +2 hands, sheep and geese only, **2 copper a day**.
- **Wages come out of the takings** every week, before the split. Hands are hired and let go at the farm and are named in Merel's report (names in 5b).

## 3. Land *(proposals)*

- **The fallow strip:** the neighbour's strip beside the farm, a third full-size field. It's won through **The Boundary Stone** (5d). After the quest it can be bought for 6 gold, or leased for 1 gold a year if the quest went against the player.
- **The grazing lease on the common,** from Wenna Hart at the Gathering Hall: **5 silver a year.** It raises the common's limits to **20 sheep and 12 geese.**

## 4. Buildings and long payoffs *(proposals)*

The player pays half and Merel the other half, as for stock (Phase 4 §2).

| | Cost (full) | Takes | What it does |
| --- | --- | --- | --- |
| **A barn** | 6 gold | 3 weeks | Held grain no longer spoils (holding pays about 20 percent more, not 10); the grain reserve rises from 40 to 120 bushels |
| **An orchard** | 3 gold (saplings, a hedge) | one year to bear | Apples in Libra, about 4 gold a year from the second autumn; 1 hand |
| **Beehives**, three skeps | 1 gold | the first summer | Honey and Beeswax (both catalog goods) in late summer, about 2 gold a year; 0.5 hands |
| **A share in the Barleycross mill** | 15 gold, all the player's | — | Rent from the miller at Martinmas-time (Scorpio): about 1.5 gold a year to the player; no hands, no split (it's the player's alone) |

The drying shed and dovecote stay ideas for later; the mill share and the barn do their jobs.

## 5. The land tax, collected (FARM_PLAN §10a) *(proposals)*

- **Once a year in Scorpio,** after the harvest, the assessor's due comes out of the **put-by**, which Merel holds back all year.
- **The rate** is a tenth of the year's expected yield. It's paid from the put-by first, then the player's waiting share, then in kind: grain, then the least valuable stock. Land is never taken.
- **Merel's report** says what was paid. The panel's put-by line resets.
- **The quest version of the first visit,** where the player is there and can argue the count, is a Phase 6 story beat (The Taxman, quest 6). Phase 5 only collects.

## 6. The cottage (FARM_PLAN §7a, step 2) *(proposals)*

- **Built on the corner of the plot,** ordered from Merel, who brings a builder and a thatcher from the Lane.
- **Cost and time:** **8 gold, paid in full by the player** (it's the player's own house, not the partnership's), **three weeks** to build.
- **A place of its own,** reached from the yard:
  - A one-room cob cottage under thatch.
  - **A proper bed:** a private room's sleep, and the permanent-home rule.
  - **A hearth:** a cooking site with an oven (crafting.txt `cook_site_eval`).
  - **A washtub:** washing at home.
  - Drinking water from the yard well.
- **Waiting and training** both work there.
- **The loft** stays the free fallback.
- **The gate:** the Harvest Home night and every lover scene after it need the cottage (FARM_PLAN §11). Nothing romantic happens in Phase 5; the cottage only opens the door for Phase 6.
- **Later improvements** (§7a step 3: a second room, a kitchen garden, a porch, a cellar, glazed windows) wait for a later phase.

## 7. The Boundary Stone (5d, story beat 5)

- **The hook:** after the farm has two fields worked and a year's harvest in, Merel mentions the neighbour's fallow strip has stood empty since the old man died. On the next visit a lawyer's clerk from Timbermouth is pacing it with a cord. The same Timbermouth landholder has bought the dead man's paper claim to it.
- **The question:** an old paper says the strip belongs to the Timbermouth man. Village custom says land left fallow past three harvests goes to whoever works it next. This echoes Broadmead's paper against custom.
- **The approach (three routes):**
  - **Investigation:** find the flaw in the paper (a wrong boundary mark, a dead witness).
  - **Persuasion:** win the older villagers to speak for the custom.
  - **History or Insight:** dig out when the strip was last worked, and by whom.
- **The climax:** Wenna Hart hears both sides at the Gathering Hall.
  - **Winning:** the strip is the farm's, for 6 gold to the village chest.
  - **Losing:** the Timbermouth man keeps it, but will lease it for 1 gold a year.
- **Effect:** a third field, and the Timbermouth man becomes a lasting presence on the Lane.

## 8. What it comes to *(proposals, the player's share a year)*

| | per year |
| --- | --- |
| Phase 4, fully stocked | ~19.6 gold |
| The third field (barley) | +4.9 |
| Grazing lease: 20 sheep, 12 geese | +1.9 |
| The orchard (bearing) | +1.8 |
| Bees | +0.9 |
| The barn (holding without loss) | +0.6 |
| The mill share (rent, not split) | +1.5 |
| One farmhand's wage (the extra land and stock need about 4 more hands) | −8.2 |
| **A fully built farm** | **about 22 gold** |

That lands inside the cap, with room for good years (bumper harvests, a held winter price) to reach 25 to 28. Bad years fall below 20.

## 9. Checks

- **`check_holdings.js`:**
  - labour (no shortfall up to 8 hands; yields fall in proportion past it; a hand restores them)
  - wages every week
  - the third field
  - lease limits
  - the orchard's year of waiting
  - the bees' late-summer yield
  - the barn removing spoilage and raising the reserve
  - the mill rent unsplit
  - the tax paid from the put-by, then the share, then in kind
  - the full farm inside 20 to 30 gold
  - refresh safety
- **Play scripts:**
  - hiring and letting go each hand
  - each building (and short purse), and buying the mill share
  - the lease at the Hall
  - the cottage: ordering it, waiting out the build, then sleeping, cooking and washing there
  - The Boundary Stone: each route, winning and losing
- **A headless-browser look** at the panel's new rows (hands and wages, buildings, the tax).

## 10. Questions for the designer

1. **The labour rule:** Merel covers 8 hands (a full Phase 4 farm), yields drop in proportion past that, and hired hands fill the gap. Fine?
2. **The cottage at 8 gold, paid in full by you,** three weeks to build: fine?
3. **The mill share** as a no-labour investment, 15 gold for about 1.5 gold a year (10 percent), all yours: keep it, or drop it?
4. **The land tax** collected automatically from Phase 5, with the confrontation (The Taxman) in Phase 6: fine?
5. **Build order: 5a, 5b, 5c (the cottage), then 5d** (my pick), or the cottage first, since it's the gate?
