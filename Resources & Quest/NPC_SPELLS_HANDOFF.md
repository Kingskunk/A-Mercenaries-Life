# Hand-off: spells for enemy and ally casters

Written 2026-12-18 for a cloud or Duet session. Paste the prompt below as the session's first message. The phases stop for the designer where marked; do not run past a stop.

**Before starting a cloud session:** it starts from the pushed `main` branch. Arena piece E (`web/mygame/arena-data.js`, `combat_types.txt` `apply_ally_slot_spells`, `startup_parts/31_combat_engine_state.txt`, `tools/check_arena_tourney.js`, `tools/scripted_play.js`) must be committed and pushed first, or the session will not have it.

---

## The prompt

```
You are working on a ChoiceScript game in this repository: an open-world fantasy life simulator with D&D-style fights.
Read CLAUDE.md first, then Resources & Quest/NPC_SPELLS_HANDOFF.md (this brief) and Resources & Quest/COMBAT_ENGINE_PLAN.md
sections 1 and 2. For any prose, read Resources & Quest/NARRATIVE_GUIDELINES.md before writing a line.

THE GOAL
Every spell the player can cast in a fight should also be castable by an enemy and by an ally, where that makes sense
(the designer's rule: "AI works both sides; enemy spells are built so allies can cast them too"). Today only 23 of the 69
spells carry combat.npc_lines in tools/spell_book.json, the engine's mark that an NPC may cast them, and the arena's mage
spell pool (arena-data.js spellPool) reads only that mark. Work through the phases in this brief, in order.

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
- Quicktest only named scenes; never --changed, --since-pass or a bare run.
- Prone and surfaces follow Baldur's Gate 3 on purpose; check before "fixing" a non-RAW rule.
- Your very last step, after every file write: quicktest on the fight scenes, then
  git status --short and git diff --numstat. Explain every file with deletions, and confirm
  combat.txt still ends with fight_orren_guards's block.
- Say plainly what you did not run.
- Stop at every STOP in the brief and report to the designer; do not start the next phase.
```

---

## What exists (checked 2026-12-18)

- **Spell numbers** come from `tools/spell_book.json` -> `node tools/gen_spells.js` -> `spell_facts_load` (combat_spells.txt) and `window.SPELL_FACTS` (spell-data.js).
- **NPC casting by shape** (COMBAT_ENGINE_PLAN.md section 1): `fight_enemy_cast_attack` and `fight_enemy_cast_area` (combat.txt), `resolve_npc_cast_condition` and `resolve_npc_cast_bane` (combat_spells.txt), the choice in `spell_worth_casting` / `fight_pick_enemy_spell` (combat_ai.txt). Allies: `fight_ally_cast`, `resolve_ally_cast_damage`, `fight_pick_ally_cast_spell`.
- **NPC prose** lives in combat_prose.txt: `flavor_npc_<id>` (enemy casting) and `flavor_npc_ally_<id>` (ally casting), dispatched from `flavor_npc_cast_spell`, `flavor_npc_cast_spell_at_ally` and `fight_narrate_npc_cast`.
- **The 23 marked spells:** Fire Bolt, Ray of Frost, Eldritch Blast, Chill Touch, Vicious Mockery, Poison Spray, Shocking Grasp, Ray of Sickness, Arms of Hadar, Cause Fear, Bane, Cure Wounds, Dissonant Whispers, Grease, Healing Word, Magic Missile, Burning Hands, Thunderwave, Blindness, Hold Person, Web, Shatter, Scorching Ray.
- **Enemy routes outside the mark** (these work for enemies but are not in the arena pool): Mage Armor, False Life and Armor of Agathys cast before the fight (`enemy_precast_buffs`); Shield as a reaction (`enemy_shield_check`); Blade Ward (`enemy_try_blade_ward`). Check whether each has an ally twin.
- **How to give an NPC spells in a test fight:** `combat_enemy_cantrip_override` and `combat_enemy_cast_spell|uses|chance_<K>_override` for slot 1, `combat_enemy<N>_...` for slots 2-6; allies `combat_ally_cast_*_override` (slot 1) and `combat_ally<N>_cast_*_override` (slots 2-4). Example fight: `fight_dev_grease_brawl` in combat.txt. Dev Hub test fights are in `dev_hub.txt`.

---

## Phase 1: the audit (STOP after it)

For each of the 46 spells without `npc_lines`, one row in a new section of this file: the spell, what the player version does, whether an enemy can cast it now (and by which route), whether an ally can, which NPC routine it would use, what is missing (prose, AI choice, an NPC-side effect, a condition source), and a size (small / medium / large). Group them:

1. **Damage or condition spells that look like they fit the shared routines:** Acid Splash, Toll the Dead, Command, Chromatic Orb, Ice Knife, Faerie Fire, Hideous Laughter, Ray of Enfeeblement, Witch Bolt, Sleep, Cloud of Daggers, Heat Metal, Fireball, Hypnotic Pattern, Stinking Cloud, Hunger of Hadar. Check how each one's special rules behave with the player as the target (Command's word, Sleep's 2024 rules, the lingering zones, Heat Metal on worn armor).
2. **Self-buffs:** Blade Ward, Blur, Mirror Image, Invisibility, Misty Step, Armor of Agathys, Heroism, plus Mage Armor and False Life. Note which already have an enemy route.
3. **Weapon riders and reactions:** Booming Blade, True Strike, Hex, Hunter's Mark, Ensnaring Strike, Hail of Thorns, Shield, Absorb Elements, Hellish Rebuke.
4. **Out of combat or player-only:** Alarm, Identify, Detect Magic, Comprehend Languages, Disguise Self, Speak with Animals, Unseen Servant, Feather Fall, Jump, Charm Person, Capture Soul, Control Flames. Confirm they stay player-only, with one line of reasoning each.

The grouping above was made from the spell data and a search, not a full read; correct it where the code says otherwise.

**STOP:** report the table and the proposed order. The designer decides the order and any rules questions.

---

## Phase 2: group 1, one spell at a time

For each spell, in the agreed order:

1. Confirm the NPC routine handles it with an NPC caster at the player and at an ally (save DC and attack from the caster's own scores via `compute_cast_dc`; the condition's source set to the caster, so concentration and `_end_by_source` work). Add the NPC-side effect if it is missing.
2. Write the prose: `flavor_npc_<id>` (an enemy casting at the player or an ally) and `flavor_npc_ally_<id>` (an ally casting at an enemy). Prose voice, not GM voice; vary the lines; name people through their epithets as the existing flavors do. Read NARRATIVE_GUIDELINES.md first.
3. Add `"npc_lines": true` to the spell in `tools/spell_book.json`, run `node tools/gen_spells.js`, then `node tools/build_startup.js` if startup changed.
4. A Dev Hub fight or play script per spell, both directions (an enemy casting it at the player, an ally casting it at an enemy), with `"refresh": true`, `"refreshText": true` and a `"seed"`. Read the printed fight as a player would.
5. Run `node tools/check_arena_tourney.js`: the arena pool picks the spell up by itself. Nothing in arena-data.js should need a change.

Report after every three or four spells.

**STOP** when group 1 is done.

---

## Phase 3: the enemy-only routes into the data

Mage Armor, False Life, Armor of Agathys, Shield and Blade Ward work for enemies but carry no mark the arena can read. Propose one data field in `spell_book.json` (for example `combat.npc_use`: `"precast"`, `"reaction"`, `"self"`) so that `arena-data.js` `spellPool()` and any later random caster can include them without a hand list, and give each its ally twin if it lacks one.

**STOP:** the field's name and values are the designer's call before it is built.

---

## Phase 4 and later (plan only, do not build)

- **Self-buffs** (Blur, Mirror Image, Invisibility, Misty Step, Heroism): an AI "cast on myself" step for enemies and allies.
- **Weapon riders and reactions** (Hex, Hunter's Mark, Booming Blade, True Strike, Ensnaring Strike, Hail of Thorns, Absorb Elements, Hellish Rebuke): whether NPCs get them at all is a design question.

Write a short plan for each into this file, with sizes and open questions. Build nothing.

---

## Checks for every phase

```
node tools/gen_spells.js --check
node tools/gen_spell_book.js --check
node tools/build_startup.js --check
node tools/check_arena_tourney.js
node tools/quicktest_parallel.js combat combat_spells combat_ai combat_prose combat_types dev_hub
node tools/play_all.js <the new scripts' names>
node tools/suite_report.js --touches=combat*      at the end of a phase
```
