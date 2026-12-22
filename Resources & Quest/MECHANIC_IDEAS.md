# Mechanic Ideas

A backlog of systems and features worth building later — not quests or content (see `Random Quest Ideas.md` for those), but engine-level mechanics. An entry here is a lead, not a commitment: read it, decide whether it is still wanted, then move it to a real plan (`*_PLAN.md`) or `COMBAT_ENGINE_PLAN.md`/`GAMEPLAY_MECHANICS_RULES.md` once work actually starts, and delete it from this file.

Add an entry when an idea comes up mid-task that is out of scope for the piece at hand. Keep each entry short: what it is, why it'd matter, and anything already decided about it.

---

## Fight aftermath: what the story can know about each foe

Logged 2026-12-21 from The Uncut Coat's fight at the split pine. After a fight, the story learns only each foe's outcome (`combat_resultN_outcome`: down, fled, surrendered, standing). When a foe surrenders, the engine sets its HP to 0 (`combat_enemy_broken_act` in `combat.txt`) and prints one of three random surrender lines (throws the weapon down and backs off, sinks to one knee, steps back with empty hands). An aftermath page therefore cannot tell how hurt a leader was or which line the player just read. A foe who surrenders on morale at full HP, then "bleeds" on the next page, reads wrong. For now, aftermath prose states only the recorded facts (see `adc_uc_fight_clean` / `adc_uc_fight_blood` in `harwick/addercombe/uncut_coat.txt`).

- **Exit state in the results.** Two more fields per foe beside `_outcome`:
  - `combat_resultN_hurt`: "unhurt", "hurt" or "badly", from HP before it is zeroed.
  - `combat_resultN_exit`: the line the player saw: "threw_down", "knelt", "stepped_back", "beaten" or "fled".

  Set them in the surrender, flee and non-lethal "beaten" paths, and record them in `combat_record_results`. One shared change, so no quest needs revisiting; aftermath pages can then follow on from the exact line ("Pryce, still kneeling…").
- **An outcome sweep tool.** It runs a play script's fight across many seeds and lists every result combination it reaches: who fell, surrendered or fled, and how hurt each was. It prints the aftermath page for one seed of each combination, so a writer reads every variant. The Uncut Coat found this bug by hand with 12 seeds. It could build on `tools/probe_fight.js` and `scripted_play.js`'s `seed`.
- **A checklist line.** In `CONTENT_WORKFLOW.md`'s enemy-or-fight section: aftermath prose describes only what the result fields record, and a fight is not done until the sweep's pages have been read.

## Aging: lifespan, complications, natural death

The player now ages one year every in-game Sagittarius 11th (`calendar.txt`, `age`/`age_desc`). Nothing happens with that yet — age is cosmetic.

Idea: give advanced age mechanical weight.
- Complications past some threshold (penalties to physical stats, slower healing, or similar), balanced against whatever an older character has gained by then (gold, gear, renown, companions).
- A natural-death end state at an advanced age, separate from combat death.
- Needs a decision on the game's realistic timescale — how many in-game years a campaign is expected to span — before picking thresholds; check the Pellam Farm / Linnet aging precedent (`lorebook-timbermouth.js`) for how long that quest already expects to run.

## Horses and other mounts: what is left

The horse plan (steps 1 to 6), the mount roster (pieces A to C) and the first breeds (piece D) were built on 2026-12-08; their rules are under Mounts in `GAMEPLAY_MECHANICS_RULES.md`. What follows was not built.

**Left from the horse plan:**
- **Containers belong to places, as a general rule.** The saddlebags, the lead bags and the camp stash each follow their own place today. A general rule would cover later containers (a camp cache, a cart), with a `losable: true` flag on any container that can be lost.
- **A hitching post** at a tile, once there is something to build it on.

**Small breed touches** (logged 2026-12-08, after the pony, cob and courser; the pony's bags, the courser's whistle and the daylight search were built 2026-12-20, see Mounts in `GAMEPLAY_MECHANICS_RULES.md`):
- **The dealers on each breed.** The pasture keeper might speak of the pony's footing on scree when asked, and the Wagoner's Rest groom of the courser's speed on the Valen road, beyond the one line in the pen.

**The warhorse** (logged 2026-12-08). A mount that fights beside the player: trained to stand fire, with a hoof attack, and worth far more than a courser. A mount in a fight is new to the fight engine, so it needs its own design pass with `COMBAT_ENGINE_PLAN.md` first. Questions to settle then: whether it fights as an ally slot or as part of the rider's turn, mounted combat rules (2024: a controlled mount moves on the rider's turn and can Dash, Disengage or Dodge), who sells one and for how much, and how a scene with no room for a horse (an inn, a dungeon) leaves it outside.

**Other kinds of mount** (the kind table, `mount-data.js`, takes one row each):
- **Donkeys and mules, if they come back:** easy to get (most village markets, a few silver marks), cheaper to board, haulers rather than riders.
- **Kind rules that limit play** (once a kind needs them): the largest rider it carries (a mount is a size larger than its rider), places it can't enter (an elephant stops at a town gate; a dog follows into a dungeon), and stables that won't take it.
- **Row fields not built yet:** pace by ground type beyond `rough` (a camel on sand, a mule on a mountain path), upkeep other than the horse's (a dog has no shoes; a camel goes longer between feeds), and a mount that comes looking for the player without a whistle (a dog).
- **Kinds with their own features,** each its own design pass: a large dog, a camel, an elephant, a unicorn. A kind that is not hoofed needs its own behaviour lines (`tools/check_mount_words.js --flavour` lists them).

## Battlefield terrain: new types

The fight lanes already have `difficult_terrain`, `chokepoint`, `high_ground`, `cover`, `water`, `fire` and `ice`, plus the pieces only spells lay down: `web`, `grease`, `daggers` (Cloud of Daggers), `stinking_cloud` and `hunger_of_hadar` (`COMBAT_ENGINE_PLAN.md`). Each new type would be one more `combat_terrainN_type` value, so a scene can place it with the `fixed` layout or let the random layouts roll it. Logged 2026-12-06 from the Ashstone Barrow rat fights.

- **Darkness / dim light.** Attacks past a set range have disadvantage unless the attacker has a light or darkvision. A torch or the Light spell lifts it. Suits barrows and caves.
- **Hazard edge (pit, ledge, river).** A creature shoved off the edge takes falling damage or is out of the fight. It works with Shove and Prone.
- **Breakable cover.** Cover with a few HP. When it breaks it becomes difficult terrain.
- **Gas / spores.** A creature that starts its turn in the space makes a CON save or is Poisoned.
- **Deep water.** Swimming moves at half speed, worse in heavy armour, and goes further than `water`'s Wet.
- **Unstable rubble.** Spend an action to bring it down and block a lane, which turns that lane into a chokepoint or a wall.
- **Cramped ceiling.** Large or reach weapons take a penalty, and nothing can fly.

## Bone Shard: the skeletons' drop, into the potion system

The Nine Court plan (`quests/THE_NINE_COURT_PLAN.md`, "The supply") makes the bone of destroyed leyline skeletons one of the Court's two ingredients, with black myrrh-gum. It was "bone ash" until the designer retconned it to Bone Shard (2026-12-07); the Lyra quest, the quest log, the Factor's journal, the plan and the board now say bone shard. The item and the barrow skeletons' drop are built (2026-12-07): one shard a skeleton, gathered with no check, Ambrose and Tomlin buy it at 10c (my price), 0.1 lb. What is left is the potion system.

- **The item:** Bone Shard (`bone_shard`). Splinters of bone veined with violet, left when a leyline skeleton is destroyed; the name alone sets it apart from ordinary bone (the designer). The icon: `ICONS/Item/Miscellaneous_item/Alchemy/Ingredient/Divine_Bone_Shard_Item_Icon.png` (and `_Unfaded.png`).
- **Link it into the potion system:** it is an alchemy ingredient as well as the Court's. Decide the recipes that use it (`ALCHEMY_CRAFTING_REFERENCE.md`), and whether the price changes once it has a use. **Partly done 2026-12-21 (my pick, open to change):** A Primer of Wards teaches Cold Resistance (frog slime + bone shard) and Barkskin (myrrhcap + bone shard), and Fire Resistance from frog slime + myrrhcap. Prices unchanged.
- **The Myrrhcap goes with it** (built 2026-12-07): the Court's other ingredient. A pale mushroom glowing faint blue that weeps a black gum, harvested in the barrow's Emerald Artery (Nature DC 12, 3 or 1, once per refill); the Court renders black myrrh-gum from it. Ambrose and Tomlin buy it at 12c (my price), 0.1 lb, icon `FOOD_Glowcap_Mushroom_Unfaded_Icon.png`. It needs recipes too, likely paired with the Bone Shard.

## Quest: the forger, and an end to Sefton Strickland's story

Logged 2026-12-22. **Next quest after Show of Hands is built** (the designer): it is meant to bring closure to Strickland's part in the Pellam farm story and Barleycross. It is a quest, not a mechanic, and is here because there is no quest backlog file. Plan it with `prompts/quest_design_prompt.md`.

**The loose end it uses.** In The Boundary Stone, the witness on Strickland's paper, Corran Hart (Wenna's father), had been dead three months when he "signed" (`bs_flaw`). Somebody in Timbermouth forged it, and nobody ever asks who.

**Proposed, not agreed yet:**
- **The start:** after both Show of Hands and The Boundary Stone. Wenna or Emmet Rowe notices something wrong with another of Strickland's papers.
- **The middle:** the player goes to Timbermouth to find the forger, and to learn whether Strickland knew. He did. He never lies to anyone's face, but he will buy a lie from somebody else.
- **The endings:** he is exposed and has to give land back, the player makes a private deal with him, or he gets away with it.
- **What can be won back:** Emmet's farm, Long Meadow before its ten years are up, and Ruddock's strip if the hearing was lost.

**To settle when planning:**
- What it reads: `bs_stage`, `bs_field`, `bs_flaw`, `bs_lie_caught` (Wenna remembers a lie), `bc_sh_ending`, `bc_sh_visit` and `pf_stage`. A player can win the hearing without ever finding the forgery, so the quest needs its own way to it.
- Whether Merel's buyer in `pellam_farm_deal.txt` ("a man in Timbermouth who owns half the strips south of the common already") is Strickland. The game never says so.
- Osmund Tredge's part. He read the forged paper aloud at the hearing.
- How it plays for someone who took Strickland's gold in Show of Hands.
- Whether winning Ruddock's strip back changes the farm's lease and takings.
