# Bounty Plan

Status: steps 1 to 6 BUILT (2026-12-04), and the Vale board is up at Dennholt (`dennholt_gate.txt dnh_gate_board`). Boards: Fellgate (Reach), Dennholt (Vale). Next: more forts in the Vale and the Reach, and town jails that take prisoners: agreed plan in `FORTS_AND_JAILS_PLAN.md`.
Prisoners (2026-12-04): an outlaw who gives up becomes a prisoner held in tow or tied at a pitched camp, replacing the one-jump lockup walk. Plan in `PRISONER_CAMP_PLAN.md`; Phases A (pitched camp), B (prisoners) and C (camp nights) built 2026-12-04.
- Step 1: `scenes/forts/fellgate.txt`, the yard, entered from the Fellgate tile.
- Step 2: the board engine in `bounty-data.js` (was `overworld-data.js` until the split) (`BOUNTY_REGIONS`, `BOUNTY_QUARRY`, `bountyBoard`): five lanes per region, the board worked out from the day alone (no saved board state), one region timeline so a quarry type is never up twice at once. The shared board page is `scenes/forts/bounty_board.txt`; signed bounties are `bty1_` to `bty3_` (`startup_parts/75_bounties.txt`) and show in the sidebar journal under jobs. Taking a bounty needs a Contractor's Insignia, like courier work. Beast pay: bear 6 to 8, boar and snake 5 to 7.
- Step 3: `scenes/forts/bounty_hunt.txt`. "Bounty: ask after X." on the sighting settlement's map card (once a day until a lead; Investigation or Persuasion DC 12, or 5 copper; failure gives a compass way, `bountyDirection`). "Bounty: hunt for X." on every hunting ground of the region once asked (2 hours, Survival DC 12 or 14 by danger, disadvantage at night); success in the right area sets `btyN_found`, success elsewhere says the quarry has not been there. The hunt button hides once the trail is found: step 4 adds the confrontation there.
- Variety pass (2026-12-04, the user: more variety than any other contract job): every posting has a seed (`btyN_seed`) that picks its crime and its lines, so one bounty always reads the same and the next differs. 16 quarry types (9 outlaws, 7 beasts including a three-dog pack), 3 crimes each. `BOUNTY_TEXT` pools in `bounty-data.js`: asking intros, 6 informants per outlaw/beast, paid and failed asks, searches by kind of ground, failed and wrong-area searches, trails per kind of ground for outlaws and per beast. Lines that can repeat within one bounty also mix in the day and hour. Fights vary by seed too (`bountyFight`: outlaw lead type, 0 to 2 companions in danger 3 areas, beast numbers in a range) for step 4. Over two simulated years of postings (191 bounties, 112 outlaws), no two matched on crime, place, sighting, lead, trail and fight, and no outlaw name repeated.
- Step 4 (2026-12-04): "Bounty: close in on X." on the right area once the trail is found (`bh_close`). Ways in: Stealth DC 13 (surprise and advantage); an outlaw's Deception DC 14 (surprise) or Intimidation DC 15 (surrender); a beast's Survival DC 13 bait (starts at half health); straight in. A failed clever way gives the quarry the opening edge (`combat_enemy_advantage`). The fight is armed by `Overworld.bountyArm`, morale off. Victory: the Insignia marks the bounty done (`btyN_done`, kept 30 days for the hand-in). Retreat: the quarry moves (`bountyMove`) to another ground with a new sighting and keeps its health until a night passes (`btyN_wound_hp`, `btyN_wound_day`). Surrender: one bolt for freedom (Athletics or Intimidation DC 13); caught, the outlaw is bound and led off as a prisoner in tow (`bh_bound`; the old walk to a lockup is gone, see `PRISONER_CAMP_PLAN.md`) and pays 1 silver more at the hand-in; escaped moves the quarry unhurt. Death: the death screen.
- Step 5 (2026-12-04): a done bounty of the board's region shows "Hand in the bounty on X. [reward]" on the shared board page (`bb_hand`): the reward, one finished job on the region's Insignia page (`Insignia.credit`), and the slot lets go, under one lock. After the payer sentence comes one line from a seeded pool (`handInOutlaw`, `handInAlive` for an outlaw taken alive, flagged `btyN_alive` when bound, `handInBeast`; bounty-data.js); the pool lines never count out coin, the payer sentence does. Built to grow past forts: any place with a board (a town's barracks later) sets `bty_origin` to its tile and `bty_payer_line` to who pays out there (Fellgate: the sergeant at the gatehouse window) and `bty_board_look` to its board's look (a paragraph), comes to `forts/bounty_board bb_open` (never `bb_list`: a refresh resumes the page at the board scene's entry label, so the look prints there, 2026-12-04), and adds one line to the return table in `bb_back`. When barracks take hand-ins, change the region's `payAt` words ("any Scales fort") to match.
- Step 4 addendum (2026-12-04): a named outlaw has its type's health times 1.5 to 2 from the seed, at most 30 (`BOUNTY_TYPE_HP`, keep in step with combat_types.txt). The engine's new `max_hp_override` (slot 1 and numbered slots, 999 unset) lets a hurt start show its true maximum (3/12, a baited beast 11/22).
- File split (2026-12-04, the user: overworld-data.js is for the map alone): the whole bounty engine and its words live in `web/mygame/bounty-data.js`, loaded right after overworld-data.js and adding its functions to the same `window.Overworld`. It reads the map through overworld-data.js exports (`nodes`, `route`, `coinText`, `hash100`, `dangerOfNode`). The contract postings followed into `contracts-data.js` the same day, loaded between the two, then the wagon escort into `caravan-data.js` and the road and camp events into `travel-events-data.js` (load order: overworld, contracts, caravan, travel-events, bounty). Loaders: index.html, autotest.js, randomtest.js, refresh_fuzz_test.js, tools/scripted_play.js, tools/play_all.js.

Bounties are dangerous contract work posted at forts. They work like the Hiring Hall jobs (sign, go, do it, get paid, earn Insignia credit), with two differences: the board belongs to the **region**, not the fort, and a posting stays up for weeks, not a day. The wild areas in `WILD_AREAS_PLAN.md` are the hunting grounds.

## 1. The regional board

- One board per region. The Reach board is shared by every Scales fort (Fellgate, Stonewatch, Black Sinks Gatehouse); the Vale board later by Carrowmark and Dennholt. Opening it at any fort shows the same postings.
- The board holds **3 to 5** postings at once.
- A posting lasts **15 to 30 days** (rolled when posted).
- **Other hunters:** each day, each posting the player has not signed has a small chance (start at 4%) of being claimed by someone else and taken down. No message; it is simply gone next time.
- **New postings** come slowly: on any day with a free slot, about a 1 in 3 chance of a new one.
- **Catch-up, not a clock:** the board stores the day it was last updated. Opening the board, or any bounty option on the map, rolls the missed days forward in one pass. Nothing runs in the background.
- The same quarry type never posts twice in a row.

## 2. A posting

A posting is a wanted notice: a name, a short line on the crime, the reward, and **"Last seen near X"**.

- **X** is always a village, town or city of the same region. Never a fort, never the hunting area itself.
- Behind the posting the game holds the true **area** (where the quarry is) and the **sighting** settlement. The area is picked first, then a sighting from that area's list below.
- Quarry are outlaws (named and described with the name generator, `GAMEPLAY_MECHANICS_RULES.md` §12) or dangerous beasts. Each uses an existing enemy stat block. The area's danger sets the tier.
- Wording follows `NARRATIVE_GUIDELINES.md`. The area texts stay environment only; the occupant is the posting's, not the tile's.

### Reach hunting grounds and sightings

Road miles to the nearest Reach settlements. Sightings are those within about 25 miles (Rattlestone, which has none that close, takes its nearest two).

| Area | Danger | Sightings |
|---|---|---|
| The Splitjaw Ravines (`sj`) | 3 | Whitefold 4, Redvein 13, Alderford 19, Marlcross 22 |
| The Longshade (`lf`) | 3 | Timbermouth 6, Ashrun Holt 6, Barleycross 12 |
| West Longshade (`ua`) | 3 | Ashrun Holt 6, Timbermouth 11, Barleycross 17 |
| The Brackwater Marshes (`bx`) | 3 | Brinewick 7, Port Valen 23 |
| Heather Moors (`hm`) | 2 | Marlcross 6, Port Valen 22, Alderford 23, Whitefold 24 |
| The Rattlestone Foothills (`rf`) | 3 | Barleycross 27, Alderford 29 |

Deep Longshade (`dl`) is left out: a dungeon unlocks it.

## 3. The hunt

1. **Sign** the posting at any fort of the region. The player may hold several at once, like Hiring Hall jobs.
2. **The lead.** On the sighting settlement's map card: *"Ask after [name]."* (built like the courier's *Deliver* option in `ow_here`). An Investigation or Persuasion check.
   - Success names the direction plainly in local words ("went up into the ravines").
   - Failure costs an hour or two and gives only a compass direction ("headed north"), so the player has to guess between areas.
3. **The search.** On the right area's map card: *"Hunt for [name]."* A Survival check per attempt, each costing time; a success finds the quarry. Searching the wrong area finds nothing and says so.
   - **Speak with Animals (built 2026-12-04):** a player who can cast it, or has it running, first gets a menu: search the ground, or ask what lives here (half an hour, plus ten minutes as a ritual; `bounty_hunt.txt` `bh_hunt_animals`, the `animals_*` pools). A beast remembers the last day, so in the right area it leads to the trail with no roll and no penalty for the dark, and in a wrong one it says plainly that nothing has passed. Play scripts `story/forts/bounty_hunt_animals_found`, `_wrong`, `_search`. Spells that target the enemy before a fight are left out on purpose: striking first is what the surprise round is for.
   - **Second spell batch (built 2026-12-04).** No spell aimed at the enemy (striking first is the surprise round's job). Play scripts in `story/forts/`.
     - **Charm Person when asking around** (`bh_ask`): one witness makes a Wisdom save against the player's spell save DC, seeded by the quarry and the day. Failed: a lead, as a good asking gives. Saved: the failed asking's compass way. Uses a slot. Scripts `bounty_ask_cp_found`, `_cp_saved`.
     - **Minor Illusion, closing on a beast** (`bh_close`): the sound of a hurt animal baits it, the same result as a won Survival bait with no roll. Script `bounty_close_illusion_bait`.
     - **Minor Illusion, closing on an outlaw with mates** (`bh_close`): a noise in the brush draws one mate off, so the fight has one fewer (`bh_lure`, `bountyArm`'s fourth argument). Script `bounty_close_illusion_lure`.
     - **Minor Illusion, the mates at night** (`bh_night_mates`): a spanned crossbow and a second voice in the dark behind them, and they go; the prisoner stays. A sound, because the cantrip's image can only be an object (2014 rules). Script `bounty_night_mates_illusion`.
4. **The fight.** Win, and the player takes proof (a token or the head, per quarry).
5. **Paying out.** Proof is handed in at **any** fort of the region for the reward and **+1 Insignia** on that region's page (`Insignia.credit`, by the board's `government`, as the courier does).

**Losing or fleeing:** the quarry moves to a different area of the region and the posting gets a new "Last seen near". The hunt goes on; the player's protection (below) is unchanged.

## 4. Decided defaults

- **A signed posting is protected** from other hunters for **10 days**. After that the daily claim chance applies again, and if it is claimed the player learns it at the next fort: someone else brought it in.
- **Pay** is silver (dangerous work), scaled by danger tier. Numbers to set at build time against `quests/` payouts.
- Bounties **do not count** toward the level-2 quest pool, the same as radiant jobs.
- **Alive or dead:** both. An outlaw who gives up is taken alive for 1 silver more (`PRISONER_CAMP_PLAN.md`); beasts are only ever killed.
- **Rank gating:** none for the pilot. Higher-tier postings may later need an Insignia rank.

## 5. Open before building

- Settled for the pilot (2026-12-04): Fellgate has its yard scene, the quarry set is 16 types, and pay is set per quarry.
- Open for the next step: which forts come next, and how a town guardhouse takes a prisoner. Today a prisoner in tow may enter only a tile with the region's board (`BOUNTY_REGIONS[...].boards`); a guardhouse that takes prisoners without a board needs its own list. The pay lines ("any Scales fort", "any fort in the Western Vale") are only true once more forts have the board.

## 6. Build order (proposed)

1. Fellgate fort-yard scene with an empty board.
2. Board engine: regional state, catch-up rolls, posting, signing (one shared engine in the Overworld data, like `courierPostings`, so a region is a table entry).
3. The map card options: *Ask after* and *Hunt for*.
4. The first quarry set and fights.
5. Hand-in at any Reach fort and Insignia credit.
6. Play scripts with `"refresh": true` for sign, lead, hunt and hand-in.
7. The Vale board: built at Dennholt. Carrowmark still to come.
