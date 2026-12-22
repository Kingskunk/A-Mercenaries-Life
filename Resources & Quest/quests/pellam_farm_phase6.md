# Pellam farm, Phase 6: story quests and Merel's trust gates

Status: **approved 2026-12-02 with every pick in §12 as written. 6a and 6b built 2026-12-02 (The Hedge and the Byre, The Taxman, The Clearing); 6c built 2026-12-02 (Linnet Goes Missing, The Hard Winter); 6d built 2026-12-02 (Harvest Home, the night, Merel's visits); 6e (optional) in progress: the rick fire and the lost ewe built 2026-12-03.** Parent: `Resources & Quest/FARM_PLAN.md` §7a, §10, §10a, §11, §13 (Phase 6). Builds on Phases 1 to 5 (`quests/pellam_farm_deal.md`, `pellam_farm_phase2.md` to `phase5.md`, `pellam_boundary_stone.md`, `pellam_farm_stabling.md`). Numbers marked *(proposal)* are first guesses to tune. My picks for the open questions are in §12.

## 1. What Phase 6 adds

The farm already works as a game. Phase 6 is the story around it: the people of the Lane, the first visit from the Timbermouth tax assessor, the two beats that turn Merel's trust, the winter that tests the farm, and the Harvest Home night. After that night, Merel is the player's occasional lover, the way Lina Verner is in Palmcote.

**The designer's ruling stands (FARM_PLAN §11):** this is not a romance. No courtship, no marriage, no exclusivity. Merel neither asks nor minds about other women. The player can decline at Harvest Home and stay partners; the farm runs the same.

Already built from FARM_PLAN §10: The End of the Lane (1), First Harvest (3), Something at the Fold (4), The Boundary Stone (5). Phase 6 builds the rest:

| Piece | Quests | Why together |
| --- | --- | --- |
| **6a** | The Hedge and the Byre (2); The Taxman (6) and its yearly beat | The early quests. Neither touches the trust gates; both can play on a farm that is already running. |
| **6b** | The Clearing (7); the trust rules (§3) | Gate 1, and the trust bookkeeping every later piece reads. |
| **6c** | Linnet Goes Missing (8); The Hard Winter (9) | Gate 2, and the winter choice. |
| **6d** | Harvest Home (10); Harvest Home night (11); Merel's visits after it | Gate 3 (the cottage) closes here. |
| **6e** *(optional, last)* | Cottage improvements; small repeatable farm events | Polish that can slot in anywhere. |

Each piece is built and checked before the next, as in Phases 3 to 5.

## 2. When things happen (the calendar)

The farm year runs Aries to Pisces (`holdings.js yearDay`, 360 days; the grain harvest is 1 Scorpio, year day 210; winter from 1 Capricorn, year day 270).

| | When | Where |
| --- | --- | --- |
| The Hedge and the Byre | The first spring or summer visit after the deal, by day | The yard |
| The Taxman | The assessor's window, mid-Scorpio (year days 215 to 224), by day, the first year the farm has something to tax and the player is there | The yard |
| The Clearing | Any visit from one full season after the deal, with trust 3+, not in winter or severe weather | The yard, then the Longshade |
| Linnet Goes Missing | The first visit 7+ days after the Clearing, by day | The yard, then the road toward the Longshade |
| The Hard Winter | The first winter visit while the world has a regional hard winter on (`holdings.js regionalHardWinter`); if none has come by the farm's second winter, that winter counts | The yard, the common |
| Harvest Home | Late Scorpio, year days 235 to 239, Dusk and Night, every year | The common (green.txt) |
| Harvest Home night | The same night, once every gate is met | The cottage |

A new variable, `pf_deal_day` (the campaign day the half share was signed), is needed for "one full season after the deal". Old saves need no support.

## 3. Trust (6b)

`pf_trust` already exists. Sources so far:

| Source | Trust |
| --- | --- |
| The deal's trust check (pass 2, plain yes 1, fail 0) | 0 to 2 |
| A successful work day (plough, harvest, lambing, haymaking, slaughter) | +1 each success |
| First Harvest | +1 |
| Something at the Fold, won | +1 |

Phase 6 adds:

| Source | Trust |
| --- | --- |
| The Hedge and the Byre, settled well | +1 |
| The Taxman, the count argued down or the bribe refused | +1 |
| The Clearing, taken to the end | +2 (and the gate flag) |
| Linnet Goes Missing, Linnet brought home | +1 (and the gate flag) |
| The Hard Winter, the stores shared with the Lane | +1 |
| Taking a large share out while the farm runs short (a week with `pf_rep_short`) | no change *(proposal: nothing negative; Merel says so in the report)* |

Work days repeat, so trust keeps climbing on a worked farm. That is fine: trust is a **floor** for the two big asks, not a meter. **The rule:** the Clearing needs trust 3; Harvest Home night needs trust 6 *(proposal)* plus the three gates. No bar in the interface shows it; Merel's lines change with it.

## 4. 6a. The Hedge and the Byre (quest 2)

**The neighbours.** The Lane gets a family next door: **the Garrows** (the name is already burnt into a pen post at the Common Pasture). Old **Tam Garrow**, a slow, proud halfling smallholder, and his grown son. Their cow, a rangy red beast with one horn, keeps coming through the gapped hedge into the farm's strip. *(Names to check against RESERVED at build time.)*

**Spine:** the cow in the barley (hook) → the gap and the Garrows → three ways to settle it → the hedge mended.

- **Hook (yard, by day):** the cow is in the field, and Linnet is chasing it with a broom.
- **Three approaches:**
  - **Catch and lead the cow home** (Animal Handling DC 12): back to Garrow's gate, which opens the talk on good terms. A failure: she bolts through the young barley and the strip loses a little (a one-off yield note in `holdings.js`).
  - **Go and talk to Tam Garrow** (Persuasion DC 12): he agrees to share the hedge-laying. A failure: he says the hedge is Pellam's to keep, which is the old custom, and the player mends it alone.
  - **Lay the hedge properly yourself** (Athletics DC 12, a day's work, mornings): the gap is closed for good whatever Garrow says. A failure: it holds, but a second break comes in a month (a short repeat beat).
- **Endings:** Garrows friendly (`pf_garrow` "friendly": a neighbour who lends an ox at ploughing and turns up at Harvest Home) or cool (`"cool"`: civil, no favours). +1 trust if the gap is closed by any route.
- **Time:** about an hour, or a day for the hedge.

**Built 2026-12-02** (`timbermouth/barleycross/pellam_hedge.txt`). As specced, with these choices made at build:
- The hook is a **Morning** in Spring or Summer (not severe weather), on a day after `pf_deal_day` (new; set at the Hall), so all three routes are open, including the day-long hedge.
- Every route that closes the gap gives +1 trust. Leading the cow home and talking to Tam both end with the hedge closed: on a pass Tam shares the laying (friendly); on a fail you and Merel stake hurdles across it (cool). Laying it yourself: pass, Tam sees the work and is friendly; fail, `pf_hedge` `"weak"`, cool, Tam not met, and `ph_rebreak` closes it for good (+1 trust) on a daytime visit 30 or more days later.
- Engine (`holdings.js`): `trample` (a tenth off the worked field's harvest that year; the failed cow route) and `setNeighbourOx` (friendly Garrows: the same +5 percent at harvest as the farm's own ox).
- Tam Garrow: `met_tam`, a lorebook entry, RESERVED. His son stays unnamed.
- Play scripts `tools/play_scripts/story/timbermouth/ph_*.json` (each route pass and fail, the rebreak, and the hook staying shut in autumn, on the deal day and in the afternoon); a Dev Hub start.

## 5. 6a. The Taxman (quest 6, then yearly)

The Reach has no lord; the tax is the Factor's Hall land rate (FARM_PLAN §10a). Phase 5 already collects it every Scorpio from Merel's put-by. Phase 6 makes the **first visit a quest when the player is there**, and gives later years a short beat.

- **The assessor:** a clerk from the Factor's Hall in Timbermouth with a measuring rod, a donkey and a wax tablet. *(Proposal: give him a name and a lorebook entry at build. Not Osmund Tredge: a different office.)*
- **The engine:** a new `holdings.js` call, `payTax(stats, id, discount)`, works out this year's due, takes it (put-by, then share, then in kind, as now), marks the year paid so the weekly tick skips it, and publishes what was paid. The quest calls it; years the player is away stay automatic.
- **Hook:** the assessor at the gate, counting the hens out loud.
- **The count (three approaches, one try):**
  - **Check his measure** (Investigation DC 13): he has counted the weedy half as worked, or the lambs as full ewes. The bill drops a fifth *(proposal)*.
  - **Argue the count** (Persuasion DC 13): the bad year, the blight, the stores already spoken for. The bill drops a tenth.
  - **Read him** (Insight DC 12): he is padding the count for a coin in his hand. The player can **pay the bribe** (a few silver: the bill drops a quarter; Merel sees it) or **refuse and name it** (he backs down to the true count: +1 trust).
  - A failure changes nothing; the true count stands.
- **Yearly beat after the first:** described, not quoted: the assessor's donkey at the gate, the count, the coin. If the player is there, one try at the count each year (same checks, no bribe line after the first refusal).
- **Time:** about an hour.

**Built 2026-12-02** (`timbermouth/barleycross/pellam_taxman.txt`). As specced, with these choices made at build:
- **The assessor is Jerrold Quayle**, a tired human clerk past fifty (`met_quayle`, a lorebook entry, RESERVED). His first visit is quoted; later years are described (`pf_tax_first`, set on the hook page).
- **Window and engine:** `holdings.js` `TAX_WINDOW` is year days 215 to 224, and `TAX_DAY` moved from 235 to 224, so the weekly tick pays a year the player missed at the end of the window, before Harvest Home. `payTax(stats, id, discount)` pays the bill now (the same put-by, then waiting share, then in-kind order, factored out as `payDue`) and marks the year paid; the weekly tick skips it. Published: `pf_tax_open`, `pf_tax_due(_txt)`, `pf_last_tax_kind`. The hook is `pf_tax_open` by day (`pf_bs_day`), checked before the hedge and the Boundary Stone.
- **Discounts:** his measure caught a fifth (he measures over the headland), the count argued a tenth, the bribe a quarter. +1 trust for the measure, the argument, or refusing the bribe, every year it happens.
- **The bribe is 1 Silver Mark** from the purse (shown only with the coin). A basic farm's bill is 1.5 gold, mostly from the put-by, so the player's own gain from a quarter off is about the same as the coin: the temptation is small on purpose. Merel sees it; no trust change. Refusing and naming it hides the Insight route in later years (`pf_tax_refused`).
- `check_holdings.js` covers the trample, the Garrows' ox, the window, the discount, refresh safety, and the tick skipping a year paid in person. Play scripts `tools/play_scripts/story/timbermouth/tx_*.json`; a Dev Hub start (mid-Scorpio, 1 silver).

## 6. 6b. The Clearing (quest 7, gate 1)

Merel asks the player to take her to where Aldis lies. This is the turn in her trust.

- **Trigger (yard):** trust 3+, a full season since the deal, the player knows the clearing (`dg_seen_lsf_r12` or `peddler_stage` "resolved"), not winter, not severe weather. Merel at the bench in the evening, a quoted ask, once. The player can say yes now, later (the option stays at the yard), or no (she does not ask again for a season).
- **The trip:** a narrated walk, not a dungeon run: Barleycross to the Longshade's edge and in to the clearing (Room 12), with Merel, a night's camp and back. About two days each way *(to be measured from the overworld at build)*. Linnet stays with a neighbour (the Garrows if friendly, Wenna if not).
- **The forest beat (three approaches):** the trail is hard to keep and something has been at the camp.
  - **Lead by the old trail** (Survival DC 13): straight there; an advantage on the night watch.
  - **Keep her quiet and careful** (Stealth DC 13, for both): past whatever is feeding in the wood.
  - **Go straight** (no roll): a fight with a beast on the way (the Longshade's wild beasts table), with the player able to keep Merel out of it. Fights are a consequence (QUEST_DESIGN_RULES).
  - A failure on the first two turns into the fight, at a disadvantage.
- **The clearing:**
  - **If the player buried him** (`lsf_dead_buried`): one mound. Merel kneels at it and talks to him for a while; the player can stay near or give her room.
  - **If not:** what is left of him. Merel asks the player to help her bury him. One to two hours (a shovel quicker); it sets `lsf_dead_buried`, so the forest room changes too.
- **The night:** at the camp on the way back, Merel talks: Aldis, the farm, being angry with him for going. Nothing romantic. The player's lines have voice (NARRATIVE_GUIDELINES).
- **Ending:** `pf_clearing_done`, +2 trust. Merel's report lines get one change of tone afterwards.
- **If the player turns back** (the beast fight lost, or the player chooses to): they come home; Merel is not angry; she asks again next season.

**Built 2026-12-02** (`timbermouth/barleycross/pellam_clearing.txt`). As specced, with these choices made at build:
- **The trust rules (§3)** needed no new code: `pf_trust` already counts every source, and the floors are read where they apply (3 here, 6 at Harvest Home in 6d).
- **The ask** fires at Dusk in the yard (trust 3+, 90 days after `pf_deal_day`, not winter, not severe weather, past `pf_clearing_wait_day`). "Yes" and "not yet" both set `pf_clearing` `"asked"`, and "Set out with Merel for the clearing where Aldis lies" is on the yard menu each Morning (not winter, not severe weather); a quest-log entry shows while it waits. "No" waits a season.
- **Measured trip:** Barleycross to Timbermouth 6 miles, 6 more overland into the Longshade, 2 hours on to the clearing: about 8 hours in, a night's camp (`resolve_sleep`, unshared, not home; Merel's basket is a free meal at supper and breakfast), 8 hours home. Home the next afternoon.
- **The forest beat** is a wild boar (the Longshade table's stats) rooting across the trail: round it by the old blazes (Survival 13), past it under the bank (Stealth 13), straight at it (the fight, Merel set behind a tree), or turn back. A failed roll is the fight with the boar striking first. The player cannot die here; fleeing or being rescued turns them home. The spec's "advantage on the night watch" was dropped: there is no night-watch fight.
- **The clearing:** buried, Merel kneels at the one mound in the light ("You put him in the sun"), and the player stays near or goes off. Not buried, she knows his coat and the two of you bury him (1 hour with a shovel, 2 by hand; sets `lsf_dead_buried`). Either way she sows a handful of the farm's seed barley over the grave.
- **Changed 2026-12-02 (the user):** the two hired guards (Marr and Joss) were cut everywhere; Aldis went in alone. Room 12 of the Longshade opened to the sky (a fallen oak), and the buried grave gets a line by the season, with Merel's barley over it after this quest (`lsf_r12_grave_season`).
- **Ending:** `pf_clearing` `"done"`, `pf_clearing_done`, +2 trust. Merel's report opener changes (she comes down the yard to meet you), and her lorebook entry gains a line.
- Play scripts `tools/play_scripts/story/timbermouth/cl_*.json` (the ask three ways, four closed-ask cases, the trip by each route, buried and not, a fight won and lost, turning back, no trip in the afternoon, the report's new tone); a Dev Hub start (a summer dusk, trust 3).

## 7. 6c. Linnet Goes Missing (quest 8, gate 2)

After the Clearing, Linnet knows where her father lies. She sets off to find it.

- **Trigger (yard, by day):** the first visit 7+ days after the Clearing. Merel at the gate, white: Linnet was not in her bed this morning, and her boots and a heel of bread are gone.
- **The chase (three approaches, one try each, any order, the clock running):**
  - **Track her** (Survival DC 12): small boot prints on the road west.
  - **Ask along the road** (Persuasion or Insight DC 12): a carter saw a girl with a bundle at the Ashrun crossing.
  - **Ride ahead** (needs a horse, `has_horse`, no roll): the fastest; it skips one stage of the clock.
  - Each success saves time; each failure costs an hour.
- **Finding her (the clock decides how):**
  - **Quick:** at the forest edge, sitting on a stump, too frightened to go in.
  - **Late:** inside the trees, cornered by a beast (a short fight after an approach beat; the player cannot die here), or with a twisted ankle in a stream bed.
- **The walk home:** Linnet asks the player straight out what they are to her mother, and whether they are going to leave too. The player answers in their own voice (three answers, none wrong). This is **her acceptance**: `pf_linnet_ok`, +1 trust.
- **If the player is too late:** the Garrows or Wenna's people find her and bring her home. No acceptance yet; she sulks; the gate can still be met later by a smaller beat (Linnet asks to be shown how to use a sling or ride the horse: a work-day-sized scene, `pf_linnet_ok`).

**Built 2026-12-02** (`timbermouth/barleycross/pellam_linnet.txt`). As specced, with these choices made at build:
- The hook is a Morning (not winter, weather below severe) 7+ days after the Clearing (new `pf_clearing_day`). At the gate the player can also tell Merel to raise the Lane instead: that is the too-late path.
- The road is the Crossfield Road north past Timbermouth to the wagon tracks into the Longshade (not west to an Ashrun crossing). Three stretches, one approach each: Track (Survival), Ask (Persuasion), Think like her (Insight), all DC 12, 1 hour on a pass and 2 on a fail (`pf_ln_hours`); Ride ahead (`has_horse`, first stretch only) takes half an hour and adds nothing. 4 hours or less finds her on a stump at the edge; more finds her in a stream bed with a twisted ankle and a venomous snake on the bank.
- The snake: ease it off with a stick (Nature, or Animal Handling, DC 12; a fail means it strikes first) or kill it (fight, 7 HP, AC 12, venom; the player cannot die). Losing the fight is too late: Tam Garrow's son and two woodcutters reach her.
- Too late sets `pf_linnet "late"` and `pf_ln_day`. The lesson fires from the yard by day 2+ days on: riding the player's horse if they have one, else a sling Tam's boy made. Both the walk home and the lesson ask her question through `ln_answers` (reached by *goto, since a *gosub around a *choice breaks on refresh); `pf_ln_answer` keeps the answer ("friend", "staying", "back").
- Dev Hub start: "a summer morning a week after the Clearing: Linnet Goes Missing". Play scripts `ln_*` (14).

## 8. 6c. The Hard Winter (quest 9)

- **Trigger:** the first winter visit while a regional hard winter is on, or the farm's second winter if none has come (a guaranteed one, so every player meets it).
- **The situation:** the Lane has run short of grain and hay. Wenna comes to the farm: the farm has stores (`holdings.js store.grain`, `hay`). Grain is dear at the Lane.
- **The choice (not a roll):**
  - **Sell dear at the Lane:** coin now (a one-off price, about double the hold price), and the Lane remembers (Wenna cool; the Garrows cool).
  - **Sell at the fair price to the neighbours:** an ordinary price, Wenna's thanks, +1 trust.
  - **Give the hay to the Garrows' beasts and lend seed grain against next harvest:** the farm takes a loss this winter; +1 trust, the Garrows friendly for good, and a small return next autumn.
  - **Keep it all for the farm:** no change; Merel says nothing, which is its own answer.
- **The engine:** the farm's store is drawn down through a new `holdings.js` call (sell or give an amount; the share or nothing comes back). Merel's report says what was done.
- **Time:** an hour at the yard and the Hall.

**Built 2026-12-02** (`timbermouth/barleycross/pellam_winter.txt`, `holdings.js` winterDeal). As specced, with these choices made at build:
- **The trigger:** `pf_yard` by day in winter while a hard winter is on (`pf_hw_now`) and at least 2 bushels can be spared; once ever (`pf_winter`). The guaranteed one is real in the engine: the farm's second winter (`st.firstYear + 1`) doubles the feed like a regional hard winter, unless a regional one came first (`st.hardSeen`).
- **The engine:** every choice moves half the grain store (`pf_hw_spare`). Dear sells at 20c a bushel and fair at 10c, the player's half to the waiting share. Lend gives half the hay as well and books the grain to come back at the next harvest with a quarter over (`pf_rep_loan_back` in Merel's report). Keep moves nothing. Once a farm year, refresh-safe.
- **Dear** sets `pf_garrow "cool"` and takes the Garrows' ox away. **Fair** +1 trust. **Lend** +1 trust, `pf_garrow "friendly"` and the ox (and introduces Tam if the hedge never did). **Keep**: Merel's look.
- Dev Hub start: "the farm's second winter, a morning: The Hard Winter". Play scripts `hw_*` (9). `check_holdings.js` checks the guaranteed winter, the prices, the once-a-year rule and the loan coming back; the ox's band dropped to 0.3 because of the hard second winter.

**Level-up credit, Heroic Inspiration and the quest log for Phase 6 (2026-12-02, the user):**
- **Level-up pool** (`count_finished_*` at the foot of each file, called from `refresh_quests_finished`): The Hedge and the Byre (`pf_hedge "done"`); The Taxman (`pf_tax_won`: the measure caught, the count argued down, or the bribe refused, never the true count or the bribe); The Clearing (`pf_clearing_done`); Linnet Goes Missing (found and walked home: `pf_linnet_ok` with no `pf_ln_day`; the lesson after a late finding earns her acceptance but not the quest); The Hard Winter (fair or lend). Hedge and Taxman refresh the pool where the flag is set, because their clock step runs first.
- **Heroic Inspiration** (`heroic_award`, once per id): naming the assessor's bribe (`pellam_tax_refused`); burying Aldis with Merel (`longshade_bury_dead`, the same id as burying him in the forest, so paid once); getting Linnet away from the snake (`pellam_linnet_snake`); sharing the store in the hard winter (`pellam_winter_shared`, fair or lend).
- **Quest log:** The Clearing (while asked, from 6b); Linnet Goes Missing while the search is on the road and while she sulks after a late finding. The Hedge, the Taxman and the Hard Winter play out in one visit and need no entry.
- **Lorebook:** Wenna Hart, Merel and Tam Garrow gain a line for the hard winter's choice; Merel's Clearing line names the grave in the light and the barley.

## 9. 6d. Harvest Home (quest 10) and the night (quest 11, gate 3)

### Harvest Home, every year

- **When:** late Scorpio (year days 235 to 239), Dusk and Night, on the common. The first time is a quest entry; later years are a shorter festival page.
- **The festival:** a bonfire on the common, trestles from the Hall, a fiddler, the last sheaf hung on the Hall door, Wenna's three-sentence speech. The people the player knows are there: Merel and Linnet, Hob and Wat if hired, Davy, the Garrows, the old men from the pond. Osmund Tredge if the Boundary Stone was lost (he came for Strickland's share of the goodwill) *(proposal)*.
- **Things to do:** the sheaf toss (Athletics), the pie table (a meal), a drink with the old men (rumours), dancing with Linnet, and **the dance with Merel**.

### The night

- **The gates (loosened 2026-12-02, the user):** trust 6+, `pf_cottage`, and a full season since the deal. The Clearing and Linnet are no longer required: they stand as farm stories and raise trust toward the 6. (Was: `pf_clearing_done`, `pf_linnet_ok`, `pf_cottage`, trust 6+ and a season.)
- **If they are:** after the dance Merel walks back down the Lane with the player instead of going in. Linnet is staying at the Garrows' for the festival. At the cottage door she says plainly what she wants and what she doesn't: no promises, no "us", the farm stays the farm. The player chooses:
  - **Take her in.** The first night. *(The same level of detail as Lina Verner's scenes.)* `pf_lover` true.
  - **Turn her down gently.** She is not hurt, or says she is not; partners only. `pf_lover_declined` true; she asks once more at next year's Harvest Home and never again.
- **If a gate is missing:** the dance only. Merel goes home with Linnet. The festival plays again next year.

**Built 2026-12-02** (`timbermouth/barleycross/harvest_home.txt`, hook in `green.txt` `bc_hall_menu`). As specced, with these choices made at build:
- **The hook:** a partner in the farm, 26 to 30 Scorpio, Dusk or Night, once a festival (`pf_hh_day`; the next opens 30+ days later). The Hall page shows the bonfire to anyone in those nights. Quest log entry from 20 Scorpio until the first festival (`pf_hh_count`).
- **The festival:** the first year has the full arrival and Wenna's three sentences ("It's in... Eat it before the mice do."); later years a short one. Hob (and Wat) by `pf_farmhand`, Davy by `pf_shepherd`, the Garrows warm or civil by `pf_garrow`/`pf_winter`, Osmund Tredge with Strickland's ale when the Boundary Stone was lost. The old men's talk follows the Boundary Stone and the Hard Winter.
- **Things to do** (once each a festival): the sheaf toss (Athletics DC 13, prose only), the pie table (a free meal through `buy_tavern_item`), the old men, Linnet's dance, Merel's dance.
- **The night:** gates as loosened (trust 6, `pf_cottage`, `pf_deal_day` + 90). Linnet sleeps at the Garrows' (the Coopers' if the Garrows are cool). Take her in: `pf_lover`, the first night, "Merel's Steadiness" +1 WIS for 24 hours, she leaves before light and you wake in the cottage. Turn her down: `pf_lover_declined`; `pf_hh_asked` counts the asks, the second year she asks once more, then never. A lover's later dance is a held hand; the visits are the next piece. No roleplay session (Merel has no rp-data entry).
- **Level-up pool:** Harvest Home counts once, at the first festival (`count_finished_harvest_home`). The night is not a quest. No Heroic Inspiration.
- Dev Hub start: "Harvest Home, dusk on the common". Play scripts `hh_*` (14).

### Merel's visits afterwards (FARM_PLAN §11; modelled on Lina Verner)

- **When:** at most once a week *(proposal)*, the first night the player sleeps in the cottage that week, when Merel is "in the mood" (a weekly roll, about 50 percent, like Lina's), never in harvest week, never during a quest that has Linnet away or ill.
- **How:** a knock after Linnet is asleep. Described, not quoted after the first time (repeating dialogue rule). She leaves before light.
- **The benefit:** a unique timed buff, like "Lina's Warmth" (+1 CON). *(Proposal: "Merel's Steadiness", +1 WIS for a day, so the two do not stack the same score.)*
- **Nothing else changes:** she runs the farm, splits the takings and argues about the hold order the same as before.

**Built 2026-12-02** (`harvest_home.txt` `mv_check`/`mv_visit`/`mv_sleep`, hooked at the top of `pf_cottage_sleep`). Turning in at Dusk or Night as her lover, outside harvest week (`pf_harvest_open`) and not while Linnet is on the road (`pf_ln_leg`). Once a campaign week (`pf_mv_week`; the Harvest Home night counts), on a 50% roll made the first time that week (`pf_mv_mood_week`). Three written nights and three wakings rotate by `pf_mv_count`, none quoted. Merel's Steadiness +1 WIS for 24 hours. Every condition is read inside its own page lock (`pf_mv_page`), because a Stats round trip replays the sleep page with the clock already moved on. Play scripts `mv_*` (8).

## 10. 6e. Cottage improvements and small farm events *(optional)*

**Cottage improvements** (FARM_PLAN §7a step 3; Merel's builders; the player pays in full; one at a time, like the Port Valen house):

| | Cost *(proposal)* | Takes | What it does |
| --- | --- | --- | --- |
| A kitchen garden | 1 gold | 1 week | Herbs and greens for cooking (catalog goods), gathered at the cottage |
| A porch and bench | 1 gold | 1 week | A yard line; a short rest on it |
| A cellar | 3 gold | 2 weeks | Stores food at home (a stash like Lantern Lane's) |
| A second room | 5 gold | 3 weeks | A guest bed; a better sleep line |
| Glazed windows | 4 gold | 1 week | Prose only (the backdrop already shows them) |

**Small repeatable events** (no quest entries; a page when the player is there, a report line when not): stolen sheep (a trail on the common), a sick cow (Medicine or pay the cow-leech), a broken plough (a day lost or a carpenter's fee), a peddler at the gate (a few goods to buy). One at a time, rare *(proposal: about one a season)*.

**Added rare events** (picked 2026-12-03; same rules: one at a time, about one a season, a page when there and a report line when not; each uses stock `holdings.js` already tracks):

| Event | When | The page | Outcome *(proposal)* |
| --- | --- | --- | --- |
| ~~Fox in the henhouse~~ | | Dropped: it already exists as Something at the Fold (Phase 4c, `pellam_farm.txt` `pf_fold`), a one-time fox or wolf. | |
| **Rick fire** *(built 2026-12-03)* | See below | See below | See below |
| **Lost ewe** *(built 2026-12-03)* | See below | See below | See below |

**The rick fire, as built (2026-12-03).** `holdings.js`: one farm year in four (`FIRE_CHANCE`, by the world seed and the year) the rick catches on a year day in Virgo (`FIRE`, 157 to 178, so its week never holds the hay cut). A player who sleeps at the farm (the loft or the cottage) and wakes at Night, Pre-Dawn or Morning while the fire's week is still open, with hay in the rick and Linnet not lost, is woken to it: the sleep page calls `meetFire` before anything settles (a night can cross into the next week) and reads `pf_fire_now`. Something at the Fold comes first if both are due. Three ways to fight it (`pellam_farm.txt` `pf_fire_*`), each a share of the hay lost through `rickFire`, set once per page in `pf_fire_out`:

| Choice | Pass | Fail |
| --- | --- | --- |
| Run a bucket line from the well (Athletics DC 13) | a quarter lost ("top") | half lost |
| Climb the rick and fork the burning top down (Acrobatics DC 15) | a tenth lost ("crown") | three quarters lost ("most") |
| Drag the sound hay clear (no roll) | half lost | |

Away, the week that holds the fire burns three quarters (`FIRE_AWAY`) and Merel's report says so (`pf_rep_rick_fire`). No trust (it can come again in a later year); one hour passes. Less hay means the winter feed reaches the grain store and bought fodder sooner. Checks: `check_holdings.js` (the rate, away, met on waking a week on, once a year, no hay no fire) and `tools/play_scripts/story/timbermouth/rf_*` (12, refresh on).

**The lost ewe, as built (2026-12-03).** `holdings.js`: one farm year in four (`EWE_CHANCE`, by the world seed and the year) a ewe due to lamb goes off alone on a year day in `EWE` (32 to 56, inside the lambing season), if the farm keeps sheep. A player at the yard by day (`pf_bs_day`) in that week, Linnet not lost, is fetched (`pf_ewe_now`, published by settle; hook after the Hard Winter's in `pf_yard`): Davy if a shepherd boy is hired, else Linnet. `pellam_ewe.txt`, about two hours:

| Beat | Choices | Result |
| --- | --- | --- |
| The search | Pick up her trail (Survival DC 12); climb the rise and listen (Perception DC 12); walk every hedge (no roll) | A pass finds her in time; a fail or the walk finds her late (`pf_ew_late`) |
| The birth (twins jammed together) | Sort them by feel (Medicine); talk her through it (Animal Handling): DC 12, or 15 if late; send for Merel (no roll) | Pass: ewe and both lambs ("both"). Fail: a lamb lost ("lamb"), or, if late, the ewe ("ewe", the lamb raised by hand). Merel: a lamb lost |

`Holdings.lostEwe` sets it once a farm year: "lamb" is one lamb fewer at the autumn sale, "ewe" a sheep fewer. Away, the week that holds it kills the ewe (sheep down one) and Merel's report says so (`pf_rep_ewe_lost`). No trust; not a quest (no log entry, no level-up count). Checks: `check_holdings.js` (the rate, away, set once, the autumn sale, no sheep no ewe) and `tools/play_scripts/story/timbermouth/ew_*` (10, refresh on).

## 11. Checks

- **`check_holdings.js`:** `payTax` (the discount, the year marked paid, the weekly tick skipping it); the hard-winter draw from stores; nothing else in the income changes.
- **Play scripts (refresh true) for every ending:**
  - Hedge and Byre, each route, pass and fail
  - Taxman, each route, the bribe paid and refused, a later year's beat
  - the Clearing with and without `lsf_dead_buried`, each forest route, turning back
  - Linnet Goes Missing, quick and late, the horse route, the later acceptance beat
  - the Hard Winter, each choice
  - Harvest Home with gates met (yes and no) and with each gate missing
  - a later visit week: in the mood, not, and the buff
- **Quicktest, lint, and a reading pass** of every quoted conversation for the player's voice.
- **Dev hub starts:** one per piece (a farm at the right season with the right flags).

## 12. Questions for the designer (my picks in bold)

1. **Trust floor for Harvest Home night:** **6**, or a different number?
2. **Merel's buff:** **+1 WIS for a day ("Merel's Steadiness")**, or the same +1 CON as Lina's, or none?
3. **Visits:** **at most once a week with a 50 percent mood roll, like Lina**, or more often now she lives next door?
4. **The Clearing as a narrated trip** (my pick) rather than a real Longshade dungeon run with Merel as an ally?
5. **The Hard Winter guaranteed** by the second winter if the world does not roll one (my pick), or only when the world does?
6. **6e (cottage improvements and small events):** **build after 6d**, or drop for now?
7. **The working horse** (leave it at the farm to work while you walk): still held for later (my pick)?
8. **Build order 6a, 6b, 6c, 6d, 6e** (my pick)?
