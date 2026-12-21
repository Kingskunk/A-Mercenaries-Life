# Six Miles East · Esthorpe

Open `/draft#file=drafts/six_miles_east.md` in the Story Boards server. Choose a start, then pick outcomes for checks and combat. Restart between runs. The side panel lets you change equipment, spells, familiarity and weather. The equipped start offers all the special approaches for review.

**Implementation note.** Require a registered Contractor's Insignia with at least three paid House Gault bounty hand-ins (Insignia.serviceCount(stats, "gault", "bounties") >= 3). Check before rolling or showing any hook, including Hugh's hint. Earlier visits spend no attempts. Count live, dead and beast hand-ins, excluding road hazards and other factions. Keep the existing level, visit and time requirements. Every preview start assumes the player qualifies.

This draft begins after the arrival roll. The early route includes a wait at the barn. The late route puts the exchange before dusk and leaves time to sign afterward. Delaying stays within the same day. The preview stands in for inventory, time, spell costs and combat.

```play
let name = Rowan
let mount_noun = mare
let known_names = Brant, Gault
let ending_ignores = bad_open, bought, checked, delivered_ok, disguised, eased, eth_sme_kellan_hostile, eth_sme_kellan_respect, eth_sme_reached_first, eth_sme_riders_ahead, fled, flushed, horn, loss, roll_boon_used, spent

# start
[b]Six Miles East · Play draft[/b]

- Arrive at the well in the afternoon. -> gate
- Hear the village head's news first thing in the morning. -> morning
- Come in out of a storm. [Hall and lodge shut] -> storm
- Arrive in rain with Speak with Animals active. Choose your footing. -> wet_start
- Come on the rest day. [Hall and lodge shut] -> rest
- Arrive just before four with a mount, supplies and spells. [Rain] -> equipped

# morning
set early
-> hugh_hint

# equipped
set has_horse
set weather_wet
set late_start
set known_speak_with_animals
set known_minor_illusion
set known_disguise_self
set known_mage_hand
set known_sleep
set known_ray_of_frost
set ranged_ready
set grease_flask
set alchemists_fire
set hemp_rope
set boon_thaumaturgy
-> gate

# wet_start
set weather_wet
set swa_active
[b]Wet track · Choose equipment for this run[/b]

- Wear hobnailed boots. -> boots
- Wear Brant's iron heel boots. -> iron
- Drink a Surestep Cordial. -> cordial
- Take the ordinary wet track penalty. -> well

# boots
set hobnailed_boots
-> well

# iron
set brant_iron_heel_boots
-> well

# cordial
set surestep_cordial
-> well

# rest
set hall_closed
set lodge_closed
-> gate

# storm
set severe
set weather_wet
set hall_closed
set lodge_closed
-> porch

# hugh_hint
[b]◈ THE GATHERING HALL[/b]

? not met_es_head: A thin human man in his sixties sits very straight beneath a long roll of names. A little brass hawk fastens his mended green vest. "Hugh Carver," he says. "I'm the village head. You'll have to excuse me a moment."
? met_es_head: Hugh Carver pushes his chair back from the table and goes to the window.
set met_es_head

"Trouble outside?" you ask, moving over to give him room.

"A rider from Dennholt came limping up the south road with a prisoner on a chain. He's taken a beating and somebody's cut his horse." Hugh leans out for a better look. "Oh, gods. Petra's out on the porch with her cudgel."

=== Go out to the well…
-> gate

# gate
-> well

# well
[b]◈ ESTHORPE[/b]

? weather_wet: Rain beats on the wooden cover over the well.

Steam rises off a bay gelding by the stone well. Blood runs down his left foreleg. A broad human man in his late thirties has the reins looped over one arm and his hand pressed to his ribs. A bruise runs from his ear to his chin. There's a golden horse stitched on the shoulder of his deep blue coat.

An iron chain runs from his other hand to the cuffs of a wiry human man about his own age. The prisoner sits on the rim of the well in a rough linen shirt, picking a knot out of a loose thread with his teeth.

? not met_petra: Across the green, a sturdy human woman with ruddy cheeks and a thick braid tucked under a kerchief stands in the doorway of The Bent Bow. She's got an oak cudgel in her hand.
? met_petra: Petra Larkin stands in the doorway of The Bent Bow with her oak cudgel.

"You can have the stable for the horse," she calls. "You'll have to find somewhere else for him. I won't have a man chained to one of my benches."

- Step over to the rider. -> job
- Leave them to it. -> leave

# porch
[b]◈ THE BENT BOW[/b]

Wind drives rain under the porch. A bay gelding stands steaming there, a long cut down his left foreleg. You squeeze past his hindquarters to get inside.

Just over the threshold a human man in his late thirties braces his back against the wall. He's broad across the shoulders, with a heavy bruise along his jaw. He holds his left ribs under a deep blue coat embroidered with a golden horse.

At his feet sits a wiry human man of much the same age in a wet linen shirt. He lifts his cuffed wrists to let you step over the chain between them.

? not met_petra: A sturdy human woman with ruddy cheeks and dark eyes bars the way to the benches with an oak cudgel.
? met_petra: Petra Larkin bars the way to the benches with her oak cudgel.

"You can both stay here till it eases," she says. "Try to bring that quarrel any farther into my house and I'll put the pair of you out."

- Ask the bruised rider what happened. -> job
- Step around them and find a seat. -> leave

# leave
? severe: You find a place near the hearth. From here you can see the prisoner wringing out the hem of his shirt.
? not severe: You walk on across the green. The bay is still standing on three legs when you look back.

- Go back and talk to the rider. -> job
- Go about your business elsewhere. -> exit

# job
"Can you talk, tell me what happened?" you ask.

The rider tries. Halfway through he doubles over and the prisoner gets up to steady him by the elbow.

"Owen Yardley," the rider says when he can speak again. "I ride escort out of Dennholt for Sergeant Corbett. Two of us left the quarry with this man between us. All three mounted."
set met_owen_yardley

"I'm ${name}. Where's the other rider?"

"Dead. Two men jumped us a couple of miles south of here. One pulled me out of the saddle. I reckon I've cracked a couple of ribs."

"And the man in irons?"

"Kellan Brook. He's serving time in the quarry for smuggling. He's due to give evidence at Hartwell Keep."
set met_kellan_brook

"I've taken bounties for House Gault," you say. "Here."

You hold out your Contractor's Insignia. Owen turns the brass disc towards the light. His thumb moves down the entries under the golden horse.

"One, two, three..." He looks up at you. "Sergeant Corbett's going to want to know who I gave my prisoner to. Mind if I put your name down?"

"Depends. What are you asking me to do?"

=== Hear Owen's offer…
-> terms


# terms
"I'll pay you six silver marks if you'll get him as far as the guards coming to meet us," Owen says.

"How far?" you ask.

"Three miles east on the Oxworth road. There's an old shearing barn beside the boundary stone. Knight-Captain Rowland Shaw's sending two guards and a barred cart from Hartwell Keep this afternoon. I've got to get Kellan there before dusk."

"Six marks to walk him three miles?"

"Six to bring me the receipt. Give the guards this paper and the prisoner, get one of them to sign for him and bring it back here to The Bent Bow. Lady Perrin Hollis gave me the money for the road."

? early: "You'll have a few hours to wait at the barn if you go now," Owen adds. "I'd sooner you got off the road while you can."
? late_start: "It's nearly four," Owen adds. "You've time for a couple of quick errands if you're going."

-> questions


# questions
- once: "Why are you meeting them at a barn?" -> ask
- once: "How'd the two of you get away?" -> attack
- Take Kellan to the barn and bring back the receipt. [6 silver marks] -> commit
- Tell Owen you need time to get ready. -> defer
- Turn the job down. -> decline

# ask
"Why stop at a barn? That cart could come right up to the inn."

"That's where we usually hand prisoners over. This side of the stone you're on Viscount Reyner's land. Cross it and you're on Viscountess Falwick's. Her guards drive nine miles through Oxworth. We ride ten from Dennholt. Then we can all get home the same day."

"Will they take him from me?"

"Lady Hollis sent a rider to the Keep two days ago. They're expecting two blue coats." Owen turns the paper over. "I'll put your name here and sign it. Show them both sides."
-> questions


# attack
"How did you get him away from two men with your ribs like that?"

"Ask him." Owen points at Kellan.

"One of them put a knife in the other rider," Kellan says. "Then he came for me. I kicked loose of the stirrups and went over the far side. My horse bolted with the other man's."

"You could've run."

"With my hands chained? I got behind the bay. Took a cut across his leg that was meant for me."

"I got my feet under me by then," Owen says. "A couple of carts came round the bend and the bastards took off. I checked on my mate. He was gone. One of the carters stayed with him while we led the bay up here."
-> questions


# defer
"I'll need a little time to get ready. If you find somebody else, take him."

"I'll be here till I can get Brook on the road," Owen says.
-> village

# decline
"Sorry, Owen. You'll have to ask somebody else."

He shifts the chain to his other hand. "I'd best get on with asking, then."
-> village

# village
You leave Owen with Kellan. You can still go back while the offer stands.

- Go back to Owen while the offer stands. -> reconsider
- Spend the rest of the day elsewhere. -> exit

# reconsider
"Have you found anyone?" you ask.

"Still looking. Are you willing to do it?"
-> questions

# exit
You leave the rider to find another escort.

# commit
"I'll take him. Let me see how that key works."

With a pen borrowed from the inn, Owen writes your name on the back of Lady Hollis's paper and signs beneath it. He shows you the catch on the cuffs and gives you the key. You leave him holding the chain until you're ready.

? not met_petra: "Petra Larkin," the woman with the cudgel says. "I run The Bent Bow. I've sent men down the road to bring his mate back. Owen can wait here for you."
? met_petra: "I've sent men down the south road for his mate. I'll see Owen stays put till you get back," Petra says.
set met_petra

"You can spare twenty minutes," Owen says. "If you need to go anywhere, I'll watch him here."

-> prep

# prep
- if not eth_sme_prep_orla and not lodge_closed: Ask the bowyer about the road. [10 min] -> orla
- if not eth_sme_prep_hugh and not hall_closed: Tell the village head about the attack. [10 min] -> hugh
- if not checked: Look over the horse and talk to Owen. [10 min] -> owen
- Set out for the barn. [45 min] -> road

# orla
[b]◈ THE ARCHERY LODGE[/b]
? not met_orla: A wiry halfling woman with cropped dark hair and sharp grey eyes looks up from a bench covered in goose feathers. "Orla Finch. If it's a repair, lay it out here where I can see it."
? met_orla: Orla Finch brushes a handful of goose feathers to one end of her bench.
set met_orla

"I'm taking a prisoner east to the old shearing barn. His escort got ambushed on the south road. Where would you stand if you wanted a clear shot at us?"

"South rise. You can see a rabbit cross the road from up there." Orla lays two arrow shafts side by side. "Here's the road. Here's a farm track north of it. Duck through the gap in the first hedge and you'll drop a good six feet out of sight."

"How close does it get me?"

"Right up to the sheep pens. Watch the west end of the barn. The upper window's broken. Anyone with a bow up there can shoot the length of the yard."
set eth_sme_prep_orla
=== Return to Owen…
-> back

# hugh
[b]◈ THE GATHERING HALL[/b]
? not met_es_head: A spare human man in his sixties sits beneath a long roll of names. He wears a brass hawk at the collar of a mended green vest. "Hugh Carver," he says. "I'm the village head."
? met_es_head: Hugh Carver draws up a stool beside his table for you.
set met_es_head

"I'm ${name}. Owen Yardley lost a man on the south road. I'm taking his prisoner, Kellan Brook, to meet the cart from Hartwell Keep."

"Brook? Did he say anything about bowstrings?"

? eth_sme_knows_leak: "Owen did. And arrows. He said a buyer in Hartwell was selling them on."
? not eth_sme_knows_leak: "He hasn't. What's he got to do with bowstrings?"

"We sent six bundles of arrows and a bag of strings for the levy. Our boys got two bundles and an empty bag. Captain Shaw wrote from Hartwell asking if we'd ever sold any to a man called Brook." Hugh takes out a sheet of paper. "I'll give you a note for the guards. Spell your name for me."

You do, and he signs beneath it. "Listen for two short blasts on a horn. Their driver gives you half a mile's warning. Get Brook to them and I'll pay you a silver mark from the village box myself."
set eth_sme_prep_hugh
=== Go back with Hugh's note…
-> back

# back
? not severe: [b]◈ ESTHORPE[/b]
? severe: [b]◈ THE BENT BOW[/b]

Owen still has the chain. Kellan turns his wrists to ease the iron off the joints.
? eth_sme_prep_hugh and eth_sme_prep_orla: "We'd best be moving," Owen says.
-> count

# count
- if spent: Head east with Kellan. [45 min] -> road
- if not spent and not eth_sme_prep_orla and not lodge_closed: Ask the bowyer about the road. [10 min] -> last_orla
- if not spent and not eth_sme_prep_hugh and not hall_closed: Tell the village head about the attack. [10 min] -> last_hugh
- if not spent and not checked: Check on Owen and the horse. [10 min] -> last_owen
- if not spent: Leave for the barn now. [45 min] -> road

# last_orla
set spent
-> orla

# last_hugh
set spent
-> hugh

# last_owen
set spent
-> owen

# owen
set checked
You go to the bay's head. His left stirrup hangs by a strip of leather. When Owen reaches across to show you, he catches his breath.

"Somebody had hold of my leg," he says. "He nearly tore the stirrup off."

- Look under the torn leather. [Investigation DC 12] -> pass: wool | fail: dirt
- Check Owen's ribs for a second injury. [Medicine DC 12] -> pass: ribs | fail: sore
- Ask Owen to go through it more slowly. [Insight DC 12] -> pass: doubt | fail: blank
- if swa_active or known_speak_with_animals: Ask the bay what he heard. [Speak with Animals] -> bay

# wool
You peel the leather back. A strip of grey wool caught around the buckle has a double line of yellow stitching along one edge.

"Did this come off the man who grabbed you?"

Owen rubs the wool between his fingers. "I saw the cuff go. I'd hoped I'd got it wrong."
-> leak

# ribs
"Lift your arm as far as you can." You feel along the bruising under Owen's ribs. A second bruise higher up has the narrow curve of a knuckle.

"He hit you while he had you by the leg. You must've seen his arm."

"All the way up to his elbow," Owen says. "Grey wool. Two lines of yellow thread at the cuff."
-> leak

# doubt
"You said somebody had your leg. Which side?"

"Left. Got his bloody sleeve caught in the buckle. I could've put a foot through his teeth."

"You remember plenty about him after all. What was he wearing?"

Owen looks over at Kellan. "Grey coat. Yellow stitching round the cuffs. Two rows."
-> leak

# bay
? not swa_active: You murmur the spell by the bay's ear. His low whicker breaks into words.
? swa_active: You lean in to hear the bay over the rattle of the bit.

"Did you hear anyone coming up behind you?"

"The one who brings the apples. I heard him call Kellan. I turned my head for the apple." The bay noses your palm. "Then my leg hurt."

You ask Owen who feeds the bay apples.

"A lad who loads carts by the gate in Hartwell. We stop there for feed when we ride into town." Owen looks down at the torn stirrup. "I saw his sleeve, grey with two rows of yellow stitching. Should've told you."
-> leak

# leak
set eth_sme_knows_leak
"The men at the sheds by Hartwell's cart gate wear those coats," Owen says. "A buyer there pays men to steal arrows and bowstrings meant for the levy. Kellan saw him sell a load to hill raiders in one of those sheds. He gave Lady Hollis a signed statement naming the man."

"What's Kellan getting out of that?"

"Less time in the quarry. Lady Hollis promised him that much if he'll tell Viscountess Odile Falwick what he saw in her town. She's hearing the case at Hartwell Keep."

"And you reckon somebody warned the buyer you were coming?"

"Aye. The two men on the road knew when we were coming. Somebody in Hartwell must've talked after our messenger got there. I was afraid you'd walk away if I told you."
? eth_sme_prep_hugh: You tell him how much of Esthorpe's last shipment went missing. Owen asks you to show Hugh's note to the guards before they take Kellan away.
-> count

# dirt
You work the buckle free. A few grey threads come apart between your fingers. The leather behind them has split clear through.

"You'll need a new strap before you ride," you tell Owen.

"I'll need a few days before I can get a leg over him."
-> count

# sore
You ask Owen to raise his arm. He makes it halfway before a spasm doubles him up. You ease him down and wait with him till he can draw a steady breath.

"That's as much poking about as I can stand," he says.
-> count

# blank
"Take it from when you saw them," you say. "I'll wait."

"I saw the ground coming up at me. After that I had a mouth full of grass and somebody was kicking me in the side." Owen spits a bit of blood. "I wish I could give you more."
-> count

# road
[b]◈ THE CHALK PLAINS[/b]

? has_horse: You take the chain from Owen and ride east at a walk. Kellan walks beside your ${mount_noun} on a short length of chain.
? not has_horse: You take the chain from Owen and walk east with Kellan at your side. Every few steps a loose link taps against his cuff.
? weather_wet: Water trickles down the banks on either side of the road.

A pair of riders come over the chalk rise to the south, well out of bowshot. When the road bends north they turn with you. A third horse follows on a lead.

"How much did he say he'd pay you?" Kellan asks.

"You heard him."

"I heard six. Did he tell you what happens if the guards turn up without a pen?"

"I expect one of them can make a mark with a bit of charcoal," you say.

"Well, make sure he does. I worked six weeks once for a man who swore he'd paid me." He holds up his wrists. The left cuff has rubbed a strip of skin raw. "Could you turn this round for me?"

- Turn the cuff and give him a little slack. -> kind
- Leave the cuffs alone and watch the riders. -> neutral
- Haul him closer by the sore wrist. -> rough

# kind
set eth_sme_kellan_respect
set eased
"Hold still a moment." You turn the catch to the outside and let another few links slip through your hand.

Kellan opens and closes his fingers. "Thanks. I asked Owen to do that about a mile out of Dennholt. He told me to ask him again in Hartwell."
-> watch

# neutral
"Leave it till we stop." You look south. One rider has drawn ahead of the other.

"I'll hold you to that," Kellan says.
-> watch

# rough
set eth_sme_kellan_hostile
You jerk him in close. "You see your friends up there? If they come down, you'll be standing right beside me."

Kellan stumbles, catches himself and tucks the sore hand against his chest. "I hope you're quick with that key."
-> watch

# watch
Kellan watches the two riders on the rise. "Too soon," he mutters to himself.

? eth_sme_knows_leak: Owen told you how word got out in Hartwell. Kellan was still at Dennholt then.

- Watch Kellan's reaction to the riders. [Insight DC 12@{eth_sme_knows_leak , Advantage|}] -> pass: probe | fail: evade
- Keep moving. -> fork

# probe
set knows_three
Kellan looks from the first rider to the second, then back along the ridge. A moment later he does it again.

He's counting them. You take a guess at how many he expected to see.

"Where's the third one?" you ask.

Kellan turns sharply toward you. "How the hell did you know there were three?"

- "You give a fair bit away. How'd they know when to come?" -> message
- Let him wonder and keep moving. -> fork

# message
"You gave it away looking for him," you say. "How'd they know when to come? You were still breaking stone in Dennholt."

"I sent word out with a man who hauls limestone. Told them which day I'd be coming through and that there'd be two guards riding with me."

"And where did you tell them to meet you?"

"At the barn. I'd have liked another mile or two to talk you round before you saw them."

? eth_sme_knows_leak: "So somebody in Hartwell talked, and you sent word yourself." You look along the ditch ahead. "Do your friends know about the ambush?"
? eth_sme_knows_leak: "How would I tell them? I'd need a damn good set of lungs."
-> fork

# evade
Kellan catches you watching him. "Something on my face?"

"You said it was too soon. Too soon for what?"

"My dinner. I was going to ask you to stop." He holds your gaze until you turn back to the road.
-> fork

# fork
The first hedge along the road has a gap wide enough for a cart. Through it you can see the top of a fence running a few inches above the grass. A farm track runs in a deep cut on the other side.

? eth_sme_prep_orla: It's the turning Orla marked out with the arrows.
? weather_wet and not eth_sme_prep_orla and not hobnailed_boots and not brant_iron_heel_boots and not surestep_cordial: Water runs down the steep bank into the cut. [i]Disadvantage on the track.[/i]
? weather_wet and hobnailed_boots or weather_wet and brant_iron_heel_boots: The iron under your heels bites into the wet chalk.
? weather_wet and surestep_cordial and not hobnailed_boots and not brant_iron_heel_boots: With the cordial still working, you can plant your feet firmly on the wet slope.

"Before you decide," Kellan says, "I'd like a minute of your time. I'll pay for it."

- if eth_sme_prep_orla: Follow Orla's directions through the cut. -> track
- if not eth_sme_prep_orla: Find a firm way down into the track. [Survival DC 13] -> pass: bank | fail: slide
- if not eth_sme_prep_orla: Slip through the hedge unseen. [Stealth DC 13] -> pass: hide | fail: snag
- Push the pace on foot. [Athletics DC 13] -> pass: pace | fail: winded
- if has_horse: Guide your mount along the verge. [Animal Handling DC 11] -> pass: verge | fail: shy
- if known_minor_illusion: Copy a patrol horn. [Minor Illusion, Arcana DC 11] -> pass: echo | fail: false_note
- if known_minor_illusion: Call up a patrol with a horn signal. [Minor Illusion, Deception DC 11] -> pass: feint | fail: seen
- if known_disguise_self: Take the shape of a guard from Hartwell. [Disguise Self] -> magic
- Stop and hear Kellan's price. -> halt

# track
? has_horse: You get down and lead your ${mount_noun} through the hedge.
You take the gap Orla showed you and follow the cut east. The bank hides you clear to the sheep pens. When you come out, the riders are still on the rise, facing west.
-> first

# bank
? has_horse: You dismount and take the reins.
You follow a line of exposed roots to a place where sheep have worn steps down the bank. Kellan goes first. A few yards in, the track turns east and the noise of hooves fades behind you.
-> first

# slide
? has_horse: You dismount to lead your ${mount_noun} down.
What looks like a shelf of solid chalk breaks up under your heel. Kellan slides past you on his backside. By the time you get him on his feet again the riders are coming down the far slope at a gallop.
-> late

# hide
? has_horse: You slip down and lead your ${mount_noun} close under the hedge.
You gather the loose chain in your palm and wait until a fold in the rise hides both riders. A dozen quick steps take you through the gap and down out of sight.
-> first

# snag
? has_horse: You dismount at the gap.
Kellan catches his shirt on a long thorn. He tears free with a crack loud enough to start a whole flock of crows out of the hedge. One rider points down at the gap. Both put their heels to their horses.
-> late

# pace
? has_horse: You get down and lead your ${mount_noun} at a trot.
"Run with me," you tell Kellan. "You fall, I'll have to drag you."

He matches you stride for stride. You get across the low ground before the riders can pick a way down the steep face of the rise.
-> first

# winded
? has_horse: You dismount and take the reins.
You break into a run. The chain pulls tight when Kellan falls a step behind and the sudden drag twists you sideways. By the time you find a pace you can both manage, the horses are ahead of you.
-> late

# verge
You ease your ${mount_noun} onto the grass. That leaves Kellan room to run on the hard ground. You bring him round the bend at a steady trot while the riders are still picking their way through the chalk.
-> first

# shy
A hare springs from the verge. Your ${mount_noun} shies across the road, pinning Kellan against the hedge. You give him enough chain to get clear. The riders pass while you're getting turned around.
-> late

# echo
You take a breath and shape a low horn call in the air behind the hedge. A second, higher note carries across the cut. The riders pull up to look for the patrol. You hurry on under the bank.
-> first

# false_note
The horn call comes out with a thin whistle at the top. Kellan winces. "Even I could do better than that."

The riders break into a gallop.
-> late

# feint
You raise a hand to the hedge as though you've seen someone there. A horn answers from the other side. Both riders turn uphill. By the time they come back for another look you're round the bend.
-> first

# seen
You wave toward the gap and make a horn sound beyond it. The nearer rider reaches the end of the hedge with a clear view down the empty track. A moment later both riders are running hard for the barn.
-> late

# magic
A forest-green coat takes shape over you, with a gold stag at the shoulder and an iron cap low over your brow. Kellan gives you a long look.

"Very good. Now they'll think the cart got here early."

The riders turn uphill for a better look. You take the shorter way east.
set disguised
-> first

# halt
set eth_sme_knows_stash
set eth_sme_kellan_respect
unset eth_sme_kellan_hostile
You stop. "You've got a minute."

"See the one leading the spare horse? That's Bryn Caldwell. Used to be my second. She's got two more with her on this job."
? knows_three: "And I still only see two," you say. "Any luck finding the third?"
? not knows_three: "I only see two riders," you say.

? knows_three: "I'm still looking. I'd like to settle this with you before he turns up."
? not knows_three: "So do I. That's why I'd like to settle this with you now."

"There's ten silver marks under a loose heap of stones just north of the barn," Kellan says. "Take the cuffs off there and I'll dig it out for you."

"And if I take the money and turn you in anyway?"

"Then I'll have made a fairly expensive mistake." Kellan lifts his hands. "Could you check that cuff while we're stopped?"
@{eased You check that the catch is still on the outside.|You ease the catch away from the raw skin.} By the time you look up the riders are well ahead.
-> late

# first
set eth_sme_reached_first
=== Go on to the three-mile stone…
[b]◈ THE OLD SHEARING BARN[/b]

A silver hawk and a gold stag mark opposite faces of the three-mile stone. Beyond it a low wall runs up to the west end of the barn. A wooden trough stands below a broken loft window.

? has_horse: You tie your ${mount_noun} on the far side of the wall, out of the yard.
? early: Kellan spends the morning watching the east road. "I want to see who's driving," he says. Early in the afternoon you hear hooves behind you.
? not early: A loose shutter knocks against the boards above you. Then you hear horses coming up the road.

You pull Kellan behind the trough. One rider gallops round the back. The other rides in leading the spare horse.
-> barn

# late
set eth_sme_riders_ahead
=== Follow them to the three-mile stone…
[b]◈ THE OLD SHEARING BARN[/b]

Three horses stand tied beside a heap of loose stones north of the barn. The three-mile stone bears a silver hawk on the Esthorpe side and a gold stag facing Oxworth. You can see the marks of fresh hooves all around it.

? has_horse: You leave your ${mount_noun} tied outside the yard and take Kellan in on foot.
? early: You spend the rest of the morning below the bank with Kellan, watching the broken loft window. Early in the afternoon you come up to the wooden trough by the wall. The doors swing open.
? not early: A bow comes up in the broken window high on the west end. You're still several steps short of the wooden trough by the wall.

A woman comes out with a short sword in her hand.
-> barn

# barn
? eth_sme_reached_first: The rider dismounts, ties both horses and draws a short sword. She's a human woman in her early thirties with a pale scar along one cheekbone and a dark riding coat.
? eth_sme_riders_ahead: She's human, in her early thirties, with a pale scar along one cheekbone. Her dark riding coat hangs open.
? eth_sme_knows_stash: "Bryn," Kellan calls. "I've told him about the money."
? not eth_sme_knows_stash: "That's Bryn Caldwell," Kellan tells you. "Used to ride second to me. Let her speak."
set met_bryn_caldwell

? disguised and not early: "Where are the two men in blue?" Bryn asks. "You're a long way from your cart."
? disguised and not early: "One died on the south road," you say. "The other could barely stand."

A young human with a patchy beard comes round the corner with a club. Two rows of yellow stitches edge his grey cuffs. A lean half-elf in mottled wool leans out of the loft window above him, an arrow on the string.
? eth_sme_knows_leak: A tear runs up the left sleeve from the cuff.
? eth_sme_prep_orla: From the window Orla warned you about, the archer has a clear shot all the way to the road.

"Put the key on the trough and step away," Bryn says. "You get ten silver marks and a clear road home."

=== Hear what Kellan has to say…
-> stones

# stones
? eth_sme_knows_stash: "Ten, like I said," Kellan tells you. "Under the stones."
? not eth_sme_knows_stash: "It's my money," Kellan says. "Under that heap of stones on the north side. I'll get it for you myself."

"Bryn, that lad with the club loads carts at the sheds by Hartwell's gate," Kellan says. "I saw a buyer there take silver from hill raiders for a load of Esthorpe's levy arrows and bowstrings. I gave Lady Hollis his name."

? not eth_sme_knows_leak: "What did she offer you for it?" you ask.
? not eth_sme_knows_leak: "Time off my sentence, if I testify against the buyer in Viscountess Falwick's court at Hartwell Keep. I signed a statement before I left Dennholt."
? eth_sme_knows_leak: "Owen told me about your bargain with Lady Hollis," you say. "You get time off your sentence if you testify."

"So why pay me ten marks to get you out of it?"

"I'd still have to go back to the quarry. I'd sooner go home today." Kellan points at the young man. "Ask him what the buyer's paying him to stop me getting to that hearing."

"Shut your mouth, Brook." The young man grips the club with both hands.

Bryn steps sideways to get a look at him. "You told me you worked with Kellan's brother."

"I do," the lad says.

"I haven't got a brother," Kellan says.

You let the end of the chain fall at Kellan's feet. "You want him back alive, Bryn? Have your friend put that club down."

He lowers it to his side.

=== Watch the road for the cart…
For the next half hour Bryn tries to get you to name a price. She offers you the spare horse twice. The second time, Kellan interrupts her.

"That horse goes lame after six miles," he says.

"Whose side are you on?" Bryn demands.

"Mine. If he thinks you're cheating him, I go back to breaking rocks."

? eth_sme_prep_hugh: You listen for the two short blasts Hugh told you about. The loose shutter knocks against the boards above you.
? not eth_sme_prep_hugh: From here you can see a long stretch of the road to Hartwell. It's empty.
-> yard

# yard
? not offered: "Last chance," Bryn says. "After that he can have a go at you with the club for all I care."
? offered: [i]Bryn's offer still stands.[/i]
set offered

- Try to turn the young man against Bryn. -> talk
- Look for a way to force the archer down. -> flush
- Hold the yard and fight. -> fight
- once: Watch Bryn's sword hand. [Insight DC 11] -> pass: read | fail: unsure
- Take the ten marks and let Kellan go. -> deal

# read
You reach toward the key. At once Bryn turns the point of her sword toward the lad with the club. She's watching him over your shoulder.

"I gave you my word," she says. "I'll see you paid."
-> yard

# unsure
You shift to get a better look at Bryn's hand. She shifts with you, her coat falling across her wrist.

"Make up your mind," she says. "My arm's getting tired."
-> yard

# talk
The young man's fingers work their way up the club until he's holding it in the middle.
? eth_sme_prep_hugh: You've got Hugh's signed note to show him. [i]Advantage.[/i]
? eth_sme_knows_leak and not eth_sme_prep_hugh: The tear in that sleeve fits Owen's account of the ambush. [i]Advantage.[/i]
? boon_thaumaturgy and not roll_boon_used: [i]Thaumaturgy is available.[/i]

- Offer him a way out. [Persuasion DC 14] -> pass: reason | fail: refused
- Tell him the guards have his name. [Deception DC 14] -> pass: bluff | fail: called
- Promise to have him picked out at work. [Intimidation DC 14] -> pass: threaten | fail: defy
- if boon_thaumaturgy and not roll_boon_used: Make your voice carry to the road. [Thaumaturgy, Intimidation DC 14] -> pass: thunder | fail: shout
- Look for another opening. -> yard

# reason
"Look at what you're holding," you tell the young man. "If you go home now, the worst anybody can say is you stood here with a stick. You start swinging it and somebody's going to get hurt."
? eth_sme_prep_hugh: You hold up Hugh's note. "The village head put his name to this. I'll give you mine too if you want somebody to say you walked away."

"Would you tell them I never touched him? Even if she says I did?"

"I'll tell them exactly what I saw."
-> bloodless

# refused
"There's still time to go home," you tell him. "I can tell the guards you walked away."

"And tomorrow when I turn up for work? Will you be standing there to tell my master?"

He swings at your knee.
-> combat

# bluff
"Captain Shaw's men have your name," you call. "They'll be along to put you in the cart with him."
? eth_sme_prep_hugh: You show him the signature at the foot of Hugh's note. "Want to see who gave it to them?"
? eth_sme_knows_leak and not eth_sme_prep_hugh: "Owen saw you on the south road."

"He said nobody would know!" The lad rounds on Bryn. "You heard him say it too."
-> bloodless

# called
"The guards have your name already," you say. "Turn up at the hall before they catch you here and you might get a hearing."

"Go on then. Say my name."

Bryn laughs. "Go for his legs."
-> combat

# threaten
"You'll have to find work somewhere else," you tell him. "I'll be at the sheds when they open. I'll pick you out myself."
? eth_sme_knows_leak: "And I'll bring the rider you pulled down on the south road."

He looks down at the yellow stitching and starts to back away.
-> bloodless

# defy
"I'll come down to the sheds and point you out in front of every man you work with."

"You'd have to get past her first."

Bryn closes the distance with two long strides.
-> combat

# thunder
set roll_boon_used
You draw a breath. "YOU THERE IN THE GREY COAT!" Your voice booms across the yard and rolls back from the rise. A horse pulls hard against its rope.

"Take that coat off before I send somebody to fetch you out of those sheds in it."

The club slips in his hand as he fumbles for the buttons.
-> bloodless

# shout
set roll_boon_used
"I'LL HAVE YOU DRAGGED OUT OF THOSE SHEDS!" Your voice shakes dust from the boards above the door.

The young man ducks, both hands over his ears. Bryn takes the opening and lunges at you.
-> combat

# bloodless
set horn
The club hits the ground. The lad scrambles over the wall and runs across the grass.

Bryn turns to call after him. Two short blasts of a horn sound up the road.
? eth_sme_prep_hugh: Half a mile, Hugh said. You can already hear the wheels.

"Get down here," Bryn calls to the archer. "Bring the horses round."

"You're leaving me?" Kellan asks.

"Next time you want a favour, Kellan, tell me who else you've invited."

You watch them ride off to the south. Kellan sits on the edge of the trough and holds out his wrists for you to check.
=== Bring Kellan out to the road…
-> cart

# flush
The half-elf has a foot on the sill. A loose shutter hangs from a wooden peg beside the archer's head. Below the window a long ladder leans against the outside wall.
? eth_sme_prep_orla: Orla's warning gave you time to study the approach. [i]Advantage on Stealth and Acrobatics.[/i]

- Slip under the window and shake the ladder. [Stealth DC 13] -> pass: sneak | fail: spotted
- Vault the trough and kick the ladder aside. [Acrobatics DC 13] -> pass: vault | fail: stumble
- if grease_flask: Throw a flask of grease across the sill. -> grease
- if alchemists_fire: Break a bottle of alchemist's fire against the stone by the window. -> flame
- if hemp_rope: Catch the shutter with a loop of rope. -> rope
- if known_mage_hand: Pull the peg free. [Mage Hand] -> hand
- if known_minor_illusion: Put a growling dog in the loft. [Minor Illusion] -> dog
- if known_sleep: Put the archer to sleep. [Sleep] -> sleep
- Turn your attention back to Bryn. -> yard

# sneak
You kick a stone against the trough. As the archer turns toward the clatter you slip along the wall and give the ladder a hard shake. The top knocks the archer's foot off the sill.
-> down

# spotted
You edge toward the barn. A loose stone rolls under your foot. The archer follows you along the wall with the point of the arrow.

"Now!" Bryn shouts.
-> exposed

# vault
You plant a hand on the trough and swing both legs across. Your heels catch the ladder halfway up. It slews sideways and knocks both feet out from under the archer.
-> down

# stumble
You clear the rim of the trough but catch a heel on the far side. You land on one knee with the ladder still a full stride away. The bow above you creaks.
-> exposed

# grease
unset grease_flask
You throw the flask against the window frame. Grease spatters over the boards. The half-elf tries to step back and slips on the sill.
-> down

# flame
unset alchemists_fire
You smash the bottle against the bare stone beside the archer's elbow. A sheet of flame leaps across the opening.
? weather_wet: Rain hisses in the burning oil.
The half-elf jumps clear.
-> down

# rope
You swing a loop of hemp rope over the loose shutter and pull with both hands. The board whips across the opening and catches the archer behind the knees.
-> down

# hand
A pale hand closes round the wooden peg and works it free. The shutter drops across the half-elf's shoulder. The bow tips forward and the archer follows it out.
-> down

# dog
You make a dog growl low in the loft, then bark right behind the half-elf's ear. The archer spins round and steps out into empty air.
-> down

# sleep
The half-elf's eyelids droop. The bow slips from his hand. As he falls asleep he pitches forward over the sill.
-> down

# down
set flushed
The half-elf hits the ground and gasps for breath. He reaches for the bow with one arm folded tight across his belly. You get behind the trough before Bryn can cut you off.
-> combat

# exposed
set bad_open
You pull back toward Kellan. Bryn's already on you.
-> combat

# fight
"Get down, Kellan." You step between him and Bryn.

He crouches beside the trough as Bryn brings her sword up. The man with the club comes at you from the other side.
-> combat

# combat
=== Defend yourself…
? flushed: [i]Cover. The wounded archer is on the ground. Even start.[/i]
? not flushed and eth_sme_reached_first and not bad_open: [i]Cover. The archer has high ground. Even start.[/i]
? not flushed and eth_sme_riders_ahead or bad_open: [i]The archer has high ground. Enemy advantage.[/i]

- Fight Bryn and her two companions. -> Victory: bolt | Flee: escape | Death: death

# death
[b]You have died.[/b]

# bolt
? eth_sme_kellan_hostile: Kellan's already halfway to the spare horse. The chain skips over the stones behind him as he ducks under a rail. He reaches for the reins with both hands.
? eth_sme_kellan_respect: Kellan is sitting beside the trough. He nudges the end of the chain toward you with his foot. "Here you go. I could've been at the wall by now, you know."
? not eth_sme_kellan_respect and not eth_sme_kellan_hostile: You find Kellan crouched by the trough. He stands when you reach for him. You turn the catch away from his wrist.

- if not eth_sme_kellan_hostile: Lead Kellan out to the road. -> cart
- if eth_sme_kellan_hostile: Run him down. [Athletics DC 12] -> pass: grab | fail: outrun
- if eth_sme_kellan_hostile: Slide under the rail and grab the last few links. [Acrobatics DC 12] -> pass: roll | fail: miss
- if eth_sme_kellan_hostile: Look for a snag in the stonework. [Perception DC 12] -> pass: catch | fail: loose
- if eth_sme_kellan_hostile and known_ray_of_frost: Freeze the chain to the ground. [Ray of Frost] -> frost
- if eth_sme_kellan_hostile and ranged_ready: Put a shot into the post beside his hand. -> shot

# grab
You catch him by the back of his shirt as he lifts his foot to the stirrup. You haul him down and get a firm hold of the chain.
-> held

# outrun
You get two fingers into the back of his shirt. The linen tears and he swings up into the saddle.
-> gone

# roll
You duck under the rail and roll across the path of the trailing chain. You come up with a double handful of iron and pull Kellan off balance.
-> held

# miss
You slide under the rail. A split in the timber snags your sleeve for a second. The last link skips over your fingertips and Kellan throws a leg over the horse.
-> gone

# catch
A link slips into a crack in the low wall. You stamp on it before it can pull free. Kellan comes up short at the stirrup.
-> held

# loose
You put your foot down where the chain crosses a loose stone. The stone tips and the links run out from under your sole. Kellan scrambles up into the saddle.
-> gone

# frost
A line of white frost sweeps across the last few links as they scrape over the chalk. Ice binds them to the ground long enough for you to grab the chain with both hands.
-> held

# shot
Your shot chips the post beside his fingers. Kellan snatches his hand back. You step on the chain before he can reach out again.
-> held

# held
"Walk," you tell him, taking up the slack.

"Give me half a chance to catch my breath, will you?" He bends over, gasping. You lead him back across the yard at a slow walk.
=== Meet the cart…
-> cart

# gone
The horse clears the low wall at a jump. You can hear the chain knocking against the stirrup till Kellan reaches the bend.
-> empty

# escape
set fled
You break away across the low wall. An arrow strikes the ground by your foot. You drop into the ditch and follow it until the bank hides you from the barn.

When you risk a look back, Kellan is riding south between two other horses. There's no sign of the chain.
-> empty

# empty
? has_horse: You circle back to the place where you left your ${mount_noun} once the yard is clear.
Two short blasts sound from the east. You flag down a barred cart. A grey-haired human woman pulls the team up. A tall young human and a dwarf with a red beard jump down, both wearing a gold stag on forest green. You tell the guards where you last saw Kellan. The dwarf takes Lady Hollis's paper. His companion looks up at the rise.

"Tell Yardley we'll ride as far as the south road. We'll send word to Dennholt ourselves."

set loss
-> walk

# cart
? not horn: Two short blasts of a horn sound from the east.
? not horn and eth_sme_prep_hugh: You've got half a mile's warning, if Hugh was right. You use it to get Lady Hollis's paper out.

A barred cart comes up the road. The driver, a stout human woman with grey plaits, tucks a horn under her seat and pulls the team to a stop. Two guards jump down from the back. Both wear a gold stag on forest green. One's a lanky young human with big ears. The other is a dwarf with a red beard going white under his chin.

"Where's Yardley?" the dwarf asks.

"Back in Esthorpe with cracked ribs. He sent me in his place." You hand over Lady Hollis's paper.
? eth_sme_prep_hugh: "Hugh Carver will vouch for me. Here's his note."

The dwarf reads what you give him. "Kellan Brook, you're coming with us to Hartwell Keep. You'll stay in the cells until the Viscountess calls you to testify. Mind your head on the way in."

? eth_sme_kellan_respect: Kellan stops on the step and leans close to you. "Tell them to look in the third shed inside the cart gate. Under the floorboards by the scales. That's where the buyer puts the arrows till he's got a load worth moving."
? eth_sme_kellan_respect: You pass that on to the dwarf. He makes the younger guard repeat it to him before he shuts the door.

The driver lends the guard a pen. He signs for Kellan and gives you the receipt in exchange for the key.

=== Start back for Esthorpe…
set delivered_ok
-> walk

# deal
"Show me where the money is." You take the key out and set it on the trough. "He digs it up himself."

Bryn points with her sword. "There. First heap past the wall. Go on, take the irons off."

You pick up the key and unlock Kellan's cuffs. He squats beside the stones, rolls two aside and digs with his fingers until he gets hold of a little leather bag. He shakes ten silver marks into your hand.

? eth_sme_kellan_respect: "You'd have got the ten either way," he says, rubbing his wrist. "I'm glad it was you."
? not eth_sme_kellan_respect: "Count them," he says. "I'd rather do it here than have you follow me."

You count all ten and slip the key away. Bryn makes the young man drop his club and sends him off toward Oxworth on foot. Kellan takes the spare horse and rides south with her and the archer. The open cuffs lie beside the trough.

[b]+10 silver marks[/b]
set bought
-> walk

# walk
? has_horse: You collect your ${mount_noun} and ride the three miles west. It takes you about forty minutes to get back to Esthorpe.
? not has_horse: The three miles west to Esthorpe take an hour and a quarter on foot.
? late_start: The last light has gone from the windows facing east. A lamp burns over the inn door.

=== Go into The Bent Bow…
[b]◈ THE BENT BOW[/b]

Petra has found Owen a stool by the hearth. His coat hangs over the back of a chair and a strip of clean linen shows through the open neck of his shirt.

? delivered_ok: You lay the receipt on his knee. He smooths it flat with both hands and reads all the way down to the signature.
? bought: "What happened?" Owen asks. "Where's the receipt?"
? loss: "I lost him, Owen," you say. "I spoke to the guards. They're going to try the south road."

- if delivered_ok: Give Owen your account of the handoff. -> delivered
- if bought: Tell Owen you took the money. -> confess
- if bought: Claim Bryn forced you to give him up. [Deception DC 13] -> pass: lie | fail: caught
- if loss: Tell Owen how Kellan got away. -> lost

# delivered
"He's in the cart. Both guards saw him locked in, and they've got the paper and the key."
? eth_sme_kellan_respect: "He told me where the buyer hides the arrows. The guards know where to look."
? horn: "We got him into the cart without a fight."
? not horn: "They made a fight of it at the barn."

"Did they bring the other rider in?" you ask.

"Aye. Petra's found a cart to take him home." Owen folds the receipt and slips it inside his shirt. "I've written to his mother. Corbett will take her the letter."

He counts six silver marks out of Lady Hollis's purse and pushes them across the table to you.

? eth_sme_prep_hugh: Hugh comes over from the sideboard. "I see you've got your receipt, Owen. I owe this man something myself." He adds a silver mark to the six in your hand.

"Come and get your supper when you're ready," Petra says to you. "Chicken and barley broth. It's on me tonight."

? eth_sme_prep_hugh: [b]Delivered · 7 silver marks · +1 Heroic Inspiration[/b]
? not eth_sme_prep_hugh: [b]Delivered · 6 silver marks · +1 Heroic Inspiration[/b]

- Take Petra up on the meal. [20 min] -> meal
- Save the meal for later tonight. -> later

# meal
"I could eat now, if you're serving."

Petra ladles broth over a piece of roast chicken and sets the bowl in front of you. The meat comes off the bone at a touch of the spoon.

# later
"Thanks, Petra. I'll be back for it."

She sets a bowl aside for you and goes to help Owen up the stairs.

# confess
"I took ten silver marks to let him go. I unlocked the cuffs myself."

Owen stares at you. "My mate died getting him here. You'd have had six off me. You sold us out for four?"

? eth_sme_prep_hugh: "Three," Hugh says from the next table. "I'd promised him another one."

Petra puts down the mug she was bringing you. "I'll have you pay for anything you want before I fetch it."
set eth_sme_est_cool
-> freed

# lie
"She had an archer in the loft and a man with a club on the ground. Bryn had her sword out. I put the key down and got out of the way."

"Did she say her name was Bryn?" Owen asks.

"Kellan told me who she was."

"Then at least I've got a name to give Sergeant Corbett." Owen rubs the side of his jaw. "I'll have to tell him I handed a prisoner over to a man I'd only just met."
-> freed

# caught
"Bryn had a sword on me. I gave her the key. She took the cuffs off him herself."

"You gave her the key?" Owen asks. "Then what's that in your hand?"

You look down. You've been turning the little iron key between your fingers.

Petra reaches across and takes it. "I think Owen's had enough of you."
set eth_sme_est_cool
-> freed

# freed
Owen asks Petra if there's room for him on the cart taking his mate back to Dennholt. "Corbett will have me back on foot patrol for this. If he'll have me at all."

? eth_sme_est_cool and eth_sme_prep_hugh: Hugh folds his arms when you turn toward him. "You can leave the note here."
? eth_sme_est_cool and not eth_sme_prep_hugh: "I'll tell the village head myself," Petra says. "He'll want to know who he's dealing with."
? not eth_sme_est_cool: Petra pulls a chair up beside Owen's stool for you.

[b]Bought off · 10 silver marks kept[/b]

# lost
? fled: "I ran. By the time I looked back, the three of them were riding south."
? not fled: "I got through the fight. Then he made a run for a spare horse. I couldn't catch him."

Owen works the knot on the road purse loose and looks inside. "I'm sorry. I can't pay you without the receipt. I'll have to take every bit of it back to Dennholt and explain to Sergeant Corbett how I lost him."

"I'll get a message to the village head," Petra says. "If they're riding this way, we've got horses in those south paddocks and one lad down there to watch them."

? met_es_head: By the time you step outside, Hugh Carver has two more men on their way down the south road.
? not met_es_head: Outside, two men carrying lanterns hurry past the well. "Village head wants us both down at the paddocks tonight," one calls back to Petra.

[b]Prisoner lost · No pay[/b]
```

## Handoff notes

- Only delivery counts toward `quests_finished`. Owen recovers before riding back. Petra's offer expires tonight, independently of the tournament meal. The ten marks change hands once, at the stones.
- On suspicion, carry the change into Petra's service and Hugh's greeting. On loss, show the extra night watch. Both unsuccessful reports send Owen home in disgrace.
- Use the board for fight stats, the arrival roll, exposure and spell sources. The preview's equipped run simulates available casts. Recheck live sources, charges, time, mount and weather at implementation.
