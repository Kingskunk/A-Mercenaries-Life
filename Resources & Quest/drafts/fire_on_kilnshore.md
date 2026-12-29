# Fire on Kilnshore · Playable draft

[Outline](../quests/FIRE_ON_KILNSHORE_PLAN.md) · [Storyboard](../boards/fire_on_kilnshore.json)

Open this file in /draft. Pick a test arrival, then choose pass or fail when the preview asks. The return visits at the end are independent samples. In play they happen only on a qualifying visit. Start again resets the preview.

## Build notes

- The opening includes the first-visit detail and then skips to a later walk. In play use the ordinary Kilnshore introduction once. Check dm_kilnshore_seen, campaign_day greater than dm_kf_first_day, clock_hour from 9 through 15 and dm_kf_state unseen at district entry. No shop exit, wait or redraw starts the fire.
- Test arrivals set weather, has_hemp_rope, known_mage_hand and known_control_flames for preview only. Live casting uses dungeon dg_spell_source and dg_spell_cast, including restrictions and source tags. The storm branch covers exposed routes with poor footing. In fog, the shout from above draws attention to the window. Keep the regular district weather layer on other days.
- Record the approach before each roll. The preview uses explicit branches in place of arithmetic. The final DC is 13 less one each for Clemency helping and a steady plank. One cart result determines both water and help. No real-time timer. Use ordinary skill checks, Guidance and Heroic Inspiration rules.
- The ending_ignores list applies to the independent day-seven frontage sample. The cart, Clemency’s help, plank and rope use resolve at the house. The saved result resolves at the shelter. The three optional greetings do not affect the repairs. Resolve both clock advances, the later Hall payment and progress once per playthrough. Never award anything on refusal.
- Preview visits to each shop start after its usual introduction. In play gate on opening hours, the matching meeting flag, a later campaign day and the one-time greeting. The separate repair sample also covers a player who skips the week.

- Hall samples use dm_kf_later_day for campaign_day > dm_kf_incident_day. In play check that comparison directly inside dm_hall_counters_menu after its normal closure guard. Only all_safe and one_short qualify while dm_kf_paid is false. No interaction or special line at the Hall before then. The claim never expires. No Insignia is required.
- The officer submits the report after the incident. Quest closure, progress and any Inspiration stay at Kilnshore. Pay once through economy currency_add at the counter, 80 or 40 copper. The Hall samples focus on the fire. Other counter services remain available in play.

```play
let stand_ins = dm_kf_later_day
let ending_ignores = dm_kf_braced, dm_kf_helper, dm_kf_rope, dm_kf_saved, dm_kf_maude_told, dm_kf_niles_told, dm_kf_thanks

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

Something drips down the back of your neck as you turn off Weaver's Row.

You look up just in time to see a wet sleeve disappear into an upstairs window. Two little wooden wheels squeak as a basket rattles back along the washing line to the window opposite.

"Sorry!" a voice calls down.

You step out from under the line before they send the rest of the wash across.

*(First visit only. Resume the ordinary district menu here. The next page is a fresh arrival on a later day.)*

=== Return to Kilnshore on another day… -> fire

# fire
set dm_kf_state = offered
[b]DUNMOW · KILNSHORE[/b]

You smell smoke before you reach the bottom of Weaver's Row.

That's hardly unusual on Kilnshore. What is unusual is the number of people running the other way.

? weather = Clear: You step aside to let a woman with a child in her arms hurry past. Then you round the corner.
? weather = Fog: Someone catches your elbow in the fog. "Don't go down there!" You take another few steps and see why.
? weather = Storm: You turn your face away from the driving rain as you round the corner. All at once you can feel the heat of a fire against your cheek.

One of the drying sheds is ablaze. Across the track, flames are climbing the outside stairs of a timber house.

"Give us a hand here!"

You look down. A grey-haired woman is struggling to lift a handcart tipped against a low stone doorstep. Behind her, a line of people carrying buckets up from the lake has come to a standstill.

"Clemency!"

You follow the cry to the window above the burning steps. A young woman with two black plaits is leaning dangerously far out of it.

"I can't get Father down!"

"Stay where you are, Tansy!" the woman beside you calls up. "We'll get you out!"

set dm_kf_clemency_named
set dm_kf_tansy_named
She takes hold of the cart again. "Well? Are you going to take the other end?"

- Take the other end and help Clemency get the water through. -> cart
- Leave for Weaver's Row while the road is still open. [Leave the rescue to the others.] -> leave

# leave
set dm_kf_state = declined
"I'll send the watch."

You turn back up the hill. Before you're halfway to the square you hear the tramp of boots on the cobbles. You point the watch down the row and step aside to let them through.

*(Five minutes to Loomgate. No quest entry, reward or credit. You heard both first names. No full profiles or private details.)*

- Walk back to the edge of the fire that day. -> cordon
- Ask about the damage on a later visit. -> testimony
- Start again. -> start

# cordon
A rope bars the alley between the houses. The watch waves you along the bank before you can get a good look at the upper windows. The track to the pawnshop is still open.

- Ask a resident what happened on a later visit. -> testimony
- Start again. -> start

# testimony
You catch a glimpse of the upstairs window through a gap in the washing. You stop beside the woman hanging out the sheets.

"Did Tansy and her father get out?"

"Tansy did." She takes a peg from between her teeth. "They found her father under the floor."

She nods toward the house across the alley. "Her neighbor took her in."

*(No personal recognition. The same frontage repairs appear from day seven.)*

- Start again. -> start

# cart
set dm_kf_state = active
set dm_kf_step = 1
You take the other end of the cart, get a hand under the axle and lift. The cart rocks back against you. A loose wheel is wedged under it, and somebody's got what feels like an entire bedroom piled on top.

"Tell me there's another way up to that room."

"Mine, if we can get across from my window." Clemency points up the stair behind you. It runs up the side of the house just across the alley from Tansy's.

You follow her gaze. There's that washing line again, running from one upstairs window to the other.

"What did you have in mind?"

"My workbench. The top comes off it. It's long enough to reach across."

"How heavy is it?"

"Took two of us to get it upstairs."

Of course it did.

"Then I'd quite like you to come with me."

"Get these buckets moving and I will." She nods toward the roof above Tansy. Sparks are settling on the boards. "Hurry."

You ease the axle down. There's a narrow strip of gravel behind the mooring posts. If there's room to pass a bucket along there, you won't have to move this thing at all.

? known_mage_hand: You can just see the wooden catch on the tailboard.
? known_control_flames: A few sparks settle on the load. You could deal with those before anyone grabs the blankets.

- Lift the cart high enough for Clemency to pull the wheel free. [Athletics DC 11] -> pass: lift | fail: axle
- Find a path for the buckets behind the mooring posts. [Investigation DC 11] -> pass: detour | fail: footing
- Get everyone at the front of the line to empty the cart together. [Persuasion DC 11] -> pass: unload | fail: tug
- if known_mage_hand: Lift the catch with Mage Hand and tip the load out. -> magic
- if known_control_flames: Extinguish the sparks and call everyone over to lift. [Control Flames] -> quench

# lift
set dm_kf_cart = lift
"On three, pull that wheel out."

You brace your feet and lift the axle. You only get as far as two before Clemency gives the wheel a good hard yank. The wheel comes free and together you heave the cart against the wall.
-> fast

# detour
set dm_kf_cart = detour
You squeeze past the first post. There's no room to walk round the next one with a full bucket, but you can reach through the gap.

"Clemency, pass me one."

You put the first bucket into a waiting pair of hands on the other side. By the third, people are stepping in to take your place.
-> fast

# unload
set dm_kf_cart = unload
"Put the buckets down for a moment. Grab that bottom blanket. All of you, together!"

You and Clemency lift as they pull. The whole load slides off onto the bank. Between the two of you it's easy enough to turn the empty cart.
-> fast

# magic
set dm_kf_cart = magic
You curl a finger toward you. A pale hand appears on the far side of the cart and lifts the catch.

"Watch your toes."

The back drops open. You and Clemency tip the bedding out and swing the cart clear.
-> fast

# quench
set dm_kf_cart = quench
One corner of a blanket starts to burn. You close your fingers and the flame dies, leaving a black curl of wool.

"Safe to touch now. Everybody take hold!"

Hands crowd in beside yours. The cart comes up so fast you have to jump out of the way of the loose wheel.
-> fast

# axle
You heave. The axle rolls in your hands and jams against the step. You barely get your fingers out from under it.
-> slow

# footing
You edge round the nearest post. The bank crumbles under your heel and you have to catch yourself with both arms round the timber.

"Stay where you are! There's no footing here."
-> slow

# tug
"Put those buckets down and pull the blanket out from under the load!"

Half the line pulls before the rest have got hold of it. The blanket tears right down the middle.
-> slow

# slow
set dm_kf_cart = blocked
unset dm_kf_helper
Clemency climbs onto the step beside the cart. "Over the top, then! Pass them up to me!"

You take the first bucket from her and throw the water as high as you can. It falls a foot short. By the time you get another, the boards under the roof are burning.
-> watch

# fast
set dm_kf_helper
You take a bucket as it comes past and throw the water up over the window. The sparks hiss out. Another splash follows yours before you've even lowered your arms.
-> watch

# watch
-> sergeant

# sergeant
set dm_kf_step = 2
? dm_kf_helper: You hand off the empty bucket. There's a steady stream of water reaching the house now.
? !dm_kf_helper: You pass the empty bucket back over the cart. Clemency already has a full one waiting for you.

The top step falls away from the house. You look up. Tansy's gone from the window.

"Tansy!"

"Over here!" Her head appears at the side window above the alley. "The smoke's coming through the floor!"

A voice behind you cuts through the shouting. "Keep that alley clear! Send someone up the hill for a ladder! Check the rooms below!"

A tall man in a blue surcoat comes up beside you. At his word the watch clears the alley.

"Sergeant Warin Holbeck, city watch. How many upstairs?"

set met_warin_holbeck
"Two," you tell him. "We can reach them from next door."

Clemency calls up, "Tansy! Can Perkin stand?"

"Only if I hold him up!"

set dm_kf_perkin_named
Clemency pulls a key from her apron. "Up those steps. The door at the top's locked."

Holbeck looks from one window to the other. "I'll keep the fire off that side as long as I can."

- if dm_kf_helper: "Tansy, bring him to the window. We'll lay a plank across from next door." -> sergeant_help_1
- if dm_kf_helper: Ask Tansy what she needs to move her father. -> sergeant_help_2
- if !dm_kf_helper: "Tansy, bring him to the window. We'll lay a plank across from next door." -> sergeant_alone_1
- if !dm_kf_helper: Ask Tansy what she needs to move her father. -> sergeant_alone_2

# sergeant_help_1
You cup your hands around your mouth. "Tansy, bring him to the window. We'll lay a plank across from next door."

"I'll have him there." She ducks back inside.

-> help

# sergeant_help_2
"Tansy, what do you need to get your father over to the window?"

"Something to sit him on. There's a chair here!"

"Bring it up to the window. We'll lay a plank across from next door."

-> help

# sergeant_alone_1
You cup your hands around your mouth. "Tansy, bring him to the window. We'll lay a plank across from next door."

"I'll have him there." She ducks back inside.

-> alone

# sergeant_alone_2
"Tansy, what do you need to get your father over to the window?"

"Something to sit him on. There's a chair here!"

"Bring it up to the window. We'll lay a plank across from next door."

-> alone

# alone
Clemency starts to climb down. The line stalls.

"Stay there. Just give me the key."

She drops it into your hand. "Top of the stairs!"

You run up next door.
-> window

# help
"This way!"

You follow her up the steps next door. She hands you the key at the top.
-> window

# window
set dm_kf_step = 3
You turn the key and shoulder the door open.

? dm_kf_helper: "Get the other end, will you?" You and Clemency drag the workbench alongside the window.
? !dm_kf_helper: You drag the workbench alongside the window. Halfway there you have to stop and take a fresh grip. Clemency might have mentioned it was oak.

You step past the end of the bench and throw open the shutters.

? dm_kf_helper: Well, that's closer than you expected. You lean out and Tansy reaches for you.
? !dm_kf_helper: Smoke stings your eyes. You lean out for a better look. Tansy's hand comes through the smoke toward yours.

You could almost touch fingers. Another few inches and...

You glance down at the gravel a full storey below.

No. You'd better find something a little longer than your arm.

"Perkin? How are you holding up?"

"Better sitting down," comes the answer.

Tansy eases a white-haired man into a chair by the window. His left knee turns inward. A walking stick leans against the chair. There's a folded cover over the back.

"You go first," he tells her.

"And who's going to get you up here if I do?" She guides his foot past an iron shutter hook that sticks out from the side of the window. "Mind that, Father."

- if has_hemp_rope: "Perkin, can you pull yourself along if I get you a rope?" -> window_grip_1
- if has_hemp_rope: "Tansy, I'll need both your hands for a moment. Is he steady?" -> window_grip_2
- if !has_hemp_rope: "Perkin, can you pull yourself along if I get you a rope?" -> window_plain_1
- if !has_hemp_rope: "Tansy, I'll need both your hands for a moment. Is he steady?" -> window_plain_2

# window_grip_1
You raise your voice over the shouting below. "Perkin, can you pull yourself along if I get you a rope?"

He lifts both hands for you to see. "Nothing wrong with these."

-> grip

# window_grip_2
"Tansy, I'll need both your hands for a moment. Is he steady?"

She lets go of his shoulder. Perkin settles back in the chair. "I can manage sitting down, love."

-> grip

# window_plain_1
You raise your voice over the shouting below. "Perkin, can you pull yourself along if I get you a rope?"

He lifts both hands for you to see. "Nothing wrong with these."

-> unassisted

# window_plain_2
"Tansy, I'll need both your hands for a moment. Is he steady?"

She lets go of his shoulder. Perkin settles back in the chair. "I can manage sitting down, love."

-> unassisted

# grip
You feel under the bench top. Two wooden braces, a peg at each end. The top shifts when you push up.

You measure the top against the span of your arms. A good six feet of oak. The gap's only four, give or take, and the sills are level. You could rest a foot of it on either side.

Clemency was right. There's your bridge.

You point to the right side of the opening. "I'm going to lay it across there. Leave room for your father to sit beside it."

There's a coil of rope on an iron ring beside your window. Just outside, the little laundry basket hangs within reach.

? has_hemp_rope: You've got your own rope as well. A loop around this end would give you a better grip once most of that weight is hanging out over the alley.

- Lift the top straight off its pegs. -> plain
- if has_hemp_rope: Use your Hemp Rope to steady the near end as you lower it. -> rope

# unassisted
You feel under the bench top. Two wooden braces, a peg at each end. The top shifts when you push up.

You measure the top against the span of your arms. A good six feet of oak. The gap's only four, give or take, and the sills are level. You could rest a foot of it on either side.

Clemency was right. There's your bridge.

You point to the right side of the opening. "I'm going to lay it across there. Leave room for your father to sit beside it."

There's a coil of rope on an iron ring beside your window. Just outside, the little laundry basket hangs within reach.

? has_hemp_rope: You've got your own rope as well. A loop around this end would give you a better grip once most of that weight is hanging out over the alley.

-> plain

# plain
unset dm_kf_rope
? dm_kf_helper: On your count, the two of you lift the top off its pegs. "Keep this end down for me."
? !dm_kf_helper: You lift the top free one end at a time, then lean your weight over it to keep it from tipping.

You ease the first few inches out over the sill. Tansy reaches toward you.

"How do you want me to take it?"

- Push the plank level into Tansy's hands. [Athletics DC 12] -> pass: push | fail: crooked
- Send a guiding loop across in the basket. [Sleight of Hand DC 12] -> pass: guide | fail: slip
- Line up the braces with the edges of the windows. [Investigation DC 12] -> pass: fit | fail: short

# rope
set dm_kf_rope
? dm_kf_helper: You slip your own rope round the near end. "Hold these two ends for me." With her taking the weight, you can lift the plank clean off the pegs.
? !dm_kf_helper: You pass your own rope under the near end and take both ends in one hand. That gives you enough purchase to lift the plank off its pegs.

You edge the oak out through the window. Tansy leans forward.

"How do you want me to take it?"

- Push the plank level into Tansy's hands. [Athletics DC 10] -> pass: push | fail: crooked
- Send a guiding loop across in the basket. [Sleight of Hand DC 10] -> pass: guide | fail: slip
- Line up the braces with the edges of the windows. [Investigation DC 10] -> pass: fit | fail: short

# push
"Both hands underneath. Ready?"

You push hard. For a moment you have the whole weight of the oak pressing back against you. Then Tansy gets her hands under the far end and together you lower it onto the sill.
-> seat

# guide
"See the basket? There's a loop coming your way."

You draw a length of rope from the coil, lay a loose loop in the basket and send it across to Tansy. Tansy slips it over the end of the plank. With her guiding it down, you can feel exactly when it settles. Tansy slips the loop off and you reel the basket and rope back in.
-> seat

# fit
"Give me a moment."

You feel along the underside. One brace is farther from the end than the other. You draw the plank in, turn it end for end and line the nearer brace up with the edge of your sill.

"There. Pull it toward you."

You feel the second brace drop past the lip of her sill.
-> seat

# crooked
"Hands underneath. Here it comes."

You push. One corner strikes the window frame hard enough to jar your elbows. Tansy wrestles it onto the sill, but it lands crooked.
-> rock

# slip
You make a loop in the rope from the wall and send it over in the basket.

"Slip that over the end. I'll feed it out."

The loop slides off the polished wood. Tansy catches the corner with both hands and drags it onto the sill. You haul the basket and the loose rope back.
-> rock

# short
You sight along the plank and ease it forward until the far brace lines up with the edge of Tansy's sill.

"Pull it another inch. Just enough to get that brace over."

The brace on your side catches. You've misjudged the distance. The other end comes down with one corner propped up on the lip of the window.
-> rock

# rock
unset dm_kf_braced
You press down. The far corner lifts.

"That won't do," Perkin says. "Tansy, fold up that cover. Under the corner there."

Tansy works the folded cloth into the gap. When you try again, the plank stays in place, though you can feel it give a little under your hand.
-> cross

# seat
set dm_kf_braced
"Try your end," you call.

Tansy bears down on one corner, then the other. You feel the pressure through your palms. The plank sits solidly on both sills.
-> cross

# cross
set dm_kf_step = 4
? dm_kf_rope: You work your own rope free and coil it up again.
? dm_kf_helper: Clemency settles in beside you, both hands on the plank.

"That rope by your elbow," Perkin calls across. "Is the ring sound?"

You give it a hard pull. "Sounder than the floor you're sitting on."

"Good. Tie one end there. Give me a knot every handspan and send the rest over."

You tie the rope to the ring, work a few knots into it and send the loose end across in the basket. Tansy hands him the rope and pushes the basket clear. Perkin hooks his fingers behind the first knot and pulls himself forward in the chair.

"That'll do nicely."

Tansy gets a shoulder under his arm. Between her and the rope he manages to sit on the sill beside the plank, both feet still inside the room. He braces one hand against the side of the window.

"Now will you go?"

You hear a crack. One of the boards beneath his chair splits along its length.

Tansy picks up his stick and slides it across the plank. You catch it before it goes over the edge and prop it against the wall beside you.

- "Keep your eyes on me, Tansy. I'll tell you when to reach." -> cross_crossing_1
- Reach out so she can see how little ground she has to cover. -> cross_crossing_2

# cross_crossing_1
"Keep your eyes on me, Tansy. I'll tell you when to reach."

She fixes her eyes on yours. "All right. Don't move."

-> crossing

# cross_crossing_2
You stretch an arm over the alley. "See? Halfway and you're within reach."

She measures the distance with her own hand, then nods.

-> crossing

# crossing
? dm_kf_braced: She comes across on hands and knees. You can feel each knee come down through the wood under your palm.
? !dm_kf_braced: The cloth flattens as she puts her weight on the plank. You feel it roll. "Down flat!" She drops onto her stomach and pulls herself along on her elbows.

"Now, Tansy. Reach for me!"

? dm_kf_helper: Clemency holds the plank steady. You take Tansy under the arms and lift her in.
? !dm_kf_helper: You keep your forearm across the plank and offer Tansy your shoulder. She grabs it and swings both feet inside.

? dm_kf_helper: You look across in time to see a leg of the empty chair sink through the floor.
? !dm_kf_helper: You wipe the tears out of your eyes. Through the smoke, you can just make out the chair tipping over behind Perkin.

"Your turn," you call.

His right foot lands on the plank. His left boot comes up level with the sill and sticks there. He tugs. You see the leather pull tight at the heel.

"The hook!" Tansy leans past you. "He's caught on it!"

Perkin gives the rope a sharp tug. "Get my foot free and I can pull myself across."

You're four feet away. You can't reach his boot, but you can see the curve of the hook just behind his heel. He'd have to lean right out over the alley to get the same look.

His free hand is clamped around the frame, inches above the plank.
-> pull

# pull
? dm_kf_helper and dm_kf_braced: [b]Rescue DC 11[/b]
? (dm_kf_helper and !dm_kf_braced) or (!dm_kf_helper and dm_kf_braced): [b]Rescue DC 12[/b]
? !dm_kf_helper and !dm_kf_braced: [b]Rescue DC 13[/b]

- Hold the plank steady so he can push down on it and lift his heel. [Athletics] -> pass: brace | fail: twist
- Find the open side of the hook and talk him through the turn. [Investigation] -> pass: heel | fail: snag
- Get him to let go of the frame and swing both legs on your count. [Persuasion] -> pass: count | fail: freeze

# brace
"Put your hand on the plank. Push yourself up. I'll hold it."

You get your chest over the wood and bear down. You feel the jolt as he pushes off. His heel clears the iron.
-> catch

# heel
You shift to the left until you can see daylight between the hook and the frame.

"Turn your toes toward the wall. That's it. Heel toward me. Now lift!"

The iron slips out from under the leather.
-> catch

# count
"Perkin. Look at me."

His eyes come up from the alley.

"Keep hold of the rope. On three, let go of the frame and bring both knees up together. One. Two. Three!"

His boot scrapes over the hook and comes free.
-> catch

# twist
"Use the plank to push yourself up. I've got this end."

You lean over it, but his weight comes down too far to one side. The wood turns under your hands. His palm slips off the edge.
-> fall

# snag
You lean out for a better look. The tip of the hook is just visible below his boot.

"Heel toward the wall!"

He tries. You see the iron bite deeper into the leather. Wrong way.
-> fall

# freeze
"Keep hold of the rope. Let go of the frame on three. Both legs together. Ready?"

He nods.

"One. Two. Three!"

His shoulders move. His hand stays right where it is.
-> fall

# catch
set dm_kf_step = 5
Perkin slides onto the plank. You reach for him.

"Let me get a bit closer."

He pulls himself along the rope, one knot at a time. You get your hand under his arm just as Tansy catches his sleeve.

"Now!"

You fall back with Perkin half across your lap. His heels hit the floor. Behind him the far window tears away from the wall and the plank tips into the empty alley.

For a moment you sit there listening to the crash below.

Then Perkin holds up a hand.

"Where's my stick?"

- "Right here. How about we get you downstairs?" -> catch_contain_safe_1
- "I think I've earned a turn with it." -> catch_contain_safe_2

# catch_contain_safe_1
"Right here. How about we get you downstairs?"

You pick up the stick. Perkin takes one look at the stairs and offers you his arm instead.

"On second thought, I'll have you."

-> contain_safe

# catch_contain_safe_2
"I think I've earned a turn with it."

You pick up the stick and lean on it. Perkin gives you a long look.

"All right. But you'll have to carry me."

-> contain_safe

# fall
set dm_kf_step = 5
The sill drops out from under him.

You reach across the plank. Your fingers close on air.

The rope snaps taut. For an instant he hangs there by one hand. Then the last knot slips through his fingers and he's gone. The plank goes over with him.

You catch Tansy round the waist as she leans out.

"Father?"

The loose end of the rope swings back and taps the wall below you.

"Father!"

? dm_kf_helper: Behind you, Clemency runs to the stair and shouts for the watch.
? !dm_kf_helper: You turn your head toward the open door. "Watch! We need help under the side window!"

You stay with her at the sill until the dust clears enough to see the broken timbers below. You can't see him.

- "Tansy, come down with me. We can show them where to look." -> fall_contain_loss_1
- Stay beside her and hold out your arm. -> fall_contain_loss_2

# fall_contain_loss_1
You put a hand on her shoulder. "Tansy, come down with me. We can show them where to look."

She points through the gap in the wall. "Just there. Tell them he was just there."

-> contain_loss

# fall_contain_loss_2
You stay beside Tansy and hold out your arm.

For a moment she keeps looking down. Then her fingers close round your sleeve.

"Get me down there. Please."

-> contain_loss

# contain_safe
set dm_kf_saved
With you on one side and Tansy on the other, he takes the steps one at a time.

? dm_kf_helper: Clemency goes ahead to clear the way. At the bottom she pulls a stool over for Perkin.
? !dm_kf_helper: You spot Clemency beside the cart. "Something for him to sit on!" She hands her bucket down the line and comes running with a stool.

Holbeck steps aside for you. "Anyone left up there?"

"Everyone’s out. The floor went just as we got him across."

You help Perkin sit, hand Tansy the stick and give Clemency back her key.
-> contain

# contain_loss
unset dm_kf_saved
You pick up the walking stick and help Tansy down the stairs.

? dm_kf_helper: Clemency waits for you on the bottom step, one hand held out to Tansy.
? !dm_kf_helper: Clemency sees you coming down the stairs. She hands her bucket to the watch and hurries over. "Where's Perkin?"

Holbeck meets you at the foot of the stairs. He looks up past you at the empty landing.

"Perkin went down with the floor," you tell Holbeck. "Under the side window, just across from this house."

He turns to his men. "Under the side window! Get in there as soon as it's safe."

Clemency takes her key from you. Tansy's still holding your arm. When she sees the stick in your other hand, she lets go and takes it.
-> contain

# contain
*(Advance 30 minutes once, 15 outdoors. Refresh conditions.)*

Something hot lands on the back of your hand. You brush it off and look up.

? dm_kf_helper: The boards you helped soak are still wet, but sparks are sailing right over them onto Clemency's roof.
? !dm_kf_helper: A hole has burned through the boards above the window. Sparks pour out of it onto Clemency's roof.

"Coming through!"

You flatten yourself against the wall. The end of a ladder swings past your nose. The watch can't make the turn. A water tub blocks the way. There's hardly anything left in it now.

"Those people need to get down to the pier," Clemency says. "I'll see to @{dm_kf_saved Tansy and her father|Tansy}."

You follow her pointing finger. Half a dozen people are trying to squeeze past the ladder with armfuls of clothes. Beyond them, Holbeck is calling for more hands on the buckets.

- Take a place in the bucket line. -> buckets
- Roll the tub out of the way so the watch can turn the ladder. -> move
- Lead the families along the bank to the shelter. -> escort

# buckets
"I'll get water up to the roof. Take them along the bank!"

You duck under the ladder, slip into the line and take the next full bucket. By the time you turn back, the watch has cleared a space and the first man is halfway up.

For a while all you see of him is a hand coming down for the next bucket. Then water starts running off the roof and straight down the back of your neck.

"That's enough!" he calls.

You hand the last bucket back and head down to the pier.
-> shore

# move
"Give me a moment. I can get that tub out of your way."

You pour the last of the water into a waiting bucket, then roll the tub clear of the lane.

The watch swings the ladder round. You set a foot against the bottom rung while they get water onto the roof. Once the watch takes over at the foot of the ladder, you follow the families down to the pier.
-> shore

# escort
"This way, along the bank. Mind the end of that ladder."

You take the lead, turning sideways where the lane narrows. A bundle of bedding catches on the tub. You work it loose and pass it along, then stand there directing people until the last family is through.

By the time you reach the shelter, water is running off the roof.
-> shore

# shore
=== Look back from the pier… -> pier

# pier
set dm_kf_step = 6
From the pier you can see Clemency's open shutters through a gap where the shed roof fell in.

Across the alley, there's a jagged hole where Tansy's window used to be.

? dm_kf_cart = lift: The cart is still up against the wall where you and Clemency left it. The loose wheel lies flat in the bed of it now.
? dm_kf_cart = detour: You can pick out the path you found behind the posts by the deep prints in the mud. The cart is being hauled away.
? dm_kf_cart = unload or dm_kf_cart = magic: The bedding you tipped out is piled under the shelter. The track is clear again.
? dm_kf_cart = quench: You recognize the cart by the singed blanket hanging over the side. It's well clear of the lane.
? dm_kf_cart = blocked: It takes four people to shift the loaded cart in the end. You could have used a few of those hands earlier.

"Fire's out!" Holbeck calls from the foot of the ladder. He waits for the last of his men to come down, then heads your way.

-> shelter_safe

# shelter_safe
? dm_kf_saved: You find Tansy and her father on an upturned skiff under the awning. He's sitting with both hands open on his knees. She's teasing a strand of hemp out of his palm with a pin.

? dm_kf_saved: "How bad is it?" you ask.

? dm_kf_saved: "I've had worse." Perkin winces. "There's one under the thumb as well, love."

? dm_kf_saved: Tansy stops long enough to give him a look.

? dm_kf_saved: Holbeck joins you under the awning. "We've had a look round your house," he tells Clemency. "You can go back in."

? dm_kf_saved: "Good. These two are coming with me."
-> shelter_loss

# shelter_loss
? !dm_kf_saved: You find Tansy on an upturned skiff beneath the awning, her father's stick across her knees. You sit down beside her. From here you can see straight up the alley.

? !dm_kf_saved: Every time somebody comes round the corner she leans forward.

? !dm_kf_saved: "Your house is sound," Holbeck tells Clemency. "You can take her home if she'll go."

? !dm_kf_saved: Clemency looks at Tansy, then sits down on the other side of her.

? !dm_kf_saved: "We'll wait here."
-> register

# register
Holbeck turns to Clemency and opens a small book. "I need to put down who's staying where. Can I have your full name, please?"

Clemency leans over the page. "Clemency Wickes. You'll find me at the pottery beside the steps."

set met_clemency_wickes
"And the family?"

"Tansy Dallow. She takes in washing. Her father's Perkin Dallow."

"The one who used to work the boats?"

"That's him."

set met_tansy_dallow
set met_perkin_dallow
? dm_kf_saved: Perkin holds up a grazed palm. "Thought I'd finished hauling on those ropes."
? !dm_kf_saved: You see him write Tansy's name under Clemency's. He leaves the next line blank.

Clemency touches your elbow. "They'll be asking me at the Bent Penny who went up there. At the house by the cherry tree, too." She gives your arm a squeeze. "I'll make sure they know."

- if dm_kf_saved: "Make sure you tell them whose idea the bridge was." -> register_safe_1
- if dm_kf_saved: "You were the first person she called for." -> register_safe_2
- if !dm_kf_saved: "Make sure you tell them whose idea the bridge was." -> register_loss_1
- if !dm_kf_saved: "You were the first person she called for." -> register_loss_2

# register_safe_1
You turn to Clemency. "Make sure you tell them whose idea the bridge was."

She shakes her head. "That girl got her father up to the window all on her own. I'll tell them that, too."

-> safe

# register_safe_2
You lower your voice so only Clemency can hear. "You were the first person she called for."

"I've known Tansy since she was small enough to fit in that washing basket." She glances over at her. "She used to shout down the stairs for me every morning."

-> safe

# register_loss_1
You turn to Clemency. "Make sure you tell them whose idea the bridge was."

She shakes her head. "That girl got her father up to the window all on her own. I'll tell them that, too."

-> loss

# register_loss_2
You lower your voice so only Clemency can hear. "You were the first person she called for."

"I've known Tansy since she was small enough to fit in that washing basket." She glances over at her. "She used to shout down the stairs for me every morning."

-> loss

# safe
set dm_kf_state = all_safe
set dm_kf_won
*(Allow 30 more minutes for containment and shelter, 60 total.)*

"Everybody's out!"

Someone beside you starts clapping. Perkin looks at his palms and settles for a cheer.

Tansy puts the stick in his hand. He tries to give it back.

"I'll need both hands if I'm going to lean on you," he says.

"One for me, one for the stick." She closes his fingers round the handle.

"Spare room's on the ground floor," Clemency tells him.

"Best thing I've heard all day."

You offer him an arm to get up. Once he's on his feet, he takes Tansy's elbow. You watch them follow Clemency along the track and in through her front door.

The last few families leave with neighbors. One of the watch stays at the rope across the alley.

"And your name?"

You turn. Holbeck has his pen poised over the page.

"Mine? I've got somewhere to sleep."

"For my report. I saw you come down those stairs with both of them."

You give him your name. He reads it back to you.

? dm_kf_helper: "Clemency was up there with me," you add. He taps the line above yours. "I've got her."
? !dm_kf_helper: "Clemency kept the water coming," you tell him. "Make sure that's in there." He nods and adds a line.

"The Hall pays a reward for a rescue like that. I'll take this up when we're done here. Give them until tomorrow, then ask at the public counters on Castle Hill."

*(Award Heroic Inspiration once within the cap. Count one successful quest.)*
-> visits

# loss
*(Allow 45 more minutes for containment and recovery, 75 total.)*

One by one the families leave with neighbors. You shift along the skiff to give Tansy room to stretch her legs.

She hasn't moved. Her thumb travels up and down a worn groove in the handle of the stick.

Then you see the watch coming down the track with a covered board. Holbeck comes to sit beside Tansy. He takes off his cap.

"We found him under the window. I'm sorry."

Tansy gets to her feet. "Clemency, will you come with me?"

You wait by the skiff. When the two women come back, Tansy stops in front of Holbeck.

"That's my father. Yes, you can take him."

set dm_kf_state = one_short
unset dm_kf_won
You stand to let them pass. Tansy tucks the stick under her arm and walks home with Clemency.

Holbeck waits until they're out of earshot.

"I'm sorry about Perkin," he says. "I saw what was left of that room."

You can see Clemency holding the front door for Tansy across the track.

"You got his daughter out," he says. "You helped save the house she's going to sleep in. I'd like your name for my report."

You give it to him. He writes it down, blows the ink dry and closes the book.

"The Hall pays a reward for what you did here. I'll see they get this. From tomorrow on, you can ask at the public counters on Castle Hill."

You leave him at the pier. The watch is still on duty at the mouth of the alley.

*(No Inspiration or progression credit. The watch takes charge of the body.)*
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

The line moves up a place. You step to the oak rail and the woman opposite you puts down a brass stamp.

"What can I do for you?"

- if dm_kf_later_day and !dm_kf_paid and (dm_kf_state = all_safe or dm_kf_state = one_short): Give your name and ask about the reward for the Kilnshore fire. -> claim
- if !dm_kf_later_day: Preview another visit on the next open day. -> hall_later
- Step away from the counters. -> hall_exit
- Start again. -> start

# claim
You give her your name. "It's about the fire on Kilnshore. Sergeant Holbeck said there'd be a reward."

"Kilnshore. Let's see."

She takes a bundle of papers out of a pigeonhole. You recognize your name on the sheet she turns toward you. Above it, pressed into a spot of wax, is the seal of the watch.

? dm_kf_state = all_safe: "Two people brought out of the upper room." She checks the figure beside your name. "Eight silver marks."
? dm_kf_state = one_short: "You brought a woman out of the upper room and helped save the house next door." She checks the figure beside your name. "Four silver marks."

She counts the coins out along the rail. You sweep them into your hand. By the time you've put them away, she's drawn a neat line through the figure.

set dm_kf_paid
? dm_kf_state = all_safe: [b]+8 Silver Marks[/b]
? dm_kf_state = one_short: [b]+4 Silver Marks[/b]

*(Return to the normal counter menu in play. Revisiting never pays again.)*

- Preview a later visit to the counters. -> counters
- Start again. -> start

# hall_exit
"I'll come back."

You step away from the rail and make your way back into the hall.

- Visit the counters on a later open day. -> hall_later
- Start again. -> start

# return
[b]KILNSHORE[/b]

You have to walk out toward the pier to get round the rope across the track. Through the gap where the wall came down, you can see the window you leaned out of across the alley.

"Over here!"

You recognize Clemency's grey curls above a stack of salvaged bricks.

? dm_kf_won: "Perkin sent me to thank you. He'd have come himself, but I've only just got him settled in that room of mine." She grins. "He's already asked me to take the bed apart and move it closer to the window."
? !dm_kf_won: "Tansy asked me to thank you for going up after them." She takes your hand in both of hers. "I wanted to thank you myself."

set dm_kf_thanks

- Preview the repaired frontage. -> repairs
- Start again. -> start

# pawn
[b]BENT PENNY PAWN[/b]

You put a hand on the counter. The slight half-elf behind it gives you a second look.

"Were you the one who went up through Clemency's window?"

"I was. How did you know?"

"She stood right where you're standing and described you down to the last detail."

? dm_kf_won: He reaches under the counter and brings out a walking stick. "Perkin asked if I could find him a stick with a wider handle. Easier on his hands. I'll take it round to him when I close."
? !dm_kf_won: He turns a small iron hook over between his fingers. "I used to buy these off Perkin. I'm sorry about the old fellow."

set dm_kf_niles_told

- Preview the repaired frontage. -> repairs
- Start again. -> start

# cherry
[b]CHERRY TREE HOUSE[/b]

As you come up to the serving rail, the auburn-haired woman leans across to get a better look at you. The keys at her waist brush the wood.

"Were you the one who went upstairs at Clemency's during the fire?"

"Has Clemency been in?"

"How did you guess?"

? dm_kf_won: She sets down the cup she's drying. "Perkin came by to show me where to put a ring in the upstairs wall. Even brought the rope with him."
? !dm_kf_won: "We sent some sheets round to Tansy. She's got work here whenever she wants it." She puts a hand on yours. "I'm glad you got her out."

set dm_kf_maude_told

- Preview the repaired frontage. -> repairs
- Start again. -> start

# repairs
[b]KILNSHORE[/b]

You hear a squeak overhead and step out from under the washing line.

The basket passes over the alley. One of the little wheels is new. So are the pale boards across the front of the upper room. From farther down the track you can still see daylight through the rafters at the back.

You wait until the basket's safely past before you walk on.

set dm_kf_repairs_seen

- Start again. -> start
```
