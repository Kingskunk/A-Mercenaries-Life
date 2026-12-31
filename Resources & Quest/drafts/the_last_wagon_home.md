# The Last Wagon Home · Playable draft

[Play from the beginning](/draft#file=drafts/the_last_wagon_home.md) · [Story board](/boards#the_last_wagon_home/entry) · [Outline](../quests/the_last_wagon_home.md)

## Playing Barolo III

Choose your history with Margot. Start on the Vineyard Roads outside Durnell Yard, at least three campaign days after the successful return morning in *The False Mark*. Both victories qualify. Check for a working day, people about and 08:00 through 13:59 after the ten-minute walk from Barolo via `ba_vr`. No yard entry or extra walk is required. Passing Margot leaves the normal roads menu available. Only a fresh walk from Barolo can offer the scene again. After refusal, the news button previews a later visit to the village.

Pick the result of each roll. For a first run you can leave the panel alone. For another run, use **Start again** and change the following settings.

- Set `weather` to Rain, Storm, Sleet, Snow, Blizzard, Fog or Overcast. For recent rain set `ground_state` to wet or sodden. Change either during the trip to see the return in different weather.
- Tick `has_hemp_rope`, `has_tool_kit` or `has_iron_crowbar` for equipment. Tick `has_healing_potion` and `has_althea_phial` independently to try either or both flasks.
- Set `animal_source` to active, free, ritual, slot, pact or scroll. Tick `known_mage_hand` for the cantrip. Set `cure_source` and `word_source` individually to slot, pact, free or scroll. Blank means unavailable. These are usable sources **at that choice**, after any earlier casting. Use the game's spell helper and current resources when implementing.
- The preview records decisions and shows costs. It has no live inventory, clock, dice or quest log. The search takes 30 minutes, 40 with the ritual or 45 on a miss. Securing the wagon and freeing Ewart each take 30 minutes or 45 on a miss. The trip home takes 45. The optional meal adds 30 and restores Hunger (`Fed`, no HP heal, Temp HP or buff). Even the latest meal ends by 17:29.
- `ba_lw_ending` records Ewart's decision. Only a paid return sets `ba_lw_finished`. The short-lived flags in `ending_ignores` have already affected the rescue, the conversation or the timing. Only the kitchen visit can set `ba_lw_meal` and only the answer about dancing can change `ba_lw_dance`.

```play
let name = Rowan
let known_names = Margot, Durnell, Cellan, Hobart, Giles, Pym, Barolo
let stand_ins = animal_source, cure_source, word_source
let ending_ignores = ba_lw_early, ba_lw_steady, ba_lw_dog, ba_lw_grey, ba_lw_tie, ba_lw_cut, ba_lw_helped, ba_lw_miss, ba_lw_asked_praise, ba_lw_asked_job, ba_lw_asked_healer, ba_sc_ending, ba_fm_patron

# start
bg barolo_vineyard_roads day
[b]◈ THE VINEYARD ROADS[/b]

[b]The Last Wagon Home · Barolo III[/b]

The wagons got through in *The False Mark*. You can walk into Durnell Yard again. What happened when you first worked for Margot in the cellar?

- You caught the thieves and turned them in. -> turned_in
- You settled the matter quietly. -> quiet
- You took the bribe and Margot believed your story about the oak. -> oak
- You took the bribe and Margot caught you lying. -> caught
- The thieves escaped and you told Margot what happened. -> escaped

# turned_in
set ba_sc_ending = turned_in
-> cellan

# quiet
set ba_sc_ending = quiet_leverage
-> cellan

# oak
set ba_sc_ending = bribed
-> cellan

# caught
set ba_sc_ending = bribed_caught
-> hobart

# escaped
set ba_sc_ending = escaped
-> hobart

# cellan
set ba_fm_patron = durnell
-> cue

# hobart
set ba_fm_patron = hobart
-> cue

# cue
bg barolo_vineyard_roads day
set ba_lw_stage = 0
set ba_lw_ending = none
set ba_lw_dance = unknown
[b]◈ THE VINEYARD ROADS[/b]

Where the cart road turns off towards Durnell Yard, Margot Durnell stands watching the bend between the vines. A pale young human with sandy hair holds out a folded coat to her. She takes it without looking away from the road.

- Stop and ask Margot who she's waiting for. -> dog
- Walk on past Margot. -> pass

# pass
bg barolo_vineyard_roads day
You pass Margot and follow the lane between the vines.

# dog
bg barolo_vineyard_roads day
"Expecting someone, Margot?"

"Ewart Renshaw. We sent three wagons up to the vineyard with empty casks for wine we'd bought. He was the last to leave. The other two got back a good hour ago. Both drivers swore he was right behind them."

An old dog with a striped brown coat and a white muzzle comes running round the bend. He brushes past your knees and plants both front paws against Margot's skirt.

"Brindle? Where's Ewart?"

He drops down and runs back along the lane between the vines. Just before the bend he turns onto a narrow track between two banks of chalk. He stops there, one ear folded forward, looking back at her.

"He rides up beside Ewart," Margot tells you. "I've seen him sit through a whole unloading just to make sure nobody gets his seat."

"Looks like he wants us to follow him. Where does that track go?"

"Through the old quarry. One of the growers warned me the ground was giving way up there. I told all three of them to come home the long way."

-> dispatch

# dispatch
bg barolo_vineyard_roads day
Another human, this one with copper skin and cropped black hair, comes down the cart road from Durnell Yard carrying a coil of rope and a shuttered lantern. Margot takes both and hands him the coat.

"Put the pony to the light cart. Take blankets, spare timber, a saw and a harness. Go round the long way. You'll come out at the other end of the quarry."

"What if we meet him on the road?" the sandy-haired man asks.

"One of you bring him straight home. The other come find me."

The two men hurry back towards the yard. Margot slips the rope over her shoulder.

-> offer

# offer
bg barolo_vineyard_roads day
? ba_fm_patron = hobart and ba_sc_ending = bribed_caught: "I caught you lying to me once, ${name}. I need to know I can trust you out there. Can I?"

"If he's hurt, I need someone down there with me. I'll pay you five silver marks to bring him home alive. Will you come?"

- Go with Margot for five silver marks. [2 hr 15 min to 3 hr] -> accept
- Decline so she can take one of the men instead. -> decline

# decline
bg barolo_vineyard_roads day
set ba_lw_declined
"I can't go with you. Call one of those two back while he can still hear you."

Margot calls after them. The sandy-haired man comes running back, and she puts the lantern in his hand.

"Come with me. He can manage the cart on his own."

Brindle leads them up the quarry track. The other man heads back to the yard to hitch the pony to the cart.

=== Preview a return to Barolo at least three hours later… -> news

# news
bg barolo day
[b]◈ BAROLO[/b]
set ba_lw_ending = teaching
set ba_lw_news
set ba_lw_stage = 5

The sandy-haired man spots you by the arch. He has a bundle of folded blankets under one arm.

"We got Ewart home. I thought you'd want to know."

"Was he up at the quarry?"

"Under his wagon. We had to saw through the axle to get his foot out. Brought him back in the pony cart."

"How's he doing?"

"He's had enough of driving. Margot's going to pay him to teach us in the yard once he's up to it."

He shifts the blankets to his other arm and heads up the lane.

# accept
bg barolo_vineyard_roads day
set ba_lw_stage = 1
set ba_lw_search_minutes = 30
? ba_sc_ending = bribed_caught: "You have my word. I'll come. Give me the lantern. You'll want both hands for those mules."
? ba_sc_ending != bribed_caught: "I'll come. Give me the lantern. You'll want both hands for those mules."

Margot passes it over. "Mind the grey. She kicks if you come up behind her."

"I'll make a point of introducing myself at the other end."

=== Follow Brindle up the quarry track… -> walk

# walk
bg barolo_quarry_track day
[b]◈ THE QUARRY TRACK[/b]

Brindle trots ahead between the vines. Every few yards he turns to make sure you're still coming.

? weather = rain or weather = storm: Rain rattles on the lantern. White water runs down the middle of the track.
? weather = snow or weather = blizzard: Snow blows across the vines. You can follow the dog's prints up the slope.
? weather = sleet: Sleet stings your cheeks. Slush fills the hollows between the stones.
? weather = fog: Fog hides the hill above you. Drops fall from the vines as you pass.
? weather = overcast: Low cloud hangs over the vineyard.
? !weather or weather = clear: The sun's on your back as you climb.
? ground_state = wet and (weather = clear or !weather or weather = overcast or weather = fog): The chalk is still slick from the rain.
? ground_state = sodden and (weather = clear or !weather or weather = overcast or weather = fog): Your heels sink into the soft ground at the edge of the track.

"Does Ewart know this road well?" you ask.

"He taught me to drive on it. I used to stand on his boots so I could see over the front. He'd put the reins in my hands and close his round them."

"Must've taken some nerve, letting you drive a pair of mules when you were that small."

"He could stop them with a word." She shifts the coil on her shoulder. "I wish I'd let him finish what he was saying this morning."

"You two had a fight?"

"I asked him to teach one of the lads to drive. He wanted to know what I'd do with him once the lad could manage on his own."

"And you had three wagons to get out."

"I told him we'd talk about it when he got back."

-> fork

# fork
bg barolo_quarry_track day
The track divides round a mound of white rubble. Brindle runs a little way down the lower path, doubles back and noses at a gap under a broken stone trough.

Three knocks come from somewhere beyond the mound. Two close together, then a third.

Wheels have cut grooves in both paths. Between them a line of footholds leads up the chalk face. Brindle's got his head under the trough already.

- Follow the wheel marks past the fork. [Survival or Investigation DC 12] -> Pass: tracks | Miss: tracks_miss
- Climb up for a better look. [Athletics or Acrobatics DC 12] -> Pass: climb | Miss: climb_miss
- Call out and listen for a reply. [Perception DC 11] -> Pass: listen | Miss: listen_miss
- if animal_source = active: Ask Brindle where he left Ewart. [Speak with Animals, already active] -> brindle
- if animal_source = free: Ask Brindle where he left Ewart. [Speak with Animals, free] -> brindle
- if animal_source = ritual: Ask Brindle where he left Ewart. [Speak with Animals, ritual, +10 min] -> ritual
- if animal_source = slot: Ask Brindle where he left Ewart. [Speak with Animals, 1 spell slot] -> brindle
- if animal_source = pact: Ask Brindle where he left Ewart. [Speak with Animals, 1 pact slot] -> brindle
- if animal_source = scroll: Ask Brindle where he left Ewart. [Speak with Animals, 1 scroll] -> brindle

# tracks
You follow the grooves up to the bend in the higher path. One cuts across a patch of bare chalk. There's a fresh white scrape where the rim struck stone.

"How far apart are the wheels on his wagon?"

Margot measures the distance with a stride. "About that far."

-> early

# tracks_miss
You follow the deepest grooves down the lower path. They end at a pile of cut stone. Grass has grown up between the blocks.

"Those have been here since I was a girl," Margot says. You retrace your steps to the fork.

-> detour

# climb
You hand Margot the lantern and climb the cut. From the top you can see a pair of long grey ears flicking back and forth under a low arch of chalk.

"I can see a mule! Take the upper path. I'll meet you at the bend."

You climb down the way you came and catch up with Margot at the bend. She hands you back the lantern.

-> early

# climb_miss
You pass Margot the lantern and start up the cut. Your foot slips. A shelf of chalk slides out from under you, and you scramble down ahead of it.

"That's as far as I'm going up there." You take the lantern back.

-> detour

# listen
// The two knocks establish a direction, not the driver's identity.
You cup a hand to your mouth. "If you can hear me, hit it twice!"

Two sharp knocks come back from your right.

"Someone heard me, Margot. Up this way."

-> early

# listen_miss
You call over the mound. "If you can hear me, hit it twice!"

The sound comes back at you from both walls. You hear a knock somewhere in the middle of it. You turn left just as Margot points right.

-> detour

# ritual
set ba_lw_search_minutes = 40
You kneel by the trough. Margot watches the two paths while you take the ten minutes you need for the ritual.

-> brindle

# brindle
set ba_lw_dog
? animal_source = scroll: You read the spell from the scroll. The writing fades as you finish.
? animal_source = slot or animal_source = pact or animal_source = free: You cast Speak with Animals and crouch beside the trough.

"Brindle, wait. Where were the mules when you left Ewart?"

He pulls his head out and turns towards the higher path. "Up there. Under the stone. He was down by the big wheel. He told me to go."

"He saw Ewart down by a wheel," you tell Margot. "We want the upper path."

-> early

# early
bg barolo_quarry_track day
set ba_lw_early
? !ba_lw_dog: You look back towards the trough. Brindle's already squeezed through the gap.
? ba_lw_dog: Brindle wriggles through the gap under the trough.

You and Margot follow the upper path round the mound.

=== Approach the chalk arch… -> arrival

# detour
bg barolo_quarry_track day
unset ba_lw_early
set ba_lw_search_minutes = 45
Brindle's squeezed through the gap beneath the trough. You'd have trouble getting an arm in there.

You and Margot go all the way round the foot of the hill before you find a way up. It costs you a quarter of an hour.

=== Follow the track round the last bend… -> arrival

# arrival
bg barolo_quarry_arch day
[b]◈ THE CHALK ARCH[/b]

Two mules stand side by side beneath a shelf of chalk. An empty wagon leans hard to the left behind them. The grey twists round to look at it. As her harness pulls tight, the high side lifts another inch.

? weather = rain or weather = storm or weather = sleet: You can hear the rain hitting the leaves at the far end of the arch.
? weather = snow or weather = blizzard or weather = fog: A pale blur of light marks the far end of the arch.
? !weather or weather = clear or weather = overcast: Through the far opening you can see the road bending away between the vines.

Brindle comes out from under the wagon to meet you.

"Ewart!" Margot calls.

? !ba_lw_early: She waits, then calls again, louder this time.

? ba_lw_early: "Get the grey loose first!" a man calls back. "My foot's under the axle."
? !ba_lw_early: "Get the grey loose first!" You hear him dragging in a breath. "My foot's under the axle."

"All right, Ewart. We're coming."

-> team

# team
bg barolo_quarry_arch day
set ba_lw_stage = 2
set ba_lw_team_minutes = 30
You hold the lantern while Margot lights it, then hang it beside the driver's seat. There's a rope wound round the back of the seat. She hands you the coil she brought from the yard and goes to the grey's head.

"I can get them both out. Can you stop the wagon rolling when I do?"

You look along the high side. The brake's on, but the right rear wheel has slid a hand's breadth through the gravel. The front wheels are on flat stone. Behind the wagon a pillar of chalk stands just clear of the roof. It's broad at the base and narrow at the top.

"See that long piece of oak sticking out by the low wheel?" Margot asks. "We'll need it to lift the axle. There should be two wooden blocks hanging off the side."

One's caught by its loop above a gap on the left. You can see it swinging just out of reach.

? ba_lw_early: You get the other block under the right wheel before the grey pulls again. It holds for a few seconds, then starts to slide.
? !ba_lw_early: You grab the other block by its loop just as the grey pulls again. The wheel inches forward.

You lay Margot's coil down at your feet. There's a pile of flat stones within reach.

- Brace the wheel while Margot frees the mules. [Athletics DC @{ba_lw_early 12|14}] -> Pass: brace | Miss: brace_fail
- Tie the wagon to the pillar. [Sleight of Hand or Survival DC @{ba_lw_early 12|14}@{has_hemp_rope , advantage|}] -> Pass: tie | Miss: tie_fail
- Settle the grey while Margot blocks the wheels. [Animal Handling DC @{ba_lw_early 12|14}] -> Pass: grey | Miss: grey_fail
- if known_mage_hand: Float the hanging block across to the right wheel. [Mage Hand, cantrip] -> hand

# brace
set ba_lw_steady
-> shoulder

# brace_fail
unset ba_lw_steady
set ba_lw_team_minutes = 45
-> shoulder

# shoulder
bg barolo_quarry_arch day
"I'll hold it here. Get a stone in behind the wheel."

? !ba_lw_early: You drop the block in front of the wheel.
You put your shoulder against the side of the wagon and drive the block tight with your heel.

? ba_lw_steady: Margot slips a flat stone behind the wheel. You stay there until she's wedged another against the front.
? !ba_lw_steady: The wheel grinds up over the block. You snatch your foot back.

-> secured

# tie
set ba_lw_steady
-> pillar

# tie_fail
unset ba_lw_steady
set ba_lw_team_minutes = 45
-> pillar

# pillar
bg barolo_quarry_arch day
set ba_lw_tie
? !ba_lw_early: You push the block up against the wheel with your foot.

You tie one end of Margot's rope to the back of the wagon and take the other round the pillar.
? has_hemp_rope: You add your own hemp rope alongside it. The second line takes some of the strain as you pull the first tight.

? ba_lw_steady: The wagon rolls an inch and stops. You hold the tension while Margot wedges stones on both sides of the wheel.
? !ba_lw_steady and !has_hemp_rope: The rope slides up the narrowing stone and slips over the top. The wagon lurches forward.
? !ba_lw_steady and has_hemp_rope: Both loops slide up the narrowing stone. One slips over the top, then the other. The wagon lurches forward.

-> secured

# grey
set ba_lw_steady
-> soothe

# grey_fail
unset ba_lw_steady
set ba_lw_team_minutes = 45
-> soothe

# soothe
bg barolo_quarry_arch day
set ba_lw_grey
"Let me take her. You see to the wheels."

? !ba_lw_early: You leave the block snug against the wheel.

You come up to the grey's shoulder and let her smell your hand. You take hold of her halter just below the jaw.

? ba_lw_steady: "Easy, girl." You bring her head round until she's facing the same way as her partner. The straps go slack. Margot blocks the wheel front and back with stones.
? !ba_lw_steady: She backs into her partner. The other mule lunges forward, pulling the wagon with him.

-> secured

# hand
bg barolo_quarry_arch day
set ba_lw_steady
? !ba_lw_early: You push the block against the front of the wheel.

You cast Mage Hand. A pale hand reaches across the gap, lifts the other block free by its loop and floats it over to you. You guide it down behind the right wheel and hammer it tight with a stone.

Margot backs up both blocks with stones. "That'll hold."

-> secured

# secured
bg barolo_quarry_arch day
? !ba_lw_steady: Margot grabs the free end of the oak bar and jams it under the rolling wheel. The oak splits with a crack. The wagon stops.

? !ba_lw_steady: Together you pack stones tight on both sides of the wheel before you pull the splintered wood away.
? ba_lw_tie and has_hemp_rope: Once the stones are taking the weight, you untie both ropes. You stow yours and leave Margot's on the seat.
? ba_lw_tie and !has_hemp_rope: Once the stones are taking the weight, you untie Margot's rope and lay it on the seat.
? !ba_lw_tie: You hang Margot's coil beside the rope on the seat.

? ba_lw_grey: You hold the grey while Margot unfastens the harness. Then you pass her the halter.
? !ba_lw_grey: Margot unfastens the harness and takes a halter in each hand.

She leads the pair out the way you came in and ties them at the old watering rail. "Brindle, come here. Stay."

The dog settles at her feet. When she comes back for the blanket under the seat, he stays by the rail. You take down the lantern.

=== Bring the light round to Ewart… -> ewart

# ewart
bg barolo_quarry_arch day
[b]◈ THE CHALK ARCH[/b]
set ba_lw_stage = 3
set met_ewart_renshaw
An older human with deep brown skin and close grey curls lies on his side between the left rear wheel and the wall. He's got his belt wound round one fist. The brass buckle fits the little dents in the wooden rim.

Margot kneels beside him. "Ewart, this is ${name}. We came up together."

He looks past you at Margot. "Did the grey hurt you?"

"She's outside stripping the leaves off a bush." Margot touches the toe of his boot. "How much can you move your foot?"

"I can feel you doing that. That's about all."

? !ba_lw_steady: He drops the buckle twice trying to put his belt back on. Margot takes it. "I'll see to that. Just lie still for me."
? ba_lw_steady: He unwinds the belt and hands it to Margot.

You set the lantern out of the way. She lays his belt beside it and unrolls the blanket along his back.

"I can see where the wheel went in," you say. "How'd your foot get under there?"

"Wheel went through the drain cover. I got down to lift the axle with the bar. Then the edge broke under me. The bar slipped and the axle came down on my boot."

A row of loose stones runs under his heel. You can see a strip of solid stone beside the break.

"I thought I'd have those two back in their stalls before the lads got home," Ewart admits.

"You can tell me how close you came on the way back." Margot draws a couple of spare planks off the wagon. "What do you need me to do?"

? ba_lw_steady: You pull the oak bar clear. Rest it on that strip of stone and you can lift the axle several inches.
? !ba_lw_steady: You pick out a plank to replace the split bar. It's shorter, so you'll have less room to work.

Margot lays her knife and a few short blocks of wood beside you.

-> aid

# aid
bg barolo_quarry_arch day
? has_healing_potion or has_althea_phial or cure_source or word_source: [i]One remedy gives advantage on the roll to free Ewart.[/i]
? has_iron_crowbar and (has_healing_potion or has_althea_phial or cure_source or word_source): [i]Your Iron Prybar already gives advantage on Athletics. Healing can help with Investigation or Medicine.[/i]

- if has_healing_potion: Give Ewart a Healing Potion. [Spend 1 potion] -> flasks
- if has_althea_phial: Offer Ewart Saint Althea's Water. [Spend 1 flask] -> althea
- if cure_source = slot: Cast Cure Wounds. [1 spell slot] -> magic
- if cure_source = pact: Cast Cure Wounds. [1 pact slot] -> magic
- if cure_source = scroll: Cast Cure Wounds. [1 scroll] -> magic
- if cure_source = free: Cast Cure Wounds. [Free] -> magic
- if word_source = slot: Cast Healing Word. [1 spell slot] -> word
- if word_source = pact: Cast Healing Word. [1 pact slot] -> word
- if word_source = scroll: Cast Healing Word. [1 scroll] -> word
- if word_source = free: Cast Healing Word. [Free] -> word
- if has_healing_potion or has_althea_phial or cure_source or word_source: Get straight to work. -> noaid

-> noaid

# flasks
bg barolo_quarry_arch day
set ba_lw_aid = healing_potion
You pull the cork from a vial of red liquid. "Drink this before we try to move you."

You help Ewart raise his head. He drains the vial and hands it back.

-> eased

# althea
bg barolo_quarry_arch day
set ba_lw_aid = althea_phial
"I've got some of Saint Althea's water. Want it?"

"I could use some of that." Ewart holds out his hand. You break the wax on the clay flask and help him drink.

-> eased

# magic
bg barolo_quarry_arch day
set ba_lw_aid = cure_wounds
"Let me see to your foot first."

Ewart nods.
? cure_source = scroll: You read Cure Wounds from the scroll with one hand on his ankle. The last line fades from the page.
? cure_source != scroll: You kneel beside him and lay a hand on his ankle as you cast Cure Wounds.

-> eased

# word
bg barolo_quarry_arch day
set ba_lw_aid = healing_word
? word_source = scroll: You unroll the scroll and speak the healing word aloud. The ink fades as Ewart unclenches his jaw.
? word_source != scroll: You call out the healing word over the creak of the wagon. Ewart unclenches his jaw.

-> eased

# eased
set ba_lw_helped
? ba_lw_aid = althea_phial: He hands the empty flask back to you.

Ewart draws a long breath. "That helps. I can hold still now."

-> lift

# noaid
bg barolo_quarry_arch day
set ba_lw_aid = none
"We'll take the weight off your foot first. Tell me if you feel the wheel move."

-> lift

# lift
bg barolo_quarry_arch day
The axle runs between the rear wheels, pinning Ewart's foot to the stones. Margot slips the @{ba_lw_steady oak bar|short plank} under it. "When I say lift, we get a block in beside his boot. Once it's holding, we can try for a second."

You can take the weight yourself, make room under his heel by shifting a stone, or cut the laces and help him slip out of the boot.

- if has_iron_crowbar or ba_lw_helped: Take the weight yourself. [Athletics DC @{ba_lw_steady 13|15}, advantage] -> Pass: weight | Miss: weight_fail
- if !has_iron_crowbar and !ba_lw_helped: Take the weight yourself. [Athletics DC @{ba_lw_steady 13|15}] -> Pass: weight | Miss: weight_fail
- Open the drain under his heel. [Investigation DC @{ba_lw_steady 13|15}@{has_tool_kit , +1 Repair Kit|}@{ba_lw_helped , advantage|}] -> Pass: joint | Miss: joint_fail
- Help him slip out of the boot. [Medicine DC @{ba_lw_steady 13|15}@{ba_lw_helped , advantage|}] -> Pass: laces | Miss: laces_fail

# weight
unset ba_lw_miss
-> bear_down

# weight_fail
set ba_lw_miss
-> bear_down

# bear_down
bg barolo_quarry_arch day
"I'll lift. Get a block under it as soon as there's room."

You brace the @{ba_lw_steady bar|plank} against the lip of the drain.
? has_iron_crowbar: You use your prybar to work the end farther under the axle, then put it away.

"Lift!" Margot calls.

You bear down with both hands. She slides the first block in beside Ewart's boot.

? !ba_lw_miss: "A little higher. There!" She gets the second one in. You ease the weight onto it, and Ewart pulls his foot clear.
? ba_lw_miss: The stone under the @{ba_lw_steady bar|plank} sinks into the chalk. Margot pulls her hand back before she can fit the second block.

-> result

# joint
unset ba_lw_miss
-> stone

# joint_fail
set ba_lw_miss
-> stone

# stone
bg barolo_quarry_arch day
"There's room below him. Hold the axle up while I work this stone loose."

"I'll lift on three," Margot tells Ewart. "When you feel the weight come off, try turning your foot towards him."

She counts him in and bears down on the @{ba_lw_steady long oak bar|short plank}. You slide a block under the axle.
? has_tool_kit: You take a narrow chisel from your repair kit and trace the joint below his heel with the tip.
? !has_tool_kit: You run a finger along the joint below his heel until you find a place to get a grip.

? !ba_lw_miss: The stone rocks towards you. You work it free, and Ewart turns his heel down into the gap and draws his foot out.
? ba_lw_miss: The joint's barely a finger deep. A piece comes off in your hand, leaving the rest flush with the wall.

-> result

# laces
unset ba_lw_miss
-> boot

# laces_fail
set ba_lw_miss
-> boot

# boot
bg barolo_quarry_arch day
set ba_lw_cut
"Ewart, I'm going to cut the laces. Tell me when you can move your heel."

You borrow Margot's knife, cut through the laces and give it back. She slips it into her belt.

"Ready? I'll lift on three."

On her count she bears down on the @{ba_lw_steady oak bar|short plank}. You wedge a block under the axle and cradle his calf against your arm.

? !ba_lw_miss: "I can move it now." He draws his knee up slowly while you hold the boot by the heel. His foot slips out into your hand.
? ba_lw_miss: The leather's folded under his heel. He cries out the moment you try to ease it back. You stop.

-> result

# result
bg barolo_quarry_arch day
? !ba_lw_miss: You and Margot help Ewart roll onto the blanket. He wiggles his toes, watching them the whole time.
? !ba_lw_miss and ba_lw_cut: You pull the empty boot out from under the axle and lay it beside his belt.

? ba_lw_miss: The axle settles on the block. Ewart grabs your wrist. "Please. Don't move it again."

? ba_lw_miss: "We won't." You sit down beside him. "We'll find another way."

=== if ba_lw_miss: Wait with Ewart… -> teaching
-> driving

# driving
bg barolo_quarry_arch day
set ba_lw_ending = driving
set ba_lw_lift_minutes = 30
"Think you can stand?" you ask.

"I can move my toes. I don't want to try standing yet." He reaches for Margot's sleeve. "Will you tell those lads I'll take the first one out with me when I'm fit?"

"You can tell them yourself. They're on their way here."

"I'd like to start with the long way round."

You hear wheels on gravel. The two men from the yard come round the bend with the pony cart. Ewart raises a hand to them from the blanket.

-> carry

# teaching
set ba_lw_lift_minutes = 45
bg barolo_quarry_arch day
[b]◈ THE CHALK ARCH[/b]
set ba_lw_ending = teaching
You stay beside Ewart until you hear wheels on gravel at the far end of the arch. Margot runs out to meet the pony cart.

"Bring the saw! We need to cut him out."

The man with cropped hair braces the wagon with a length of timber. The sandy-haired man kneels beside him and sets the saw against the axle just past Ewart's boot.

You and Margot hold Ewart steady. With every stroke his grip tightens on your wrist. Then the saw cuts through and the two men lift the short end off his foot.

? ba_lw_cut: You ease the boot off, lay it beside his belt and help him onto the blanket.
? !ba_lw_cut: You leave the boot on and help him onto the blanket.

"Margot? When I asked what you'd do with me, you never answered."

"I thought you'd take one of the lads out with you. He could drive part of the way."

"I can't go back out on that road. I've been lying here thinking about doing it all again, and I can't."

She kneels beside him. "Would you teach them in the yard? How to back up to the barn, get a pair through the gate without scraping the sides. I'd pay you the same."

"Even in winter?"

"Even in winter."

Ewart looks over at the two men. "I'll teach them. We can start at the gate."

-> carry

# carry
bg barolo_quarry_arch day
The sandy-haired man spreads a second blanket in the cart. Ewart looks down at his foot.

- Ask Ewart how to make the ride easier on him. -> cushion
- Offer to bring Brindle along for the ride. -> company

# cushion
bg barolo_quarry_arch day
"Anything we can do to make the ride easier on you?"

"Roll up the end of that blanket for me, would you? If I can get my foot up a bit, I think I'll be all right."

You roll up the end of the spare blanket and tuck it against the side of the cart.

-> load

# company
bg barolo_quarry_arch day
"Shall I fetch your passenger? I hear he's particular about his seat."

"Call him once he can see me. Otherwise he'll go looking under the wagon again."

-> load

# load
bg barolo_quarry_arch day
set ba_lw_stage = 4
set ba_lw_return_minutes = 45
set ba_lw_meal_minutes = 0
Each of you takes a corner of Ewart's blanket. Together you carry him out to the cart.

"Brindle!" you call.

The dog races through the arch and scrambles up beside Ewart before you've raised the tailboard.

? ba_lw_cut: You tuck the cut boot and his belt in beside him.
? !ba_lw_cut: You pass him his belt.
? !ba_lw_cut: Margot slips her knife into its sheath.

The two men use the ropes from the driver's seat to close off both ends of the arch. They hang the lantern on the cart and stow the spare harness under the seat.

? ba_lw_ending = driving: "We'll come back for the wagon once they've fixed that drain," Margot tells them.
? ba_lw_ending = teaching: "Leave the wagon on the blocks," Margot tells them. "We'll come back for the timber."

She climbs in beside Ewart. The sandy-haired man takes the reins and the other leads the mules. You walk alongside the cart on the long road back to Barolo.

? weather = rain or weather = storm: Rain beats on the leaves. The pony splashes through a stream of muddy water at the bottom of the hill.
? weather = snow or weather = blizzard: Snow drifts across the road, filling the tracks behind the cart.
? weather = sleet: Sleet ticks against the tailboard. The pony picks its way through the slush.
? weather = fog: The vine rows fade into fog halfway up the hill.
? weather = overcast: Under the low cloud you can see the pale roofs of Barolo ahead.
? !weather or weather = clear: Sunlight slips between the vines as you walk.
? ground_state = wet and (weather = clear or !weather or weather = overcast or weather = fog): The road's still wet from the rain. Your soles pick up a fresh coat of chalk.
? ground_state = sodden and (weather = clear or !weather or weather = overcast or weather = fog): The cart wheels sink into the mud on the bends.

Halfway home Ewart taps the driver's elbow. "Give him a bit more rein going uphill."

The lad does. Margot catches your eye over the side of the cart.

=== Walk with the cart into Durnell Yard… -> pay

# pay
bg barolo_durnell_yard day
[b]◈ DURNELL YARD[/b]
set ba_lw_stage = 5
set ba_lw_finished
set ba_lw_reward_claimed
The man leading the mules calls ahead to the guard at the gate. "Fetch the healer! Ewart's hurt his foot."

You help carry Ewart into a room just off the yard. The sandy-haired man stays with him and Brindle. His friend takes the pony and both mules to the stable.

By the time the guard's back at his post, the healer's inside with Ewart. Margot comes out to join you by the trough and counts five silver marks into your hand.

[b]Received 5 Silver Marks.[/b]

"All the way up that hill I could hear him asking me what I'd do with him once the lad took his place." She closes her purse. "I sent him off this morning thinking he was out of a job."

"Does he still think that?"

"I asked him just now. He wants to know which lad I'm giving him."

-> pay_talk

# pay_talk
bg barolo_durnell_yard day
- if !ba_lw_asked_praise: Give Margot credit for handling the grey. -> praise
- if !ba_lw_asked_job: Ask what she meant to tell Ewart this morning. -> job
- if !ba_lw_asked_healer: Ask how Ewart's doing. -> healer
- if !ba_lw_asked_praise or !ba_lw_asked_job or !ba_lw_asked_healer: Leave her to see to the yard. -> invite

-> invite

# praise
bg barolo_durnell_yard day
set ba_lw_asked_praise
? ba_lw_grey: "I'm glad you warned me about that grey. How'd you get so good with her?"
? !ba_lw_grey: "I'm glad you were there. I'd still be trying to get the harness off that grey."

"Ewart had me lead her to water every day for a month before he'd let me put a harness on her. The first week I had to walk the other mule down there too."

-> pay_talk

# job
bg barolo_durnell_yard day
set ba_lw_asked_job
"You had something in mind for him this morning. What were you going to tell him?"

"That I'd like him to have a day off once in a while. I thought he'd be pleased."

? ba_lw_ending = teaching: She glances back at the door. "I'm glad he asked about the pay. I'd never have guessed he was worried about getting through the winter."

-> pay_talk

# healer
bg barolo_durnell_yard day
set ba_lw_asked_healer
"I saw the healer go in. How's he doing?"

"They're seeing to his foot. He asked for something to eat and a bowl for the dog. I'll take that as a good sign."

-> pay_talk

# invite
bg barolo_durnell_yard day
Margot rubs a patch of chalk off her wrist. "Have you eaten? I haven't. Come up to the house if you've got time. There's a basin in the kitchen and I can find us something to eat."

- Join Margot for a meal at Durnell House. [30 min] -> house
- Take your leave. -> leave

# leave
bg barolo_vineyard_roads day
[b]◈ THE VINEYARD ROADS[/b]

"I'd better go. Tell Ewart I hope he's feeling better soon."

"I will. Thanks for coming with me, ${name}."

Margot walks you out to the lane. She turns back at the gate as you head down between the vines.

# house
bg barolo_durnell_kitchen day
[b]◈ DURNELL HOUSE[/b]

"I could do with a wash. Lead the way."

Margot takes you up the steps beside the wine barn. At the top, a paved court opens onto the vineyard lane. A wooden stair runs up the outside of the house.

"Those are my rooms up there." She points to a door at the top of the stair. "We're eating down here. I left a pot on the hob."

-> meal

# meal
set ba_lw_meal_minutes = 30
bg barolo_durnell_kitchen day
set ba_lw_meal
She takes you into a kitchen with a long table worn pale at both ends. A child's leather driving gloves hang from the lowest hook beside the hearth.

You wash the chalk off your hands at the basin. Margot dishes up a thick stew of beans and onions and sets half a loaf between you.

[b][Meal Eaten: Hunger restored (Fed)][/b]

-> meal_talk

# meal_talk
bg barolo_durnell_kitchen day
- if !ba_lw_knows_gloves: Ask about the little gloves. -> gloves
- if ba_lw_dance = unknown: Ask how she spends a day off. -> dance
- Thank her for inviting you in. -> bread
- if ba_lw_knows_gloves and ba_lw_dance != unknown: Finish your stew and let her see to Ewart. -> home

# gloves
bg barolo_durnell_kitchen day
set ba_lw_knows_gloves
You point your spoon at the gloves. "Who drives in those?"

"I did. Ewart cut them down from a pair of his. He left the fingers too long the first time and I got one caught in the buckle."

"You must've been tiny. How old were you?"

"Eight. Father said I could ride up front if I sat still and kept my hands in my lap."

"How far did you get?"

"As far as the gate."

-> meal_talk

# dance
bg barolo_durnell_kitchen day
"I've seen you run the yard. What do you do when you get a day to yourself?"

"I go dancing, if I can find anyone to go with. There's usually somebody playing at the Red Stave by the time we've eaten."

"So if I wanted to see you show off, that's where I'd go?"

"Depends who's leading. I'm better with someone I know." She tears off a piece of bread. "Do you dance, ${name}?"

- Tell her you enjoy dancing. -> enjoys
- Admit you could use a lesson. -> lesson
- Say you'd rather listen to the music. -> listens

# enjoys
bg barolo_durnell_kitchen day
set ba_lw_dance = enjoys
"With the right company, I do."

Margot smiles. "I like the ones where you change partners. You get to dance with everybody at least once."

-> meal_talk

# lesson
bg barolo_durnell_kitchen day
set ba_lw_dance = lesson
"I could use a lesson. If you're offering, wear stout shoes."

"Watch the other couples the first time through. That's how I learned."

-> meal_talk

# listens
bg barolo_durnell_kitchen day
set ba_lw_dance = listens
"I like the music. I prefer to keep my feet under the table."

"There's a good spot for that by the hearth at the Stave. You can see the whole floor from there."

-> meal_talk

# bread
bg barolo_durnell_kitchen day
"I'm glad you asked me in. It's good to sit down with you for a change."

"I nearly asked you to eat out in the yard. Then I thought if I sat on another barrel today my back would give out."

She reaches for the loaf. "Do you want the end?"

"Please. I've had my eye on it since you sat down."

She breaks it off and hands it across the table.

-> home

# home
bg barolo_durnell_kitchen day
You mop up the last of the stew with your bread. Margot fills a bowl for Ewart and covers it with a cloth.

"I'll take this down to him. Here, I'll show you the way out."

-> lane

# lane
bg barolo_vineyard_roads day
[b]◈ THE VINEYARD ROADS[/b]

Margot holds the bowl against her hip while you lift the latch for her.

"Thanks for the meal, Margot."

"Thanks for bringing him home."

She takes the steps down to the barn. You step out through the side gate onto the lane between the vines.
```
