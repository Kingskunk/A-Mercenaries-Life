# Under a Stolen Raven · Whitefold and the Splitjaw Ravines

Story board. The same board for /boards is `boards/under_a_stolen_raven.json`. This copy is for reading; the premise is `quests/under_a_stolen_raven.md`.

## I · Port Valen / The squad from the debrief / Vane’s office

### 01 Trigger · three quests after the debrief

On a walk between Port Valen districts, by day (not Night or Pre-Dawn), once `vane_debrief_done` is true and `quests_finished` is at least `vane_debrief_quests` + 3. Same hook as the debrief, at the top of `pv_re_roll` in port_valen_random_encounters.txt. No roll, no random encounter on that walk.
- The debrief stores `vane_debrief_quests` when it ends: one new line there.
- The count rebuilds itself as quests are added. Nothing to keep up.
- Level 3 and up is a recommendation, not a gate.

*Next:* walk between districts → 02 Four soldiers, a woman with a split lip

### 02 Four soldiers, a woman with a split lip

The broad woman with the scarred lip and her three come up the street at a walk, as in the debrief. This time she gives her name: **Ros Hay**, corporal. “Captain wants you. It’s the larger work.” 20 minutes to the compound.
- Sets `met_ros_hay`.

*Next:* into the compound → 03 The contract office · Vane lays it out

### Decline · the quest never starts

One button: turn it down. Vane: “Then I’ll send someone who wants it.” `sr_stage` set to 9 (declined), the quest log never shows it, and the deserters are dealt with off the page. No ending of its own.

### 03 The contract office · Vane lays it out

The wagon master’s report and a muster roll on the desk. Vane says what happened: a file of twelve guarding a Scales wagon train, their sergeant **Dunstan Penrose** turned on it at Limestone Cut, two drivers dead, the strongbox and the horses gone, up into the Splitjaw Ravines through Whitefold. They still wear the raven. Vane describes Penrose from the roll: a big man, shaved head, grey beard, an old burn on his left forearm.
- His sources: the wagon master, and Ros’s squad, who found the burned wagon.
- He wants Penrose brought to the compound, the rest to surrender to Ros or die, the strongbox back. **6 gold crowns.**
- Ros and three soldiers will wait at the White Ram in Whitefold.
- One line from the player’s old squad leader (`squad`) if they pass in the yard.

*Next:* turn it down → Decline · the quest never starts (optional); travel to Whitefold by any road → 04 The White Ram · Ros and three soldiers; if the road goes through the Cut → Map line · Limestone Cut (`lc`) (optional)

### Callback · “What’s the larger work?”

If `vane_debrief_reply` is "larger_work": “You asked me what the larger work was. This is it.” One line at the top of the office page, no choice.

*Next:* one line → 03 The contract office · Vane lays it out (optional)

## II · Whitefold / The White Ram / The outer pasture at dusk

### Map line · Limestone Cut (`lc`)

While `sr_stage` is 1 to 3, the Cut’s tile shows one extra line: a burned wagon pushed into the ditch and two fresh graves under stones. Nothing to do there. The player may not pass this way at all (Whitefold can be reached through Redvein), so nothing later uses it.

### 04 The White Ram · Ros and three soldiers

A button on Whitefold’s White Ram page while `sr_stage` is 1. Ros and three soldiers out of raven colors at a corner table. She says the shepherds told her the deserters come down for sheep at dusk, and that the camp up the ravines is the palisade the player’s own file burned on the march out.
- Sets `sr_stage` 2.
- From here the quest is a contained loop until it ends.
- **Incoming routes:** any hour, any road. Before Dusk: “We wait for them,” and time passes to Dusk. At Dusk: it starts now. After Dusk: Ros says tomorrow, and time passes to the next Dusk.

*Next:* optional → Optional prep · before dusk (optional); wait for dusk → 05 The outer pasture · three in raven colors

### Optional prep · before dusk

Any or none, an edge each, no penalty for skipping:
- **Lamp oil or lime** from the kilns or the stone yard (a few coppers): makes the fire approach at the palisade possible without a spell. `sr_prep_fire`.
- **Rope** from the player’s pack, or bought: advantage on the night climb. `sr_prep_rope`.
The player’s own oil or rope counts.

*Next:* at dusk → 05 The outer pasture · three in raven colors (optional)

### 05 The outer pasture · three in raven colors

Dusk. Three soldiers in raven colors come over the fold wall for sheep: a thickset man with a shield, a lanky one with a spear, and a red-haired boy with a crossbow he can’t hold steady. **Choose how to meet them.**
- **Incoming routes:** from the White Ram only. Light: Dusk; on a Storm, the same in rain (no change to the fight).

*Next:* lie in wait → 05A Lie in the folds · DEX Stealth DC 12; give the order → 05B Order them to drop it · CHA Intimidation DC 13; go at them → 05C Go straight at them

### 05A Lie in the folds · DEX Stealth DC 12

Success: the fight opens with the player’s side acting first and the three off guard. Failure: they see movement and spread out; a normal start.

*Next:* → Fight 1 · the pasture

### 05B Order them to drop it · CHA Intimidation DC 13

The player stands up in the open and gives the order a Carrion sergeant would. Success: the spearman and the boy start the fight Frightened. Failure: the shield man laughs; a normal start.

*Next:* → Fight 1 · the pasture

### 05C Go straight at them

No roll. A normal start, the three at Close range.

*Next:* → Fight 1 · the pasture

### Fight 1 · the pasture

Enemies: `swordsman` (the shield man, hard core), `spearman` (waverer), `archer` (the boy, waverer; `combat_nonlethal_slot` on him so he yields). Allies: Ros and three soldiers (`guard`, `guard`, `archer`, `guard`). `combat_no_flee`.
- The player can’t die here (`combat_player_can_die` false). If the player drops, Ros’s soldiers finish it, and one soldier is hurt and goes back to the White Ram: one ally fewer for the rest of the quest (`sr_ros_down` +1).
- **Always ends** with the boy alive and yielding.

*Next:* the boy yields → 06 The boy yields · Ned Tarrant

## III · The Splitjaw Ravines / Four hard miles / The gully rim

### 06 The boy yields · Ned Tarrant

On his knees in the sheep dung, the crossbow thrown away. He gives his name, **Ned Tarrant**, and tells what he knows, each in its own line, no choice: Penrose had five with him from the start and six who went along, the six would come down if someone gave them a reason, and there is a high goat track above the gully that the lookouts don’t watch. Ros ties his wrists and he comes with them.
- Sets `met_ned_tarrant`, `sr_knows_split`, `sr_knows_track`.
- The two others: dead, or yielded and tied in the White Ram’s stable for Ros’s people to collect.

*Next:* sleep, set out at first light → 07 The climb at first light · DEX or STR DC 12

### 07 The climb at first light · DEX or STR DC 12

They sleep at the White Ram (Ros pays) and set out at first light, four hard miles of shale and thorn. One check, the player’s better of DEX (Acrobatics) or STR (Athletics). Failure: `sr_tired`, disadvantage on the player’s first attack roll in Fight 2. No damage.
- 2 hours.

*Next:* → 08 The gully rim · two shooters above the path

### 08 The gully rim · two shooters above the path

An arrow cracks off the shale a yard ahead. Two figures in raven colors on the rim above: one with a bow, one with a sling. **Choose how to get at them.**

*Next:* rush → 08A Rush the rim; the high track → 08B Ned’s high goat track · STR Athletics DC 13; cover → 08C Cover · a spell, or WIS Survival DC 12

### 08A Rush the rim

No roll. The fight starts with the two shooters at Long range and the player’s side in the open.

*Next:* → Fight 2 · the rim

### 08B Ned’s high goat track · STR Athletics DC 13

Success: the player and Ros come at them from the side; the fight starts at Close range and the shooters fight at a disadvantage on their first turn (off guard). Failure: a slip and a clatter of shale; the fight starts as 08A.

*Next:* → Fight 2 · the rim

### 08C Cover · a spell, or WIS Survival DC 12

Any spell that blinds, hides or makes fog or darkness, or reading the light and the rocks to cross in the shadow of the gully wall. Success: the fight starts at Mid range with the shooters’ first attacks at disadvantage. Failure: as 08A.

*Next:* → Fight 2 · the rim

### Fight 2 · the rim

Enemies: `archer` (hard core), `slinger` (waverer). Allies: Ros and her soldiers still standing. `combat_no_flee`. As in Fight 1, if the player drops, Ros’s people finish it and one soldier goes back down hurt (`sr_ros_down` +1).

*Next:* up the last of the gully → 09 Below the palisade

## IV · The palisade / The head of the gully / Penrose

### 09 Below the palisade

Sharpened logs across the head of a narrow gully, a new gate of lashed poles, horses moving behind it. Smoke from a cook fire. Ros, low: “That’s the one your file burned. He put it back up.”
- **Incoming routes:** only from Fight 2. Who is still with the player: Ros and her soldiers minus `sr_ros_down`; Ned, tied.

*Next:* optional, once → Optional · call them out · CHA Persuasion DC 13 (optional); the gate → 10A Straight at the gate; the back wall → 10B Over the back wall after dark · DEX Athletics DC 14; fire → 10C Fire

### Optional · call them out · CHA Persuasion DC 13

Ned shouts up to the three waverers inside by name, and the player backs him up: put down your arms and walk out, and you get a hearing from Vane. Once only, before an approach.
- Success: three men walk out of the gate with their hands up and sit on the shale under Ros’s archer (`sr_called_out`). Fight 3 is the hard core’s one man alone, with Penrose watching.
- Failure: nobody comes, the gate stays shut, and nothing else changes.

*Next:* back to the approach → 09 Below the palisade (optional)

### 10A Straight at the gate

No roll. The narrow gully: only two fighters a side can reach each other at the gate (`combat_chokepoint_capacity` 2). The defenders come in waves from inside.

*Next:* → Fight 3 · the camp

### 10B Over the back wall after dark · DEX Athletics DC 14

Wait for dark (time passes to Night), climb the gully side, drop inside and lift the bar while Ros waits at the gate. Advantage with rope (`sr_prep_rope`). Success: the gate opens and the fight starts with the defenders off guard. Failure: the player lands in the camp with the alarm up and starts the fight Engaged with every defender, Ros two rounds away.

*Next:* → Fight 3 · the camp

### 10C Fire

Only with lamp oil or lime (`sr_prep_fire`) or a fire spell. The palisade burns a second time. The defenders come out through the smoke one or two at a time, Burning, into Ros’s line. Without oil, lime or a fire spell the button shows, greyed, with the reason.

*Next:* → Fight 3 · the camp

### Fight 3 · the camp

Enemies: `hookman` (hard core), plus `swordsman`, `spearman`, `axeman` (the three waverers) unless `sr_called_out`. The waverers have low morale and run or yield when the hookman falls. Allies: Ros and the soldiers still standing. Flee is allowed.
- Won: on to Penrose.
- Fled, or the player drops: **the bad ending.**

*Next:* won → 11 A big shaved-headed man with a sword · Penrose; fled or dropped → B Bad · Penrose gets away · `sr_ending` "escaped" (optional)

### 11 A big shaved-headed man with a sword · Penrose

He steps out from behind the horse pen with the last two of the hard core, the raven still on his shoulder. He has seen the player in the column on the campaign, and says so. **Optional: let him speak** (one button, before the fight): the Scales paid for none of the people he buried, and the strongbox was the nearest he was going to get to back pay. He doesn’t ask to be forgiven. Then the fight, whatever the player says.
- Sets `met_dunstan_penrose` (Vane already named him, so he is known on every route).

*Next:* → Fight 4 · Penrose

### Fight 4 · Penrose

Enemies: Penrose (`swordsman`, HP 32, AC 15, `multiattack`, `feint`; `combat_leader_slot` 1 and `combat_nonlethal_slot` 1: he yields at 0 and the fight ends), `spearman`, `maceman`. Allies: Ros and the soldiers still standing. Flee is allowed.
- Won: Penrose yields, the last two throw down their weapons. **The good ending.**
- Fled, or the player drops: **the bad ending.**

*Next:* Penrose yields → A Good · Penrose taken · `sr_ending` "taken"; fled or dropped → B Bad · Penrose gets away · `sr_ending` "escaped" (optional)

## V · Two endings / Down to Whitefold / Vane’s office

### A Good · Penrose taken · `sr_ending` "taken"

Ros ties the prisoners, takes the horses and the strongbox, and marches them for Port Valen. The player reports to Vane in his office by day (a button in the compound while `sr_stage` is 3).
- Vane: Penrose hangs in the yard in front of the company; waverers who laid down their arms are flogged and kept on; the hard core who surrendered are put out without pay. The strongbox goes back to the Scales through him.
- **Pays 6 gold crowns** and Penrose’s sword (a new item). Heroic Inspiration if `sr_ros_down` is 0. Counts toward levelling up.
- Lines change with `sr_called_out` and `sr_ros_down`, not the ending.
- **Who is accounted for:** Penrose (hanged), the hard core (dead or put out), the waverers (dead, or flogged and kept), Ned (flogged and kept), the horses and strongbox (back), Ros’s hurt soldiers (back at the compound).

*Next:* back in Port Valen → Report · Vane’s office · any day after

### B Bad · Penrose gets away · `sr_ending` "escaped"

The player is pulled back down the gully by Ros. In the dark Penrose and whoever is left run the horses down the goat path past Whitefold, with the strongbox, and are gone. Ros gets the player to the White Ram. The player reports to Vane by day.
- Vane: one cold line, no pay. The file is struck off the roll and nobody goes after them. The quest closes.
- **Who is accounted for:** Penrose and the hard core still standing (gone, for good), any waverers who walked out or yielded (with Ros, flogged and kept), Ned (with Ros), the horses and strongbox (gone), Ros’s hurt soldiers (back at the compound).

*Next:* back in Port Valen → Report · Vane’s office · any day after

### Report · Vane’s office · any day after

Both endings come back here. **Incoming routes:** from A, Vane has Ros’s report and Penrose is in the cells below; from B, Vane has Ros’s report and no prisoner. The player can come at any hour the office is open (by day). Sets `sr_stage` 3 → done.

## Planning notes · Who knows what / Stages / Fight slots

### Who knows what

- **Ros Hay’s name:** she says it on the street (`met_ros_hay`). Used from page 02 on.
- **Dunstan Penrose’s name, the robbery, the strongbox, the horses, the Splitjaw Ravines:** Vane, in the office. Every route passes the office. Used: everywhere after 03.
- **The White Ram:** Vane names it. Used: 04.
- **Dusk and the sheep:** Ros, at the White Ram, from the shepherds. Used: 05.
- **The palisade is the one the player’s file burned:** Lyra told every player at intake (`company_intake.txt` ready_camp), and Ros says it again at 09. No route lacks it.
- **Ned Tarrant’s name, the five and the six, the high goat track:** Ned, at 06 (`met_ned_tarrant`, `sr_knows_split`, `sr_knows_track`). Every route passes 06. Used: 08B, the call-out, 09.
- **Penrose by sight:** the player marched in the same column; Vane described him in the office (shaved head, grey beard, the burn), so the player knows him on sight at 11 on every route.
- **What Penrose says about the pay:** only if the player lets him speak (`sr_penrose_heard`). Nothing after uses it.

### Stage · the outer pasture

Dry-stone fold walls, a gate onto the goat path, about forty sheep in the near fold, the White Ram’s lights below. **Exits:** the goat path up, the lane down to the common. **Who:** the three deserters come over the wall from the goat path side; Ros and three soldiers in the folds or behind the player. The shield man has a sword out and shield up, the spearman holds his spear in both hands, the boy has a loaded crossbow. **Head count:** 3 enemies, 4 allies.

### Stage · the gully rim

A shale path along the gully floor, the rim fifteen feet up on the left, thorn along its edge, Ned’s goat track higher still. **Exits:** back down, on up the gully. **Who:** the bowman on the rim, the slinger ten yards along it, both in raven colors. **Head count:** 2 enemies, the allies still standing, Ned tied at the back.

### Stage · the palisade camp

A palisade of sharpened logs across the gully head, one gate of lashed poles, inside: a cook fire, two lean-tos, the horse pen at the back against the rock, the strongbox under a tarp in the pen. **Exits:** the gate only (the back wall is the rock face the player can climb). **Who, before Fight 3:** a man with a hooked bill at the gate, three waverers by the fire unless called out, Penrose and two hard core by the horse pen. **Head count before Fight 3:** 7 (4 if the three were called out). **Before Fight 4:** 3.

### Fight slots

- **Fight 1:** `swordsman`, `spearman`, `archer` (Ned, nonlethal).
- **Fight 2:** `archer`, `slinger`; start range from 08A/B/C.
- **Fight 3:** `hookman`; `swordsman`, `spearman`, `axeman` arriving round 2 unless called out. Gate: chokepoint capacity 2. Wall failure: start Engaged. Fire: Burning on each as they arrive.
- **Fight 4:** Penrose (`swordsman` HP 32, AC 15, `multiattack`, `feint`, leader and nonlethal slot 1), `spearman`, `maceman`.
- **Allies every fight:** Ros (`guard`) and three soldiers (`guard`, `guard`, `archer`), minus `sr_ros_down`.

### Off-page people and things

- **The two deserters from Fight 1 besides Ned:** dead, or tied in the White Ram’s stable; Ros’s people collect them. Both endings name them in Vane’s summary.
- **Ros’s hurt soldiers** (`sr_ros_down`): walk back to the White Ram, then the compound. Both endings mention them.
- **Waverers who walked out:** sit under guard on the shale, then go down with Ros on both endings.
- **The horses and the strongbox:** in the pen; back with Ros (A) or gone (B).
- **The two drivers:** buried at the Cut. Mentioned once, in the office.

### New variables (startup part)

`vane_debrief_quests` (0), `sr_stage` (0; 1 summoned, 2 at Whitefold, 3 ended, 9 declined), `sr_ending` ("none", "taken", "escaped"), `sr_prep_fire`, `sr_prep_rope`, `sr_tired`, `sr_called_out`, `sr_penrose_heard`, `sr_knows_split`, `sr_knows_track`, `sr_ros_down` (0), `met_ros_hay`, `met_ned_tarrant`, `met_dunstan_penrose`. No save-safety flags.

### Hooks in other files (no scene links)

- port_valen_random_encounters.txt `pv_re_roll`: the summons, after the debrief and the courier hooks.
- vane_debrief.txt: store `vane_debrief_quests` when the debrief ends.
- whitefold/white_ram.txt: the button to Ros’s table while `sr_stage` is 1.
- overworld.txt, tile `lc`: the burned wagon line while `sr_stage` is 1 or 2.
- port_valen.txt compound: the report button while `sr_stage` is 3 and the report is not given.
- character_progression.txt: count `sr_ending` "taken".
- Prologue: the palisade lines in company_intake.txt 538, dawn_trial.txt 80, and the Carrion RP knowledge, moved to the Splitjaw Ravines.

## Dramatis Personae · Scenery · Lorebook · Quest log

### Captain Joshua Vane

Quest giver. Human, early sixties, tall and lean, black hair white at the temples, cold grey eyes, black officer’s coat buttoned to the throat. Wants his contract kept and his raven off a bandit’s shoulder, by someone not on his roster.

### Corporal Rosamund “Ros” Hay (new)

Ally in every fight. Human, early thirties, broad, sunburned fair skin, short mouse-brown hair, hazel eyes, a pale scar through her lip. Friendly and practical; knew most of Penrose’s file. `guard` ally type.

### Sergeant Dunstan Penrose (new)

The target. Human, late forties, tall and heavy-shouldered, weathered brown skin, shaved head, short grey beard, dark eyes, an old burn on the left forearm. Carrion brigandine with the raven still on it, a soldier’s longsword. Took the strongbox as the back pay he says he was owed.

### Ned Tarrant (new)

The guide. Human, nineteen, freckled pale skin, a mop of red hair, blue eyes, a crossbow he can’t hold steady. One of the six who went along. Yields at the pasture and shows the way.

### Scenery

- Existing keys: `carrion_compound`, `vane_contract_office`, `whitefold` (the pasture), the White Ram’s `generic_village_inn`, `the_splitjaw_ravines` (the climb and the rim).
- New Day/Night pair: `splitjaw_deserters_palisade` (the palisade from below; the same picture serves the camp).

### Lorebook

- New: `ros_hay` (unlock `met_ros_hay`), `dunstan_penrose` (unlock `sr_stage` 1, the outcome in a gated line), `ned_tarrant` (unlock `met_ned_tarrant`).
- Update: `iron_carrion` gets one gated line after the quest (the file struck off, or Penrose hanged in the yard). `the_splitjaw_ravines` gets the palisade.
- RP knowledge: the Carrion pool gets the deserters, gated on `sr_ending`.

### Quest log entry (spoiler-free)

id `stolen_raven`, title “Under a Stolen Raven”, place “Whitefold”, giver “Captain Vane”.
- `sr_stage` 1: “Meet Ros Hay at the White Ram in Whitefold.”
- `sr_stage` 2: “Find Sergeant Penrose’s file in the Splitjaw Ravines.”
- After the fight: “Report to Captain Vane at the compound.”
- Clues: “The deserters come down for sheep at dusk.” and, after Ned, “A high goat track runs above the gully.”

### Size

About 30 to 38 pages across all routes, 20 to 24 on one run. One new scene file, `port_valen/stolen_raven.txt`. Four fights.

