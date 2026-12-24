# The Upturned Skiff · Playable Draft (Oatcroft)

Play this from the Story Boards server (`/draft#file=drafts/upturned_skiff.md`). The settlement plan is `OATCROFT_SETTLEMENT_PLAN.md`.

The fishermen's alehouse at Oatcroft: cheap ale, dice and gossip, open all year. It has no beds. The Blue Heron tells you Honora's side of the shore, and this is where you hear the village's.

## Stand-ins for things the game tracks

- `season`, `dark` and `rain` stand for `current_season`, the clock and the weather. The start menu sets them.
- `heard_lady` stands for `oc_bh_asked_lady`: Honora has told you about the landing and Dickon's family. It opens the talk with Dickon's mother.
- `met_garrick`, `met_tilda` and the `asked_` flags would become `oc_us_` variables.

## Garrick Tench

- Half-orc, about forty, very large, with a soft voice and two fingers missing from his left hand. He fished until three summers ago.
- **He is open and a little anxious.** He answers whatever he's asked, honestly and at some length, and worries afterward about who heard.
- **He is kind.** He laughs at other people's jokes and makes none himself.
- **He wants everybody to get along.** The two tables in his room upset him, and he'll make excuses for anyone, including the man who sank his boat.
- **The tell:** ask how the fishermen earn anything in winter, and the man who answers everything won't answer that.

## Tilda, Dickon's mother

- Human, about forty-five, thin and strong, with her hair tied up in a red cloth. She splits fish for the smoking sheds.
- **Short sentences, no small talk, no jokes.** She is angry, and she has a reason. She listens harder than she lets on.
- Your answer to her is remembered (`tilda_knows`, `tilda_landing` or `tilda_door`), for a later quest to rebuild the landing. Nothing here starts that quest.

## Prices

| | Price | Effect |
| --- | --- | --- |
| Mug of ale | 1 copper | +1 CHA for 4 hours |
| Smoked fish and bread | 2 copper, 3 in summer | +2 Temp HP, +1 CON for 4 hours |
| Dice, Dusk and Night | 4 copper to play, 8 back if you win | DC 10 |

## Notes for the build

- Stands by the smoking sheds on the village side of the gateposts, so the button is on the hub's menu.
- Open Midday through Night. Shut Pre-Dawn and Morning, with a closed page (`closed` below).
- Stays open in dangerous weather, but it has no beds. The Blue Heron is still the shelter.
- The two tables are the village's quarrel in one room: people who work at the villas at one, fishermen at the other.
- The winter question is the only smuggling hint. It starts nothing.
- After the last question, the build goes straight back to the room's menu.

```play
let name = Rowan

# start
[b]THE UPTURNED SKIFF · PLAY DRAFT[/b]

Pick a season. The flags in the side panel change the rest.

- Autumn, by day. This is when most players first arrive. -> s_autumn
- Autumn, at night, in the rain, after Honora has told you about the landing. -> s_autumn_night
- Winter, by day. -> s_winter
- Winter, at night. -> s_winter_night
- Spring, by day. -> s_spring
- Summer, by day. -> s_summer
- Summer, at night, after Honora has told you about the landing. -> s_summer_night
- Come by in the morning, when it's shut. -> closed

# s_autumn
set season = autumn
-> hall

# s_autumn_night
set season = autumn
set dark
set rain
set heard_lady
-> hall

# s_winter
set season = winter
-> hall

# s_winter_night
set season = winter
set dark
-> hall

# s_spring
set season = spring
-> hall

# s_summer
set season = summer
-> hall

# s_summer_night
set season = summer
set dark
set heard_lady
-> hall

# closed
[b]◈ THE UPTURNED SKIFF[/b]

The door under the upside-down boat is barred. Somebody inside is rolling barrels across the floor. You'll have to come back at midday.

- Start again. -> start_again

# hall
[b]◈ THE UPTURNED SKIFF[/b]

? !met_garrick: Behind the cottages, next to the smoking sheds, a fishing skiff has been turned over and nailed up above a doorway to make a porch. There's a hole in it the size of a bucket, patched with a square of tin.

? !met_garrick: The room behind the door was built for storing nets and still smells of them, under the ale and the fish smoke. It has a low roof, a dirt floor, one good fire and two long tables. There's a yard of empty floor between the tables.

? met_garrick: The long, low room smells of nets, ale and fish smoke, and the fire is burning well.

? rain: Rain drums on the roof, and now and then a drop comes down the chimney and spits in the fire.

? season = spring and !dark: The villas are hiring. At one table, the people who were picked this morning are telling each other what the cook at the third house is like. The fishermen at the other have stopped their own talk to listen, and they don't look pleased.
? season = spring and dark: One table is getting up to go, because the villas want their floors scrubbed by sunrise. The fishermen watch them leave, and then spread out.
? season = summer and !dark: The room is nearly empty. Anybody with a clean apron is down at the villas, and the only customers are three old fishermen, sharing a jug in the cool.
? season = summer and dark: Both tables are full. The villa workers have wages to spend and are buying rounds for each other. The fishermen pay for their own.
? season = autumn and !dark: The villas have started paying people off. At one table, a girl is dividing her last wages into small heaps, one for each month until spring. The fishermen at the other are talking about nets.
? season = autumn and dark: Both tables are busy and neither is talking to the other. A boy goes back and forth across the gap, carrying the salt.
? season = winter and !dark: Half the village is in here, because one fire is cheaper than forty. Most of them have a single mug, and they're making it last until supper.
? season = winter and dark: Both tables have been pulled up to the fire, and the gap between them has shrunk to a foot. Two fishermen come in, wet to the knee, and hang up their coats. They haven't brought any fish.

? !met_garrick: A very large half-orc is standing behind the barrels, wiping a mug that already looks clean. He's about forty, with small, worried eyes, a soft face, and two fingers missing from his left hand.

? !met_garrick: "Mind your head!" The warning comes just as you catch your forehead on the beam. "Oh, I'm sorry. I saw you coming, too. Are you all right?"

? !met_garrick: "I think so." You rub your forehead. "I'm ${name}. I was a moment ago, anyway."

? !met_garrick: He laughs. "Garrick Tench. This is my place. Ale's a copper a mug, and the fish came in this morning. Sit anywhere you like." He glances at the tables. "Well, the fishermen usually have that one. And the folk who work down at the villas have the other. But you sit where you like."

? met_garrick: Garrick Tench looks up from the barrels as you duck under the beam. He greets you by name and reaches for a clean mug.

? heard_lady and !met_tilda and (season != summer or dark): At the end of the fishermen's table, a thin woman with her hair tied up in a red cloth is drinking alone. Garrick notices you looking. "That's Tilda, Dickon's mother. You know Dickon? The lad at the Blue Heron." He drops his voice. "Best leave Mistress Lisle out of it if you get to talking."
? met_tilda and (season != summer or dark): Tilda is in her usual place at the end of the fishermen's table. She gives you one nod.
set met_garrick
-> hall_menu

# hall_menu
- [1 Copper Bit] Buy a mug of ale. [~10 min] [+1 CHA for 4h] -> ale
- if season = summer: [3 Copper Bits] Buy a plate of smoked fish and bread. [~20 min] [+2 Temp HP, +1 CON for 4h] -> fish
- if season != summer: [2 Copper Bits] Buy a plate of smoked fish and bread. [~20 min] [+2 Temp HP, +1 CON for 4h] -> fish
- if !asked_tables or !asked_boat or !asked_villas or !asked_winter: Talk with Garrick. -> talk
- if heard_lady and !met_tilda and (season != summer or dark): Talk to Tilda about her son and the Blue Heron. -> tilda
- if dark: Sit in on the dice at the far end of the room. -> dice
- Go back out to the village green. -> out

# ale
The ale is brown and thin, and cool from the barrel. It goes down easily after the salt and smoke in the air.

[b][Ale Drunk: +1 CHA for 4 Hours][/b]
-> hall_menu

# fish
? season != summer: The fish comes split and smoked almost black, on a slab of brown bread to catch the oil. The flesh is oily and hot from the fire, and it comes off the bones in flakes.
? season = summer: The fish comes split and smoked almost black, on half as much bread as you were expecting. "Sorry about the bread," says Garrick. "Flour costs twice as much when the villas are open. I gave you a bigger fish."

[b][Meal Eaten: +2 Temporary HP | +1 CON for 4 Hours][/b]
-> hall_menu

# dice
Four people are playing on an upturned fish box: two from one table and two from the other. It's the only place in the room where they mix, and the talk stays on the game.

- Put your coins down and play. [DC 10] [~15 min] -> pass: dice_win | fail: dice_lose
- Leave them to it. -> hall_menu

# dice_win
The dice go your way three times running. A fisherman whistles, and you scoop up the coins before anyone can suggest a fourth.

[b][🎲 Dice Wager Won: +8 Copper Bits][/b]
-> dice

# dice_lose
You throw well enough until it matters. A girl in a villa apron sweeps up the coins, and the fisherman beside her tells her well done.
-> dice

# talk
? !talked_once: You lean on the nearest barrel. Garrick puts down his cloth. "What can I do for you?"
? talked_once: You lean on the nearest barrel, and Garrick comes over, wiping his hands.
set talked_once
-> talk_menu

# talk_menu
- once if !asked_tables: "Does it matter where I sit?" -> t_tables
- once if !asked_boat: "What happened to the boat over your door?" -> t_boat
- once if !asked_villas: "Ever get any of the lords from the villas in here?" -> t_villas
- once if !asked_winter: "What do people here do for money in the winter?" -> t_winter
- if !asked_tables or !asked_boat or !asked_villas or !asked_winter: Let him get back to his barrels. -> talk_end
- if asked_tables and asked_boat and asked_villas and asked_winter: Somebody calls for ale. Let him go. -> hall_menu

# t_tables
set asked_tables
"Does it matter where I sit?" you ask. "I'd hate to find out halfway through a mug that I've taken somebody's place."

"Oh, you'll be fine. It's each other they won't sit with." Garrick leans a little closer. "I used to push the tables together for supper. Then we had a fight in here two summers back."

"Must've been quite a fight if you're still seating them apart."

"I thought they'd have made up by now. Only every summer somebody puts up another stretch of railing down by the villas. You go to pull your boat up where you've always done and you can't get at the shore."

"And then you come in here for supper and there's the fellow who put it up."

"Well, that's just it. Half the time all he's done is wash their dishes." Garrick glances over his shoulder. "If somebody offered me good wages and I had little ones to feed, I'd take the work. I do wish they'd see that."
-> talk_menu

# t_boat
set asked_boat
"What happened to the boat over your door?" you ask. "I could put my head through that hole."

"She was mine," says Garrick. "I fished for eleven years. Three summers ago, one of the lords took his pleasure boat out and ran right into her. Down she went."

He holds up his left hand. "Got these two caught in a rope as she went over. I don't suppose he saw me till he was right on top of me."

"Well, he knew you were there afterwards. Did he pay for a new boat?"

"He sent a man round with two silver marks."

"Two? What's a boat like that cost?"

"About sixty."

"I'd have taken the two and gone round to his house for the other fifty-eight."

"That's just what my wife said." Garrick rubs his thumb over the stumps. "He's a lord, though. How was I going to make him pay? We sold the nets and opened up here instead. We do all right."

He runs his cloth round the rim of a mug. "I still wake up about the time I'd be putting out."
-> talk_menu

# t_villas
set asked_villas
"Ever get any of the lords from the villas in here?" you ask. "I doubt they get ale for a copper at the Blue Heron."

"Two young ones came in last summer. Wanted to see how the fishermen lived, they said. Bought a round for the whole room. Very polite, both of them."

"How long did they sit there watching everybody drink it?"

Garrick laughs. "Oh, the men were glad to see the back of them. Mind you, I'd sooner have those two back than the fellow who came in the week after."

"Didn't buy his round?"

"He wanted to buy the whole place. Owns one of the villas down the way. He'd pull this down and build a boathouse here." Garrick picks at a splinter on the barrel. "I told him no. Now he keeps writing to me. Every time I open a letter the price has gone up."

"I'd be looking forward to the next one."

"Oh, I wish he'd stop. I'm running out of ways to tell him."

"You're sure you won't sell, then?"

"Well, where would everybody go?"
-> talk_menu

# t_winter
set asked_winter
"What do people here do for money in the winter?" you ask. "I can't see those fine folk paying anybody to scrub an empty house."

"They fish," says Garrick.

"You can make a living off what you catch in winter?"

"Well, some of them go out at night, and they..."

One of the fishermen has turned round on his stool.

Garrick picks up a mug. "I couldn't tell you what they earn."

You give him a moment. He keeps wiping the mug.

"Fair enough," you say. "I'd sooner be in here by the fire myself."

The fisherman turns back to his table.
-> talk_menu

# talk_end
"I'll let you get back to work," you say.

"Shout if you need anything," says Garrick.
-> hall_menu

# tilda
set met_tilda
You cross the room to the woman in the red cloth. She's about forty-five, all bone and muscle, and her knuckles are scarred with small white cuts.

"You're Dickon's mother, aren't you?" you say. "Honora tells me he's a good worker."

"He is. I wish he'd work somewhere else."

"You don't care for Mistress Lisle, then?"

"I don't care for any of them." Tilda looks you in the eye. "My father used to tie his boat up where she's got that lawn. Her grandfather put a railing up. Shut us out."

"Honora told me your father had to sell the boat."

"Did she tell you we went hungry for two winters?"

"She didn't say how long."

Tilda sets her mug down. "What did she say?"

- "She said she had a lawn to play on while you went without supper." -> tilda_a
- "She'd build another landing if she had the money." -> tilda_b
- "Go and ask her. I think she'd tell you." -> tilda_c

# tilda_a
set tilda_knows
"She said she had a lawn to play on while you went without supper."

"She said that?"

"Her very words were, 'I had the lawn to play on, and Dickon's mother had no supper.'"

Tilda looks down into her mug. "First time I've heard of a Lisle admitting it."

"I think she's ashamed of it. She did take the railing down."

"I know she did." Tilda turns the mug between her hands. "Didn't give my father his boat back."

"No," you say. "It didn't."

She pushes the next stool out with her foot. You sit with her for a while, and neither of you talks much.
-> hall_menu

# tilda_b
set tilda_landing
"She'd build another landing if she had the money," you say. "She took the railing down and found the whole thing had rotted away."

"The planks went. The posts are sound."

"After all that time in the water?"

"Good oak. My father helped put them in. I went out and checked them last spring."

"Well, a few loads of planks ought to come a good deal cheaper than a whole new landing."

"Still more than we've got."

"Does Honora know she can use the old posts?"

"Couldn't say. I've never spoken to her."

"If you ever do, I'd start with the bit about the oak."
-> hall_menu

# tilda_c
set tilda_door
"Go and ask her," you say. "I think she'd tell you. She told me, and she hardly knows me."

"I've never set foot in that house. When I go for Dickon, I wait at the gateposts."

"Well, it's an inn now. They'll let anybody in. You've got the proof standing right here."

Tilda looks at you for a long moment. "Say I go in. What do I say to her?"

"Tell her it was two winters."

She turns her mug around on the table. "I'll think about it."
-> hall_menu

# out
You duck under the beam and come out beneath the skiff. The green is a short walk away between the cottages.

That's the end of the draft.

- Go back in. -> hall
- Start again with another season. -> start_again

# start_again
unset met_garrick
unset met_tilda
unset talked_once
unset heard_lady
unset dark
unset rain
unset asked_tables
unset asked_boat
unset asked_villas
unset asked_winter
unset tilda_knows
unset tilda_landing
unset tilda_door
-> start
```
