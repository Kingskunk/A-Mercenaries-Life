# Mechanic Ideas

A backlog of systems and features worth building later — not quests or content (see `Random Quest Ideas.md` for those), but engine-level mechanics. An entry here is a lead, not a commitment: read it, decide whether it is still wanted, then move it to a real plan (`*_PLAN.md`) or `COMBAT_ENGINE_PLAN.md`/`GAMEPLAY_MECHANICS_RULES.md` once work actually starts, and delete it from this file.

Add an entry when an idea comes up mid-task that is out of scope for the piece at hand. Keep each entry short: what it is, why it'd matter, and anything already decided about it.

---

## Fight aftermath: what the story can know about each foe

Logged 2026-12-21 from The Uncut Coat's fight at the split pine. After a fight, the story learns only each foe's outcome (`combat_resultN_outcome`: down, fled, surrendered, standing). When a foe surrenders, the engine sets its HP to 0 (`combat_enemy_broken_act` in `combat.txt`) and prints one of three random surrender lines (throws the weapon down and backs off, sinks to one knee, steps back with empty hands). An aftermath page therefore cannot tell how hurt a leader was or which line the player just read. A foe who surrenders on morale at full HP, then "bleeds" on the next page, reads wrong. For now, aftermath prose states only the recorded facts (see `adc_uc_fight_clean` in `harwick/addercombe/uncut_coat.txt`).

- **Exit state in the results.** Two more fields per foe beside `_outcome`:
  - `combat_resultN_hurt`: "unhurt", "hurt" or "badly", from HP before it is zeroed.
  - `combat_resultN_exit`: the line the player saw: "threw_down", "knelt", "stepped_back", "beaten" or "fled".

  Set them in the surrender, flee and non-lethal "beaten" paths, and record them in `combat_record_results`. One shared change, so no quest needs revisiting; aftermath pages can then follow on from the exact line ("Pryce, still kneeling…").
- **An outcome sweep tool.** It runs a play script's fight across many seeds and lists every result combination it reaches: who fell, surrendered or fled, and how hurt each was. It prints the aftermath page for one seed of each combination, so a writer reads every variant. The Uncut Coat found this bug by hand with 12 seeds. It could build on `tools/probe_fight.js` and `scripted_play.js`'s `seed`.
- **A checklist line.** In `CONTENT_WORKFLOW.md`'s enemy-or-fight section: aftermath prose describes only what the result fields record, and a fight is not done until the sweep's pages have been read.

## Aging: what is left

Built 2026-12-23 (`aging.txt`; the rules are under Aging in `GAMEPLAY_MECHANICS_RULES.md` section 13): race lifespans with a hidden rolled end age, race-scaled intake ages with two older starts, age stages and their score changes, six lasting ailments with the liniment, the hedge-doctor and spectacles to ease them, Master Ambrose's advice, and natural death in sleep. The timescale question is settled: the real calendar, one year each birthday. A full playthrough runs a few game years (level 5 needs 120 training days and 70 quests; the Pellam farm runs about two years), so only the older starts meet old age in ordinary play. What was not built:

- **Retirement and an epilogue.** Left out on the user's word (2026-12-23: "leave out that epilogue idea, I still don't trust it"). If it ever comes back, the epilogue would read the existing registries (`holdings.js` HOLDINGS, `overworld-data.js` HOMES, the mount roster, lorebook people) so new content needs no edit.
- **Other healers easing the ailments.** Only the Dredge-End hedge-doctor sets `ail_eased_day`. Any later mundane healer can set it the same way.
- **An icon for the Spectacles.** Prompt: square 1:1, transparent background, fills the square from edge to edge; a realistic, detailed game inventory icon in soft studio light of a pair of round ground-glass spectacles in a bent brass wire frame, lying open on a slim brown leather case; no text, no border, no person.
- **The dev menu's Change age** still offers only 19, 24 and 29; testing old age goes through play scripts (`tools/play_scripts/character/aging_*`).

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

The item, the barrow skeletons' drop and the Myrrhcap were built 2026-12-07, and their recipes on 2026-12-21 (my pick, open to change): A Primer of Wards teaches Cold Resistance (frog slime + bone shard), Barkskin (myrrhcap + bone shard) and Fire Resistance (frog slime + myrrhcap). They are in `ALCHEMY_CRAFTING_REFERENCE.md`. What is left:

- **Whether the price changes once it has a use.** Ambrose and Tomlin still buy the Bone Shard at 10c and the Myrrhcap at 12c (my prices).

## Fishing: what is left

Fishing is built (2026-12-23): the rod is used from the inventory, an hour a go, only at marked water (`EQUIPMENT_AND_ITEMS_REFERENCE.md`, "Fishing"). Left out of the first build on purpose:

- **Bait:** a cheap bought or dug bait that eases the check. Left out because there is no bait icon yet, and it would be one more purchase before every trip.
- **A fishing log:** the fish caught, each kind, and the biggest, in the dossier or the lorebook. `fish_caught` already counts every fish landed; nothing reads it yet.
- **Something happening while you fish:** a fight or a road event during the hour, on a dangerous tile. None happens now: the hour passes quietly.

## Scented soaps & bathing goods

Logged 2026-12-28. Right now **Lye Soap** (`lye_soap`) is the only soap item in the catalog, strictly for road/camp washing by open water or with a water jug (`equipment.txt`). Towns, bathhouses, and companion homes already reference nicer soaps in prose (Palmcote olive-oil soap, Hartwell lavender soap, cedar soap), so tiered soaps could become real items later:

- **Regional scented soaps:** e.g. Palmcote olive-oil soap, Hartwell lavender soap, cedar/pine tallow soap sold at general stores, herbalists, or bathhouses (priced above plain lye soap).
- **Mechanical hook:** Washing with scented soap (at camp, an inn washstand, a house tub, or in RP) could grant a lighter/shorter grooming buff (e.g. `+1 CHA` for 3–4 hours, non-stacking with `Freshly Bathed` and `Carnal Warmth` via `apply_grooming_buff`), while plain lye soap only restores `Clean` hygiene.
- **Roleplay & gifting hook:** Carrying a nice bar of scented soap makes a natural, affordable gift for companions (`exchange.takes` for Lina, Lyra, Vera, etc.) and gives the RP engine something concrete to acknowledge when bathing together.
- **Needs before building:** Item icons, `gear_catalog.json` entries + shop placement, and deciding whether inn/home washes can consume carried scented soap optionally instead of defaulting to free rough soap.

## Runaway bounties: a job only Stenmark has

Logged 2026-12-31 (the designer's idea, from the Keldrow plan). House Karr pays a reward for runaways and deserters, and every notice board in Stenmark already mentions those rewards, but nothing can be done about them. This would be a radiant job that turns up now and then on Stenmark's boards and nowhere else.

- **What it is.** A posting describes somebody and says where they were last seen. The player asks around, finds them on a road, in the hills or in a village, and decides what to do.
- **Why it fits.** The bounty system already takes prisoners alive, holds them on the road, lets them escape and pays at a board or a jail (`forts/bounty_board`, `bb_hand_do`). Stenmark also has a gap to fill: serving legal papers is switched off there until it has a version of its own (`writPosting` in `contracts-data.js`).
- **What makes it different from a bounty.** Most of these people haven't hurt anyone. By the approved lore, a runaway goes back to work with the reward added to what they owe, and a deserter hangs. So each one needs at least three ways out: bring them in, let them go, or take what they offer to look the other way.
- **How often.** Not every day, and never on every board at once. A rare posting gets noticed, and a daily one becomes a job like any other.
- **To settle first.** What it pays next to an ordinary bounty. Whether some are families with children, and whether the player can take those in at all. Whether letting people go is ever noticed by House Karr, or by the villages. Whether some of them really are dangerous.
- **Keep apart from Keldrow.** In Keldrow the player never sees who is hiding there, so no posting should lead to that house.
