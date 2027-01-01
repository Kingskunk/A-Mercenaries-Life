# Stainbeck: the Whole Village · Playable Draft

Play this from the Story Boards server: `/draft#file=drafts/stainbeck.md`. The plan is `STAINBECK_PLAN.md`.

**What this is.** The first draft of Stainbeck, the iron village on the border: the street, the Red Boot Inn, the Market and the Overseer's Hall, with every conversation. The talk it adds for Bjarne Foss in Keldrow is here too. All of it has been in the game since 2027-01-01 (`web/mygame/scenes/stenmark/stainbeck/`), and the game's files are the ones to change from now on.

**Pictures.** The street and the market show Stainbeck's own picture, by day and by night. The inn, the room, the stable and the hall use the ones that Stenmark's other villages share.

## What to switch in the side panel

| Flag | What it means |
| --- | --- |
| `season` | `autumn`, `winter`, `spring` or `summer` |
| `time` | `pre-dawn`, `morning`, `midday`, `afternoon`, `dusk` or `night` |
| `weather` | `clear`, `overcast`, `fog`, `rain`, `sleet`, `snow`, `storm` or `blizzard` |
| `ground` | `dry`, `wet` or `sodden`: what the last few days of rain left behind |
| `v` | `1` to `6`: which of the small street scenes is showing |
| `has_insignia` | On: he has a Contractor's Insignia |
| `has_horse` | On: he came on a horse, and it's in the stable |
| `market_day` | On: the market is busy |
| `knows_bjarne` | On: he has talked to Bjarne Foss in Keldrow about his daughter |
| `message` | `name`: he's only telling Bjarne the baby's name. `house`: he's telling him about the house as well |
| `told_bjarne` | On: he has given Bjarne the message |
| Any `_seen`, `met_` or `asked_` flag | Turn it off to read the first visit or a talk again |

## Things that only show up sometimes

- **The dice game** is on before dawn and at night, on its own page.
- **The Overseer** is in her hall in the morning and at midday. In the afternoon and at dusk she's up at the mine, and you can still read the notice board. At night the hall is locked.
- **The soldier on the road** talks to you once, on your first visit in decent weather. After that he nods you through.
- **The market** is open from morning to dusk, and shut in a storm or a blizzard.
- **In a blizzard** a room at the inn costs 1 copper instead of 4.
- **Oddny** says different things if you've heard Bjarne's side in Keldrow first. After her other three talks, you can offer to take her father a message.
- **After you've given Bjarne the message,** ask Oddny if she's heard from him.

## What the draft leaves out

- **Clock and money.** Time only moves when you sleep or change it yourself, and everything can be bought. The room doesn't run out after 24 hours.
- **Bare feet.** The game will have its own lines at the inn's door for a player who isn't wearing boots.
- **Panels.** The trade panel, the job list, training, filling a waterskin and looking after a horse are one line each.
- **Weather on the pictures.** The draft shows the plain day or night picture. The game adds rain, snow and fog on top of it.

```play
let name = Rowan
let repeats_ok = boots, water, stone, wall
let known_names = Orecart, Gault, Drossgate, Keldrow
let stand_ins = market_day, has_horse

# start
[b]STAINBECK · PLAY DRAFT[/b]

The whole village. This is the draft it was built from.

- Start on a clear autumn morning, with everything open. -> quick
- Start there, but you've already met Bjarne Foss in Keldrow. -> quick_bjarne
- Start on a clear autumn night, when the dice are out. -> quick_night
- Pick the season, the hour and the weather. -> pick_season

# quick
set season = autumn
set time = morning
set weather = clear
set ground = dry
set v = 1
set has_insignia
set in_town
-> arrive

# quick_bjarne
set season = autumn
set time = morning
set weather = clear
set ground = dry
set v = 1
set has_insignia
set in_town
set knows_bjarne
-> arrive

# quick_night
set season = autumn
set time = night
set weather = clear
set ground = dry
set v = 1
set has_insignia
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

- Before dawn. The hall and the market are shut. -> t_before
- Morning. -> t_morning
- Midday. -> t_midday
- Afternoon. The Overseer is up at the mine. -> t_afternoon
- Dusk. The Overseer is up at the mine. -> t_dusk
- Night. The hall and the market are shut. -> t_night

# t_before
set time = pre-dawn
set v = 1
-> pick_weather

# t_morning
set time = morning
set v = 1
-> pick_weather

# t_midday
set time = midday
set v = 2
-> pick_weather

# t_afternoon
set time = afternoon
set v = 4
-> pick_weather

# t_dusk
set time = dusk
set v = 1
-> pick_weather

# t_night
set time = night
set v = 1
-> pick_weather

# pick_weather
And the weather?

- Clear. -> w_clear
- Clear, after days of rain. -> w_wetclear
- Overcast. -> w_grey
- Fog. -> w_fog
- Rain. -> w_rain
- Sleet. -> w_sleet
- Snow. -> w_snow
- A storm. The market is shut. -> w_storm
- A blizzard. The market is shut, and a room is 1 copper. -> w_blizzard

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
[b]Ready[/b]

=== if in_town: Return to the village… -> street
- if !in_town: Enter Stainbeck with a Contractor's Insignia. -> way_insignia
- if !in_town: Enter Stainbeck without a Contractor's Insignia. -> way_none

# way_insignia
set has_insignia
set in_town
-> come_in

# way_none
unset has_insignia
set in_town
-> come_in

# come_in
[b]Ready[/b]

=== if (weather != storm and weather != blizzard): Walk up to the first houses… -> arrive
=== if (weather = storm or weather = blizzard): Walk up to the first houses… -> arrive_bad

# arrive
? (time = pre-dawn or time = night): bg stainbeck night
? (time != pre-dawn and time != night): bg stainbeck day
[b]◈ STAINBECK[/b]

? !met_guard and (time != pre-dawn and time != night): There's a soldier at the side of the road where the houses begin. He looks over the wagon driver in front of you, and then he looks you over, and he nods you both through.
? !met_guard and (time = pre-dawn or time = night): A soldier steps out where the houses begin, and holds up his lantern until he can see your face. Then he nods, and lowers it again.

? !met_guard: "Is there anywhere to eat?" you ask him.

? !met_guard: "The inn, beside the water. It's got a red boot on the door." He looks over that way himself. "It's mutton stew. Tell them to leave me some."

? !met_guard: "Who should I say is asking?"

? !met_guard: "They'll know," says the soldier. "I ask everybody."

? met_guard and (time != pre-dawn and time != night): The soldier at the side of the road nods you through.
? met_guard and (time = pre-dawn or time = night): The soldier on the road lifts his lantern, sees that it's you, and nods you through.

set met_guard
-> street_layers

# arrive_bad
? (time = pre-dawn or time = night): bg stainbeck night
? (time != pre-dawn and time != night): bg stainbeck day
[b]◈ STAINBECK[/b]

You walk in past the first houses with your head down. If somebody's supposed to be watching this road, they've gone indoors.

-> street_layers

# street
? (time = pre-dawn or time = night): bg stainbeck night
? (time != pre-dawn and time != night): bg stainbeck day
[b]◈ STAINBECK[/b]

-> street_layers

# street_layers
? !sn_seen: Stainbeck has more than a hundred houses, squeezed together on both sides of a stream that runs rust-brown. The oldest ones are stone. The rest are patched timber, and the mud here is so red that it has stained every one of them up to about your knee.

? !sn_seen: The inn is right beside the water, a long stone house with a red boot painted on the door. The Overseer's Hall is next to it. Over the bridge there's a yard for the ore wagons, with a market squeezed in along one side.

? !sn_seen: From the yard, a road climbs to the mine, and the Baron's barracks stand beside it. There's a wall on that side of the village, about as high as your chest, with a ditch in front of it and a wooden platform for a lookout. It goes around the mine and the wagon yard, and then it stops. The last row of houses is on the other side of it.
? sn_seen: The brown stream runs down between the houses, with the Red Boot and the Overseer's Hall on one side and the wagon yard on the other. The road up to the mine goes past the barracks and the end of the wall.

? weather = blizzard: The snow is so thick that you can only find the stream by the sound of it.
? weather = storm: The rain is coming down in sheets, and the stream has risen nearly to the bottom of the bridge.
? weather = rain: It's raining, and red water is running down the road from the mine.
? weather = sleet: Sleet is coming down, and it's turning to pink slush on the road.
? weather = snow: It's snowing. Everything has gone white except the road, where the wheels have turned up the red.
? weather = fog: There's fog all along the stream, and you can only see one end of the bridge.
? (time = pre-dawn or time = night) and weather = clear: The stars are out. There's a light burning up on the platform, and another one at the mine.
? (time = pre-dawn or time = night) and weather = overcast: There are no stars. The only lights are in the windows of the inn, up on the platform, and at the mine.
? time = dusk and weather = clear: The sun has gone down behind the hills, and the sky over there is nearly as red as the road.
? (time = morning or time = midday or time = afternoon) and weather = clear and season = winter: The sun is out, but it's low, and the frost hasn't melted off the bridge.
? (time = morning or time = midday or time = afternoon) and weather = clear and season != winter: The sun is out, and it makes the whole village look even redder than it is.
? (time != pre-dawn and time != night) and weather = overcast: The sky is low and grey, and the smoke from the chimneys is going straight up into it.

? ((weather = clear or weather = overcast) or weather = fog) and ground = sodden: The road is deep in red mud, and you have to pull your foot free after every step.
? ((weather = clear or weather = overcast) or weather = fog) and ground = wet: The road is muddy, and every puddle in it is red.

? (weather = storm or weather = blizzard): The only people you can see are two soldiers up on the platform, sitting back to back under one cloak.
? (weather != storm and weather != blizzard) and time = pre-dawn: Some miners are walking up the road with their picks on their shoulders. They're yawning one after another.
? (weather != storm and weather != blizzard) and time = dusk: The miners are coming down the road, red from head to foot. They all stop at the stone trough outside the inn to wash their faces.
? (weather != storm and weather != blizzard) and time = night and v = 1: Two soldiers have come out of the inn, and they're trying to work out which of them has got the other one's boots on.
? (weather != storm and weather != blizzard) and time = night and v = 2: There's a baby crying in one of the houses, and somebody's singing to it. It isn't helping.
? (weather != storm and weather != blizzard) and time = night and v = 3: A soldier is walking along the wall with a lantern. When he gets to the end of it, he turns around.
? (weather != storm and weather != blizzard) and time = night and v = 4: An old man is sitting on his doorstep with his feet in a bucket of hot water. He nods to you.
? (weather != storm and weather != blizzard) and time = night and v = 5: Somebody is snoring, and somebody else is banging on the wall to make them stop.
? (weather != storm and weather != blizzard) and time = night and v = 6: A cat is walking along the rail of the bridge. It stops halfway to look down at the water, and then it goes back.
? (time = morning or time = midday or time = afternoon) and (weather = fog or weather = rain or weather = sleet or weather = snow): The wagons are still coming through, with the drivers bent over under their hoods. There's hardly anybody else out.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = spring: Women are leaning out of the upstairs windows, shaking a whole winter out of their blankets.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = summer: Every door is open, and there's a grandmother sitting outside most of them, watching the road.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = autumn: A family is stacking firewood against the side of their house. It's already up to the windowsill.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = winter: Somebody is spreading ashes on the bridge so that the wagons don't slide.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 1: A wagon full of ore is going over the bridge, and everybody who was already on it has to press up against the rail.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 2: A woman is hanging out her washing. The shirts must have been white once, but they're all pink now.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 3: Some children are racing bits of wood down the stream, and arguing about whose is whose.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 4: Four people are walking up toward the last row of houses, and each of them is carrying a stone.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 5: Two soldiers walk past some miners. The miners stop talking until they've gone.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6: An old woman is leaning out of a window, calling somebody in. She goes through five names before she gets to the right one.

set sn_seen
-> street_menu

# street_menu
- if !met_brokk: [b]The Red Boot Inn[/b]: beside the stream. [~5 min] -> inn_first
- if met_brokk: [b]The Red Boot Inn[/b]: beside the stream. [~5 min] -> inn
- if (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): [b]Stainbeck Market[/b]: in the wagon yard. [~5 min] -> market
- if (weather = storm or weather = blizzard): [b]Stainbeck Market[/b] (not in this weather). -> market_shut
- if (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): [b]Stainbeck Market[/b] (shut until morning). -> market_shut
- if (time = morning or time = midday) and !met_halla: [b]The Overseer's Hall[/b]: next to the inn. [~5 min] -> hall_first
- if (time = morning or time = midday) and met_halla: [b]The Overseer's Hall[/b]: next to the inn. [~5 min] -> hall
- if (time = afternoon or time = dusk): [b]The Overseer's Hall[/b]: next to the inn. [~5 min] -> hall_empty
- if (time = pre-dawn or time = night): [b]The Overseer's Hall[/b] (locked until morning). -> hall_shut
- Leave Stainbeck. -> leave
- if v = 1: (Review only) Show the next street scene. -> hour2
- if v = 2: (Review only) Show the next street scene. -> hour3
- if v = 3: (Review only) Show the next street scene. -> hour4
- if v = 4: (Review only) Show the next street scene. -> hour5
- if v = 5: (Review only) Show the next street scene. -> hour6
- if v = 6: (Review only) Show the next street scene. -> hour1
- (Review only) Change the season, the hour or the weather. -> pick_season
- if asked_message and !told_bjarne: (Review only) Go to Keldrow and give Bjarne the message. -> keldrow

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

# street_from_inn
? (time = pre-dawn or time = night): bg stainbeck night
? (time != pre-dawn and time != night): bg stainbeck day
[b]◈ STAINBECK[/b]

You find your boots in the row, put them back on, and go outside.
-> street_menu

# street_from_market
? (time = pre-dawn or time = night): bg stainbeck night
? (time != pre-dawn and time != night): bg stainbeck day
[b]◈ STAINBECK[/b]

You wait for a wagon to go by, and then you cross back over the bridge.
-> street_menu

# street_from_hall
? (time = pre-dawn or time = night): bg stainbeck night
? (time != pre-dawn and time != night): bg stainbeck day
[b]◈ STAINBECK[/b]

You go back out past the heap of stones.
-> street_menu

# street_from_stable
? (time = pre-dawn or time = night): bg stainbeck night
? (time != pre-dawn and time != night): bg stainbeck day
[b]◈ STAINBECK[/b]

You go back out to the road.
-> street_menu

# leave
? (time = pre-dawn or time = night): bg stainbeck night
? (time != pre-dawn and time != night): bg stainbeck day
[b]◈ STAINBECK[/b]

? (weather = storm or weather = blizzard): You walk back out to the road with your collar up. There's nobody there to see you go.
? (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): You walk back out past the last of the houses. The soldier at the side of the road nods to you, and then he goes back to watching the wagons.
? (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): You walk back out past the last of the houses. The soldier on the road lights you as far as his lantern will reach.

(In the game, this goes to the map.)

- if (weather != storm and weather != blizzard): Come back in from the road. -> arrive
- if (weather = storm or weather = blizzard): Come back in from the road. -> arrive_bad
- if asked_message and !told_bjarne: Go to Keldrow and give Bjarne the message. -> keldrow
- Start again from the beginning. -> start

# inn_first
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE RED BOOT INN[/b]

There's a long row of boots just inside the door, and nearly all of them are red. Past that it's one stone room, with a table down the middle of it and a big fire at the far end. Everybody at the table is in their socks, and half of them have got the same thick grey ones on.

? (weather = storm or weather = blizzard): The wind is booming in the chimney.
? weather = rain: Rain is running down the windows.
? weather = sleet: Sleet is tapping on the windows.
? weather = snow: Snow is piling up on the windowsills.
? weather = fog: The windows are white with fog.

A dwarf gets between you and the rest of the room. He's short and square, with a bald head and a neat black beard, and he's wearing a pair of the grey socks himself.

"You're very welcome," he says. "Boots, please."

You look past him. There are two soldiers at the table, in mail shirts, with their toes stretched out toward the fire. "Did they have to do it as well?"

"Everybody does. It's the mud."

You pull your boots off and stand them at the end of the row. "That's a brave thing to say to men with swords."

"They're always very nice about it." He bends down and moves your boots an inch to the left, so that they're in line with the others. "I'm Brokk Rustad. There's mutton stew, and there's ale."

"${name}."

? weather = blizzard: "And a room's only a copper tonight, ${name}. That's for the firewood. We don't charge people for being stuck."
? weather != blizzard: "And a room's four coppers, ${name}, if you're staying."

? (time = pre-dawn or time = night): At the near end of the table, an old woman is playing dice with three soldiers. She's winning.
? (time != pre-dawn and time != night): There's an old woman asleep in the chair beside the fire. Brokk pulls her blanket up on his way past.

set met_brokk
-> inn_menu

# inn
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE RED BOOT INN[/b]

You stand your boots at the end of the row by the door. The stew is hanging over the fire, and the floor has just been swept.

? (weather = storm or weather = blizzard): The wind is booming in the chimney.
? weather = rain: Rain is running down the windows.
? weather = sleet: Sleet is tapping on the windows.
? weather = snow: Snow is piling up on the windowsills.
? weather = fog: The windows are white with fog.

? (weather = storm or weather = blizzard): The wagon drivers can't go anywhere in this, and the benches are full of them. Brokk is putting more wood on the fire.
? (weather != storm and weather != blizzard) and time = pre-dawn: Some miners are eating their breakfast. None of them are awake enough to talk.
? (weather != storm and weather != blizzard) and time = morning: The miners have gone up to work, and Brokk is sweeping underneath the table.
? (weather != storm and weather != blizzard) and time = midday and (v = 1 or v = 3 or v = 5): Some wagon drivers have stopped to eat. There's a red mark on the floor, and Brokk is looking at everybody's feet.
? (weather != storm and weather != blizzard) and time = midday and (v = 2 or v = 4 or v = 6): There are miners at one end of the table and soldiers at the other. The wagon drivers are in the middle, passing the bread both ways.
? (weather != storm and weather != blizzard) and time = afternoon: It's quiet. Brokk is carrying in firewood, and putting each log down very gently.
? (weather != storm and weather != blizzard) and time = dusk: The miners have just come in. The boots go all the way along the wall, and Brokk is turning them so that they point the same way.
? (weather != storm and weather != blizzard) and time = night: It's full and noisy in here. The miners have got one end of the table and the soldiers have got the other, and Brokk is somewhere in between with a jug.

? pair_answer = stayed and v = 4 and (weather != storm and weather != blizzard): Every so often, Brokk stops and counts the people at the table.

? (time = pre-dawn or time = night) and met_turid: Turid is at the near end of the table with the dice and most of the money.
? (time = pre-dawn or time = night) and !met_turid: An old woman is playing dice with some soldiers at the near end of the table.
? (time != pre-dawn and time != night) and met_turid: Turid is asleep in the chair beside the fire.
? (time != pre-dawn and time != night) and !met_turid: The old woman is asleep in the chair beside the fire.

-> inn_menu

# inn_menu
- [2 Copper Bits] Buy mutton stew with barley. [~20 min] [+2 Temp HP, +1 CON for 4h] -> stew
- [2 Copper Bits] Buy a mug of ale. [~10 min] [+1 CHA for 4h] -> ale
- if (time = pre-dawn or time = night): Take a seat at the dice game. -> dice
- if (!asked_socks or !asked_turid or !asked_pair): Talk with Brokk Rustad. -> brokk
- if has_bed: Go up to your room. -> bed
- if !has_bed and weather != blizzard: [4 Copper Bits] Take a room for 24 hours. -> rent
- if !has_bed and weather = blizzard: [1 Copper Bit] Pay for the firewood and take a room for 24 hours. -> rent_snow
- Go through to the stable. -> stable
- Go back outside. -> street_from_inn

# stew
? !had_stew: It's thick with barley and carrots, and there's plenty of mutton in it. Brokk puts a slice of dark bread next to the bowl, and then a folded cloth under it in case you spill any.
? had_stew: You finish the stew, and wipe the bowl clean with the bread. You haven't spilled any. Brokk checks.

[b][Meal Eaten: +2 Temporary HP | Mutton Stew with Barley (+1 CON for 4 Hours)][/b]
set had_stew
-> inn_menu

# ale
The ale is dark and a bit bitter, and it's as cold as if it had just come out of the stream. You check the color. It hasn't.

[b][Ale Drunk: +1 CHA for 4 Hours][/b]
-> inn_menu

# dice
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE RED BOOT INN: DICE[/b]

? !dice_seen and !met_turid: The old woman has the dice in her hand. She's small and white-haired, well over seventy by the look of her, with a shawl around her shoulders and nearly all of the coins on the table in front of her. "Sit there, love, where I can see your hands," she says. "I'm Turid. It's four coppers."
? !dice_seen and met_turid: Turid has the dice in her hand, and nearly all of the coins on the table are in front of her. "Sit there, love, where I can see your hands," she says. "It's four coppers."

? !dice_seen: You sit down. The soldier next to you leans over. "Don't feel sorry for her," he says quietly. "I did."
? dice_seen: Turid moves some of her winnings to one side to make room for you. It's four coppers a round.

set dice_seen
set met_turid
-> dice_menu

# dice_menu
- [4 Copper Bits] Play a round. [DC 10] [~15 min] -> pass: dice_won | fail: dice_lost
- Get up from the dice game. -> inn

# dice_won
? (v = 1 or v = 3 or v = 5): You throw a pair of sixes. Turid picks up the dice and has a good look at them before she pays you.
? (v = 2 or v = 4 or v = 6): It's close, and you win it on the last throw. Turid pats your hand, and slides the coins across.

[b][🎲 Dice Wager Won: +8 Copper Bits][/b]
-> dice_menu

# dice_lost
? (v = 1 or v = 3 or v = 5): You throw a pair of ones. Turid is very kind about it, and takes your coins.
? (v = 2 or v = 4 or v = 6): Turid throws last, and she beats you by one. The soldiers look glad that it wasn't them.

[b][🎲 Dice Wager Lost: 4 Copper Bits][/b]
-> dice_menu

# brokk
? (time = pre-dawn or time = night) and !met_turid: Brokk puts the jug down and sits on the end of the bench. Along the table, the old woman laughs at something, and he looks over at her.
? (time = pre-dawn or time = night) and met_turid: Brokk puts the jug down and sits on the end of the bench. Along the table, Turid laughs at something, and he looks over at her.
? (time != pre-dawn and time != night): Brokk sits down on the end of the bench, where he can see the door and everybody's feet.

-> brokk_ask

# brokk_ask
- if !asked_socks: Ask who makes all the grey socks. -> br_socks
- if !asked_turid and !met_turid: Ask if the old woman is staying here. -> br_turid
- if !asked_turid and met_turid: Ask if Turid works for him. -> br_turid
- if !asked_pair: Ask whose the clean pair of boots is. -> br_pair
- Let him get on with his work. -> brokk_bye

# brokk_next
? !(!asked_socks or !asked_turid or !asked_pair): Somebody comes in and gets three steps past the door with their boots on, and Brokk is up before they can take a fourth.

- if !asked_socks: Ask who makes all the grey socks. -> br_socks
- if !asked_turid and !met_turid: Ask if the old woman is staying here. -> br_turid
- if !asked_turid and met_turid: Ask if Turid works for him. -> br_turid
- if !asked_pair: Ask whose the clean pair of boots is. -> br_pair
- if (!asked_socks or !asked_turid or !asked_pair): Let him get on with his work. -> brokk_bye

-> inn_menu

# brokk_bye
You get up and leave him to it.
-> inn_menu

# br_socks
"Half your customers wear the same socks as you," you say. "Did somebody have a sale?"

"I make them." Brokk holds one foot out so that you can see. "When you ask people to take their boots off, you find out who's got holes."

"So you make socks for the whole village?"

"Only for the ones with holes." He takes some knitting out of his apron. It's another grey sock, and he's done it as far as the heel. "And for the guests. I do a few rows when it's quiet."

"I'd never have the patience."

"I didn't either. I gave my father the first pair I made, and he wore one of them as a hat."

"Did it suit him?"

"It did, yes," says Brokk. "He wore it all winter."

set asked_socks
-> brokk_next

# br_turid
? met_turid: "Does Turid work for you?" you ask. "She seems to know everybody."
? !met_turid: "Is she staying here?" you ask, and you nod toward the old woman. "She looks right at home."

? met_turid: "She's my wife," says Brokk.
? !met_turid: "That's Turid," says Brokk. "She's my wife."

"I'd never have guessed," you say.

"Nobody does." Brokk smiles at you. "We both looked about twenty-five when we got married. I've got a bit less hair now."

"Did you talk about it, before you got married? That you'd have so much longer than she would?"

"I did. I sat her down, and I had it all worked out, what I was going to say." He smooths his beard. "She said she'd known me for three years, and she'd noticed I was a dwarf."

You laugh, and so does he.

"I'll have another hundred years, if I look after myself," he says after a while. "She won't. I used to lie there at night and count it. Now I just get up and warm her slippers."

"I think she did all right," you say. "So did you."

"I did very well." He looks across at her. "Don't tell her I said a hundred. She thinks I'm going to be lonely, and she's started picking out widows."

set asked_turid
set met_turid
-> brokk_next

# br_pair
"There's one pair over there that isn't red," you say. "Whose are they?"

Brokk goes and gets them. They're brown, and very old, and the leather is as soft as a glove. "I don't know. They were here when I got up one morning, in the first winter I ran this place on my own. My father had just died, and I'd come straight down from the mine to do it. I didn't even know how to cook. There was a blizzard, and I had twenty people in here, and when it stopped they all went home."

"And one of them went home in his socks."

"I counted everybody else's, and there weren't any missing. I thought I'd lost a guest. I went out and looked for him for two days." He turns one of them over. "I grease them every autumn, so that they'll be ready. But it's seven miles to anywhere. How do you not notice?"

- Suggest that somebody carried him. -> pair_carried
- Suggest that he was running away from somebody. -> pair_running
- Suggest that he never left. -> pair_stayed

# pair_carried
"Somebody carried him," you say. "He'd had a lot of your ale, and he had a friend with a horse. He didn't notice until he got home and tried to stand up."

Brokk thinks it over. "Then why didn't he come back for them?"

"Because he'd have to tell you that."

"I wouldn't laugh at him," says Brokk. He puts them back at the end of the row, and turns them so that they're the first ones you'd see when you opened the door.

set asked_pair
set pair_answer = carried
-> brokk_next

# pair_running
"He was running away," you say. "Somebody walked in that he didn't want to meet. So he went out of a back window, and his boots were next to the front door."

Brokk looks at the window, and then at the door. "There was a tax collector here that night."

"There you are, then."

"I gave that man my own bed," says Brokk. He sounds annoyed about it, all these years later. He puts the boots back in the row. "Well, I hope the other one got a long way."

set asked_pair
set pair_answer = running
-> brokk_next

# pair_stayed
"Maybe he never left," you say. "Maybe he's been here so long that you've stopped noticing him."

Brokk turns around slowly and looks along the table, at every pair of socks. "I'd know," he says. Then he looks again. "I'm nearly sure I'd know."

He puts the boots back at the end of the row. You can see him counting.

set asked_pair
set pair_answer = stayed
-> brokk_next

# rent
You give Brokk four copper bits. "It's at the top of the stairs," he says. "There are clean socks on the pillow. You can take those with you if you like them."

set has_bed
-> bed

# rent_snow
You give Brokk a copper bit. "It's at the top of the stairs," he says. "If you're still stuck tomorrow, we'll say the same again. There are clean socks on the pillow."

set has_bed
-> bed

# bed
? (time = pre-dawn or time = night): bg stenmark_town_inn_room night
? (time != pre-dawn and time != night): bg stenmark_town_inn_room day
[b]◈ YOUR ROOM: THE RED BOOT INN[/b]

? !bed_seen: Your room is under the roof, with a big wooden bed with a fur on it, a chest, a stool, and a washstand with a jug, a basin and a clean towel. The sheets are white. After the washing you've seen in this village, you'd like to know how he does it.
? bed_seen: The bed has been made, and there's another pair of clean socks on the pillow.

? (weather = storm or weather = blizzard): The wind is howling around the roof, and the shutters are rattling.
? weather = rain: Rain is running down the window.
? weather = sleet: Sleet is tapping on the window.
? weather = snow: Snow is piling up on the windowsill.
? weather = fog: The window is white with fog.
? (weather = clear or weather = overcast) and (time = pre-dawn or time = night): You can see the light on the lookout's platform from the window.
? (weather = clear or weather = overcast) and (time != pre-dawn and time != night): You can see the bridge from the window, and the ore wagons lined up behind it.

set bed_seen
-> bed_menu

# bed_menu
- Train in your room. -> train
- if time = night: Sleep. [~8 Hours] -> sleep_night
- if time = pre-dawn: Sleep. [~8 Hours] -> sleep_pre-dawn
- if time = morning: Sleep. [~8 Hours] -> sleep_morning
- if time = midday: Sleep. [~8 Hours] -> sleep_midday
- if time = afternoon: Sleep. [~8 Hours] -> sleep_afternoon
- if time = dusk: Sleep. [~8 Hours] -> sleep_dusk
- Wash at the basin. [~10 min] -> wash
- Go back downstairs. -> inn_down

# train
(In the game, this opens training.)
-> bed_menu

# sleep_night
You lie down under the fur. Somebody downstairs has just lost a lot of money, and an old woman is telling them how sorry she is.

set time = morning
When you wake up, you can hear Brokk sweeping.

-> bed_menu

# sleep_pre-dawn
You lie down under the fur. Below you, one pair of boots after another goes out of the door and up the road.

set time = midday
When you wake up, you can smell bread, and a wagon is squeaking its way over the bridge.

-> bed_menu

# sleep_morning
You close the shutters and lie down under the fur. They don't shut out much of the light, but the bed's warm.

set time = afternoon
When you wake up, it's so quiet downstairs that you can hear the fire.

-> bed_menu

# sleep_midday
You close the shutters and lie down under the fur. They don't shut out much of the light, but the bed's warm.

set time = dusk
When you wake up, it's getting dark, and the miners are coming in and dropping their boots by the door.

-> bed_menu

# sleep_afternoon
You close the shutters and lie down under the fur. They don't shut out much of the light, but the bed's warm.

set time = night
When you wake up it's dark, and you can hear dice rolling on the table downstairs.

-> bed_menu

# sleep_dusk
You lie down under the fur. The people downstairs are only just getting started, but you're asleep before it can bother you.

set time = pre-dawn
When you wake up it's still dark, and somebody downstairs is raking out the fire.

-> bed_menu

# wash
The water in the jug is clear, and it's still warm. You wash at the basin, and dry yourself off with the towel.

[b][🧼 Washed Up: Hygiene Restored to Clean][/b]

-> bed_menu

# inn_down
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE RED BOOT INN[/b]

You go back downstairs in your socks.

-> inn_menu

# stable
? (time = pre-dawn or time = night): bg stenmark_village_stable night
? (time != pre-dawn and time != night): bg stenmark_village_stable day
[b]◈ THE RED BOOT INN: STABLE[/b]

? !stable_seen: The stable is a barn on the end of the inn, with wooden stalls down the left side and a water trough down the right. There's a ladder up to the hay at the far end, and a big double door out to the road. The floor has been swept nearly as clean as the one inside.
? stable_seen: There's clean straw in the stalls, and the trough is full.

? (weather = storm or weather = blizzard): The wind is roaring over the roof, but it's dry in here. The wagon horses are packed in two to a stall.
? (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): It's dark, and the wagon horses are asleep on their feet.
? (weather != storm and weather != blizzard) and time = morning: A boy is brushing the red mud off a horse. He's done the front half.
? (weather != storm and weather != blizzard) and (time = midday or time = afternoon): A wagon horse has got its head over the side of its stall, and it's eating out of the next one.
? (weather != storm and weather != blizzard) and time = dusk: The wagon horses are being brought in for the night, and every one of them is red up to the knees.

set stable_seen
-> stable_menu

# stable_menu
- if has_horse: Go over to the stalls to check on your horse. -> stable_horse
- Fill your waterskin at the pipe outside. -> waterskin
- if !met_brokk: Go inside. -> inn_first
- if met_brokk: Go back inside. -> inn
- Go back out to the road. -> street_from_stable

# stable_horse
(In the game, this opens the stalls, where you can brush, feed and shoe your horse, or pay what you owe.)
-> stable_menu

# waterskin
A wooden pipe brings clean water down from the hill, and it runs into the stone trough in front of the inn.

(In the game, this fills your waterskin.)
-> stable_menu

# market
? (time = pre-dawn or time = night): bg stainbeck night
? (time != pre-dawn and time != night): bg stainbeck day
[b]◈ STAINBECK MARKET[/b]

? !sn_market_seen: The wagons fill up most of the yard, and the market has to fit in along one side of it. There are only six stalls. Five of them sell iron ore, in baskets. The sixth has flour, onions and dried fish, and that's the one with the line in front of it.

? !sn_market_seen: On the other side of the yard there's the Baron's ore, in a heap as high as a house, with a soldier standing beside it. Past that there's a long bench, where some women are breaking up rocks with hammers. One of them has a baby tied to her back, and it's sleeping through the whole thing.
? sn_market_seen: The stalls are in their row along the side of the wagon yard, and the soldier is next to his heap of ore.

? weather = rain: It's raining, and red water is running out from under the heap.
? weather = sleet: Sleet is rattling on the wagons.
? weather = snow: It's snowing, and the heap of ore has gone white on top.
? weather = fog: You can hear the hammers through the fog before you can see who's using them.
? time = dusk and weather = clear: The light's going, and there's a lantern hanging on the first stall.
? (time = morning or time = midday or time = afternoon) and weather = clear: The sun is on the heap, and there are bits in it that shine.
? weather = overcast: Under this grey sky, everything in the yard is either brown or red.

? (weather = clear or weather = overcast) and ground != dry: Planks have been put down in front of the stalls, and you still get mud over your ankles.

? !sn_market_seen: You pick up a lump of ore from the nearest basket. It's dark red, and twice as heavy as it looks.

? !sn_market_seen: "You'll be red for a week now," says the man behind the stall. He's about sixty, and his hands are the same color as the rock.

? !sn_market_seen: You look at your palm. He's right. "You could have said that before I picked it up."

? !sn_market_seen: "You'd already picked it up." He gives you a rag to wipe it with. The rag's red as well. "Do you want a basket of it?"

? !sn_market_seen: "I'd have to carry it. What I want is some of those onions."

? !sn_market_seen: "So do I," he says, and he looks at the line. "Would you get me two, if you're going over there?"
? sn_market_seen and time = dusk: The sellers are tipping what they haven't sold back into their wheelbarrows.
? sn_market_seen and time != dusk and market_day: A food wagon has just come in, and the line goes all the way back to the bridge.
? sn_market_seen and time != dusk and !market_day and (v = 1 or v = 4): The women at the bench are singing, and they all bring their hammers down on the same word.
? sn_market_seen and time != dusk and !market_day and (v = 2 or v = 5): Two men can't agree about whose basket is heavier. They've borrowed the scales from the flour stall to find out.
? sn_market_seen and time != dusk and !market_day and (v = 3 or v = 6): A soldier is trying to buy some onions. The woman at the stall tells him they've all been sold, and she's standing in front of a whole sack of them.

? sn_market_seen and !met_oddny: The woman with the baby on her back is working at the end of the bench.
? sn_market_seen and met_oddny: Oddny is working at the end of the bench, with Sigrid asleep on her back.

set sn_market_seen
-> market_menu

# market_menu
(In the game, the Trade button opens the trade panel here, and buying and selling happen inside it.)

- if !met_oddny: Go over to the woman with the baby. -> oddny_first
- if met_oddny and (!asked_jar or !asked_hair or !asked_boys or !asked_message or (told_bjarne and !asked_news)): Talk with Oddny. -> oddny
- Go back over the bridge. -> street_from_market

# market_shut
? (time = pre-dawn or time = night): bg stainbeck night
? (time != pre-dawn and time != night): bg stainbeck day
[b]◈ STAINBECK MARKET[/b]

? (weather = storm or weather = blizzard): The stalls have been pushed up against the wagons and tied down. Even the soldier has gone in.
? (weather != storm and weather != blizzard): There's nobody in the yard except the soldier next to the Baron's ore, and he's yawning.

-> street_menu

# oddny_first
You stop on the other side of the bench from her. She's tall and broad-shouldered, somewhere in her late thirties, with thick pale eyebrows and a scarf over her hair. She hits a rock once, and it breaks into three. Two pieces go in the barrow and the third goes on the ground behind her.

All you can see of the baby is some orange hair sticking out of a blanket. There's an empty honey jar on the bench beside them, with a bit of blue wool tied around it.

"If you want to buy some, it's the stalls," she says. "I'm not allowed to sell you this."

"I only came over to look at the baby. How can she sleep through that?"

"She was born here. It's when we stop that she wakes up." She hits another one. "I'm Oddny. That's Sigrid."

"${name}. I'm not much good with a hammer, but I'm very good at standing next to people who are working."

"Mind your feet, then," says Oddny.

set met_oddny
-> oddny_ask

# oddny
Oddny sees you coming, and moves the barrow over so that you can lean on the end of the bench. The honey jar is still beside her.

-> oddny_ask

# oddny_ask
- if !asked_jar and knows_bjarne: Ask if Bjarne Foss is her father. -> od_jar_known
- if !asked_jar and !knows_bjarne: Ask about the honey jar. -> od_jar
- if asked_jar and !asked_hair: Ask about the baby's hair. -> od_hair
- if asked_jar and !asked_boys: Ask about her boys. -> od_boys
- if asked_jar and asked_hair and asked_boys and !asked_message: Offer to take her father a message. -> od_message
- if told_bjarne and !asked_news: Ask if she's heard from her father. -> od_news
- Let her get on with her work. -> oddny_bye

# oddny_next
? !(!asked_jar or !asked_hair or !asked_boys or !asked_message or (told_bjarne and !asked_news)): Somebody empties another barrow of rocks onto the bench, and Oddny picks up her hammer.

- if !asked_jar and knows_bjarne: Ask if Bjarne Foss is her father. -> od_jar_known
- if !asked_jar and !knows_bjarne: Ask about the honey jar. -> od_jar
- if asked_jar and !asked_hair: Ask about the baby's hair. -> od_hair
- if asked_jar and !asked_boys: Ask about her boys. -> od_boys
- if asked_jar and asked_hair and asked_boys and !asked_message: Offer to take her father a message. -> od_message
- if told_bjarne and !asked_news: Ask if she's heard from her father. -> od_news
- if (!asked_jar or !asked_hair or !asked_boys or !asked_message or (told_bjarne and !asked_news)): Let her get on with her work. -> oddny_bye

-> market_menu

# oddny_bye
You get out of the way, and she goes back to her rocks.
-> market_menu

# od_jar_known
"I've seen a jar like that before," you say. "It had blue wool on it as well. Is your father Bjarne Foss?"

The hammer stops. "How do you know my father?"

"I met him in Keldrow. He had one just like it up on the shelf, waiting for the salt wagon."

"Is he all right?"

"He's very well. He's selling his honey, and he whispers at everybody."

Oddny laughs, and then she has to wipe her eyes on her sleeve. "He still does that?"

"He got me doing it. He showed me a tooth, too. He had it in his shirt pocket."

"He carries it around with him?" She puts the hammer down. "That's my boy's. I can't write, and he couldn't read it if I did, so I look for something small and I put it in the jar. And then I lie awake. I thought, what if he thinks somebody's been hit?"

"He knew straight away. He said his grandson was about the right age for it."

"He is," says Oddny. "He's just the right age for it." She looks at the jar for a bit. "I never know if he understands them."

"He does. You're better at it than you think."

set asked_jar
-> oddny_next

# od_jar
"That's a nice jar," you say. "Are you saving it for something?"

"It's my father's. Bjarne Foss. He's got bees in Keldrow, and he sends me some honey every month, with the salt wagon. When it's empty, I send it back with something in it, so that he knows we're all right."

"You put something in it? You can't just write to him?"

"I never learned, and he can't read. The last one was my boy's tooth."

"I'd be a bit worried, if somebody sent me a tooth. Can't you go and see him?"

"Not until it's paid off. We got behind with what we owed, and the Baron sent us up here to work." She doesn't stop hitting rocks while she talks. "I was worried about the tooth as well, as soon as I'd sent it. I thought, what if he thinks somebody's been hit? I never know if he understands them."

"He'd know that one," you say. "He must have seen a few of them when you were little."

She hadn't thought of that. "He pulled the first one out himself," she says. "With a bit of blue wool."

set asked_jar
-> oddny_next

# od_hair
? knows_bjarne: "Your father worked out that you'd had another one," you say. "He got the bit of hair."

? knows_bjarne: "He understood that one?" Oddny looks very pleased.

? knows_bjarne: "He did. He said it was red, and none of you have got red hair, so it had to be somebody new."

? knows_bjarne: She stares at you. Then she reaches back and puts her hand on the baby's head. "This isn't red. It's yellow. It's the water!"

? !knows_bjarne: "That's a lot of hair for somebody that size," you say. "Does the red run in your family?"

? !knows_bjarne: "It isn't red. It's yellow." Oddny reaches back and puts her hand on the baby's head. "It's the water!"

"The stream does that?"

"It does it to everything you wash in it." She pulls her scarf back to show you. Her own hair is as fair as straw for the first few inches, and after that it's orange all the way down. "You should see my husband. He's got a beard."

? knows_bjarne: "Your father's told his bees that he's got a grandchild with red hair."

? knows_bjarne: "Oh, no. He'll have to tell them again." She's laughing so much that the baby opens one eye. "And I couldn't tell him it was a girl. I couldn't think how to put that in a jar. I called her Sigrid, for my mother, and he doesn't know."

? !knows_bjarne: "I sent my father a bit of it when she was born. I only thought about the color afterward." She's stopped working to laugh about it. "He's going to think she's somebody else's. And I couldn't tell him it was a girl. I called her Sigrid, for my mother, and I couldn't think how to put that in a jar."

set asked_hair
-> oddny_next

# od_boys
"How old is he, the one who lost the tooth?" you ask.

"He's six. His brother's eight. The little one made his brother pay to look at the hole."

"I like him already. How much was it?"

"A stone." She laughs at your face. "Everybody in our row brings one home at night, for the new bit of the wall, and those two fight over who's got the biggest. So his brother had to carry him a big one, every day for a week."

"That's a lot to pay for a tooth. Do you live near the wall?"

"That's us, with the green door." She points with her hammer, across the yard and past the end of the wall. "The Baron's wall stops before it gets to our row. When it gets dark, the soldiers put the bar across the road, and we're on the other side of it." She breaks a rock, and throws half of it behind her. "The boys don't mind. I don't sleep very well if a dog starts barking."

"I wouldn't either," you say.

"I've never told my father." She looks at the honey jar. "I wouldn't know what to put in there for that."

set asked_boys
-> oddny_next

# od_message
"I could go and see him for you," you say. "I'll remember whatever you want to say. It has to be easier than teeth."

Oddny puts the hammer down. For a moment she can't think of anything at all.

"Tell him it's a girl, and her name's Sigrid," she says. "And her hair's yellow. The boys are growing, and the roof's good, and we've all got enough to eat."

"I'll tell him. Is that everything?"

She sees where you're looking. The green door is just past the end of the wall. "I don't know. He can't do anything about it. If it was you, would you want to know?"

- Say that you'd want to know. -> om_house
- Say that it would only worry him. -> om_name
- Say that it's up to her. -> om_later

# om_house
"I'd want to know," you say. "He's your father. And he'd rather hear it from you than from the man who drives the salt wagon."

She thinks about it, and then she nods. "Tell him, then. But tell him the new wall's up to my knee. Tell him that first."

"I will."

set asked_message
set message = house
-> oddny_next

# om_name
"He can't walk this far, and he can't move a wall," you say. "He'd only lie awake."

"That's what I think. There's no point in both of us doing it." She lets out a breath, and picks up her hammer again. "Just tell him about Sigrid."

set asked_message
set message = name
-> oddny_next

# om_later
"I can't tell you that one," you say. "He's your father. I'll pass on whatever you want me to, and leave out whatever you don't."

She breaks two more rocks while she makes up her mind. "Just tell him about Sigrid. I'll tell him the rest myself, when the wall's finished."

set asked_message
set message = name
-> oddny_next

# od_news
"Have you heard anything from your father?" you ask.

"Look at this." Oddny holds up the jar. It's got two bits of wool around it now, the blue one and a new yellow one. "It's for her hair. He understood all of it!"

? message = house: "I told you he would," you say. "Did he say anything about the house?"

? message = house: "The driver had a stone for me. He'd carried it all the way from Keldrow, under his seat, and he said an old man had made him promise not to lose it." She holds her hands apart to show you how big it was. "It's a good flat one. I put it in the wall myself."

? message = name: "He told me he was going up that night to tell the bees," you say.

? message = name: "He would." She unties the yellow wool and ties it around the baby's wrist. "There. That's from your grandfather."

set asked_news
-> oddny_next

# hall_first
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

? !sn_hall_seen: There's a heap of stones beside the door, each of them about as big as a loaf. Inside it's one stone room, with a fireplace, a table and some chairs. There's a notice board beside the window, and a big iron chest against the wall.
? sn_hall_seen: The heap of stones is still beside the door. Inside, the fire is lit in the stone room.

? (weather = storm or weather = blizzard): The wind is shaking the window.
? weather = rain: Rain is running down the window.
? weather = sleet: Sleet is hitting the window.
? weather = snow: Snow has piled up along the bottom of the window.
? weather = fog: There's nothing to see in the window except fog.
? (weather = clear or weather = overcast) and ground != dry: There's red mud on the floor from the door to the table.

A tall woman is sitting with her feet up on the table. She's about forty-five, with a crooked nose and short fair hair. One of her eyes is brown, and the other one's bright blue. Only the brown one moves when she looks up at you.

"Come in! Sit down!" She's very loud. "Not on that one, it's broken."

You take your hand off the back of it. "Then why is it the closest one to the door?"

"It's for people I don't want to stay." She pushes a better chair out from under the table with her foot. "I'm Halla Vik. I'm the Overseer. What can I do for you?"

? has_insignia: "${name}." You sit down, and hold out your Insignia so that she can read it.
? !has_insignia: "${name}," you say, and you sit down. "I only came in to see who was shouting."

? has_insignia: "Good, I can always use one of those. The jobs are on the board, there. Take what you like, and bring it back here when it's done."
? !has_insignia: "That was me being quiet. If you're looking for work, the jobs are on the board, but you'll need a Contractor's Insignia. They sell them at the Muster Hall in Black Pike."

set met_halla
set sn_hall_seen
-> hall_menu

# hall
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

The fire is lit in the stone room, and the broken chair is still the closest one to the door.

? (weather = storm or weather = blizzard): The wind is shaking the window.
? weather = rain: Rain is running down the window.
? weather = sleet: Sleet is hitting the window.
? weather = snow: Snow has piled up along the bottom of the window.
? weather = fog: There's nothing to see in the window except fog.
? (weather = clear or weather = overcast) and ground != dry: There's red mud on the floor from the door to the table.

? time = morning and (v = 1 or v = 3 or v = 5): Halla has her feet up on the table and her eyes shut. One of them opens when you come in. It's the brown one.
? time = morning and (v = 2 or v = 4 or v = 6): Halla is signing papers at the table. Each one gets the same huge signature.
? time = midday and (v = 1 or v = 3 or v = 5): Halla is eating bread and cheese with one hand, and writing down how much ore came out this morning with the other.
? time = midday and (v = 2 or v = 4 or v = 6): Halla is at the window, having a conversation with somebody on the bridge. Neither of them has thought of walking over to the other one.

-> hall_menu

# hall_menu
- Read the notice board beside the window. -> board
- if (!asked_wall or !asked_eye or !asked_early): Talk with Halla Vik. -> halla
- Go back outside. -> street_from_hall

# hall_empty
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

? !sn_hall_seen: There's a heap of stones beside the door, each of them about as big as a loaf. Inside it's one stone room, with a fireplace, a table and some chairs. There's a notice board beside the window, and a big iron chest against the wall.
? sn_hall_seen: The fire is low in the stone room, and the notice board is there for anybody who wants it.

? (weather = storm or weather = blizzard): The wind is shaking the window.
? weather = rain: Rain is running down the window.
? weather = sleet: Sleet is hitting the window.
? weather = snow: Snow has piled up along the bottom of the window.
? weather = fog: There's nothing to see in the window except fog.
? (weather = clear or weather = overcast) and ground != dry: There's red mud on the floor from the door to the table.

? !met_halla: There's nobody at the table. Somebody has left a card on it that says *AT THE MINE UNTIL DARK. IF IT'S URGENT, SHOUT.*
? met_halla: Halla isn't here. Her card is on the table, the one that says *AT THE MINE UNTIL DARK. IF IT'S URGENT, SHOUT.*

set sn_hall_seen
-> hall_empty_menu

# hall_empty_menu
- Read the notice board beside the window. -> board
- Go back outside. -> street_from_hall

# hall_shut
? (time = pre-dawn or time = night): bg stainbeck night
? (time != pre-dawn and time != night): bg stainbeck day
[b]◈ STAINBECK[/b]

The hall is locked, and the fire inside has been put out for the night.

-> street_menu

# halla
Halla takes her feet off the table, and turns her chair around to face you.

-> halla_ask

# halla_ask
- if !asked_wall: Ask why the wall stops where it does. -> ha_wall
- if !asked_eye: Ask which of her eyes you should look at. -> ha_eye
- if !asked_early: Ask if it's always this quiet in here. -> ha_early
- Leave her in peace. -> halla_bye

# halla_next
? !(!asked_wall or !asked_eye or !asked_early): Somebody shouts for Halla from the road, and she shouts back without getting up.

- if !asked_wall: Ask why the wall stops where it does. -> ha_wall
- if !asked_eye: Ask which of her eyes you should look at. -> ha_eye
- if !asked_early: Ask if it's always this quiet in here. -> ha_early
- if (!asked_wall or !asked_eye or !asked_early): Leave her in peace. -> halla_bye

-> hall_menu

# halla_bye
You push your chair back in. She already has her feet on the table again.
-> hall_menu

# ha_wall
"That's a strange place to end a wall," you say. "There's a whole row of houses on the wrong side of it."

"I've noticed." She isn't as loud now. "I asked the Baron for a wall around the village. He built me one around the mine and the wagon yard, and he told me the rest of the stone was needed somewhere else."

"He knew what he wanted to look after, then."

"He did. So we're building the rest of it ourselves, with the stone we throw out of the mine. If you're going up to the end houses, you take a piece from the heap outside, and you put it on the wall when you get there."

"Are you expecting somebody?"

"Gault's men came over the hills for the ore one night, before I had this job. Nine people were killed." She looks at her hands for a moment. "So I'd like it to be a bit higher than it is."

"I'll take a big one," you say.

set asked_wall
-> halla_next

# ha_eye
"Stop me if this is a rude question," you say, "but which one do I look at?"

"The brown one. This one's glass." She taps the blue one with her fingernail, and it clicks.

You try not to pull a face. "How did you lose it?"

"A bit of rock came off my pick when I was nineteen. I wore a patch for years, and I hated it. So I saved up half a year's pay, and I sent to Port Valen for an eye."

"They did a good job. It's just very blue."

"I asked for brown! I had it written down for them. I opened the box, and there it was, looking at me."

"You didn't send it back?"

"I was going to. It would've been another three months. So I put it in, just for that evening, and I had a look in the mirror." She turns her head so that you can see it properly. "I've got my mother's nose and my father's chin, and everybody in my house has brown eyes. This is the only bit that nobody else has got."

"It suits you," you say. "I'd have paid extra for it."

"Shut up," says Halla, but she looks pleased.

set asked_eye
-> halla_next

# ha_early
"Is it always this quiet in here?" you ask.

"It was." She doesn't say it unkindly. "There are eleven people in my house. There's my grandmother, and my mother and father, and my brother, and my sister and her husband, and their four, and me. And they all talk at the same time."

"I can't think where you get it from."

"I'm the quiet one! Nobody believes me." She folds her arms. "So I get up before any of them, and I come over here and light the fire. I've got nothing to do for an hour. I just sit here. Nobody asks me where their other shoe is."

You start to get up. "I'll come back later."

"Sit down, you're all right. You haven't asked me for anything yet."

"I was about to ask you where my other shoe was."

Halla laughs. It's so loud that a man out on the road stops and looks in at the window.

set asked_early
-> halla_next

# board
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL: NOTICE BOARD[/b]

? !sn_board_seen: The biggest notice is from the captain at Drossgate. He's offering a reward for the names of people who bring goods in over the hills. It's been up for so long that the paper has gone yellow.

? !sn_board_seen: The jobs are pinned up underneath it, wherever there was room, and the rewards for runaways are down one side.
? sn_board_seen: The jobs are pinned up wherever there's room, underneath the captain's yellow notice.

? !has_insignia: A card at the bottom says that you need a Contractor's Insignia to take any of these.

set sn_board_seen

(In the game, the jobs are listed here.)

=== if (time = morning or time = midday): Step away from the board… -> board_back
=== if (time = afternoon or time = dusk): Step away from the board… -> board_back_empty

# board_back
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

You step away from the board. Halla is putting another log on the fire.
-> hall_menu

# board_back_empty
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

You step away from the board. There's still nobody at the table.
-> hall_empty_menu

# keldrow
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW MARKET[/b]

(In the game, this is one new choice in Bjarne's own talk menu, by day, when the market's open.)

Bjarne moves a few jars along so that he can lean on the windowsill.

- Tell Bjarne that you've met his daughter. -> bj_message

# bj_message
"I've been to Stainbeck," you say. "I met Oddny."

"You saw her?" Bjarne has forgotten to whisper. He gets hold of the windowsill with both hands.

"She's well. They all are. The boys are growing, and there's enough to eat. I watched her break a rock in half without even looking at it."

"She was always strong," he says. He's nodding, and he can't seem to stop. "And the little one? Is there a little one?"

"There is, and it's a girl. Oddny called her Sigrid."

Bjarne looks down at his hand, and he turns the first of his rings all the way around. "That was my wife's name," he whispers.

"I know. Oddny told me." You give him a moment. "I have to tell you something about her hair, though. It isn't red. It's yellow. It's the water there, it turns everything that color."

"I told the bees it had red hair."

"You'd better go up and put it right."

"I'll go tonight," says Bjarne. He takes it very seriously. Then he wipes his eyes. "Have they got a good house?"

? message = house: "The roof's good," you say. "And they're building a new wall out there. It's up to Oddny's knee already."

? message = house: "What does she need a wall for?"

? message = house: "The Baron's wall stops before it gets to her house. She wanted you to know."

? message = house: You tell him the rest of it: the bar across the road at night, and the dogs, and how his grandsons fight over who gets to carry the biggest stone home. He listens to all of it, and he doesn't let go of the windowsill.

? message = house: "What sort of stones?" he asks, when you've finished.

? message = house: "Whatever comes out of the mine."

? message = house: "She'll want some flat ones," says Bjarne. He's looking up the lane, at the wall underneath his beehives.

? message != house: "It's got a good roof," you say. "And a green door."

? message != house: "Green," says Bjarne. He's pleased with that. "I'll tell them it's green."

set told_bjarne

(In the game, the talk goes back to his other subjects from here.)

- if (weather != storm and weather != blizzard): Go back to Stainbeck, a few weeks later. -> arrive
- if (weather = storm or weather = blizzard): Go back to Stainbeck, a few weeks later. -> arrive_bad
- Start again from the beginning. -> start
```
