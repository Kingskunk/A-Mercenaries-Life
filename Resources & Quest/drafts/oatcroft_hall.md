# The Village Head's Hall · Playable Draft (Oatcroft)

Play this from the Story Boards server (`/draft#file=drafts/oatcroft_hall.md`). The settlement plan is `OATCROFT_SETTLEMENT_PLAN.md`.

The hall on Oatcroft's green: the notice board, and the place where the village and the villas bring their complaints about the shore. No quest starts here.

## Stand-ins for things the game tracks

- `season` and `rain` stand for `current_season` and the weather. The start menu sets them.
- `v2`, `v3` and `v4` stand for the clock. In the game, what Marta is doing changes with the hour. Here, it changes each time you go back in.
- `met_marta` and the `asked_` flags would become `oc_hl_` variables.

## Marta Berrin

- Dwarf, about sixty, short and solid, with a grey braid. Village head for nine years.
- **Patient and very stubborn.** She doesn't raise her voice and she doesn't give up.
- **She trusts what she can measure.** She was a stonecutter, and she was paid by the yard.
- **Fair, even when it annoys both sides.** The first visit shows her doing it.
- **How she talks:** slowly, in short, complete sentences. She lets people finish, then asks one practical question. She doesn't joke, but she'll smile at a good one.
- **Her weak spot:** she cut the stone for three of the railings she now complains about.

## Notes for the build

- Stands on the green, so the button is on the hub's menu, and walking back out needs its own line.
- Open Morning through Afternoon. Shut at dusk, at night, on the rest day and in dangerous weather (`closed`, `closed_rest`, `closed_storm`).
- Uses the shared village gathering hall picture. The description matches it.
- The notice board is the shared one every village uses. The hall also puts Oatcroft on the sidebar's Town card.
- The advice you give Marta about the Countess is not remembered.
- "Marta" is in the random name list (`names-data.js`), so add it to `RESERVED` there.

```play
let name = Rowan

# start
[b]THE VILLAGE HEAD'S HALL · PLAY DRAFT[/b]

Pick a season. Go out and back in to see what changes on a second visit.

- Autumn. This is when most players first arrive. -> s_autumn
- Autumn, in the rain. -> s_autumn_rain
- Winter. -> s_winter
- Spring. -> s_spring
- Summer. -> s_summer
- Come by at night, when it's shut. -> closed
- Come by on the rest day. -> closed_rest
- Come by in a storm. -> closed_storm

# s_autumn
set season = autumn
-> hall

# s_autumn_rain
set season = autumn
set rain
-> hall

# s_winter
set season = winter
-> hall

# s_spring
set season = spring
-> hall

# s_summer
set season = summer
-> hall

# closed
[b]◈ THE VILLAGE HEAD'S HALL[/b]

The door is locked and the windows are dark. A paper nailed to the door says the hall is open from morning until late afternoon.

- Start again. -> start_again

# closed_rest
[b]◈ THE VILLAGE HEAD'S HALL[/b]

The door is locked for the rest day. A paper nailed to it says the hall opens again in the morning.

- Start again. -> start_again

# closed_storm
[b]◈ THE VILLAGE HEAD'S HALL[/b]

The shutters are barred, and the wind is rattling every one of them. Nobody answers your knock.

- Start again. -> start_again

# hall
[b]◈ THE VILLAGE HEAD'S HALL[/b]

The village head's hall is the biggest building on the green. Inside there are two long tables, a hearth, and a row of benches under the windows. A wooden rack on the back wall is pinned with notices.

Nine ropes hang side by side from one of the roof beams, with knots tied all the way down them. The first nearly touches the floor. Each one after it is a little shorter, and the ninth stops not much past halfway.

? rain: Rain runs off the roof in front of the windows.

? season = spring: A heap of wooden stakes lies by the door, with rags tied to them. Each has a label saying where somebody pulled it up.
? season = summer: A set of scales stands on the second table, and people are waiting beside it to have their bread weighed. At summer prices, they want to be sure of a full loaf.
? season = autumn: People who have been paid off at the villas are sitting along the benches, waiting for somebody to check that their wages are right.
? season = winter: Small sacks of barley are stacked along one wall. A notice above them says a family can borrow one now and bring one back after the harvest.
-> first

# hall_back
[b]◈ THE VILLAGE HEAD'S HALL[/b]

The hall is warm and plain, with its two long tables, the notice rack on the back wall and the nine knotted ropes hanging from their beam.

? rain: Rain runs off the roof in front of the windows.

? season = spring: A heap of wooden stakes lies by the door, with rags tied to them. Each has a label saying where somebody pulled it up.
? season = summer: A set of scales stands on the second table, and people are waiting beside it to have their bread weighed. At summer prices, they want to be sure of a full loaf.
? season = autumn: People who have been paid off at the villas are sitting along the benches, waiting for somebody to check that their wages are right.
? season = winter: Small sacks of barley are stacked along one wall. A notice above them says a family can borrow one now and bring one back after the harvest.

? !v2 and !v3 and !v4: Marta Berrin is writing a letter. She nods to you and finishes the line she's on.
? v2: An old man is telling Marta Berrin about his neighbor's fence. She lets him get all the way to the end, and then asks him how far it leans.
? v3: Marta Berrin is rubbing grease into a long measuring rope, and testing each knot with her thumb.
? v4: A fisherman is standing at the near table with his cap in his hands while Marta Berrin looks through a box for his papers.
-> hall_menu

# first
Two men are standing at the near table, both talking at once. One is in a grey coat with polished buttons. The other is a young fisherman in wet boots. The dwarf woman sitting across from them is about sixty, short and solid, with a thick grey braid. An old stone chisel holds down the papers in front of her. She waits until they've both run out of breath.

"You first," she says to the man in the coat.

"His boat has scraped the paint off my master's railing. I want it paid for."

"The wind pushed me into it!" says the fisherman. "And there wasn't any railing there last year!"

- Sit down on a bench and wait your turn. -> first_bench
- Have a look at the ropes while they argue. -> first_ropes

# first_bench
You take a seat by the window. The woman next to you moves her basket over. "They were in here last week as well," she whispers.
-> first_end

# first_ropes
You walk along the row of ropes. The knots are evenly spaced, and somebody has tied every one of them with care. You count twenty-one on the first rope and twelve on the last.
-> first_end

# first_end
"How much is the paint?" asks the dwarf.

"Three coppers," says the man in the coat.

She turns to the fisherman. "Did you hit the railing?"

"Yes, but..."

"Then you'll pay him three coppers." She waits for him to count them out. Then she looks at the man in the coat. "I've measured that railing. It's four yards longer than it was last year. Who said your master could do that?"

"Nobody said he couldn't."

"I'm saying it now. I'll put it in writing, and you can take it to him."

"He won't move it back."

"I know," she says. She writes it out anyway, and takes her time over it.

=== Wait for them to leave…

The two men go out without looking at each other, and the dwarf turns to you.

"Thank you for waiting. I'm Marta Berrin, the village head. What do you need?"

"I'm ${name}. I only came in to read the notices." You look at the door, which is still swinging. "Neither of those two seems happy. I wouldn't expect them to buy you drinks anytime soon."

She smiles. "No, they won't. The notices are on the back wall, ${name}. Take any job you like the look of."
set met_marta
-> hall_menu

# hall_menu
- Look over the notice board on the back wall. [~5 min] -> board
- if !asked_ropes or !asked_countess or !asked_chisel: Talk with Marta. [~5 min] -> talk
- Go back out to the green. -> out

# board
The notices are pinned up in straight rows, with the newest at the top. Most of them are village business. Any paid work goes at the right-hand end.

[i]The game's shared notice board opens here, with its usual jobs.[/i]
-> hall_menu

# talk
You sit down across from Marta. She puts her work to one side and gives you time to start.
-> talk_menu

# talk_menu
- once if !asked_ropes: "What are the ropes for?" -> t_ropes
- once if asked_ropes and !asked_countess: "Does the Countess know about the shore?" -> t_countess
- once if !asked_chisel: "Is that a chisel on your papers?" -> t_chisel
- if !asked_ropes or !asked_countess or !asked_chisel: Let her get back to work. -> talk_end
- if asked_ropes and asked_countess and asked_chisel: Somebody else needs her. Give up your seat. -> hall_menu

# t_ropes
set asked_ropes
"What are the ropes for?" you ask. "I've been trying to work it out since I came in."

"They show how much of the shore we have left," says Marta. "There's a knot for every ten yards where the village can still bring in a boat. I measure it once a year and hang up a new rope."

You look from the first rope to the last. "That's a lot of shore to lose in nine years."

"It's ninety yards."

"If somebody took ninety yards in one night, you'd have the whole village down there with torches."

"They take a little at a time. Every one of them tells me it's only a few yards." She looks up at the beam. "I used to read out the numbers at meetings, and people argued about them. They don't argue with the ropes."
-> talk_menu

# t_countess
set asked_countess
"Does the Countess know about the shore?" you ask. "It's her village. I'd want to know if my guests were walking off with it."

"I write to her every spring, and I send her the numbers."

"What does she say?"

"Her secretary answers. He thanks me for my letter and says the Countess is considering it."

"Every year?"

"Every year. The words are always the same." Marta straightens the papers in front of her. "Her own railing has never moved. I put that in the letters too, because it's true. But the people who do move theirs are her friends, and I think she'd sooner not hear about it."

She looks at you. "What would you do?"

- "I'd stop writing and talk to her when she's here in the summer." -> t_countess_talk
- "I'd send her the ropes instead of a letter." -> t_countess_ropes
- "I'd give up. I think you've had your answer." -> t_countess_stop

# t_countess_talk
"I'd stop writing and talk to her when she's here in the summer," you say. "It's harder to say no to somebody's face."

"She has guards with her wherever she goes."

"Then ask the guards. The worst they can do is send you home, and you live here."

Marta thinks about it for some time. "I wish it were that easy," she says. "But maybe you're right. I should have asked."
-> talk_menu

# t_countess_ropes
"I'd send her the ropes instead of a letter," you say. "Her secretary can answer a letter without ever showing it to her. Let him try that with a crate of rope."

That gets a smile. "He'd have to tell her about it."

"He'd have to ask her where to put it."

"I'd need to make copies first," says Marta. She pulls a sheet of paper toward her and writes that down.
-> talk_menu

# t_countess_stop
"I'd give up," you say. "I think you've had your answer. She just hasn't said it out loud."

"You may be right."

"But you're going to write to her again."

"In the spring," says Marta. "If I stop, people will say that nobody here ever complained. The next village head will need those letters."

You can't find much wrong with that. "Then I hope he's as stubborn as you are."
-> talk_menu

# t_chisel
set asked_chisel
"Is that a chisel on your papers?" you ask. "I've seen people use a rock."

"I'm a stonecutter," says Marta. "I came here thirty years ago to make the two gateposts at the top of the drive."

"Those are yours? They're better made than most of the village."

"They took me half a year. By the time I'd finished, I'd met my husband, so I stayed." She picks up the chisel and turns it over. "Then the villas paid me to cut the stone that three of those railings stand on. I got so much for every yard."

You glance up at the ropes. "Does the village know that?"

"I told them before they chose me. Some of them still bring it up." Marta looks at the ropes too. "It was good money."
-> talk_menu

# talk_end
"I'll let you get back to it," you say, and get up.

Marta nods and reaches for her pen.
-> hall_menu

# out
You go back out to the green. The well is straight across from the door.

That's the end of the draft.

- if !v2 and !v3 and !v4: Go back in later on. -> back_2
- if v2: Go back in later on. -> back_3
- if v3: Go back in later on. -> back_4
- if v4: Go back in later on. -> back_1
- Start again with another season. -> start_again

# back_1
unset v4
-> hall_back

# back_2
set v2
-> hall_back

# back_3
unset v2
set v3
-> hall_back

# back_4
unset v3
set v4
-> hall_back

# start_again
unset met_marta
unset rain
unset v2
unset v3
unset v4
unset asked_ropes
unset asked_countess
unset asked_chisel
-> start
```
