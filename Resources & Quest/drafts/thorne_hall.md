# Thorne Hall · Playable Draft (Addercombe)

Play this from the Story Boards server (`/draft#file=drafts/thorne_hall.md`). The outline is `quests/thorne_hall.md`, which explains the earlier quests and every person here.

The player has finished *Double Watch* honestly, and Sir Gervase has told him there's a room for him at the Hall. This is what he finds: his own room, training in the yard, a day's work for a few coppers, and four people to talk to. No quest starts here.

**Built into the live game 2026-12-25** (`web/mygame/scenes/harwick/addercombe/thorne_hall.txt`). The live scene now holds the prose; edit it there.

## Stand-ins for things the game tracks

- `season`, `time` and `sky` stand for `current_season`, the clock and the weather. The start pages set them.
- `bennet` is `well`, `hurt` or `dead`, from how *Double Watch* went. `hurt` lasts for two weeks after the quest.
- `tip` is what the player told Bennet about staying awake: `moving`, `onion` or `company`.
- `sent_back`: the refugee family was sent back over the border.
- `names_cut`: the player shamed Sir Gervase about the three dead men, and a month has gone by.
- `caster`: the player is a wizard, a bard or a warlock.
- `levy_day` and `rest_day` stand for the day of the week.
- `train` and `guest` count through the six training sessions and the six visitors at the gate.
- `trained` and `worked` mean "already done today". The "Let a day go by" button clears them.

## The four of them

- **Sir Gervase** is formal and careful, and he chooses his words before he starts. When something sounds funny, he means it seriously.
- **Elinor** is quick, blunt and impatient. She answers before he's finished asking.
- **Lady Cecily** is warm and practical. She asks a plain question and waits for the answer.
- **Bennet** is earnest and a bit shy. He takes everything he's told as if it were true.
- **None of them is joking.** The jokes are the player's, and he drops them when the subject is serious.

## Notes for the build

- The first hot meal, and the one that comes with a job, count as proper meals.
- In the room: the bed, washing, fresh water, waiting, and the 200-pound chest. The usual 4-hour training alone is offered there too, with the text the inns use.
- Training in the yard is 2 hours, once a day, and it counts as one normal session. When the player has nothing left to learn at his level, it uses the line that every other place uses.
- The training sessions repeat, so nobody is quoted in them. The six visitors at the gate come once each. After that the watch is quiet. They only come in dry, clear weather; on any other day nobody climbs the hill.
- The practice blade Bennet finishes is only described. It isn't an item.
- The foreman is described the first time only (`met_foreman`).
- The lines marked "by the hour" rotate in the game. Here they follow the season.
- Nobody here mentions that Toby was hanged.
- The player's answers in the talks aren't remembered.
- **New here, not in the outline:** the foreman is a half-orc woman, the roof would cost eleven crowns, and there are names burned over the six coat hooks.

```play
let name = Rowan
let stand_ins = season, time, sky, bennet, tip, sent_back, names_cut, caster, levy_day, rest_day
let known_names = Gervase, Elinor, Bennet, Toby, Marion, Thorne, Liv, Reyner, Cole, Barker

# start
[b]THORNE HALL · PLAY DRAFT[/b]

How did Bennet come home from Carrowmark?

- He came home safe. -> b_well
- He came home hurt, less than two weeks ago. -> b_hurt
- He didn't come home. -> b_dead

# b_well
set bennet = well
-> pick_tip

# b_hurt
set bennet = hurt
-> pick_tip

# b_dead
set bennet = dead
set tip = company
-> pick_more

# pick_tip
What did you tell him about staying awake?

- "Keep moving, and never sit down." -> tip_moving
- "Chew a raw onion." -> tip_onion
- "I'm great company." -> tip_company

# tip_moving
set tip = moving
-> pick_more

# tip_onion
set tip = onion
-> pick_more

# tip_company
set tip = company
-> pick_more

# pick_more
set train = one
set guest = one
Turn on anything else that's true, and then go on.

? sent_back: On: the refugee family was sent back.
? names_cut: On: the names have been cut over the door.
? caster: On: you fight with magic.
? levy_day: On: the village levy trains today.
? rest_day: On: it's the rest day.

- if !sent_back: The refugee family was sent back over the border. -> on_sent
- if !names_cut: You shamed Sir Gervase about the three dead men, a month ago. -> on_names
- if !caster: You fight with magic. -> on_caster
- if !levy_day and !rest_day: The village levy trains today. -> on_levy
- if !levy_day and !rest_day: It's the rest day. -> on_rest
- Go on. -> pick_season

# on_sent
set sent_back
-> pick_more

# on_names
set names_cut
-> pick_more

# on_caster
set caster
-> pick_more

# on_levy
set levy_day
-> pick_more

# on_rest
set rest_day
-> pick_more

# pick_season
Which season is it?

- Spring. -> s_spring
- Summer. -> s_summer
- Autumn. -> s_autumn
- Winter. -> s_winter

# s_spring
set season = spring
-> pick_time

# s_summer
set season = summer
-> pick_time

# s_autumn
set season = autumn
-> pick_time

# s_winter
set season = winter
-> pick_time

# pick_time
What time is it?

- Day. -> t_day
- Evening. -> t_evening
- Night. -> t_night

# t_day
set time = day
-> pick_sky

# t_evening
set time = evening
-> pick_sky

# t_night
set time = night
-> pick_sky

# pick_sky
And the weather?

- Clear. -> w_clear
- Rain. -> w_rain
- Fog. -> w_fog
- Snow. -> w_snow
- A storm. -> w_storm

# w_clear
set sky = clear
-> village

# w_rain
set sky = rain
-> village

# w_fog
set sky = fog
-> village

# w_snow
set sky = snow
-> village

# w_storm
set sky = storm
-> village

# village
[b]◈ ADDERCOMBE[/b]

(The village street, with one new line on its menu.)

- [b]Thorne Hall[/b]: up the hill to your room, the yard and the Thornes. [~10 min] -> gate
- The same, with a bounty prisoner in tow. -> gate_prisoner
- Change the season, the hour or the weather. Everything you've done is kept. -> pick_season
- Start again from the first visit. -> start_again

# gate_prisoner
The man at the gate looks at you, and then at the prisoner, and then at the rope. "You can come in," he says. "That one can't. Sir Gervase won't have anybody tied up in the house."

-> village

# gate
? time = night and !been_up: Someone is standing at the gate with a lantern. He lifts it to have a look at your face, and then he opens up before you've said a word.
? time = night and !been_up: "Sir Gervase said to let you in, whatever time you came," he tells you, keeping his voice down. "They're all in bed. I'll show you where to go."

? time != night and !met_cecily: You're about to give your name to the man at the gate when he opens it for you.
? time != night and !met_cecily: "He said you'd come," he tells you. "You don't have to stop here. Just walk in."

? time != night and met_cecily: The man at the gate gives you a nod and lets you through.
? names_cut and seen_names and time != night: The names are up there over the door, cut deep into the stone.

? time = night and been_up: The man on the gate knows you by now. He lifts the latch and goes back to watching the road.

? names_cut and !seen_names and time != night: There's something new over the door of the hall. Somebody has cut a row of names into the stone, deep and very straight, and the letters are still pale. [i]DAN CUTLER. PETER LOWE. AMIS DUNN. TOBY BARKER.[/i]
? names_cut and !seen_names and time != night and bennet = dead: There's one more at the end. [i]BENNET COLE.[/i]

- if time = night and !been_up: Follow him in. -> night_first
- if time = night and been_up: Go in quietly. -> hall_night
- if time != night and !met_cecily: Go in. -> hall_first
- if time != night and met_cecily and (!names_cut or seen_names): Go in. -> hall
- if time != night and met_cecily and names_cut and !seen_names: Stop and read them. -> names

# names
set seen_names
You're still looking up when Sir Gervase comes out and stands next to you.

"It took the mason two days," he says. "Two days. I put it off for thirty years."

"They look right up there," you tell him.

"They should have been there when I was twenty-four." He reads them through from the beginning. You can see his lips move. "Their families came up to see it. I'd thought they might be angry with me, and I'd have deserved it. They thanked me." He shakes his head. "They should have thanked you."

"I only asked where they were."

"Yes," says Sir Gervase. "Nobody else had."

He holds the door open for you.
-> hall

# night_first
set been_up
[b]◈ THORNE HALL[/b]

The long room is dark, except for the last of the fire. You follow the lantern past the row of old armor, up a narrow stair at the far end, and along to a door that's already open.

"That's yours," the man whispers. "There's water in the jug. And watch out for that top step on the way down. It's higher than the rest."

He's right about the step. You find it with your toe a moment later, when you go back to pull the door shut.

=== Look around your room…
-> room

# hall_first
[b]◈ THORNE HALL[/b]

It's the same long, high room, and it's still mostly empty. The old armor is lined up along the wall under the faded banner. Just inside the door there are six coat hooks, with a name burned into the wood over each of them.

? bennet != dead: Nobody has hung anything on Toby's.
? bennet = dead: Nobody has hung anything on Toby's, or on Bennet's.

Sir Gervase is reading by the fire. He gets to his feet when he sees you, and he comes the whole length of the room to shake your hand.

"${name}," he says. "Good. You came."

"You did say whenever I liked," you say.

"I did." He looks around the hall as if something in it might tell him what to say next. "There's a room for you. My wife has seen to it. She's seen to all of it, if I'm honest. I only made the offer."

A woman has come out of the kitchen while he was talking. She's human, about fifty by the look of her, small and freckled, with brown eyes and her sleeves rolled up. Her copper hair is going white. It's the same color as Elinor's, so you can guess who she is.

"Cecily, this is ${name}," says Sir Gervase. "${name}, this is Lady Cecily, my wife."

Lady Cecily walks straight up to you and puts the back of her hand against your forehead. Then she looks carefully into one of your eyes, and then into the other.

"You haven't got a fever," she says. "When did you last have something hot to eat?"
set met_cecily

- "I'm all right, my lady. Really." -> first_fine
- "Is that an offer?" -> first_offer
- "Do I look that bad?" -> first_bad

# first_fine
"I'm all right, my lady," you say. "Really."

"That's not what I asked you," says Lady Cecily. She isn't cross about it. She just goes on waiting.

You have to think. "I'm not sure," you admit.

"Then it's been too long. Sit down."
-> first_soup

# first_offer
"Is that an offer?" you ask.

"It's soup," says Lady Cecily. "There's plenty of it. Sit down."
-> first_soup

# first_bad
"Do I look that bad?" you ask.

"No. You look tired." She takes hold of your elbow and steers you toward the table. "People always tell me they're fine, so I've stopped asking them that. Sit down."
-> first_soup

# first_soup
You sit. The soup is thick with beans, and it's so hot that you have to blow on it. Sir Gervase takes the chair across from you, and he seems relieved that everybody has something to do.

? bennet = dead: Lady Cecily puts her hand on the bench next to you. "Bennet used to sit here," she says. "I'm telling you now, so that you don't have to wonder if you can say his name. You can. We do."

? bennet = dead: You put the spoon down. "He was a good man to stand next to," you say. "I'd have liked to bring him back to you."

? bennet = dead: "I know you would," says Lady Cecily. Sir Gervase is looking at the fire. Nobody says anything else about it, but nobody gets up, either.

? sent_back: "My husband told me about the family you met up there," Lady Cecily says. "He didn't know what the little girl was called."

? sent_back: "Liv," you say. "She's eight."

? sent_back: "Liv," says Lady Cecily. She nods slowly. "Thank you. I wanted to know."

When the bowl is empty, she takes it out of your hands. "Come on," she says. "I'll show you upstairs."

=== Follow Lady Cecily upstairs…
? !been_up: She takes you up a narrow stair at the far end of the hall. "Mind the top step," she says. "It's higher than the rest." At the end of the passage she opens a door for you.
? been_up: She takes you up the narrow stair at the far end of the hall, and you both lift your feet for the high step at the top. "So you've already slept here," she says. "Was it warm enough?" She goes over and feels the blankets for herself.

? !been_up: It's a small stone room with a real bed in it. "The bed's been aired, and the window sticks, so push it at the bottom," says Lady Cecily.
? been_up: "The window sticks," says Lady Cecily, "so push it at the bottom."

She puts her hand on the lid of a big oak chest at the foot of the bed. "This is for your things. Leave whatever you like in it, for as long as you like. Nobody in this house will open it."

"And what do I owe you for all this?"

"Nothing. My husband offered it to you."

"He might have been carried away," you say. "It was a big day."

"He was," says Lady Cecily. "He meant it, though. He's asked me three times if I think you'd want a second pillow."

You look at the bed. There are two pillows on it.

She lets you have a moment with that. "There's work if you want it," she tells you from the door. "It's written up on the slate in the yard every morning. It doesn't pay much, but you'd eat with us."
set been_up
-> room

# hall
[b]◈ THORNE HALL[/b]

? time = day: The long room is mostly empty, with the old armor along the wall and the faded banner hanging over it.
? time = evening: The long table has been cleared. Somebody has lit the candles at the fire end of the hall and left the rest of it dark.

? sky = rain: Rain drips through the planks at the far end, and into the bucket.
? sky = fog: Some of the fog has come in through the gaps between the planks.
? sky = snow: It's cold enough in here that the water in the bucket has frozen.
? sky = storm: The wind gets in between the planks at the far end, and the whole roof creaks.

? time = day: [i]One of these, by the hour:[/i]
? time = day and season = spring: Sir Gervase is by the fire with a pile of papers in front of him. Lady Cecily is going along the shelves in the kitchen, counting jars.
? time = day and season = summer: The front door has been propped open to let the warm air in. Sir Gervase is reading by the fire, and Lady Cecily is shelling peas at the table.
? time = day and season = autumn: The whole room smells of apples. Lady Cecily is laying them out in rows at the end of the table, and Sir Gervase has moved his papers to make room for them.
? time = day and season = winter: Sir Gervase has pulled his chair so close to the fire that his boots are steaming. Lady Cecily is cutting up an old blanket to make two smaller ones.

? time = evening: Sir Gervase is reading by the fire. Lady Cecily is sewing with her chair turned to the light, and Elinor is lying on her back on the bench and flicking sparks at a candle.
? time = day and sky = storm: Elinor has been driven in by the weather. She's walking up and down the hall with her practice blade, turning at the same stone every time.
-> hall_menu

# hall_menu
- if time = day: Go out to the yard. -> yard_door
- if !g_done: Talk to Sir Gervase. [~5 min] -> gervase
- if !c_done: Talk to Lady Cecily. [~5 min] -> cecily
- if !e_done and (time = evening or sky = storm): Talk to Elinor. [~5 min] -> elinor
- Go up to your room. -> room
- Walk back down to Addercombe. [~10 min] -> village

# hall_night
[b]◈ THORNE HALL[/b]

The hall is dark. The fire has burned down to a red glow at the far end, and the old armor shines a little when you walk past it. Everybody's asleep.

? sky = storm: The wind is howling in the chimney, and the whole roof creaks.
? sky = rain: You can hear the rain dripping into the bucket.

- Go up to your room. -> room
- Go back out, and down the hill to Addercombe. [~10 min] -> village

# room
[b]◈ THORNE HALL: YOUR ROOM[/b]

It's a small room with thick stone walls and a window over the yard. There's a proper bed with two pillows, a washbasin and a jug, a row of pegs behind the door, and the oak chest at the foot of the bed.

? time = day and sky != storm: You can hear practice blades knocking together down in the yard, and somebody being told to do it again.
? time = day and sky = storm: The window rattles in its frame. There's nobody down in the yard.
? time = evening: There's a line of light under the door, and the sound of people talking downstairs.
? time = night and season != summer: The house is quiet. Somewhere on the stairs a shutter is knocking in the wind.
? time = night and season = summer: The house is quiet, and the stone is still warm from the day.

? sky = rain: Rain runs down the little window.
? sky = snow: There's snow on the ledge outside.

(The chest opens from the inventory while you're here, like the storage at No. 7 Lantern Lane. It holds 200 pounds.)

- Sleep in your bed. [~8 hours] -> sleep
- Wash at the basin. [~10 min] -> wash
- Train alone in your room. [~4 hours] -> train_room
- if time != night and met_cecily: Go down to the hall. -> hall
- if time != night and !met_cecily: Go down to the hall. -> hall_first
- if time = night: Go down to the hall. -> hall_night

# sleep
You push the window shut from the bottom and get under the blankets. The bed is soft, and it warms up quickly, and you sleep well.

[i]And then one of these, by the hour you wake up:[/i]

Morning: You wake up to the smell of bread, and somebody's boots going past your door.

Day: The sun is high when you wake up. Somebody has left a jug of fresh water outside your door without knocking.

Evening: It's getting dark when you wake up. They're putting the bowls out downstairs.

Night: You wake up in the dark, with the whole house asleep around you.
-> room

# wash
You pour the jug into the basin and wash the road off your face, neck and hands. The water is cold enough to make you gasp, and the towel is clean.

[b][🧼 Washed Up: Hygiene Restored to Clean][/b]
-> room

# train_room
(The same page as in every inn room: four hours by yourself, with a description for your class.)
-> room

# yard_door
- if !seen_yard and bennet = dead and sky != storm: Go out to the yard. -> yard_first_dead
- if !seen_yard and bennet != dead and sky != storm: Go out to the yard. -> yard_first
- if seen_yard and sky != storm: Go out to the yard. -> yard
- if sky = storm: Go out to the yard. -> yard_storm

# yard_first
set seen_yard
[b]◈ THORNE HALL: THE YARD[/b]

The yard is a square of cobbles in front of the hall, with a low wall around it. There's a well in one corner and a rack of practice blades by the door, and somebody has nailed up a slate there for writing the day's work on.

"There you are!" Elinor calls from the middle of it. "I told my father you'd come."

? bennet = well: Bennet Cole puts down an armful of firewood and hurries over to shake your hand.
? bennet = hurt: Bennet Cole is sitting on the steps with a blanket around him. He starts to get up, holds his ribs, and sits down again. "I'm not allowed to do anything for two weeks," he tells you. "I'm not even allowed to carry the wood."

? tip = moving: "I still can't sit still for a whole meal," Bennet says. "You said never to sit down. I keep getting up in the middle and walking around the table."
? tip = moving: "I should have told you when to stop."
? tip = moving: "When do I stop?" Bennet asks. He really wants to know.
? tip = moving: "Now," you say. "You did it, Bennet. You can sit down."
? tip = moving and bennet = well: He thinks about it, and then he sits down on the steps with a long sigh.
? tip = moving and bennet = hurt: He thinks about it, and then he leans back on the steps with a long sigh.

? tip = onion: "I told the others about the onion," Bennet says. "Two of them tried it, when they were on the gate."
? tip = onion: "And did it work?"
? tip = onion: "They were awake all night." He frowns. "But nobody wanted to go and take over from them."
? tip = onion: "Then they got to stay awake even longer," you say. "It's a very good onion."

? tip = company: "You were, you know," Bennet tells you.
? tip = company: "I was what?"
? tip = company: "Great company. You said you would be." He's gone red. "I meant to tell you on the wagon."
? tip = company: "So were you," you say. "And I didn't even get a warning."

"Are you two finished?" asks Elinor. She has already picked out a practice blade for you.
-> yard_menu

# yard_first_dead
set seen_yard
[b]◈ THORNE HALL: THE YARD[/b]

The yard is a square of cobbles in front of the hall, with a low wall around it. There's a well in one corner and a rack of practice blades by the door, and somebody has nailed up a slate there for writing the day's work on.

Elinor is by herself, hitting a wooden post. She hits it again and again, much harder than she needs to. When she sees you she stops, and it takes her a moment to get her breath back.

"He always looked at the place he was going to hit," she says. "Every time, since we were little. I told him, and I told him." She wipes her face on her sleeve. "I'd let him win one now and then. I don't think he ever noticed."

"He'd have been furious."

"He'd have said thank you." She nearly smiles, and then she can't. "I told him not to do anything brave."

You wait.

"Was he scared?" asks Elinor.

- "No. He was too busy looking after somebody else." -> dead_no
- "Yes. He was scared, and he stood there anyway." -> dead_yes

# dead_no
"No," you say. "He was too busy looking after somebody else."

"Of course he was," says Elinor. She turns away and looks at the post for a while.
-> dead_end

# dead_yes
"Yes," you say. "He was scared, and he stood there anyway."

Elinor breathes out. "Good," she says. "I don't mean good. I mean, I'd have known it was a lie if you'd said no."
-> dead_end

# dead_end
Then she goes over to the rack, picks out a practice blade, and holds it out to you, handle first.

"Come on," she says. "I can't hit a post all day."
-> yard_menu

# yard
[b]◈ THORNE HALL: THE YARD[/b]

The yard is a square of cobbles with a low wall around it, a well in one corner, and the rack of practice blades by the door.

? sky = clear and season != winter: The sun is on the front of the hall, and the stone is warm when you lean on it.
? sky = clear and season = winter: The sky is a hard, bright blue, and your breath hangs in front of your face.
? sky = rain: Rain is bouncing off the cobbles and running down to the gate in little streams.
? sky = fog: The fog has swallowed the village. From here the hill stops at the gate.
? sky = snow: Somebody has swept a square clear in the middle, and the snow is already filling it in again.

? bennet = well: Elinor and Bennet are trading blows in the middle of the yard, while a few of the men stand around and tell them what they're doing wrong.
? bennet = hurt: Elinor is fighting two of the men at once. Bennet is watching from the steps with a blanket around him and a half-made practice blade across his knees.
? bennet = dead: Elinor is fighting two of the men at once, and she's winning.

? trained: You've trained enough for one day. Your arms are telling you so.

? rest_day: The slate by the door has been wiped clean for the rest day.
? !rest_day and worked: Somebody has drawn a line through your name on the slate. There's no more work for you until tomorrow.
? !rest_day and !worked and !levy_day: The slate by the door has two jobs on it today: the farm and the gate.
? !rest_day and !worked and levy_day: The slate by the door has three jobs on it today: the farm, the gate, and the village lads to be drilled.
-> yard_menu

# yard_menu
- if !trained and train = one: Train with them. [~2 hours] -> train_1
- if !trained and train = two: Train with them. [~2 hours] -> train_2
- if !trained and train = three: Train with them. [~2 hours] -> train_3
- if !trained and train = four: Train with them. [~2 hours] -> train_4
- if !trained and train = five: Train with them. [~2 hours] -> train_5
- if !trained and train = six: Train with them. [~2 hours] -> train_6
- if !worked and !rest_day: Work with the farm hands. [~4 hours | Athletics DC 11] -> pass: farm_good | fail: farm_bad
- if !worked and !rest_day: Stand watch at the gate. [~4 hours | Perception DC 11] -> watch
- if !worked and !rest_day and levy_day: Drill the village lads. [~4 hours | Athletics / Persuasion DC 12] -> pass: levy_good | fail: levy_bad
- if !e_done: Talk to Elinor. [~5 min] -> elinor
- if bennet != dead and !b_done: Talk to Bennet. [~5 min] -> bennet_talk
- Go back into the hall. -> hall
- (Draft only) Let a day go by. -> next_day

# next_day
unset trained
unset worked
-> yard

# yard_storm
[b]◈ THORNE HALL: THE YARD[/b]

The wind nearly takes the door out of your hand. The rack of practice blades has been carried inside, and there's nobody out here except for one man in the shelter of the gate, holding on to his hood.

? rest_day: The slate by the door has been wiped clean for the rest day.
? !rest_day and worked: There's no more work for you until tomorrow.
? !rest_day and !worked and !levy_day: The slate has two jobs on it: the barn and the gate.
? !rest_day and !worked and levy_day: The slate has two jobs on it: the barn and the gate. The third line, about the village lads, has been crossed out.

- if !worked and !rest_day: Work in the barn with the farm hands. [~4 hours | Athletics DC 11] -> pass: farm_good | fail: farm_bad
- if !worked and !rest_day: Take over at the gate. [~4 hours | Perception DC 11] -> watch
- Go back into the hall. -> hall
- (Draft only) Let a day go by. -> next_day_storm

# next_day_storm
unset trained
unset worked
-> yard_storm

# train_1
set trained
set train = two
Elinor marks out a square on the cobbles with her heel, no bigger than a cart. You have to stay inside it, and she doesn't.

She comes at you from every side, and each time you step over the line she stops, walks back, and starts again. By the end of the first hour you've stopped looking for the line and started to feel where it is. By the end of the second, she's the one who's breathing hard.
-> train_end

# train_2
set trained
set train = three
Two of the men take you on together. You can tell that they've done this before. One of them keeps you busy while the other one walks quietly around behind you.

You get hit in the back more times than you'd like to count, and then you start turning so that one of them is always in the other one's way. They're very pleased with you. They call over a third man.
-> train_end

# train_3
set trained
set train = four
? caster: Elinor won't let you stand still and cast. She walks straight at you with a practice blade, and you have to get the words out and the gesture right while she's trying to hit you on the arm.

? caster: The first dozen times, you lose the spell. Then you find out that you can do it moving backward, if you breathe in the right place. She makes you do it again, faster.

? !caster: Elinor puts down her blade, rolls up her sleeves, and throws sparks at you. They sting like nettles. You have to get across the yard and put a hand on her shoulder.

? !caster: It takes you a while to work out that she always breathes in first. After that you move when she does, and by the end you're getting there with only a few singed hairs.
-> train_end

# train_4
set trained
set train = five
? bennet = well: You spend the whole time with Bennet. He's fast and he never gets tired, and he does everything you show him exactly the way you showed him. It means you have to be sure you're doing it right yourself.

? bennet != well: You spend the whole time with the oldest of the men, a grey-bearded dwarf who hardly moves his feet. He doesn't need to. Whatever you do, his blade is already there, and he looks at you kindly until you try something better.

You go through the same three moves until your hands know them without you.
-> train_end

# train_5
set trained
set train = six
Everybody stands in a ring, with one person in the middle, and the others come in one at a time without any warning. When it's your turn, you last longer than you expected to, and then somebody gets you behind the knee.

You go around again, and then again. Nobody gets to sit out, and by the end the whole ring is laughing and soaked with sweat.
-> train_end

# train_6
set trained
set train = one
Sir Gervase comes out onto the steps to watch. After a while he walks down into the yard, and moves your back foot about an inch to the left with the toe of his boot.

You could have sworn that foot was in the right place already, and it's embarrassing how much better this is. He nods, and goes back to the steps, and you spend the next two hours getting used to having your foot in the right place.
-> train_end

# train_end
[b][🎯 Yard Training | 2 hours | Training 12 / 30 | 11:40 AM][/b]
-> yard

# farm_good
set worked
? !met_foreman: The foreman is a broad half-orc woman with a grey braid down her back. She looks at your arms, and then at your hands, and she seems to think you'll do.
? sky = storm: Nobody can work outside in this.

? sky = storm: You spend four hours in the barn with the farm hands, moving the full sacks away from the wall where the rain gets in. The foreman shows you how to get a sack up onto your shoulder without using your back, and after that you're nearly as quick as the others.
? sky != storm and season = spring: You go up to the orchard with the farm hands to cut the dead wood out of the apple trees. The foreman points at a branch, and you climb up and saw it off. She doesn't have to point at the wrong ones twice.
? sky != storm and season = summer: It's time to cut the hemp, and it's taller than you are. The foreman puts you at one end of the row, and you all walk forward in a line, cutting as you go. You keep up with them the whole way to the wall.
? sky != storm and season = autumn: The apples are ripe, and they all have to come down before the wind does it for you. The foreman gives you a ladder and a basket. You fill the basket, carry it down, and go back up until the trees on your row are bare.
? sky != storm and season = winter: The foreman hands you an axe and shows you a pile of logs as high as your chest. After that, you help two of the hands carry new planks up a ladder to the bad end of the roof. The pile is gone when you're done, and nothing is dripping into the bucket in the hall. The foreman says that it'll last until the next wind.

set met_foreman
The foreman counts four coppers into your hand. Then everybody goes in and sits down at the long table, and Lady Cecily puts a bowl of bean stew in front of you.

[b][💰 Paid: 4 Copper Bits][/b]
[b][🍲 A Hot Meal at the Long Table][/b]
-> after_work

# farm_bad
set worked
? !met_foreman: The foreman is a broad half-orc woman with a grey braid down her back. She looks at your arms, and then at your hands, and she seems to think you'll do.
? sky = storm: Nobody can work outside in this.

? sky = storm: You spend four hours in the barn, moving full sacks away from the wall where the rain gets in. The third one splits open on your shoulder. The foreman watches the barley run down the back of your neck, and hands you a broom.
? sky != storm and season = spring: You go up to the orchard to cut the dead wood out of the apple trees. The foreman points at a branch. You saw off the one next to it. There are blossoms on it. She gives you a rake and has you gather up the cuttings instead.
? sky != storm and season = summer: It's time to cut the hemp, and it's taller than you are. The foreman puts you in the middle of the line. By the end of the first hour, the others are waiting for you at the wall. By the end of the fourth, they've stopped waiting.
? sky != storm and season = autumn: The apples are ripe, and they all have to come down. The foreman gives you a ladder and a basket. You fill the basket right to the top, and then you drop it. You spend a long time on your knees in the grass, sorting out the ones that are only fit for cider.
? sky != storm and season = winter: The foreman hands you an axe and shows you a pile of logs as high as your chest. You hit a knot, and then another one, and you have to stand on a log to pull the axe out. When the time's up there's still most of a pile there.

set met_foreman
The foreman puts two coppers in your hand, and pats you on the back. Then everybody goes in to the long table, and Lady Cecily gives you the same full bowl as the rest of them.

[b][💰 Paid: 2 Copper Bits][/b]
[b][🍲 A Hot Meal at the Long Table][/b]
-> after_work

# watch
You take over from the man at the gate. He hands you a spear and a stool, and tells you that he's never needed the spear.

? sky = rain: There's a bit of roof over the gate, and if you stand right up against the wall, only your feet get wet.
? sky = storm: There's a bit of roof over the gate. You stand with your back against the wall and the wind goes past you sideways.
? sky = fog: The fog has come right up to the gate. You can see about as far as you could throw the stool.
? sky = snow: You stamp your feet to keep them warm, and watch the snow cover up everybody's footprints.

- if sky = clear and guest = one: Watch the road. -> guest_1
- if sky = clear and guest = two: Watch the road. -> guest_2
- if sky = clear and guest = three: Watch the road. -> guest_3
- if sky = clear and guest = four: Watch the road. -> guest_4
- if sky = clear and guest = five: Watch the road. -> guest_5
- if sky = clear and guest = six: Watch the road. -> guest_6
- if sky = clear and guest = none: Watch the road. -> guest_none
- if sky != clear: Watch the road. -> guest_wet

# guest_1
set guest = two
In the second hour, a small boy comes up the hill with a brown hen under his arm. He stops in front of you and stands up very straight.

"This is the rent," he says.

The hen looks at you with one eye, and then she turns her head and looks at you with the other one.

"Has the rent got a name?" you ask.

He holds her a little tighter. "Duchess," he admits. "Mother said I wasn't allowed to give her one."

You send the two of them in to see Lady Cecily. It's a while before he comes out again, and he's still got the hen. "We can pay in eggs!" he shouts, and he runs all the way down the hill, with Duchess bouncing up and down under his arm.

- Keep watching until somebody takes over. -> pass: watch_good_a | fail: watch_bad_a

# guest_2
set guest = three
An old couple come up the hill arm in arm, two humans with white hair, stopping every so often to get their breath back. They don't want to come in. They'd just like to sit on the wall for a bit, if you don't mind.

"I asked her to marry me on this wall," the old man tells you.

"What did she say?"

"I said I'd think about it," says the old woman. "It was raining, and I wanted to go home."

You give her the stool. They stay for an hour, looking down at the roofs of the village and pointing things out to each other. When they leave she gives you half of a seed cake wrapped in a cloth, and won't hear a word about it.

- Keep watching until somebody takes over. -> pass: watch_good_b | fail: watch_bad_b

# guest_3
set guest = four
Somebody comes up the hill at a trot, on a horse that's much too big for her. She's a young halfling with the Viscount's silver hawk on her coat, and she has to lean right out of the saddle to talk to you.

"Letter from Viscount Reyner," she says, out of breath. "I have to put it into Sir Gervase's own hand. Are you Sir Gervase?"

You're sitting on a stool with a spear across your knees. "Do I look like a knight?" you ask.

She takes a good look. "I've only been doing this for a week," she says.

"Then yes, I look exactly like one. But he's inside, by the fire. He's the tall one."

She slides down off the horse, and it takes a long time, because there's such a lot of horse. You hold the reins until she comes back. She's got an apple in each pocket, and she gives one of them to you and the other one to the horse.

- Keep watching until somebody takes over. -> pass: watch_good_c | fail: watch_bad_c

# guest_4
set guest = five
The first one up the hill today is a goat. It's by itself. It walks up to the gate, looks past you into the yard, and waits, as if you were supposed to announce it.

You get hold of it by one horn. It leans on you. The two of you are still like that when a half-elf woman with a crook comes up the road, bright red in the face.

"Oh, you've got her," she says. She bends over with her hands on her knees. "She does this. She was born in the stable up here, one bad winter, and she thinks she still lives here."

"Has she got a room? They gave me one."

The woman looks up at you, and she starts to laugh, and then she has to sit down on your stool until she can breathe again. The goat goes home with her quite calmly. It looks back at you twice.

- Keep watching until somebody takes over. -> pass: watch_good_a | fail: watch_bad_a

# guest_5
set guest = six
A young woman comes up the road with a fiddle case on her back. She's a tiefling, with dark red skin and small curved horns, and she's got a very good smile.

"Do they like music here?" she asks.

"There's no money in it," you tell her. "I'll be honest with you. They pay me in stew."

"Do [i]you[/i] like music?"

"I'm starting to," you say.

She laughs, and she sits down on the wall and gets the fiddle out. She only means to play one song. By the third one, the men have come out of the yard to listen, and Lady Cecily is standing in the doorway with a wet spoon in her hand. The fiddler gets her stew. She stops next to you on her way out.

"I'm going to Hartwell," she tells you. "It's a pity you're working."

"It really is," you say.

- Keep watching until somebody takes over. -> pass: watch_good_b | fail: watch_bad_b

# guest_6
set guest = none
A woman comes up the hill by herself, holding a purse in both hands. She's in a clean apron, and she's been crying. "I've got to see Sir Gervase," she says. "It's about the rent. It isn't all there."

"Do you want somebody to go in with you?" you ask.

She shakes her head. But she lets you walk her as far as the door.

He comes out to her. You're too far off to hear what they say. They walk around the yard together, very slowly, with his hands behind his back. He does more listening than talking.

When she comes past you again she's standing straighter, and she's still got the purse. "He said to bring it when I've got it," she tells you. "He said the roof could wait." She stops to wipe her eyes. "What does he mean, about the roof?"

"I think he means don't worry about it," you say.

- Keep watching until somebody takes over. -> pass: watch_good_c | fail: watch_bad_c

# guest_none
Nobody comes. A few people go by on the road at the bottom of the hill, and one of them waves. You walk up and down, sit on the stool, get up again, and count the roofs in the village.

- Keep watching until somebody takes over. -> pass: watch_good_a | fail: watch_bad_a

# guest_wet
Nobody climbs a hill in this if they can help it. The road stays empty, and what you can see of the village has its doors shut. You walk up and down, sit on the stool, get up again, and think about soup.

- Keep watching until somebody takes over. -> pass: watch_good_c | fail: watch_bad_b

# watch_good_a
The rest of the time goes by slowly. You see everybody on that road a long time before they could see you. When one of the men comes out to take over, you can tell him who went by and which way they were going, and he looks impressed.
-> watch_paid

# watch_good_b
Nothing else happens, but you don't miss any of it. When the farm hands come back, there's one more of them than you counted going out. It turns out to be somebody's cousin. The man who takes over from you says that he wouldn't have counted.
-> watch_paid

# watch_good_c
In the last hour you notice that the gate has started to lean, and that the pin in the bottom hinge has nearly worked its way out. You knock it back in with the end of the spear. It's the most use the spear has been all day.
-> watch_paid

# watch_paid
set worked
He gives you four coppers, and tells you that there's a bowl waiting for you at the long table. Lady Cecily has kept it hot.

[b][💰 Paid: 4 Copper Bits][/b]
[b][🍲 A Hot Meal at the Long Table][/b]
-> after_work

# watch_bad_a
The rest of the time goes by slowly, and after a while you stop looking at the road. You only notice Sir Gervase when he's right in front of you. He's been down to the village and back. He walked past you both times.

He says good day to you very politely.
-> watch_docked

# watch_bad_b
Nothing else happens, and it goes on not happening for such a long time that you close your eyes for a moment. When you open them, one of the men is standing over you. He's already taken the spear away.
-> watch_docked

# watch_bad_c
You think you've done rather well, until one of the men comes out to take over and asks you who left the cart there. There's a cart by the wall. It's full of turnips. You've never seen it before in your life.
-> watch_docked

# watch_docked
set worked
You get two coppers for it. You get the same bowl as everybody else, though, and Lady Cecily has kept it hot.

[b][💰 Paid: 2 Copper Bits][/b]
[b][🍲 A Hot Meal at the Long Table][/b]
-> after_work

# levy_good
set worked
There are about a dozen of them, farm boys mostly, holding their spears like rakes. A couple of them have never been told that they're doing anything right.

You start with how to stand. Then you have them stand like that in a line, and you walk along it and push each of them in the chest, and the ones who don't fall over get to push the ones who do. By the end they can all walk forward together without anybody getting poked in the back.

? bennet = well: Bennet works his way along behind you, moving elbows and saying "That's it" to every one of them.

They go off down the hill still in step, and trying to look as if they always walk like that.

[b][💰 Paid: 6 Copper Bits][/b]
[b][🍲 A Hot Meal at the Long Table][/b]
-> after_work

# levy_bad
set worked
There are about a dozen of them, farm boys mostly, holding their spears like rakes. You tell them to turn left. Half of them do. The rest turn right, and there's a lot of clattering.

It doesn't get much better. You shout, and that makes them nervous, and when they're nervous they drop things. After four hours they can stand in a line, as long as nobody asks them to do anything else.

? bennet = well: "They were all right last week," Bennet tells you. He's trying to help.

[b][💰 Paid: 3 Copper Bits][/b]
[b][🍲 A Hot Meal at the Long Table][/b]
-> after_work

# after_work
- Go back out to the yard. -> yard_door
- Stay in the hall. -> hall

# gervase
? !talked_g: Sir Gervase puts his papers down and stands up. "${name}," he says. "Please. Sit down." He waits until you have.

? talked_g: Sir Gervase stands up for you, wishes you a good day, and waits until you've sat down before he does the same.
set talked_g

The fire has burned low while he was reading. He moves two fingers at it, hardly looking, and the flames come up again.
-> gervase_menu

# gervase_menu
- once if !asked_roof: "What would it cost to mend that roof?" -> g_roof
- once if !asked_boy: "What did you want to be, when you were a boy?" -> g_boy
- once if !asked_stand: "You don't have to get up every time, you know." -> g_stand
- if !asked_roof or !asked_boy or !asked_stand: Leave him to his reading. -> gervase_end
- if asked_roof and asked_boy and asked_stand: Leave him to his reading. -> gervase_done

# g_roof
set asked_roof
"What would it cost to mend that roof?" you ask.

"Eleven crowns, four silver and six coppers," says Sir Gervase. He doesn't have to think. "That's the oak, the slates, and a man from Harwick who knows what he's doing. It was nine crowns the first time I asked him."

"When was that?"

"Elinor was twelve."

You look up at the planks. Then you look along the wall, at the row of old armor. "You could sell some of that," you say. "There's a roof in there, and change."

"I could. My grandfather sold the silver, and my father sold most of the horses." He folds his hands on the table. "I'd like to be the one who stops selling things. I've got four crowns put by. I had six, but then we had a bad winter, and people had to eat."

"I'd have done the same," you say. "You can't eat slates."

"No," says Sir Gervase, as if you'd made a very good point. "You can't."
-> gervase_menu

# g_boy
set asked_boy
"That's a good trick," you say, nodding at the fire. "What did you want to be, when you were a boy? Was it this?"

"No," says Sir Gervase. He looks surprised to hear himself say it. "I wanted to study magic. Properly, I mean. In a city, with a library, and old men to argue with."

"So why didn't you?"

"I was going to be a knight. Nobody was unkind about it. It just never came up."

"You never told them?"

"I was nine. I thought they'd laugh." He's looking at the flames. "I can make it do that, and I've never understood why it listens to me. I'd have liked to spend my life finding out. I still read about it, in the evenings. I'm not getting very far."

"Well, you've got the library," you say. "It's a bit small. All you need now is somebody to argue with."

"I have a daughter," says Sir Gervase, quite seriously.
-> gervase_menu

# g_stand
set asked_stand
"You don't have to get up every time, you know," you say. "I'm only a guest."

"I know," he says. "It's a habit. It gives me time."

"Time for what?"

He straightens the edges of his papers. "To get the first word ready," he says. "I had a stammer when I was a boy. It was a bad one. If anybody hurried me, I couldn't say my own name."

You can't hear any of it now. But he does leave a little gap before he starts to speak. You'd noticed it, and you'd taken it for pride.

"How did you get rid of it?"

"I'm not sure that I did. I learned to go slowly. I chose all of the words first, and then I said them just as I'd planned, and it worked. People started to tell me that I was very formal." He thinks about it. "I didn't mind. It was better than what they'd said before."

- "I thought you were just proud." -> stand_proud
- "You don't have to hurry with me." -> stand_slow

# stand_proud
"I thought you were just proud," you say.

"I'm that as well," says Sir Gervase.
-> gervase_menu

# stand_slow
"You don't have to hurry with me," you tell him. "I've got nowhere better to be."

It's a moment before he answers, and this time you wait for it.

"Thank you," he says.
-> gervase_menu

# gervase_end
You get up, so he gets up too, and he stays on his feet until you've gone.
-> hall_menu

# gervase_done
set g_done
You get up. Sir Gervase starts to stand, and then he catches your eye, and he sits back down again. It looks as if it costs him something. He nods to you, and picks up his papers.
-> hall_menu

# elinor
? !talked_e and time = day and sky != storm: Elinor leaves the men to it and comes over to the wall. She's too warm to stand still, so she swings her practice blade while she talks to you. A line of blue sparks runs along the wood, gets halfway, and goes out.
? !talked_e and (time = evening or sky = storm): Elinor makes room for you on the bench. She points at a candle on the far end of the table. A blue spark jumps off her finger, gets halfway there, and goes out.
? !talked_e: "Rot and ruin," says Elinor.

? talked_e and time = day and sky != storm: Elinor comes over to the wall and hops up next to you. She doesn't stay there for long. She never does.
? talked_e and (time = evening or sky = storm): Elinor moves her feet off the bench so that you can sit down.
set talked_e
-> elinor_menu

# elinor_menu
- once if !asked_hall: "What will you do with this place, when it's yours?" -> e_hall
- once if !asked_magic: "Did the magic come easily to you?" -> e_magic
- once if !asked_sea and bennet != dead: "You said you'd trade places with me. Where would you go?" -> e_sea
- once if !asked_sea and bennet = dead: "If you could go anywhere, where would you go?" -> e_sea
- if !asked_hall or !asked_magic or !asked_sea: Let her get on. -> elinor_end
- if asked_hall and asked_magic and asked_sea: Let her get on. -> elinor_done

# e_hall
set asked_hall
"What will you do with this place, when it's yours?" you ask.

"Fill it," says Elinor. "It's a whole hall, and we only live in one end of it. You could sleep forty people in there. I'd take anybody who wanted to learn how to fight. I wouldn't care where they were born."

"Your father cares about that."

"I know he does. He didn't want you, either, and he was wrong." She says it loudly enough for him to hear, if he's listening. "People would come. I know they would. There must be hundreds of people who just need somebody to say yes to them."

"And what are you going to feed them?"

Elinor opens her mouth, and shuts it again. "I haven't worked that part out," she says. "All right. What would you do first?"

- "Mend the roof. Nobody stays where it's wet." -> hall_roof
- "Get a second cook. Hungry people don't learn anything." -> hall_cook
- "Start with one. You don't need forty to begin." -> hall_one

# hall_roof
"Mend the roof," you say. "Nobody stays where it's wet."

"That's just what my father says." She sighs. "I hate it when he's right. He's so [i]polite[/i] about it."
-> elinor_menu

# hall_cook
"Get a second cook," you say. "Hungry people don't learn anything."

"That's a good one," says Elinor. You can see her adding it to a list. "I'd never have thought of that. I'd have bought swords."
-> elinor_menu

# hall_one
"Start with one," you say. "You don't need forty to begin."

She looks at you for a moment without saying anything, which isn't like her.

"One," says Elinor. "I could do one."
-> elinor_menu

# e_magic
set asked_magic
"Did the magic come easily to you?" you ask.

"No," she says. "The sword did. Somebody gave me one, and I knew what it was for. But I was fourteen before I could light a candle. [i]One[/i] candle. I'd been trying since I was seven."

"Seven years? I'd have learned to like the dark."

"I used to go up to the orchard and cry about it, where nobody could see." She gives you a hard look. "I've never told anybody that."

"I won't tell anyone," you say, and you mean it. "What changed, when you were fourteen?"

"Nothing. That's what made me so angry. I did it just the way I'd done it the day before, and it lit." Elinor looks at her hand, and turns it over. "I didn't call anybody. I sat on the floor and watched it until it had burned all the way down."

"You did the same thing every day for seven years, and it never worked, and you didn't stop," you say. "Remind me never to get in your way."

She goes a little pink. "I will," she says.
-> elinor_menu

# e_sea
set asked_sea
? bennet != dead: "You said you'd trade places with me," you say. "If you could, where would you go?"
? bennet = dead: "If you could go anywhere, where would you go?" you ask her.

"You'll laugh."

"I might. Tell me anyway."

"The sea," Elinor says, very fast. She's gone red. "I've never seen it. I've been to Dunmow, and Hartwell, and every hall in the Vale with a lord in it. I stand behind my father, and I'm polite, and then we go home. I've never once gone somewhere just because I wanted to."

"Why the sea?"

"Because everybody who writes about it just says that it's big. The sky's big. What does that even mean?"

You don't laugh.

- "It means you can't see the other side." -> sea_side
- "Then go. The road starts at your own gate." -> sea_go
- "When you go, take me with you." -> sea_me

# sea_side
"It means you can't see the other side," you say.

"Not even from up high?"

"Not from anywhere."

She's quiet while she tries to picture it. "I want to stand there until I'm bored," she says at last. "I think it would take me days."
-> elinor_menu

# sea_go
"Then go," you say. "The road starts at your own gate."

"And who'd be here?" She looks back at the hall, and you can see that she's thought about this before. "I'll go," she says. "I will. I just have to work out how."
-> elinor_menu

# sea_me
"When you go, take me with you," you say.

"You'd talk the whole way there."

"Somebody would have to. You'd be too busy looking."

Elinor laughs, and gives you a push on the arm. It's a hard one. "I'll think about it," she says.
-> elinor_menu

# elinor_end
? time = day and sky != storm: "Come and find me when you want to hit something," says Elinor, and she goes back to the men.
? time = evening or sky = storm: "Go on, then," says Elinor, and she goes back to bothering the candle.
- if time = day and sky != storm: Look around the yard. -> yard_menu
- if time = evening or sky = storm: Look around the hall. -> hall_menu

# elinor_done
set e_done
? time = day and sky != storm: "That's enough about me," says Elinor. She's already walking backward toward the men. "Are you going to stand there, or are you going to train?"
? time = evening or sky = storm: "That's enough about me," says Elinor. She points at the candle again. This time the spark gets all the way there, and the wick catches. She turns around to make sure that you saw it.
- if time = day and sky != storm: Look around the yard. -> yard_menu
- if time = evening or sky = storm: Look around the hall. -> hall_menu

# cecily
? !talked_c and time = day: Lady Cecily is at the end of the long table with a knife and a hill of turnips. She pushes a second knife across to you. "Sit down," she says. "You can talk and peel."
? !talked_c and time = evening: Lady Cecily moves her sewing off the other chair so that you can sit down. "There," she says. "Are you warm enough?"

? talked_c and time = day: Lady Cecily pushes a knife and a few turnips across the table to you, and makes room.
? talked_c and time = evening: Lady Cecily moves her sewing off the other chair, and looks you over to see if you've been eating.
set talked_c
-> cecily_menu

# cecily_menu
- once if !asked_feed: "How do you feed all these people?" -> c_feed
- once if !asked_from: "You don't sound like you're from around here." -> c_from
- once if !asked_nurse: "You've looked after sick people before, haven't you?" -> c_nurse
- if !asked_feed or !asked_from or !asked_nurse: Thank her, and get up. -> cecily_end
- if asked_feed and asked_from and asked_nurse: Thank her, and get up. -> cecily_done

# c_feed
set asked_feed
"How do you feed all these people?" you ask. "I've seen the roof. I know you're not rich."

"Beans," says Lady Cecily. "And I start early. Before the harvest's in, I write down everybody who'll be here for the winter. Then I count the sacks. I take away two for the mice, and one for anybody who comes to the door."

"And if it doesn't come out right?"

"Then I do it again with more beans."

It sounds simple, the way she says it. You think of the bowl she gave you on your first day here, and how full it was. "And when do you eat?" you ask.

"Last. I like to see what's left."

"That's not why."

Lady Cecily looks at you for a moment. "No," she says. "It isn't."

"Am I on the list?"

"I put you down for a whole sack," she says. "I wasn't sure how much you ate."
-> cecily_menu

# c_from
set asked_from
"You don't sound like you're from around here," you say.

"Can you still hear it?" She seems pleased. "I'm from Dunmow. We lived over a street where the carts came in before dawn. There was a bell at one end and a tavern at the other, and I slept through all of it."

"And then you came here."

"My first winter, I lay awake every night. There was nothing to listen to. I thought I was going deaf." She shakes her head at herself. "In the end I got up and unhooked a shutter on the stairs, so that it would knock in the wind. I went straight to sleep."

"And did you ever hook it up again?"

"No. My husband has been meaning to mend it for years. I tell him that there's no hurry."

"Then I'll leave it alone," you say. "Do you miss it? The noise?"

She takes her time over that. "I miss being nobody," she says. "You could walk around that city all day, and nobody knew who your father was. I liked that. I used to buy a hot bun and get lost on purpose."

"I'd have come with you," you say. "I'm very good at getting lost."
-> cecily_menu

# c_nurse
set asked_nurse
"You've looked after sick people before, haven't you?" you ask. "You'd felt my forehead before you'd even said hello."

"I had, hadn't I? I'm sorry. I do it to everybody." Lady Cecily looks down at her hands. "It was a long time ago. There was a house in Dunmow where anybody could go if they were ill. I went to help for a week, because a friend asked me. I was nineteen."

"And how long did you stay?"

"Three years. I was good at it. I'd never been good at anything before. I could tell who was getting better before they knew it themselves." She stops for a moment. "I could tell when they weren't, too."

"That can't have been easy."

"No. But I was never bored, and I slept very well." She smiles. "They asked me to stay for good, and run the place one day. Gervase had asked me to marry him the same week. I had to choose."

"Do you ever wish you'd chosen the other one?"

"I don't wish it," says Lady Cecily slowly. "I'd choose him again. But I'd have been happy there too, and I do wonder about it. Is that a strange thing to say?"

- "No. I'd worry about anybody who never wondered." -> nurse_wonder
- "You didn't stop. You're still doing it, here." -> nurse_still

# nurse_wonder
"No," you tell her. "I'd worry about anybody who never wondered."

"Good," she says. "I've never said it out loud before. I thought it would sound worse."
-> cecily_menu

# nurse_still
"You didn't stop," you say. "You're still doing it. You just do it here."

She looks along the hall, at the table and the stairs and the people going in and out. It seems to take her a while to see it.

"Well," says Lady Cecily. "I never thought of it like that."
-> cecily_menu

# cecily_end
"Come back when you're hungry," says Lady Cecily.
-> hall_menu

# cecily_done
set c_done
You get up. Lady Cecily gets up too, and puts the back of her hand against your forehead. Then she sees your face, and she takes it away again.

"I know," she says. "I know. Go on."
-> hall_menu

# bennet_talk
? !talked_b and bennet = well: Bennet is stacking firewood against the wall of the hall. He's got a half-made practice blade stuck through his belt, and a knife next to it. "Are you staying for a bit?" he asks. He looks as if he hopes so.
? !talked_b and bennet = hurt: Bennet moves over on the steps to make room for you. He's carving a practice blade, and there are curls of wood all over his blanket. "Are you staying for a bit?" he asks. He looks as if he hopes so.

? talked_b and bennet = well: You help Bennet with the last of the firewood, and then the two of you sit down on the steps. He gets out his knife and the practice blade he's making.
? talked_b and bennet = hurt: Bennet moves over on the steps to make room for you, and brushes the curls of wood off his blanket.
set talked_b
-> bennet_menu

# bennet_menu
- once if !asked_day: "So what does a man-at-arms do all day?" -> b_day
- once if !asked_why: "Why this? You could have had a nice warm desk." -> b_why
- once if !asked_wood: "You're good with that knife." -> b_wood
- if !asked_day or !asked_why or !asked_wood: Tell him you'll see him later. -> bennet_end
- if asked_day and asked_why and asked_wood: Tell him you'll see him later. -> bennet_done

# b_day
set asked_day
"So what does a man-at-arms do all day?" you ask.

"Firewood," says Bennet. "Then the gate. Then the yard, with Elinor. And then more firewood." He thinks about whether he's left anything out. "I thought there'd be more fighting. I was a bit disappointed, the first year."

"And now?"

"Now I've done some." He looks across the yard for a moment. "I like the firewood," he says.

You look at the stack. Every piece of it is the same length, and it's as straight as a wall. "It's very good firewood," you tell him.

"It's oak," says Bennet, pleased.
-> bennet_menu

# b_why
set asked_why
"Why this?" you ask him. "You could have had a nice warm desk down the hill."

"Everybody thought I would." He rubs the back of his neck. "I'm slow at reading. I can do it. But the letters don't stay where I left them, so I have to keep going back. When I was little, the others used to ask me to read things out loud, so they could laugh."

"Give me their names."

"They're all grown up now," Bennet says quickly. "One of them's got four children."

"I'll wait until the children are asleep," you say.

He stares at you, and then he sees that you don't mean it, and he grins. "I used to come up here and watch the men," he says. "And one day somebody gave me a blade and showed me a move, and I just did it. I didn't have to go back. I saw it, and I had it." He turns the blade over in his hands. "Nobody laughed."

"I've stood next to you in the dark," you say. "I wouldn't swap you for anybody who reads fast."

Bennet goes red all the way to his ears. "Thank you," he says.
-> bennet_menu

# b_wood
set asked_wood
"You're good with that knife," you say. He's shaving the wood down in long, thin curls, and he hardly has to look. "If you weren't doing this, would you be a carpenter?"

The knife stops. "How did you know that?" says Bennet.

"You've been smiling at that stick since I sat down."

"I've never told anybody." He looks around to see who's listening. "It sounds as if I'm giving up. But I'd make chairs. I think about it on the gate. You know when a chair's right, because you sit down in it, and you forget that it's there."

- "That isn't giving up. People need chairs more than they need us." -> wood_need
- "Do both. Start with that chair of Sir Gervase's." -> wood_both

# wood_need
"That isn't giving up," you say. "People need chairs a lot more than they need us."

Bennet turns that over in his head. "They do, don't they?" he says. "Everybody sits down."
-> bennet_menu

# wood_both
"Do both," you say. "Start with that chair of Sir Gervase's."

"It does rock," says Bennet slowly. "It's the back leg. He puts a bit of paper under it." He's gone back to carving, but he isn't looking at the blade anymore. "I could do that one," he says.
-> bennet_menu

# bennet_end
"All right," says Bennet. "I'll be here."
-> yard_menu

# bennet_done
set b_done
"Wait," says Bennet. He holds up the practice blade, looks along it with one eye shut, and shaves a last curl off the handle. Then he gives it to you to try. It sits in your hand as if it had grown there.

"That one can be yours," he says. "I'll leave it at the end of the rack."
-> yard_menu

# start_again
unset been_up
unset met_cecily
unset seen_names
unset seen_yard
unset met_foreman
unset trained
unset worked
unset talked_g
unset talked_e
unset talked_c
unset talked_b
unset g_done
unset e_done
unset c_done
unset b_done
unset asked_roof
unset asked_boy
unset asked_stand
unset asked_hall
unset asked_magic
unset asked_sea
unset asked_feed
unset asked_from
unset asked_nurse
unset asked_day
unset asked_why
unset asked_wood
unset sent_back
unset names_cut
unset caster
unset levy_day
unset rest_day
-> start
```
