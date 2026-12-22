# The Boundary Stone (Pellam farm, Phase 5d, story beat 5)

Status: **built 2026-11-30** on the designer's standing go-ahead ("keep going until you reach Phase 6, making the best choices"). Scene: `web/mygame/scenes/timbermouth/barleycross/pellam_boundary_stone.txt`. Variables: `startup_parts/68_pellam_boundary_stone.txt`. 30 `bs_*` play scripts. Parent: `quests/pellam_farm_phase5.md` §7, `FARM_PLAN.md` §13.

## The story

Abner Ruddock farmed the strip beside the Pellam farm for forty years. He has been dead four harvests, and the strip has gone to thistle and blackthorn. Barleycross custom says land left unsown three harvests running goes to whoever works it next. A paper says Abner left the strip to his sister's son, Edwy Ruddock of Timbermouth, who sold the claim to **Sefton Strickland**, a Timbermouth landholder. Paper against custom, as at Broadmead. Wenna Hart hears it.

The paper is forged: its witness, Wenna's father **Corran Hart**, died the winter before the paper's date. The player can find this, or win without it.

## New people (all in `RESERVED`)

| | |
| --- | --- |
| **Osmund Tredge** | Strickland's clerk: the man in the good town coat with the knotted cord from *The End of the Lane*. Thin, sallow, forties, ink on his finger. Short, dry sentences. Lorebook entry (`met_osmund`). |
| **Sefton Strickland** | The Timbermouth landholder. Never seen. Lorebook entry (`met_osmund`). |
| **Abner Ruddock** | The dead neighbour. Named only. |
| **Edwy Ruddock** | Abner's nephew in Timbermouth. Named only. |
| **Corran Hart** | Wenna's late father, the paper's witness. Named only. |

## The spine

1. **Merel's word** (`bs_hook`, the yard by day): once both fields are worked (`pf_f2_state` "cleared") and a grain harvest has come in (`pf_harvest_in`, published by holdings.js, or `pf_first_harvest`). Merel at the hedge gap names Abner, the custom and Aldis's wish. `bs_stage` "told".
2. **The clerk** (`bs_clerk`, the yard by day, on a later day): Tredge measuring the strip. The player gives their name. Two choices:
   - **Take it to Wenna** (`bs_dispute`): the hearing in three days. Merel points at all three routes (a Hart signs everything; the old men by the pond; the land itself). `bs_stage` "disputed".
   - **Let it go** (`bs_let_go`): Tredge offers the lease. `bs_stage` "lost".
3. **Three routes, one try each, while disputed:**
   - **The strip** (yard menu, by day): Nature or Survival DC 12. Four rings on the blackthorn: `bs_years` (the hearing's Persuasion drops from DC 14 to 12).
   - **The paper** (Hall menu, not at night): Investigation DC 13. Corran Hart's line struck through the winter before the paper's date: `bs_flaw` (wins the hearing outright).
   - **The old men by the pond** (Hall menu, by day): Persuasion DC 13. They speak at the hearing: `bs_elders` (advantage on the hearing's Persuasion). A failure: the clerk stood them a jug.
   - A failure closes that route and costs the edge; nothing else.
4. **The hearing** (Hall menu, by day, from the third day): Tredge reads the paper; Wenna asks "paper or custom?"
   - **The dead witness** (only with `bs_flaw`): Wenna checks her own line on the board. Won, no roll.
   - **The case for the custom:** Persuasion DC 14, or 12 with `bs_years`, with advantage with `bs_elders`. Fail: lost (Wenna won't bring the Factor's Hall down on the village over thistles).
   - **The lie** (Aldis sowed oats): Deception DC 15. Fail: Merel won't back it, Wenna won't have lies told in her Hall: lost, `bs_lie_caught`.
5. **The ruling:**
   - **Won** (`bs_won`, counts toward the level-up pool): the strip is the farm's for **6 gold to the village chest**, paid by the player, now or later at the Hall (`bs_pay`). `bs_field` "owned".
   - **Lost:** Strickland will let it for **1 gold a year** from the farm's takings, taken now or later at the Hall (`bs_lease`). `bs_field` "leased".
   - Either way `holdings.js addField` makes it the farm's third field, "Ruddock's strip" (sown from "Talk over what each field should grow"; the panel marks it "(leased)").

## The world remembers

The yard says past the hedge: ploughed to the brook (owned); ploughed but behind Strickland's fence and board (leased); fenced and still in thistles (lost, not leased). Tredge looks back down the Lane when he loses, for a later beat.

## Time

Hook and clerk: a conversation. Strip and old men: 1 hour each. Paper: 30 minutes. Hearing: 1 hour. Its own clock step (`bs_time`), no settlement events.

## Dev hub

"🌾 The Pellam farm -- a year on: both fields, harvest in, 20 gold (the cottage, the Boundary Stone)".

## Open for later

- Strickland as a "lasting presence on the Lane": nothing beyond the fence and Tredge's look yet. A later beat (Phase 6 or 7) can use `bs_stage`, `bs_flaw` (a forger in Timbermouth) and `bs_lie_caught` (Wenna remembers).
