# Wetherfell: the Whole Village · Playable Draft

Play this from the Story Boards server: `/draft#file=drafts/wetherfell.md`. The plan is `WETHERFELL_PLAN.md`.

**What this is.** The first draft of Wetherfell, 2026-12-28: the hillside, the Spare Bed Inn, Wetherfell Market, the Overseer's Hall and Anders Rask's house, with every conversation. **Approved and built the same day.** The scene files in `web/mygame/scenes/stenmark/wetherfell/` are now the ones to change; `WETHERFELL_PLAN.md` lists what the game does differently.

## What to switch in the side panel

| Flag | What it means |
| --- | --- |
| `season` | `autumn`, `winter`, `spring` or `summer` |
| `time` | `pre-dawn`, `morning`, `midday`, `afternoon`, `dusk` or `night` |
| `weather` | `clear`, `overcast`, `fog`, `rain`, `sleet`, `snow`, `storm` or `blizzard` |
| `ground` | `dry`, `wet` or `sodden`: what the last few days of rain left behind |
| `market_day` | On: it's market day, and the market is crowded |
| `v` | `1` to `6`: which of the small street scenes is showing. At `6`, by midday or afternoon in good weather, somebody is singing on the hill |
| `has_insignia` | On: he has a Contractor's Insignia |
| `asked_letter` | On: Gudrun in Black Pike has told him about her letter, so Anders's house is on the menu |
| `advice` | `here`, `go` or `out`: what he told Gudrun to do about it. It changes Anders's house and his first conversation |
| `bowl_today` | On: he's already had his free bowl today |
| Any `_seen`, `met_` or `asked_` flag | Turn it off to read the first visit or a talk again |

## Things that only show up sometimes

- **Sten on his own.** Go to the inn at night, or before dawn, when Ebba is asleep.
- **The singing.** Hear it on the hillside (midday or afternoon, `v` at 6), then find the Overseer in her hall in the morning.
- **The Overseer.** She's in her hall in the morning. In a storm or a blizzard she's there all day.
- **Anders Rask.** His house only appears once Gudrun has told you about her letter.

## What the draft leaves out

- **Clock and money.** Time only moves when you sleep or change it yourself, and everything can be bought. The room doesn't run out after 24 hours.
- **Panels.** Trading, the job list and training are one line each.

```play
let name = Rowan
let known_names = Gudrun, Pike
let stand_ins = market_day

# start
[b]WETHERFELL · PLAY DRAFT[/b]

The whole village: the hillside, the inn, the market, the Overseer's Hall and one house at the top of the hill. The game has its own version now.

- Start on a clear autumn morning. You told Gudrun to go up and sit in the chair. -> quick
- Pick the season, the hour, the weather and what you told Gudrun. -> pick_season

# quick
set season = autumn
set time = morning
set weather = clear
set ground = dry
set v = 1
set asked_letter
set advice = go
set in_town
-> arrive

# pick_season
Which season?

- Autumn. -> s_autumn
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

- Before dawn. -> t_before
- Morning. -> t_morning
- Midday. -> t_midday
- Midday, on a market day. -> t_market
- Afternoon, with somebody singing on the hill (it needs clear or grey weather). -> t_singing
- Dusk. -> t_dusk
- Night. -> t_night

# t_before
set time = pre-dawn
set v = 1
unset market_day
-> pick_weather

# t_morning
set time = morning
set v = 1
unset market_day
-> pick_weather

# t_midday
set time = midday
set v = 2
unset market_day
-> pick_weather

# t_market
set time = midday
set v = 2
set market_day
-> pick_weather

# t_singing
set time = afternoon
set v = 6
unset market_day
-> pick_weather

# t_dusk
set time = dusk
set v = 1
unset market_day
-> pick_weather

# t_night
set time = night
set v = 1
unset market_day
-> pick_weather

# pick_weather
And the weather?

- Clear. -> w_clear
- Clear, after days of rain. -> w_wetclear
- Grey. -> w_grey
- Fog. -> w_fog
- Rain. -> w_rain
- Sleet. -> w_sleet
- Snow. -> w_snow
- A storm. The market is shut. -> w_storm
- A blizzard. The market is shut. -> w_blizzard

# w_clear
set weather = clear
set ground = dry
-> pick_go

# w_wetclear
set weather = clear
set ground = sodden
-> pick_go

# w_grey
set weather = overcast
set ground = dry
-> pick_go

# w_fog
set weather = fog
set ground = dry
-> pick_go

# w_rain
set weather = rain
set ground = wet
-> pick_go

# w_sleet
set weather = sleet
set ground = wet
-> pick_go

# w_snow
set weather = snow
set ground = wet
-> pick_go

# w_storm
set weather = storm
set ground = sodden
-> pick_go

# w_blizzard
set weather = blizzard
set ground = wet
-> pick_go

# pick_go
Ready.

=== if in_town: Go back to the hillside. -> street
- if !in_town: Come in along the road, with a Contractor's Insignia. -> way_insignia
- if !in_town: Come in along the road, without one. -> way_none

# way_insignia
set has_insignia
-> pick_advice

# way_none
unset has_insignia
-> pick_advice

# pick_advice
What happened with Gudrun's letter in Black Pike?

- You haven't talked to her about it. There's no fourth place on the menu. -> a_none
- You said "Tell him to bring the chair down here." -> a_here
- You said "Go up there and sit in it." -> a_go
- You said "I'm the wrong man to ask." -> a_out

# a_none
unset asked_letter
set in_town
-> arrive

# a_here
set asked_letter
set advice = here
set in_town
-> arrive

# a_go
set asked_letter
set advice = go
set in_town
-> arrive

# a_out
set asked_letter
set advice = out
set in_town
-> arrive

# arrive
[b]◈ WETHERFELL[/b]

? (time = pre-dawn or time = night) and (weather != storm and weather != blizzard): You come in off the road in the dark. A dog starts barking at you, and then another one farther up, until every dog on the hill knows that you're here.
? (weather = storm or weather = blizzard): You come in off the road with your head down, and you nearly walk into an iron post. There's a rope tied to it, going up the hill. You take hold of it.
? !wt_arrival_seen and !(time = pre-dawn or time = night) and (weather != storm and weather != blizzard): A man is mending a wall beside the road. He looks up at you, nods, and then takes a sudden interest in his wall.
? wt_arrival_seen and !(time = pre-dawn or time = night) and (weather != storm and weather != blizzard): You come in off the road at the bottom of the hill. A dog barks at you until it's had a good look.

set wt_arrival_seen
-> street_layers

# street
[b]◈ WETHERFELL[/b]

-> street_layers

# street_layers
? !wt_seen: Wetherfell has no street. Small stone houses are scattered over a mile of hillside, each with a low wall around it, and most of them are old shepherds' huts with a room or two built onto the side. The Coldspine goes straight up behind the highest ones.

? !wt_seen: A rope runs along the path at about the height of your waist, tied to an iron post every few yards. Wherever the path splits, the rope splits too, and there's a line going off to every front door on the hill.

? !wt_seen: At the bottom, beside the road, is a round stone sheepfold with walls as high as your chest. That's where Wetherfell Market is held, and there's a water trough outside the gate. The Spare Bed Inn is the first house up the path, three huts joined together, with three front doors in a row. The Overseer's Hall is halfway up the hill, square and plain, with the only slate roof in the village.

? wt_seen: The path climbs from the sheepfold past the Spare Bed Inn and the Overseer's Hall, with the rope beside it all the way up.

? weather = blizzard: Snow is blowing straight across the hill. You can see the rope, and the next post, and nothing after that.
? weather = storm: The wind comes down off the mountains hard enough to push you sideways, and the rain comes with it.
? weather = rain: Rain is running down the path in a dozen little streams, and the whole hillside smells of wet grass.
? weather = sleet: The sleet stings your face, and it's turning the path to grey slush.
? weather = snow: Snow is coming down, and every wall on the hill has a white top.
? weather = fog: The fog is down. The nearest houses are only grey shapes, and the rope goes up into it and disappears.
? (time = pre-dawn or time = night) and weather = clear: The stars are out, all the way down to the black edge of the mountains.
? (time = pre-dawn or time = night) and weather = overcast: There are no stars, and you can't tell where the hill stops and the mountains start.
? time = dusk and weather = clear: The sun is down, and the last of the light is on the snow at the top of the Coldspine.
? (time = morning or time = midday or time = afternoon) and weather = clear and season = winter: The sky is bright blue, and it's so cold that it hurts to breathe in.
? (time = morning or time = midday or time = afternoon) and weather = clear and season != winter: The sun is out, and you can see for miles back down the road.
? !(time = pre-dawn or time = night) and weather = overcast: The cloud is low and grey, and the tops of the mountains are hidden in it.

? (weather = clear or weather = overcast or weather = fog) and ground = sodden: The path is mostly mud.
? (weather = clear or weather = overcast or weather = fog) and ground = wet: The grass is soaked, and the stones on the path are slippery.

? (weather = storm or weather = blizzard): Nobody is out. Every door on the hill is shut, and there's a light in nearly every window.
? time = pre-dawn and (weather != storm and weather != blizzard): A few lanterns are already moving around on the hill, where people have gone up to look at their sheep.
? time = night and (weather != storm and weather != blizzard) and v = 1: A dog is lying across somebody's front step. It lifts its head to look at you, and then it puts it down again.
? time = night and (weather != storm and weather != blizzard) and v = 2: Somebody is walking home up the path with one hand on the rope and no lantern.
? time = night and (weather != storm and weather != blizzard) and v = 3: A sheep coughs behind a wall, and it sounds so much like a man that you turn around.
? time = night and (weather != storm and weather != blizzard) and v = 4: One window is still lit, near the top of the hill.
? time = night and (weather != storm and weather != blizzard) and v = 5: Two people are talking quietly in a doorway. They stop until you've gone past.
? time = night and (weather != storm and weather != blizzard) and v = 6: An owl is calling, somewhere up by the last houses.
? time = dusk and (weather != storm and weather != blizzard): People are coming down off the high ground with their dogs, and the lamps are being lit, one house at a time.
? (time = morning or time = midday or time = afternoon) and (weather = fog or weather = rain or weather = sleet or weather = snow): There aren't many people out. The ones who are have sacks over their shoulders, and they nod to you and don't stop.
? market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast): Carts are pulled up all around the sheepfold, and there are more people on the path than you'd think lived here.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and !((time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6) and season = spring: There are lambs everywhere, and most of them are on the wrong side of a wall.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and !((time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6) and season = summer: The sheep have all been sheared, and they look half the size they should be.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and !((time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6) and season = autumn: A flock is being brought down from the high ground, and you have to stand against a wall while it goes by.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and !((time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6) and season = winter: Somebody has put clean straw down on the steepest part of the path, so that people won't slip.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 1: A little boy is hanging off the rope by his knees. When he sees you he drops off it, and hides behind a wall that's much too low for him.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 2: A woman is knitting while she walks up the path, with a basket on her back. She nods to you and doesn't slow down.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 3: A dog is trying to herd three chickens through a gate. The chickens don't know that they're supposed to be frightened of it.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 4: An old man comes out of his house to look at you. When you look back at him, he picks up some firewood and goes in again.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 5: Somebody has left a bowl out on a wall, with a cloth over it. A girl comes along, takes the bowl, and leaves a cabbage.
? !market_day and time = morning and (weather = clear or weather = overcast) and v = 6: Two women are carrying a table up the path. They stop to let you past, and they won't hear of you waiting for them.
? !market_day and ((time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6) and !asked_singing: Somebody is singing, high up on the hill, at the top of her voice. A woman has come out onto her front step to listen to it.
? !market_day and ((time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6) and asked_singing and !told_singing: Dilly is singing to her sheep, high up on the hill, at the top of her voice. The same woman is out on her front step again, listening.
? !market_day and ((time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6) and told_singing: Dilly is singing to her sheep, high up on the hill. When she gets to the end of the song somebody claps, and it's a while before she starts the next one.

set wt_seen
-> street_menu

# street_menu
- if !(sten_try and !sten_hello and !(time = pre-dawn or time = night)): [b]The Spare Bed Inn[/b]: the house with three front doors. [~5 min] -> inn
- if sten_try and !sten_hello and !(time = pre-dawn or time = night): [b]The Spare Bed Inn[/b]: the house with three front doors. [~5 min] -> inn_hello
- if !(time = pre-dawn or time = night) and (weather != storm and weather != blizzard): [b]Wetherfell Market[/b]: in the sheepfold beside the road. [~5 min] -> market
- if (time = pre-dawn or time = night): [b]Wetherfell Market[/b] (gone home for the night). -> market_shut
- if !(time = pre-dawn or time = night) and (weather = storm or weather = blizzard): [b]Wetherfell Market[/b] (cleared by the weather). -> market_shut
- if (time = morning or ((weather = storm or weather = blizzard) and (time = midday or time = afternoon or time = dusk))): [b]The Overseer's Hall[/b]: the slate roof halfway up the hill. [~10 min] -> hall_in
- if !(time = morning or ((weather = storm or weather = blizzard) and (time = midday or time = afternoon or time = dusk))): [b]The Overseer's Hall[/b]: the slate roof halfway up the hill. [~10 min] -> hall_empty
- if asked_letter and !met_anders and !(time = pre-dawn or time = night): Look for the man who writes to Gudrun about his sheep. [~15 min] -> anders_first
- if asked_letter and met_anders and !(time = pre-dawn or time = night): [b]Anders Rask's House[/b]: the last one, under the mountain. [~15 min] -> anders
- if asked_letter and met_anders and (time = pre-dawn or time = night): [b]Anders Rask's House[/b] (the window is dark). -> anders_shut
- if ((time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6) and !market_day and !heard_singing: Stop and listen to the singing. [~5 min] -> listen
- Leave Wetherfell. -> leave
- if v = 1: (Review only) Let an hour go by, and see the next street scene. -> hour2
- if v = 2: (Review only) Let an hour go by, and see the next street scene. -> hour3
- if v = 3: (Review only) Let an hour go by, and see the next street scene. -> hour4
- if v = 4: (Review only) Let an hour go by, and see the next street scene. -> hour5
- if v = 5: (Review only) Let an hour go by, and see the next street scene. -> hour6
- if v = 6: (Review only) Let an hour go by, and see the next street scene. -> hour1
- (Review only) Change the season, the hour or the weather. -> pick_season

# hour1
set v = 1
-> street

# hour2
set v = 2
-> street

# hour3
set v = 3
-> street

# hour4
set v = 4
-> street

# hour5
set v = 5
-> street

# hour6
set v = 6
-> street

# listen
You stop beside a wall and listen. It's a woman's voice, big and clear, and she's a long way up the hill. The song is about a man who lost his hat in a river and has been looking for it ever since. It has a lot of verses.

The woman on the front step sees you listening too. She puts a finger to her lips.

set heard_singing
-> street_menu

# street_from_inn
[b]◈ WETHERFELL[/b]

You go out by the middle door, and you're back on the path.
-> street_menu

# street_from_market
[b]◈ WETHERFELL[/b]

You go out through the gate of the sheepfold and back to the bottom of the path.
-> street_menu

# street_from_hall
[b]◈ WETHERFELL[/b]

You leave the hall and walk back down the path to the bottom of the hill.
-> street_menu

# street_from_anders
[b]◈ WETHERFELL[/b]

It's a long way back down, and you're glad of the rope on the steep part.
-> street_menu

# leave
(In the game, this goes to the map.)

- Come back in off the road. -> arrive
- Start again from the beginning. -> start

# inn
[b]◈ THE SPARE BED INN[/b]

? !met_sten: The first front door has a bench across it, and the last one has a pile of firewood stacked in front of it. That leaves the one in the middle.

? !met_sten: It opens into a low stone room with one long table down the middle of it, and a fire at the far end with a black pot hanging over it. There's a little door on either side, going through to the other two huts. The room smells of onions, wood smoke and wool.
? met_sten: The long table runs down the middle of the low stone room, with the fire at the far end and a little door on either side.

? (weather = storm or weather = blizzard): The wind is booming in the chimney, and somebody has rolled up a fleece and pushed it against the bottom of the door.
? weather = rain: Now and then some rain gets down the chimney and hisses in the fire.
? weather = sleet: Sleet ticks against the shutters.
? weather = snow: There's a row of boots by the door, with the snow melting off them.
? weather = fog: You can't see anything through the window but grey.
? (weather = clear or weather = overcast) and ground != dry: There's a row of muddy boots just inside the door.

? met_sten and (weather = storm or weather = blizzard) and !(time = pre-dawn or time = night): The table is full of people waiting for the weather to pass. Ebba is telling one of them about every storm she can remember.
? met_sten and (weather = storm or weather = blizzard) and (time = pre-dawn or time = night): People are asleep on the benches and on the floor, with their coats pulled over them. Sten is stepping over them to put more wood on the fire.
? met_sten and time = pre-dawn and (weather != storm and weather != blizzard): Sten is up already, kneading dough at the end of the table. He nods to you.
? met_sten and time = morning and (weather != storm and weather != blizzard): Ebba is feeding her breakfast to a dog under the table. She sees that you've seen, and she shakes her head at you very hard.
? met_sten and time = midday and (weather != storm and weather != blizzard): Sten looks up from the fire and nods to you, and then he reaches for a bowl.
? met_sten and time = afternoon and (weather != storm and weather != blizzard): Ebba is sweeping the floor. Most of it is going under the table.
? met_sten and time = dusk and (weather != storm and weather != blizzard): The table is filling up, and everybody moves along the bench for the next person without being asked.
? met_sten and time = night and (weather != storm and weather != blizzard): The fire is low, and Sten is sitting beside it with a sock and a needle. Ebba has gone to bed.

? !met_sten and (weather = storm or weather = blizzard): The bench is packed with people who've come in out of the weather. They all look up at you, and they all nod. Then they shuffle along until there's room for one more.
? !met_sten and (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): Two men in muddy coats are eating at the table. They both look up at you, and they both nod, and neither of them says anything.
? !met_sten and (weather != storm and weather != blizzard) and !(time = pre-dawn or time = night): Four people are eating at the table. They all look up at you, and they all nod, and nobody says anything.

? !met_sten: A man is standing at the fire with a ladle in his hand. He's somewhere in his thirties, with a fair beard, and he's so big that you can only see the edges of the fire behind him. He looks at you, and his face slowly turns red.

? !met_sten: "Dumplings," he says. You can see him thinking about the next word. "Or ale."

? !met_sten and !(time = pre-dawn or time = night): "He means hello!" A little girl climbs out from under the table. She can't be much older than six, and her hair is the same color as his. "He means hello, and come in, and there's dumplings or ale, and you can have a bed if you want one."
? !met_sten and (time = pre-dawn or time = night): "He means hello!" A little girl has put her head around the door on the left. She can't be much older than six, and she's in her nightshirt. "He means hello, and come in, and there's dumplings or ale, and you can have a bed if you want one."

? !met_sten: "He got all of that into two words?" you say. "I'm impressed."

? !met_sten: "I'm Ebba. That's my papa. He's called Sten Nygaard, and this is his inn. What are you called?"

? !met_sten: "${name}." There's an empty chair at the end of the table, so you sit down in it. Every spoon in the room stops moving, and Sten's face goes redder than it was before.

? !met_sten: "He made that face because you're sitting in Mama's chair," says Ebba. "You can stay in it, though. She's at the fort."

? !met_sten: "I can move," you say, and you start to get up.

? !met_sten: "Sit," says Sten. He puts a bowl of broth down in front of you, with barley in it and a lot of steam coming off it.

? !met_sten: You reach for your money, and Ebba shakes her head. "That one's free. Everybody gets one every day. You only pay if you want the dumplings."

? !met_sten: So you stay in the chair, and you eat it. After a while the spoons start moving again.

? !met_sten and (time = pre-dawn or time = night): "Bed," says Sten. Ebba tells you good night, and she goes, but she leaves the door open so that she can listen.

? !met_sten: [b][Meal Eaten: No Longer Hungry][/b]

=== if !met_sten: Put down the empty bowl… -> inn_met
- if met_sten and !bowl_today: [On the House] Have today's bowl of broth. [~15 min] -> bowl
- if met_sten: [2 Copper Bits] Buy a plate of cheese dumplings. [~20 min] [+2 Temp HP, +1 CON for 4h] -> dumplings
- if met_sten: [2 Copper Bits] Buy a mug of ale. [~10 min] [+1 CHA for 4h] -> ale
- if met_sten and !(time = pre-dawn or time = night) and !(asked_doors and asked_fort): Talk with Sten and Ebba. -> ebba
- if met_sten and (time = pre-dawn or time = night) and !asked_stuck: Sit down by the fire with Sten. [~20 min] -> sten_night
- if met_sten and has_room: Go through to your room. -> room
- if met_sten and !has_room: [4 Copper Bits] Take a room for 24 hours. -> rent
- if met_sten: Go back out to the path. -> street_from_inn

# inn_met
set met_sten
set bowl_today
[b]◈ THE SPARE BED INN[/b]

? !(time = pre-dawn or time = night): Ebba takes your bowl away, and she tells you that you're allowed to talk to them. Most people don't, she says.
? (time = pre-dawn or time = night): Sten takes your bowl away and sits down by the fire. There's a sock in his lap, with a needle stuck through it.
-> inn_menu

# inn_hello
[b]◈ THE SPARE BED INN[/b]

Sten looks up from the fire when you come in, and his face goes red. Ebba takes a deep breath, but he holds up one hand, and she shuts her mouth again.

It takes him a while. Nobody at the table looks at him, and nobody helps.

"Hello," he says.

"Hello, Sten," you say.

He nods, and he goes back to his pot. Ebba is staring at him with her mouth wide open.

set sten_hello
-> inn_menu

# inn_menu
- if !bowl_today: [On the House] Have today's bowl of broth. [~15 min] -> bowl
- [2 Copper Bits] Buy a plate of cheese dumplings. [~20 min] [+2 Temp HP, +1 CON for 4h] -> dumplings
- [2 Copper Bits] Buy a mug of ale. [~10 min] [+1 CHA for 4h] -> ale
- if !(time = pre-dawn or time = night) and !(asked_doors and asked_fort): Talk with Sten and Ebba. -> ebba
- if (time = pre-dawn or time = night) and !asked_stuck: Sit down by the fire with Sten. [~20 min] -> sten_night
- if has_room: Go through to your room. -> room
- if !has_room: [4 Copper Bits] Take a room for 24 hours. -> rent
- Go back out to the path. -> street_from_inn

# bowl
? v = 1 or v = 3 or v = 5: Sten fills a bowl for you before you've asked for it. It's barley broth, and today there's a lot of onion in it.
? v = 2 or v = 4 or v = 6: Sten fills a bowl for you before you've asked for it. It's barley broth, with cabbage in it, and some very small pieces of something that might be turnip.

[b][Meal Eaten: No Longer Hungry][/b]
set bowl_today
-> inn_menu

# dumplings
? !had_dumplings: Sten fries them in butter until they're brown on both sides. They're full of sheep's cheese and onion, and you burn your mouth on the first one because you can't wait. When you look up, he's watching to see if you like them. You nod. He nods back, and he puts two more on your plate.
? had_dumplings: The dumplings are brown and crisp, and full of melted cheese. This time you let the first one cool down.

[b][Meal Eaten: +2 Temporary HP | Cheese Dumplings (+1 CON for 4 Hours)][/b]
set had_dumplings
-> inn_menu

# ale
The ale is pale and light, and it tastes a little of heather. The person next to you lifts his mug to you and drinks when you do. Neither of you has to say anything.

[b][Ale Drunk: +1 CHA for 4 Hours][/b]
-> inn_menu

# ebba
Sten is stirring the pot. Ebba sits down on the bench across from you and puts both elbows on the table. "You can ask us things," she says.

-> ebba_ask

# ebba_ask
- if !asked_doors: "Why does this place have three front doors?" -> ebba_doors
- if !asked_fort: "What does your mama do at the fort?" -> ebba_fort
- Let them get on with their work. -> ebba_bye

# ebba_doors
"Why does this place have three front doors?" you ask her. "Two of them don't even open."

"Papa nailed those ones shut. The wind came in." Ebba holds up three fingers. "It used to be three houses. When it was cold, the drovers slept in people's houses, because you have to let people in. But then there were too many drovers. One night my grandpa had four of them in his bed, and he had to sleep with the sheep."

"I've met some drovers," you say. "The sheep probably snored less."

"So everybody joined three empty houses together, and they said that Grandpa should look after it, because he was doing it anyway."

"And the broth's been free the whole time? Somebody must be paying for it."

"Everybody does. If you've got too many onions, you put some in there." She points at a big basket beside the door. "One man always brings turnips, and nobody likes turnips. So Papa cuts them up really, really small."

You think back to your bowl. "I didn't taste any turnips."

"I know," says Ebba proudly. Behind her, Sten's ears have gone red again.

set asked_doors
-> ebba_next

# ebba_fort
"What does your mama do at the fort?" you ask.

"She's a Red Warden," says Ebba. "A real one. Nobody sent her there, she wanted to go. She's got an axe. She comes home when they let her, but it's only ever for a few days. One time she brought me a tooth."

"Whose tooth?"

"She said not to ask. It's this big." Ebba holds her hands apart to show you, and you hope that she's making it bigger than it was. "It lives under my bed."

You look over at Sten. "All right, I have to know. You couldn't tell me hello. How did you ever get a soldier to marry you?"

He puts the spoon down. "I was the cook," he says. "At Harrock. One winter."

"He had to go," says Ebba. "Everybody has to have a turn at the forts. They made him do the cooking because he was good at it."

"She came back for more." Sten looks into the pot. "Every night."

"Mama says she wasn't even hungry! She wanted to talk to him. But he never said anything, he just gave her another dumpling. So she had to ask him to marry her, because she couldn't eat any more of them."

You laugh, and Sten nearly does. "What did you say to her?" you ask him.

"Yes," says Sten.

"He said it on the first try," Ebba tells you.

set asked_fort
-> ebba_next

# ebba_next
? asked_doors and asked_fort: Somebody at the other end of the table holds up an empty mug, and Ebba runs to get it.

=== if (asked_doors and asked_fort): Get up from the table… -> ebba_done
- if !asked_doors: "Why does this place have three front doors?" -> ebba_doors
- if !asked_fort: "What does your mama do at the fort?" -> ebba_fort
- if !(asked_doors and asked_fort): Let them get on with their work. -> ebba_bye

# ebba_bye
You let them get on with their work. Ebba goes back under the table, where she seems to live.
-> inn_menu

# ebba_done
[b]◈ THE SPARE BED INN[/b]

You get up, and you push the chair back in under the table, where Ebba's mother would want it.
-> inn_menu

# sten_night
You pull a stool up to the fire. Sten is mending a sock that would fit on two of his fingers. He looks at you, and you can see him getting ready to try.

"You don't have to talk to me," you say. "It's a good fire. I'm happy just sitting here."

He does a few more stitches. "I like talking," he says. "It's the words. I know what they are, and then they get..." He stops with his mouth half open, and you can see how hard he's pushing. You wait. "Stuck," he says.

"Has it always been like that?"

"Since I was small. People finish it for me. They think they're being kind." He turns the sock over. "They always pick the wrong word. I went to a man to buy a gate, and he sold me a goat."

"What did you do?"

"I took it home," says Sten. "It's a good goat."

He talks slowly, and he stops in the middle of things. But it's easier for him now than it was with the whole room looking at him.

"It doesn't happen with Signe," he says. "That's my wife. Or with Ebba. Ebba started doing the talking for me when she'd only just learned how. She's good at it, and I let her." He looks at the little door on the left. "She should be outside with the other children. She's in here, being my mouth. I don't know if that's right."

set asked_stuck

- "Leave her. She loves it." -> stuck_leave
- "Then do the next one yourself." -> stuck_try
- Let him think it through. -> stuck_quiet

# stuck_leave
"Leave her," you say. "She loves it. She's having more fun than anybody else in this building, and the day she gets tired of it, you'll hear about it. We'll all hear about it."

Sten laughs out loud. Then he puts his hand over his mouth and looks at the door, but nobody wakes up.

"She'd tell the drovers first," he says.

-> stuck_end

# stuck_try
"Then do the next one yourself," you say. "Say hello before she can get out from under the table. It doesn't matter how long it takes you. Anybody who's walked all the way up here can wait for one word."

He thinks about that. "It's a hard one," he says. "It's the start of it that gets me."

"Try it on me, then. The next time I come in. I won't finish it for you."

Sten looks at you to see if you mean it. Then he nods, and he goes back to his sock.

set sten_try
-> stuck_end

# stuck_quiet
You don't say anything, because he looks like he's still working on it. He finishes the heel of the sock and bites off the wool.

"I've never asked her," he says at last. "I only worry about it. I could ask her."

"I think she'd have an answer," you say.

"She'd have ten."

-> stuck_end

# stuck_end
The two of you sit there a while longer, until he gets up to cover the fire for the night. You put your stool back.

-> inn_menu

# rent
You put four copper down on the table. Sten picks up a candle and shows you through the little door on the right. He points to the bed, the jug and the blankets, one after another, and then he gives you the candle and leaves you to it.

set has_room
-> room

# room
[b]◈ YOUR ROOM: THE SPARE BED INN[/b]

? !wt_room_seen: Your room is a whole hut of its own, and the ceiling slopes down so low that you have to duck to look out of the window. There's a big wooden bed with a heavy fur over it, a chest, a stool, and a washstand with a jug and a clean towel. The old front door is behind you, nailed shut, with a blanket hung over it.
? wt_room_seen: The ceiling slopes down over the big bed. Somebody has shaken out the fur and filled the jug on the washstand.

? (weather = storm or weather = blizzard): The wind is pushing at the old front door, and the blanket over it won't hang still.
? weather = rain: Rain is drumming on the roof, right over your head.
? weather = fog: There's nothing outside the window except fog.
? (weather = sleet or weather = snow): It's cold enough in here to see your breath, and the fur on the bed looks very good.
? (time = pre-dawn or time = night) and (weather = clear or weather = overcast): It's so quiet that you can hear the sheep chewing on the other side of the wall.
? time = dusk and (weather = clear or weather = overcast): Through the window you can see the sheepfold, and the road going dark behind it.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast): The window looks down over the sheepfold, and the road going off toward Black Pike.

set wt_room_seen
-> room_menu

# room_menu
- Train in your room. -> train
- if time = night: Sleep in the big bed. [~8 Hours] -> sleep_night
- if time = pre-dawn: Sleep in the big bed. [~8 Hours] -> sleep_pre-dawn
- if time = morning: Sleep in the big bed. [~8 Hours] -> sleep_morning
- if time = midday: Sleep in the big bed. [~8 Hours] -> sleep_midday
- if time = afternoon: Sleep in the big bed. [~8 Hours] -> sleep_afternoon
- if time = dusk: Sleep in the big bed. [~8 Hours] -> sleep_dusk
- Wash at the basin. [~10 min] -> wash
- Go back to the big room. -> inn

# train
(In the game, this opens training.)
-> room_menu

# sleep_night
You blow out the candle and pull the fur up over your ears. There are people on the other side of the wall, and you can't hear any of them. You don't remember anything after that.

set time = morning
unset bowl_today
unset market_day
When you wake up, you can smell onions frying.

-> room_menu

# sleep_pre-dawn
You close the shutters and pull the fur up over your ears. You can hear people going past on the path outside, and not one of them raises their voice. You're asleep before you know it.

set time = midday
unset bowl_today
unset market_day
When you wake up, there's a sheep bleating right under your window.

-> room_menu

# sleep_morning
You close the shutters and pull the fur up over your ears. You can hear people going past on the path outside, and not one of them raises their voice. You're asleep before you know it.

set time = afternoon
unset bowl_today
unset market_day
When you wake up, there's a sheep bleating right under your window.

-> room_menu

# sleep_midday
You close the shutters and pull the fur up over your ears. You can hear people going past on the path outside, and not one of them raises their voice. You're asleep before you know it.

set time = dusk
unset bowl_today
unset market_day
When you wake up, you can hear the bench filling up in the big room.

-> room_menu

# sleep_afternoon
You close the shutters and pull the fur up over your ears. You can hear people going past on the path outside, and not one of them raises their voice. You're asleep before you know it.

set time = night
unset bowl_today
unset market_day
When you wake up it's dark, and the big room has gone quiet.

-> room_menu

# sleep_dusk
You blow out the candle and pull the fur up over your ears. There are people on the other side of the wall, and you can't hear any of them. You don't remember anything after that.

set time = pre-dawn
unset bowl_today
unset market_day
When you wake up it's still dark, and somebody is already moving around in the big room.

-> room_menu

# wash
Somebody has put a hot stone in the bottom of the jug, so the water is warm. You take your time over it.

[b][🧼 Washed Up: Hygiene Restored to Clean][/b]

-> room_menu

# market
[b]◈ WETHERFELL MARKET[/b]

? !wt_market_seen: Wetherfell Market is inside the sheepfold. The stone wall goes all the way around it, as high as your chest, and once you're through the gate you're out of the wind. The goods are laid out on planks along the foot of the wall.

? !wt_market_seen: Most of it is wool, in fleeces tied up with string. There's some cheese, butter and fat, and at the far end there are a few things that have been brought up the road, like oil and flour. The ground is covered in straw. You look where you're putting your feet.
? wt_market_seen: The goods are laid out on planks around the inside of the sheepfold wall, and most of them are fleeces.

? weather = rain: It's raining, and the fleeces are all under canvas. The people selling them aren't.
? weather = sleet: Sleet is coming down, and everything has been covered with canvas.
? weather = snow: It's snowing, and the sellers have to brush off the canvas to show you what's under it.
? weather = fog: The fog has filled the sheepfold up to the top of the wall.
? time = dusk and weather = clear: The sun is down, and it's getting hard to see what you're buying.
? (time = morning or time = midday or time = afternoon) and weather = clear and season = winter: The sun is out, and there's frost on the side of the wall that it hasn't reached.
? (time = morning or time = midday or time = afternoon) and weather = clear and season != winter: The sun is on the wall, and the stones are warm when you lean on them.
? weather = overcast: The sky is low and grey over the top of the wall.

? (weather = clear or weather = overcast) and ground = sodden: They've put down so much new straw that it's like walking on a bed.
? (weather = clear or weather = overcast) and ground = wet: The straw is still damp.

? !wt_market_seen: Nobody shouts a price at you. A halfling is standing beside a pile of fleeces that's taller than he is. He looks at you, looks away, and moves the best one to the top.

? !wt_market_seen: "Are you selling those?" you ask him.

? !wt_market_seen: He nods.

? !wt_market_seen: "Are they any good?"

? !wt_market_seen: He gives that some thought. "They're warm," he says.
? wt_market_seen and time = dusk: The sellers are tying up what they haven't sold. A few sheep are waiting outside the gate for them to finish.
? wt_market_seen and market_day and time != dusk: There's hardly room to move in here. People have come up from Black Pike with carts, and they're doing all of the talking.
? wt_market_seen and !market_day and time != dusk and (v = 1 or v = 5): A man is explaining why he won't pay that much for wool. The woman he's talking to waits until he's finished, and then she shakes her head.
? wt_market_seen and !market_day and time != dusk and (v = 2 or v = 6): A sheep has got in, and it's standing in the middle of everything. People are walking around it.
? wt_market_seen and !market_day and time != dusk and v = 3: Two old men are standing over the same fleece, each with a hand deep in the wool. They look at each other, and they nod.
? wt_market_seen and !market_day and time != dusk and v = 4: A small boy has gone to sleep on top of the fleeces. The woman selling them is working her way around him.

set wt_market_seen

- ⚖ Settle up with the sellers. -> market_settle
- Go back out to the path. -> street_from_market

# market_settle
(In the game, the trade panel is open beside this page. Pick what happened.)

- You bought something. -> mk_bought
- You sold something. -> mk_sold
- You did both. -> mk_both
- You picked nothing. -> mk_none
- You couldn't afford it. -> mk_short

# mk_bought
You go around the wall and pay for what you picked out. Everybody thanks you, and nobody counts the money until you've turned your back.
=== Go back in among the fleeces… -> market

# mk_sold
You take your goods around the wall until they're all sold. Nobody argues about your prices. They just look sad until you bring them down a little.
=== Go back in among the fleeces… -> market

# mk_both
You go around the wall, selling what you brought and paying for what you picked out.
=== Go back in among the fleeces… -> market

# mk_none
You haven't picked anything out. Nobody seems to mind.
=== Go back in among the fleeces… -> market

# mk_short
You count your money, and there isn't enough of it. The seller puts everything back, and looks sorrier about it than you do.
=== Go back in among the fleeces… -> market

# market_shut
[b]◈ WETHERFELL MARKET[/b]

? (weather = storm or weather = blizzard): Nobody is selling anything in this weather. The sheepfold is full of sheep, packed in along the side that's out of the wind.
? (weather != storm and weather != blizzard): The sellers have gone home, and the sheepfold is full of sheep for the night. They all turn their heads to look at you.

-> street_menu

# hall_in
[b]◈ THE OVERSEER'S HALL[/b]

-> hall_place_in

# hall_place_in
? !wt_hall_seen: The Overseer's Hall is one square stone room with a fireplace, a table and a few chairs. An iron chest is bolted to the floor in the corner. On the back wall there's a black board with a short list of names painted on it, and the notice board is just inside the door.
? wt_hall_seen: The fire is lit in the square stone room, and there are papers all over the table.

? (weather = storm or weather = blizzard): Every time somebody opens the door, the wind takes all of the papers off the table.
? weather = rain: There's a bucket under the one place where the roof leaks.
? weather = sleet: Sleet is coming down the chimney and spitting in the fire.
? weather = snow: The snow that people have carried in is melting on the floor.
? weather = fog: It's so grey outside that there's a candle lit on the table.
? (weather = clear or weather = overcast) and ground != dry: There are muddy footprints going from the door to the table and back again. They're very small.

? met_dilly and (weather = storm or weather = blizzard): Dilly has a list of every house on the hill. Each time somebody comes in to say that their family is safe indoors, she crosses off another one. She hasn't sat down.
? met_dilly and (weather != storm and weather != blizzard) and (v = 1 or v = 3 or v = 5): Dilly is at the table with her boots off, writing as fast as she can.
? met_dilly and (weather != storm and weather != blizzard) and (v = 2 or v = 4 or v = 6): An old man is telling Dilly that everything's fine, thank you, and he doesn't need anything. Dilly has already started to write something down.

? !met_dilly: A halfling woman is sitting on the edge of the table, pouring water out of her boot. She looks to be in her forties, with a brown, lined face, short curly hair going grey, and a pencil behind one ear.

? !met_dilly: "What do you want, how long are you staying, and is anybody chasing you?" she says.

? !met_dilly: "I'm having a look around," you say. "I don't know yet. And what happens if I say yes to the last one?"

? !met_dilly: "Then I'd have to write to Black Pike about you, because that's my job." She pulls the boot back on. "So I'd like everybody to say no."

? !met_dilly: "Then no," you say. "Nobody's chasing me. I'm nearly insulted."

? !met_dilly: "Good. Thank you." She hops down off the table and shakes your hand, fast and hard. "Dilly Hayward. I'm the Overseer here."

? !met_dilly: "${name}."

? !met_dilly and has_insignia: "The jobs are on the board by the door, if you want one. You've got an Insignia? Good. I can't sell you one here, and I'm tired of telling people."
? !met_dilly and !has_insignia: "The jobs are on the board by the door. You'll need a Contractor's Insignia if you want one, and I can't sell you that. You have to go down to the Muster Hall in Black Pike."

set wt_hall_seen
set met_dilly
-> hall_menu_in

# hall_menu_in
- Read the notice board inside the door. -> board
- if !(asked_job and asked_cups and (!heard_singing or asked_singing)): Talk with Dilly Hayward. -> dilly
- Go back down the path. -> street_from_hall

# hall_empty
[b]◈ THE OVERSEER'S HALL[/b]

? !wt_hall_seen: The door isn't locked. The Overseer's Hall is one square stone room with a fireplace, a table and a few chairs. An iron chest is bolted to the floor in the corner. On the back wall there's a black board with a short list of names painted on it, and the notice board is just inside the door.
? wt_hall_seen: The door isn't locked, but there's nobody in the square stone room.

? (weather = storm or weather = blizzard): The wind is moaning in the chimney.
? weather = rain: There's a bucket under the one place where the roof leaks, and it's nearly full.
? weather = sleet: Sleet rattles on the slates.
? weather = snow: The room is very quiet, with the snow coming down outside.
? weather = fog: The window is a square of plain grey.

The fire has been banked up for the day, and there's a piece of slate propped against the inkpot. It says that the Overseer is out with her sheep and will be back in the morning. Under that, it says that anybody who's cold can use the firewood.

set wt_hall_seen
-> hall_menu_empty

# hall_menu_empty
- Read the notice board inside the door. -> board
- Go back down the path. -> street_from_hall

# board
[b]◈ THE OVERSEER'S HALL: NOTICE BOARD[/b]

There are a few jobs on the board, and somebody has written them out in a very clear hand. The rewards for runaways are supposed to be up here as well, and they are. A notice about a lost sheep has been pinned over the top of them.

? !has_insignia: At the bottom it says that anybody who wants one of the jobs has to have a Contractor's Insignia first.

(In the game, the jobs are listed here.)

=== if (time = morning or ((weather = storm or weather = blizzard) and (time = midday or time = afternoon or time = dusk))): Step away from the board… -> hall_in
=== if !(time = morning or ((weather = storm or weather = blizzard) and (time = midday or time = afternoon or time = dusk))): Step away from the board… -> hall_empty

# dilly
? (weather != storm and weather != blizzard): Dilly pushes the papers to one side and points you to a chair with her pencil. "Go on," she says.
? (weather = storm or weather = blizzard): Dilly looks at her list, and then at the door. "Go on," she says. "But if somebody comes in, I'm going to stop listening to you."

-> dilly_ask

# dilly_ask
- if !asked_job: "You've got your own sheep. How did you end up with this job as well?" -> dilly_job
- if !asked_cups: "You must hear every complaint on this hill." -> dilly_cups
- if heard_singing and !asked_singing: "Was that you I heard singing, up on the hill?" -> dilly_singing
- Let her get on with it. -> dilly_bye

# dilly_job
"You've got your own sheep," you say. "How did you end up with this job as well?"

"I opened my mouth," says Dilly. "We had a blizzard here one spring. We all thought the winter was over. The lambs were born, and the flocks were up on the high ground. So everybody who could walk went up to bring them down."

"In a blizzard?"

"It wasn't one when they left." She takes the pencil out from behind her ear and looks at it. "Eleven people didn't come back. And we lost two sheep out of every three."

"I'm sorry," you say. "That's most of what you had."

"It was. So there wasn't any wool to sell, and the Baron wanted his dues the same as every year. Somebody had to go to Karr's Keep and ask him to lend us the money for a new flock. We had a meeting about who it should be." She nods at the chairs. "It was in here. You've met the people who live on this hill. An hour went by, and nobody said a word."

"So you did."

"I said that I'd go, if nobody else was going to. Two of them hugged me. I talked to the Baron's court for two days, and I got us the money, and then somebody asked me who was going to make sure he got it back." She sticks the pencil back behind her ear. "I should have given them somebody else's name."

"They'd have sent you a stranger who'd never touched a sheep," you say. "Is it paid off?"

"Not yet. We pay some more of it every autumn. I'd like to see the end of it before I'm too old to walk up there and tell everybody."

set asked_job
-> dilly_next

# dilly_cups
"You must hear every complaint on this hill," you say. "Who's the worst?"

"I wish somebody was. I go around to every house once a month and I ask them if there's anything wrong, and they all say no. There's a man near the top who had half of his roof on the ground. He told me that he liked the fresh air."

"So how do you find anything out?"

"I look at the cups," says Dilly. "On an ordinary day they give me my tea in an ordinary cup. If they've got the good ones out, something's wrong, and they're too embarrassed to tell me. So I sit there, and I look at the roof, and the woodpile, and the children's shoes, until I see what it is."

"That's clever," you say. "What if you can't see it?"

"I ask for more tea. Nobody can stand it past the third cup. They either tell me, or they start to cry."

"You could let them know you've worked it out. It'd be quicker."

"Don't you dare!" She points the pencil at you. "I'd never see a good cup again, and then where would I be?"

set asked_cups
-> dilly_next

# dilly_singing
"Was that you I heard singing, up on the hill?" you ask.

Dilly stops moving. "When?"

"In the daytime. You've got a big voice."

"That's only for the sheep. They don't wander off as much if they can hear me." She's talking even faster than before. "I go right up to the top so that nobody has to listen to it. Could you hear the words?"

You remember the woman standing out on her front step, with a finger to her lips.

set asked_singing

- "Everybody can. They come out of their houses to listen." -> singing_tell
- "Not really. You were too far away." -> singing_hide

# singing_tell
"Everybody can," you say. "They come out of their houses to listen."

Dilly puts both hands over her face. "Nobody told me!"

"Would they?"

"No," she says, from behind her hands. "No, they'd never say. Oh, no. Some of those songs are about them!"

"That might be why they come out," you say. "I didn't see anybody laughing at you. She'd put down her work to hear it."

It takes Dilly a while to come out from behind her hands. She picks a page up off the table and reads it, and it's upside down. "Which one did they like?" she asks you.

set told_singing
-> dilly_next

# singing_hide
"Not really," you say. "You were too far away."

"Good." She lets out her breath. "Good, because some of those songs are about people who live here."

"Now I'm sorry I wasn't closer."

"No, you're not," says Dilly. "Ask me about something else."

-> dilly_next

# dilly_next
? (weather != storm and weather != blizzard) and asked_job and asked_cups and (!heard_singing or asked_singing): Dilly looks at the window, says something about the time, and starts pushing papers into a pile.
? weather = storm and asked_job and asked_cups and (!heard_singing or asked_singing): The door bangs open, and a boy who's soaked to the skin starts telling Dilly who's safe at home. She waves you away and picks up her list.
? weather = blizzard and asked_job and asked_cups and (!heard_singing or asked_singing): The door bangs open, and a boy with snow in his hair starts telling Dilly who's safe at home. She waves you away and picks up her list.

=== if asked_job and asked_cups and (!heard_singing or asked_singing): Get out of her way… -> hall_in
- if !asked_job: "You've got your own sheep. How did you end up with this job as well?" -> dilly_job
- if !asked_cups: "You must hear every complaint on this hill." -> dilly_cups
- if heard_singing and !asked_singing: "Was that you I heard singing, up on the hill?" -> dilly_singing
- if !(asked_job and asked_cups and (!heard_singing or asked_singing)): Let her get on with it. -> dilly_bye

# dilly_bye
You get up and let her get on with it. She's writing again before you've put the chair back.
-> hall_menu_in

# anders_shut
[b]◈ ANDERS RASK'S HOUSE[/b]

There's no light in the window, and no sound except for the sheep. He's gone to bed.
-> street_menu

# anders_first
[b]◈ THE LAST HOUSE ON THE HILL[/b]

You knock on the first door you come to, and you ask the woman who opens it. She doesn't say anything. She just points up the path, to the very last house before the mountain.

It's a small house with a sheep pen behind it, and you can see where the roof has been mended. The man who opens the door is tall and thin, and close to seventy by the look of him, with white hair and big, slow hands. He looks at you, and he waits for you to start.

"You must be the man with the sheep," you say. "I'm ${name}. I know Gudrun, down in Black Pike."

He thinks about that. Then he opens the door the rest of the way. "Anders Rask," he says. "Come in and sit down."

? advice = here: It's one room, with a bed in the corner and a fire. There's one chair beside the fire, and a pale patch on the floor where there used to be another one. He gives you the chair, and he sits down on the wood box.
? advice != here: It's one room, with a bed in the corner and a fire. There are two chairs beside the fire. One is old, and the arms have been worn smooth. The other one is newer, and it has a cushion on it. He sees you looking at that one, and he gives you a stool.

"What did she tell you about me?" he asks.

"That you've got thirty sheep, and that you named one of them after her."

"Thirty-one," says Anders.

set met_anders
-> anders_ask

# anders
[b]◈ ANDERS RASK'S HOUSE[/b]

? advice = here: Anders lets you in and gives you the only chair, and he sits down on the wood box.
? advice != here: Anders lets you in and gives you the stool. Nobody gets the chair with the cushion.

? (weather = storm or weather = blizzard): The wind is howling down off the mountain, and he doesn't seem to hear it.
? weather = rain: The rain is loud on the roof, but none of it is coming in.
? weather = sleet: Sleet is rattling on the shutters.
? weather = snow: It's very quiet, with the snow coming down outside.
? weather = fog: There's nothing outside but fog, and a sheep bell somewhere in it.
? time = dusk and (weather = clear or weather = overcast): He's just lit the lamp.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season != winter: The door is propped open with a stone, so that he can hear the sheep.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = winter: He's built the fire up high, and there's a dog asleep in front of it.

-> anders_ask

# anders_ask
- if !asked_answer: "Did Gudrun ever answer that letter?" -> anders_answer
- if !asked_writing: "You've got very careful handwriting." -> anders_writing
- if !asked_ewe: "Which one of the sheep is Gudrun? I'd like to meet her." -> anders_ewe
- if asked_answer and asked_writing and asked_ewe: Sit by the fire with Anders. [~30 min] -> anders_sit
- Go back down the hill. -> street_from_anders

# anders_answer
"Did Gudrun ever answer that letter?" you ask. "The one about the ewe with the bad foot."

-> anders_answer_2

# anders_answer_2
? advice = here: "She did." He takes a piece of paper down from the shelf over the fire. It's his own letter, and there's one line written on the back of it. It says, *Could you bring the chair down here?*

? advice = here: "That was my idea," you say. "So if it went badly, I'm sorry."

? advice = here: "I took it down to her," says Anders.

? advice = here: "The chair? It's six miles!"

? advice = here: "It was on my back. It wasn't bad, once it stopped raining." He looks at the pale patch on the floor. "She opened the door, and she looked at me, and she looked at the chair. Then she went and put the kettle on."

? advice = here: "And you're still living up here."

? advice = here: "I've got the sheep. But the girl from the next house looks after them for me, a few days every month, and I go down there. I sit in my chair. People come in bleeding, and she gives me something to hold."

? advice = here: "She did that to me as well, before she'd even asked me my name," you say. "I think it means she likes you."

? advice = here: "I hope so," says Anders. "I faint, sometimes."

? advice = go: "She came up here herself," says Anders. "She stayed for one night."

? advice = go: "And how was it?"

? advice = go: "I cleaned the house for three days. I thought of some things to talk about, and I wrote them down, so that I wouldn't forget them."

? advice = go: "That's more than I ever do," you say. "How many of them did you get through?"

? advice = go: "None. She sat down there, and she ate her supper, and she went to sleep." He nods at the chair with the cushion on it. "She snores."

? advice = go: "She'd just walked six miles up a hill."

? advice = go: "I put a blanket on her, and I sat here." He puts his hand on the arm of the old chair. "It was the best night I've had in years."

? advice = go: "Did you tell her that?"

? advice = go: "I wrote it to her. She wrote back that she's coming again, and that next time I have to wake her up." He thinks about it. "I don't think I will."

? advice = out: "She sent me two pages." He takes them down from the shelf over the fire. "It's about the foot. What to put on it, and how often, and how to tie it up so that the ewe can't chew it off."

? advice = out: "Two pages about a foot," you say. "Did it work?"

? advice = out: "It did."

? advice = out: "And she didn't say anything about the chair?"

? advice = out: "At the bottom." He holds the second page out so that you can read it. The last line says, *I haven't answered you about the chair. I'm still thinking about it. Please don't give it to anybody else.*

? advice = out: "That isn't a no," you say.

? advice = out: "No," says Anders. He folds the pages up again along the same lines. "I can wait."

set asked_answer

- if advice = out: "She's read your letter nine times. She told me so." -> answer_nine
- if advice = out: "I couldn't wait. I'd go down there and ask her." -> answer_wait
- if advice != out and !asked_writing: "You've got very careful handwriting." -> anders_writing
- if advice != out and !asked_ewe: "Which one of the sheep is Gudrun? I'd like to meet her." -> anders_ewe
- if advice != out and asked_writing and asked_ewe: Sit by the fire with Anders. [~30 min] -> anders_sit
- if advice != out: Go back down the hill. -> street_from_anders

# answer_nine
"She's read your letter nine times," you say. "She told me so."

Anders gets up and moves one of the logs on the fire, although there's nothing wrong with it. He stays there with his back to you.

"Nine," he says.

"And she was going to read it again."

"I wrote it out four times," says Anders. "The first three said too much."

-> anders_ask

# answer_wait
"I couldn't wait," you say. "I'd go down there and ask her."

"She'd say no. If you're standing in front of her, she thinks about everybody else who needs her that day." He puts the pages back up on the shelf. "If it's in a letter, she's got time to think about herself."

"You know her pretty well."

"She writes good letters," says Anders.

-> anders_ask

# anders_writing
"Gudrun showed me one of your letters," you say. "You've got very careful handwriting."

"I'm new at it. My wife taught me, the winter that she was sick."

"I'm sorry. Gudrun told me that she'd nursed her."

He nods. "Inge was the winter-wife here. When somebody was sick, she was the one you sent for. So when it was her, there wasn't anybody to send for. Gudrun walked up from Black Pike." He's quiet for a moment, and you let him be. "Inge had it all in her head. What you give people for a cough, and how much, and what you never give to a child. She wanted it written down for the girl who'd be doing it after her. But her hands shook too much to hold the pen."

"So she taught you, just so that you could write it down for her?"

"It took us the whole winter. She was very strict about the spelling."

"What was the first word you learned?"

"Vinegar," says Anders.

He looks at the fire for a while. "When I read it all back to her, there was a page in it about me. What I like to eat, and that I won't tell anybody when I'm ill. I'd told her that it wasn't medicine. She said to write it down."

You need a moment before you can answer him. "Where's the book now?"

"The new winter-wife has it. She comes up here to make sure that I'm eating." He shakes his head, but he doesn't look like he minds. "She's read that page."

set asked_writing
-> anders_ask

# anders_ewe
"Which one of the sheep is Gudrun?" you ask. "I'd like to meet her."

Anders is up and has his hat on before you've finished asking. He takes you around the back of the house to the pen, and he points over the wall.

A very big ewe with a torn ear is standing in front of a small one. She's looking at you as if she'd like to know what you want.

"She's huge," you say. "Did you tell Gudrun that part?"

"I told her that she was strong." He leans on the wall. "The little one went lame, one winter, and the others kept pushing her away from the hay. So the big one went and stood in front of her until she'd finished eating. She did it every day, and nobody taught her to."

You think about Gudrun, on her knees in front of that bench with a stranger's arm in her hands. "All right. I'd have called her that too."

You hold your hand out over the wall. Gudrun the sheep smells it, and then she puts her head down and butts it so hard that you feel it in your shoulder.

"Don't take it badly," says Anders. "She did that to the Overseer."

set asked_ewe
-> anders_back

# anders_back
He lets you have one more look at her, and then he takes you back in to the fire.

-> anders_ask

# anders_sit
You sit by the fire with Anders. He doesn't say anything for half an hour, and you don't either. One of the dogs comes in, lies down across both of your feet, and goes to sleep.

-> anders_ask
```
