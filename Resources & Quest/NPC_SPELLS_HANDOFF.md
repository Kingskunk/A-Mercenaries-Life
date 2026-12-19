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

## Phase 1 audit (2026-12-19)

Read from `tools/spell_book.json`, `combat_ai.txt` (`spell_worth_casting`, `spell_worth_casting_at_enemy`, `spell_worth_casting_at_ally`, `fight_pick_enemy_spell`, `fight_pick_ally_cast_spell`), `combat.txt` (`combat_enemy_player_action`, `fight_enemy_ally_attack`, `fight_enemy_cast_attack`, `fight_enemy_cast_area`, `fight_ally_cast`), `combat_spells.txt` (`load_enemy_spell_profile`, `resolve_npc_cast_condition`, `enemy_precast_buffs`, `enemy_shield_check`, `enemy_try_blade_ward`), `combat_dice.txt` (`spell_effect_condition`, `condition_apply`, `condition_tick`, `resolve_ally_cast_damage`, the damage pass) and `combat_prose.txt`. Nothing was run and no file but this one was changed.

### How an NPC spell is chosen and cast today

Every NPC route reads the spell's shape from the data, and only when `combat.npc_lines` is true:

- **Damage** (`resolution` "attack" or "auto", or "save" with damage dice): `load_enemy_spell_profile` loads the dice into the enemy's attack fields, `resolve_enemy_attack` / `resolve_enemy_attack_on_ally` roll it, and `fight_enemy_cast_area` adds everyone else at the spot ("spot") or at the caster ("engaged"). Allies: `resolve_ally_cast_damage`, with its own area pass.
- **Save or condition** ("save", no damage dice, a `condition`): `resolve_npc_cast_condition` -> `spell_effect_condition` -> `condition_apply`, with the caster as the source when the spell has concentration. The spot pass catches everyone else at the spot.
- **Own labels:** Bane, Grease and Web (its `foe_web` / `ally_web` patch).
- **Spells with `resolution` "effect"** have no NPC route at all.

### What the code shows that the brief's grouping did not

1. **Conditions with no effect on the player or allies.** Outlined, Laughing, Enfeebled, Drowsy, Asleep and Hypnotized exist as variables for the player and every ally slot, and `condition_tick` already runs their repeat saves for any of them. But what they do is read only for enemies: the lost turn (combat.txt, the enemy turn's condition check), advantage against an Outlined creature (`combat_dice.txt`, `cae_outlined`) and Enfeebled's penalty. The player's lost turn exists only for Paralyzed and a stun (combat.txt, the player's turn start). `spell_effect_condition` has banners only for Blinded, Frightened, Paralyzed and Restrained. One shared piece of work (the player's and an ally's side of these conditions, plus their banners) unlocks Hideous Laughter, Sleep, Hypnotic Pattern, Faerie Fire and Ray of Enfeeblement.
2. **Absorb Elements has an enemy route** that the brief does not list: an enemy holding it resists the first acid, cold, fire, lightning or thunder that reaches it (`combat_dice.txt`, the damage pass, "An enemy's Absorb Elements (3.9a 4c)"). It belongs with Phase 3.
3. **Allies have no heal route.** Cure Wounds and Healing Word carry the mark, but only `enemy_try_heal` casts them. An ally given either one never uses it. This is outside the 46, but it is a gap in "AI works both sides".
4. **Prose names.** `flavor_npc_ally_<id>` is shared by both directions (an enemy casting at an ally, and an ally casting at an enemy, in the third person). A damage spell at the player uses `flavor_npc_<id>` through `fight_narrate_enemy_turn`'s list. A condition spell uses the `flavor_npc_cast_spell` and `flavor_npc_cast_spell_at_ally` lists. Each new spell needs an entry in the right lists, not only the two labels.
5. **An at-will cantrip takes no area pass.** `apply_enemy_spell_base` turns a damage cantrip into the body's attack, so Acid Splash as an enemy's at-will attack would hit only its target. Its splash would run only from a cast slot.
6. **Group 4 holds three combat spells.** Capture Soul (a save that sets Soul Captured) and Control Flames (spreads fire from a burning foe) are cast in fights. Charm Person has no combat code.

### Group 1: damage or condition spells (Phase 2)

| Spell | Player version | Enemy can cast now | Ally can cast now | NPC routine it would use | What is missing | Size |
| --- | --- | --- | --- | --- | --- | --- |
| Fireball | 3rd-level Dexterity save, 8d6 fire, half on a save, at the target and every foe at its spot | No (unmarked) | No | Damage shape plus the spot pass | Prose both ways. The spot pass catches only the player's side, as the player's version catches only foes (see the questions) | Small |
| Acid Splash | Cantrip, Dexterity save, 1d6 acid, none on a save, the target and every foe at its spot | No | No | Damage shape plus the spot pass; the arena pool would take it as an at-will cantrip | Prose. As an at-will cantrip it loses its splash (finding 5) | Small |
| Chromatic Orb | 1st-level spell attack, 3d8 of a type the caster picks | No | No | Damage shape (attack) | The type is always acid from the data. An NPC needs a pick, such as a type the target does not resist. Prose | Small |
| Toll the Dead | Cantrip, Wisdom save, 1d8 necrotic, a d12 against a hurt target | No | No | Damage shape | The d12 against a hurt target is read only for the player's cast (`resolve_spell_hit`). It needs the player's, an ally's and an enemy's HP. Prose | Small |
| Ice Knife | A spell attack for 1d10 piercing on the target, then a Dexterity save burst of 2d6 cold at its spot, hit or miss | No | No | Damage shape (save) plus the spot pass | The NPC route would run only the burst. The 1d10 attack first needs its own step. Prose | Medium |
| Faerie Fire | Dexterity save at the target and every foe at its spot, or Outlined (attacks against it have advantage), concentration | No | No | Condition shape plus the spot pass | Advantage against an Outlined player or ally. The Outlined banners. Prose | Medium |
| Ray of Enfeeblement | Constitution save or Enfeebled (disadvantage on Strength attacks, -1d8 damage), concentration | No | No | Condition shape | Enfeebled's effect on the player's and an ally's weapon attacks. The 2024 rule that a save still gives disadvantage on its next attack. Banners. Prose | Medium |
| Hideous Laughter | Wisdom save or Laughing (Prone and Incapacitated, a repeat save each turn), concentration | No | No | Condition shape | The player's and an ally's lost turn and the fall to Prone (the repeat save and its "You stop laughing" line already run for anyone). Banners. Prose | Medium (after the shared piece) |
| Sleep | 2024: Wisdom save at the spot, or Drowsy (Incapacitated), then a second save or Asleep; damage wakes it; concentration | No | No | Condition shape plus the spot pass | The player's and an ally's lost turns, the second save, waking on damage, and who can shake the player awake (enemies already wake each other: `fight_enemy_wake`). Banners. Prose | Large |
| Hypnotic Pattern | 3rd-level Wisdom save at the spot, or Hypnotized (loses its turns, damage ends it), concentration | No | No | Condition shape plus the spot pass | As Sleep: the lost turns, ending on damage, being shaken out. Banners. Prose | Medium (after Sleep) |
| Witch Bolt | 1st-level spell attack, 2d12 lightning, concentration; later turns a bonus action deals 1d12 | No | No | Damage shape for the first hit | NPCs have no bonus action. The follow-up needs a per-caster target and round (the player's are `witch_bolt_target` and `witch_bolt_round`, player only) and a step on the caster's turn. Concentration on the NPC | Medium |
| Cloud of Daggers | 2nd level, no roll: a "daggers" piece on the foe's spot that cuts whoever ends a turn in it; a bonus action moves it; concentration | No | No | None ("effect"). A new routine, like `foe_web_place` | An NPC-owned piece, damage to the player and allies who end a turn in it, its own owner (today `concentration_end` clears every "daggers" piece when anyone's Cloud of Daggers ends), the AI choice. The four terrain slots are shared | Large |
| Stinking Cloud | 3rd level, a lasting cloud on a spot: a foe starting its turn in it makes a Constitution save or loses the turn; concentration | No | No | None (save with no damage and no condition). A new routine | As Cloud of Daggers, plus the player's and an ally's lost turn and the poison-immune check on their side | Large |
| Hunger of Hadar | 3rd level, a lasting void: Blinded and difficult terrain inside, 2d6 cold at the start of a turn, a Dexterity save for 2d6 acid at the end | No | No | None ("effect"). A new routine | As Cloud of Daggers, plus Blinded while inside and both damage steps on the player's and an ally's turns | Large |
| Heat Metal | 2nd level, 2d8 fire on a creature's metal, Constitution save or disadvantage on its next attack, a bonus action burns it again; concentration | No | No | None ("effect"). A new routine | Whether the player or an ally wears or holds metal, the save, the repeat burn on the caster's turn (the player's state is `heat_metal_target`, player only) | Large |
| Command | 1st level, Wisdom save or obey one word on its next turn: Approach, Drop, Flee, Grovel (falls Prone) or Halt | No | No | None (save with no damage and no condition). A new routine | The AI's choice of word and the player's and an ally's forced next turn. Today only enemies can be commanded (`combat_enemyN_commanded`) | Large |

### Group 2: self-buffs (Phase 3 and Phase 4)

| Spell | Player version | Enemy can cast now | Ally can cast now | NPC routine | What is missing | Size |
| --- | --- | --- | --- | --- | --- | --- |
| Mage Armor | AC becomes 13 + Dexterity | Yes, before the fight (`enemy_precast_buffs`) | No | Precast | An ally twin. The data mark (Phase 3) | Small |
| False Life | Temporary HP | Yes, before the fight (2d4 + 4) | No | Precast | An ally twin. The mark | Small |
| Armor of Agathys | Temporary HP, 5 cold to a melee attacker while it lasts | Yes, before the fight; it already bites an ally who hits it (`ally_agathys_bite`) | No | Precast | An ally twin (bite an enemy that hits the ally). The mark | Small |
| Blade Ward | -1d4 to attack rolls against you, concentration | Yes, as its action when in melee below half HP (`enemy_try_blade_ward`) | No | Its own step | An ally twin. The mark | Small |
| Blur | Attacks against you have disadvantage, concentration | No | No | A "cast on myself" step (Phase 4) | The step, and disadvantage on attacks against an NPC with Blur. Target choice already scores any side's Blur (`combat_ai.txt`, "warded") | Medium |
| Mirror Image | Three duplicates that may take a hit | No | No | Cast on myself | A per-slot duplicate count and the hit check against an NPC | Medium |
| Misty Step | Teleport one band nearer or farther with no opportunity attack | No | No | Cast on myself, inside the movement choice | A move with no opportunity attack, chosen by the movement AI | Medium |
| Heroism | Immune to Frightened, temporary HP each turn, concentration | No | No | Cast on myself | Both effects on an NPC (`condition_apply` checks Heroism for the player only) | Medium |
| Invisibility | Hidden until you attack, deal damage or cast, concentration | No | No | Cast on myself | An unseen NPC: how the player targets it, and when it is seen again | Large |

### Group 3: weapon riders and reactions (Phase 3 and Phase 4)

| Spell | Player version | Enemy can cast now | Ally can cast now | NPC routine | What is missing | Size |
| --- | --- | --- | --- | --- | --- | --- |
| Shield | +5 AC against a hit until its next turn, a reaction | Yes (`enemy_shield_check`, `enemy_shield_react`) | No | Reaction | An ally twin in the attack on an ally. The mark | Small |
| Absorb Elements | Resists the triggering element, +1d6 on the next melee hit, a reaction | Yes, the resistance (finding 2); not the +1d6 | No | Reaction | The +1d6, an ally twin. The mark | Small |
| Hellish Rebuke | When damaged, the attacker makes a Dexterity save for 2d10 fire, a reaction | No | No | Reaction | A reaction hook on an NPC taking damage from the player or an ally | Medium |
| Hex | +1d6 necrotic on attack hits against one target, concentration | No | No | Weapon rider | Per-caster state (the player's is `hex_active` and `hex_target_slot`), the rider on NPC hits | Medium |
| Hunter's Mark | +1d6 force on weapon hits against one target, concentration | No | No | Weapon rider | As Hex (the player's is `favored_foe_target_slot`) | Medium |
| Ensnaring Strike | The next weapon hit: Strength save or Restrained, 1d6 piercing each turn, concentration | No | No | Weapon rider | Arming it on an NPC and the save on its hit. Restrained with a source already ends with concentration | Medium |
| Hail of Thorns | The next ranged hit: a Dexterity save burst at the target's spot, concentration | No | No | Weapon rider | Arming it on an NPC archer and the burst on its hit | Medium |
| Booming Blade | A melee attack that leaves thunder that bursts if the target moves | No | No | Weapon rider | The thunder on the player or an ally and the burst when they move | Medium |
| True Strike | A weapon attack using the casting ability | No | No | Weapon rider | Little: it would change an NPC's attack bonus only | Small |

### Group 4: player-only (recommend they stay player-only)

| Spell | Why it stays with the player |
| --- | --- |
| Alarm | A ward on a camp or door: an exploration effect, nothing to do in a fight. |
| Identify | Reads an item's properties: an inventory action. |
| Detect Magic | Senses magic nearby: an exploration and dungeon action. |
| Comprehend Languages | Understanding speech and writing: a conversation and exploration action. |
| Disguise Self | A disguise for social scenes; it changes nothing in a fight. |
| Speak with Animals | Talking with beasts, used in the stable and dungeon scenes. |
| Unseen Servant | Simple chores out of combat. |
| Feather Fall | Falling, which happens in exploration, not in the fight engine. |
| Jump | Movement in dungeon scenes. |
| Charm Person | No combat code. An NPC charming the player would be a story event, not a fight move. |
| Capture Soul | A combat spell, but its payoff is the player's own Soul Gem, so it has no meaning for an NPC caster. |
| Control Flames | A combat cantrip (spreads fire from a burning foe to others on its tile). An NPC version would need the burning check run the other way. It is worth little next to the damage cantrips, so I suggest it stays player-only unless you want enemies that feed fires. |

### Proposed order for Phase 2

1. **Fireball, Acid Splash, Chromatic Orb, Toll the Dead.** They fit the shared routines, and each needs only prose and a small rule (the orb's type, the d12).
2. **Ice Knife.** It needs its attack step before the burst.
3. **The shared condition piece** (finding 1): the player's and an ally's lost turn under Laughing, Drowsy, Asleep and Hypnotized, advantage against Outlined, Enfeebled's penalty, and the banners. Then **Faerie Fire, Ray of Enfeeblement, Hideous Laughter, Sleep, Hypnotic Pattern**, each mostly prose.
4. **Witch Bolt.** It needs a follow-up on the caster's turn.
5. **Cloud of Daggers, Stinking Cloud, Hunger of Hadar.** They need enemy- and ally-owned lasting pieces, built like `foe_web`.
6. **Heat Metal, Command.** Last, because each needs rules decisions first.

### Questions for the designer

1. **Fireball and Acid Splash from an enemy:** catch only the player's side at the spot, as the player's version catches only foes, or the enemy's own side too (RAW), with the cone's weigh-up (`ai_cone_weigh`)?
2. **Chromatic Orb:** how should an NPC pick the type? I suggest a type the target does not resist, or else at random.
3. **Sleep and Hypnotic Pattern on the player:** the player loses turns while Drowsy, Asleep or Hypnotized. Can an ally spend its turn to wake the player, as enemies wake each other? Does an attack against a sleeping player hit automatically or crit, as for an Unconscious creature?
4. **Witch Bolt from an NPC:** NPCs have no bonus action. Should the 1d12 come at the start of the caster's turn while it keeps concentration and range, or take its action?
5. **Lasting zones** (Cloud of Daggers, Stinking Cloud, Hunger of Hadar): the player's and the NPCs' share four terrain slots. Is that enough, or should an NPC skip a zone when the slots are full?
6. **Heat Metal on the player:** what counts as metal, the armor worn or the weapon held? May the player drop the weapon to end it, as RAW allows?
7. **Command on the player:** which word should an enemy pick, and how should the forced turn look? I suggest a page that plays the word out (Grovel falls Prone, Halt loses the turn, Flee moves away, Drop sets the weapon down, Approach closes in) in place of the player's menu.
8. **Ally heals** (finding 3): should allies get a heal step for Cure Wounds and Healing Word now, or later?

STOP. Waiting on the designer's order and answers before Phase 2.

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

## Phase 2 progress (2026-12-19)

The designer's rules for this pass: no 3rd-level spells yet (Fireball, Hypnotic Pattern, Stinking Cloud and Hunger of Hadar wait for new or specialized mage types), and a warlock enemy type for the warlock spells. Work is on the `npc-spells-phase2` branch.

**Done, both directions, each with seeded refresh scripts in `tools/play_scripts/combat/`:**

- **Acid Splash.** Marked. An enemy's is always its at-will attack, a single-target save (see the correction below). An ally's comes from a cast slot and keeps the spot pass.
- **Toll the Dead.** A d12 against a hurt target: `enemy_toll_die` (combat_dice.txt) before the enemy's damage roll at the player or an ally, and in `resolve_ally_cast_damage` for an ally.
- **Chromatic Orb.** `npc_orb_pick` (combat_spells.txt) picks the element from the target's defenses: a vulnerability first, then one it neither resists nor is immune to, starting at a different element each round. The prose names the element.
- **Ice Knife.** The shard first, a spell attack for 1d10 piercing, then the cold burst at the spot. An enemy's shard is its own page (`fight_enemy_ice_knife_shard`, combat.txt), at the player or at an ally. An ally's is rolled inside `resolve_ally_cast_damage` (`racd_ice_shard`); a foe the shard drops makes no save, and the burst still reaches the others at its spot.

**The warlock enemy type (the designer's go-ahead, 2026-12-19):**

- `warlock` in `tools/enemy_catalog.json`: the hedge-mage's 22 HP and AC 12, a dagger, Charisma as its best score (so `compute_cast_dc` keys its spells to it), and its prose (`flavor_type_warlock`). The name (Pact-Bound), the epithet (the warlock) and how often it appears were proposed to the designer and can change.
- Class lists for cantrips (`cantrips.<id>.lists` in spell_book.json; only the arena reads them), copied into `SPELL_FACTS` by gen_spell_book.js.
- The arena (`arena-data.js`): each caster kind draws from its own classes (`lists`): the hedge mage wizard and bard spells, the warlock warlock spells. The warlock always has Eldritch Blast at will and Armor of Agathys up before the fight (`cantrip`, `precast`). It is drawn as a variant of the mage (a third of the casters, half as many as hedge mages), on a roll of its own, so every other draw in a seeded bracket stayed where it was. On the player's side it fights in a hedge-mage body.
- `check_arena_tourney.js` checks both pools and both kinds' loadouts.

**Corrections to the audit:**

- Finding 5 was wrong about cast slots: `apply_enemy_spell_base` makes any damage cantrip an enemy holds, in a cast slot or not, its at-will attack. So an enemy's Acid Splash never splashes. Listed for the designer, not changed.
- After a change to spell_book.json, run `gen_spell_book.js` and `gen_enemies.js` as well as `gen_spells.js`: spell-data.js and enemy-catalog.generated.js carry the mark too.

**Seen along the way, not changed:** a hedge-mage engaged by an ally swings its staff, but the line says it "puts a shot into the guard" (the same on main with Poison Spray).

**The shared condition piece and three condition spells (the designer: Sleep "by the book", 2026-12-19):**

- **Faerie Fire, Hideous Laughter, Sleep** marked. Each goes through `resolve_npc_cast_condition`, with lines in `flavor_npc_cast_spell` (second person) and `flavor_npc_cast_spell_at_ally` (third person).
- **Sleep, by the book, on the player's side too.** Undead and constructs do not sleep. A failed save is Drowsy (Incapacitated, the turn is lost); the second save at the end of that turn uses the caster's DC (`sleep_caster_dc`, combat_dice.txt) and a failure is Asleep (Unconscious, Prone). Any damage wakes a Drowsy or Asleep creature (`sleep_wake_check`, called from `concentration_damage_check`). An enemy's attack on a sleeper has advantage, and a melee hit is a critical. An ally on the player's tile spends its turn shaking a Drowsy or Asleep player awake (the player first), or failing that a sleeping fellow ally on its own tile (combat.txt, before HELP).
- **Lost turns.** The player and allies lose their turns while Asleep, Drowsy or Laughing, as enemies already did. The player's lines say what is happening and what wakes them ("A blow would wake you, or a friend shaking you hard"). A player or ally who is Asleep or Laughing does not stand up from Prone until it ends; the player is told when Laughing runs out its rounds.
- **Faerie Fire.** Outlined: an enemy's attack at an outlined player or ally has advantage (allies already had it against outlined enemies).
- **Spot spells cast by an ally** (Faerie Fire, Sleep) take every enemy at the target's spot and no one on the player's side; an enemy's takes the player and every ally at its spot and spares its own side. Web is unchanged.
- **Concentration.** An enemy's or ally's Faerie Fire, Hideous Laughter or Sleep ends once nobody is held by it (`concentration_reconcile`).
- **AI.** Sleep is not cast at a target already Asleep, nor at an undead or construct.

- **Hideous Laughter's save on damage (the designer, 2026-12-19, fixed after the first pass):** by the 2024 rules a Laughing creature that takes damage saves again, with advantage, and a success ends it (it stays Prone). This now holds for everyone's laughter, the player's spell included, in `sleep_wake_check` (combat_dice.txt), which every damage path reaches through `concentration_damage_check`. The banner reads "(advantage, took damage)" through a new `combat_save_adv_why`.

**Ray of Enfeeblement (the designer: "Build it next", 2026-12-19):**

- Marked, through `resolve_npc_cast_condition`, with lines in both prose labels. Concentration ends when nobody is Enfeebled by it.
- **Enfeebled, anyone:** Strength saves with disadvantage (`resolve_save`).
- **The player Enfeebled:** a Strength attack (`check_stat` "str", at both attack-roll sites in combat.txt) and a Strength check (dice_engine) have disadvantage, labelled "Enfeebled"; every damage total through `apply_outgoing_damage_resist_vuln` loses 1d8, never below 0. A rider packet (Hex, a weapon's extra die) is not reduced. An area spell rolls the 1d8 for each target it reaches.
- **An ally Enfeebled:** its blows that are not shots have disadvantage and its hits lose 1d8 (`resolve_ally_attack`). Its spells are not reduced.
- **An enemy Enfeebled** (by the player or an ally): its hits on an ally now lose 1d8 and its melee attacks at an ally have disadvantage, as they already did at the player.
- **A save shrugs it off but saps the next attack:** the player's next attack roll this turn (`combat_player_sapped`, cleared when the turn ends), an ally's next attack (`atk_disadv`, "Sapped"), an enemy's (`sapped`).
- Not done: Strength ability checks for allies and enemies (they make none that read a condition).

**Audio, visuals and AI, checked 2026-12-19 (the designer asked):**

- Every NPC spell plays a sound: a signature sound or its element family (`magic()` in combat-audio.js).
- NPC damage spells get their visual through `CombatAudio.attack` (combat-vfx.js `magic` table).
- **Fixed (the designer: "Yes, fix those", 2026-12-19):** Hold Person, Blindness, Bane, Faerie Fire, Hideous Laughter and Sleep have visuals in the `magic` table, settling on each target. Every save-or-condition cast through `spell_effect_condition` (all NPC ones, the player's Blindness) shows it per target, and so do the player's Hold Person, Faerie Fire, Sleep, Hideous Laughter and Bane and an NPC's Bane. An NPC's Chromatic Orb is coloured by `combat_npc_orb_element` (set by `npc_orb_pick`), the player's by `combat_orb_element`. `tools/test_combat_vfx.js` checks 15 more scripts, the orb colours among them.
- AI: an enemy caster aims at the player unless an ally is fighting it, and an ally only at the enemy it fights; spot spells do not count how many they would catch. Not changed.
- **Ally healing (the designer: "Build it this way", 2026-12-19):** `ally_try_heal` (combat_spells.txt), the twin of `enemy_try_heal`, runs at the start of an ally's action, after the lost-turn checks and the waking of a sleeper and before HELP. An ally with Cure Wounds or Healing Word left heals the most hurt of the player's side below half HP (the player, another living ally or itself) within the spell's reach (Cure Wounds: the same lane position); the player wins a tie. The amount is the dice plus the ally's casting modifier. Healing Word leaves it the rest of its turn; Cure Wounds takes it. A downed ally is not brought back. A Chilled player regains nothing. Lines in `flavor_ally_heal_player` (you) and `flavor_npc_heal` (an ally); kept per slot per page (`combat_allyN_heal_page`). Six scripts (`ally_heal_*`), three in test_combat_vfx.js.

**Witch Bolt (the designer: "witch bolt first then smarter targeting after", 2026-12-19; question 4 answered with the 2024 rule as the default):**

- Marked. The first cast is the attack shape (2d12 lightning), with lines in `flavor_npc_witch_bolt` and `flavor_npc_ally_witch_bolt`. Hit or miss, the caster concentrates and keeps its mark (`npc_witch_bolt_begin`, combat_spells.txt: `combat_<side>N_bolt_target` and `_bolt_round`), and a banner says the arc holds.
- **The zap** (`npc_witch_bolt_zap`): on each of the caster's later turns, as its bonus action, 1d12 lightning at the mark with no roll, then the rest of its turn. An enemy's runs at the start of its turn, before it picks whom to fight (so a mark it drops is not attacked again), and not while it is stunned, held, laughing, drowsy, asleep or spellbound; an ally's runs after its heal step. One bonus action a turn: a Healing Word and a zap never share a turn. Damage meets the mark's defenses, a foe's Undead Fortitude, and the concentration saves; it can drop the player (fight_player_died / fight_rescued), an ally (down) or a foe (the ally side checks for a win). Kept per caster per page.
- **The spell ends** when the mark is down or out of the spell's medium reach at the caster's turn (the player is told "The arc between you and X snaps"), or when the caster's concentration ends.
- **AI:** a caster holding the arc does not cast Witch Bolt again.
- Four scripts (`npc_spell_witch_bolt_*`, `ally_caster_witch_bolt`); test_combat_vfx.js covers two.
- Seen, not changed: an ally's damage spell shows its visual twice for one cast (`resolve_ally_cast_damage`'s own call and `CombatAudio.attack`'s).

**Smarter targeting (the designer: "Build it this way", 2026-12-19; the two defaults stand: casters only weigh targets already in reach, and an enemy aims at you in a tie):**

- **Spell first** (`enemy_spell_retarget`, `ally_spell_retarget`, combat_ai.txt). After its weapon picks a target, a caster goes through its spells in place order, as the pickers do. For each one with uses and chance left it scores everyone the spell can reach and the worth checks pass for, then rolls the chance once against the best. On a hit it writes the same per-slot page cache and lock as `fight_pick_enemy_spell` / `fight_pick_ally_cast_spell` and turns to that target (`enemy_retarget_apply`, `ally_retarget_apply`), so every later pick on the page reads it. Kept per page (`combat_<side>N_retarget_page` / `_to`) so a refresh aims the same.
- **Scores** (`npc_spell_score`, only compared within one spell): a condition spell goes on the hardest hitter (twice the target's weapon hit, `npc_target_threat`); a damage spell goes on one it can finish (its average roll, every dart or ray counted, at least their HP), otherwise the most hurt. A spot spell (Sleep, Faerie Fire, Web, Grease, Shatter, Ice Knife, Acid Splash) counts who the spot catches (`npc_spot_count`): the caster's own side, those already affected, Sleep's undead, constructs and sleepers, and Grease's Prone are left out, and a spot that catches 2 or more beats any single target.
- **Who it weighs:** an enemy weighs you and every living ally (a ranged enemy only those within its own weapon reach too); an ally weighs every living foe, the one it chose winning a tie. You are weighed first and a later target must score higher, so a tie goes to you.
- **Left as it was:** an enemy with someone of yours on its own tile, or an ally with a foe on its tile; an ally you have given a target (Focus with your pick), or in Guard or Hold; the grease rule (a fire spell at a greased target keeps its own pick); a caster's surprised first turn. With nothing worth casting at anyone it leaves both alone, so the pickers run later as before (after a step, say); with a roll that came up short it locks "no spell" for the page.
- `combat_ai_explain` prints "[🧠 X aims Spell at Y: reason]"; `combat_ai_trace` logs the rolls.
- Eight scripts (`smart_aim_*`). Five older scripts aimed at the guard only because it was the weapon's pick; you hit harder, so they now set the guard to strength 20 and you to no fighting style (`npc_spell_at_ally_hold_person`, `npc_spell_hideous_laughter_at_ally`, `npc_spell_ray_of_enfeeblement_at_ally`, `ai_conc_ally_weighs_concentrator`, with their new counts), or take a new seed (`npc_spell_sleep_ally_wakes_player`).
- Seen, not changed: your threat is read from the weapon you hold, not your spells; the average damage leaves out a caster's modifier and cantrip scaling; cones and Arms of Hadar are scored like any damage spell at the mark.

**Ally formation, spreading out and weighed healing (the designer, 2026-12-19, after testing the arena: allies stand where they really are and may stand behind you; each ally moves on its own judgement, your stances still rule; healing is chosen by risk and reward; nobody comes back from 0 HP):**

- **Formation** (`combat_initialize_shared_lane`, combat_movement.txt, every fight with allies). An ally's opening spot is counted from the player's band, by its kind, not from the first foe: a melee ally beside you, a caster (any spell assigned) at Back 1, an archer or slinger at Back 2 (a back band holding two sends the next to the other, then Back 3). A scene still says exactly where: range 0 opens it on the first foe's band (already fighting), and `combat_allyN_start_band` (99 = unset; -1 = Back 1, 0 = beside you, 1 = one ahead) is read once and reset. The ally's own range is left as written; it is re-read from the spots when it picks its target. Hold the Fold sets Lyle's spot so he keeps the high ground bank when steady, and stays at your side when rattled. The Black Oath third vote keeps its slinger one band behind the line, as the deck was laid out. The arena's teammates take the formation too (arena-data.js no longer rolls their range).
- **Spreading out** (`ally_spread_step`, combat_ai.txt). An ally that shoots or casts, in the judgement stance only, that shares its band with two or more of its side (you count) steps one band back on its turn; not with a foe on its band, not into a band with a foe, two of its side, a full chokepoint or a hazard, not while Restrained, Grappled or Prone, and a caster only while its target stays within medium reach. It is its move for the turn (no ranged terrain step after it).
- **Weighed healing** (`ally_try_heal`, combat_spells.txt; replaces the "below half" trigger). A patient is in danger when the foes able to strike them this round (`ally_heal_threat_on`: a shooter within its reach, a fighter on the same band, a reach weapon one band further; not Stunned, Paralyzed or Asleep) could drop them before the healer's next turn: twice their summed average hit at least twice the patient's HP. The most endangered is the patient; you win a tie. Nobody at 0 HP is healed. Healing Word (bonus action, medium reach) is cast and the healer still acts. Cure Wounds costs the action, so the healer attacks instead when its weapon or a damage spell could drop a foe threatening the patient (`ally_heal_attack_wins`). Cure Wounds needs the patient's band: one band away, the healer steps over when `ally_heal_step_ok` allows (no foe on its own band, a legal spot with no hazard, and onto a foe's band only above half its HP). With nobody in danger it keeps its spells.
- **Arena labels:** Levy recruit, Hired bow, Sellsword and Veteran sellsword are now Spearman, Archer, Swordsman and Veteran (plural "spearmen", "swordsmen"). The yard's practice bouts keep "levy recruit".
- Scripts: `formation_back_line`, `formation_engaged_and_set`, `ally_spread_out`, `ally_spread_hold_stance`, `ally_heal_cure_wounds_steps_over`, `ally_heal_attack_wins`; the six older `ally_heal_*` scripts rebuilt for the danger rule. Ten older scripts that relied on an ally's old spot keep it through `combat_allyN_start_band`.
- Seen, not changed: enemy healers (`enemy_try_heal`) still heal below half HP; the danger test counts one weapon hit per foe (no extra attacks, no spells); an ally's attack-can-drop test does not steer which foe its attack then picks.

**Cloud of Daggers (2026-12-19):**

- **The piece:** an enemy's or ally's cast (`resolve_npc_cast_daggers`, combat_spells.txt) lays a "daggers" piece on the target's spot, owned by the caster (`combat_terrainN_owner` = its prefix), for its 1 minute (10 rounds), and the caster concentrates. The blades cut the target at once: 4d4 slashing, through its defenses, a foe's Undead Fortitude and the concentration saves. A caster keeps one piece: casting again moves it.
- **Cuts:** a creature of any side that steps into an NPC's blades (`player_step_in_check`, `enemy_step_in_check`, `ally_step_in_check`) or ends its turn in them (`fight_end_player_turn`, the enemy and ally turn tails) takes 4d4, once a turn (`combat_daggers_cut_key`). An enemy that walked in on its turn gets the "steps in" line, not "still caught". Second person at you, third person at anyone else. The cut can drop you (fight_player_died / fight_rescued), an ally (down) or a foe (the win check).
- **Moving it** (`npc_daggers_move`, the caster's bonus action at the start of its turn, after a Witch Bolt zap; not on a turn it healed): when none of its targets is still in its blades, it sends them onto the best spot in medium reach with none of its own side (`npc_spot_count`), an enemy weighing you first. It keeps the time left. Kept per caster per page (`_dmove_page` / `_banner` / `_killed`).
- **Owners:** `concentration_end` now clears only the caster's own daggers, stinking cloud and Hunger of Hadar pieces (no longer every piece of that type). `zone_owned` checks one, and `concentration_reconcile` ends an NPC's concentration when its piece is gone (timed out). The player's own Cloud of Daggers and its Move only touch the player's piece.
- **AI:** cast only with a free terrain slot (four, shared; full = no cast), none of the caster's side on the spot, no NPC blades there already, not blinded, the target in reach, and not already holding its own. Scored as damage plus 1000 for each one the spot catches (`npc_spell_score`), so a crowded spot wins.
- Scripts: `npc_spell_cloud_of_daggers_at_player`, `npc_spell_cloud_of_daggers_moves`, `ally_caster_cloud_of_daggers`; test_combat_vfx.js covers all three.
- Seen, not changed: a caster's movement does not avoid its own blades. Melee or dashing casters (the hedge-mage closing on you, a guard closing on the archer) walk into them, cut themselves and often lose concentration or die. A balk like `combat_ai_web_balk` would fix it. Where two NPC clouds share a spot, only the first cuts. Only the target is cut when the blades appear, not others already on the spot.

**Heat Metal and Shocking Grasp metal (the designer, 2026-12-19: only full metal (heavy) armour counts as metal):** your own Heat Metal takes a foe only with its `metal_armor` flag (no type sets it yet, so it has no target for now); an enemy's Shocking Grasp has metal advantage only against plate harness, ring mail, chain mail and splint mail. `heat_metal_burn_and_reapply` and `heat_metal_scroll_read` now prove the spell is not offered; `npc_spell_shocking_grasp_metal_armor` uses chain mail, and `npc_spell_shocking_grasp_medium_armor_no_advantage` is new.

**Still to do in Phase 2:** Heat Metal (NPC casts), then Command. Questions 5 to 7 above are still open.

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
