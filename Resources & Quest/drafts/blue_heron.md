# The Blue Heron · Playable Draft (Oatcroft)

Play this from the Story Boards server (`/draft#file=drafts/blue_heron.md`). The settlement plan is `OATCROFT_SETTLEMENT_PLAN.md`.

The lakeside inn at Oatcroft. It was a noble family's villa until the money ran out, and the daughter of the house now rents out the bedrooms.

## Stand-ins for things the game tracks

- `season`, `dark`, `rain` and `dirty` stand for `current_season`, the clock, the weather and the hygiene stage. The start menu sets them, and the side panel can change them.
- `met_honora`, the `asked_` flags and `have_room` would become `oc_bh_` variables.

## Honora Lisle

- **Raised to be a lady, and still one.** Formal, exact and proud. She speaks in whole sentences and never raises her voice.
- **She doesn't joke.** She takes the player's jokes at face value, answers the question inside them, or lets them pass. The humor in the scene is his.
- **Honest to a fault.** She tells you what's wrong with a room before you pay for it, and she'll name a debt to the copper. She thinks hiding either one is cheating.
- **Kind through what she does.** Extra blankets, a full plate, a chair near the fire. If you thank her she changes the subject.
- **What hurts:** her family's part in taking the shore. She'll tell you about it plainly, but it's the one subject where she stops being composed.

## Prices

| | Spring | Summer | Autumn | Winter |
| --- | --- | --- | --- | --- |
| Room for 24 hours | 8 copper | 12 copper (attic) | 8 copper | 4 copper |

A meal is 4 copper all year: +3 Temp HP and +1 CON for 4 hours. A glass of wine is 2 copper: +1 CHA for 4 hours.

## Notes for the build

- Always open, and it's the shelter in dangerous weather.
- It is the first house past the gateposts, before the villas and their railings. The Lakefront needs one sentence and a button for it, and its winter night line ("the whole row is dark, apart from one small window") needs to allow for the inn.
- `dirty` changes where you're seated and nothing else. Nobody is refused.
- The room also gets the usual Train option.
- After the last question, the build goes straight back to the room's menu. The draft needs a button there.
- The card game is a later piece.
- Honora's railing is gone, but the old landing rotted away, so the village still has only one (as the Lakefront says). Helping her rebuild it could be a small quest later.
- The cellar on the lake is there for the smuggling quest. Nothing in this draft starts it.

```play
let name = Rowan

# start
[b]THE BLUE HERON · PLAY DRAFT[/b]

Pick a season. The flags in the side panel change the rest.

- Autumn, by day. This is when most players first arrive. -> s_autumn
- Autumn, at night, in the rain, and you need a bath. -> s_autumn_night
- Winter, by day. -> s_winter
- Winter, at night. -> s_winter_night
- Spring, by day. -> s_spring
- Summer, by day. -> s_summer
- Summer, at night. -> s_summer_night

# s_autumn
set season = autumn
-> hall

# s_autumn_night
set season = autumn
set dark
set rain
set dirty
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
-> hall

# hall
[b]◈ THE BLUE HERON[/b]

? !met_honora: The Blue Heron is the first house past the gateposts, and you'd take it for another villa if it weren't for the sign. Somebody has hung a painted blue bird between two very fine columns. Inside, the hall has a black and white stone floor and a staircase wide enough for a wedding.

? !met_honora: The big room beyond it has a row of tall windows on the lake side and a painted ceiling, all clouds and fat pink children. The tables are plain wood, and look as if they came in by the wrong door. Dark squares on the walls show where pictures used to hang. It smells of beeswax and frying butter.

? met_honora: The big room runs along the lake side of the house, with its tall windows, its plain tables and its painted ceiling. The fat pink children are still up there, enjoying their clouds.

? rain: Rain runs down outside the long windows, and a bucket on the stairs is catching some of it.

? season = spring and !dark: Half the chairs are upside down on the tables, and there's a ladder in the middle of the floor. Two early guests are eating beside an open window, because of the smell of paint.
? season = spring and dark: The chairs are up on the tables for the night, and somebody has hung a coat on the ladder. One lamp is burning by the stairs.
? season = summer and !dark: Every table is taken. These are the guests who couldn't get a villa, and they've turned their chairs to look along the shore at the people who could. Two girls from the village edge between them with trays held over their heads.
? season = summer and dark: The windows are open to the lake, and every table has a candle and an argument. Two girls from the village are still carrying bottles out and empty bottles back.
? season = autumn and !dark: A hunting party has the middle of the room. They are killing a boar all over again, with a fork, and it gets bigger as you listen. There's mud up the good stairs to the first landing.
? season = autumn and dark: The hunting party has gone up to bed, apart from one man asleep in his chair with his boots on. Somebody has put a cloth under the boots.
? season = winter and !dark: Most of the room is shut up for the winter. The tables are stacked along the wall under sheets, and the last three have been pulled close to the one lit fireplace. A pair of travelers are eating there in their coats.
? season = winter and dark: The shutters are closed and the sheeted tables look like a small range of hills. The fire at the far end has been banked for the night, and it's the only warm place in the room.

? met_honora and !dark: Honora Lisle crosses the floor to meet you, straight-backed as ever, and greets you by name.
? met_honora and dark: Honora Lisle is still up, going over the day's bills by the light of one candle. She greets you by name and puts down her pen.
? met_honora and dirty: She sees the dirt on you and shows you, politely, to the wooden chair by the kitchen door.

? !met_honora: A woman of about fifty comes down the staircase to meet you. She is tall and straight-backed, with grey in her brown hair, and her dress was a very good one ten years ago and has been looked after ever since.

? !met_honora: "Welcome to the Blue Heron," she says. "I am Honora Lisle. This is my house. If anything in it is not as it should be, please tell me and nobody else."

? !met_honora: "That's a lot of staircase for an inn," you say.

? !met_honora: "My grandfather gave dances," she says, as if that were the ordinary reason. She stops on the bottom step with her hands folded. "May I have your name?"

? !met_honora: "${name}. I don't dance, but I come down stairs beautifully."

? !met_honora: "Then you are welcome here, ${name}," she says, quite seriously.

? !met_honora and dirty: She looks at the dirt on you, and then at her chairs. "I will ask you to sit by the kitchen door," she says. "The other chairs are covered in cloth, and I can't afford to replace them. There is a basin in every room, if you are staying."

? !met_honora and dirty: "That's the politest anybody's ever been about it," you say.
set met_honora
-> hall_menu

# hall_menu
- if season = spring: [4 Copper Bits] Order the lake perch in butter. [~30 min] [+3 Temp HP, +1 CON for 4h] -> meal
- if season = summer: [4 Copper Bits] Order the cold trout and new bread. [~30 min] [+3 Temp HP, +1 CON for 4h] -> meal
- if season = autumn: [4 Copper Bits] Order the roast boar with apples. [~30 min] [+3 Temp HP, +1 CON for 4h] -> meal
- if season = winter: [4 Copper Bits] Order a bowl of whatever's in the pot. [~30 min] [+3 Temp HP, +1 CON for 4h] -> meal
- [2 Copper Bits] Order a glass of wine. [~15 min] [+1 CHA for 4h] -> wine
- if !asked_pictures or !asked_guests or !asked_lady or !asked_countess or !asked_winter: Talk with Honora. -> talk
- if have_room: Go up to your room. -> room
- if !have_room and season = summer: [12 Copper Bits] Take the attic room for 24 hours. -> rent
- if !have_room and (season = spring or season = autumn): [8 Copper Bits] Take a room on the lake for 24 hours. -> rent
- if !have_room and season = winter: [4 Copper Bits] Take a room on the lake for 24 hours. -> rent
- Go back out to the lakefront. -> out

# meal
? season = spring: The perch comes whole on a blue plate, in more butter than you'd have dared to ask for. The plate has a crest on it and a chip out of the crest.
? season = summer: The trout comes cold on a silver dish, under slices of cucumber laid like scales. The man at the next table has the same thing, and he's sent his back for being too much like a fish.
? season = autumn: The boar comes in thick slices, with the skin crackling and the apples cooked down to a sauce. At least two of the hunters say they killed it.
? season = winter: It's fish and barley, and it's very good. Honora cooks in the winter, and she sits down at the same table to eat, with her elbows in and a napkin on her knee.

[b][Meal Eaten: +3 Temporary HP | +1 CON for 4 Hours][/b]
-> hall_menu

# wine
? season != winter: The wine is red and soft, and it comes in a glass so thin that you put it down with both hands.
? season = winter: Honora warms the wine by the fire before she pours it. The glass is old and very thin, and she doesn't look away from it until it's back on the table.

[b][Wine Drunk: +1 CHA for 4 Hours][/b]
-> hall_menu

# talk
? !heard_boy: Honora has just drawn out a chair when a boy puts his head around the kitchen door. "The man's here with the firewood, my lady," he says.

? !heard_boy: "Thank you, Dickon. Count it before you sign for it." She waits until the door has closed, and then she sits.

? heard_boy: Honora takes the chair across from you and folds her hands on the table.
set heard_boy
-> talk_menu

# talk_menu
- once if !asked_pictures: "Who took the pictures?" -> t_pictures
- once if !asked_guests: "What does everybody come here for? It can't just be the water." -> t_guests
- once if !asked_lady: "He called you 'my lady'." -> t_lady
- once if !asked_countess: "Does the Countess ever come in here?" -> t_countess
- once if !asked_winter: "What do you live on when they all go home?" -> t_winter
- if !asked_pictures or !asked_guests or !asked_lady or !asked_countess or !asked_winter: Leave her to her work. -> talk_end
- if asked_pictures and asked_guests and asked_lady and asked_countess and asked_winter: A bell rings upstairs. Let her go and see to it. -> hall_menu

# t_pictures
set asked_pictures
"Somebody's been at your walls," you say, looking at the dark squares. "Did you at least get a good look at them?"

"I sold them," says Honora. "My father died owing four hundred crowns. I sold the pictures, then the silver, then the carriage and the horses. Sadly, it came to three hundred and ten."

"That's still ninety short."

"Yes. So I let the bedrooms. That was fifteen years ago. I made the last payment six years ago, in the spring." She looks at the square above the fireplace for a moment. "That one was my mother. I would have liked to buy her back, but the man had already sold the painting."

"I'm sorry," you say.

"It was a good likeness," says Honora, and she moves the salt an inch to the left.
-> talk_menu

# t_guests
set asked_guests
"What does everybody come here for?" you ask. "It can't just be the water. There's water everywhere. I've been rained on by it."

"They come for connections. If you want a post for your son, or a judgment looked at again, you may wait a year in Dunmow to be heard. Here, at the right time of year, you could pass by just the person you're looking for on the street, and be invited to a banquet."

"So they rent a whole villa on the chance of bumping into somebody."

"The villas are for the well-established families. The people who stay with me are hoping to be known." She lowers her voice, although nobody is listening. "There was a couple last summer who had sold a farm to come. They had one good coat each. They stood on that walk every morning for six weeks."

"Did they get who they were looking for?"

"Last time I saw them, they had someone else waiting for a few weeks, so I guess they did."
-> talk_menu

# t_lady
set asked_lady
"He called you 'my lady'," you say. "Do I have to? I've only just learned to say Honora."

"Mistress Lisle will do. Dickon gets it from his mother, and she doesn't mean it kindly." Honora looks down at her hands. "The village used to have a boat landing outside that window. My grandfather wanted a lawn there, so he put up a railing and shut the fishermen out. Dickon's grandfather was one of them. He had nowhere to tie up his boat, and in the end he had to sell it."

"That was your grandfather, though. It wasn't you."

"I had the lawn to play on, and Dickon's mother had no supper." It comes out sharp, and she waits a moment before she goes on. "When I opened the inn I took the railing down, so the boats could come back. But the landing had rotted away by then, and I can't afford to build another. That same month, my neighbor put up a longer railing and closed off the next stretch of shore. The village is worse off than before, and they still blame my family for it."

"And you gave Dickon a job."

"He's a good worker," says Honora, and stands up to straighten a chair that was already straight. After a moment she sits down again.
-> talk_menu

# t_countess
set asked_countess
"Does the Countess ever come in here?" you ask. "Or does she send somebody to be fed for her?"

"She dines here once each summer. Her guards come an hour before her and go through the house, the cellar as well. Then two stand at each door, and two more behind her chair, and she has the trout."

"I'd choke, with that many people watching me chew."

"She has had it all her life. I don't think she sees them." Honora considers. "She pays for the meal, and for the guards' meals. Nobody else on this row has ever asked me for the bill. I have to send it, and then send it again."

"You must be tempted to ask her for something. You've got her sitting down."

"I bet that's her life story, being asked to do something. For me, I ask her if the fish is to her liking."
-> talk_menu

# t_winter
set asked_winter
"What do you live on when they all go home?" you ask.

"What I have put by. The summer pays for the roof, and the winter costs what it costs. Last year I ended eleven crowns ahead. The year before, I was six behind."

"You could shut the place up and go somewhere warm. Your neighbors do."

"I have nowhere else," says Honora. She says it the way she'd tell you the time. "I have looked at everything the house could earn. There's a cellar with its own door onto the lake, because my grandfather had his wine brought by boat. It would hold sixty barrels. I have four. If you should meet a wine merchant who needs dry storage, ${name}, I would be grateful for the introduction."

"I'll ask around," you say. "I tend to meet people who need things stored."

"Honest ones, please," says Honora.
-> talk_menu

# talk_end
"I'll let you get on," you say. "Thanks for the company."

"Not at all," says Honora. She pushes her chair back in, and then yours.
-> hall_menu

# rent
? season = summer: "I have one room left, and you should know what it is before you pay," says Honora. "It is in the attic. It is small, it is hot, and the ceiling is low over the bed. The price is more than it deserves, because it is summer. I'm sorry about that."

? season = spring: Honora takes your coins and gives you a key with a blue ribbon on it. "First floor, on the lake," she says. "One wall is freshly painted. Please don't lean on it, and leave the window open."
? season = autumn: Honora takes your coins and gives you a key with a blue ribbon on it. "First floor, on the lake," she says. "I have asked the hunting party not to sing after midnight. I don't expect it to work, and I apologize."
? season = winter: Honora takes your coins and gives you a key with a blue ribbon on it. "First floor, on the lake," she says. "There are bricks warming on the hearth. Take two for the bed. The room is cold, and I won't pretend otherwise."

? season = summer: You pay, and she gives you a key with a blue ribbon on it.
set have_room
=== Climb the stairs to your room…
-> room

# room
[b]◈ YOUR ROOM: THE BLUE HERON[/b]

? season = summer: The attic room is just wide enough for a narrow bed, a washstand and somebody careful. The roof comes down to the floor on one side. A round window looks along the whole shore, over the lawns, the boathouses and the railings between them.
? season != summer: The room was somebody's best bedroom once. It has a high ceiling, a bed with carved posts and no curtains, a washstand with a marble top, and a tall window that opens onto the lake. The wardrobe is big enough to rent out separately.

? season = spring: One wall is a brighter blue than the others, and the room smells of paint.
? season = summer and !dark: It's hot under the tiles. Laughter comes up from the lawns, and a spoon being tapped on a glass.
? season = summer and dark: It's still hot under the tiles. Lanterns are strung along the private landings below, and somebody is singing on the water.
? season = autumn: A trail of dried mud leads to the wardrobe and stops, left by the last man to stay here.
? season = winter: There's frost on the inside of the window. The bed has four blankets on it, and one of them is a curtain.

? rain and season = summer: Rain rattles on the tiles an arm's length from your head.
? rain and season != summer: Rain blows against the tall window and finds a way in at one corner, where a folded cloth is waiting for it.

- Bar the door and sleep in the bed. [~8 Hours] -> sleep
- Wash at the basin. [~10 min] -> wash
- Go back down to the big room. -> hall
- Go back out to the lakefront. -> out

# sleep
? season = spring: You sleep well, and dream that you're being painted.
? season = summer: You sleep on top of the sheet with the round window open. You sit up when you wake, and the ceiling is exactly as low as Honora said it was.
? season = autumn: The hunters sing twice in the night. The second time, you bang on the wall and they take a bow. You can hear the floorboards. After that you sleep like a stone.
? season = winter: You sleep in a warm hollow the shape of yourself and two bricks. When you wake, the rest of the bed is as cold as the lake.
-> room

# wash
? season != winter: The jug is painted with herons and the soap smells of lavender. By the time you've finished, the water has gone grey and you haven't.
? season = winter: You break the ice in the jug with your knuckles and wash very fast. The soap smells of lavender. You smell of lavender too, and you're wide awake.
unset dirty
-> room

# out
You go out between the columns, under the painted bird. The gravel walk runs along the shore in front of you.

That's the end of the draft.

- Go back in. -> hall
- Start again with another season. -> start_again

# start_again
unset met_honora
unset heard_boy
unset have_room
unset dark
unset rain
unset dirty
unset asked_pictures
unset asked_guests
unset asked_lady
unset asked_countess
unset asked_winter
-> start
```
