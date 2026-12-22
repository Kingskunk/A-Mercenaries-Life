# Sound Ash · Playable Draft (Timbermouth)

Play this from the Story Boards server (`/draft#file=drafts/sound_ash.md`). The plan is on the board, `boards/sound_ash.json`.

Imke Pruett asks the player to find out what broke her husband's wheel. The trail leads to Edda Roan, who knew the wood was still wet and let him take the blame.

## Stand-ins for things the game tracks

- `has_horse`, `weather_wet`, `tm_works_talk_ash` (Edda taught the player her knock test) and `known_mage_hand` are real startup flags.
- The live Mage Hand option goes through `dungeon dg_spell_source`, not the known flag alone.
- The three-day limit: the draft has a button for letting the days go by. The live game compares `campaign_day` with `tm_sa_start_day`.
- Rolls: pick the outcome yourself. Advantage and disadvantage are written on the page as designer notes.

## Notes for the build

- The hook shows in the Split Pine hall, Morning to Dusk, with `tm_inn_seen` and `tm_roan_seen` set. Each lead takes one try.
- The smith, the drying shed and Roan's shop need `tm_ok_works`.
- **The limit.** The first talk with Imke saves `tm_sa_start_day`, whether the player says yes or no. Once `campaign_day >= tm_sa_start_day + 3` and `tm_sa_stage` is still below 2, every quest button closes. `sa_expired` then plays the next time the player walks into the Split Pine's hall, at any hour. Before that first talk there is no clock.
- Run `ensure_navigable_weather` before the player sets out for the hill.
- `tm_sa_day` saves the day of the ending, for Clara's roleplay. On the missed route it's `tm_sa_start_day + 3`, the day it happened, and not the day the player hears about it.
- The afterword lines (the shop and the inn on later visits) are on the board's card 14. They belong to `workshops.txt` and `split_pine_inn.txt`. The line about Garth by the hearth shows only while `campaign_day < tm_sa_day + 30`.
- In the lost ending, the ruling goes up on the Factor's Hall notice board (`factors_hall.txt`) while `campaign_day >= tm_sa_day + 3` and `campaign_day < tm_sa_day + 33`. The board's ruling card has the fines and the shop line.

```play
let name = Rowan
let known_names = Edda, Roan, Ressa
let ending_ignores = tm_sa_clue_wheel, tm_sa_clue_garth, tm_sa_clue_lane, tm_sa_smith_told, tm_sa_shed_seen, tm_sa_lane_tried, tm_sa_late, tm_sa_edda_told, tm_sa_met_smith, tm_sa_from_door, tm_sa_edda_asked

# start
[b]SOUND ASH · PLAY DRAFT[/b]

Pick a way to start. The flags in the side panel change the rest.

- Start at the Split Pine, on foot. -> sa_hook
- Start with a horse and Mage Hand, and Edda has taught you her knock test. -> start_equipped
- Start on wet roads. -> start_wet

# start_equipped
set has_horse
set known_mage_hand
set tm_works_talk_ash
-> sa_hook

# start_wet
set weather_wet
-> sa_hook

# sa_hook
// Printed under the Split Pine's hall description. No title of its own.
A woman is going round the tables with a broken wheel spoke in her hand. She puts it down in front of two wagoners and asks them something. One of them turns it over, sees the mark burnt into the wood and pushes it back to her. The other one gets very interested in his stew.

She picks it up and tries the next table.

- Go over and ask her about the spoke. -> sa_job
- Leave her to it. -> sa_leave

# sa_leave
You leave her to it. When you look round again she's two tables further on, and she's getting the same answer.

*(Back to the inn's menu. The button stays.)*

- Look for her in the hall again. -> sa_hook
- Return to the draft's start. -> start

# sa_job
set met_imke_pruett
"They don't seem to want to talk about that," you say.

"They know whose it is." She's a human in her thirties, with a lot of freckles and dark rings under her eyes. She turns the spoke round to show you the mark. It says ROAN. The other end has torn away in long splinters.

"I'm Imke Pruett," she says. "My husband Garth drives a freight wagon. That came out of his back wheel. The wagon rolled onto his leg."

"I'm sorry. How bad is it?"

"The bonesetter thinks he'll walk, with a stick. He won't be driving for a long time." She nods toward a half-elf in a good wool coat, eating by himself at the end of a table. "That's Ludo Prosser. It's his wagon. He says Garth rushed the oxen and broke the wheel himself, so he won't pay him anything. He won't even pay him for the trips he'd already done."

You look at the mark again. "Have you asked Edda Roan about it?"

"I went to her first. She told me the wheel was sound when she sold it." Imke lowers her voice. "She wouldn't look at me when she said it. And nobody in here is going to say a word against her. They all buy their wheels from her."

"What would help you?"

"Somebody who'll find out what broke that wheel, and then say it in front of Prosser. The rest of it's out in the yard. Garth's upstairs, if you want to hear it from him." She glances at the counter. "I can't pay you. The room's paid up for three more nights, and after that we'll have to go."

- "I'll find out what broke it." -> sa_accept
- "I can't help you with this." -> sa_no

# sa_no
"I can't help you with this," you tell her. "I hope your husband gets better."

"Thank you for asking about him, anyway." Imke puts the spoke back under her arm and looks round for a table she hasn't tried.

*(Back to the inn's menu. The button stays.)*

- Talk to Imke again. -> sa_again
- [b]Test[/b]: let three days go by, then walk back into the Split Pine. -> sa_expired
- Return to the draft's start. -> start

# sa_again
Imke sees you coming and gets the spoke out from under her arm. "Have you changed your mind?"

- "I have. I'll find out what broke it." -> sa_accept
- "Not yet." -> sa_no

# sa_accept
set tm_sa_stage = 1
"I'll find out what broke it," you say. "It might not be what you want to hear."

"I'll take that chance." She hands you the spoke. It's heavier than it looks. "Garth's room is the second one on the right. Knock loudly. He sleeps a lot."

*(Quest starts: Sound Ash. The player is free to walk around town.)*

-> sa_leads

# sa_leads
*(Open town. Each lead is a button in its own place, and each takes one try. Two or more clues give advantage at Roan's shop. The player has three days from the first talk with Imke.)*

- once: [b]The Split Pine's yard[/b]: look over the broken wheel. [~20 min] -> sa_wheel
- once: [b]Upstairs at the Split Pine[/b]: talk to Garth Pruett. [~20 min] -> sa_garth
- once: [b]The Split Pine's hall[/b]: ask Prosser for his side of it. -> sa_prosser
- once if not tm_sa_lane_tried: [b]Workshops' Lane[/b]: ask the smith who fits the iron tires. [~20 min] -> sa_smith
- once if not tm_sa_lane_tried: [b]Workshops' Lane[/b]: go round to Edda's drying shed. [~20 min] -> sa_shed
- [b]Roan's Wheel Shop[/b]: put the broken spoke on Edda's bench. [~15 min] -> sa_edda
- [b]Test[/b]: let three days go by, then walk back into the Split Pine. -> sa_expired

# sa_expired
set tm_sa_tibbet = dead
set tm_sa_ending = lost
[b]◈ THE SPLIT PINE[/b]

You look round the hall for Imke, but she isn't here.

"The Pruetts have gone home," says Ressa Hale from behind the counter. "You won't have heard about Tibbet, then."

"Who's Tibbet?"

"He was Prosser's other driver. He was nineteen." She puts down the mug she's holding. "He took a full load up the same hill as Garth, and his wheel broke as well. The wagon rolled back on him. He was dead before anybody got there."

? tm_sa_clue_wheel or tm_sa_clue_lane: "The wood was wet," you say. "I'd got that far. I never told her."
? tm_sa_stage = 1 and not tm_sa_clue_wheel and not tm_sa_clue_lane: "I told Imke I'd find out what was wrong with those wheels," you say.
? not tm_sa_stage = 1: "Imke asked me to help her with that," you say. "What was wrong with the wheels?"

? tm_sa_clue_wheel or tm_sa_clue_lane: "Edda knew it, too. She came in here and said so in front of everybody. She'd known it when she sold them." Ressa shakes her head. "Prosser paid Garth after that. He could hardly look at him."
? not tm_sa_clue_wheel and not tm_sa_clue_lane: "The wood was wet, and Edda knew it when she sold them. She came in here and said so in front of everybody." Ressa shakes her head. "Prosser paid Garth after that. He could hardly look at him."

? tm_sa_stage = 1: You've still got the broken spoke. You put it down on the counter.
? tm_sa_stage = 1: "Imke asked me every morning if I'd seen you," says Ressa. She picks it up and drops it in the fire.

*(The quest closes. No coin, no Heroic Inspiration, and it doesn't count toward levelling up. Garth's name is cleared.)*

- Return to the draft's start. -> start

# sa_prosser
set met_ludo_prosser
Prosser moves his plate over to make room when you sit down. He has a thin face and very clean hands. "Pruett's wife sent you," he says.

"She did. I'd like to hear your side of it."

"I've got a wagon in pieces and a load of planks in a ditch. That's my side." He cuts a piece off his chop. "A wheel doesn't go like that by itself. He was late, he pushed the team too hard, and he broke it."

"Did you see it happen?"

"I was in here. I don't have to see it. Go and look at the state of the thing."

"What if it was the wheel?"

"Then I'd owe him two gold crowns, and I'd have to pay it." He points his knife at the spoke. "But that's a Roan wheel. Ask anybody in this room about Roan wheels."

-> sa_leads

# sa_wheel
[b]◈ THE SPLIT PINE: THE YARD[/b]

They've dragged Prosser's wagon in under the lean-to. Three of its wheels are in one piece. The fourth is lying on the cobbles with half its spokes out, and the iron tire that should be tight around it has dropped off.

- Check how the spokes fit into the wheel. [Investigation DC 12] -> pass: sa_wheel_fit | fail: sa_wheel_fail
- Look at the wood where it broke. [Nature DC 12] -> pass: sa_wheel_wood | fail: sa_wheel_fail

# sa_wheel_fit
set tm_sa_clue_wheel
You take hold of a spoke that's still in place, and it rattles. The next one does the same. They were cut to fit tightly, and now you can get a fingernail down the side of every one of them. The wood has shrunk.

You turn Imke's spoke over and put your thumb on the broken end. It's damp in the middle.

Whoever made this wheel didn't wait for the wood to dry.

-> sa_leads

# sa_wheel_wood
set tm_sa_clue_wheel
The wood is darker in the middle of the break than it is on the outside. You put your thumb on it, and it's damp. Rain wouldn't get that far in. The tree it came from was cut down too recently.

Wet wood shrinks as it dries. You try the spokes that are still in place, and every one of them rattles.

Whoever made this wheel didn't wait.

-> sa_leads

# sa_wheel_fail
You scrape the mud off the wheel and turn it over twice. The spokes came out, and then it fell apart. You could see that from the other side of the yard. If there's a reason for it in here, you can't find it.

-> sa_leads

# sa_garth
set met_garth_pruett
[b]◈ THE SPLIT PINE: GARTH'S ROOM[/b]

A big man with grey in his beard is lying on the bed, with his right leg in splints from the hip to the ankle. He tries to sit up when you come in, and he gets about halfway.

"Stay there," you say. "Imke asked me to find out what broke your wheel."

"I've told Prosser what broke it. It broke." He lets himself back down. "He says I was rushing."

- Ask him to go through it from the start. [Persuasion DC 12] -> pass: sa_garth_talk | fail: sa_garth_fail
- Watch his face while he tells you about it. [Insight DC 12] -> pass: sa_garth_face | fail: sa_garth_fail
- Ask to see how the wheel caught his leg. [Medicine DC 12] -> pass: sa_garth_leg | fail: sa_garth_fail

# sa_garth_talk
"I'm not here for Prosser," you say. "Tell me from the start. Where were you when it went?"

-> sa_garth_truth

# sa_garth_face
"Tell me what happened," you say.

He looks straight at you while he does it. He doesn't stop to think, and he puts in the parts that make him look stupid. If he's lying, he's very good at it.

-> sa_garth_truth

# sa_garth_leg
"Can I see it?" you ask.

He pulls the blanket back. The worst of the bruising is on the front of his shin, where something heavy came down on it from above.

"You were downhill of it," you say. "It rolled back on you."

He stares at you. "That's what I keep telling them."

-> sa_garth_truth

# sa_garth_truth
set tm_sa_clue_garth
"It was the first hill out of town," he says. "I had a full load of planks and I was walking next to the oxen. I heard a crack behind me, so I ran back to get a stone under the wheel, and that's when it rolled."

"You were going up?"

"I was going up. You can't rush an ox up a hill with a full load on. You can't rush one across a yard." He shuts his eyes. "Prosser would know that if he'd ever walked next to one."

-> sa_leads

# sa_garth_fail
"How fast were you going?" you ask.

It's the wrong thing to start with. "You as well," he says. "All right. I was going fast. Is that what you want me to say?" He turns his face to the wall. "Go and ask Prosser. He's got it all worked out."

-> sa_leads

# sa_smith
set tm_sa_lane_tried
set tm_sa_met_smith
[b]◈ WORKSHOPS' LANE[/b]

At the small forge at the end of the lane, a half-orc woman lifts a red-hot iron tire out of the fire with a pair of long tongs and drops it over a wooden wheel. She pours a bucket of water on it, and the iron shrinks tight with a crack.

You wait for the steam to clear. "Do you fit all the tires for the lane?"

"All of them. Why?"

You show her the spoke. She reads the mark, and she puts the bucket down.

- Tell her what happened to Garth. [Persuasion DC 12] -> pass: sa_smith_talk | fail: sa_smith_fail
- Tell her people will ask who fitted that tire. [Intimidation DC 12] -> pass: sa_smith_press | fail: sa_smith_fail

# sa_smith_talk
"The man who was driving that wagon is upstairs at the Split Pine with his leg crushed," you say. "His boss is telling everybody he did it to himself. I only want to know if that's true."

-> sa_smith_truth

# sa_smith_press
"That wheel came apart," you say. "Sooner or later somebody's going to ask who put the tire on."

"There was nothing wrong with my tire."

"Then what was it?"

-> sa_smith_truth

# sa_smith_truth
set tm_sa_smith_told
set tm_sa_clue_lane
She looks up the lane at Edda's shop before she answers.

"I put the tires on that whole batch," she says. "Then Edda had to bring them back to me. The wood had shrunk, and the tires were sliding about. I cut every one of them down and fitted it again."

"Does that happen a lot?"

"It never happens with hers." She picks up her tongs. "Edda sells what I make. I'd like her to go on selling it. So you didn't hear that from me."

-> sa_leads

# sa_smith_fail
"Edda sells everything I make," she says. "I've got nothing to say about her wheels." She turns her back on you and starts pumping the bellows, and she makes sure it's too loud to talk.

-> sa_leads

# sa_shed
set tm_sa_lane_tried
[b]◈ WORKSHOPS' LANE[/b]

Edda's drying shed is behind her shop. It has gaps between its boards to let the air through, and you can see stacks of ash inside with a year chalked on each one. A boy is sweeping up outside the door.

- Slip in while he's got his back to you. [Stealth DC 13] -> pass: sa_shed_in | fail: sa_shed_fail
- Leave it, and go back to the lane. -> sa_shed_back

# sa_shed_back
unset tm_sa_lane_tried
You leave the boy to his sweeping and walk back round to the lane.

*(In the live scene this doesn't spend the try, and the button stays.)*

-> sa_leads

# sa_shed_in
set tm_sa_shed_seen
set tm_sa_clue_lane
You get in behind the stacks before he turns round.

Every stack has been in here for four years at least, and the oldest ones are nearly used up. Only a few boards are left in each. Next to them is an empty space where a whole stack has gone. The year chalked on the post above it is this one.

She ran out of dry wood, and she used the new wood instead.

-> sa_leads

# sa_shed_fail
"You can't go in there!"

The boy comes after you with the broom and walks you back to the lane. He stands at the corner until you've gone, and he's still holding it like a spear.

-> sa_leads

# sa_edda
[b]◈ ROAN'S WHEEL SHOP[/b]

You put the broken spoke down on the bench, on top of the one Edda is working on.

? not tm_sa_edda_asked: She reads the mark, and she pushes it to one side. "I've already had Imke Pruett in here. I told her that wheel was sound."
? tm_sa_edda_asked: "You again," says Edda. "I've told you. That wheel was sound."

? tm_sa_clue_wheel: "The rest of the spokes rattle," you say. "And this one's damp in the middle."
? tm_sa_clue_garth: "Garth was going uphill at a walk," you tell her. "He couldn't have rushed them if he'd tried."
? tm_sa_clue_lane: "That wood was still shrinking when you sold it," you say.
? not tm_sa_clue_wheel and not tm_sa_clue_garth and not tm_sa_clue_lane: "Imke doesn't think so," you say. It's all you've got.

Edda puts her tools down.

*(One attempt. The quest runs straight on from here to its ending.)*
? (tm_sa_clue_wheel and tm_sa_clue_garth) or (tm_sa_clue_wheel and tm_sa_clue_lane) or (tm_sa_clue_garth and tm_sa_clue_lane): *(Two or more clues: advantage on all three rolls.)*
? tm_works_talk_ash: *(She taught you her knock test: advantage on the Nature roll.)*

- Tell her to knock on it and listen. [Nature DC 14] -> pass: sa_edda_knock | fail: sa_edda_knock_fail
- Tell her what it's done to the Pruetts. [Persuasion DC 14] -> pass: sa_edda_pity | fail: sa_edda_pity_fail
- Tell her you'll read that mark out in the square. [Intimidation DC 14] -> pass: sa_edda_press | fail: sa_edda_press_fail
- Pick up the spoke and come back later. -> sa_edda_back

# sa_edda_back
set tm_sa_edda_asked
You pick the spoke up again. "I'll come back," you say.

"You'll get the same answer," says Edda.

-> sa_leads

# sa_edda_knock
? tm_works_talk_ash: "You showed me how to tell good ash," you say. "So knock on it."
? not tm_works_talk_ash: "Good ash makes a clear sound when you knock on it," you say. "So knock on it."

Edda raps the spoke with a knuckle. It gives a dull thud. She tries it again further along, and it sounds the same there. She leaves her hand on it.

-> sa_told

# sa_edda_pity
"The bonesetter thinks he'll walk with a stick," you say. "They've only got the room for a few more nights. And everybody in that inn is telling her it's his own fault."

Edda looks down at her left hand, at the two crooked fingers. "I couldn't work for a whole winter when I broke these," she says. "Nobody told me I'd done it to myself."

-> sa_told

# sa_edda_press
"Then I'll go out to the square and read that mark out loud," you tell her. "I'll say whose leg it was. Somebody's going to ask to see the rest of your wheels."

Edda looks past you at the open front of the shop. Two men have stopped in the lane to look at the rack. She waits until they've walked on.

-> sa_told

# sa_told
set tm_sa_edda_told
set tm_sa_stage = 2
"It wasn't dry," she says.

"And you knew that."

"I knocked on every spoke, and I heard it." She sits down on the edge of the bench. "I had a big order for Port Valen. I was late with it, and I had no dry ash left. Wet ash shrinks. The spokes come loose, and then it breaks as easily as the fast-grown stuff. I know that better than anybody. I put my mark on them anyway."

"Then Imke came in here and asked you."

"Everybody in this lane sells off my rack. If people stop trusting my mark, they stop buying from all of us."

"How many more of these wheels are there?" you ask.

"I made five sets. Three of them are still in the shed. Prosser wanted two for his own wagons, and he wouldn't wait, so I let him have them out of the order. Garth had one." She stops, and then she gets up very quickly. "Tibbet's got the other. He's Prosser's other driver. He's nineteen. He went past here with a full load just before you came in."

-> sa_go

# sa_edda_knock_fail
"Knock on it," you say. "Tell me what you hear."

"I don't need to," says Edda. "I made it."

-> sa_thrown

# sa_edda_pity_fail
"He might not drive again," you say. "And everybody's telling her it's his own fault."

"I'm sorry about Garth. I mean that," says Edda. "But the wheel was sound."

-> sa_thrown

# sa_edda_press_fail
"Then I'll go and read that mark out in the square," you tell her.

"Go on, then. Half of them buy from me." Her voice has got a lot louder. "See which one of us they listen to."

-> sa_thrown

# sa_thrown
set tm_sa_late
set tm_sa_stage = 2
She puts the spoke back in your hand. "Now get out of my shop."

=== Step out into the lane…
[b]◈ WORKSHOPS' LANE[/b]

? tm_sa_met_smith: The smith from the end of the lane is standing outside. The whole street must have heard that.
? not tm_sa_met_smith: A half-orc woman in a scorched leather apron is standing outside. The whole street must have heard that. "I'm the smith," she says. "I fit the tires for this lane."

? tm_sa_smith_told: "I should have told you the rest of it," she says.
? tm_sa_met_smith and not tm_sa_smith_told: "I should have talked to you when you asked," she says.
? not tm_sa_smith_told: "Edda's last batch came back to me because the wood had shrunk. I had to cut every tire down and fit it again. You're right about that wheel."

"Prosser's got another wagon on wheels from that batch. Tibbet's driving it. He's only nineteen, and he went by here with a full load."

"How long ago?" you ask.

"It was a good while ago now." She looks at Edda's door. "She must know that. She must have watched him go past."

-> sa_go

# sa_go
"Which way did he go?" you ask.

? tm_sa_edda_told: "He's gone out by the river road. It's the same hill where Garth was hurt." Edda is pulling at the strings of her apron. "I can't run that far. You can."
? tm_sa_late: "He went out by the river road. It's the same hill where Garth got hurt," she says. "I'd never catch him. You might."

If you go now, you should reach him before he gets to the top. If you don't, he'll be on his own up there.

- if not has_horse: Go after Tibbet. [~1 hour] -> sa_road
- if has_horse: Get your horse and go after Tibbet. [~35 min] -> sa_road
- Stay here, and let him take the hill on those wheels. -> sa_stay

# sa_stay
set tm_sa_stayed
set tm_sa_tibbet = dead
"I'm not going," you say.

? tm_sa_edda_told: Edda looks at you for a moment. Then she pushes past you and starts running up the lane with her apron still on.
? tm_sa_late: The smith looks at you for a moment. Then she drops her tongs in the road and starts running.

=== Go back to the Split Pine to wait…
[b]◈ THE SPLIT PINE[/b]

You wait for two hours before you hear the oxen in the yard.

? tm_sa_edda_told: Edda is leading them. Her hands are cut and there's mud up to her elbows. Tibbet is lying across the back of one of the oxen, wrapped in a wagon sheet.
? tm_sa_late: The smith is leading them. Tibbet is lying across the back of one of the oxen, wrapped in a wagon sheet. "He was already under it," she says.

-> sa_lost

# sa_road
[b]◈ THE HILL ROAD[/b]

? has_horse: You ride hard until the road starts to climb.
? not has_horse: You run until you can't, and then you walk until you can run again. After an hour the road starts to climb.

? weather_wet: The ruts are full of water, and the mud drags at every step.

? tm_sa_clue_garth: This must be Garth's hill. It's so steep that rushing a loaded wagon up it would be a joke.

There's a high bank on one side and a deep ditch on the other. Somebody has left a pile of cut logs on top of the bank.

? tm_sa_late: You hear the crack before you see the wagon. When you get round the bend it's right in front of you, stopped halfway up the hill with a full load of barrels. One of its back wheels has folded. A lanky young human with straw-colored hair is hanging on to the brake lever with both hands.

? not tm_sa_late: The wagon is halfway up, loaded with barrels, and it's hardly moving. A lanky young human with straw-colored hair is walking next to it with one hand on the brake lever.
? not tm_sa_late: "Tibbet!" you shout. "Get away from the wheels!"
? not tm_sa_late: "What?" He pulls the brake on and looks round at you. "What's wrong with them?"
? not tm_sa_late: The back wheel next to him cracks and folds up under the wagon.

=== Run to the wagon…
-> sa_choice

# sa_choice
The whole thing drops onto its axle and starts to slide backward down the hill. It drags the oxen back a step, and then another one. Tibbet tries to jump clear, but his sleeve is caught in the brake. He's stuck between the wagon and the bank.

The other back wheel is still good. A chain for locking it is swinging from a hook underneath. If you can stop the wagon here, you'll save him and the load. If you try it and it doesn't work, he'll be crushed.

Or you can pull him out now, and let the load go.

? tm_sa_late: *(You got here late: disadvantage on every roll below.)*

- Jam a log behind the good wheel. [Athletics DC 13] -> pass: sa_log | fail: sa_log_fail
- Grab the oxen's yoke and get them pulling. [Animal Handling DC 13] -> pass: sa_oxen | fail: sa_oxen_fail
- Get under the wagon and chain the good wheel. [Acrobatics DC 13] -> pass: sa_chain | fail: sa_chain_fail
- if known_mage_hand: Hook the chain on with Mage Hand. [Arcana DC 13] -> pass: sa_hand | fail: sa_hand_fail
- Pull Tibbet clear, and let the wagon go. -> sa_pull

# sa_log
You drag a log off the bank, get your shoulder behind it and ram it in under the good wheel. The wheel rolls back onto it and climbs halfway up. The whole wagon groans.

It stays there.

-> sa_held

# sa_oxen
You grab the yoke and put your face right up against the nearest ox. "Come on," you tell it. "Come on, walk. Walk."

It rolls its eyes at you. Then it puts its head down and leans, and the one next to it leans as well. The wagon creeps up the hill by about the length of your hand, and they hold it there, shaking.

-> sa_held

# sa_chain
You go in under the wagon on your back. The axle is scraping down the road toward your head. You get the chain off its hook, throw it through the spokes of the good wheel and drop the hook over the link.

The chain snaps tight. The wheel locks, and the wagon stops with the axle a foot from your face.

-> sa_held

# sa_hand
A pale hand appears under the wagon. You can hardly see it for the dust. You make it lift the chain off its hook and pull it through the spokes of the good wheel, and then you make it feel around for the link.

It finds it. The chain snaps tight, the wheel locks, and the wagon stops.

-> sa_held

# sa_held
set tm_sa_tibbet = alive
You get back to Tibbet and tear his sleeve out of the brake. His legs give way, and he sits down in the road.

"I'm all right," he says. "I'm all right. I thought that was it." He looks at the broken wheel. "Is that what happened to Garth?"

"It's the same thing. Your wheels came out of the same batch," you tell him. "The wood was bad."

"Mr. Prosser said Garth was rushing."

"Were you rushing?"

"I was hardly moving!"

The two of you pile logs behind the good wheel until nothing can shift it. Then you unhitch the oxen and lead them down the hill, back to Timbermouth.

=== Walk back to Timbermouth with him…
-> sa_door

# sa_pull
set tm_sa_tibbet = alive
set tm_sa_load_lost
You get both arms round Tibbet and throw yourself at the bank. His sleeve rips. The two of you land in the dirt, and the wagon goes past close enough to pull at your clothes.

It goes over the edge of the ditch backward. The harness snaps, and the oxen stagger clear. Then the barrels start to break.

It takes a while to go quiet.

"I'm all right," Tibbet says. He looks at the wheel lying in the road, and then at the ditch. "Is that what happened to Garth?"

"It's the same thing. Your wheels came out of the same batch," you tell him. "The wood was bad."

"Mr. Prosser said Garth was rushing." He wipes his face with what's left of his sleeve. "I was hardly moving. He's going to take those barrels out of my wages, isn't he?"

"Let him try."

You catch the oxen between you and lead them back down the hill.

=== Walk back to Timbermouth with him…
-> sa_door

# sa_log_fail
You drag a log off the bank and ram it in under the good wheel. The wheel rolls back onto it, and for a moment you think it's going to hold.

Then the log spins out from under it.

-> sa_dead

# sa_oxen_fail
You grab the yoke and pull. "Come on," you tell the oxen. "Walk!"

They try. Then one of them goes down on its knees, and it takes the other one with it.

-> sa_dead

# sa_chain_fail
You go in under the wagon on your back and get the chain through the spokes of the good wheel. You drop the hook over the link, and the chain snaps tight.

The hook straightens out and tears free. You only just roll clear.

-> sa_dead

# sa_hand_fail
A pale hand appears under the wagon and pulls the chain through the spokes of the good wheel. You make it feel around for the link. It can't find it. You try again.

The wheel turns over once more, and the chain is ripped out of its fingers.

-> sa_dead

# sa_dead
set tm_sa_tibbet = dead
The wagon comes back all at once. Tibbet shouts something. Then it hits the bank, and he isn't shouting anymore.

It takes you a long time to get him out from behind it. He's already dead.

You wrap him in the sheet off the wagon and lay him across the back of one of the oxen. Then you lead them both back down the hill.

=== Take him back to Timbermouth…
[b]◈ THE SPLIT PINE[/b]

Two of the wagoners come out to the yard when they see what you're leading. They carry him inside for you, and nobody asks you anything yet.

-> sa_lost

# sa_door
[b]◈ TIMBERMOUTH[/b]

Tibbet takes the oxen round to the yard and goes in to find Prosser. Edda Roan is standing outside the Split Pine, with her apron still on.

? tm_sa_edda_told: "I saw him walk in," she says. "Thank you."
? tm_sa_late: "I lied to you," she says. "That wood wasn't dry, and I knew it when I put my mark on it. I was late with a big order for Port Valen, and I had nothing else to make it with."
? tm_sa_late: "How many more of them are there?"
? tm_sa_late: "I made five sets. Prosser had two, and the other three are in my shed. I saw Tibbet go past, and I let him go."

"So come inside and tell Imke," you say.

"I've got three gold crowns saved up." Edda holds out a knotted cloth. "The Pruetts can have it, and I'll burn the last three sets tonight. There are five silver marks for you, too. I only want you to leave my name out of it."

"And what does Garth say to the next person who won't give him a wagon?"

She hasn't got an answer to that. "It's three crowns," she says in the end. "Prosser won't give him anything."

- "All right. I'll leave your name out of it." [+5 Silver Marks] -> sa_quiet_door
- "No. I'm going in." -> sa_hall

# sa_quiet_door
set tm_sa_from_door
"All right," you say. "I'll leave your name out of it. But you burn those wheels tonight."

"I will." She gives you the cloth, and she counts five silver marks into your hand. She doesn't look at you while she does it.

=== Go in to Imke…
-> sa_quiet

# sa_hall
[b]◈ THE SPLIT PINE[/b]

Edda follows you in and stops just inside the door.

Two crews of wagoners are sitting round the tables, and none of them are eating. Tibbet is standing in front of Prosser. Imke gets up from the bottom of the stairs when she sees you.

"Tibbet's wheel broke as well," she says. "What did you find out?"

Prosser gets to you before you can answer. He takes you by the elbow and walks you a few steps away from her.

"If it was the wheels, I owe Pruett two gold crowns," he says quietly. "I'll give you one. You looked at them both, and they were sound. It's a bad road, that's all. Everybody knows it's a bad road."

? tm_sa_load_lost: He glances at Tibbet. "And I've just lost a whole load of barrels. I'm not paying for this twice."

Imke is still waiting. So is Edda.

- "It was the wheels." Tell everybody what Edda did. -> sa_named
- Take the gold, and say the wheels were sound. [+1 Gold Crown] -> sa_sold
- Turn him down, and take Edda's offer instead. [+5 Silver Marks] -> sa_quiet_hall

# sa_quiet_hall
"Hang on to your money," you tell Prosser, and you take your arm back.

You go over to the door. "You burn those wheels tonight," you tell Edda.

"I will," she says. She puts the knotted cloth in your hand, and five silver marks with it. Then she goes out, before anybody can ask what that was about.

-> sa_quiet

# sa_quiet
set tm_sa_ending = quiet
set tm_sa_success
? tm_sa_from_door: [b]◈ THE SPLIT PINE[/b]

? tm_sa_from_door: Tibbet is standing in front of Prosser, and two crews of wagoners are listening to every word. Imke gets up from the bottom of the stairs. "Tibbet's wheel broke as well," she says. "What did you find out?"

You take Imke back to the stairs, away from the tables, and give her the cloth. She undoes the knot and sees the three gold crowns.

? tm_sa_from_door: "Who gave you this?"
? not tm_sa_from_door: "I saw Edda give you this," she says. "What's it for?"

"It's for Garth," you say. "I can't tell you any more than that."

Imke looks at the coins for a while. Then she looks out of the window, toward Workshops' Lane. "Did he break that wheel?"

"No."

"But you're not going to say so in front of them."

"No," you say.

She ties the cloth up again. "Then he still can't work here," she says, and she goes upstairs to tell him.

Behind you, Prosser is explaining to the wagoners that it's a bad road, and that some drivers can't handle it.
? tm_sa_load_lost: Then he tells Tibbet what a load of barrels costs.

*(Reward: 5 Silver Marks. Counts toward levelling up. Edda burns the three sets that night. The Pruetts leave Timbermouth when Garth can be moved, because nobody there will give him a wagon.)*

- Return to the draft's start. -> start

# sa_named
set tm_sa_ending = named
set tm_sa_success
"It was the wheels," you say, loudly enough for the whole room. "It was Garth's and Tibbet's, both of them. The wood was still wet, and Edda Roan knew that when she sold them."

They all turn round to look at the door. Edda could still walk out of it.

"That's right," she says. "I knew. Imke asked me, and I told her they were sound."

Imke goes across the room until she's right in front of her. "You let me go round every table in here with that spoke."

"Yes," says Edda. "I did."

=== Wait for somebody to speak…
One of the wagoners gets up. "She showed it to me. I saw the mark, and I gave it back to her." He turns to Prosser. "Garth Pruett never rushed an ox in his life. Pay the man."

"I was hardly moving," says Tibbet. His voice cracks. "Mine went the same way, Mr. Prosser, and I was hardly moving."

Prosser looks round the room for somebody who agrees with him. Then he gets his purse out and counts two gold crowns into Imke's hand. "She can pay me for my wagons, then," he says, with a nod at Edda.

"I will," says Edda. "There are three more sets in my shed. You'd better come and break them up. It's the Port Valen order, so that's gone too."

The wagoners go out with her. Imke runs upstairs, and through the ceiling you hear Garth asking her to say it again.

? not tm_sa_load_lost: When the men come back, one of them takes his cap round the tables and then brings it to you. There are eight silver marks in it. "We all drive on her wheels," he says. "Any of us could have had that set."
? tm_sa_load_lost: When the men come back, one of them takes his cap round the tables and then brings it to you. There are four silver marks in it. "It would've been more," he says, "but some of those barrels were ours."

? not tm_sa_load_lost: *(Reward: 8 Silver Marks and +1 Heroic Inspiration. Counts toward levelling up.)*
? tm_sa_load_lost: *(Reward: 4 Silver Marks and +1 Heroic Inspiration. Counts toward levelling up.)*

- Return to the draft's start. -> start

# sa_sold
set tm_sa_ending = sold
set tm_sa_success
"I looked at both of them," you say. "The wheels were sound. It's a bad road."

Imke stares at you. "You said you'd find out what broke it."

"I did."

"How much did he give you?"

"That's enough, Imke," says Prosser.

Tibbet opens his mouth to say something. Then he sees Prosser watching him, and he shuts it again. He needs the job.

You hear the door close. Edda has gone.

Imke picks up her shawl from the stairs and goes up to tell Garth. When the wagoners have gone back to their food, Prosser puts a gold crown down next to your hand and leaves it there for you to pick up.
? tm_sa_load_lost: "The barrels are coming out of your wages," he tells Tibbet on his way back to his seat.

*(Reward: 1 Gold Crown. Counts toward levelling up. The Pruetts leave Timbermouth with nothing. On a later visit there's a burnt patch behind Edda's shed, where the three sets were.)*

- Return to the draft's start. -> start

# sa_lost
set tm_sa_ending = lost
The wagoners lay Tibbet down on one of the long tables. Prosser stands up, and then he doesn't seem to know what to do next.

"It was my wheels," says somebody behind you.

Edda Roan is standing in the doorway. She's looking at Tibbet.

"It was Garth's and it was his," she says. "The wood was wet. I knew that, and I sold them. Imke asked me about it, and I told her they were sound." She has to stop for a moment. "If I'd told her the truth, he'd be alive."

Nobody says anything to her. After a while Prosser gets his purse out and puts two gold crowns down in front of Imke. His hand is shaking.

? tm_sa_stayed: Imke doesn't pick them up. She's looking at you. "Did you know he was out there on those wheels?"
? tm_sa_stayed: "Yes," you say.
? tm_sa_stayed: She takes the coins then, and she goes upstairs without another word to you.

? not tm_sa_stayed: Imke doesn't pick them up. "You went after him," she says to you.
? not tm_sa_stayed: "I tried to stop the wagon," you say. "I could have just pulled him out."
? not tm_sa_stayed: She puts her hand on your arm for a moment. Then she takes the coins upstairs to Garth.

The wagoners go to Edda's shed and break up the last three sets. You can hear the hammers from in here.

*(No coin, no Heroic Inspiration, and it doesn't count toward levelling up. Garth's name is cleared.)*

- Return to the draft's start. -> start
```
