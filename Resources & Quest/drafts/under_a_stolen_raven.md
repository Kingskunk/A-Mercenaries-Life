# Under a Stolen Raven · Whitefold and the Splitjaw Ravines

Open `/draft#file=drafts/under_a_stolen_raven.md` in the Story Boards server. Choose a start, then pick outcomes for checks and fights. Restart between runs. Premise: `quests/under_a_stolen_raven.md`. Board: `boards/under_a_stolen_raven.json`.

**Implementation notes.**
- **Trigger:** a walk between Port Valen districts by day (not Night or Pre-Dawn), once `vane_debrief_done` is true and `quests_finished >= vane_debrief_quests + 3`. Hooks in at the top of `pv_re_roll`, after the debrief and the courier. The debrief stores `vane_debrief_quests` when it ends.
- **Scene file:** `port_valen/stolen_raven.txt`. From the White Ram on, the quest is a contained loop until it ends.
- **Stand-ins:** `hemp_rope`, `lamp_oil` and `alchemists_fire` are inventory checks (`gear_catalog.json` ids). Spell stand-ins use real `spell-data.js` ids via `dg_spell_source`: `spell_minor_illusion` (`minor_illusion`), `spell_blindness` (`blindness`), `spell_blur` (`blur`), `spell_fire_bolt` (`fire_bolt`), `spell_burning_hands` (`burning_hands`), `spell_scorching_ray` (`scorching_ray`). `met_perrin_holt` is Whitefold's existing flag for the White Ram's keeper.
- **Fights:** slots are on the board's Fight slots card. Fights 1 and 2: the player can't die and can't flee; dropping costs one of Ros's soldiers (and Ros patches you up with a field bandage/draught so a potionless player isn't stuck at 1 HP; players can also drink healing potions freely between fights). Fights 3 and 4: lethal fights (`combat_player_can_die` true, `combat_no_flee` true); dropping ends the game. Single resolution (`taken`). Penrose is `combat_leader_slot` 1 and `combat_nonlethal_slot` 1.
- **Time:** the escort 20 minutes; at the White Ram, Pre-Dawn through Afternoon (04:00–17:59) waits until 18:00 (Dusk), Dusk (18:00–20:59) starts immediately with no wait, and Night (21:00–03:59) leaves you free in the White Ram hub to sleep and return before dusk tomorrow; the pasture fight 30 minutes; a night at the White Ram; the climb 2 hours; the rim 30 minutes; the wall approach waits until Night.

```play
let name = Rowan
let weapon = sword
let known_names = Vane, Varren, Kestrel, Ysolde, Lyra
let stand_ins = hemp_rope, lamp_oil, alchemists_fire, spell_minor_illusion, spell_blindness, spell_blur, spell_fire_bolt, spell_burning_hands, spell_scorching_ray, met_perrin_holt
let ending_ignores = sr_tired, sr_knows_track, sr_lamp_bought, sr_wall_failed, sr_fire_used, sr_gate_used, sr_callout_tried, p_edge, p_shaken, r_flank, r_cover_ok, asked_why, lamp_oil, sr_penrose_heard

# start
[b]Under a Stolen Raven · Play draft[/b]

- Vanguard. A plain start, nothing in the pack. -> s_vanguard
- Scouts. You asked Vane about the larger work at the debrief. -> s_scouts
- Cadre. Rope, lamp oil, Minor Illusion and Fire Bolt, and you've met Perrin at the White Ram. -> s_cadre

# s_vanguard
set squad = vanguard
-> street

# s_scouts
set squad = scouts
set vane_debrief_reply = larger_work
-> street

# s_cadre
set squad = cadre
set hemp_rope
set lamp_oil
set spell_fire_bolt
set spell_minor_illusion
set met_perrin_holt
-> street

# street
[b]◈ ON THE ROAD[/b]

Four soldiers come up the street toward you at a walk, the raven on every shoulder. The one in front is the broad woman with the split lip from the last time, though the lip has healed to a pale scar. She lifts two fingers.

"You again," she says. "Captain wants you. I'm Ros, by the way. Ros Hay. Never got around to giving you my name last time."
set met_ros_hay

"Is this the larger work, Ros, or did I step on somebody's toes?"

"It's the larger work." She doesn't smile. "And it's ugly. Come on."

*(20 minutes to the compound.)*

=== Walk with them to the compound…
-> office

# office
[b]◈ THE CONTRACT OFFICE[/b]

Vane is at the trestle desk with a muster roll open in front of him and a letter beside it, written in a heavy, careful hand. He doesn't look up until you've sat down.

? vane_debrief_reply = larger_work: "You asked me what the larger work was," he says. "This is it."

"A double file of eighteen, Penrose's detachment, took a Scales wagon train from Alderford to the Black Sinks gatehouse. Charter work. At Limestone Cut, Dunstan Penrose turned them on the wagons." He turns the letter around so you can see the signature. "That's the wagon master. Two of his drivers are dead. The strongbox is gone, the whole season's toll money for the gatehouse. The horses are gone too."

"Where did they go?"

"North, up through Whitefold at dusk with half the village watching, and into the Splitjaw Ravines. Ros's squad found the burned wagon and asked the shepherds." He closes the letter. "They're still wearing the raven. They've been down to Whitefold twice since for sheep. Every driver between Alderford and the gatehouse is telling people the Carrion's turned bandit."

He taps a line in the roll. "Penrose. A big man, head shaved, grey beard cut short, an old burn down the left forearm. Twenty years with the company. I'd have trusted him with my own pay."

- if not asked_why: "Why me? You've got four hundred people who'd love to go after him." -> ask_why
- "What do you want done?" -> want

# ask_why
set asked_why
"Why me?" you ask. "You've got four hundred people out there who'd love to go after him."

"That's why. More than three quarters of those numbers are reinforcing the city. I don't have a hundred to spare marching into the hills to hunt renegades, and even if I did, it would just alert the Scales and the wider public." He leans back. "Penrose trained half the people in this yard, so I don't want an all-Carrion squad going after him alone. One hired hand with an Insignia, backed up by a corporal and three of mine, goes unnoticed, and you don't owe him anything."

-> want

# want
"Bring Penrose back here alive, if you can. The rest surrender to Ros, or they stay up on that hill. And the strongbox comes to me, so I can hand it to the Scales myself." He pulls a sheet across the desk and writes a figure on it. "Fifteen silver marks when it's done."

"Ros and three of her people will be at the White Ram in Whitefold. They'll wait as long as it takes. You call the approaches. Ros has orders to back your lead until Penrose is in ropes, and she handles her squad, the prisoners, and the strongbox." He looks at you over the sheet. "Well?"

- "I'll bring him in." -> accept
- "Find somebody else to do it." -> decline

# decline
"Find somebody else," you say. "I'm not hunting men I've marched with."

Vane's face doesn't change. "Then I'll send someone who will." He draws the next dispatch toward him. "Shut the door on your way out."

*(The quest never starts. sr_stage 9. Back to the Port Valen hub.)*

[b]End of the draft.[/b]

- Start again. -> start

# accept
set sr_stage = 1
"I'll bring him in," you say. "Alive, if he lets me."

"He won't make it easy." Vane folds the sheet and puts it in a drawer. "He drilled half the people in this yard."

=== Step out into the yard…
-> yard

# yard
[b]◈ THE CARRION COMPOUND[/b]

? squad = vanguard: Varren is at the armory shed door with a strap in his hands. He watches you cross the yard. "Penrose," he says, when you're close enough. "He could hold a line in his sleep. Don't let him get his back to anything." He goes back inside.
? squad = scouts: Kestrel is sitting on the bottom step of the watchtower. "The Splitjaw's all gullies," she says as you go by. "Whoever's on the high ground sees you coming a mile off. Don't walk up the bottom of it."
? squad = cadre: Ysolde is coming down the outside stair with a satchel on her shoulder. She stops one step above you. "He puts his best fighters closest to himself," she says. "Whoever you run into first won't be the real fight."

Ros is at the gate with her three: a bald man with a round shield, a wiry man with a spear, and a young woman with a bow over her shoulder. "We'll ride ahead and see you at the White Ram," she says. "Take whatever road you like."

*(The player travels to Whitefold on the normal map, by any road. While sr_stage is 1, Limestone Cut's tile has one extra line: a burned wagon pushed into the ditch, and two graves under heaped stones.)*

=== Make your way to Whitefold…
-> ram

# ram
[b]◈ THE WHITE RAM[/b]

The stove is lit and the room smells of stew. Ros and her three have the corner table by the window. They've taken the ravens off their shoulders and put on plain jackets, and they still look like soldiers.

? not met_perrin_holt: Behind the counter, a broad, barrel-chested man in his fifties with a crooked boxer's nose looks you over. "Perrin Holt," he says. "If you're with them in the corner, go sit down. They've already paid for your stew."
? met_perrin_holt: Perrin Holt nods you toward the corner table. "Your friends have already paid for your stew."
set met_perrin_holt

"They come down for sheep at dusk," Ros says, pushing a bowl toward you. "The shepherds told me. Three of them, maybe four. They climb the outer pasture wall and head back up the goat path with a sheep each. The pasture's at the top of the village, right where the path starts."

"And up the path?"

"The Splitjaw, four miles of shale. And at the top, the old palisade." She looks at you. "Ours. Your file burned it on the march out, before the Sinks. Penrose put it back up."

"That was thoughtful of him."

The bald man snorts into his bowl.

"Captain said you're calling how we hit them, and I take the prisoners and the strongbox," Ros says, tearing a piece off her bread. "Suits me fine. I knew half of Penrose's file, and I'd rather not be the one deciding who goes in first."

*(Live scene arrival check: at Night, 21:00–03:59, Ros says they already came and went tonight ("Too late for them tonight. Grab a room and come find me here before dusk tomorrow.") and returns you to the White Ram hub with sr_stage still 1 so you can rest and prep on your own clock. At Dusk, 18:00–20:59, you head straight out with no wait. Pre-Dawn through Afternoon waits until 18:00.)*

- if not lamp_oil: Ask Perrin for a flask of lamp oil. [3 copper] -> buy_oil
- if not lamp_oil: Wait for dusk (or head straight out if it's already dusk). -> pasture
=== if lamp_oil: Wait for dusk (or head straight out if it's already dusk)… -> pasture

# buy_oil
set lamp_oil
set sr_lamp_bought
"Got any lamp oil?" you ask Perrin.

He reaches under the counter and sets a stoppered clay flask on the wood. "Three coppers. If you're going to set fire to something, do it a long way from my roof."

-> ram_wait

# ram_wait
=== Wait for dusk (or head straight out if it's already dusk)… -> pasture

# pasture
[b]◈ THE OUTER PASTURE[/b]

*(Time passes to Dusk.)*

The outer pasture sits at the top of the village, a slope of rough grass cut up by dry stone fold walls. Forty or so sheep are packed into the near fold. Above it a gate in the wall opens onto the goat path, which climbs away between split limestone toward the dark of the ravines.

The light goes grey. Ros puts her people in the lee of the walls and crouches down beside you.

They come over the wall above the gate: four of them, in Carrion colors, the raven on each shoulder. A thickset man with a shield and a sword in front, a broad axeman right beside him, and a lanky one behind them with a spear in both hands. At the back, a red-haired boy with a crossbow he can't seem to hold still.

- Stay down in the fold and take them by surprise. [Stealth DC 12] -> pass: p_ambush_ok | fail: p_ambush_fail
- Stand up in the open and order them to throw down their weapons. [Intimidation DC 13] -> pass: p_order_ok | fail: p_order_fail
- Go straight at them. -> p_straight

# p_ambush_ok
set p_edge
You wait until the thickset man is over the fold wall and reaching for a ewe. Then you're on your feet and the soldiers come up out of the grass behind you.

-> fight1

# p_ambush_fail
A sheep bolts away from you along the wall, and the thickset man's head comes up. "Down there!" The four of them spread out along the slope.

-> fight1

# p_order_ok
set p_shaken
You stand up in the open, where all four can see you.

"You're Carrion!" you shout up the slope. "Act like it. Drop your weapons on the grass, all of you, now!"

The lanky one takes a step back. The boy with the crossbow looks at the thickset man, then at you, and the crossbow shakes so hard he nearly drops it.

"Fuck off," the thickset man says, and comes down the slope at you with the axeman at his elbow.

-> fight1

# p_order_fail
You stand up in the open. "You're Carrion! Drop your weapons!"

The thickset man laughs. "Not anymore." The four of them spread out along the slope.

-> fight1

# p_straight
You don't wait for them to get down the wall. You go up the slope, and Ros's people come after you.

-> fight1

# fight1
[b]◈ THE OUTER PASTURE[/b]

? p_edge: [i]You act first, and they're off guard.[/i]
? p_shaken: [i]The lanky one and the boy start the fight shaken.[/i]
*( Enemies: swordsman 16 HP AC 14 pos 4, axeman 15 HP AC 13 pos 4, spearman 12 HP AC 13 pos 4, Ned archer 10 HP AC 12 pos 5 nonlethal. Allies: Ros guard 16 HP AC 15 pos 3, bald guard 13 HP AC 15 pos 3, wiry guard 13 HP AC 14 pos 3, young archer 10 HP AC 13 pos 1. Fixed terrain: pos 4 fold wall cover cap 2, pos 5 gate cover cap 1. Open sky. No flee. Player can't die. )*

=== Fight the four of them… -> Win: ned | You go down: f1_down

# f1_down
set ros_down_one
The grass comes up and hits you. Somebody steps over you. You hear the bald man swear, and then a shield boss hits something hard.

When you can sit up, it's over. The bald man is sitting in the wet grass with his arm across his chest, blood soaking his sleeve. "I can make it back down," he says through his teeth. "Don't fuss."

Ros sends him down to the White Ram, then kneels beside you with a bandage roll and a bitter field draught from her pack to stop the bleeding.

*(Live scene: restores a small emergency HP floor if you dropped, on top of any healing potions the player chooses to drink.)*

-> ned

# ned
[b]◈ THE OUTER PASTURE[/b]

The thickset man and the axeman are down by the fold wall. The lanky one has thrown away his spear and is sitting with his hands on his head. The boy is on his knees in the sheep dung, the crossbow on the grass a yard away from him, and he's looking up at you.

"Don't," he says. "Please. I never wanted any of it."

"Then you won't mind telling us about it," you say. "Name first."

"Ned. Ned Tarrant." He swallows. "Penrose had eleven men in on it from the start. The rest of us went along because he had the horses and the sword, and you don't say no to him. There were six of us like me. Four left up there now," he adds, glancing at the lanky man.
set met_ned_tarrant

"And the way up?"

"The main path. They've got three guys on the gully rim halfway up: a bowman, a slinger, and a spearman watching the climb. But there's a narrow goat track higher up, over the ridge. They don't watch it. I can show you."
set sr_knows_track

Ros ties his wrists and the lanky one's. "We'll lock that one in the inn's stable for the night," she says, nodding at the lanky man. "The boy stays with us. He's showing us that track."

"We go at first light," she tells you. "Nobody climbs the Splitjaw in the dark, and Penrose won't send men down that shale at night either. They won't miss these four until daylight."

*(A night at the White Ram, Ros pays.)*

=== Sleep, and set out at first light…
-> climb

# climb
[b]◈ THE SPLITJAW RAVINES[/b]

The goat path leaves the top of the pasture and climbs between split limestone walls. Within a mile it's loose shale and thorn, and every step slides back half a step. Ned goes in front with Ros's hand on his collar.

- Push straight up the loose shale and keep your footing. [Acrobatics or Athletics DC 12] -> pass: rim | fail: climb_fail
- Read the limestone wall and pick solid ledges beside the loose rock. [Survival or Perception DC 12] -> pass: rim | fail: climb_fail
- if hemp_rope: Tie your rope off along the steep stretch and haul yourself up clean. -> climb_rope

# climb_rope
You loop the rope over a spur of limestone at the top of the worst slope and work up it hand over hand while Ros's squad follows your line. Nobody slips.

-> rim

# climb_fail
set sr_tired
Your footing goes out from under you on a slope of shale and you slide twenty feet before you stop yourself on a root. Nothing broken. By the time you reach the others your legs are shaking.

*(Disadvantage on your first attack roll in the next fight.)*

-> rim

# rim
[b]◈ THE GULLY[/b]

Halfway up, the path drops into a narrow gully with a steep wall on the left. An arrow cracks off the shale a yard in front of you.

Three figures in raven colors hold the rim fifteen feet above: a bowman drawing back, a slinger beside him, and a spearman braced by the boulders where the slope meets the lip. They were already watching the path.

"They missed the pasture party," Ned mutters, flat on the shale. "The track's up to the right. Over that shoulder of rock."

- Charge straight up the gully slope after them. -> r_rush
- if sr_knows_track: Take Ned's goat track and come at them from the side. [Athletics DC 13] -> pass: r_track_ok | fail: r_track_fail
- if spell_minor_illusion: Throw a false sound and shadow across the far wall. [Minor Illusion] -> r_minor_illusion
- if spell_blindness: Strike the bowman blind before he can loose. [Blindness] -> r_blindness
- if spell_blur: Blur your outline and lead the climb up the slope. [Blur] -> r_blur
- Read the light and cross in the shadow of the gully wall. [Survival DC 12] -> pass: r_cover_ok | fail: r_cover_fail

# r_rush
You charge straight up the loose gully slope in plain sight, with Ros beside you and stones rattling away under your feet as the shooters draw again.

-> fight2

# r_track_ok
set r_flank
Ned's track is barely there: a line of scuffs through the thorn and over a hump of bare rock. You and Ros come over the top of it ten yards from the bowman, with the soldiers behind you, and he turns too late.

-> fight2

# r_track_fail
A slab of shale gives way under your hand and goes clattering down into the gully. All three heads on the rim turn toward you.

-> fight2

# r_minor_illusion
set r_cover_ok
You flick your fingers and throw the crunch of sliding boots and a dark crouching shape against the far rock wall. All three heads on the rim whip right. The bowman looses an arrow into empty limestone while you and Ros climb the near slope under his blind side.

-> fight2

# r_blindness
set r_cover_ok
You speak the word and drive a dark flash into the bowman's eyes. He cries out, drops his draw, and grabs at his face while the slinger stumbles over to steady him and the spearman shouts up the rim. You and Ros are halfway up the slope before they find you again.

-> fight2

# r_blur
set r_cover_ok
The air around your shoulders shimmers and splits, turning your silhouette into a shifting smear against the pale rock. The bowman's next arrow skips wide off the shale behind you, and the slinger holds his shot as you and Ros close the gap.

-> fight2

# r_cover_ok
set r_cover_ok
You wait until the sun is behind the rim, and go up through the shadow it throws along the gully wall. You're halfway there before they see you.

-> fight2

# r_cover_fail
The shadow isn't as deep as it looked. The slinger sees you and calls out.

-> fight2

# fight2
[b]◈ THE GULLY RIM[/b]

? sr_tired: [i]You're tired from the climb: disadvantage on your first attack.[/i]
? r_flank: [i]You come at them from the side, at Close range, and they're off guard.[/i]
? r_cover_ok: [i]Mid range. Their first shots are at disadvantage.[/i]
? not r_flank and not r_cover_ok: [i]They're at Long range, and you're in the open.[/i]
*( Enemies: bowman archer 14 HP AC 13 pos 6, slinger 11 HP AC 12 pos 6, lip spearman 16 HP AC 14 pos 5 -- pos 4 on goat track, pos 5 on cover. Allies: Ros and soldiers still standing. Fixed terrain: pos 4 shale difficult_terrain cap 3 skipped on goat track, pos 5 boulders cover cap 2, pos 6 rim high_ground cap 2. Open sky. No flee. Player can't die. )*

=== Fight the three on the rim… -> Win: below | You go down: f2_down

# f2_down
? ros_down_one: The wiry man takes a sling stone over the eye pulling you out of the line of fire. He sits down hard on the shale and doesn't get up for a long time. Ros sends him back down the path with a strip of cloth tied around his head, then binds your worst cuts so you can stand. That's two of her three gone back.
? not ros_down_one: The bald man takes an arrow through the shoulder, pulling you out of the line of fire. He snaps the shaft off, swearing, and Ros sends him back down the path to the White Ram before binding your worst cuts so you can stand.

*(Live scene: restores a small emergency HP floor if you dropped, on top of any healing potions the player chooses to drink.)*

=== if ros_down_one: Get back on your feet and go on up the gully… -> f2_down_two
=== if not ros_down_one: Get back on your feet and go on up the gully… -> f2_down_one

# f2_down_one
set ros_down_one
-> below

# f2_down_two
set ros_down_two
-> below

# below
[b]◈ BELOW THE PALISADE[/b]

The gully narrows at the top until two people could hardly walk side by side, and then it ends against a wall of sharpened logs, set upright, with a gate of lashed poles in the middle of it. Smoke rises from a cook fire somewhere behind it. You can hear horses moving and stamping.

Behind the logs, the gully walls go up another thirty feet of broken rock to the sky.

"Same place," Ros says, low. "Same logs, pretty much. He must have dragged half of them out of the ash."

? ros_down_two: Ros and the young archer are all that's left of her four. Ned is tied to a thorn root at the back.
? ros_down_one and not ros_down_two: Ros has two of her three left. Ned is tied to a thorn root at the back.
? not ros_down_one: Ros has all three of hers. Ned is tied to a thorn root at the back.

- once if not sr_called_out: Get Ned to shout up to the ones who only went along. [Persuasion DC 13] -> pass: callout_ok | fail: callout_fail
- Go straight at the gate. -> a_gate
- Wait for dark and climb the gully wall behind the palisade. -> a_wall
- if lamp_oil: Throw a burning oil rag at the foot of the palisade. [Lamp Oil] -> a_fire_oil
- if alchemists_fire: Hurl a flask of alchemist's fire at the dry logs. [Alchemist's Fire] -> a_fire_alch
- if spell_fire_bolt: Snap a bolt of fire into the dry base of the logs. [Fire Bolt] -> a_fire_bolt
- if spell_burning_hands: Sweep a sheet of flame across the foot of the logs. [Burning Hands] -> a_fire_hands
- if spell_scorching_ray: Drive scorching rays into the dry poles by the gate. [Scorching Ray] -> a_fire_ray

# callout_ok
set sr_called_out
set sr_callout_tried
Ros cuts the rope off Ned's wrists, and he goes up the gully as far as he dares with his hands empty and held out in front of him.

"Hal! Mags! Tobin!" His voice cracks. "It's Ned! They've got me and I'm all right!"

"You'll get a hearing!" you shout up behind him. "From Vane, in his office, not a noose! Walk out now and that's what you get. Stay in there and you get whatever happens to Penrose."

For a long time nothing happens. Then the gate opens a foot, and three people come out with their hands on their heads: two men and a woman, none of them older than thirty. Ros binds their wrists and sits them down with Ned behind the boulders, out of the line of fire. The gate slams shut behind them.

"Bastards," somebody yells from inside.

-> below_after

# callout_fail
set sr_callout_tried
Ros slips the rope off Ned's wrists, and he creeps up the gully with his hands held out in front of him.

"Hal! Mags! Tobin!" Ned shouts. "It's Ned! Come out!"

"You'll get a hearing!" you shout. "Walk out now!"

Nobody comes out. Somebody inside laughs, and a stone comes over the logs and bounces off the shale near Ned's foot. He scrambles back down behind the boulders beside you.

-> below_after

# below_after
*(They know you're outside the gate now, so waiting ten hours for nightfall is out.)*

- Go straight at the gate. -> a_gate
- Climb the broken rock beside the palisade in daylight to flank the gate. -> a_wall_day
- if lamp_oil: Throw a burning oil rag at the foot of the palisade. [Lamp Oil] -> a_fire_oil
- if alchemists_fire: Hurl a flask of alchemist's fire at the dry logs. [Alchemist's Fire] -> a_fire_alch
- if spell_fire_bolt: Snap a bolt of fire into the dry base of the logs. [Fire Bolt] -> a_fire_bolt
- if spell_burning_hands: Sweep a sheet of flame across the foot of the logs. [Burning Hands] -> a_fire_hands
- if spell_scorching_ray: Drive scorching rays into the dry poles by the gate. [Scorching Ray] -> a_fire_ray

# a_gate
set sr_gate_used
"Let's take the gate," you say.

"Right with you," Ros says, and puts her shoulder to the lashed gate poles beside yours. The lashings give on the third hit.

*( The narrow gully: only two fighters a side reach each other at the gate. The defenders inside come in waves. )*

-> fight3

# a_wall_day
[b]◈ BESIDE THE PALISADE[/b]

Ros and her squad bang shields and shout at the gate to hold the defenders' eyes forward while you scramble up the broken rock beside the logs in broad daylight.

? hemp_rope: You've got the rope looped over your shoulder, and you tie it off to a spur of rock halfway up.

- if hemp_rope: Drop down inside behind the lean-to and lift the gate bar. [Athletics DC 14, with advantage] -> pass: wall_ok | fail: wall_fail
- if not hemp_rope: Drop down inside behind the lean-to and lift the gate bar. [Athletics DC 14] -> pass: wall_ok | fail: wall_fail
- if hemp_rope: Swing along the rope onto the lean-to roof and vault for the bar. [Acrobatics DC 13] -> pass: wall_ok | fail: wall_fail
- if not hemp_rope: Vault onto the lean-to roof and dash for the bar. [Acrobatics DC 14] -> pass: wall_ok | fail: wall_fail
- Too exposed in daylight. Drop back down and hit the gate with Ros. -> a_gate

# a_wall
[b]◈ BELOW THE PALISADE · NIGHT[/b]

*(Time passes to Night.)*

You wait in the rocks below the gully until dark. The cook fire behind the logs dies down to a red glow. Then you go up the broken rock to one side of the palisade, feeling for every hold.

? hemp_rope: You've got the rope looped over your shoulder, and you tie it off to a spur of rock halfway up.

- if hemp_rope: Climb down inside and lift the bar off the gate. [Athletics DC 14, with advantage] -> pass: wall_ok | fail: wall_fail
- if not hemp_rope: Climb down inside and lift the bar off the gate. [Athletics DC 14] -> pass: wall_ok | fail: wall_fail
- if hemp_rope: Ease down the rope silently onto the lean-to and slip to the gate. [Stealth DC 13] -> pass: wall_ok | fail: wall_fail
- if not hemp_rope: Drop light onto the lean-to roof and slip to the gate. [Acrobatics or Stealth DC 14] -> pass: wall_ok | fail: wall_fail
- The drop is too slick in the dark. Climb back down and rush the gate instead. -> a_gate

# wall_ok
You come down on the inside behind a lean-to, and the horses shift in the pen and blow. The bar on the gate is a single pole in two iron hooks. You lift it out and the gate swings in, and Ros and her people come through it.

*( The defenders are off guard. )*

-> fight3

# wall_fail
set sr_wall_failed
A hold breaks away in your hand and you come down the last ten feet onto the roof of a lean-to, and through it.

"Up! Up! They're in!"

You're on your feet in the middle of the camp, with every one of them coming at you, and the gate still shut behind you. You can hear Ros hacking at the lashed gate poles.

*( You start the fight Engaged with every defender. Ros and her people come through the gate in round 2. )*

-> fight3

# a_fire_oil
set sr_fire_used
You soak a rag in lamp oil, wrap it around a stone, touch a spark to it, and pitch it straight against the dry foot of the palisade.
-> a_fire

# a_fire_alch
set sr_fire_used
You hurl the flask of alchemist's fire at the base of the logs. Glass shatters and orange flame splashes high up the dry bark.
-> a_fire

# a_fire_bolt
set sr_fire_used
You snap a bright streak of fire from your fingers straight into the dry brush packed against the foot of the palisade.
-> a_fire

# a_fire_hands
set sr_fire_used
You step up close, spread your thumbs together, and sweep a crackling fan of fire right across the dry base of the logs.
-> a_fire

# a_fire_ray
set sr_fire_used
You loose three tight rays of white-hot fire straight into the lashed gate poles and the dry timber beside them.
-> a_fire

# a_fire
The old logs are dry from the last time. The flames go up them fast, with a roar you can feel on your face. Behind them, people are shouting and the horses scream.

They come out through the smoke one or two at a time, coughing, some of them on fire, into Ros's line.

*( The defenders arrive one or two a round, Burning. )*

-> fight3

# fight3
[b]◈ THE CAMP[/b]

? sr_called_out: [i]Three hard-core veterans hold the yard: a man with a hooked bill and a swordsman at the gate, and an archer behind the lean-to.[/i]
? not sr_called_out: [i]Three hard-core veterans hold the gate and lean-to: a hooked bill, a sword, and a bow. Behind them by the cook fire, three more reach for their weapons: a swordsman, a spearman, and an axeman.[/i]
*( Enemies: hard core at start -- hookman 17 HP AC 14 pos 4, swordsman 16 HP AC 14 pos 4, archer 14 HP AC 13 pos 5; plus unless called out, 3 waverers arriving Round 2 at pos 5 -- swordsman 12 HP AC 13, spearman 12 HP AC 13, axeman 12 HP AC 13, low morale. Allies: Ros and soldiers still standing; on wall fail player starts Engaged pos 3 and allies enter Round 2. Fixed terrain: gate pos 4 chokepoint cap 2, fire pos 4 burning palisade fire cap 2, pos 5 lean-to cover cap 2, pos 6 cook fire cap 1. Open sky. No flee. Lethal fight, combat_player_can_die true. )*

=== Fight your way into the camp… -> Win: penrose | You die (game over): start

# penrose
[b]◈ THE CAMP[/b]

? sr_fire_used: Smoke still hangs low across the yard from the charred, collapsing gate poles. The camp is a mess of trampled straw and spilled cooking pots, and the horses are kicking wildly at the rails against the back rock. Behind them, half-dragged from under a tarp, sits an iron-bound strongbox.
? not sr_fire_used: The camp is a mess of trampled straw and spilled cooking pots, and the horses are kicking at the rails of the pen against the back rock. Behind them, half-dragged from under a tarp, sits an iron-bound strongbox.

A big man drops a leather bridle beside the box and steps forward with four others behind him: three on foot with spear, mace, and sword, and a bowman posted along the rails. They were trying to saddle the mounts and break out while the gate held, and now the way out is full of your people. He's got a shaved head, a short grey beard, and a long shiny burn down the inside of his left forearm. There's a raven painted on the shoulder of his brigandine. He draws a soldier's longsword and holds it low, the way you'd hold it if you'd done this a thousand times.
set met_dunstan_penrose

"I know you," he says. "You were one of the new ones." He looks at Ros. "And you, Hay. He sent you after me."

"You knew he would," Ros says.

- once if not sr_penrose_heard: "Before we do this, tell me why." -> penrose_talk
- Fight him. -> fight4

# penrose_talk
set sr_penrose_heard
"Before we do this," you say, "tell me why. Twenty years with the company, and you threw it all away."

Penrose looks at you for a moment, as if he's deciding whether you're worth the breath.

"I've buried thirty-one people for this company," he says. "Redfort, the Marches, half a dozen muddy ditches I can't even remember the names of. Not one of them ever got paid what they were promised, and the ones who lived got paid late. The Scales count every copper twice before they part with it, and Vane signs whatever they put in front of him." He nods at the box beside his boots. "That's the closest I was ever going to get to back pay. I'm not going to cry about the drivers. They shouldn't have reached for their crossbows."

"Nice speech," you say. "Doesn't make those drivers any less dead."

"No." He lifts the sword. "It doesn't."

-> fight4

# fight4
[b]◈ THE CAMP[/b]

*( Enemies: Penrose swordsman 32 HP AC 15 pos 4 multiattack feint leader and nonlethal slot 1 -- yields at 0 HP ending the fight; hard core -- spearman 16 HP AC 14 pos 4, maceman 17 HP AC 14 pos 4, swordsman 16 HP AC 14 pos 4, archer 14 HP AC 13 pos 5. Allies: Ros and soldiers still standing. Fixed terrain: pos 4 overturned cart and rails cover cap 2, pos 5 horse pen cover cap 2, pos 6 cook fire or smoldering logs fire cap 1. Open sky. No flee. Lethal fight, combat_player_can_die true. )*

=== Fight Penrose and his last four… -> Win: good | You die (game over): start

# good
[b]◈ THE CAMP[/b]

Penrose goes down on one knee, and the longsword hits the straw. He stays there, breathing hard, with blood running into his beard. "Enough," he says. "Enough. I surrender."

The rest of his men throw their weapons down beside his.

Ros ties his wrists herself, pulling the knots tight. She doesn't say anything to him at all.

The strongbox sits half-pulled from its tarp beside the rails. The lock is broken, but most of the money is still there.
? sr_fire_used: Ros leads the smoke-spooked horses clear of the scorched gate poles and checks them against the wagon master's letter. They're all there.
? not sr_fire_used: Ros counts the horses and checks them against the wagon master's letter. They're all there.

? sr_called_out: Ned and the three who walked out sit together on the shale, waiting, as you bring Penrose down the gully. None of them look at him.
? not sr_called_out: Ned watches them bring Penrose down the gully and doesn't look up.

=== Go back down to Whitefold, and on to Port Valen…
-> report_good

# report_good
set sr_ending = taken
[b]◈ THE CONTRACT OFFICE[/b]

*(Any day after, by day, from a button in the compound.)*

Ros's report lies open on the desk in front of Vane, the pages already read.

"Penrose is in the cellar below us," he says. "He'll hang in the yard tomorrow morning, with the whole company standing there to watch. The waverers who gave up will take a flogging and keep their spots on the roll. Penrose's loyalists who threw down their weapons go out the gate with no pay, and they can count themselves lucky." He puts a hand on a small leather bag. "The strongbox goes back to the Scales this afternoon. I'll carry it up the hill myself."

? ros_down_two: "Two of Ros's squad came back on their feet. The other two will mend." He looks at you. "Could've been worse. Not by much."
? ros_down_one and not ros_down_two: "Ros brought the whole squad back alive. One of them's going to be wearing a sling for a month."
? not ros_down_one: "Ros brought the whole squad back without a scratch worth writing down. She says that was your doing."

He pushes the bag across the desk to you. "Fifteen silver marks." Then he sets a sword in a plain scabbard down beside it. "And this. His. Ros filed the raven off the hilt. Nobody here wants it."

*(+15 silver marks. Longsword +1 (longsword_plus1). Heroic Inspiration if none of Ros's people went down. Counts toward levelling up.)*

"You could have kept the sword yourself," you say.

"I could," he says, pulling the next dispatch toward him. "And every time I saw it, I'd think about him. Take it."

[b]End of the draft: Penrose taken.[/b]

- Start again. -> start
```

## Notes for review

- **Penrose's thirty-one dead** is a number of my own, for his speech. Redfort is in his list because Varren's Redfort story is the company's worst siege.
- **The three waverers in the camp** are named only in Ned's shout (Hal, Mags, Tobin), so the player hears the names and nothing later uses them.
- **Perrin Holt sells the lamp oil** at the White Ram. The game's `lamp_oil` item already exists. Lime from the kilns was in the premise; I dropped it because lime doesn't burn.
