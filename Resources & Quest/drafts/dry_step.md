# The Dry Step · Playable Draft (Reedmere)

Play this from the Story Boards server (`/draft#file=drafts/dry_step.md`). The settlement plan is `REEDMERE_SETTLEMENT_PLAN.md`.

The inn at the top of Reedmere's one street. Dorrit Pottle has just been given it, and Perpetua Pottle, who gave it to her, still runs it from a chair by the fire. No quest starts here.

## Stand-ins for things the game tracks

- `season`, `time` and `sky` stand for `current_season`, the clock and the weather. The start pages set them.
- `dirty` is the hygiene stage. Turn it on in the side panel. It only adds one line.
- `met_dorrit`, `have_room`, `had_stew`, `rented_before`, `seen_room`, `seen_yard` and the `asked_` flags would become `rm_ds_` variables.

## The two of them

Full profiles are in the settlement plan. In this scene:

- **Dorrit** is quiet, quick and worried. She apologizes before anything has gone wrong and ends on a question. She gets a little steadier: once her three questions are used up, she greets you without a sorry.
- **Perpetua** is loud and certain, and calls everyone "love". She corrects Dorrit in front of you, and only tells other people how proud she is.
- **Neither of them is joking.** The jokes are the player's.

## Prices

| | Spring, summer, winter | Autumn |
| --- | --- | --- |
| Room for 24 hours | 6 copper | 8 copper |

Fish stew and bread is 2 copper: +2 Temp HP and +1 CON for 4 hours. A mug of honey beer is 1 copper: +1 CHA for 4 hours. Both match the other village inns.

## Notes for the build

- Always open, and it's the village's shelter. A storm replaces the usual crowd with half the street.
- Fresh water and waiting work here. No cooking, because no quest opens it yet.
- **Perpetua is asleep at night**, so she can only be talked to by day and in the evening.
- The room also gets the usual Train option, and the yard gets the shared stalls.
- The first visit stops once, so the player can answer Perpetua. All three answers lead to the same place.
- After the last question the build goes straight back to the room's menu. The draft needs a button there.
- Pictures: the shared village inn, its bedroom, and the village stable yard. All three fit the text.
- **New here, not in the plan:** the old village stood down by the water and flooded, and the new street was built up the hill. That's why only the inn was always dry, and why the name is out of date. The step is the one piece of the old inn that didn't burn.
- The player can learn here that the count burned the village. The first house and who lit it are left for the Gathering Hall.
- **The count was a spellcaster** and burned the village with his own magic (the designer's edit). Ysanne Rushby still lights her own house first, and he burns the rest.

```play
let name = Rowan

# start
[b]THE DRY STEP · PLAY DRAFT[/b]

Pick a season first, then the hour and the weather.

- Autumn. This is when most players first arrive. -> s_autumn
- Winter. -> s_winter
- Spring. -> s_spring
- Summer. -> s_summer

# s_autumn
set season = autumn
-> pick_time

# s_winter
set season = winter
-> pick_time

# s_spring
set season = spring
-> pick_time

# s_summer
set season = summer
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
- A storm. The inn is the village's shelter. -> w_storm

# w_clear
set sky = clear
-> hall

# w_rain
set sky = rain
-> hall

# w_fog
set sky = fog
-> hall

# w_snow
set sky = snow
-> hall

# w_storm
set sky = storm
-> hall

# hall
[b]◈ THE DRY STEP[/b]

? !met_dorrit: The inn's doorstep is one enormous slab of grey stone, worn into a dip in the middle. It's black along one side, as if it's been in a fire, and it looks a good deal older than the house on top of it.

? !met_dorrit: Inside there's a long, low room with a stone floor. Two big tables run down it with benches on both sides, and a staircase goes up in the far corner. A very old iron pot hangs over the fire. The whole place smells of onions and new bread.

? met_dorrit: The long, low room runs from the fire at one end to the stairs at the other, with the two big tables in between. The old iron pot is over the fire.

? sky = rain: Rain runs down the little windows and drips off the end of the roof.
? sky = fog: There's nothing in the windows but fog.
? sky = snow: Snow is piling up on the window ledges.
? sky = storm: The wind howls in the chimney, and every so often the whole fire leans over.

? sky = storm and time != night: Half the street has come up the hill to sit out the storm. There are people on the benches, on the stairs and under both tables, and somebody has to move their feet before you can get in.
? sky = storm and time = night: People from the village are asleep on the benches, under the benches and halfway up the stairs. The fire has been built up high, and one man gets up to put the bar back across the door after you.

? sky != storm and season = spring and time = day: There's a row of boots along the wall by the door, thick with clay. Their owners are eating in their socks.
? sky != storm and season = spring and time = evening: Both tables are full. They're talking about clay at one end of the room and flax at the other, and neither end can hear itself.
? sky != storm and season = spring and time = night: The benches are up on the tables, and the floor is still wet from the mop.

? sky != storm and season = summer and time = day: The room is nearly empty. An old man has one of the big tables to himself, and he's spread out his dinner to fill it.
? sky = clear and season = summer and time = evening: The door is propped open, and most people have carried their mugs out to the grass. The ones still inside are here because of the bread.
? sky != storm and sky != clear and season = summer and time = evening: Everybody who'd be out on the grass tonight has come inside, and there are children under both tables.
? sky != storm and season = summer and time = night: It's warm even with the fire low. Two moths are going round the last lamp.

? sky != storm and season = autumn and time = day: The tables are full of people in good coats. They've laid out bunches of flax between the plates, and they're arguing about it one strand at a time.
? sky != storm and season = autumn and time = evening: Every seat is taken by somebody in a good coat. They're all talking about flax, and whenever anyone says a price, the whole table stops to listen.
? sky != storm and season = autumn and time = night: The flax buyers have gone up to bed. A dozen good coats are hanging by the fire to get the smell of the ponds out. It isn't working.

? sky != storm and season = winter and time = day: Half a dozen old people have the table nearest the fire. Going by the number of mugs, they've been there since breakfast.
? sky != storm and season = winter and time = evening: Both tables are packed, shoulder to shoulder, and somewhere in the middle of it all there's a fiddle.
? sky != storm and season = winter and time = night: Two travelers are asleep on the benches by the fire. Somebody has put a blanket over each of them, and tucked it in.

? met_dorrit and time != night and (!asked_step or !asked_inn or !asked_chair): Dorrit hurries over, says your name, and apologizes for the wait. There hasn't been one. Perpetua waves from her chair and wants to know if you've eaten.
? met_dorrit and time != night and asked_step and asked_inn and asked_chair: Dorrit says hello from the kitchen door, and you can hear her from there. Perpetua waves from her chair and wants to know if you've eaten.
? met_dorrit and time = night: Dorrit is still up, trying the catch on every window. She gives you a small wave. Perpetua is asleep in her chair with the red shawl up to her chin.

? !met_dorrit and time != night: "Dorrit!" somebody shouts, before you've gone two steps. "There's a man here. Looks like you have a new customer!"
? !met_dorrit and time = night: "Dorrit!" somebody shouts, as if nobody in the house could possibly be asleep. "There's a man here. Looks like you have a new customer!"

? !met_dorrit: An old halfling woman is sitting by the fire in a cushioned chair, with her feet up on a stool. She's tiny and round, with a red shawl and a cloud of white curls. "How can I help you, love? You need some food?" she asks you.

? met_dorrit and dirty and season != autumn and time != night: Perpetua adds that you could do with a wash.
-> hall_menu

# hall_menu
- if !met_dorrit: "I've only just come in." -> eat_just
- if !met_dorrit: "That depends. What's in the pot?" -> eat_pot
- if !met_dorrit: "Do I look that bad?" -> eat_bad
- if met_dorrit: [2 Copper Bits] Buy a bowl of fish stew and bread. [~20 min] [+2 Temp HP, +1 CON for 4h] -> stew
- if met_dorrit: [1 Copper Bit] Buy a mug of honey beer. [~10 min] [+1 CHA for 4h] -> beer
- if met_dorrit and (!asked_step or !asked_inn or !asked_chair): Talk with Dorrit. -> dorrit
- if met_dorrit and time != night and (!asked_roof or !asked_pot or !asked_proud): Talk with Perpetua. -> perpetua
- if met_dorrit and have_room: Go up to your room. -> room
- if met_dorrit and !have_room and season = autumn: [8 Copper Bits] Take a room for 24 hours. -> rent
- if met_dorrit and !have_room and season != autumn: [6 Copper Bits] Take a room for 24 hours. -> rent
- if met_dorrit: Go out to the stable yard. -> yard
- if met_dorrit: Go back out to the street. -> out

# eat_just
"I've only just come in," you say.

"That isn't what I asked."

-> meet

# eat_pot
"That depends," you say. "What's in the pot?"

"Fish. You'll like it," she says, and that seems to be decided.

-> meet

# eat_bad
"Do I look that bad?" you ask.

"You look like a man who forgets to eat," she tells you, quite kindly.

-> meet

# meet
A tiefling woman comes out of the kitchen, drying her hands on her apron. She's in her early twenties, you'd guess, very tall and wide across the shoulders, with violet skin, a round face and small horns that curl close to her head. A thick black braid hangs down the back of her yellow dress. She says something to you, and you don't hear a word of it.

You lean in. "Sorry, what was that?"

"I said I'm sorry," she says, hardly any louder. "About the wait. I'm Dorrit. It's my inn, or... it's just the inn, I guess. Just arrived in Reedmere? How are you finding the village?"

"It's going very well so far. I'm ${name}."

"Dorrit Pottle," says the old woman, loud enough for both of them. "Tell him properly! It's her inn now. I've retired. I'm Perpetua Pottle. And stand up straight, Dorrit, he won't bite."

One of them would have to duck under most doors, and the other one's feet don't reach the floor. "Pottle," you say, looking from one to the other. "I can see the likeness."

"People do say so," says Perpetua, very pleased. Dorrit looks down at her apron, and you catch the end of a smile.

? time = night: That seems to settle it for Perpetua. She shuts her eyes, and a moment later she's snoring.

? dirty and season != autumn and time != night: Perpetua adds that you could do with a wash.
set met_dorrit
-> hall_menu

# stew
? !had_stew: The stew is thick with fish and barley, and there's something sharp in it that you can't put a name to. You take one mouthful, and then you stop looking at the room and only look at the bowl.

? !had_stew: Dorrit has stayed by the table, holding on to her apron. "It's only stew, I'm sorry," she says. "There's more bread, if you'd like. Is the bread all right?"

? !had_stew: "Dorrit," you say, "I'd fight somebody for this."

? !had_stew: She opens her mouth, and nothing comes out. Her face goes a much darker shade of violet. Then she turns around and walks very fast into the kitchen.

? !had_stew and time != night: "I heard that!" Perpetua shouts after her. "What did I tell you?"

? had_stew and season = spring: The first green onions of the year are chopped over the top of the stew, and the bread is still hot.
? had_stew and season = summer: There are fresh peas in the stew, sweet enough to eat on their own.
? had_stew and season = autumn: The stew is dark with mushrooms, and for as long as it lasts you can't smell the ponds at all.
? had_stew and season = winter: The stew is so thick that your spoon stands up in it by itself.

? had_stew: Dorrit checks your bowl when she takes it away. You've wiped it clean, and she looks relieved.
set had_stew

[b][Meal Eaten: +2 Temporary HP | +1 CON for 4 Hours][/b]
-> hall_menu

# beer
The beer is brown and a little sweet, and it goes down like nothing at all. You only notice how strong it is when you go to put the mug down and the table is lower than you thought.

[b][Beer Drunk: +1 CHA for 4 Hours][/b]
-> hall_menu

# dorrit
? !talked_dorrit: Dorrit comes over with a cloth in her hand. She stays on her feet, in case somebody needs something. "Is anything wrong?" she asks.

? !talked_dorrit: "Nothing at all. I thought I'd talk to you."

? !talked_dorrit: "Oh," says Dorrit. She looks behind her, in case you meant somebody else.

? talked_dorrit: Dorrit comes over to talk. This time she sits down, right on the end of the bench.
set talked_dorrit
-> dorrit_menu

# dorrit_menu
- once if !asked_step: "What happened to your doorstep? It looks like somebody cooked on it." -> d_step
- once if !asked_inn: "She said it's your inn now. How long has that been?" -> d_inn
- once if !asked_chair: "Does she always tell you how to stand?" -> d_chair
- if !asked_step or !asked_inn or !asked_chair: Let her get back to work. -> dorrit_end
- if asked_step and asked_inn and asked_chair: Something is boiling over in the kitchen. Let her go. -> dorrit_done

# d_step
set asked_step
"What happened to your doorstep?" you ask. "It looks like somebody cooked on it."

"That's from the war, when the village burned. It was before I was born." She rubs at the table with the cloth, although it's clean. "It's the only piece of the old inn that's left. They built the new one on top."

"And the name? I've seen drier steps."

"It's because of the lake. The old village was down at the bottom, by the water, and some springs it flooded. It never got up as far as this. So everybody came here to sleep until it went down, and they brought their chickens." She stops to see if you're bored. "It couldn't happen now. The new street goes all the way up the hill. But I've got a list."

"A list of what?"

"Where everybody would sleep. If it did happen." She says it very quietly, even for her. "I can fit in two hundred and twelve. I don't know what to do about the other six hundred."

Two hundred and twelve isn't a guess. She must have been round this house with a piece of string. "Where would you put me?" you ask.

Dorrit thinks about it properly. "Next to the flour," she says. "It's the warmest place. Would that be all right?"

"I've had worse offers," you say, and she goes back to rubbing the table, looking pleased.
-> dorrit_menu

# d_inn
set asked_inn
"She said it's your inn now," you say. "How long has that been?"

"Not very long. She gave me the keys at breakfast one day and told everybody she'd retired." Dorrit touches the pocket of her apron, and something jingles. "I've cooked here since I could see over the table, so that part's all right. It's everything else. People ask me things."

"What sort of things?"

"Can they pay next week. Can they bring the dog in. And I always say yes, because they're already there in front of me and I don't want to start off as being the innkeeper everyone doesn't like."

"It's your inn, right? You can tell them no."

"I know. I do try, but it's hard in practice." She folds the cloth in half, and then in half again.

-> dorrit_menu

# d_chair
set asked_chair
"Does she always tell you how to stand?" you ask.

Dorrit looks across at the chair by the fire before she answers. "Only when I'm slouching. She's usually right. She has sharp ears and good eyes. She can tell when a pot needs stirring from over there, just by the sound of it."

"I thought she'd retired."

"She did. Then she had her chair moved, so she could see into the kitchen."

"You could ask her to stop."

"She'd say she didn't mind." Dorrit pulls the end of her braid over her shoulder and holds on to it. "She'd stop, too, and she'd just sit there. This has been her inn for forty-six years. It'll take some time for her to stop acting like an innkeeper."

"So you let her shout at you instead."

"Is that stupid?"

"No," you say. "It's kind. But you're the one who gets shouted at, so maybe ask her for one morning off a week."

"One morning," says Dorrit. She says it again without any sound, to see how it feels.
-> dorrit_menu

# dorrit_end
"I'll let you get on," you say.

"Was that everything?" asks Dorrit. "You can call me if it wasn't. Or wave, if it's loud."
-> hall_menu

# dorrit_done
Dorrit is halfway to the kitchen when she stops and turns around. "Thank you for asking me things," she says, and you hear every word of it from where you're sitting.
-> hall_menu

# perpetua
? !talked_perpetua: "Sit down, love," says Perpetua. She takes her feet off the stool so that you can have it. "When did you last have a proper supper, at a table?"

? !talked_perpetua: "I eat at tables," you say. "Now and then. Though most days I'm just happy to have a roof over my head."

? !talked_perpetua: "You eat standing up. I can always tell." She pulls her shawl straight. "I used to serve supper here when it had no roof."

? talked_perpetua: Perpetua takes her feet off the stool for you. She gets her own questions in first: what you've eaten, where you've been sleeping, and whether it was damp.
set talked_perpetua
-> perpetua_menu

# perpetua_menu
- once if !asked_roof: "You served supper in here with no roof?" -> p_roof
- once if !asked_pot: "That pot over the fire looks older than the house." -> p_pot
- once if !asked_proud: "You're very proud of Dorrit, aren't you?" -> p_proud
- if !asked_roof or !asked_pot or !asked_proud: Give her back her stool. -> perpetua_end
- if asked_roof and asked_pot and asked_proud: Perpetua wants her feet up. Give her back her stool. -> perpetua_done

# p_roof
set asked_roof
"You served supper in here with no roof?" you ask. "Couldn't they have eaten somewhere else?"

"There wasn't anywhere else! The whole village burned in the war, and we'd come home to nothing. Black posts, and grass. There were people just sitting down in the road." Perpetua shakes her head. "They'd got four walls up for me, so I lit a fire in the middle of the floor and made a stew."

"I bet that cheered them up."

"It didn't. Half of them weren't ours. They were soldiers from Dunmow who'd been promised houses here, and they sat at that table, and we sat at this one, and nobody said a word. You could hear people chewing. So I went round and took away half the spoons."

"You took their spoons?"

"I gave them one between two. One of ours and one of theirs." She holds up a single finger. "You can't sit there and not talk to a man when you're waiting for his spoon."

You look down the room at the two long tables. "Did it work?"

"There were three weddings by the next summer," says Perpetua. "One of them was a mistake, but I did tell her."
-> perpetua_menu

# p_pot
set asked_pot
"That pot over the fire looks older than the house," you say.

"It's been to the castle and back." Perpetua is delighted that you asked. "The old count came to see us before the war. The Emperor was marching on Dunmow, and we were in the way. He said he'd have to burn the village, every bit of it, so the army wouldn't find a roof or a turnip when it got here. He stood out there in the road and told us so himself."

"And you let him?"

"Not only was he right, it was his right to do so, love. He could have ordered his knights or soldiers to do the deed. Instead he came himself, and spoke to us like he was about to put fire to his own castle. He said he'd pay for it all and build it again. We had two days to pack, and then he burned it down with great balls of fire, cast from his own hands. Everybody else had taken their beds and their good clothes, and I'd taken my pots."

"You left your clothes behind?"

"You can get a dress anywhere. He put us in people's houses, all over Dunmow. I had a lady's best bedroom, and a girl who brought me breakfast on a tray. I stood it for six days, and then I walked up to the castle, found the kitchen and started on the carrots." She folds her hands on her stomach. "By the end of the winter I was cooking for the whole village and half his soldiers. His own cook never forgave me."

"And did the count pay?"

"He was killed that spring, the poor man. He never saw one brick of it." For a moment she isn't loud at all. "But his people paid. Every house, and every bed, and they even asked me what I wanted for the hens."
-> perpetua_menu

# p_proud
set asked_proud
"You're very proud of Dorrit, aren't you?" you say.

"Who told you that? Come here." Perpetua lowers her voice until it's about as loud as anybody else's. "She makes a better stew than I ever did. Don't tell her."

"Shouldn't somebody?"

"She'd only worry about the next one." She watches the kitchen door for a while. "Her mother cooked for me, and her father dug clay. They were lovely, both of them. Then there was a fever, and they were gone in a week. She was six years old. I said she could sleep here until somebody decided where she ought to go."

"And who decided?"

"Nobody ever came to ask, and I made sure not to remind them." Perpetua smooths the shawl over her knees. "I'd never had any of my own. I'd stopped minding, I had an inn to run. Then one night she had a bit of a cough, and I sat up with her until it got light, listening to her breathe. She was perfectly all right. I wasn't."

? had_stew: You think of Dorrit, holding on to her apron. "She thinks people are only being polite about the stew," you say. "She might believe it from you."
? !had_stew: You think of Dorrit saying it's her inn, and then taking half of it back. "I don't think she knows any of that," you say. "She might believe it from you."

Perpetua opens her mouth to tell you why you're wrong. It takes her longer than usual. "Did she look tired to you?" she asks.
-> perpetua_menu

# perpetua_end
You get up, and Perpetua puts her feet back on the stool. She tells you to have some bread before you go anywhere.
-> hall_menu

# perpetua_done
You get up, and Perpetua puts her feet back on the stool. "You're a good listener," she says. "Stand up straight, love."
-> hall_menu

# rent
? !rented_before: "Have you got a room?" you ask.

? !rented_before and season != autumn: "Yes. There's a nice one at the front," says Dorrit. "It's six copper. Is that too much?"
? !rented_before and season = autumn: "There's one left, at the front," says Dorrit. "It's eight copper, I'm sorry. It's only six when the buyers aren't here. Is that too much?"

? !rented_before: "Never ask a man that," you say. "He'll always say yes. Just tell him the price and look bored."

? !rented_before and season != autumn: "It's six copper," says Dorrit, and does her best to look bored. It comes out as worried, but you pay her.
? !rented_before and season = autumn: "It's eight copper," says Dorrit, and does her best to look bored. It comes out as worried, but you pay her.

? !rented_before and season = autumn and time != night: "And don't you go giving him your own bed!" shouts Perpetua. "She's done that twice since they filled the ponds!"

? !rented_before and season = autumn and time != night: "They'd come such a long way," says Dorrit to the floor.

? !rented_before: The key is tied to a big wooden spoon. "It's so you can't lose it," she says. "People still do."

? rented_before: Dorrit tells you the price in one breath, looks nearly bored, and gives you the key on its wooden spoon.
set have_room
set rented_before
=== Climb the stairs to your room…
-> room

# room
[b]◈ YOUR ROOM: THE DRY STEP[/b]

? !seen_room: It's a small, plain room, and somebody has thought very hard about it. There's a bed, a chest, a stool and a washstand. There are also four spare blankets, three spare candles, a bucket of sand by the door in case of fire, and a coil of rope under the window in case of a bigger one.
? seen_room: The room is small, plain and ready for anything. The four spare blankets are folded on the chest, the bucket of sand is by the door, and the rope is under the window.

? season = spring: A jar of yellow flowers stands on the washstand, with a saucer under it in case it leaks.
? season = summer: The bed has been pulled over to the window, where the air is.
? season = autumn: Bunches of mint hang all around the window. They're doing their best against the ponds.
? season = winter: The kitchen chimney comes up through one corner, and the bricks are as warm as a loaf.

? sky = clear and time = day: From the window you can see straight down the street to the lake, and everybody's business on the way.
? sky = clear and time = evening: From the window you can watch the lamps being lit, one house after another, all the way down to the lake.
? sky = clear and time = night: From the window the street is a double row of dark roofs, with the stars on the lake at the end of it.
? sky = rain: Rain patters on the tiles over your head.
? sky = fog: Fog is leaning on the window, and the street might as well have been taken away.
? sky = snow: Snow slides off the roof past the window now and then, and lands with a thump.
? sky = storm: The wind pulls at the shutters, and the whole roof creaks like a ship.
set seen_room

- Bar the door and sleep in the bed. [~8 Hours] -> sleep
- Wash at the basin. [~10 min] -> wash
- Go back downstairs. -> hall

# sleep
? season = spring: You sleep well. You wake up once, when a stair creaks outside your door and a very soft voice says sorry to it.
? season = summer: You sleep on top of the sheet with all four blankets on the floor, and you don't move until you wake.
? season = autumn: The buyer in the next room talks in his sleep. By the sound of it, he's getting a very good price.
? season = winter: You sleep with your back against the warm bricks. When you wake up, you've got the pattern of them down one arm.
-> room

# wash
The water in the jug is hot, though you never heard anybody bring it up. The soap is plain and grey. The towel is thick, soft linen, and it must be worth more than everything else in the room.
unset dirty
-> room

# yard
[b]◈ THE DRY STEP: STABLE YARD[/b]

? !seen_yard: The stable yard is around the side of the inn, behind a stone wall. A row of open stalls runs down the left under a tiled roof. There's a stone trough in the middle, and a cart shed full of firewood across from the stalls. Twelve buckets of water stand in a line along the wall, all of them full to the top. You can guess whose idea that was.
? seen_yard: The stalls run down the left of the yard, with the trough in the middle and the cart shed across from them. The twelve buckets are still lined up along the wall, and they're still full.

? sky = clear and time = day: The sun is on the wall, and past the gate you can see up the hill to the flax fields.
? sky = clear and time = evening: The light is going, and it's already dark at the back of the stalls.
? sky = clear and time = night: The sky over the yard is full of stars, and each bucket has a few of its own.
? sky = rain: Rain pours off the stable roof, and the buckets are running over.
? sky = fog: Fog has filled the yard to the top of the wall, and the trough is only a dark shape in the middle.
? sky = snow: Wet snow is settling on the stable roof and along the top of the wall.
? sky = storm: The wind comes over the wall and bangs every gate and door that isn't tied down.

? sky = storm: Nobody is out here. Boards have been put up across the front of the stalls, and you can hear the horses moving about behind them.
? sky != storm and time = night: A lantern hangs by the stalls, and the horses are asleep on their feet.
? sky != storm and time != night and season = spring: There's hardly a horse here. They're wanted for the clay and the fields, and a girl of about fifteen is making the most of it by mucking out every stall at once.
? sky != storm and time != night and season = summer: A girl of about fifteen is brushing down a cart horse twice her height. It has rested its chin on her head.
? sky != storm and time != night and season = autumn: The yard is packed with buyers' carts, and every stall has a horse in it. A girl of about fifteen is squeezing between them with a bucket in each hand.
? sky != storm and time != night and season = winter: The horses have blankets on, and their breath hangs in front of the stalls. A girl of about fifteen is breaking the ice on the trough with a stick.
set seen_yard

- Go over to the stalls to check on your horse. -> yard_horse
- Go back inside. -> hall
- Go back out to the street. -> out

# yard_horse
(The game's shared stable page opens here.)

- Come away from the stalls. -> yard

# out
You step down off the big stone doorstep and into the street.

That's the end of the draft.

- Go back in. -> hall
- Change the season, the hour or the weather. Everything you've done is kept. -> start
- Start again from the first visit. -> start_again

# start_again
unset met_dorrit
unset talked_dorrit
unset talked_perpetua
unset had_stew
unset have_room
unset rented_before
unset seen_room
unset seen_yard
unset dirty
unset asked_step
unset asked_inn
unset asked_chair
unset asked_roof
unset asked_pot
unset asked_proud
-> start
```
