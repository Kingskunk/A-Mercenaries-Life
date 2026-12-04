# Mechanic Ideas

A backlog of systems and features worth building later — not quests or content (see `Random Quest Ideas.md` for those), but engine-level mechanics. An entry here is a lead, not a commitment: read it, decide whether it is still wanted, then move it to a real plan (`*_PLAN.md`) or `COMBAT_ENGINE_PLAN.md`/`GAMEPLAY_MECHANICS_RULES.md` once work actually starts, and delete it from this file.

Add an entry when an idea comes up mid-task that is out of scope for the piece at hand. Keep each entry short: what it is, why it'd matter, and anything already decided about it.

---

## Aging: lifespan, complications, natural death

The player now ages one year every in-game Sagittarius 11th (`calendar.txt`, `age`/`age_desc`). Nothing happens with that yet — age is cosmetic.

Idea: give advanced age mechanical weight.
- Complications past some threshold (penalties to physical stats, slower healing, or similar), balanced against whatever an older character has gained by then (gold, gear, renown, companions).
- A natural-death end state at an advanced age, separate from combat death.
- Needs a decision on the game's realistic timescale — how many in-game years a campaign is expected to span — before picking thresholds; check the Pellam Farm / Linnet aging precedent (`lorebook-timbermouth.js`) for how long that quest already expects to run.

## Camp stash: leaving items at a pitched camp

Pitched camps (`PRISONER_CAMP_PLAN.md`, section 1) remember one wild tile with a ⛺ on the map. Nothing can be left there but a tied prisoner.

Idea: let the player leave items at the camp and come back for them.
- A small stash, weight-capped, so it never becomes free storage for a whole inventory.
- Items left there could go missing over time: animals, weather, passers-by (a daily chance, worked out from the days away, like the prisoner's escape roll).
- Decide first whether the camp falling apart after 10 days takes the stash with it.
