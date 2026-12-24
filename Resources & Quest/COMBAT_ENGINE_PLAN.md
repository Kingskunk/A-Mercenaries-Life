# Combat Engine Plan

This file is the starting point for any session that works on the fight system. It says what exists, what engine work is left, which decisions are waiting on the designer, and how to check a change before calling it done. It is a to-do list, not a changelog: a finished item is cut, and a rule it leaves behind goes into `GAMEPLAY_MECHANICS_RULES.md` (sections 5 and 6), which holds the rules of the system. How a piece of code works belongs in its `*comment`.

---

## 1. Where things stand

The 2026-11 refactor had one aim: adding a spell, an enemy, an enemy caster or a test fight should be a data entry and a short script, with checks that catch a mistake. What exists, one line each (the rules are in `GAMEPLAY_MECHANICS_RULES.md`):

| Area | Where |
| --- | --- |
| Shared conditions: Blinded, Slowed, Frightened, Restrained, Paralyzed, each with a source | `condition_apply` / `_has` / `_end` / `_end_by_source` / `_tick` (`combat_dice.txt`) |
| Concentration | `concentration_begin` / `_end` / `_reconcile` / `_damage_check` / `_end_incapacitated` |
| Spell numbers from data, every spell | `tools/spell_book.json` -> `node tools/gen_spells.js` -> `spell_facts_load` |
| Shared rolls | `roll_spell_damage`, `resolve_spell_hit`, `resolve_spell_heal`, `roll_spell_temp_hp`, `roll_spell_dice` |
| Assigned enemy spells | `tools/encounter_catalog.json`, `*_cast_*_override` |
| One reason per unavailable option | `combat_why_<id>`, `combat_eval_spell_why`, `battlehud.js` |
| Sight rule | `combat_player_can_see` |
| Replay guard: no spell writes a replay lock inside a fight | `pageReplayGuard` (`web/scene.js`), `combat_chain_begin` / `_end` |
| Terrain, including spell patches (Web, an enemy's Web, Grease; fixed water, fire and ice) | `combat_terrain1..4`, `combat_movement.txt`, `combat_ai.txt` |
| Assigned abilities (special moves, the Net, Multiattack, riders, traits) | `tools/ability_book.json` -> `node tools/gen_abilities.js`, `combat_abilities.txt` |
| Prone, Restrained, Paralyzed, Frightened and Bane on every side | `prone_apply`, `condition_*`, `resolve_save` |
| Enemy casting by spell shape, at the player and at allies | `combat_enemy_player_action`, `fight_enemy_ally_attack`, `spell_worth_casting` (`combat_ai.txt`) |
| Enemy buffs, heals and reactions | `enemy_precast_buffs`, `enemy_try_heal`, `enemy_try_blade_ward`, `enemy_shield_check` |
| Ally casters | `combat_ally_cast_spell_*_override`, `fight_ally_cast`, `resolve_ally_cast_damage` |
| Morale by side HP share (the player counts with the allies) | `combat_morale_check`, `tools/test_morale.js` |
| Late enemies: an `arrives` round and an `enters_at` range tier; plus queued waves (`combat_wave1..8_*`) that wait when all 6 slots are live and recycle fallen enemy slots | `combat_reinforcements_arrive`, `fight_claim_enemy_slot`, `fight_reset_enemy_slot`, `fight_spawn_wave_enemy`, `tools/encounter_catalog.json` |
| Ally & summon slot recycling plus late-arriving ally waves (`combat_ally_wave1..4_*`; unused first, then fallen summons, then fallen original allies with `_orig_down` HP restoration in `fight_cleanup`) | `fight_count_free_ally_slots`, `fight_claim_ally_slot`, `fight_reset_ally_slot`, `combat_reinforcements_arrive` (`combat.txt`) |
| Subclasses, one per class at level 3: Abjurer, Fiend, Battle Master, Wild Heart, Valor, Gloom Stalker, Assassin (and the rogue's Steady Aim) | `refresh_features` (`character_progression.txt`); the rules are under "Subclasses" in `GAMEPLAY_MECHANICS_RULES.md` |
| Weapon masteries: picks, the eight properties, the battle bar card | `weapon_mastery.txt`, `combat_mastery_apply` (combat.txt); rules under "Weapon mastery" in `GAMEPLAY_MECHANICS_RULES.md` |
| Dev Hub test fights | `dev_hub.txt`, `fight_dev_*` (combat.txt) |
| Test tooling: the whole script folder in about six to eight minutes, or only the scripts a change can reach | `tools/play_all.js`, `tools/suite_report.js`, `tools/scripted_play.js` |

What is cheap now: a spell that fits the shared rolls (data entry, generator run, short cast label, one seeded refresh script); an enemy type, a template fight, a hand-written fight with overrides; an enemy caster, when the spell already has its non-player effect routine.

---

## 2. How to work on this system

These habits each exist because something went wrong without them.

1. **Review the diff, not the report.** On 2026-11-15 a session reported a passing quicktest on a `combat.txt` that had lost its last 400 lines. Run `git diff --numstat` against the commit before the work and account for every file with deletions. Search changed files for the text `truncated for diff preview`.
2. **Last step, after the final file write:** quicktest on the fight scenes, then `git status --short` and `git diff --numstat`. `combat.txt` must still end with the `fight_orren_guards` block. Count `*label` lines before and after any write to `combat.txt` or `combat_spells.txt`.
3. **Never write tool output, a preview or a shortened copy of a file back to disk.**
4. **Any engine change is compared across the whole script folder, before and after.** The claim to aim for is "every transcript identical, or different only in line numbers", with each other difference listed and explained. "The tests pass" is a weaker claim.
5. **Use a git worktree for the old commit.** No `git stash`.
6. **Every new spell gets one play script with `"refresh": true`, `"refreshText": true` and a `"seed"`.** Without a seed the tool fixes the dice, so a re-roll on refresh cannot show. Also check the Sight rule (does it name "a creature you can see"?) and set `"concentration"` in the data if it has it.
7. **Read the new page as a player would** before reporting it done.
8. **Never build a variable name from a spell id, class or level with `{}`.** Quicktest forces the true side of every `*if`, so the name can resolve to something that does not exist. Use explicit branches; let a generator write them.
9. **`*temp` does not cross `*gosub_scene`.** A value another scene must read is a global, created in `startup_parts/` and in `mygame.js`.
10. **No `*comment` between an `*if` body and its `*elseif`.**
11. **Edit `startup_parts/`, never the built `startup.txt`.** Rebuild with `tools/build_startup.js`.
12. **A generator must not overwrite a hand edit.** Put the wording in the source data and regenerate.
13. **Banners name the state only.** No rules text or instructions on screen.
14. **A lock stays wherever a routine can be reached outside a fight.** The replay guard only runs while `combat_engaged` is true. False Life is the example: it can be cast from the stats screen.
15. **A disagreement between data and play is listed, not fixed.** The designer decides which side is right.
16. **`*create` takes no negative literal.** Use a sentinel (99 for "none", as `combat_enemyN_enters_at` does).

### The checks

Run from the repository root.

```
node tools/build_startup.js --check
node tools/gen_spell_book.js --check
node tools/gen_spells.js --check
node tools/gen_encounters.js --check
node tools/test_morale.js
node tools/test_encounters.js

node tools/suite_report.js --touches=combat*   only scripts that ran a combat file (about 650 of 1,900)
node tools/suite_report.js --changed           only scripts a scene file with uncommitted changes can reach
node tools/suite_report.js                     the whole folder, against the saved baseline
node tools/play_all.js combat/ <name parts>    a folder, or scripts whose path contains one of these
node tools/play_all.js --root=<worktree> --out=<old folder>     the same on the old commit

node quicktest.js mygame startup combat combat_spells combat_movement combat_dice combat_prose combat_ai dice_engine dev_hub equipment choicescript_stats dungeon character_stats
```

Every script in the folder passes, so the full suite exiting 0 is the whole check, and any failure belongs to the change being made. Use `--changed` or `--touches` while working on a piece, and the full suite at the end. Play scripts live in area folders (`combat/`, `character/`, `systems/`, `story/<region>/`); a new one goes in its start scene's folder, and bare file names stay unique.

### Rules block to paste at the top of a hand-off prompt

```
RULES FOR THIS SESSION
- Edit startup_parts/, never the built startup.txt; rebuild with tools/build_startup.js.
- Never write tool output, a preview or a shortened copy of a file back to disk. After every
  write to combat.txt or combat_spells.txt, count the *label lines and compare with before.
- Generated blocks are never hand-edited; a generator must not overwrite a hand edit.
- No git stash; use a worktree for comparisons. No commits. Ignore play_game.html.
- Never build a variable name from a spell id, class or level with {}. Use explicit branches.
- No *comment between an *if body and its *elseif. *temp does not cross *gosub_scene.
- A spell inside a fight writes no replay lock. Do not add any.
- A disagreement between data and play is listed for the user, never fixed by changing play.
- Your very last step, after every file write: quicktest on the fight scenes, then
  git status --short and git diff --numstat. Explain every file with deletions, and confirm
  combat.txt still ends with fight_orren_guards's block.
- Say plainly what you did not run.
```

---

## 3. Engine work still to do

In the order I would take it. Each item is one hand-off, sized to review in one sitting.

### 3.1 Gaps in what exists

None open. Add one here when a play-through finds it.

### 3.2 Subclass pieces left out or waiting

All seven subclasses are built (table in section 1). What each one left behind:

- **Weapon properties (next, the user, 2026-11-24).** Weapon proficiency and the first martial weapons are built (`GAMEPLAY_MECHANICS_RULES.md`, Weapons). Thrown is built (2026-11-25, `GAMEPLAY_MECHANICS_RULES.md`, Thrown weapons). Versatile is built (2026-11-25, `GAMEPLAY_MECHANICS_RULES.md`, Versatile weapons). Heavy is built (2026-11-25, `GAMEPLAY_MECHANICS_RULES.md`, Heavy weapons). Light and the off-hand attack are built (2026-11-25, `GAMEPLAY_MECHANICS_RULES.md`, Light weapons); every weapon property is now in. The Two-Weapon Fighting style is built too (Fighter, Ranger). Not built, if wanted: enemies and allies throwing or dual-wielding. Weapon masteries (2024) have their own plan in 3.2c. Later, not built: enemies and allies throwing weapons, the Thrown Weapon Fighting style. Weapons of several dice are built (the Greatsword and the Maul, 2d6). Rogue martial training already covers both Finesse and Light (`weapon_prof_check` reads `wpc_light` from the generated catalog). Plain arrows and bolts stay uncounted (the user); only special arrows are tracked.
- **Umbral Sight, built as homebrew (the user, 2026-12-10).** RAW's "invisible in darkness to darkvision" would need light rules, enemy senses and a rework of hiding and stealth, so instead: through round 1 of every fight the Gloom Stalker is unseen in the shadows (its attacks have advantage, attacks on it have disadvantage) until a hit lands on it (`combat_umbral_lost`). Scripts: `combat/gs_umbral_sight_*.json`, `gs_no_umbral_below_level_3.json`.

### 3.2a AI work (the user, 2026-11-25)

- **The decision trace is built** (`GAMEPLAY_MECHANICS_RULES.md`, AI decision trace). Enemies set the grease under the player alight (built 2026-11-25); choke points were already held. The Shove into a hazard is built too (2026-11-25). An Engaged enemy on a hazard was checked and needs nothing: a melee one stays to fight, a ranged one already falls back. The Shove, the grease ignition and the terrain step are weighted rolls, not sure things (2026-11-25). A burning enemy uses water too (2026-11-25). The AI terrain list is done; allies use water, set grease alight under foes and shove foes into hazards too (2026-11-25); the trace gaps are tabled (3.2b) (the turn's overall branch, the Net, the chase commit, allies' spells). Trace each new decision as it is added.
- **Built: waking a sleeping friend (2026-12-10).** A foe sharing a tile with a fellow foe who is Drowsy, Asleep or Spellbound (Hypnotic Pattern reads the same) weighs spending its action to shake it awake: 40%, +20 when the player stands on the sleeper's tile, +15 when no other foe is awake, -25 when one average hit could finish its target. The roll is kept per slot per page and traced (`combat_ai.txt enemy_wake_pick`, `combat.txt fight_enemy_wake`, hooked in `combat_enemy_player_action` and `fight_enemy_ally_attack`); concentration_reconcile ends the spell once nobody is left under it. The ally twin is built too (Phase 2, 2026-12-19, once enemies could cast Sleep): an ally on the player's spot spends its turn shaking a Drowsy or Asleep player awake, or else wakes a sleeping fellow ally on its own spot (`combat.txt`, the ally branch of the turn loop). Scripts: `combat/sleep_foe_wakes_friend.json`, `combat/sleep_foe_presses_attack.json`.
- **Built: the AI audit of the new spells (2026-12-10; both sides, the user: every AI smart gets its ally twin).** Cloud of Daggers and Stinking Cloud are scored like grease in step scoring (`avoid_daggers`, `avoid_stinking_cloud`), so enemies and allies neither walk in nor linger, and stepping out (`leave_daggers`, `leave_stinking_cloud`) survives the threatened-archer rule and prints its banner. A foe retching in Stinking Cloud (2024: no action or bonus action, the move kept) staggers one step out of the gas when clear ground is beside it and nobody of yours shares its tile (`combat_spells.txt stinking_cloud_clear_spot`). Target scoring has a concentration factor for both sides (`combat_score_one`: 10 for a candidate holding a spell, weighted by profile `combat_behavior_tw_conc`: feral 0, bruiser and guardian 1, skirmisher and sharpshooter 2, caster 3; traced as "break <spell>"). A warded factor too (the user, 2026-12-10): a candidate behind Blur or Mirror Image, or in Armor of Agathys against a melee attacker, scores -10 times `combat_behavior_tw_warded` (feral 0, bruiser, guardian and sharpshooter 1, skirmisher and caster 2); enemies count it for the player and allies for an enemy's Blur or Agathys; the score never drops below 0. Scripts: `combat/ai_leaves_*.json`, `ai_conc_*.json`, `ai_warded_*.json`, `stinking_cloud_retching_staggers_out.json`.

### 3.2b Tabled for later (the user, 2026-11-25)

- **Weapon extras:** enemies and allies throwing weapons or dual-wielding. (Weapon masteries moved to 3.2c.)
- **The rest of the level-5 spells (the user, 2026-12-10):** Fear (bard; a cone, the flee branch), Counterspell (wizard; needs a reaction prompt, as Sentinel does). Hunger of Hadar (warlock) built 2026-12-13 (lasting `"hunger_of_hadar"` terrain zone, difficult terrain + Blinded inside + 2d6 Cold at turn start + Dex save for 2d6 Acid at turn end, half on save; AI avoid/leave; reuses `SPELL_ICONS.hunger_of_hadar` for its terrain badge, alongside `stinking_cloud`). Lightning Arrow and Conjure Barrage (ranger) wait for ranger level 9, when rangers get 3rd-level slots. Cantrips are level-5 ready (checked 2026-12-10: every damage cantrip scales at 5, 11 and 17 in spell_facts_load; Eldritch Blast's beams too).
- **Edge cases:** a refresh on a targeting prompt page forgets the clicks; a fight's opening page entered from another scene is outside the replay guard. (Double forced moves on the player on one page fixed 2026-12-13 by removing the stale `combat_range_shift_locked` gate under `pageReplayGuard`.)

### 3.2c Weapon masteries (PHB'24): built 2026-12-08

M1 to M5 are built: the data, the picks (class page, dossier, level 4), the battle bar card and all eight properties. The rules are in `GAMEPLAY_MECHANICS_RULES.md` (Weapon mastery); the check is `node tools/check_masteries.js`. Added 2026-12-24: the Barbarian's third kind at level 4, a fifth place for a Fighter with Weapon Master, and the kit kinds on every Dev Hub preset. The places RAW gives at level 10 and up wait for the level cap. Notes:

- **M6, the Weapon Master feat** (PHB'24 general feat, level 4: +1 STR or DEX, one more mastery kind, swapped on a long rest). Built with the feats (3.3): `feats.txt` sets `feat_weapon_master` and the +1, then opens the mastery pick for the new place; `feat_weapon_master` adds the place (`refresh_features`) and opens every kind. Script: `feat_pick_weapon_master.json`.
- **Not done, on purpose for now:** Cleave from an opportunity attack or a Riposte (RAW allows it on any melee hit; here it is the player's own turn only); masteries for allies and enemies (the designer's call, 2026-12-08: none); Dev Hub fights per property (the play scripts use `fight_library`, which covers the same ground).
- **The older hand crossbow** (id `hand_crossbow`, name "crossbow") has the Vex mastery but its kind is not on the pick page, since no shop sells one.

### 3.3 Feats (level 4; PHB'24; drafted 2026-12-08; F1 built 2026-12-08; F2 to F4 built 2026-12-09)

**What a feat is here.** In PHB'24 the level-4 Ability Score Improvement is itself a feat: at level 4 (and 8, 12, 16, 19 later) every class takes Ability Score Improvement or another feat it qualifies for. A general feat needs level 4, sometimes a score of 13 or a training, and nearly all of them carry +1 to one of two or three named scores (capped at 20). Origin feats (Alert, Lucky, Tough and the rest) have no prerequisite, so they can be taken here too. The level-1 origin feat a background gives is **not** in this plan: it belongs to character creation and is a separate piece. Epic boons (level 19) and the setting books' feats (dragonmarks, dark gifts, faction and order feats) are left out.

**Storage.** A taken feat is `feat_<id>` true (the reserved prefix, `startup_parts/07_class_path.txt`; never reset by `refresh_features`). A feat's own choice is stored beside it (`feat_elemental_adept_type`, `feat_fey_touched_spell`). The +1 goes straight onto the score and is recorded in `feat_<id>_stat` so the Abilities page can say where it came from. `feats_taken` counts them; `feat_pending` is true while a level-up owes a pick. A feat that changes a derived number (HP, AC, a proficiency) is read in `refresh_features` / `recalculate_proficiency`, so a respec or a reload agrees.

**The page.** `level_up_features` at level 4 (later levels added when the cap rises) sends the player to `feats.txt feat_pick` (a gosub_scene library like `weapon_mastery.txt`, reached by `*goto` with a way back, so a refresh of the page is safe). The list is grouped (Ability Score Improvement first, then the general feats, then the origin feats); a feat the character does not qualify for is shown unselectable with its prerequisite in the hint; a taken feat that is not repeatable is hidden. Picking a feat that needs a choice (which score, which type, which spell) opens that choice on a second page with a back option. Buttons follow the 109-character rule. The Abilities page lists the feats with one short line each; the battle bar needs nothing until a feat has a button (Lucky, Durable).

**Tier 1, built first (simple numbers and one hook each):**

| Feat | What it does here | Hook |
| --- | --- | --- |
| Ability Score Improvement | +2 to one score or +1 to two, no score above 20. Repeatable. | The score page; `update_dnd_stats` |
| Tough | Max HP +2 per level, now and at every later level. | `refresh_features` HP formula |
| Alert | Proficiency bonus added to initiative. (The swap with an ally: an ally's initiative can be taken instead, if allies roll it; check.) | `combat_roll_initiative` |
| Martial Weapon Training (+1 STR or DEX) | Martial weapon proficiency. | `weapon_prof_check` |
| Lightly / Moderately / Heavily Armored (+1) | Light armor and shields / medium / heavy training, each needing the one before. | `armor_prof_check` (equipment.txt) |
| Medium Armor Master (+1 STR or DEX; medium training) | Dex bonus to AC up to +3 in medium armor with DEX 16+. | The AC formula's Dex cap |
| Heavy Armor Master (+1 STR or CON; heavy training) | A weapon hit's bludgeoning, piercing and slashing damage cut by the proficiency bonus while in heavy armor. | `resolve_enemy_attack` damage, beside the resistances |
| Skilled (origin) / Skill Expert (+1 any) | Three skill proficiencies / one proficiency and one Expertise. | `skill_*`, `expertise_*` |
| War Caster (+1 INT, WIS or CHA; a caster) | Advantage on Constitution saves to keep concentration, and nothing else (as in BG3, the designer 2026-12-08). Reactive Spell and the somatic-components clause are left out: there is no spell-as-reaction page, and the engine never asks for a free hand. | `concentration_damage_check` |
| Weapon Master (+1 STR or DEX) | One more weapon mastery place; every kind may be picked. Already wired (`feat_weapon_master`, 3.2c); the page only sets the flag and the +1, then opens the mastery pick. | `weapon_mastery.txt mastery_fill_empty` |

**Tier 2, the weapon feats (attack and damage hooks, mastery-sized):**

| Feat | What it does here | Hook |
| --- | --- | --- |
| Savage Attacker (origin) | Once a turn on a weapon hit, the damage dice are rolled twice and the higher total kept. | The weapon damage roll |
| Great Weapon Master (+1 STR; STR 13) | A Heavy weapon hit on the player's turn adds the proficiency bonus to damage. Hew: after a melee critical hit or a kill, one more attack with the same weapon as a bonus action. | Damage roll; `fight_check_enemy_hp` (a bonus-action option, like the Cleave page) |
| Sharpshooter (+1 DEX; DEX 13) | Ranged weapon attacks ignore half and three-quarters cover, and have no disadvantage at long range or with an enemy in reach. | `combat_attack_edge`, the cover and in-reach labels |
| Crossbow Expert (+1 DEX; DEX 13) | No loading on crossbows; no disadvantage in reach with a crossbow; the off-hand crossbow shot adds the ability modifier. | The in-reach check; the off-hand damage |
| Crusher (+1 STR or CON) | Once a turn a bludgeoning hit moves a foe up to one size larger one step; a bludgeoning critical gives attacks at it advantage until the player's next turn. | `combat_mastery_apply`'s neighbour; the Push code |
| Piercer (+1 STR or DEX) | Once a turn a piercing hit rerolls one damage die (the new roll stands); a piercing critical rolls one more die. | The damage roll |
| Slasher (+1 STR or DEX) | Once a turn a slashing hit takes the foe's Dash away until the player's next turn (the engine's nearest thing to -10 ft: Slowed, as Slow does); a slashing critical gives the foe disadvantage on its attacks until then. | `condition_apply` |
| Elemental Adept (+1 INT, WIS or CHA; a caster) | One of acid, cold, fire, lightning, thunder: the player's spells ignore resistance to it, and a 1 on its damage dice counts as 2. Repeatable with a new type. | `apply_outgoing_damage_resist_vuln`; the spell damage roll |
| Mage Slayer (+1 STR or DEX) | A foe the player damages has disadvantage on its concentration save; once per short rest a failed INT, WIS or CHA save becomes a success (asked, or automatic). | Enemy concentration; `resolve_save` for the player |

**Tier 3, the game's own systems (each needs a look at its system first):**

| Feat | What it does here | Open point |
| --- | --- | --- |
| Lucky (origin) | Luck points equal to the proficiency bonus, back on a long rest: spend one for advantage on a d20 test, or for disadvantage on an attack at the player. | A sidebar button like Heroic Inspiration's, and when it can be pressed (before the roll) |
| Chef (+1 CON or WIS) | Cook's tools proficiency; a short rest meal heals 1d8 more; treats (as many as the proficiency bonus, 8 hours) give temporary HP equal to it as a bonus action. | The cooking system (`crafting.txt`) and how a short rest heals here (no player hit dice) |
| Crafter (origin) | Three artisan's tools; 20% off nonmagical goods; a free temporary item after a long rest. | The shop price code; the crafting tools |
| Musician (origin) | House rule (the designer, 2026-12-08): after a short or long rest, the player gains Heroic Inspiration (allies have none here). | The rest pages; `heroic_award` |
| Tavern Brawler (origin) | Unarmed strike 1d4 + STR, 1s rerolled; improvised weapons; once a turn a push. | The unarmed attack path |
| Fey-Touched / Shadow-Touched (+1 INT, WIS or CHA) | Misty Step or Invisibility, and one chosen level-1 spell of two schools, each once a long rest free, or from slots. | Misty Step and Invisibility exist? The subclass spell route (`refresh_known_spells`) |

**Left out for now** (no system for them, or little use alone): Durable (the engine has no death saves and no player Hit Dice; the designer, 2026-12-08); Defensive Duelist, Sentinel, Polearm Master, Shield Master, Dual Wielder, Charger, Speedy, Telekinetic, Athlete (they need a reaction prompt or movement rules first); Grappler, Mounted Combatant, Poisoner, Ritual Caster, Spell Sniper, Skulker, Keen Mind, Observant, Telepathic, Actor, Inspiring Leader, Healer, Magic Initiate.

**Build order.**

- **F1 (built 2026-12-08):** the storage, the pick page (`feats.txt`), Ability Score Improvement and Tough; the rules are under "Feats" in `GAMEPLAY_MECHANICS_RULES.md`. Level 4 costs 90 training sessions and 45 finished quests in all (set 2026-12-09 in `refresh_level_up_progress`). The other level-4 class gains are not in (the 2nd-level slots of the Wizard and the Bard go to 3; a new cantrip and a new spell for the casters).
- **F2, F3, F4 (built 2026-12-09):** every feat in the three tables, with the decisions below. Misty Step and Invisibility are real 2nd-level spells (spell_book.json; Misty Step on the wizard and warlock lists, Invisibility on the bard, warlock and wizard lists), and the level-4 class gains are in (see "Level 4" below). `tools/check_feats.js` checks every feat on the page is created, committed, read somewhere and played by a script.
- **How the open points were settled (2026-12-09):**
  - Lucky: a free in-fight option and a sidebar Use button arm it; the next d20 test the player makes rolls with advantage and spends a point (`dice_engine.txt roll_d20_check`, `resolve_save`). Never spent on an enemy's attack.
  - Chef: the short rest's "a good meal" heals 1d8 more; treats (as many as the proficiency bonus, refilled each rest) are a bonus action in a fight or the sidebar's "Eat a treat…": temporary HP equal to the proficiency bonus (the higher of the two stays). Treats never spoil (no 8-hour clock).
  - Crafter: 20% off a nonmagical good in every shop (`trade.js buyDiscountPct`, `market.js` `opts.buyDiscountPct`; the two flat-priced clothiers through `equipment.txt shop_check`). Magic is the catalog's `magic` flag (gen_gear.js → `TRADE_DATA` items' `magic`): healing, resistance, heroism and barkskin potions, the philter and phial, the sustaining belt, the amulet of the beast, poisoner's robes, every `loadout.magic` weapon and every spell scroll. A crafting check (brewing, cooking) adds the proficiency bonus (`check_crafting`, "(Crafter +N)").
  - Tavern Brawler: an unarmed strike's damage is 1d4 (equipment.txt), a 1 rolled again once; once a turn an unarmed hit shoves a foe no more than one size larger one step (`combat_feat_on_hit`).
  - Fey-Touched / Shadow-Touched: the "once a long rest free" casts are one more 1st-level and one more 2nd-level slot per feat (`refresh_class_resource_maxs`), so a fighter, rogue or barbarian can cast them; such a class casts with the score the feat raised (`feat_cast_stat`). A warlock casts the feat's spells with Pact Magic and gets no extra slot. Approximation: a caster can spend the feat's slots on any spell.
  - Misty Step: a bonus action and a 2nd-level slot; the player moves one band away from the nearest foe (as Fall Back) with no movement spent and no opportunity attack. Offered only when there is room to step back.
  - Invisibility: an action, concentration; it sets the engine's hidden state (`combat_player_hidden`) and `combat_player_invisible`. Foes cannot find the player by searching, taking damage does not reveal them (only a failed concentration save ends it), the next attack has advantage and ends it, and any leveled spell ends it (`spend_spell_slot`). A cantrip with a save does not end it (left out). In combat only.
- **Approximations logged (2026-12-09):** Crusher's and Slasher's critical riders use Vex and Sap (until the player's next attack, not "until your next turn"); Great Weapon Master's damage bonus applies on any heavy-weapon hit, reactions included; Crossbow Expert's off-hand clause does nothing (no ranged off-hand attack); Sharpshooter's long-range clause has nothing to cancel for bows (no long-range penalty exists).
- **Level 4 (RAW PHB'24, 2026-12-09):** a wizard learns a fourth cantrip (`wizard_cantrip_4`) and writes two spells (up to 2nd level) into the book; a bard learns a third cantrip (`bard_cantrip_3`) and one spell; a warlock a third cantrip (`warlock_cantrip_3`) and one spell; a ranger one 1st-level spell (book slots raised to 4). Wizard and bard gain a third 2nd-level slot. The cantrip menus are each class's creation list (`character_progression.txt level_up_<class>_4`); the spell menus are generated (`gen_spell_book.js MENUS`).

The subclasses' route for a feat with a combat effect is the likely list of files: `feature_*`/`feat_*` flags read in `refresh_features` (`character_progression.txt`), declared in `startup_parts/07_class_path.txt` and `mygame.js`; the level-up line (`level_up_features`); the Abilities line (`choicescript_stats.txt`); a per-enemy flag in `startup_parts/31_combat_engine_state.txt` and `mygame.js`, cleared in the stale-slot loop and `fight_cleanup`; a granted spell set in `refresh_known_spells`, mirrored in `equipment-panel.js` and the spellbook panel; a hub button in `battlehud.js` (`HUB_ORDER`) with its icon in `tools/gen_action_icons.js`; a line from a shared check goes through the end-of-action queue (`concentration_pending_add`).

**Tests.** A play script per feat (`tools/play_scripts/combat/feat_<id>_*.json` for fight effects, `systems/feat_*` for the page): the pick from the level-up page with `"refresh": true`, the +1 on the score, and the effect firing and not firing (a Heavy weapon and a light one for Great Weapon Master). A `tools/check_feats.js` like `check_masteries.js`: every feat on the page has its flag declared, its prerequisite readable and its Abilities line.

**Decisions (the designer, 2026-12-08, the recommendations taken):**

1. The pick comes at level 4 only, until the level cap rises past it; the page is written so 8, 12, 16 and 19 (and the Fighter's 6 and 14, the Rogue's 10) only need adding to `level_up_features`.
2. Origin feats are on the level-4 list (RAW).
3. Durable is left out.
4. Musician gives the player Heroic Inspiration after a rest.
5. A feat is kept for good; there is no respec.
6. (2026-12-09) Fey-Touched and Shadow-Touched stay: Misty Step and Invisibility are built as real spells first.
7. (2026-12-09) New buttons (Lucky, Hew, Chef's treats) get icons made in `tools/gen_action_icons.js`, each unique.
8. (2026-12-09) A clause with no system behind it is dropped and logged: Alert's initiative swap, Tavern Brawler's improvised weapons, Crafter's free temporary item, Crossbow Expert's no-loading clause.
9. (2026-12-09) The other level-4 class gains (RAW tables: slots, cantrips, spells known) are built in the same run.
10. (2026-12-09) Lucky is a sidebar Use toggle like Heroic Inspiration: advantage on the next d20 test; no spend on enemy attacks.
11. (2026-12-09) Mage Slayer's save is automatic: the first failed INT, WIS or CHA save after a short or long rest becomes a success, with a line.
12. (2026-12-09) Chef: a short rest heals 1d8 more; treats give temporary HP equal to the proficiency bonus.
14. (2026-12-09) Crafter: 20% off nonmagical goods in shops, and the proficiency bonus added to crafting checks (the game has no artisan's tools; it replaces the three tool proficiencies).
13. (2026-12-09) F2 to F4, the two spells, the icons and the level-4 gains run to the end without pausing; one report at the end.

### 3.4 Optional: the remaining replay locks

Step 6a removed only the spell-layer locks. Still in place: dice, save, attack and last-hit locks; budget spend and grant locks; manoeuvre locks; the banner caches that exist only for replay. A new spell never writes these, so removing them makes nothing cheaper. Do it only as clean-up, one family at a time, and keep every lock that a scene outside a fight can reach (`roll_locked`, `false_life_cast_locked`, anything `choicescript_stats`, `equipment`, `dungeon` or `character_stats` calls).

### 3.5 Level 5 and up: 3rd-level slots and upcasting into them

Built (2026-12-09): 3rd-level slots and a "3rd level" option for every spell that gains from one (see the bullets below). Nothing open here but the left-out items.

- **Upcasting to 2nd level for the 2026-12-09 spells (the user, 2026-12-09: start now, easiest first, ahead of level 5).** Ice Knife (+1d6 on the burst) and Hail of Thorns (+1d10; the arming slot level is kept in `hail_cast_level`) are built (2026-12-09), and Ensnaring Strike (+1d6 on the thorns' tick; `ensnaring_cast_level`). Chromatic Orb (+1d8) is built too: twelve options named "Chromatic Orb: 2nd level, Fire", which the battle bar folds into one button that opens the levels, then the elements above the picked level (battlehud.js `nestedSplit`; any spell whose variants read "<Nth> level, <choice>" gets the same two steps). Hideous Laughter (+1 target per level) is built too: the 2nd-level option marks foes in the sidebar through `fight_target_multi`, as Cause Fear's does. Faerie Fire does not upcast.
- **3rd-level slots (the user, 2026-12-09, built ahead of level 5).** Wizards and bards get two 3rd-level slots at level 5, warlock pact slots become 3rd level, rangers get a fourth 1st-level and two 2nd-level slots (`spell_slots_3`, `slot_left_3`, `slot_left_any`). Every spell that gains from a higher slot has a "3rd level" option (the level fly-out on the battle bar); Scorching Ray and Shatter now read "2nd level" / "3rd level" too. A spell that gains nothing (Web, Misty Step, Invisibility, Grease, Faerie Fire) keeps one button and spends the lowest slot it can (`spend_slot_from`).
- **Decisions for the harder spells and level 5 (the user, 2026-12-09):** Sleep follows the 2024 rules (Wisdom save, Incapacitated, then Unconscious at the end of the target's next turn; damage wakes it), not the BG3 hit-point pool. Heat Metal reads whether a foe holds or wears metal from its existing armor and weapon data, with no per-enemy tag. Level 5 starts with a small core of 3rd-level spells, about two per class: Fireball and Counterspell (wizard), Hypnotic Pattern and Fear (bard), Hunger of Hadar and the Fiend's Fireball (warlock), Lightning Arrow and Conjure Barrage (ranger).
- **Extra targets (2026-12-09):** Hold Person and Blindness at 3rd level mark two foes in the sidebar (`fight_target_multi`); a bard picks Command's slot level, then the word ("Command: 2nd level, Halt"), one target per level; a warlock's Command already casts at its pact level.
- **Left out of the 3rd-level slots (later):** Invisibility's extra target (no ally targeting yet); (Armor of Agathys, Hellish Rebuke and Arms of Hadar are warlock spells and already cast at the pact slot's level, `pact_cast_level`).
- **Left out of the 2026-12-09 spells (the user, 2026-12-09: later):** Chromatic Orb's leap to a second foe when two damage dice match (2024 rules); Faerie Fire's "the target gains no benefit from being invisible". Hideous Laughter's new save each time its target takes damage, first left out here, was built 2026-12-19.
- **Built 2026-12-09:** Blur, Ray of Enfeeblement, Mirror Image, Heroism, Witch Bolt, Sleep, Cloud of Daggers and Heat Metal (see MAGIC_AND_ABILITIES_REFERENCE). The harder-spells list below is done. Heroism on allies is left out.
- **Level 5 spell picks and Fireball (2026-12-09):** level 5 can be taken from the dev hub (the in-game dossier still stops at 4; when it opens, 4 to 5 needs 120 sessions and 70 quests, the user). Level 5 gives two book spells to a wizard and one pick to a bard, warlock or ranger; the first three can take 3rd-level spells, a ranger stays at 2nd. No other level-5 class feature is built. Fireball and Hypnotic Pattern are built. Stinking Cloud is built too (2026-12-09). The rest are tabled (the user, 2026-12-10; see 3.2b).
- **Harder spells (discussed 2026-12-09, all built 2026-12-09, see the line above), easiest first:** Witch Bolt (a sustained bonus-action follow-up) and Sleep (an Unconscious state for foes and a wake-on-damage hook); then Cloud of Daggers (the first lasting zone on a spot; check whether the Grease and Web surface code can carry it) and Heat Metal (a "wears metal" flag on enemies and enemy disarming).

### 3.5a Level 5 class and subclass features (tracker; the user, 2026-12-09: one at a time, Extra Attack first)

Already working at level 5: proficiency +3, cantrip dice, 3rd-level slots and pact slots, the bard's d8 Inspiration die, the rogue's 3d6 Sneak Attack, the level-5 spell picks and the Fiend's Fireball. Still to build, PHB'24, in order:

- [x] **Extra Attack** (fighter, barbarian, ranger), built 2026-12-09: `feature_extra_attack` (refresh_features) sets `combat_player_attacks_max` to 2 at each round start. Action Surge grants a whole Attack action (two swings; three if surged after the first). True Strike and Booming Blade are Magic actions: they cannot follow a swing and leave no second one. Dual Shot spends one attack, so a level-5 ranger can loose two. The College of Valor (bard 6) only needs to set the flag.
- [x] **Fighter, Tactical Shift**, built 2026-12-09 (the user: a free step, since the map has no half move): Second Wind grants one more step (`combat_grant_move`, stopped by a Dash's bars) and holds Disengage on until the next move (`combat_shift_free`, cleared in fight_move_spent), so that step draws no strike and the normal move still does. While the step is pending, the Disengage action is not offered.
- [x] **Barbarian, Fast Movement**, built 2026-12-09 (the user: an extra step while raging): one extra step each turn while raging (`combat_begin_round`, and `activate_rage` for the turn the Rage starts); not when Slowed or Hobbled or in heavy armor; difficult ground, Restrained and Pinned take it away as they take any step. A status line shows it while it applies.
- [x] **Bard, Font of Inspiration:** already given at every level by the 2026-09-26 house rule (a short rest refills Bardic Inspiration; LEVEL_2_GROUNDWORK.md). Kept as it is, nothing new at bard 5 (the user, 2026-12-09).
- [x] **Rogue, Cunning Strike**, built 2026-12-09: three armed variants of one swing ("Cunning Strike: Poison / Trip / Withdraw"), offered with a finesse or ranged weapon while no Sneak Attack has landed this turn. If the Sneak Attack lands, one of its dice pays for the effect (`combat_cunning_used`); if not, the swing is a plain one and nothing is lost. DC 8 + Dexterity + proficiency. Poison: Constitution save or Poisoned for 10 rounds, saving again at the end of each of its turns. Trip: a Large or smaller foe, Dexterity save or Prone. Withdraw: Tactical Shift's free step. Also fixed: a Poisoned enemy now attacks with disadvantage. Its battle-bar art is the user's own (Weapon_action/Cunning_Strike_Icon.webp, 2026-12-09).
- [x] **Warlock, invocations:** five known at level 5 (two picks on the level-up page, slots `warlock_invocation_4/5`). New (2026-12-09): Eldritch Mind (advantage on concentration saves), Beguiling Influence (Deception and Persuasion), Thief of Five Fates (one Bane a long rest with a pact slot, `thief_five_fates_used`), Maddening Hex (level 5, needs Hex: bonus action, Charisma psychic to the Hexed foe and every foe at its spot, no save). Eldritch Spear skipped: Eldritch Blast already reaches long range.
- [x] **Wizard, Memorize Spell:** covered by a house rule (the user, 2026-12-09): a wizard can change prepared spells from the spellbook panel at any time outside a fight, so a short-rest swap adds nothing.
- [x] **Fiend (warlock subclass), Stinking Cloud:** built 2026-12-09, also on the bard and wizard lists. A lasting cloud (terrain piece, 10 rounds); a foe starting its turn in it makes a Constitution save or loses the turn. See MAGIC_AND_ABILITIES_REFERENCE.md.
- [x] **Gloom Stalker (ranger subclass), Rope Trick:** skipped (the user, 2026-12-09). It is a hidden extradimensional pocket for resting, and short rests carry no risk in this game, so it would do nothing.
- [x] **Dossier unlock:** level 5 is open in normal play (2026-12-09): 4 to 5 needs 120 sessions and 70 quests in all (character_progression.txt refresh_level_up_progress).

The other subclasses (Abjurer, Battle Master, Wild Heart, College of Valor, Assassin) gain nothing at level 5; their next features come at 6 or later.

---

## 4. Decisions waiting on the designer

None open. Add a row (the question, and the options with a recommendation) when one comes up.

---

## 5. Known small things

- A refresh on a targeting prompt page (Magic Missile darts, a healing target) forgets the clicks. Nothing is rolled on those pages, so the player clicks again.
- The opening page of a fight entered from another scene is not covered by the replay guard. A refresh resumes at the choice instead of re-running the page. The test tool skips those pages.
- Test-tool limit, not a game bug: `fight_library` throws "invalid return" when the player kills its enemy, so a script there must not end the fight.
