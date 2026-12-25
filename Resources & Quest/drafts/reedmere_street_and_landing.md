# Reedmere: the Street and the Clay Landing · Playable Draft

Play this from the Story Boards server (`/draft#file=drafts/reedmere_street_and_landing.md`). The settlement plan is `REEDMERE_SETTLEMENT_PLAN.md`.

The village street, which is the way into everything else, and the shore at the bottom of it. The inn, the Gathering Hall and the market get drafts of their own, so their buttons lead to a stub here. No quest starts in either place.

## Stand-ins for things the game tracks

- `season`, `time`, `sky` and `rest` stand for `current_season`, the clock, the weather and the rest day (Hallowday). The start pages set them.
- `late` is the second part of summer. In the game, the flax is in flower in Cancer, and pulled in Leo and Virgo.
- `v` picks one of the small moments that take turns with the clock. "Let an hour go by" is for review only.
- `seen_street`, `seen_landing`, `met_tobiah` and the `asked_` flags would become `rm_` variables.

## Tobiah Loomis

His full profile is in the settlement plan. In this scene:

- **Warm, quick and impatient.** He starts a sentence, drops it and starts a better one.
- **He's friends with you inside a minute,** and he means it.
- **He makes promises he can't be sure of.** The last question shows it.
- **He's angry, and there's nobody to be angry with.** His father got everything he was promised.
- He doesn't bring up Emeric's field. The first visit to the Gathering Hall does that.

## Notes for the build

- **The street** is open at all hours. The pump gives fresh water, and the player can wait.
- **The landing** is open at all hours too, and only dangerous weather shuts it. The plan said Morning through Dusk, but a shore has nothing to shut, and the night picture would never be seen. Work stops at dusk instead.
- The player can wait and fish at the landing (`fish_here "lake"`). It has no drinking water, because of the ponds.
- **Tobiah** is there in daylight, in fair weather, on working days, until his three questions are used up. If the player has already met him in the Gathering Hall, his first lines here need a second version.
- **The walk to the ponds** plays once each season, in the same hours.
- Rain, fog and snow lines don't mention people, so they can sit above any street line.
- The map tile says "low roofs". The houses have two floors, so that line needs changing when this is built.

```play
let name = Rowan

# start
[b]REEDMERE · PLAY DRAFT[/b]

Pick a season first, then the hour and the weather.

- Autumn. This is when most players first arrive. -> s_autumn
- Winter. -> s_winter
- Spring. -> s_spring
- Early summer, with the flax in flower. -> s_summer
- Late summer, with the flax pulled. -> s_late

# s_autumn
set season = autumn
unset late
-> pick_time

# s_winter
set season = winter
unset late
-> pick_time

# s_spring
set season = spring
unset late
-> pick_time

# s_summer
set season = summer
unset late
-> pick_time

# s_late
set season = summer
set late
-> pick_time

# pick_time
What time is it?

- Day, on a working day. -> t_day
- Day, on the rest day. -> t_rest
- Dusk, on a working day. -> t_dusk
- Dusk, on the rest day. -> t_dusk_rest
- Night. -> t_night

# t_day
set time = day
unset rest
-> pick_sky

# t_rest
set time = day
set rest
-> pick_sky

# t_dusk
set time = dusk
unset rest
-> pick_sky

# t_dusk_rest
set time = dusk
set rest
-> pick_sky

# t_night
set time = night
unset rest
-> pick_sky

# pick_sky
And the weather?

- Clear. -> w_clear
- Grey. -> w_grey
- Rain. -> w_rain
- Fog. -> w_fog
- Snow. -> w_snow
- A storm. The landing is shut. -> w_storm

# w_clear
set sky = clear
set v = 1
-> street

# w_grey
set sky = grey
set v = 1
-> street

# w_rain
set sky = rain
set v = 1
-> street

# w_fog
set sky = fog
set v = 1
-> street

# w_snow
set sky = snow
set v = 1
-> street

# w_storm
set sky = storm
set v = 1
-> street

# street
[b]◈ REEDMERE[/b]

? !seen_street and season = autumn: You smell Reedmere before you see it. It's like cabbage that somebody boiled a week ago and forgot about.
? !seen_street and time = day and sky != fog and sky != storm: The road comes over a rise between the fields, and a street of brick houses runs away below you to a lake. It's so straight that it could have been drawn with a ruler.
? !seen_street and time = dusk and sky != fog and sky != storm: The road comes over a rise between the fields. Below you, smoke is going up from two straight rows of chimneys, with a lake behind them.
? !seen_street and time = night and sky != fog and sky != storm: The road comes over a rise between dark fields. Two straight rows of lit windows run away below you, and stop where a lake begins.
? !seen_street and (sky = fog or sky = storm): The road tips downhill, and brick houses loom up on both sides of you, one after another.
? seen_street and time = day: You follow the road over the rise and down into Reedmere.
? seen_street and time = dusk: You come over the rise into Reedmere as the evening settles.
? seen_street and time = night: You follow the dark road over the rise and down into Reedmere.

? !seen_street: The houses are all the same: two floors, small windows, a plank door and a tiled roof. They all look about as old as each other, too. People have tried to make their own look different, with ivy, benches and shutters painted in every color.

? !seen_street: On one side stands a brick barn six houses long, with a slatted loft under its roof. The street widens in front of it to make room for a wooden pump and a stone trough. Bundles of dry flax lean against the walls. That's what linen is made from, but you'd take it for straw.
? !seen_street and time != night and sky != fog and sky != storm: The inn stands by itself at the top of the hill. Past it, an old milestone leans in the grass, with no road anywhere near it.
? !seen_street and (time = night or sky = fog or sky = storm): The inn stands by itself at the top of the hill.
? seen_street: The one long street runs down from the inn to the reeds and the lake, between two rows of matching brick houses. The pump stands in the wide part, in front of the barn.

? sky = clear and time = day: The sky is clear, and the lake is bright blue at the bottom of the street.
? sky = clear and time = dusk: The sun is going down over the lake, right at the end of the street, and the bricks on both sides have turned deep red.
? sky = clear and time = night: The sky is clear and full of stars. There are more of them in the lake.
? sky = grey and time != night: Grey cloud hangs low over the roofs, and the lake is the same grey at the bottom of the street.
? sky = grey and time = night: Cloud covers the stars, and the street is black between one lit window and the next.
? sky = rain: Rain drips the whole length of the barn roof and runs away down both sides of the street toward the lake.
? sky = fog: Fog has come up from the lake. The street goes down into it, and you can't see past the fifth house.
? sky = snow: Wet snow is settling on the roofs and the rim of the trough, and turning to slush in the street.
? sky = storm: The wind comes straight up the street from the lake and throws the rain against the doors. All along the barn, the roof tiles are rattling.

? season = spring and time != night and sky != fog and sky != storm and sky != snow: Above the inn, the fields are bare brown earth, raked smooth for sowing.
? season = summer and !late and time = day and sky != fog and sky != storm and sky != snow: Above the inn, the flax is in flower, and the whole hillside has turned pale blue.
? season = summer and !late and time = dusk and sky != fog and sky != storm and sky != snow: Above the inn, the flax has dropped its petals, and the ground between the rows is blue with them.
? season = summer and late and time != night and sky != fog and sky != storm and sky != snow: Above the inn, the flax has been pulled up. It stands drying all over the fields, in bundles propped together like small tents.
? season = autumn and seen_street: The rotten smell from the lake hangs over the whole street.
? season = winter and time != night and sky != fog and sky != storm and sky != snow: Above the inn, there's nothing in the fields but crows.

-> street_life

# street_life
? sky = storm: Every door is shut, and the street is empty.

? sky != storm and time = night and (v = 1 or v = 4): A man comes up the street with a lantern. He holds it up to one door, then to the next, and goes in at the third.
? sky != storm and time = night and (v = 2 or v = 5): Behind one of the shutters, somebody is singing a child to sleep. By the sound of it, the child is winning.
? sky != storm and time = night and (v = 3 or v = 6): A cat is sitting on top of the pump. It watches you all the way past.

? time = dusk and !rest and (sky = rain or sky = snow or sky = fog): People come up from the lake with their collars turned up, and the doors open and shut along the street.
? time = dusk and rest and (sky = clear or sky = grey): People are getting up off the benches one at a time and going in, and lamps are being lit behind the shutters.
? time = dusk and rest and (sky = rain or sky = snow or sky = fog): Nobody is out. Lamps are being lit behind the shutters, one house after another.
? time = dusk and !rest and (sky = clear or sky = grey) and season = spring: People come up from the lake with spades on their shoulders. They stop at the pump to wash their arms, and there's a queue for it halfway down the street.
? time = dusk and !rest and (sky = clear or sky = grey) and season = summer: Everybody is still outside. They're eating supper on the benches and doorsteps the whole length of the street, and talking across it.
? time = dusk and !rest and (sky = clear or sky = grey) and season = autumn: People come up from the lake in twos and threes, soaked to the elbow. They wash at the pump, and it doesn't help with the smell.
? time = dusk and !rest and (sky = clear or sky = grey) and season = winter: The barn doors open and let everybody out at once. They come out grey with dust, coughing and talking, and hurry off to their own doors.

? time = day and (sky = rain or sky = snow): The benches are empty and the doors are shut. A woman runs out to the pump with a bucket, fills it, and runs back in.
? time = day and sky = fog: Voices and footsteps go up and down the street, and now and then a person comes with them.
? time = day and rest and (sky = clear or sky = grey): Nobody is working. The benches are full, and the children have marked out a game that seems to need the whole street.

? time = day and !rest and (sky = clear or sky = grey) and season = spring: Half the village is going down to the lake with spades, and the other half is going up to the fields with sacks of seed. They meet in the middle and get in each other's way.
? time = day and !rest and (sky = clear or sky = grey) and season = summer and !late: People slow down at the top of the street to look at the fields, even the ones who are carrying something heavy.
? time = day and !rest and (sky = clear or sky = grey) and season = summer and late: Whole families come down from the fields with their arms full of flax, roots and all. The smallest children have a stalk each.
? time = day and !rest and (sky = clear or sky = grey) and season = autumn: Carts stand nose to tail outside the inn. People in good coats walk along the bundles by the barn, pull out a strand here and there, and hold it up to the light. Some of them are breathing through a handkerchief.
? time = day and !rest and (sky = clear or sky = grey) and season = winter: A steady thumping comes out of the barn, as if a hundred people were knocking to be let out. The street is nearly empty, so that must be where everybody is.

? time = day and !rest and (sky = clear or sky = grey) and v = 1: A man gets down off his cart, knocks at a door and asks for somebody. He's sent four doors down, and counts them out loud as he goes.
? time = day and !rest and (sky = clear or sky = grey) and v = 2: Two small boys push a smaller one past in a barrow. He's the one giving the orders.
? time = day and !rest and (sky = clear or sky = grey) and v = 3: An old man oils the pump handle, works it twice, listens to it, and oils it again.
? time = day and !rest and (sky = clear or sky = grey) and v = 4: On one of the benches, a woman is combing a bunch of flax. The part she's finished looks like long, fair hair.
? time = day and !rest and (sky = clear or sky = grey) and v = 5: Two people are having a conversation across the street, each from their own bench, at the top of their voices.
? time = day and !rest and (sky = clear or sky = grey) and v = 6: A girl leads a donkey up the hill with a basket of bricks on each side. The donkey seems to be in charge.

set seen_street
-> street_menu

# street_menu
- if sky != storm: [b]The Clay Landing[/b]: down through the reeds to the shore. [~5 min] -> landing
- if sky = storm: [b]The Clay Landing[/b] (waves breaking over the shore). -> landing_closed
- [b]The Dry Step[/b]: the inn at the top of the hill. [~5 min] -> stub
- if time = day and !rest and sky != storm: [b]Reedmere Market[/b]: stalls around the pump. [~5 min] -> stub
- if rest and sky != storm: [b]Reedmere Market[/b] (shut for the rest day). -> stub
- if time != day and !rest and sky != storm: [b]Reedmere Market[/b] (packed up until morning). -> stub
- if sky = storm: [b]Reedmere Market[/b] (empty in the weather). -> stub
- if time = day and !rest and sky != storm: [b]The Gathering Hall[/b]: the long barn, and the notice board. [~5 min] -> stub
- if rest and sky != storm: [b]The Gathering Hall[/b] (shut for the rest day). -> stub
- if time != day and !rest and sky != storm: [b]The Gathering Hall[/b] (shut until morning). -> stub
- if sky = storm: [b]The Gathering Hall[/b] (barred against the weather). -> stub
- [b]The road out of Reedmere[/b]: leave the village. -> leave
- (Review only) Let an hour go by on the street. -> street_hour

# stub
(This place gets a draft of its own.)
-> street_menu

# leave
(In the game, this goes to the map.)

- Come back down the road into Reedmere. -> street
- Pick another season, hour and weather. -> start

# street_hour
- if v = 1: An hour passes. -> sh2
- if v = 2: An hour passes. -> sh3
- if v = 3: An hour passes. -> sh4
- if v = 4: An hour passes. -> sh5
- if v = 5: An hour passes. -> sh6
- if v = 6: An hour passes. -> sh1

# sh1
set v = 1
-> street_life

# sh2
set v = 2
-> street_life

# sh3
set v = 3
-> street_life

# sh4
set v = 4
-> street_life

# sh5
set v = 5
-> street_life

# sh6
set v = 6
-> street_life

# street_return
[b]◈ REEDMERE[/b]

You walk back up through the reeds to the bottom of the street.
-> street_menu

# landing_closed
You get as far as the reeds. They're lying flat in the wind, and behind them the lake is breaking right over the pier. The barges have been dragged up the shore and roped down. You turn back.
-> street_menu

# landing
[b]◈ THE CLAY LANDING[/b]

? !seen_landing: The path comes out of the reeds onto the shore. A plank pier goes straight out into the lake, with two flat barges tied up beside it. On the right, the bank has been cut away into a wall of smooth clay, twice the height of a man, in two big steps with a ladder up them. Blocks of clay stand in neat rows by a small brick shed, each one about the size of a big loaf of bread.

? !seen_landing and sky != fog: To the left there's something odd about the lake. Its edge is straight there, and it has corners. Lines of old stakes stick up out of the water with nothing to hold up. Farther along the shore there's a row of square ponds with low banks around them.
? seen_landing: The pier runs out between the two barges, with the clay wall on one side and the reeds on the other.
? seen_landing and sky != fog: Out past the reeds, the old stakes stand in the water.

? sky = clear and time = day: The lake is blue and almost flat. You can pick out single trees on the far shore.
? sky = clear and time = dusk: The sun is going down across the water, and the clay wall glows orange in the last of it.
? sky = clear and time = night: It's a clear night, and the water is so still that the pier seems to run out into the stars.
? sky = grey and time != night: The sky is grey, and so are the lake, the clay and the pier.
? sky = grey and time = night: There's no moon. You can see the first few planks of the pier, and you can hear the rest.
? sky = rain: Rain hisses on the lake and runs down the clay wall in brown strings. The cut blocks have been covered with sacking.
? sky = fog: Fog lies on the water. The pier goes out into it, and you can't see the end.
? sky = snow: Wet snow lies along the pier and the sides of the barges, and the lake looks black beside it.

-> landing_life

# landing_life
? time = night and (v = 1 or v = 3 or v = 5): The barges creak against their ropes, and a duck complains about something in the reeds.
? time = night and (v = 2 or v = 4 or v = 6): Something slides into the water off the end of the pier, and the ripples come all the way in.
? time = night and season = autumn: The smell is worse down here. You could find where it's coming from with your eyes shut.

? time = dusk and rest: There's nobody on the shore, and the spades are all stacked in the shed.
? time = dusk and !rest: The diggers scrape the clay off their spades, lean them against the wall and start up the path for home.

? time = day and rest and (sky = clear or sky = grey or sky = fog): The spades are all stacked in the shed for the rest day. Two old men are fishing off the pier, and one of them says a word now and then.
? time = day and (sky = rain or sky = snow): Nobody's digging in this. A few people are sitting in the doorway of the shed, looking out at it.
? time = day and !rest and sky = fog and season != winter: You can hear spades, and somebody counting blocks onto a barge. You can't see anyone past the shed.
? time = day and !rest and sky = fog and season = winter: You can hear mallets, somewhere along the shore. You can't see anyone past the shed.

? time = day and !rest and (sky = clear or sky = grey) and season = spring: Four people are working a long wooden pump at the foot of the clay wall, two on each handle, and brown water pours away down a ditch to the lake. Behind them, blocks of clay go out to the barges from hand to hand along a line of people.
? time = day and !rest and (sky = clear or sky = grey) and season = summer: The digging is going at full speed. One row of people cuts the clay into squares and throws each block up to the row above, who catch it against their chests.
? time = day and !rest and (sky = clear or sky = grey) and season = autumn: The ponds are full of flax, sunk under the water in bundles with stones on top. The people turning it with poles have tied cloths over their faces, and the smell is so thick you could lean on it. The diggers are all working at the other end of the shore, and you can't blame them.
? time = day and !rest and (sky = clear or sky = grey) and season = winter: The clay has been spread along the shore in heaps, and the frost has cracked it. People are going from heap to heap with mallets, breaking up the biggest lumps.

? time = day and !rest and (sky = clear or sky = grey) and season != winter and (v = 1 or v = 5): Three diggers are eating bread and cheese on a stack of planks, with their boots off.
? time = day and !rest and (sky = clear or sky = grey) and season != winter and (v = 2 or v = 6): A block of clay slips off the pier and goes in with a splash. Everybody stops to look at the man who dropped it.
? time = day and !rest and (sky = clear or sky = grey) and season != winter and v = 3: The man on the nearest barge leans over to see how low it's sitting, and shakes his head at the next block.
? time = day and !rest and (sky = clear or sky = grey) and season != winter and v = 4: A woman chalks a line on a board for every row of clay that goes aboard.

? time = day and !rest and (sky = clear or sky = grey) and season = winter and (v = 1 or v = 3 or v = 5): Somebody has made a fire of old planks by the shed, and people take turns to stand at it.
? time = day and !rest and (sky = clear or sky = grey) and season = winter and (v = 2 or v = 4 or v = 6): A woman gives one of the heaps a kick, and half of it falls away in crumbs. She nods and goes on to the next.

? time = day and !rest and (sky = clear or sky = grey) and !met_tobiah: A man is standing at the near end of the pier, calling out to the others. He's a thickset human, somewhere in his late twenties by the look of him, with dark brown skin, a shaved head and a short black beard. His sleeveless leather jerkin is unlaced, and his voice is a good deal bigger than he is.
? time = day and !rest and (sky = clear or sky = grey) and met_tobiah and (!asked_pits or !asked_father or !asked_boys): Tobiah Loomis is at the near end of the pier. He waves you over as soon as he sees you.

set seen_landing
-> landing_menu

# landing_menu
- if time = day and !rest and (sky = clear or sky = grey) and !met_tobiah: Talk to the man on the pier. -> tobiah
- if met_tobiah and time = day and !rest and (sky = clear or sky = grey) and (!asked_pits or !asked_father or !asked_boys): Talk with Tobiah. -> tobiah
- once if time = day and !rest and (sky = clear or sky = grey): Walk along the shore to the ponds. [~15 min] -> ponds
- Walk back up to the street. -> street_return
- (Review only) Let an hour go by on the shore. -> landing_hour

# landing_hour
- if v = 1: An hour passes. -> lh2
- if v = 2: An hour passes. -> lh3
- if v = 3: An hour passes. -> lh4
- if v = 4: An hour passes. -> lh5
- if v = 5: An hour passes. -> lh6
- if v = 6: An hour passes. -> lh1

# lh1
set v = 1
-> landing_life

# lh2
set v = 2
-> landing_life

# lh3
set v = 3
-> landing_life

# lh4
set v = 4
-> landing_life

# lh5
set v = 5
-> landing_life

# lh6
set v = 6
-> landing_life

# tobiah
? !met_tobiah: "They can probably hear you in Dunmow," you say, walking up to him.

? !met_tobiah: "Good! They're the ones buying it." He laughs and sticks out his hand. "Tobiah. Tobiah Loomis. I dig here, same as my father did. And I talk for the others when something needs saying, because... well, you've heard me."

? !met_tobiah: You shake his hand. "${name}. And I can see why they picked you."

? !met_tobiah: "Are you after somebody? No, you're not, you've come for a look. Nobody comes down here for a look! Here, stand by me, or you'll get a block on your foot." He's already turned to shout past you. "Get down off the clay, the pair of you! I won't tell you again!"

? !met_tobiah: Two small boys are sitting on top of the nearest stack. They look at him with interest and stay where they are.
? met_tobiah: You join Tobiah on the pier. He shakes your hand again and asks how you are, and he waits for the answer.
set met_tobiah
-> tobiah_menu

# tobiah_menu
- once if !asked_pits: "Who puts fence posts in the middle of a lake?" -> q_pits
- once if !asked_father: "Your father dug here too?" -> q_father
- once if !asked_boys: "Those two on the clay. Are they yours?" -> q_boys
- if !asked_pits or !asked_father or !asked_boys: Let him get back to work. -> tobiah_leave
- if asked_pits and asked_father and asked_boys: Somebody's calling him from the clay. Let him go. -> tobiah_done

# q_pits
set asked_pits
"Who puts fence posts in the middle of a lake?" You nod at the old stakes. "I've met some stubborn farmers, but I've never seen one try to fence in the fish."

"That's not the lake, that's the old pits." Tobiah comes round beside you to point. "See the corner there? And the next one, behind the reeds? There's nine of them. When I was a boy you could've walked right across there."

"And now you'd need a boat. What happened?"

"We dug them, that's all. The good clay's right down low, so the water comes in from the first day, and you have to pump it out. Then the clay runs out. Well, nobody's going to stand there pumping an empty hole, are they? So by spring it's a pond. Then the bank goes soft, and one morning you come down here and it's just... lake."

"So the lake gets bigger every year, and you're the ones doing it."

"No, listen, it's not..." He looks at the corners in the water and rubs the back of his neck. "Well. Yes. A bit."
-> tobiah_menu

# q_father
set asked_father
"Your father dug here too?" you ask. "You'd think he'd have warned you."

"He did warn me! Get a trade, he said. I said, this is a trade." Tobiah folds his arms and looks at the clay wall. "He was a soldier, one of Dunmow's. They promised him a house when the war was over, and work, and he got both. I'll fight anyone who says he didn't. We're still in the house. Fifth one up from the reeds."

"A soldier got what he was promised? I'd have lost money on that."

"It was good money, too. We had meat twice a week. He bought my mother a mirror, this big." He holds out his hands to show you, and then drops them. "But you dig the best clay first, don't you? Anybody would. After that it gets worse, and they pay you less for it, so you have to dig twice as much. He was still at it when he died. Four years ago, now."

"I'm sorry," you say. "He should've had a few easy years at the end of all that."

"He never got angry about it. It's me that's angry."

"Who are you angry with?"

Tobiah opens his mouth, and then shuts it again. "That's the trouble," he says. "I can't think of anybody."
-> tobiah_menu

# q_boys
set asked_boys
"Those two on the clay," you say. "Are they yours, or did they come with the load?"

"They're mine. Six and four. It's the little one you've got to watch." He cups his hands to his mouth. "I said off!"

The boys climb down about a foot.

"Very obedient," you say.

"They listen to their mother." He's smiling, though. "The big one wants to dig. I cut a spade down for him, and now he sleeps with it. So I told him there'd still be clay here when he's grown up. I promised him."

You look at the wall. There isn't much of the bank left behind it. "And will there be?"

"There's got to be. Ten years, that's all I need. He'd be sixteen by then, he'd have..." He stops, and tries again. "Otherwise he'll go to Dunmow. They all do, when there's no work here. Then you see them once a year, at midwinter, if the road's clear."

"He's six. By next week he'll want to be a pirate."

Tobiah laughs, louder than the joke deserves. "That's what his mother says. Well, no. She says a baker."
-> tobiah_menu

# tobiah_leave
"I'll let you get back to it," you say.

Tobiah claps you on the arm. He's shouting at somebody again before you've gone ten steps.
-> landing_menu

# tobiah_done
"Coming! I'm coming!" Tobiah shakes your hand again and jumps down off the pier. "Come and find me if you need anything," he tells you over his shoulder. "Anything!"
-> landing_menu

# ponds
? season = spring: The ponds have been drained, and they turn out to be only waist deep. Two women are down in the nearest one with garden forks, throwing black muck up onto the bank. It steams a little.

? season = spring: "It goes on the fields," one of them says, when she sees you looking. "Come round this side, or you'll be wearing it."

? season = spring: You move just before the next forkful lands.

? season = summer: The ponds are full of clean water and children. A dozen of them are jumping in off the bank, and one little girl stands on the edge telling everybody else what they did wrong.

? season = summer: You sit on the grass for a while and watch. The water is clear to the bottom. Beside each pond there's a heap of flat stones, though nobody seems to be using them for anything.

? season = autumn: Up close, the smell makes your eyes water. The nearest pond is brown and bubbling. An old dwarf woman with a cloth over her nose pulls a single stalk out from under the stones, bends it until it cracks, and tries to peel a thread off it with her thumbnail.

? season = autumn: "Is that how you know when it's done?" you ask, breathing through your mouth.

? season = autumn: "The thread ought to come off in one long piece." This one comes off in three, and she drops the stalk back in. "It needs another four days. Take it out too early and you'll never get the thread off. Leave it too long and it rots as well."

? season = autumn: "It's hard to believe that somebody's going to wear that."

? season = autumn: "Somebody rich," she says.

? season = winter: The ponds are frozen over. A boy tries the ice on the nearest one with a stick, and then with one foot. Then he stops, and calls a smaller boy over to go first.

? season = winter: You clear your throat. The bigger boy looks round. "We were just going," he says.

You walk back along the shore to the pier.
-> landing_menu
```
