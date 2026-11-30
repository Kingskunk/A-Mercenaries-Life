# Pellam farm, Phase 3: two fields, crop choice, work days, holding the harvest, a decent loft, First Harvest

Status: **approved 2026-11-30 with the picks in §9. 3a built 2026-11-30** (`web/mygame/holdings.js` fields, crops, work days and the hold order; `tools/check_holdings.js` Phase 3 rules; the panel's field rows, store and hold line). **3b built 2026-11-30**: in `pellam_farm.txt`, "Sit down with Merel over the farm's business" (the sowing talk per field, clearing the weedy half by work day or 4 silver, the hold order, the decent loft), the two work days on the yard menu (morning only, not in severe weather, run until dusk), First Harvest after the first harvest work day, the fitted loft (ready in three days; sleeps as a private bed). A failed work day still uses up the year's chance (holdings.js `tried`). 18 `pf3_*` play scripts; dev hub starts "early spring" and "just before the harvest".

**Tuned in the build** (to land on the §3 targets, checked by `check_holdings.js`): crop worths raised about an eighth (barley 18 gold a full field, oats 16, roots 11, beans 9); held grain sells at **1.4x** in winter, not 1.25x, so holding pays about 9 percent more overall (the 1.25x gave only 4); and a week that costs more than it takes in (seed at sowing, a lean winter) now leaves a shortfall the next good weeks pay off before anything is split, so the seed is really paid. Results, three farm-years, events off: one field 6.7 gold a year; two fields of barley 9.75; both work days 11.6; holding 10.65; work days and holding 12.7. Parent: `Resources & Quest/FARM_PLAN.md` §6, §7, §7a, §9, §11, §13 (Phase 3). Numbers marked *(proposal)* are first guesses to tune. Builds on Phase 2 (`quests/pellam_farm_phase2.md`, `web/mygame/holdings.js`).

## 1. What Phase 3 adds

The farm starts asking for decisions:

- **A second field**, the weedy half of the strip, once it's cleared.
- **What each field grows**, chosen in spring.
- **Two work days a year**, ploughing and the harvest, each optional.
- **Selling or holding the harvest**, the farm's one trading decision.
- **The loft made decent**, the first step of the player's home (FARM_PLAN §7a).
- **First Harvest**, the first Merel beat.

No livestock, land, hired hands or cottage yet (Phases 4 and 5).

Built in two pieces, each checked before the next:

- **3a. The engine and the panel:** fields and crops in `holdings.js`, work-day and hold effects, the panel's field rows.
- **3b. The farm pages:** the spring sowing talk, the two work days, clearing the weedy half, the hold order, the loft upgrade, and the First Harvest scene.

## 2. The fields *(proposals)*

| Field | Starts as | Size |
| --- | --- | --- |
| **The worked half** | Barley (what Phase 2 grows) | Full |
| **The weedy half** | Weeds, until cleared | **60 percent** of a full field (thin, tired soil) until a year of beans brings it to full |

**Clearing the weedy half**, at the farm, any season but winter:
- **Do it yourself** as a work day: a day of game time and an Athletics check. A success clears it; a failure clears half, and a second day finishes it.
- **Or pay hands from the Lane:** 4 silver, done in a week.

## 3. The crops *(proposals)*

Chosen per field in **Spring (Aries to Gemini)**, on a visit. With no choice, Merel sows what the field grew last year.

| Crop | Seed (from the share) | Worth at harvest, full field | Harvested | Note |
| --- | --- | --- | --- | --- |
| **Barley** | 8 silver | ~16 gold | early Scorpio | Steady; the Lane always buys it |
| **Oats** | 6 silver | ~14 gold | early Scorpio | Hardier: a blight hurts it half as much. Feeds livestock later (Phase 4) |
| **Roots** | 4 silver | ~10 gold | late Virgo (summer) | Cheap and early, but keep badly: never held over winter |
| **Beans** | 6 silver | ~8 gold | early Scorpio | Feeds the soil: next year's crop on that field +20 percent, and a bean year brings the weedy half to full size for good |

Flax comes later, with the cloth trade.

**What that does to income:**
- Two fields of barley with no work days: about **10 gold a year** to the player, up from 6.5.
- With both work days and a good hold: about **12 gold**.

That's the low end of the mid-farm band (FARM_PLAN §9, 12 to 15), leaving livestock (Phase 4) to finish the band.

## 4. Work days *(proposals)*

Optional. Each takes a day of game time (8 hours) at the farm and one skill check. Each is offered once a year, in its window, and carries a short Merel or Linnet moment. Skipping one only costs the bonus.

| Work day | Window | Check | Success | Failure |
| --- | --- | --- | --- | --- |
| **Ploughing and sowing** | Aries to mid-Taurus | Athletics DC 12 (or Animal Handling with a borrowed ox) | +10 percent on this year's harvest, both fields | Nothing extra; the day is spent |
| **The harvest** | the three weeks around 1 Scorpio | Athletics DC 12 | +10 percent on what the harvest sells for | Nothing extra |

Each success adds 1 to `pf_trust`, once a year.

## 5. Selling or holding the harvest *(proposals)*

A standing order at the farm, changeable on any visit:

- **Sell at harvest (the default):** as in Phase 2. Two thirds sold at once, a third kept back for seed.
- **Hold it in the store:** a third sold at harvest, a third kept for seed, and the middle third sold off evenly through Winter at **1.25×** the harvest price, because grain is dearer in the lean months.
  - Without a barn (Phase 5), about **a tenth of what's held spoils**, which makes holding worth about 10 percent more than selling.
  - The barn removes the loss and lets more be held.
  - Roots can't be held.

The panel shows what's held and what's sold each week.

## 6. A decent loft (FARM_PLAN §7a, step 1) *(proposals)*

Ordered from Merel at the farm, who sends for a carpenter on the Lane: **15 silver, ready in 3 days**, the same pattern as the Port Valen house upgrades.

- A raised bed frame, a wool mattress, a chest and a shutter on the gable.
- **Sleep:** the loft stops counting as a shared bunk. It becomes a private bed: 2 HP a night, with the wool blanket's +1 still working.
- **Prose:** the loft page and the sleep text change to match.
- **Gates nothing:** the cottage (Phase 5) is the gate for Merel's lover scenes (FARM_PLAN §11). The loft only makes the farm a better place to sleep.

## 7. First Harvest (story beat 3)

Fires the first time the player does the **harvest work day**. Written to the player-voice rule (NARRATIVE_GUIDELINES §5, "The Player Talks Like a Person"):

- **The setting:** the last load is in, and the two of them sit on the bench at dusk with the barley dust still on them.
- **Merel speaks of Aldis** without the grief catching. She mentions he never could cut a straight swath.
- **Merel laughs once,** the first time the player has heard it.
- **The player takes part:** teasing, sympathizing, or telling something of their own, never only prompting.
- **One choice at the end** shapes the close: stay a while on the bench, or let her go in to Linnet.
- **Effect:** +1 `pf_trust`, and the flag `pf_first_harvest` that later beats read.
- **Nothing romantic.** It's the first time she lets her guard down.

## 8. Checks

- **`check_holdings.js`, new rules:**
  - two-field yearly totals land in the stated bands
  - beans raise next year's crop, and turn the weedy half to full size
  - roots are never held
  - holding pays about 10 percent more than selling
  - work-day bonuses apply once a year
- **Play scripts:**
  - the spring sowing talk, each crop
  - clearing the weedy half, by work day (success and failure) and by paying
  - each work day, success and failure, in and out of its window
  - setting and clearing the hold order
  - ordering the loft, and sleeping in it before and after it's ready
  - First Harvest, each closing choice
  - A refresh never pays or charges twice.
- **The panel:** a headless-browser probe of the new field rows and the store.
- The usual lint, quicktest and play_all.

## 9. Questions for the designer

1. **The weedy half at 60 percent** until a bean year: fine, or start it at full size?
2. **The work-day bonus (+10 percent) is split half and half** like everything else: fine, or should a work day's bonus go to the player only?
3. **Holding the harvest worth about 10 percent more** before a barn: enough to be a real choice?
4. **The decent loft at 15 silver,** giving a private bed's sleep: fine?
5. Build **3a first, then 3b** (my pick), or together?
