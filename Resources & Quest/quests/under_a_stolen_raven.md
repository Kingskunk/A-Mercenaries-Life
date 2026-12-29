# Under a Stolen Raven: premise (revised 2026-12-26)

A Captain Joshua Vane quest, and the first "larger work" he promised. It is built to be fought: every step is a fight or gets the player ready for one, and there is nothing to puzzle out.

Nothing is built. Everything marked **(my pick)** is a decision I made so the premise is complete; change any of it and I'll follow it.

## What changed in this revision, and why

Your updated quest design prompt asks for two endings, a good one and a bad one, and for a quest to close itself with nothing that spins off. The narrative guidelines on GitHub haven't changed since 25 December, so if you updated them on your laptop and haven't pushed yet, I worked from the prompt alone.

* **Single converged ending (`taken`).** Penrose is beaten and taken. Fights 3 and 4 are lethal death fights (`combat_player_can_die` true, `combat_no_flee` true) so losing ends the game rather than creating a runaway-deserters world state or downline complications. Gone are "killed in the field", "handed to the Scales jail", "let go", and "Penrose gets away".
* **The alive-or-dead choice is gone.** Penrose always yields when he's beaten, using the fight engine's yielding leader (Three Crowns already uses it). He always goes back to the compound with Ros.
* **The Scales' reward is gone,** and with it the Black Sinks board and the trip to a Scales jail with the prisoner rope. Vane pays, and that is the only money.
* **The first fight moved from Limestone Cut to Whitefold.** A player could reach Whitefold through Redvein and miss the Cut entirely, which would have been a branch. Now everything after the summons starts at Whitefold, where Ros waits. The Cut keeps a short line on the map (the burned wagon and two graves) while the quest is open.
* **Ned always yields** at the end of the first fight and shows the way in. Sparing him is no longer a choice that changes what follows.
* **There's no deadline.** The "Council sits soon" timer and the clock are gone. Ros waits at the White Ram for as long as it takes.
* **Every obstacle still has three ways through, and all of them meet again at the next fight,** as QUEST_DESIGN_RULES asks for each major obstacle. Calling out the six who only went along is now a step before the attack that makes the camp fight smaller, not a fourth way in.
* **Nothing spins off.** The Scales' complaint ends with the strongbox going back. Penrose's fate is settled on the page, and the waverers' fate too.

---

## 1. The words this premise uses

| Term | What it means here |
| --- | --- |
| **The Iron Carrion** | The player's old mercenary company: about four hundred soldiers under Captain Vane, with its walled compound in Port Valen. Its sign is a black raven. |
| **A file / double file** | A small detachment of soldiers who march and fight together under one sergeant: here, eighteen (a reinforced charter escort). |
| **A deserter** | A soldier who runs away from the company and breaks their contract. |
| **The hard core** | The eleven veteran deserters who were with Penrose from the start and will fight to the end. |
| **The waverers** | The six who only went along because Penrose had the sword and the horses. They can be shouted out of the fight, and they break and run sooner. |
| **The war charter** | Port Valen's standing contract with the Carrion. The city pays the company to fight for it, which includes guarding Scales wagon trains. |
| **The Gilded Scales** | The merchant league that runs Port Valen and owns the toll roads. |
| **Contractor's Insignia** | The brass badge with the player's own name on it that Vane told them to buy: a hired hand, not a Carrion soldier. |
| **A palisade** | A wall of sharpened logs set upright around a camp. |
| **Allies** | Soldiers who fight on the player's side, already in the fight engine (up to four). |
| **Waves** | Enemies who join a fight a round or two after it starts, already in the engine. |
| **The narrow gully** | The fight engine's narrow place: only a few fighters can reach each other there at once. |
| **Yields** | Gives up when beaten instead of dying. The engine already has this for one chosen enemy in a fight. |

---

## 2. Where it happens (all of these are already on the map)

| Place | Map tile | What happens there |
| --- | --- | --- |
| **The Carrion compound, Port Valen** | `pv` | Vane gives the job in his contract office, and pays at the end. |
| **Limestone Cut** | `lc` | Where the wagons were robbed. While the quest is open the tile has one extra line: a burned wagon pushed off the road and two fresh graves. Nothing to do there. |
| **Whitefold** | `wf` | Ros and her three soldiers wait at the White Ram. The deserters come down to the outer pasture for sheep at dusk. The goat path into the ravines starts here. |
| **The Splitjaw Ravines** | `sj` | Limestone gullies, loose shale and thorn, 4 hard miles above Whitefold. The palisade is at the head of a gully. |

From Whitefold to the end, the quest runs inside its own scene (a contained loop): the climb, the four fights and the walk back down. The map needs no new tiles or roads.

**The palisade is the one the player's file burned on the campaign.** Two prologue lines place it "east of the scrub hills" and "out east" (`company_intake.txt` line 538, `dawn_trial.txt` line 80), and the Carrion's roleplay knowledge says the same. At build time I'd change those three to the Splitjaw Ravines, burned on the march out through Marlcross and the Cut.

---

## 3. What happened before the quest

1. Under the war charter, Vane sent a double file of eighteen to guard a Scales wagon train from Alderford to the Black Sinks gatehouse.
2. At Limestone Cut, their sergeant, **Dunstan Penrose** (my pick), turned on the wagons. The detachment killed two drivers and took the wagon master's strongbox (the season's toll takings for the gatehouse) and the horses.
3. They drove the horses up through Whitefold's outer pasture at dusk, with half the village watching, and into the Splitjaw Ravines. There they put the old palisade back up.
4. They still wear the raven. Twice since, they have come down to Whitefold for sheep, and carters all over the Reach are saying the Carrion has turned bandit.
5. Of the eighteen, eleven are the hard core and six only went along.

---

## 4. Who is in it

New names are checked against the list of names already in use.

**Captain Joshua Vane.** He gives the job and pays at the end. Tall and lean, early sixties, black hair white at the temples, cold grey eyes, a black officer's coat buttoned to the throat. A contract kept to the letter is all his company has ever promised, and these men have broken it with his raven on their shoulders. Over three quarters of his company is reinforcing the city, marching a column into the hills would alert the Scales and the public, and Penrose trained half the yard, so Vane doesn't want an all-Carrion squad going after him alone. One hired hand with a Contractor's Insignia, backed up by Ros and three soldiers, goes unnoticed and owes Penrose nothing. Vane sets the chain of command plainly: the player calls the tactical approaches, while Ros backs their lead and handles her squad, the prisoners, and the strongbox.

**Corporal Rosamund "Ros" Hay (my pick).** The broad woman with the split lip from the debrief. She leads the squad that brings the player in, and gives her name. She waits at the White Ram with three soldiers and fights beside the player in every fight (four allies: Ros and three). She knew most of Penrose's file. Human, early thirties, sunburned fair skin, short mouse-brown hair, hazel eyes, a pale scar through her lip.

**Sergeant Dunstan Penrose (my pick).** The deserters' leader. Human, late forties, tall and heavy in the shoulder, weathered brown skin, a shaved head, a short grey beard, dark eyes, an old burn shiny along his left forearm. He wears a Carrion brigandine with the raven still painted on the shoulder and carries a soldier's longsword. In a fight he is a swordsman who strikes twice a turn and uses Feint, like the arena's veterans. If the player lets him talk, he says he has buried more of his people than the Scales ever paid for, and that the strongbox was the nearest thing to back pay he was going to see. He doesn't ask to be forgiven. When he's beaten, he yields.

**Ned Tarrant (my pick).** The youngest of the six who went along. Human, nineteen, freckled pale skin, a mop of red hair, blue eyes, a crossbow he can't hold steady. He yields at the end of the first fight and shows the way up: the high goat track, and who in the camp is wavering.

**The deserters.** Two hard core and two waverers (Ned among them) come down at Whitefold (4 total). Two hard core and one waverer hold the gully rim (3 total). Three hard core and three waverers hold the camp (6 total). The last four of the hard core stand with Penrose (5 total). Unnamed soldiers in raven colors, using the game's existing enemy types with grounded RAW-scale HP/AC overrides: swordsman, spearman, archer, slinger, hookman, axeman, maceman.

**Whitefold's shepherds and the White Ram's keeper.** Unnamed. They saw the horses go up the goat path and want their sheep left alone.

---

## 5. How the player gets the quest

* **When:** once Vane's debrief is done and the player has finished three more quests since. The debrief records the quest count when it ends, and the game updates that count by itself, so nobody keeps a list. Level 3 and up.
* **Where:** a walk between Port Valen districts by day, the way the debrief starts. Ros and her squad find the player in the street.
* **In Vane's office:** the wagon master's report and Penrose's line in the muster roll are on the desk. Vane tells the player what happened (section 3, points 1 to 4). He knows it from the wagon master and from Ros's squad, who found the burned wagon. If the player asked "What's the larger work?" at the debrief, he says: "You asked me what the larger work was. This is it."
* **What he wants:** Penrose brought back to the compound, the rest to surrender to Ros or die, and the strongbox back.
* **What he pays:** 15 silver marks.
* **Saying no:** the player can turn it down, and the quest never starts. Vane sends someone else, off the page.

---

## 6. What the player does, in order

**1. Go to Whitefold** on the normal map, by any road. Meet Ros and her three soldiers at the White Ram. Ros says the deserters come down for sheep at dusk (18:00–20:59). Pre-Dawn through Afternoon waits until 18:00; arriving during Dusk starts right away; arriving at Night (21:00–03:59) leaves you free in the White Ram hub to rest and come back before dusk tomorrow.

**2. Getting ready (optional).** Each piece of preparation gives an edge later; skipping it only means rolling at normal odds.
* Lamp oil, or lime from the kilns: lets the player use fire at the palisade.
* Rope: makes the night climb easier.

**3. Fight 1, the outer pasture at dusk.** Four deserters come down for sheep (5 vs. 4). Choose how to meet them:
* Lie in wait in the folds and hit first (DEX, Stealth).
* Stand up in the open as a Carrion soldier and order them to throw down their weapons (CHA, Intimidation): the two waverers start the fight shaken.
* Just go at them.

When the fight ends, Ned yields. He tells the player about the high goat track and the six who only went along.

**4. The climb, at first light.** Four hard miles. One check on the shale (DEX or STR). A failure means arriving tired: disadvantage on the first roll of the next fight. No damage.

**5. Fight 2, the gully rim.** A bowman, a slinger, and a spearman hold the rim above the path (5 vs. 3, High Ground + loose shale). Choose how:
* Charge straight up the gully slope, under fire.
* Take Ned's high goat track and come at them from the side (Athletics). On a success they fight at a disadvantage.
* Use cover: Minor Illusion, Blindness, Blur, or Survival DC 12 in the shadow of the gully wall.

**6. Calling them out (optional, before the palisade).** Ned shouts up to the waverers in the camp, and the player backs him up (CHA, Persuasion: lay down your arms and you'll get a hearing from Vane). On a success, the three waverers in the camp walk out and Fight 3 is smaller. On a failure, nobody comes, and nothing else changes.

**7. The palisade.** It closes the head of a narrow gully, with the horses in a pen behind it. Choose how to take it:
* **Straight at the gate,** in the narrow gully: only two can fight at the gate at once, and the rest come in waves.
* **Over the back wall:** before a callout, wait for dark and climb the gully side to open the gate from inside; after a callout, the camp is alerted so waiting until dark is out—Ros creates a noisy distraction at the gate while you scramble the rock wall in daylight (with rope advantage). Fail, and you crash through the lean-to roof and start the fight surrounded while Ros hacks the gate open in round 2.
* **Fire:** burn the palisade a second time with the oil or lime, or with a fire spell. They come out through the smoke a few at a time, Burning, into Ros's line.

**8. Fight 3, the camp.** Whoever is left inside at the gate and yard. Penrose and his last four are held up at the back pen trying to bridle the spooked horses and haul out the strongbox while the gate holds.

**9. Fight 4, Penrose.** Seeing the gate blocked and nowhere to ride, Penrose drops the bridle and steps forward with his last four hard-core veterans (5 vs. 5). When Penrose is beaten he yields, and the rest throw down their weapons. Before the fight the player can let him speak. It changes nothing, but the player hears his side.

**10. Down to Whitefold.** Ros ties the prisoners, takes the horses and the strongbox, and marches them to Port Valen. The player reports to Vane in his office, by day, whenever they get back.

---

## 7. How it ends

**Single ending: Penrose taken (`taken`).** Ros brings Penrose and the surviving deserters to the compound. Vane hangs Penrose in the yard in front of the whole company. The waverers who laid down their arms are flogged and kept on. The hard core who surrendered are put out of the company without pay. The strongbox goes back to the Scales through Vane, and their complaint goes no further. Vane pays 15 silver marks. Small flags change the words, not the ending: how many waverers came out, and whether Ros lost anyone.

**Losing Fights 3 or 4:** Both camp fights are lethal (`combat_player_can_die` true, `combat_no_flee` true). Dropping in either fight is a standard combat death / game over, keeping the world state clean for later Carrion work.

---

## 8. Rewards

* **15 silver marks from Vane.** About two and a half months of a soldier's pay, alongside Penrose's Longsword +1.
* **Longsword +1** (`longsword_plus1`, existing item): Penrose's longsword with the raven filed off the hilt.
* **Heroic Inspiration** if none of Ros's soldiers died.
* The quest counts toward levelling up.

---

## 9. What it uses that already exists

* **Map tiles:** `pv`, `lc` (one line only), `wf`, `sj`.
* **Places:** the compound office, Whitefold's White Ram, the lime kilns and the stone yard.
* **Systems:** the fight engine (allies, waves, the narrow gully, Burning, yielding, Feint and a second attack), time of day (dusk, first light, after dark), the food clock, weather, Heroic Inspiration, and the level-up quest count.
* **Enemy types already in the game:** swordsman, spearman, archer, slinger, hookman, axeman, maceman (full stats, starting lane positions `pos 0–6`, and fixed terrain layouts specified on the board's `Fight slots` and fight cards).
* **Flags:** `vane_debrief_done`, `vane_debrief_reply`, `squad`, `met_vane`.

## 10. What is new

* **People:** Ros Hay, Dunstan Penrose and Ned Tarrant; fifteen unnamed deserters.
* **Pictures:** Whitefold's outer pasture (`whitefold_outer_pasture`, Day and Night), the Splitjaw Ravines (`the_splitjaw_ravines`), and the palisade (`splitjaw_deserters_palisade`, Day and Night).
* **Lorebook:** Ros, Penrose and the deserters; an update to the Carrion's entry.
* **Prologue lines:** the three palisade lines in section 2.
* **Size:** about 30 to 38 pages.

## 11. Decisions I made that you may want to change

1. Eighteen deserters: eleven hard core, six who went along, and Penrose.
2. Vane's fee of 15 silver marks.
3. Hanging, flogging and putting the hard core out of the company at the compound.
4. The names Ros Hay, Dunstan Penrose and Ned Tarrant.
5. Moving the prologue's palisade to the Splitjaw Ravines.

## 12. A lore contradiction (not changed)

Kestrel tells the player in the prologue that north of the Limestone Cut is Stenmark, Baron Karr's barony (`battle_black_sinks.txt` line 1346). The map has Whitefold, the Splitjaw Ravines and the Coldspine there, all the Scales' land.
