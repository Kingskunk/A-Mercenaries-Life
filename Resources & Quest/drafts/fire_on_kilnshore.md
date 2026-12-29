# Fire on Kilnshore · Playable draft

[Outline](../quests/FIRE_ON_KILNSHORE_PLAN.md) · [Storyboard](../boards/fire_on_kilnshore.json)

Open this file in /draft. Pick a test arrival, then choose pass or fail when the preview asks. The return visits at the end are independent samples. In play they happen only on a qualifying visit. Start again resets the preview.

## Build notes

- The opening includes the first-visit detail and then skips to a later walk. In play use the ordinary Kilnshore introduction once. Check dm_kilnshore_seen, campaign_day greater than dm_kf_first_day, clock_hour from 9 through 15 and dm_kf_state unseen at district entry. No shop exit, wait or redraw starts the fire.
- Test arrivals set weather, has_hemp_rope, known_mage_hand and known_control_flames for preview only. Live casting uses dungeon dg_spell_source and dg_spell_cast, including restrictions and source tags. The storm branch covers exposed routes with poor footing. In fog, the shout from above draws attention to the window. Keep the regular district weather layer on other days.
- Record the approach before each roll. The preview uses explicit branches in place of arithmetic. The final DC is 14 less one each for early water, a helper and a steady plank. No real-time timer. Use ordinary skill checks, Guidance and Heroic Inspiration rules.
- The ending_ignores list applies to the independent day-seven frontage sample. Water, carrier, plank, rope and tub use resolve at the house. The saved result resolves at the shelter. The three optional greetings do not affect the repairs. Resolve both clock advances, the later Hall payment and progress once per playthrough. Never award anything on refusal.
- Preview visits to each shop start after its usual introduction. In play gate on opening hours, the matching meeting flag, a later campaign day and the one-time greeting. The separate repair sample also covers a player who skips the week.

- Hall samples use dm_kf_later_day for campaign_day > dm_kf_incident_day. In play check that comparison directly inside dm_hall_counters_menu after its normal closure guard. Only all_safe and one_short qualify while dm_kf_paid is false. No interaction or special line at the Hall before then. The claim never expires. No Insignia is required.
- The officer submits the report after the incident. Quest closure, progress and any Inspiration stay at Kilnshore. Pay once through economy currency_add at the counter, 80 or 40 copper. The Hall samples focus on the fire. Other counter services remain available in play.

```play
let stand_ins = dm_kf_later_day
let ending_ignores = dm_kf_braced, dm_kf_helper, dm_kf_rope, dm_kf_tub_moved, dm_kf_water, dm_kf_saved, dm_kf_maude_told, dm_kf_niles_told, dm_kf_thanks

# start
[b]FIRE ON KILNSHORE · PLAYTEST[/b]

Choose a test arrival. All three start on your first walk down to the lake and skip ahead to the day of the fire.

- Clear weather. No rope or spells. -> clear
- Fog. Bring Hemp Rope. -> fog
- A storm. Bring Hemp Rope, Mage Hand and Control Flames. -> storm

# clear
set weather = Clear
unset has_hemp_rope
unset known_mage_hand
unset known_control_flames
-> arrival

# fog
set weather = Fog
set has_hemp_rope
unset known_mage_hand
unset known_control_flames
-> arrival

# storm
set weather = Storm
set has_hemp_rope
set known_mage_hand
set known_control_flames
-> arrival

# arrival
[b]DUNMOW · KILNSHORE[/b]

The cobbles give out at the foot of Weaver's Row. Beyond the last workshop a gravel track runs between the barge slips and the houses along the city wall.

High above a narrow alley, a little wooden basket travels from one upstairs window to another. A pair of wheels turns on the ends of a washing line. A hand reaches out, takes a stack of folded linen from the basket and sends it back empty.

*(First visit only. Resume the ordinary district menu here. The next page is a fresh arrival on a later day.)*

=== Return to Kilnshore on another day. -> shirt

# shirt
set dm_kf_state = offered
[b]DUNMOW · KILNSHORE[/b]

? weather = Clear: Halfway down the track, a man comes running out from between the drying sheds. Smoke pours off the back of his shirt.
? weather = Fog: Feet slap the gravel somewhere in the fog. A man bursts into view with the back of his shirt on fire.
? weather = Storm: A man stumbles out from under the roof of a drying shed. Even in the driving rain, the back of his shirt is burning.

He throws himself into a flax trough. A second man drops a shovel and hauls his head above the water.

"A coal rolled off my shovel!" he shouts. "It's in the flax! Get away from the shed!"

Flames lick along the underside of the shed roof. Across the track, straw has caught beneath a wooden stair. Fire climbs the steps toward the upper floor. The boards under the house roof are still bare.

Two people with buckets have come up against an overturned handcart. A man in a felt cap and a woman in a yellow apron are trying to right it with half a bed still on it.

"Leave the bloody bed!" A woman with close grey curls waves for help. A narrow scar splits her left eyebrow. "Give us a hand here! We can't get the water through!"

"The stairs are burning!" A woman with two black plaits leans out of an upstairs window. "My father's up here with me!"

- Stay and help get water to the house. -> cart
- Leave for Weaver's Row while the road is open. [Leave the rescue to the others.] -> leave

# leave
set dm_kf_state = declined
You step around a bundle of blankets and head uphill. Behind you the grey-haired woman shouts for someone to fetch the watch. The man in the felt cap runs past you on the cobbles.

At the top of the row you can still smell the smoke.

*(Five minutes to Loomgate. The decision stands. No quest entry, names, reward or credit. The following visits are previews.)*

- Walk back to the edge of the fire that day. -> cordon
- Ask about the damage on a later visit. -> testimony
- Start again. -> start

# cordon
A rope stretches between two posts at the mouth of the alley. A man in a blue surcoat stands beside it, waving people past. The track to the pawnshop is open.

- Ask a resident what happened on a later visit. -> testimony
- Start again. -> start

# testimony
You stop beside a woman hanging sheets on a line between two posts. She follows your glance up to the broken windows.

"They got her out," she says. "The one who does the washing. Her father went down with the floor. They found him under it."

She shakes out another sheet. "She's staying next door."

*(No personal recognition. The same frontage repairs appear from day seven.)*

- Start again. -> start

# cart
set dm_kf_state = active
set dm_kf_step = 1
[b]Fire on Kilnshore[/b]

You catch the side of the cart before it rolls back on the woman in the apron.

"It's ours," she says. "We lost a wheel coming down the step."

The grey-haired woman turns to the man in the felt cap. "Fetch the watch. You in the apron, get that poor fellow under cover by the pier."

She gets an arm under the dripping man. He leans on her all the way down the bank.

"I'm Clemency. I live next door." She points across the alley with a dark brown hand. "If those boards catch, my roof goes up too."

set dm_kf_clemency_named
The man who dropped the shovel kicks a loose wheel out from under his feet. He points out a stack of spare buckets and a full tub against the shed.

? weather = Storm: People sheltering under the pier awning start filling buckets from the yard tubs. Water washes over the end of the pier.
? weather != Storm: Down by the pier, people are dipping buckets into the lake.

There's room to get your fingers under the axle. Beyond the cart, a narrow strip of gravel winds behind the mooring posts.

- Lift the cart so the man beside you can roll the wheel clear. [Athletics DC 11] -> pass: lift | fail: axle
- Look for a way past the posts. [Investigation DC 11] -> pass: detour | fail: footing
- Get the two with buckets to help empty the cart. [Persuasion DC 11] -> pass: unload | fail: tug
- if known_mage_hand: Lift the wooden catch on the far side with Mage Hand. -> magic

# lift
set dm_kf_cart = lift
You heave the axle up. The man beside you rolls the wheel away and gets his shoulder under the cart. Together you tip it back against the wall.
-> fast

# detour
set dm_kf_cart = detour
A gap behind the last post opens onto the bank. You show the first two people through. The rest follow with their buckets, leaving the loaded cart where it lies.
-> fast

# unload
set dm_kf_cart = unload
"Put those down for a moment. Take an end each."

The two set their buckets down and tip the bedding onto the bank. The empty cart goes over easily. You pass the buckets back.
-> fast

# magic
set dm_kf_cart = magic
A pale hand takes shape beyond the cart. Its fingers lift the catch. The tailboard drops and a heap of bedding slides onto the gravel. The man who dropped the shovel swings the cart out of the way.
-> fast

# axle
The axle comes up an inch and wedges hard against the step. You let it settle before it catches your fingers.
-> slow

# footing
The gravel gives way under your heel. You catch the nearest post and wave the others back from the crumbling edge.
-> slow

# tug
"Take the far end!"

Both reach for the same blanket. One pulls toward the pier, the other toward the wall. The blanket splits down the middle.
-> slow

# slow
set dm_kf_cart = blocked
unset dm_kf_water
Clemency clambers onto the step. "Over the top, then! Give them here!"

She passes the buckets across the load one at a time. By the time the first splash reaches the house, the boards under the eave are burning.
-> chain

# fast
set dm_kf_water
The first bucketful strikes the boards above the window. Water runs off them in a sheet. The steps below are already burning through.
-> chain

# chain
=== Look for a way upstairs. -> watch

# watch
set dm_kf_step = 2
? dm_kf_cart = blocked: Clemency has to turn sideways to pass each bucket over the cart. Smoke curls under the roof.
? dm_kf_cart = detour: Full buckets come round the last mooring post in a steady line. Water drips from the eave.
? dm_kf_cart = lift: The cart rests against the wall with its load still inside. The wet boards above it are darkening.
? dm_kf_cart = unload or dm_kf_cart = magic: People step over the spilled bedding with empty buckets. The wood under the roof glistens with water.

Three men in the blue surcoats of the watch hurry down the track behind the fellow in the felt cap. One goes down to the pier. Another ducks through the ground floor doorway and emerges coughing.

"Nobody down here!" He ropes off the alley and waves the onlookers away.

"Orders, sir?" calls the man at the pier.

"Keep the full buckets coming up this side!" The third man points to the stair. "Leave the alley clear. That floor could come down."

A tongue of flame curls around a shutter on the next house. A woman with a red scarf around her hair breaks away from the line to douse it. Her companion nearly trips over a pair of empty buckets coming back.

Clemency looks up the alley. "Tansy! Can Perkin stand?"

set dm_kf_tansy_named
set dm_kf_perkin_named
The woman with the plaits appears at the side window.

"Only if I hold him up! The stairs are gone, Clemency. How am I supposed to get him down?"

Clemency looks up at the washing line stretched between the two windows, then reaches into her apron for a key.

"My workbench," she says. "The top comes off it. It's long enough to reach across."

She points to the stairs next door. "That's my room at the top. Give us a hand sorting out these buckets and I'll see who I can spare to go up with you."

- Ask the man in the felt cap to take the empties. [Persuasion DC 12] -> pass: empties | fail: missed_bucket
- Move the full tub to the corner to shorten the line. [Athletics DC 12] -> pass: tub | fail: heavy
- Watch where the carriers cross and separate the lines. [Perception DC 12] -> pass: lanes | fail: jam
- if known_control_flames: Put out the fire on the shutter with Control Flames. -> quench

# empties
"You in the felt cap! Take the empties down to the pier."

He catches the first by its handle and slides the next inside it. A splash of water puts out the fire on the shutter.
-> help

# tub
set dm_kf_tub_moved
You get both hands under the rim and walk the tub on its bottom edge to the corner. From here one person can dip and pass straight to the watch. The woman at the shutter douses the flame.
-> help

# lanes
The two lines cross at the same post every time. You stand beside it and direct the empties round the other side. The woman by the shutter splashes water on it until the flame dies.
-> help

# quench
You close your fingers. The little flame on the shutter shrinks to a bright point and goes out. The woman about to throw water on it lowers her bucket.
-> help

# missed_bucket
"Which way?" He turns toward the pier just as you pass him the first one. It skips past his feet and rolls down the bank.
-> alone

# heavy
The tub rocks once and comes down hard enough to spray water over your knees. It's staying where it is.
-> alone

# jam
You send two people round the post. They meet the returning line on the other side, and for a moment nobody can move.
-> alone

# alone
unset dm_kf_helper
The woman at the shutter puts out the flame with the last of her water. Clemency sends her straight back for more. Both carriers are needed here.

You take the key and run up the stairs next door alone.
-> basket

# help
set dm_kf_helper
"Upstairs, you in the red scarf!" Clemency calls. "Give us a hand with that bench!"

The woman in the red scarf leaves her bucket behind. You take the key and she follows you up the stairs next door.
-> basket

# basket
=== Unlock the upper room. -> window

# window
set dm_kf_step = 3
? dm_kf_helper: The woman with you pulls the workbench away from the wall while you throw open the shutters.
? !dm_kf_helper: You shove the workbench under the window and throw open the shutters yourself.

? !dm_kf_water: Smoke blows in across the alley. Your eyes water as you lean out.
? dm_kf_water: You have a clear view into the room opposite.

Tansy eases a white-haired man into a chair by the window. A walking stick leans against the chair. His left leg bends inward at the knee. A folded bedcover lies on the seat beside him.

"You go first," he says.

"And leave you to climb up here on your own?" Tansy points at an iron hook on the inside of the window. "Mind that one, Father. It'll catch your bad foot."

The windows face each other across four feet of open air. The sills are level. The top of the bench is six feet long, with two wooden braces underneath. Laid across the right half of the opening, it'll rest a foot on each sill and leave room for Perkin to sit alongside it.

A coil of rope hangs from an iron ring fixed in the wall beside you. The little laundry basket hangs just outside your window.

=== if !has_hemp_rope: Lift the top off the bench. -> plain

- Use the bench top as it is. -> plain
- if has_hemp_rope: Use your Hemp Rope to steady the near end as you lower it. -> rope

# plain
unset dm_kf_rope
You lift the top clear of its pegs. Tansy reaches out with both hands.

- Push the plank level into Tansy's hands. [Athletics DC 12] -> pass: push | fail: crooked
- Send a guiding loop across in the basket. [Sleight of Hand DC 12] -> pass: guide | fail: slip
- Work out how to seat the braces against the sills. [Investigation DC 12] -> pass: fit | fail: short

# rope
set dm_kf_rope
You loop your own rope around the near end of the bench top. With the weight resting on the line you can lower the plank a little at a time.

- Push the plank level into Tansy's hands. [Athletics DC 10] -> pass: push | fail: crooked
- Send a guiding loop across in the basket. [Sleight of Hand DC 10] -> pass: guide | fail: slip
- Work out how to seat the braces against the sills. [Investigation DC 10] -> pass: fit | fail: short

# push
You feed the plank straight out. Tansy catches it squarely and draws it down onto the sill.
-> seat

# guide
You send a loop of the house rope across in the basket. Tansy slips it over the approaching end of the plank and guides it home. She sends the loop back.
-> seat

# fit
You turn the plank end for end. The longer brace clears the lip of the near sill and the other drops neatly inside the far window.
-> seat

# crooked
Your end dips. Tansy catches one corner against the frame and hauls it the rest of the way in.
-> rock

# slip
The loop of house rope slips off the corner halfway across. Tansy catches the wood instead and you draw the loose rope back.
-> rock

# short
One brace lands on the lip of the far sill. Tansy tries to lift it clear, but the other brace has caught on your side.
-> rock

# rock
unset dm_kf_braced
The far corner rises every time you press on your end.

"Fold that cover up small," Perkin says. "There. Under the corner."

Tansy doubles the cover over twice and drives it into the gap with the heel of her hand. She lets go. The plank stays put, though the cloth gives under her palm.
-> cross

# seat
set dm_kf_braced
Tansy presses down on each corner in turn. Both ends sit flat.
-> cross

# cross
set dm_kf_step = 4
? dm_kf_rope: You slip your own rope off the plank and coil it up again.

? dm_kf_helper: The woman in the red scarf plants her hands on the near end.
? !dm_kf_helper: You keep one hand on the plank as you reach for the coil by the window.

"That rope on the wall," Perkin says. "Fasten it to the ring. Give me a knot every handspan and send the rest over."

You secure one end, knot a length of the rope and send it across in the basket. Perkin closes his fingers behind a knot and pulls. The ring holds.

Tansy puts a shoulder under his arm and helps him sit on the broad sill beside the plank, both feet still inside the room. He braces a hand against the upright.

"Now will you go?"

Something cracks behind the chair. Tansy picks up his stick and slides it along the plank to you. You set it against the wall beside the window as she climbs up.

=== Make room for Tansy. -> crossing

# crossing
? dm_kf_braced: She crawls straight across. The plank barely moves under her knees.
? !dm_kf_braced: The folded cloth flattens under her weight. The plank rolls a little to one side. She lies flat and pulls herself along on her elbows.

? dm_kf_helper: The woman holds the plank while you help Tansy down to the floor.
? !dm_kf_helper: You brace the plank with your forearm. Tansy catches your shoulder and gets both feet down inside the room.

? !dm_kf_water: You blink hard to clear the sting of smoke from your eyes. Across the alley, the chair has begun to list.
? dm_kf_water: Through the open window you see one leg of the chair sink between the boards.

Perkin turns on the sill. His right foot comes round. The left jerks to a stop.

"It's the hook!" Tansy cries.

The iron has caught the back of his boot. He hoists himself an inch along the line, then drops back onto the sill.

"Get me off that thing and I can pull myself the rest of the way."

-> pull

# pull
? dm_kf_water and dm_kf_helper and dm_kf_braced: [b]Rescue DC 11[/b]
? (dm_kf_water and dm_kf_helper and !dm_kf_braced) or (dm_kf_water and !dm_kf_helper and dm_kf_braced) or (!dm_kf_water and dm_kf_helper and dm_kf_braced): [b]Rescue DC 12[/b]
? (dm_kf_water and !dm_kf_helper and !dm_kf_braced) or (!dm_kf_water and dm_kf_helper and !dm_kf_braced) or (!dm_kf_water and !dm_kf_helper and dm_kf_braced): [b]Rescue DC 13[/b]
? !dm_kf_water and !dm_kf_helper and !dm_kf_braced: [b]Rescue DC 14[/b]

- Hold the plank steady so he can push down on it and lift his heel. [Athletics] -> pass: brace | fail: twist
- Find the open side of the hook and talk him through the turn. [Investigation] -> pass: heel | fail: snag
- Get him to let go of the frame and swing both legs on your count. [Persuasion] -> pass: count | fail: freeze

# brace
You bear down on the near end with all your weight. Perkin plants his palm flat on the other end and pushes himself up. His heel clears the hook.
-> catch

# heel
A sliver of daylight shows between the iron and the frame.

"Toe toward the wall. Heel toward me. Now lift!"

He turns his foot and the hook slides out from under the leather.
-> catch

# count
"Keep hold of the rope. Let go of the frame when I say three."

He looks down into the alley.

"Up here, Perkin. One. Two. Three!"

He swings both knees up together. His boot comes free with a scrape.
-> catch

# twist
You throw your weight onto the plank. The wood twists under his palm and his hand slips off the edge.
-> fall

# snag
"Turn your heel toward the wall!"

He tries. The leather draws tight against the iron. You've sent him the wrong way.
-> fall

# freeze
"Let go of the frame on three. One. Two. Three!"

His fingers stay locked around the upright. His eyes drop to the white of his knuckles.
-> fall

# catch
set dm_kf_step = 5
Perkin gets his legs over the plank and pulls, hand over hand. Each knot brings him a little nearer.

Tansy catches his sleeve. You get an arm under him and the two of you haul him inside. His heels strike the floor just as the far window tears away from the wall.

The plank tips out into the empty alley. The rope hangs from the ring.

Perkin sits with his back to the wall. He opens one hand, then the other.

"Where's my stick?"

=== Help Perkin downstairs. -> contain_safe

# fall
set dm_kf_step = 5
The sill gives way beneath him.

For an instant you can see both his hands on the rope. A knot slips through his fingers. He drops out of sight with the floor.

The plank goes over into the empty alley. The loose end of the rope swings against the wall below you.

Tansy calls down through the dust. She waits for an answer, then calls again.

? dm_kf_helper: The woman who came up with you runs to the stair and shouts for the watch.
? !dm_kf_helper: You turn toward the stair and shout for the watch.

=== Take Tansy downstairs. -> contain_loss

# contain_safe
set dm_kf_saved
You pick up the stick beside the window. With you on one side and Tansy on the other, Perkin makes his way down the stairs.

? dm_kf_helper: The woman who held the plank follows you down and takes up her bucket again.

The watchman who gave the orders steps aside to let you through.

"Both out," you tell him. "The upper floor went just as we got him over."

Clemency brings a stool for Perkin. You give her the key and hand Tansy the stick.
-> contain

# contain_loss
unset dm_kf_saved
You take the stick from beside the window and walk down with Tansy.

? dm_kf_helper: The woman in the red scarf follows close behind.

The watchman who gave the orders meets you at the foot of the stair.

"Her father's gone down with the floor," you tell him. "He was at the window over the alley."

He calls across to the man at the rope. "Under the side window! As soon as you can get in."

You return the key to Clemency. Tansy reaches for the stick and you give it to her.
-> contain

# contain
*(Advance 30 minutes once, 15 outdoors. Refresh conditions.)*

Two men arrive with a ladder from up the hill. The man in the felt cap waves them past the cart.

? dm_kf_water: The boards over the lost window are still wet. A shower of sparks lands on the shingles next door.
? !dm_kf_water: Fire has eaten a hole through the eave. Sparks blow through it onto the shingles next door.

"Keep that roof wet!" the man at the stair orders. "Get this lane clear for the watch. Everybody who's out of a house, down to the shelter!"

? dm_kf_tub_moved: The tub you moved to the corner blocks half the turn.
? !dm_kf_tub_moved: The reserve tub beside the shed is nearly empty. People have to squeeze around it to get onto the bank.

- Take a place in the bucket line. -> buckets
- Move the tub clear of the lane. -> move
- Lead the displaced families to the pier shelter. -> escort

# buckets
You take the full buckets two at a time and pass them up to a man on a ladder. The first few come back warm. By the time he hands the last one down, water is pouring off the roof into the lane.

You leave the bucket with the watch and follow the families along the bank.
-> shore

# move
? dm_kf_tub_moved: You tip the tub onto its side at the corner and roll it right out of the turn.
? !dm_kf_tub_moved: You empty the last of the water into a waiting bucket and roll the tub away from the shed.

Two men carry a ladder through the space you've cleared. You hold the foot while they get water onto the roof. When the watch takes the ladder away, you go down to the pier.
-> shore

# escort
A boy has both arms wrapped around a bolster taller than he is. You take one end and let him lead the way along the bank.

"Follow the pillow!" someone calls behind you.

By the time you reach the pier, the whole straggling line is under the shelter. A man on a ladder waves down the last bucket.
-> shore

# shore
set dm_kf_step = 6
The fire is out. The shed roof has fallen in. Beyond it you can see daylight through the upper floor of the house.

? dm_kf_cart = lift: The man who dropped the shovel rolls the loose wheel back to the cart by the wall.
? dm_kf_cart = detour: Two people drag the cart away from the posts. The gravel path behind them is worn down to mud.
? dm_kf_cart = unload: The two who emptied the cart gather the bedding from the bank.
? dm_kf_cart = magic: The man who dropped the shovel shuts the tailboard while the others pick the bedding out of the gravel.
? dm_kf_cart = blocked: With the buckets out of the way, four people shoulder the loaded cart off the track.

The man in the felt cap gathers the last of his belongings from the gravel.

=== if dm_kf_saved: Join the family under the shelter. -> shelter_safe
=== Go to the shelter beside the pier. -> shelter_loss

# shelter_safe
Perkin and Tansy are sitting together on an upturned skiff. He has a patch of grazed skin on each palm. Tansy is picking little strands of hemp out of one with the point of a pin.

The man from the pier comes over. "We've checked the house next door. You can go back in there."

"Good," Clemency says. "They're coming home with me."
-> register

# shelter_loss
Tansy sits on an upturned skiff with the stick across her knees. She can see the mouth of the alley from there.

The man from the pier comes over. "Your house is sound," he tells Clemency. "You can take her home if she'll go."

"I'll wait here with her."
-> register

# register
The man who dropped the shovel is giving his account to the watch. You hear him say how the coal rolled off the blade. Under the awning, the woman in the yellow apron helps the man from the trough into a clean shirt. Someone has dressed the burns across his back.

The watchman who gave the orders opens a little book. "Who's putting up the people from the upper room?"

"Clemency Wickes. The pottery beside the steps."

set met_clemency_wickes
He runs a finger down the page. "And their names?"

"Tansy Dallow. She takes in washing. Her father, Perkin Dallow. He used to work the boats."

set met_tansy_dallow
set met_perkin_dallow
? dm_kf_saved: He writes both names under hers.
? !dm_kf_saved: He writes Tansy's name under hers. "I'll leave the space for her father until we hear."

Clemency draws you aside. "My neighbors will want to know who went up there. I'll tell them at the Bent Penny and the house by the cherry tree myself."

=== if dm_kf_saved: See them off. -> safe
=== Stay with them while the watch searches. -> loss

# safe
set dm_kf_state = all_safe
set dm_kf_won
*(Allow 30 more minutes for containment and shelter, 60 total.)*

"Everybody's out!" The call comes from the end of the track. A few people under the awning clap. The man in the clean shirt lifts a hand as the woman in the apron walks him home. The last few families pair off with neighbors. One blue surcoat stays at the rope across the alley.

Tansy puts the stick in her father's hand. He tries to give it back.

"You'll want it for the walk."

"You'll be walking with me," she says.

"You can have my spare room," Clemency says. "It's on the ground floor."

He gets to his feet. With one hand on the stick and the other on her arm, he follows Clemency up the track. They go in by the street door.

The man with the book catches up with you at the pier.

"I saw you come down those stairs with both of them. What name shall I put in my report?"

You give him your name. He repeats it as he writes.

? dm_kf_helper: "And the woman in the red scarf," he says, adding a line beneath yours. "I saw her go up with you."

"The Hall pays a reward for a rescue like that. I'll take this up when we're done here. Give them until tomorrow, then ask at the public counters on Castle Hill."

[b]Quest complete · Fire on Kilnshore[/b]

*(Award Heroic Inspiration once within the cap. Count one successful quest. The alley stays guarded and the remaining families have places to sleep.)*
-> visits

# loss
*(Allow 45 more minutes for containment and recovery, 75 total.)*

The woman in the yellow apron takes the man in the clean shirt home. The last of the families under the awning leave with neighbors. Tansy rubs her thumb along a groove in the handle of the stick.

Two men come down the track carrying a covered board. They set it down behind the shelter. One comes round to speak to Tansy.

"We found him under the window. I'm sorry."

She gets to her feet. "Clemency, will you come with me?"

You wait by the skiff. When the two women come back, Tansy stops beside the man with the book.

"That's my father. Yes, you can take him."

set dm_kf_state = one_short
unset dm_kf_won
Clemency walks her home. Tansy carries the stick tucked under her arm.

The man with the book closes it. He waits until the women are out of earshot.

"I'm sorry about Perkin. I saw what was left of that room." He looks up the track. "His daughter's alive. Those people next door have a roof. You helped do that."

He opens the book again. "I'll need your name for the report."

You give it to him. He writes it down beside his account of the fire.

"The Hall pays a reward for what you did here. I'll see they get this. From tomorrow on, you can ask at the public counters on Castle Hill."

[b]Fire on Kilnshore · One Short[/b]

*(No Inspiration or progression credit. The watch takes charge of the body and keeps the alley clear.)*
-> visits

# visits
*(The quest ends here. In play return to the district menu. Choose a visit to preview. The counter samples assume the Hall is open.)*

- Visit Dunmow Hall before the day of the fire is over. -> hall_today
- Visit Dunmow Hall on the next day or any later day. -> hall_later
- See Kilnshore while repairs are underway. -> return
- Visit Bent Penny Pawn after its usual introduction. -> pawn
- Visit Cherry Tree House after its usual introduction. -> cherry
- Return after the frontage has been repaired. -> repairs
- Start again. -> start

# hall_today
unset dm_kf_later_day
-> counters

# hall_later
set dm_kf_later_day
-> counters

# counters
[b]DUNMOW HALL · PUBLIC COUNTERS[/b]

Behind the oak rail, a woman sets a brass die aside and draws a fresh sheet of paper toward her.

"Who's next?"

- if dm_kf_later_day and !dm_kf_paid and (dm_kf_state = all_safe or dm_kf_state = one_short): Give your name and ask about the reward for the Kilnshore fire. -> claim
- if !dm_kf_later_day: Preview another visit on the next open day. -> hall_later
- Step away from the counters. -> hall_exit
- Start again. -> start

# claim
You give the woman your name. "The watch said there'd be a report about the fire on Kilnshore."

She takes a bundle of papers from a pigeonhole and sorts through them until she finds a sheet bearing the seal of the watch. She runs a finger down the page.

? dm_kf_state = all_safe: "Here you are. Two people brought out of the upper room. Eight silver marks."

? dm_kf_state = one_short: "Here you are. You brought a woman out of the upper room and helped save the next house. Four silver marks."

She counts the coins onto the oak rail. Once you've picked them up, she marks the entry paid.

set dm_kf_paid
? dm_kf_state = all_safe: [b]+8 Silver Marks[/b]
? dm_kf_state = one_short: [b]+4 Silver Marks[/b]

*(Return to the normal counter menu in play. Revisiting never pays again.)*

- Preview a later visit to the counters. -> counters
- Start again. -> start

# hall_exit
You leave the rail and step back into the hall.

- Visit the counters on a later open day. -> hall_later
- Start again. -> start

# return
[b]KILNSHORE[/b]

A rope keeps the track clear beneath a blackened gap in the houses. On the lake side, a pair of men are stacking the bricks they can salvage from the drying shed.

Clemency waves you over from the pier.

? dm_kf_won: "Perkin asked me to thank you. From the foot of my stairs, mind you. He says he'll be sleeping downstairs for a good while yet."
? !dm_kf_won: "Tansy's staying on with me. She wanted me to thank you for coming up after them. I wanted to say it myself."

set dm_kf_thanks
- Preview the repaired frontage. -> repairs
- Start again. -> start

# pawn
[b]BENT PENNY PAWN[/b]

The slight half-elf behind the counter gives you a second look.

"Clemency said I'd know you if you came in. Were you the one who went up to her window?"

You nod.

? dm_kf_won: "Perkin came in looking for a second stick. He wants one to leave upstairs. Says he knows a quick way to get it down."
? !dm_kf_won: He takes his hand off the bell. "I'm sorry about the old fellow. I used to buy my hooks from him."

set dm_kf_niles_told
- Preview the repaired frontage. -> repairs
- Start again. -> start

# cherry
[b]CHERRY TREE HOUSE[/b]

"Clemency described you to me." The auburn-haired woman leans on the serving rail, her keys brushing the wood. "You were up in her house during the fire, weren't you?"

You nod.

? dm_kf_won: "I went round to see Perkin. He tried to sell me a length of rope. Said every upstairs room ought to have one."
? !dm_kf_won: "We sent some sheets round to Tansy. She's got work here whenever she wants it. I'm glad you got her out."

set dm_kf_maude_told
- Preview the repaired frontage. -> repairs
- Start again. -> start

# repairs
[b]KILNSHORE[/b]

Pale new boards cover the front of the upper room. A strip of daylight still shows through the rafters at the back. Over the alley, one of the wooden wheels has been replaced. The new one squeaks as the line turns.

set dm_kf_repairs_seen
- Start again. -> start
```
