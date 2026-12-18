# Esthorpe Archery Nemesis Plan

**Status: DRAFT, 2026-12-17. Nothing here is canon until the designer approves it.**

**Depends on the branch `esthorpe-generated-season-winner`, which is not merged yet.** That branch gives every spring, summer and autumn match a generated rival, picked from the season number by `eth_season_winner` in `scenes/harwick/esthorpe/archery_lodge.txt`, and removes Corby, Tove, Halden and Rina. This plan builds on it. Merge that branch first.

Lines marked **(invented)** are new detail proposed here. Lines marked **(decide)** are questions for the designer.

---

## 1. What it is

Today each match has a new rival with no memory: a name, a one-line description and no words. This plan adds one **nemesis** at a time: an archer who beat the player and keeps coming back to the chalk line until the player beats them twice in a row. A small description table makes the ordinary rivals feel different from season to season as well.

It stays inside the archery lodge. No new place, no new quest, no lorebook entry: a nemesis is a generated person, not a named character, so nothing goes on the `RESERVED` list in `names-data.js`.

## 2. How the match works now (from the branch)

- One match per season in spring, summer and autumn (`eth_tourney_last_season` stops a second entry). Winter has none.
- The rival comes from `eth_season_winner <season>`: seed `(season * 97) + 41`, race from the `"town"` mix, any gender, any region. It sets `eth_sw_first`, `eth_sw_full` and `eth_sw_label`.
- The rival's description is fixed per season: spring "a quiet levy archer out of Harwick", summer "a weathered hill-shepherd from Caldby", autumn "a broad-shouldered bowman from Addercombe".
- Three rounds. The player places first with 3 marks, or with 2 marks after rattling the rival in round 3 (Intimidation or Performance DC 14). Two marks is second, fewer is third. The rival wins in both of those.
- `eth_tourney_rival_score` is set to 2 and never read.
- All results are written once, inside the `eth_tourney_paid_season` lock on `eth_tourney_finish`, so a refresh never pays or counts twice.

## 3. The nemesis rules

### 3.1 How one is made

- A rival who beats the player becomes the nemesis, if there is no nemesis already.
- **(decide)** Any loss, or only a close one (second place, 2 marks)? Recommend **second place only**: a rival who edged the player is worth a grudge; a rout at 0 or 1 marks is not.
- The nemesis keeps the season they first appeared in (`eth_nem_season`). Their name, race and look are rebuilt from that season's seed whenever they are needed, the same way the board rebuilds a winner, so no name string is stored.

### 3.2 When they come back

- While a nemesis is active, they take the rival's place in every match the player enters, instead of that season's generated archer.
- They keep their own description from the table (section 4), not the season's.
- **(decide)** Does a nemesis drift away if the player stays away? Recommend: after **three match seasons in a row** without the player entering (about a year), Orla mentions they've stopped coming, and the slot clears. Without this, a nemesis made in the first spring could wait for years.

### 3.3 How it ends

- The player beats the nemesis twice in a row (`eth_nem_streak` reaches 2). A loss sets the streak back to 0.
- The farewell depends on how the second win came (**invented**):
  - **Clean win (3 marks):** a bow of respect. They touch two fingers to their brow and say a line about the player's eye.
  - **Win by rattling them:** a sour exit. They say something about the player not having the eye to win straight.
- After the farewell the slot is empty, and the next rival who beats the player can become a new nemesis.
- **(decide)** Should a beaten nemesis ever come back, for example as a one-off rematch a year later? Recommend **no** for the first build.

### 3.4 What they remember

The record against the player (`eth_nem_met`, `eth_nem_lost`) sets their tone before the match:

| Record | Tone (invented) | Example line |
| --- | --- | --- |
| Player has not beaten them yet | Cocky | "Back for another lesson?" |
| Player has won some, lost more | Grudging | "You're getting better. Not better enough." |
| Player has won as many or more | Wary | They say nothing and check their string twice. |

These are the first words any rival speaks. One line before round 1, one after the result. Prose follows `NARRATIVE_GUIDELINES.md`.

### 3.5 How hard they shoot

- **(decide)** Should a nemesis be harder to beat than a normal rival? Options:
  1. **Recommended:** no change to the numbers. The nemesis is a story layer, and the match stays as fair as it is now.
  2. A nemesis who has been rattled once can't be rattled again: the round 3 rattle option is shown with a refusal line. The player then needs 3 clean marks.
  3. The rattle DC rises from 14 to 16 against a nemesis.
- `eth_tourney_rival_score` stays unused either way. **(decide)** Remove it, or keep it for option 2 or 3.

### 3.6 The Champions' Board

- Today the board shows the player's own result for a season they shot, and otherwise that season's generated archer.
- **(decide)** When the player skips a match while a nemesis is active, who won it? Recommend: **the nemesis**. The board shows the nemesis's name for that season, so the player sees them winning while they're away.

## 4. Description table (invented)

The game's name tool already gives a look from the same seed: `name_look` sets `look_phrase` ("a stocky dwarven woman") and `look_detail`. So the table needs only two short lists. Each is picked with `name_roll` from the rival's seed, with its own salt (`name_salt`, `name_n`), so every rival gets a fixed home and habit.

**Home (salt 201):**
1. out of Harwick's levy
2. from the Caldby hills
3. from Addercombe
4. from the Oxworth tan-yards
5. from Esthorpe itself
6. up from the Dennholt garrison
7. off a Vale wool wagon

**Habit at the line (salt 202):**
1. spits before every draw
2. never looks at the target until the last breath
3. hums the same three notes before loosing
4. talks to the arrow
5. stands so still the crowd goes quiet
6. counts their steps to the chalk aloud
7. checks the wind with a wet thumb

That gives 49 combinations before the look. **(decide)** Should ordinary rivals use the table too, replacing the three fixed season descriptions? Recommend **yes**, so no two seasons sound the same.

Example result: "Wystan Roper, a broad-shouldered human man from the Oxworth tan-yards, who hums the same three notes before loosing."

## 5. New variables

All go in `web/mygame/scenes/startup_parts/66_esthorpe.txt` beside the other `eth_tourney_` creates. Rebuild with `node tools/build_startup.js`.

| Variable | Start | Meaning |
| --- | --- | --- |
| `eth_nem_season` | `0` | The season the nemesis first appeared, which is also their seed. `0` means no nemesis. |
| `eth_nem_streak` | `0` | Player wins in a row against the current nemesis. Two ends it. |
| `eth_nem_met` | `0` | Matches against the current nemesis. |
| `eth_nem_lost` | `0` | Of those, how many the player lost. |
| `eth_nem_count` | `0` | How many nemeses the player has seen off, for one line from Orla. **(decide)** keep or drop. |

Five numbers, no strings. The name, look, home and habit are rebuilt from `eth_nem_season` each time. Old saves need no support (`CLAUDE.md`).

## 6. Where the code goes

- **`eth_tourney_enter`:** after the season's rival is picked, if `eth_nem_season > 0`, rebuild the rival from `eth_nem_season` instead, and set the pre-match tone line.
- **`eth_tourney_finish`:** inside the existing `eth_tourney_paid_season` lock only, update the streak, the record, the new nemesis or the farewell. Nothing outside the lock, so a refresh changes nothing (`GAMEPLAY_MECHANICS_RULES.md` section 1, refresh safety).
- **`eth_season_winner`:** gains the home and habit rolls, and sets one more temp for the description.
- **`eth_lg_board`:** the skipped-season rule from 3.6, if chosen.
- **Drift (3.2):** checked when the player enters a match, from `eth_tourney_entered_season` and the current season. No calendar hook needed.

## 7. Tests

New play scripts in `tools/play_scripts/story/harwick/`, each with `"refresh": true`:

1. A close loss makes a nemesis, and the next season's match brings them back.
2. Two wins in a row end it with the clean farewell.
3. A win, a loss, then two wins: the streak resets and ends later.
4. The rattle farewell.
5. Drift after three skipped match seasons, if chosen.
6. The board in a skipped season with a nemesis active, if chosen.

Then `node tools/lint_all.js`, `node tools/quicktest_parallel.js harwick/esthorpe/archery_lodge`, and `node tools/play_all.js esthorpe_archery`.

## 8. Build order

1. Merge `esthorpe-generated-season-winner`.
2. Approve this plan and settle the **(decide)** points.
3. The description table for all rivals (section 4), since it stands alone.
4. The nemesis rules and variables (sections 3 and 5).
5. The board rule (3.6) and drift (3.2), if chosen.
6. The play scripts (section 7).
