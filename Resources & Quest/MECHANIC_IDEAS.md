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

## Battlefield terrain: new types

The fight lanes already have `difficult_terrain`, `chokepoint`, `high_ground`, `cover`, `water` and `fire`, plus `web` and `grease`, which only spells lay down (`COMBAT_ENGINE_PLAN.md`). Each new type would be one more `combat_terrainN_type` value, so a scene can place it with the `fixed` layout or let the random layouts roll it. Logged 2026-12-06 from the Ashstone Barrow rat fights.

- **Ice / slick ground (wanted soon).** Moving into or through the space calls for a DEX save or you fall Prone, the same check Grease makes. Read Grease's rules first so the two share one code path. Ice may also make the space difficult terrain.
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
