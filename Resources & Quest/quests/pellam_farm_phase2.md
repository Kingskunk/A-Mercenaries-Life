# Pellam farm, Phase 2: the holdings engine, Merel's report, the share, the Holdings panel

Status: **approved 2026-11-30 with the picks in §7 (lower income, collect at the yard only, rail button once owned, 2a then 2b). 2a built 2026-11-30**: `web/mygame/holdings.js`, `tools/check_holdings.js`, the report and share in `pellam_farm.txt`, vars in `startup_parts/67_pellam_farm.txt`, 6 more `pf_*` play scripts, and a dev hub start "seven weeks since your last visit". **2b built 2026-11-30**: `web/mygame/holdingspanel.js` / `.css`, a Holdings rail button shown once a holding is owned (shell.js). To make room the designer moved Stats into the Menu ("View your character sheet", ui.js, Q still works) and Read aloud to a dock at the right end of the banner row (shell.js `#readDock`; the status strip leaves it room), and the stock Choice of Games Menu entries were removed. The Holdings icon is `ICONS/Interface/Antique Gold Manor Courtyard.png` (`i_holdings` in `tools/gen_ui_art.js`).

**Built differently from the spec:** murrain lowers the laying for its weeks instead of killing hens (no way to restock until Phase 4). A plain year pays the player about 6.5 gold, a poor harvest about a quarter less. Parent: `Resources & Quest/FARM_PLAN.md` §6, §9, §12, §13 (Phase 2). Numbers marked *(proposal)* are first guesses to tune.

## 1. What Phase 2 adds

The farm starts earning. Each week it works itself out from the days that passed; on a visit Merel says how it went, the player collects their half, and a Holdings panel on the rail shows the books. Phase 2 has **one field and the hens only**: no crop choice, no work days, no livestock, land or hiring (Phases 3 to 5).

Built in two pieces, each checked before the next:

- **2a. The engine and the farm pages:** `holdings.js`, the weekly tick, Merel's report, collecting the share.
- **2b. The Holdings panel** on the rail.

## 2. Where the state lives

Like the markets: **one stat string per holding**, owned by JS, so ChoiceScript only settles coin.

- `hold_pellam`: JSON. `{ day: <last settled campaign_day>, held: <player's share waiting, copper>, taxPut: <copper put by for the land tax>, hens: 12, store: { grain: <bushels> }, weeks: [ {d, eggs, sold, cost, share, note}, ... last 12 ] }`
- Created on the deal (`pf_owned`), started at the deal day, so nothing is owed for days before it.
- `web/mygame/holdings.js`: the rules, pure (the same input always gives the same output), shared by the farm page and the panel. A table `HOLDINGS = { pellam: {...} }`, so the Port Valen house and later businesses are new entries, not new code (FARM_PLAN §12).
- `holdings.js settle(stats, id)`: brings a holding up to today, week by week. Called when the player arrives at the farm and when the panel opens. Safe to repeat (a second call on the same day does nothing), so a page refresh never pays twice.

## 3. The weekly tick (one field, the hens) *(all proposals)*

Weeks run from the deal day in 7-day steps. For each whole week:

| Line | Rule |
| --- | --- |
| **Eggs** | 12 hens lay about 50 eggs a week in Spring and Summer, 30 in Autumn, 10 in Winter. Merel sells them at the Lane at 1 copper for 3 eggs. That's about 17c a week at best and 3c at worst. |
| **The field** | Phase 2 has no crop choice: Merel sows barley in Spring and cuts it in Autumn. One lump at harvest, in the first week of Scorpio: about **16 gold** worth of grain in a good year. Merel sells two thirds at the Lane and puts a third in the store for seed and the house. |
| **Upkeep** | Feed for the hens in Winter, mending, small things: about 4c a week. |
| **The split** | What's left each week: a tenth goes to the tax put-by (FARM_PLAN §10a), and the rest is halved. The player's half goes to `held`; Merel's half is hers and isn't tracked. |
| **Bad luck** | Read from `world.js eventsAt(world_seed, day, "fv")`: a blight at Barleycross cuts that year's harvest (by the event's strength); murrain kills some hens (Phase 2 has no other stock); a hard winter cuts Winter eggs. Merel's report names what happened. |

**What that comes to:** about 6 gold a year to the player in a fair year (≈1.6c a day, under the 3-6c FARM_PLAN target for the early farm). Phase 3's crop choice and work days raise it. The deal's 20-25 gold pays back over a few years from the base farm alone, which leaves room for the expansions to matter.

> If you'd rather the early farm sat at the FARM_PLAN target (3-6c a day), double the harvest to about 32 gold. My lean is the lower number, so Phase 3's choices have something to add.

## 4. On the farm (2a)

At the yard (`pellam_farm.txt pf_yard`), after the description:

- **Merel's report** — a short paragraph, only when at least one week has passed since the last visit, *described in her voice, not quoted at length*. Built from the settled weeks:
  - What sold: "She's had a steady run of eggs at the Lane." / "Winter's slowed the hens to a trickle."
  - The harvest when it happened: "The barley's in. She sold the most of it and stored the rest."
  - Bad luck by name: "A blight came through the Lane's fields; she cut what she could."
  - The money: her account book open on the bench, the player's half counted out.
  - One line, not a page. The panel has the detail.
- **New option: "Take your share from Merel."** `[N Silver Marks]` — pays `held` out through `economy currency_add` behind the once-only guard and zeroes it. Hidden when nothing is waiting.
- The talk stays described, not quoted (it repeats). Merel's quoted lines come in Phase 3's work days and the story quests.

## 5. The Holdings panel (2b)

- **A "Holdings" rail button**, shown only once the player owns a holding. Opens a dialog in the quest journal's frame (`questjournal.js` / `.css`).
- **One tab per holding** (Phase 2: the Pellam farm) and a **Summary** tab.
- **The farm tab:**
  - The field: what's in it and when it's due (Phase 2: "Barley, sown in Spring, cut in Autumn"; "Stubble until spring").
  - The hens: how many.
  - The store: grain in bushels.
  - Your share waiting with Merel, and the tax put by.
  - The last 12 weeks as a short table: eggs, field, costs, your share, a note (blight, harvest).
- **Summary:** this month and the total so far, across holdings.
- Shows state only; no instructions in the panel (the no-UI-prose rule).
- Opening it settles the farm first, so it's always up to date.

## 6. Checks

- `tools/check_holdings.js`: the engine alone — a year of ticks gives the yearly totals above; settling twice on one day changes nothing; a blight year pays less; the share never goes negative; skipping 60 days settles 8 weeks at once.
- Play scripts: arrive with weeks owed (report shows, share offered), collect the share (coin moves once on refresh), arrive with nothing owed (no report, no option), a harvest week, a blight week.
- The panel: a headless-Chrome probe that opens it and reads the farm tab.
- The usual lint, quicktest and play_all.

## 7. Questions for the designer

1. **Income level:** the lower harvest (about 1.6c a day to the player before Phase 3) or the FARM_PLAN target (3-6c a day from the start)?
2. **Where the share is collected:** at the yard only (my pick: a reason to come home), or also by the panel?
3. **Rail button:** only once a holding is owned (my pick), or always, empty until then?
4. Build **2a first and check it in the game, then 2b** (my pick), or both together?
