# Arena Tournament Engine (plan)

**Status: APPROVED, 2026-12-18. Piece C1 built 2026-12-18: the seeded bracket and match simulator, `web/mygame/arena-data.js` (`window.ArenaTourney`), checked by `node tools/check_arena_tourney.js` (`--sample` prints one tournament). Piece C2 built 2026-12-18: the tournament scene in `harwick/harwick/harwick_arena.txt` (section 8b). Piece D built 2026-12-18: betting (section 8c). Piece E built 2026-12-18: hedge mages with seeded spells, and starting places by type (section 8d).** Harwick's everyday bouts and arena place are built (`harwick/harwick/harwick_arena.txt`).

A reusable engine for arena tournaments. Harwick's old arena (`HARWICK_SETTLEMENT_PLAN.md` 3.7) is the first user. Smaller or larger arenas reuse it by passing different settings. The designer's model is the tournaments in Mount & Blade.

---

## 1. Settings each arena passes in

| Setting | Harwick | Notes |
| --- | --- | --- |
| Field size | 32 | 8, 16, 32 or 64. Must halve cleanly down to 2. |
| Team size per round | 4, 4, 2, 2, 1 | One entry per round. Each round's field must split evenly into matches of two teams of that size. |
| Entrant range | 30 to 40 | How many sign up this season, rolled from the seed. |
| Enemy types and level band | levy and sellsword library types | What the fighters are built from. |
| Entry fee and purse by place | see section 6 | Silver or gold, any amount per arena. |
| Betting | on | Off for a small arena that takes no bets. |
| Season lock and board | the arena's own names | Like `eth_tourney_paid_season` and the champions' board at the Esthorpe archery lodge. |

A small arena could run 8 places as 2v2, 2v2, then 1 vs 1.

---

## 2. The bracket

- **The winning team moves on whole,** so the field halves every round. 32 places gives five rounds: 4v4 (4 matches), 4v4 (2 matches), 2v2 (2 matches), one 2v2, then the two winning teammates meet in the 1 vs 1 final.
- **Why not 5v5:** only team sizes of 4, 2 and 1 halve cleanly. Fives leave an odd count a round or two later. 4v4 also sits well inside the fight limit (the player's side holds at most 5, `combat_ally_slot_cap` 4; the other side at most 6, `combat_enemy_slot_cap`).
- **Fewer entrants than places:** the Arena Master fills the gaps with house fighters.
- **More entrants than places:** the lowest-ranked fight off-screen 1 vs 1 qualifying bouts until the field is full. The board still shows the real entrant count.
- **Seeding:** every fighter has a rating (section 4). Strong fighters are split into opposite halves. The season's rival, or a returning nemesis, is placed to meet the player as late as possible, ideally in the final.
- **Teams are redrawn each round** from the fighters still in, so the player's teammates change round to round.

---

## 3. Running a tournament

- **One seed per tournament** decides the field, names, ratings, teams and every off-screen result, like `NameGen` (`names-data.js`). Saving the seed and the round is enough, and a page refresh changes nothing.
- **Off-screen matches:** each team's strength is the sum of its fighters' ratings, and one roll weighted by strength picks the winner.
- **The player's matches:** the player fights only their own match each round. Teammates join as allies and the other team as enemies, built from the enemy library (`combat.txt` `fight_library`) with stats set from their ratings.
- **How a fight ends:** foes yield (`combat_is_nonlethal`), and the player yields at 1 hit point (`combat_player_can_die false`, `fight_rescued`), as in the Marlcross brawl (`no_early_bird.txt`). A loss knocks the player out; the rest plays out off-screen and the player sees the winner.
- **Health:** hit points carry over between rounds. Potions are allowed between rounds. Before the semi-final there is one hour's break that counts as the game's normal short rest (`character_progression.txt` `do_short_rest`): it brings back class abilities such as Second Wind and spell slots, but gives no free healing (decided 2026-12-18).
- **What's allowed:** the player's own gear, spells and abilities. Companions sit out.
- **Withdrawing (decided 2026-12-18):** between rounds the player may drink potions or withdraw. Withdrawing counts as a loss: out, no refund, the rest plays out off-screen. The player cannot leave for the town mid-tournament and come back.
- **No fleeing (decided 2026-12-18):** the flee option is not offered in arena bouts or tournament matches. The only way out is to win or yield.
- **Level-up credit (decided 2026-12-18):** a player's first tournament win at an arena adds one to the level-up quest pool, once per arena. Each arena keeps its own first-win flag, counted in `character_progression.txt` `refresh_quests_finished` like any finished quest.
- **What the player sees:** a short results page after each round: the round, how many are left, one line for the player's match, and the next teammates and foes. The full bracket hangs on the arena board.
- **When:** once a season, by day, not in winter, like the archery lodge. **Sign-up is open Morning and Midday only (decided 2026-12-18)**, so the five rounds and the rest end by late afternoon or dusk.
- **Bad weather (decided 2026-12-18):** in severe weather the tournament doesn't run that day, but it stays open for the rest of the season, on any fair day.
- **Who can enter (decided 2026-12-18):** anyone. Opponents scale to the player's level, so no level or insignia is needed.
- **No standing (decided 2026-12-18):** a win raises no reputation score. The game removed its town and faction reputation counters because nothing read them (`12_faction_settlement_standing.txt`). The champions' board records the win.
- **What carries over:** winners go on the champions' board. A rival who beats the player comes back as next season's top seed, as the Esthorpe nemesis does.

---

## 4. Fighters and their names

- **Rating:** from an enemy library type, a level band and a tier. The rating sets the fighter's health, armour and attack overrides when the player meets them.
- **Names (decided 2026-12-18), as in Mount & Blade:** only a handful of fighters are named; the rest go by a plain label. No ring names and no new word list.
  - **Named fighters:** a quarter of the field, at most 8: 2 at 8 places, 4 at 16, 8 at 32 and 8 at 64. They are the top seeds, so the fighters most likely to go deep have names. Names come from `NameGen` with the tournament's seed. The season's rival and any returning nemesis are always among them.
  - **Everyone else:** a plain label from their library type and where they come from, such as "Spearman", "Swordsman" or "House fighter" (renamed from Levy recruit, Hired bow, Sellsword and Veteran sellsword on 2026-12-19, the designer: plain weapon names). When two in one match share a label, the fight tells them apart with a number, as the Marlcross brawl does with its two carters.
  - **On the board and results pages:** named fighters by name, everyone else as a count ("and 24 others"). The player's own match lists teammates and foes by name or label.
  - **If an unnamed fighter wins:** the champions' board records the label, such as "a Sellsword".
  - **Betting:** only named fighters (and the player, if entered) can be bet on.

---

## 5. Betting

- **Who can bet:** anyone, joined or not. One bet per tournament, placed before round one.
- **On whom:** any named fighter on the board (section 4). A player who has joined may also bet on themself, and collects both the prize and the bet if they win.
- **Payout:** if the fighter wins the tournament, the player gets their stake times a multiplier. The multiplier is rolled from the seed when the bet is placed and shown before the player commits: favourites roll the low end, long shots the high end. If the fighter is knocked out, the stake is lost.
- **Limits by field size (decided 2026-12-18):**

| Field | Least stake | Most stake | Multiplier |
| --- | --- | --- | --- |
| 8 | 5 copper | 2 silver | 2x to 4x |
| 16 | 5 copper | 4 silver | 2x to 5x |
| 32 | 5 copper | 8 silver | 2x to 6x |
| 64 | 5 copper | 16 silver | 2x to 7x |

  The most stake is a quarter of the field size in silver. The highest multiplier is the number of rounds plus one. The top stake at a 32 field (8 silver) sits just under the Black Lantern's highest dice table (10 silver).
- **Code:** reuses the stake handling of the dice tables (`economy.txt`, `resolve_wager`), but the result comes from the tournament, not a dice roll. That part is new.
- **Watching without joining:** the player places a bet, watches the afternoon go by, and sees the results page with the bracket.

---

## 6. Fees and purses (decided 2026-12-18)

Measured against `QUEST_DESIGN_RULES.md` section 4: a soldier earns about 6 silver a month, and the Esthorpe archery match costs 1 silver to enter and pays up to 3.

- **Tournament:** entry is one silver per 8 places (4 silver at 32). The winner takes one silver per place (32 silver, a little over 3 gold crowns), the runner-up a third of that (1 gold crown), and each losing semi-finalist gets the entry fee back.
- **Everyday bouts:** no fee. A win pays 5 copper on easy, 1 silver on fair and 2 silver on hard. One bout a day counts as the day's training session (`character_progression.txt` `do_training_session`), win or lose.

---

## 7. Everyday bouts

- 1 vs 1 only, against a fighter with a generated name, built from the enemy library and scaled to the player's level.
- Built 2026-12-20: the foe is drawn from the tournament's kinds (`ARENAS.harwick.bouts`, `ArenaTourney.setBout`, seeded by the day and the tier). Easy is a spearman or a brawler; fair a swordsman, an archer or a hedge mage (a third of the mages are warlocks); hard mostly a veteran, sometimes an archer or a caster. Shooters, and casters whose cantrip reaches, start across the ring at range 2 or 3; the rest face to face. Pay and the hit points, armour and attack for each tier are as before.
- The player picks easy, fair or hard. The same yield rules apply.
- Open any day the arena is open, winter included, but not at night or in severe weather. No betting.

---

## 8. New code

- A seeded bracket and match simulator in JavaScript, built like `NameGen`.
- A tournament scene: the round loop, the results pages and the board.
- Betting that pays out on the tournament's result.

Everything else exists: library fights with allies, yielding fights, the name generator, the stake handling, the season lock and the champions' board.

---

## 8a. How C1 works (built 2026-12-18)

- A scene saves only the seed and the player's results so far (a string of W and L); `ArenaTourney.run` rebuilds the field and every result from them, so a refresh changes nothing.
- Ratings run 1 to 10 by kind (Harwick: spearman 1-3, brawler 2-4, archer 3-5, swordsman 3-6, veteran 5-8, house fighter 2-4). The rival is raised to 9, a returning nemesis to 10. `fighterStats` turns a rating and the player's level into hit points, armour and attack on the everyday bouts' scale.
- Teams are snake-drafted by rating inside each half, so matches are close; an off-screen match weighs each side's summed ratings cubed (the stronger side won 64% of uneven matches over 8000 test tournaments).
- The player never fights a qualifier. In the round before the final the player and the rival are teammates if both are still in, so they meet in the final.

## 8b. How C2 works (built 2026-12-18)

- **Saved:** `hk_at_seed` (from the season), `hk_at_level` (the player's level at sign-up), `hk_at_nem_name` and `hk_at_res`. Every page calls `ArenaTourney.toStats(stats, "hk_at_", "harwick")`, which rebuilds the tournament and writes the words the page prints into `hk_at_*` variables. `setFight` fills the fight library's enemy and ally slots for the player's match; `record` adds one round's result, once (`hk_at_fought`).
- **Pages:** sign-up (the arena menu, Morning or Midday, not winter, once a season by `hk_at_season`; the fee under the coin lock; no everyday bout that day), the call to the ring, the fight, the results page (who is left, the next teammates and foes; step in or withdraw), the hour's break before the semi-final (`do_short_rest`), withdrawing, and the end (the rest plays out, purses, the board, the rival).
- **Allies:** teammates fight as `guard` allies, archers as `archer` allies (the only ally types the library has), with the same hit points, armour and attack as foes of their rating.
- **Time:** twenty minutes a match in the round, plus the hour's break; a tournament started at noon ends around dusk.
- **The end page** pays and records once a season (`hk_at_paid_season`): 32 silver, 1 gold crown or the fee back; the champion on the board (`hk_at_champ_name`, `hk_at_champ_season`); the player's wins (`hk_at_wins`); the first win (`hk_at_first_win`, counted in `refresh_quests_finished` by `count_finished_harwick_arena`). A rival who knocks the player out becomes `hk_at_nem_name`, the next season's top seed at rating 10; beating them or winning clears it.
- **Tests:** `harwick_arena_tourney_champion`, `_out_first_round`, `_withdraw` (play scripts, refresh on); `harwick_arena_bout_hard_loss` checks sign-up is not offered in the afternoon. The test tools load `arena-data.js` (autotest, randomtest, refresh_fuzz_test, scripted_play).

## 8c. How D works (built 2026-12-18)

- **Where:** Bellamy's booth, one bet a tournament, before the first round. A fighter's sign-up page offers it before the first call; the arena menu's "Watch the tournament from the tiers" (same hours and season lock as sign-up) runs the season's tournament without the player (`hk_at_spectator`, `ArenaTourney.run` with `spectator`) and offers it too. Watching uses up the season, as entering does.
- **The slate:** `ArenaTourney.odds` lists the named fighters, and the player if fighting, strongest first. The multiplier runs from 2 for the favourite to the rounds plus one (6 at Harwick) for the longest shot, nudged by the seed. `toStats` writes it to `hk_at_bname_N`, `hk_at_bmult_N`, `hk_at_bfid_N` (up to 9).
- **Stakes (designer's call pending review):** fixed buttons of 5 copper, 1, 2, 4 and 8 silver, each greyed out when the player can't pay; no typed amount. The stake is paid under the coin lock.
- **Payout:** on the end page, inside the `hk_at_paid_season` lock: if the champion is the fighter bet on (`hk_at_bet_won`), the player gets the stake times the multiplier. A self-bet pays on top of the purse.
- **Tests:** `harwick_arena_tourney_champion_bet_self`, `_watch_bet_win` (a 6 to 1 long shot wins), `_watch_bet_lose`.

## 8d. How E works (built 2026-12-18)

- **Mages.** Harwick's kinds gain `mage` (`hedge_mage`, "Hedge mage", rating 3-6, weight 10). A fighter casts when its library type's profile in `ENEMY_CATALOG` is `caster`, or its kind sets `caster: true`.
- **Spells come from the data, not a list.** `spellPool()` reads `SPELL_FACTS` (spell-data.js, generated from tools/spell_book.json) and takes every spell with `combat.npc_lines`, the engine's own mark that an enemy can cast it. A spell given enemy lines later joins the pool with no change to the arena. Attack cantrips (an attack roll, or a save for damage) are the at-will choice; the rest are leveled spells.
- **Loadout.** `loadout(seed, salt, rating)`: one cantrip, plus one leveled spell (two from rating 5, three from 8), no higher than 1st level below rating 5, 2nd below 8. Two uses at 1st level, one above; a 60-80% chance to cast. The same seed and round give the same spells, so a refresh changes nothing. An enemy mage uses the engine's `cantrip_override` and `cast_*_override` per slot; an ally mage takes two leveled spells and the cantrip in its last place with 99 uses, and never a touch cantrip.
- **Ally spells per slot (engine).** Ally slots 2-4 gained `combat_ally<N>_cast_spell|uses|chance_<K>_override` (startup_parts/31), applied and cleared by `apply_ally_slot_spells` in combat_types.txt, the twin of the enemy slots' own overrides. Naming any spell replaces all three places; naming none keeps the library type's own.
- **Starting places.** Each foe gets a seeded range in its band: melee 1-2, shooters and ranged casters 2-3 (a caster whose cantrip is a touch is melee). Several foes never all start on one spot. An ally starts beside the player or a step ahead (front-liners, never on a foe) or a step behind (shooters and casters). An arena may set `place: { melee: [lo, hi], ranged: [lo, hi] }` and `rangeMode: "expanded6"` (ranges 0-5, bands 1-3 and 3-5) for a bigger ring; a kind may set `allyType`.
- **Checks.** check_arena_tourney.js now also sets up fights for every configuration: same stats, same fight; ranges inside their bands; no single spot for several foes; spells only for mages and only from the pool; allies never on a foe; mages appear.
- **Gap logged:** 46 of the 69 spells have no enemy lines yet (Command, Toll the Dead, Chromatic Orb, Ice Knife, Mirror Image, Misty Step, Fireball and others), so no enemy casts them anywhere in the game. Giving one `npc_lines` and its enemy prose puts it in the arena pool automatically.

## 9. Still open

Nothing. Every design choice is settled (2026-12-18).
