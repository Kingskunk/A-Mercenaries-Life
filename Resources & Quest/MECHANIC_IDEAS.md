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

## Horses away from the rider: location, bond, loss and the saddlebags

Worked out with the designer on 2026-12-08. Nothing here is built yet. Read it with "Camp stash" above: both rest on the same rule, that a container belongs to a place.

**How it works today.** The saddlebags are a container (`inventory-data.js`, `needs: "has_horse"`, `dungeon: "waits"`). They can't be reached during a dungeon run, and the horse's carrying capacity is off there. Nothing records where the horse is. `horse_bond` (0–10, from grooming and feeding at a stable or the camp picket line) gives the faster mounted pace at 6+ and the greeting lines at 3 and 6, and nothing else. A horse leaves only when it's sold (`horse_dealer.txt hd_sold`) or when the stable keeps it after 3 unpaid days (`calendar.txt`). Horses can't die. **The designer's call: no horse death.** A horse that is gone for good counts as dead, and that is enough.

**Bugs to fix first (one small piece, worth doing before the rest):**
(Built 2026-12-08: the saddlebags empty with a horse the stable keeps and block a sale while full, `calendar.txt saddlebags_check` / `saddlebags_forfeit`; an item with an active keep tag can't be stowed, `inventory.js stowRoom`.)
1. **The horse teleports.** Found in a review on 2026-12-08. Every case is fixed by the horse's location, below:
   - **The Ashstone Barrow, both ways.** In at the Hidden Cave Mouth (marsh tile `bx`) and out by the stair (`ab`), or the reverse.
   - **The Longshade Forest.** Three mouths (`lf` south, `ua` east, `dl` deep): in at one and out at another.
   - **Wolves chapter 4.** The walk back from the Westwood camp (`ww`) ends in Langston (`lg`). Built 2026-12-08: with a horse, `wol_ch4_woods` tethers it at the field edge and `wol_ch4_camp_leave` rides back from there (45 minutes, not the 90-minute walk). The player still ends in Langston with the horse, which is right.
   - **Not teleports:** the river boat (the horse boards), escort runs (the horse walks with the wagons), town gates, the Silt Conduits (inside Port Valen).

**The plan, in order:**
1. **The horse has a location** (`horse_at`: empty means with you, otherwise the tile where it was left). Entering a dungeon, or any place you can't ride into, leaves it on that tile. Coming out somewhere else means you walk at foot pace until you go back for it. The map shows a horse marker, and the saddlebags card reads "With your horse at …".
2. **Containers belong to places.** The saddlebags' `dungeon: "waits"` becomes a general rule: a container can be reached only where it is. The saddlebags follow the horse, and later containers use the same rule (a camp cache, a cart). A container that can be lost (`losable: true`, the saddlebags) never takes an item with an active keep tag. With bug 2's fix, that keeps quest items out of every container anyway.
3. **The pitched camp as a base.** Picket the horse at `camp_tile` and leave a weight-capped cache there ("Camp stash", above), for the camp's 10 days. A camp outside a dungeon becomes a real plan for a stay of several days inside.
4. **Leaving the horse costs something.** One risk roll per night the horse is unattended, scaled by the tile's danger. A pitched camp, an Alarm ward or a hitching post lowers it, and live enemies at the entrance raise it (the barrow's brigands). What a failed roll does depends on bond:

   | Bond | A failed roll | Wanders off without grazing or fodder after |
   | --- | --- | --- |
   | 0–2 | It runs for the nearest stable: collect it for a fee | about 2 days |
   | 3–5 | It bolts: snapped tether, churned ground, and a "Search for [name]" option on the tile | about 4 days |
   | 6–9 | It only spooks: still there, though a thief may have taken one saddlebag item | about 6 days |
   | 10 | As at 6–9, plus a whistle recall from a nearby tile over a few hours (the Hidden Cave Mouth case) | about 6 days |

   **The search:** one hour, the better of Survival (tracking) and Animal Handling (calling it in), DC 12. A pass finds the horse nearby with its bags intact. A failure costs only the hour, and you can try again as often as daylight and food allow. The real deadline is the upkeep column: past it, the horse wanders to the nearest stable.
5. **The stable as the safety net.** A horse that reached a stable, or that a stable kept for unpaid board, comes back with its bags if its board is paid within a set number of days. Buying it back then halves the bond instead of resetting it to 0. Past that limit it's gone for good, bags and all.
6. **Neglect costs bond.** Each 2 days the horse is left untended costs 1 point, so leaving it is a real choice and grooming wins it back.

**Found in the review (2026-12-08), to settle with step 1:**
- **`has_horse` means "the horse is with you"** (recommended). About 35 scene reads and 5 in scripts already mean that: the river fare and boarding text, road tolls (`overworldmap.js`), mounted pace, the riding sound (`ambience.js`), contract checks (`contracts-data.js`), the inns' "check on your horse", the camp picket line and grooming, and the saddlebags' `needs`. Leaving the horse sets `has_horse` false and `horse_at` to the tile; going back for it sets it true again, so none of those reads change. Only the reads that ask whether the player owns a horse at all must also check `horse_at`: the dealer's buy and sell, the stable bill and the stable yard.
- **The stable bill follows the horse.** Today `calendar.txt horse_upkeep` bills whenever the player is off the road map, so a night in the barrow costs 2 copper of "stable board" at a ruin. It should bill where the horse is, and only at a settlement. A horse on a wild tile gets the nightly risk roll (step 4) instead.
- **The stable forfeit becomes a hold.** `calendar.txt saddlebags_forfeit` empties the bags at once today. Step 5 keeps them with the kept horse until its time limit runs out.

**What bond should not do:** decide whether the saddlebags can be reached (location decides that), or affect fights.

**Item guards as of 2026-12-08** (`tools/audit_discardable.js`):
- Hand-written story pieces (26, letters, rings and gifts) can't be discarded or stowed. Fine as they are.
- Catalog items with keep tags (18):
  - **Permanent (5):** heartwood fruit, bramble heart, herbalist's field notes, Morvath signet, Factor's amulet.
  - **Until a story flag (13):** honeycomb until `lsf_bear_healed`; sage, hornwort and wolfsbane until `wol_roi_cured`; the mayor's letter until `wol_ch5_letter_shown`; the Wolves evidence (scrapling claw weapon, moonshard, Iron Gap poster and warrant, Solaine's letter, lavender ribbon, holy vestments, Pickled Hen tankard) until `wol_chapter_6_complete`.
- **No unguarded quest-critical item was found.** The unique rewards without a tag (Lesser Amulet of the Beast, Flimsy Jeweled Dagger, Scrapling Claw salvage, the barrow's +1 weapon, greatclub, Sustaining Belt and jewelry) are granted once and never checked again, so they can be lost with a horse like any other gear.
- **None of these can be stowed while its tag holds** (`inventory.js stowRoom`).

## Battlefield terrain: new types

The fight lanes already have `difficult_terrain`, `chokepoint`, `high_ground`, `cover`, `water` and `fire`, plus `web` and `grease`, which only spells lay down (`COMBAT_ENGINE_PLAN.md`). Each new type would be one more `combat_terrainN_type` value, so a scene can place it with the `fixed` layout or let the random layouts roll it. Logged 2026-12-06 from the Ashstone Barrow rat fights.

- **Ice / slick ground (Implemented).** Moving into or through the space calls for a DEX save or you fall Prone, the same check Grease makes. Read Grease's rules first so the two share one code path. Ice may also make the space difficult terrain.
- **Darkness / dim light.** Attacks past a set range have disadvantage unless the attacker has a light or darkvision. A torch or the Light spell lifts it. Suits barrows and caves.
- **Hazard edge (pit, ledge, river).** A creature shoved off the edge takes falling damage or is out of the fight. It works with Shove and Prone.
- **Breakable cover.** Cover with a few HP. When it breaks it becomes difficult terrain.
- **Gas / spores.** A creature that starts its turn in the space makes a CON save or is Poisoned.
- **Deep water.** Swimming moves at half speed, worse in heavy armour, and goes further than `water`'s Wet.
- **Unstable rubble.** Spend an action to bring it down and block a lane, which turns that lane into a chokepoint or a wall.
- **Cramped ceiling.** Large or reach weapons take a penalty, and nothing can fly.

## Sleep spell

The game has no Sleep spell (a 1st-level wizard, sorcerer and bard spell). Logged 2026-12-07 from the Ashstone Barrow skeletons.

- Follow the 2024 rules: a 5-foot sphere of creatures makes a WIS save; a creature that fails is Incapacitated, and Unconscious at the end of its next turn unless it passes again. Damage or a shake wakes it.
- Creatures that don't sleep, or that are immune to Exhaustion, pass automatically. That covers every undead in the enemy library (skeletons, zombies, the wight, lacedons) and elves.
- Check first how far the engine already handles an Unconscious enemy (attacks against it have advantage, a hit from close by is a critical).

## Bone Shard: the skeletons' drop, into the potion system

The Nine Court plan (`quests/THE_NINE_COURT_PLAN.md`, "The supply") makes the bone of destroyed leyline skeletons one of the Court's two ingredients, with black myrrh-gum. It was "bone ash" until the designer retconned it to Bone Shard (2026-12-07); the Lyra quest, the quest log, the Factor's journal, the plan and the board now say bone shard. The item and the barrow skeletons' drop are built (2026-12-07): one shard a skeleton, gathered with no check, Ambrose and Tomlin buy it at 10c (my price), 0.1 lb. What is left is the potion system.

- **The item:** Bone Shard (`bone_shard`). Splinters of bone veined with violet, left when a leyline skeleton is destroyed; the name alone sets it apart from ordinary bone (the designer). The icon: `ICONS/Item/Miscellaneous_item/Alchemy/Ingredient/Divine_Bone_Shard_Item_Icon.png` (and `_Unfaded.png`).
- **Link it into the potion system:** it is an alchemy ingredient as well as the Court's. Decide the recipes that use it (`ALCHEMY_CRAFTING_REFERENCE.md`), and whether the price changes once it has a use.
- **The Myrrhcap goes with it** (built 2026-12-07): the Court's other ingredient. A pale mushroom glowing faint blue that weeps a black gum, harvested in the barrow's Emerald Artery (Nature DC 12, 3 or 1, once per refill); the Court renders black myrrh-gum from it. Ambrose and Tomlin buy it at 12c (my price), 0.1 lb, icon `FOOD_Glowcap_Mushroom_Unfaded_Icon.png`. It needs recipes too, likely paired with the Bone Shard.
