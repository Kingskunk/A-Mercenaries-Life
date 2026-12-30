# Thursby: the Whole Village · Playable Draft

Play this from the Story Boards server: `/draft#file=drafts/thursby.md`. The plan is `THURSBY_PLAN.md`.

**What this is.** The first draft of Thursby: the village, the Latecomer Inn, Thursby Market, the Oath Stone, the Overseer's Hall and the night watch on the wall, with every conversation. Waiting for the designer's review. Nothing here is in the game.

## What to switch in the side panel

| Flag | What it means |
| --- | --- |
| `season` | `autumn`, `winter`, `spring` or `summer` |
| `time` | `pre-dawn`, `morning`, `midday`, `afternoon`, `dusk` or `night` |
| `weather` | `clear`, `overcast`, `fog`, `rain`, `sleet`, `snow`, `storm` or `blizzard` |
| `ground` | `dry`, `wet` or `sodden`: what the last few days of rain left behind |
| `market_day` | On: it's market day, and the market is crowded |
| `v` | `1` to `6`: which of the small street scenes is showing. At `6`, in the daytime and in good weather, there's a wedding at the Oath Stone |
| `has_insignia` | On: he has a Contractor's Insignia |
| `has_horse` | On: he came on a horse, and it's in the stable |
| `siblings` | Empty, `talk` or `notes`: what he did about the brother and sister |
| `gate_asked` | On: they've already questioned him at the gate after dark |
| `told_today` | On: he did it today, so nothing has changed yet |
| `watch_today` | On: he's already taken a turn on the wall tonight |
| `plate` | On: there's a free plate waiting for him at the inn |
| Any `_seen`, `met_` or `asked_` flag | Turn it off to read the first visit or a talk again |

## Things that only show up sometimes

- **The Overseer moves.** She's at the inn in the morning, and in her hall from midday to dusk. She's asleep at night, and up on the wall before dawn.
- **The dog called Lieutenant.** Go to the inn in the morning and watch who eats the breakfast. After that, ask the innkeeper about it, and ask the Overseer about it.
- **Fixing it, the first way.** Once you've heard both sides, tell the Overseer in her hall that he wants to be let off. Then go to the inn on another morning, in any weather except a storm or a blizzard.
- **Fixing it, the second way.** Once you've heard both sides, tell the innkeeper that he never swore not to write. Then go to the inn on another morning.
- **The dice game.** At the inn, at night and before dawn.
- **The turn on the wall.** At night or before dawn, not in a storm. The company changes with `v`, and before dawn it's the Overseer. There's a free plate at the inn afterward.

## What the draft leaves out

- **Clock and money.** Time only moves when you sleep or change it yourself, and everything can be bought. The room doesn't run out after 24 hours.
- **Panels.** Trading, the job list, training and looking after a horse are one line each.
- **The dice table's money.** In the game, the other players only have so much to lose in one day.
- **Weather on the pictures.** The draft shows the plain day or night picture. The game adds rain, snow and fog on top of it.

```play
let name = Rowan
let known_names = Pike
let stand_ins = market_day, has_horse

# start
[b]THURSBY · PLAY DRAFT[/b]

The whole village: the alleys, the inn, the market, the Oath Stone, the Overseer's Hall and the wall at night. None of it is in the game yet.

- Start on a clear autumn morning, with a Contractor's Insignia. -> quick
- Start on a clear autumn night, with the gate shut. -> quick_night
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

# quick_night
set season = autumn
set time = night
set weather = clear
set ground = dry
set v = 1
set has_insignia
set in_town
-> arrive_dark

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
What time is it? (Changing the hour counts as a new day.)

- Before dawn. -> t_before
- Morning. -> t_morning
- Midday. -> t_midday
- Midday on market day. -> t_market
- Afternoon. Choose clear or overcast skies to see the wedding. -> t_wedding
- Dusk. -> t_dusk
- Night. -> t_night

# t_before
set time = pre-dawn
set v = 1
unset market_day
unset told_today
unset watch_today
-> pick_weather

# t_morning
set time = morning
set v = 1
unset market_day
unset told_today
unset watch_today
-> pick_weather

# t_midday
set time = midday
set v = 2
unset market_day
unset told_today
unset watch_today
-> pick_weather

# t_market
set time = midday
set v = 2
unset market_day
unset told_today
unset watch_today
set market_day
-> pick_weather

# t_wedding
set time = afternoon
set v = 6
unset market_day
unset told_today
unset watch_today
-> pick_weather

# t_dusk
set time = dusk
set v = 1
unset market_day
unset told_today
unset watch_today
-> pick_weather

# t_night
set time = night
set v = 1
unset market_day
unset told_today
unset watch_today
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
- A storm. The market, the stone and the wall are shut. -> w_storm
- A blizzard. The market, the stone and the wall are shut. -> w_blizzard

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

=== if in_town: Return to the village… -> street
- if !in_town and (time != pre-dawn and time != night): Enter Thursby with a Contractor's Insignia. -> way_insignia
- if !in_town and (time != pre-dawn and time != night): Enter Thursby without a Contractor's Insignia. -> way_none
- if !in_town and (time = pre-dawn or time = night): Enter Thursby with a Contractor's Insignia. -> way_insignia_dark
- if !in_town and (time = pre-dawn or time = night): Enter Thursby without a Contractor's Insignia. -> way_none_dark

# way_insignia
set has_insignia
set in_town
-> arrive

# way_none
unset has_insignia
set in_town
-> arrive

# way_insignia_dark
set has_insignia
set in_town
-> arrive_dark

# way_none_dark
unset has_insignia
set in_town
-> arrive_dark

# arrive
? (time = pre-dawn or time = night): bg thursby night
? (time != pre-dawn and time != night): bg thursby day
[b]◈ THURSBY[/b]

? (weather = storm or weather = blizzard): The gate is shut against the weather. You bang on it with your fist, and a small door opens in the middle of it, just long enough for you to get through.
? !ts_arrival_seen and (weather != storm and weather != blizzard) and time = dusk: Two people are waiting to push the gate shut behind you. A woman is sitting on top of the wall with a spear across her knees, and she looks you up and down. "You don't look like much trouble," she calls.
? !ts_arrival_seen and (weather != storm and weather != blizzard) and time != dusk: The gate is standing open. A woman is sitting on top of the wall with a spear across her knees, and she looks you up and down. "You don't look like much trouble," she calls.

? !ts_arrival_seen and (weather != storm and weather != blizzard): "I'm having a quiet day," you say.

? !ts_arrival_seen and (weather != storm and weather != blizzard): "Then go on in."
? ts_arrival_seen and (weather != storm and weather != blizzard) and time = dusk: Two people are pushing the gate shut, and they wait for you to get through it first.
? ts_arrival_seen and (weather != storm and weather != blizzard) and time != dusk: You come in through the gate. Somebody up on the wall gives you a nod.

set ts_arrival_seen
-> street_layers

# arrive_dark
? (time = pre-dawn or time = night): bg thursby night
? (time != pre-dawn and time != night): bg thursby day
[b]◈ THURSBY[/b]

? !gate_asked: The gate is shut. You haven't even knocked when a small door opens in the middle of it, and somebody grabs your arm and pulls you through. The door is bolted again before you've got your balance back.

? !gate_asked: "Is anything behind you?" The woman who's holding your arm is looking out through a slot in the wood.

? !gate_asked: "Only the road."

? !gate_asked: "Good." She lets go of you. "Who are you?"

? !gate_asked: "${name}. Do you do this to everybody?"

? !gate_asked: "Only the ones who turn up in the dark." She puts her eye back to the slot. "The inn's right there. Go get warm."
? gate_asked: The small door in the gate opens before you've knocked. Somebody pulls you through it, has a long look at the road behind you, and bolts it again.

set gate_asked
-> street_layers

# street
? (time = pre-dawn or time = night): bg thursby night
? (time != pre-dawn and time != night): bg thursby day
[b]◈ THURSBY[/b]

-> street_layers

# street_layers
? !ts_seen: The gate is the only way through Thursby's wall. Inside, the log houses are packed so close together that you could lean out of one window and knock on the next. The alleys between them are just wide enough for two people to pass.

? !ts_seen: All of them lead to the middle of the village, where there's a wide floor of smooth old paving with no building on it. Thursby Market is held at the near end. At the far end is the Oath Stone, rough and grey and more than twice your height, standing in a hole that somebody cut in the paving to fit around it.

? !ts_seen: The Latecomer Inn is built against the wall, right beside the gate. The Overseer's Hall faces the paving. They're the only two stone buildings in the village.

? ts_seen: The alley runs from the gate, past the Latecomer Inn, to the old paving in the middle of the village. The Oath Stone stands at the far end of it, across from the Overseer's Hall.

? weather = blizzard: Snow is pouring over the top of the wall and filling up the alleys. You have to feel your way along the side of a house.
? weather = storm: The wind is howling over the top of the wall. You hardly feel it down here, but the rain is coming off the roofs on both sides at once, and all of it lands on you.
? weather = rain: It's raining, and the alleys are so narrow that you get dripped on from both sides.
? weather = sleet: Sleet is rattling on the roofs and sliding off them in lumps.
? weather = snow: It's snowing, and every log in every wall has a thin white line along the top of it.
? weather = fog: The fog has come in over the wall, and the top of the Oath Stone is lost in it.
? (time = pre-dawn or time = night) and weather = clear: The stars are out, and the torches on top of the wall are burning straight up.
? (time = pre-dawn or time = night) and weather = overcast: There are no stars, only the torches along the top of the wall.
? time = dusk and weather = clear: It's already dark down in the alleys, but the last of the sun is still on the top of the Oath Stone.
? (time = morning or time = midday or time = afternoon) and weather = clear and season = winter: The sun is out, but it's too low to get over the wall, and the alleys are bitterly cold.
? (time = morning or time = midday or time = afternoon) and weather = clear and season != winter: The sun is out. Hardly any of it gets down into the alleys, but the old paving is bright with it.
? (time != pre-dawn and time != night) and weather = overcast: The sky is low and grey, and it makes the wall look higher than it is.

? ((weather = clear or weather = overcast) or weather = fog) and ground = sodden: The alleys are deep in mud. Planks have been laid across the worst of it, and they sink when you stand on them.
? ((weather = clear or weather = overcast) or weather = fog) and ground = wet: The alleys are muddy, and they're too narrow to walk around it.

? (weather = storm or weather = blizzard): Nobody's out in the alleys. There are still people up on the wall, with their hoods pulled low and their backs to the wind.
? (weather != storm and weather != blizzard) and time = pre-dawn: A few windows are lit already. Up on the wall, somebody is stamping their feet to stay awake.
? (weather != storm and weather != blizzard) and time = dusk: The gate has just been shut for the night. People are climbing up to the wall, and the ones coming down look glad that it's over.
? (weather != storm and weather != blizzard) and time = night and v = 1: Somebody up on the wall is telling a joke. It goes on for a very long time, and nobody laughs at the end.
? (weather != storm and weather != blizzard) and time = night and v = 2: A boy hurries past you with a basket that smells of fried onions, and climbs up to the wall with it.
? (weather != storm and weather != blizzard) and time = night and v = 3: Something is snoring behind one of the houses. You look over the fence, and it's a pig.
? (weather != storm and weather != blizzard) and time = night and v = 4: Two people are arguing behind a shutter, and the whole alley can hear it. It's about who left the lid off the flour.
? (weather != storm and weather != blizzard) and time = night and v = 5: A shutter opens beside your head. An old man tells you that you walk too loudly, and he closes it again.
? (weather != storm and weather != blizzard) and time = night and v = 6: Two people are sitting on the edge of the old paving with one blanket around both of them. They don't notice you.
? (time = morning or time = midday or time = afternoon) and (weather = fog or weather = rain or weather = sleet or weather = snow): There aren't many people out, and the ones who are out are hurrying from one door to the next.
? market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast): It's so crowded at the near end of the paving that people have had to leave their carts outside the gate.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = spring: Everybody seems to be up a ladder, mending whatever the winter broke.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = summer: Every door is open, and you could join in four different conversations between the gate and the paving.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = autumn: Firewood has been stacked so high against the houses that some of the windows have disappeared behind it.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = winter: There aren't many people around. A lot of the ones you see are carrying a neighbor's firewood as well as their own.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 1: Two women are carrying a log down the alley on their shoulders, and everybody coming the other way has to walk backward.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 2: A half-orc boy is telling a woman that her door's crooked. She goes inside, comes back with a hammer, and hands it to him.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 3: A pig has got into the alley, and there isn't enough room to turn it around. Four people are walking it all the way to the far end.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 4: A girl comes down off the wall, yawning, in a helmet that's much too big for her. She can't be a lot older than fourteen.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 5: An old man is planing a plank across his own doorstep. His family are climbing in and out over the top of him.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6: A young couple are standing at the Oath Stone with their left hands on it and both of their families behind them. Somebody's grandmother is already crying.

set ts_seen
-> street_menu

# street_menu
- if !met_hjalmar and time != morning: [b]The Latecomer Inn[/b]: against the wall, beside the gate. [~5 min] -> inn_first
- if !met_hjalmar and time = morning: [b]The Latecomer Inn[/b]: against the wall, beside the gate. [~5 min] -> inn_first_am
- if (met_hjalmar and time = morning and !heard_dog): [b]The Latecomer Inn[/b]: against the wall, beside the gate. [~5 min] -> inn_breakfast
- if (time = morning and siblings = talk and !told_today and !oath_done and (weather != storm and weather != blizzard)): [b]The Latecomer Inn[/b]: against the wall, beside the gate. [~5 min] -> inn_release
- if (time = morning and (siblings = notes and !told_today) and !notes_seen): [b]The Latecomer Inn[/b]: against the wall, beside the gate. [~5 min] -> inn_notes
- if met_hjalmar and !(met_hjalmar and time = morning and !heard_dog) and !(time = morning and siblings = talk and !told_today and !oath_done and (weather != storm and weather != blizzard)) and !(time = morning and (siblings = notes and !told_today) and !notes_seen): [b]The Latecomer Inn[/b]: against the wall, beside the gate. [~5 min] -> inn
- if (time != pre-dawn and time != night) and (weather != storm and weather != blizzard): [b]Thursby Market[/b]: at the near end of the old paving. [~5 min] -> market
- if (time = pre-dawn or time = night): [b]Thursby Market[/b] (gone home for the night). -> market_shut
- if (time != pre-dawn and time != night) and (weather = storm or weather = blizzard): [b]Thursby Market[/b] (cleared by the weather). -> market_shut
- if (weather != storm and weather != blizzard): [b]The Oath Stone[/b]: at the far end of the old paving. [~5 min] -> stone
- if (weather = storm or weather = blizzard): [b]The Oath Stone[/b] (not in this weather). -> stone_shut
- if (time = midday or time = afternoon or time = dusk): [b]The Overseer's Hall[/b]: facing the old paving. [~5 min] -> hall_in
- if !(time = midday or time = afternoon or time = dusk): [b]The Overseer's Hall[/b]: facing the old paving. [~5 min] -> hall_empty
- if (time = pre-dawn or time = night) and (weather != storm and weather != blizzard) and !watch_today: [b]The Wall[/b]: take a turn on the night watch. [~60 min] -> wall
- if (time = pre-dawn or time = night) and (weather = storm or weather = blizzard): [b]The Wall[/b] (they won't let you up in this wind). -> wall_shut
- Leave Thursby. -> leave
- if v = 1: (Review only) Show the next street scene. -> hour2
- if v = 2: (Review only) Show the next street scene. -> hour3
- if v = 3: (Review only) Show the next street scene. -> hour4
- if v = 4: (Review only) Show the next street scene. -> hour5
- if v = 5: (Review only) Show the next street scene. -> hour6
- if v = 6: (Review only) Show the next street scene. -> hour1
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

# street_from_inn
? (time = pre-dawn or time = night): bg thursby night
? (time != pre-dawn and time != night): bg thursby day
[b]◈ THURSBY[/b]

You go back out into the alley.
-> street_menu

# street_from_market
? (time = pre-dawn or time = night): bg thursby night
? (time != pre-dawn and time != night): bg thursby day
[b]◈ THURSBY[/b]

You leave the market and walk back across the paving.
-> street_menu

# street_from_stone
? (time = pre-dawn or time = night): bg thursby night
? (time != pre-dawn and time != night): bg thursby day
[b]◈ THURSBY[/b]

You leave the stone and walk back across the paving.
-> street_menu

# street_from_hall
? (time = pre-dawn or time = night): bg thursby night
? (time != pre-dawn and time != night): bg thursby day
[b]◈ THURSBY[/b]

You leave the hall and step back out onto the paving.
-> street_menu

# street_from_wall
? (time = pre-dawn or time = night): bg thursby night
? (time != pre-dawn and time != night): bg thursby day
[b]◈ THURSBY[/b]

You climb back down into the alley.
-> street_menu

# leave
? ((time = pre-dawn or time = night) or time = dusk): Somebody opens the small door in the gate for you, and tells you it's a stupid time to leave.

(In the game, this goes to the map.)

- if (time != pre-dawn and time != night): Come back in off the road. -> arrive
- if (time = pre-dawn or time = night): Come back in off the road. -> arrive_dark
- Start again from the beginning. -> start

# inn_first
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE LATECOMER INN[/b]

The door opens into a low stone room with one long table, and sheepskins on the benches. A pan is spitting over the fire, and the whole place smells of fried onions. An old grey dog is asleep beside the hearth.

? (weather = storm or weather = blizzard): The wind is booming in the chimney.
? weather = rain: There's a row of wet hats drying along the hearth.
? weather = sleet: Sleet is hitting the shutters.
? weather = snow: The floor by the door is covered in melting snow.
? weather = fog: There's nothing to see in the window except fog.
? (weather = clear or weather = overcast) and ground != dry: Somebody has put a plank down inside the door for muddy boots.

? (time = pre-dawn or time = night): Three people are eating at the table with their hats still on, and four more are playing dice at the far end. They all look up at you.
? (time != pre-dawn and time != night): There are people eating all the way along the table, and they all turn around to have a look at you.

"You look terrible," says the man at the fire. He's tall and stooped, in his fifties, with a long jaw and big ears, and there's an old burn across the back of one hand. He points at the bench with a fork. "Sit there. That's the warm end."

"I've been on the road. What's your excuse?"

He thinks about it. "Onions," he says. "I'm Hjalmar Toft, and it's my inn. There's fried pork, there's ale, and there's a bed upstairs that sags in the middle."

? !met_borghild: "You'd make a terrible merchant," you say. "I'm ${name}."
? met_borghild: "You'd make a terrible merchant," you say. "I'm ${name}. Toft? Like the Overseer?"

? !met_borghild: "Better you hear it now than find out at midnight," says Hjalmar.
? met_borghild: "She's my sister," says Hjalmar.
set met_hjalmar
You sit down at the warm end. The woman next to you says you should finish whatever he puts in front of you. He takes it personally.
-> inn_menu

# inn_first_am
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE LATECOMER INN[/b]

The door opens into a low stone room with one long table, and sheepskins on the benches. A pan is spitting over the fire, and the whole place smells of fried onions. An old grey dog is asleep beside the hearth.

? (weather = storm or weather = blizzard): The wind is booming in the chimney.
? weather = rain: There's a row of wet hats drying along the hearth.
? weather = sleet: Sleet is hitting the shutters.
? weather = snow: The floor by the door is covered in melting snow.
? weather = fog: There's nothing to see in the window except fog.
? (weather = clear or weather = overcast) and ground != dry: Somebody has put a plank down inside the door for muddy boots.

? (time = pre-dawn or time = night): Three people are eating at the table with their hats still on, and four more are playing dice at the far end. They all look up at you.
? (time != pre-dawn and time != night): There are people eating all the way along the table, and they all turn around to have a look at you.

"You look terrible," says the man at the fire. He's tall and stooped, in his fifties, with a long jaw and big ears, and there's an old burn across the back of one hand. He points at the bench with a fork. "Sit there. That's the warm end."

"I've been on the road. What's your excuse?"

He thinks about it. "Onions," he says. "I'm Hjalmar Toft, and it's my inn. There's fried pork, there's ale, and there's a bed upstairs that sags in the middle."

? !met_borghild: "You'd make a terrible merchant," you say. "I'm ${name}."
? met_borghild: "You'd make a terrible merchant," you say. "I'm ${name}. Toft? Like the Overseer?"

? !met_borghild: "Better you hear it now than find out at midnight," says Hjalmar.
? met_borghild: "She's my sister," says Hjalmar.
set met_hjalmar
You sit down at the warm end.
-> breakfast

# inn_breakfast
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE LATECOMER INN[/b]

The low stone room smells of fried onions, and there are people eating all the way along the table.
-> breakfast

# breakfast

Hjalmar fills another plate, and he puts it down in front of an empty place. "Lieutenant, your breakfast's getting cold," he says.

The old grey dog beside the fire opens one eye, and shuts it again.

? !(met_borghild or asked_dog): The door opens, and a half-orc woman comes in. She's in her late fifties or so, broad and upright, with cropped grey hair and a stiff left knee. She sits down in front of the plate and picks up a fork.
? (met_borghild or asked_dog): The door opens, and Borghild comes in. She sits down in front of the plate and picks up a fork.

"Thank you, Hjalmar," she says.

Hjalmar bends down and scratches the dog behind the ears. "You look tired, Lieutenant."

? !(met_borghild or asked_dog): "It was a long night," says the woman.
? (met_borghild or asked_dog): "It was a long night," says Borghild.

You look at the dog, and then you look at her. Nobody else at the table seems to think there's anything odd about it.

set heard_dog
-> inn_menu

# inn
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE LATECOMER INN[/b]

The low stone room smells of fried onions, and there's a pan on the fire.

? (weather = storm or weather = blizzard): The wind is booming in the chimney.
? weather = rain: There's a row of wet hats drying along the hearth.
? weather = sleet: Sleet is hitting the shutters.
? weather = snow: The floor by the door is covered in melting snow.
? weather = fog: There's nothing to see in the window except fog.
? (weather = clear or weather = overcast) and ground != dry: Somebody has put a plank down inside the door for muddy boots.

? (weather = storm or weather = blizzard) and (time != pre-dawn and time != night): Nobody can work in this, so the benches are full. Everybody has something to say about the weather, and Hjalmar is telling most of them that they're wrong.
? (weather = storm or weather = blizzard) and (time = pre-dawn or time = night): People come down off the wall a few at a time to get warm, and then they go back up. Hjalmar has a pan on the fire for them.
? (weather != storm and weather != blizzard) and time = pre-dawn: Two people who've just come down off the wall are eating at the table with their hats on. Hjalmar is slicing bread.
? (weather != storm and weather != blizzard) and time = morning and (!oath_done and !(siblings = notes and !told_today)) and (met_borghild or asked_dog): Hjalmar is telling the dog that there's more in the pan if he wants it. The dog is asleep. Borghild holds out her plate.
? (weather != storm and weather != blizzard) and time = morning and (!oath_done and !(siblings = notes and !told_today)) and !(met_borghild or asked_dog): Hjalmar is telling the dog that there's more in the pan if he wants it. The dog is asleep. The woman with the cropped grey hair holds out her plate.
? (weather != storm and weather != blizzard) and time = morning and (siblings = notes and !told_today): There's a note beside Borghild's plate, and it goes on over the page. She reads the best bits out loud, and tells Hjalmar what she thinks of them.
? (weather != storm and weather != blizzard) and time = morning and oath_done: Hjalmar and Borghild are eating breakfast side by side, and arguing about how much salt goes in it. It's a while before either of them notices you.
? (weather != storm and weather != blizzard) and time = midday: The benches are full, and everybody at the table is telling somebody else how to do their job.
? (weather != storm and weather != blizzard) and time = afternoon and !(siblings = notes and !told_today): It's quiet. Hjalmar is slicing onions, and the dog has moved as far away from them as he can get.
? (weather != storm and weather != blizzard) and time = afternoon and (siblings = notes and !told_today): It's quiet. Hjalmar is sitting at the table with a pencil, writing, and he has a pile of paper beside him. Now and then he asks the room how to spell something.
? (weather != storm and weather != blizzard) and time = dusk: People are having a quick supper before they go up on the wall. Hjalmar walks along behind them, looking at their hats and gloves, and he sends some of them home for better ones.
? (weather != storm and weather != blizzard) and time = night: Most people have gone home, or gone up on the wall. Hjalmar is sitting beside the fire with the dog's head on his foot.

? (time = pre-dawn or time = night): Four people are playing dice at the far end of the table until it's their turn on the wall.

-> inn_menu

# inn_menu
- if plate: [On the House] Have the plate they've saved for you. [~15 min] -> have_plate
- [2 Copper Bits] Buy a plate of fried pork and onions. [~20 min] [+2 Temp HP, +1 CON for 4h] -> pork
- [2 Copper Bits] Buy a mug of ale. [~10 min] [+1 CHA for 4h] -> ale
- if (time = pre-dawn or time = night): [4 Copper Bits] Play a round of dice. [DC 10] [~15 min] -> pass: dice_won | fail: dice_lost
- if !(asked_inn and asked_cook and (asked_dog or !heard_dog) and !(asked_dog and asked_brother and !siblings)): Talk with Hjalmar Toft. -> hjalmar
- if has_room: Go up to your room. -> room
- if !has_room: [4 Copper Bits] Take a room for 24 hours. -> rent
- Go through to the stable. -> stable
- Go back out into the alley. -> street_from_inn

# have_plate
There's a row of plates on the hearth for people who've come down off the wall, and one of them is yours. The pork's so hot that you have to move it around your mouth. Two people shuffle along to let you get closer to the fire.

[b][Meal Eaten: No Longer Hungry][/b]
unset plate
-> inn_menu

# pork
? !had_pork: Hjalmar tips it straight out of the pan onto your plate. The pork is crisp around the edges, and the onions have gone brown and sweet. He waits until you've got your mouth full. "Well?" You can't say anything, so you nod. "It needed more salt," he says, and he goes back to the fire.
? had_pork: The pork is crisp and the onions are sweet, and you wipe up what's left on the plate with a piece of bread.

[b][Meal Eaten: +2 Temporary HP | Fried Pork and Onions (+1 CON for 4 Hours)][/b]
set had_pork
-> inn_menu

# ale
The ale is brown, and it tastes a little of smoke. By the time you've got to the bottom of it, two people have told you what's wrong with the way you sit.

[b][Ale Drunk: +1 CHA for 4 Hours][/b]
-> inn_menu

# dice_won
? !dice_seen: They make room for you on the bench. "It's four coppers," says a man with flour on his sleeves, and he hands you the cup. "And don't blow on the dice. Nobody wants your spit."

? !dice_seen: You roll a pair of sixes, and he stares at them. "Did you blow on them?"

? !dice_seen: "I didn't need to," you say.
? dice_seen: It takes a few throws, and then the dice start going your way. The man with flour on his sleeves pushes the coins across the table to you.

[b][🎲 Dice Wager Won: +8 Copper Bits][/b]
set dice_seen
-> inn_menu

# dice_lost
? !dice_seen: They make room for you on the bench. "It's four coppers," says a man with flour on his sleeves, and he hands you the cup. "And don't blow on the dice. Nobody wants your spit."

? !dice_seen: You roll a pair of ones. Everybody at that end of the table looks at them. "Well, you can blow on them next time," he says.
? dice_seen: Nothing you throw is any good. Somebody else takes the coins, and they all tell you what you did wrong.

[b][🎲 Dice Wager Lost: 4 Copper Bits][/b]
set dice_seen
-> inn_menu

# stable
? (time = pre-dawn or time = night): bg stenmark_village_stable night
? (time != pre-dawn and time != night): bg stenmark_village_stable day
[b]◈ THE LATECOMER INN: STABLE[/b]

? !stable_seen: The stable is through a low door at the back of the inn. It's a long stone room with wooden stalls down the left side and a water trough down the right. At the far end there's a ladder up to the hay, and a big double door.
? stable_seen: There's fresh straw in the stalls, and the trough is full.

? (weather = storm or weather = blizzard): The wind is roaring over the roof, but it's dry in here. Somebody has put two pigs in the end stall until it's over.
? (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): A horse is asleep on its feet in the end stall, and there's a cat asleep on its back.
? (weather != storm and weather != blizzard) and time = morning: A carter is trying to lead his horse out. It won't leave until it's finished its hay, so he's waiting.
? (weather != storm and weather != blizzard) and (time = midday or time = afternoon): A girl is up the ladder, throwing hay down with a fork. She shouts a warning just after some of it lands on you.
? (weather != storm and weather != blizzard) and time = dusk: The stalls are filling up for the night, and a carter is arguing with his horse about which one it gets.

set stable_seen
-> stable_menu

# stable_menu
- if has_horse: Go over to the stalls to check on your horse. -> stable_horse
- if !met_hjalmar and time != morning: Go back inside. -> inn_first
- if !met_hjalmar and time = morning: Go back inside. -> inn_first_am
- if (met_hjalmar and time = morning and !heard_dog): Go back inside. -> inn_breakfast
- if (time = morning and siblings = talk and !told_today and !oath_done and (weather != storm and weather != blizzard)): Go back inside. -> inn_release
- if (time = morning and (siblings = notes and !told_today) and !notes_seen): Go back inside. -> inn_notes
- if met_hjalmar and !(met_hjalmar and time = morning and !heard_dog) and !(time = morning and siblings = talk and !told_today and !oath_done and (weather != storm and weather != blizzard)) and !(time = morning and (siblings = notes and !told_today) and !notes_seen): Go back inside. -> inn
- Go back out into the alley. -> street_from_inn

# stable_horse
(In the game, this opens the stalls, where you can brush, feed and shoe your horse, or pay what you owe.)
-> stable_menu

# hjalmar
You go over to the fire. Hjalmar takes the pan off the heat, so he can hear you properly.

-> hjalmar_ask

# hjalmar_ask
- if !asked_inn: Ask who the latecomer was. -> hj_inn
- if !asked_cook: Tell him how good it smells, and ask who taught him to cook. -> hj_cook
- if heard_dog and !asked_dog: Ask if Lieutenant ever answers him. -> hj_dog
- if (asked_dog and asked_brother and !siblings): Ask if his oath stops him from writing to her. -> hj_write
- Let him get back to his pan. -> hjalmar_bye

# hj_inn
"Who was the latecomer?" you ask.

"Anybody who turns up after dark. We shut the gate at dusk, but we don't leave people outside it. We let them in, and somebody sits up with them until we know who they are." He points at the table with his fork. "They used to do that in this room, with nothing to eat. My grandmother got tired of it, so she brought a pan."

"Most places do it the other way around. They ask the questions first, and then they open the gate."

"Then he's still out there while you're asking."

"That's a good point," you say. "Who's the strangest one you've ever let in?"

"A tax collector. He'd fallen in the bog. He was covered in mud from head to foot, he'd lost both his boots, and he wouldn't tell us who he was."

"Why not?"

"He wanted his supper first. He ate two plates of it. Then he thanked me, and told us he'd come for the taxes."

"I hope you charged him for the supper."

"Twice," says Hjalmar.

set asked_inn
-> hjalmar_next

# hj_cook
"That smells better than anything I've eaten on the road," you say. "Who taught you to cook?"

"A lord did. Well, his cook did. I worked in a big house near Brandreth when I was young."

"That sounds like a good job. Why did you leave it?"

"His silver was going missing. Spoons, and then a dish. He was going to throw one of the maids out for it, but I'd seen his son put the dish under his coat. So I told him."

"Please tell me you waited until he was alone."

"No, it was at dinner. I was bringing in the goose, and he asked if anybody knew where his dish was." Hjalmar shrugs. "I did."

"In front of all his guests? What did he do?"

"He called me a liar. I was out on the road before they'd finished the goose."

"And the maid?"

"She stayed. He couldn't throw her out after that. Twenty people had heard me."

"Then it was worth it," you say.

"It was." He turns the pork over. "I miss that kitchen, though."

set asked_cook
-> hjalmar_next

# hj_dog
? !met_borghild: "Does Lieutenant ever answer you?" you ask. "Because somebody else is eating his breakfast."
? met_borghild: "Does Lieutenant ever answer you?" you ask. "Because your sister's eating his breakfast."

? time = morning: Hjalmar looks down the table. His sister's at the far end, listening to somebody complain. He puts the pan down.
? time != morning: Hjalmar puts the pan down.

? !met_borghild: "That's my sister, Borghild. She's the Overseer." He sees the look on your face. "We had the same mother. She was married twice."
? met_borghild: "It's hers," says Hjalmar. "He gets what she leaves."

"Then why not just talk to her?"

"I can't. I swore I wouldn't. She wanted to join the Red Wardens, and I thought she'd get killed. So I took her out to the Oath Stone and put my hand on it. I swore I'd never say another word to her if she went."

"And she went anyway."

"The next morning." He wipes his hands on his apron, and goes on wiping them. "Then she came home on leave, and I'd made her some soup. I couldn't tell her it was ready. So I told the dog."

"That dog?"

"No, this is my third. The first one was called Recruit. She kept getting promoted, so I kept changing the name."

"You sound sorry you ever swore it."

"I was sorry in about a week."

"You were young, and you were angry," you say. "People take back worse than that all the time."

"Not here. Not if you swore it on the stone. Only the person you swore it to can let you off, and that's her. She'd have to put her hand on the stone and say so."

"Does she know you want her to?"

"I can't say a word to her, can I?" He looks at the people along the table. "And I've never told any of them. They're proud of me for sticking to it. They bring their children in to look at me. If I said I was sorry, they'd all go tell her she has to let me off. I don't want her doing it because she has to."

"So why tell me?"

"You asked," says Hjalmar. "Nobody else ever has."

set asked_dog
-> hjalmar_next

# hj_write
"You swore not to say another word to her," you say. "Did you swear not to write one?"

Hjalmar opens his mouth to tell you why you're wrong. Nothing comes out.

"No," he says.

"Can she read?"

"She reads what the Baron sends her." He looks at the dog, and then at the pan. "That's nearly cheating."

"Nearly."

"I haven't written anything except a bill in years. What would I say?"

"Tell her you're sorry. You've had it ready long enough."

"I could do that," he says. "Then I could tell her about her roof. She keeps saying it doesn't leak." He picks up the pan, puts it down again, and goes to look for a pencil. When he comes back, he's got it behind his ear.

set siblings = notes
set told_today
-> hjalmar_next

# hjalmar_next
? (asked_inn and asked_cook and (asked_dog or !heard_dog) and !(asked_dog and asked_brother and !siblings)): "Move," says Hjalmar. The onions are starting to burn.

- if !asked_inn: Ask who the latecomer was. -> hj_inn
- if !asked_cook: Tell him how good it smells, and ask who taught him to cook. -> hj_cook
- if heard_dog and !asked_dog: Ask if Lieutenant ever answers him. -> hj_dog
- if (asked_dog and asked_brother and !siblings): Ask if his oath stops him from writing to her. -> hj_write
- if !(asked_inn and asked_cook and (asked_dog or !heard_dog) and !(asked_dog and asked_brother and !siblings)): Let him get back to his pan. -> hjalmar_bye

-> inn_menu

# hjalmar_bye
You let him get back to it. He puts the pan on the fire again, and it starts to spit.
-> inn_menu

# inn_release
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE LATECOMER INN[/b]

Hjalmar puts a plate down in front of an empty place. "Lieutenant, your breakfast's getting cold," he says.

Borghild comes in, but she doesn't sit down. "It can wait," she says. "Get your coat, Hjalmar. We're going out to the stone."

Everybody at the table stops eating. Hjalmar is still holding the pan. Somebody takes it off him, and somebody else hands him his coat.

=== Go out to the Oath Stone with them… -> release_stone

# release_stone
? (time = pre-dawn or time = night): bg thursby night
? (time != pre-dawn and time != night): bg thursby day
[b]◈ THE OATH STONE[/b]

The whole inn has followed them out, and more people are coming out of their houses to see what's going on. They stop at the edge of the paving, and you stop with them. Borghild and Hjalmar walk the rest of the way on their own.

Borghild puts her left hand in the hollow, and Hjalmar lays his flat on the rock beside it.

"You swore you'd never say another word to me if I went," she says. It isn't the voice she uses in her hall. This one carries all the way to the gate. "I went, and you kept your word. I'm letting you off it."

She takes her hand away. Hjalmar opens his mouth, and shuts it again. He's had half his life to think of something, and everybody in Thursby is waiting to hear what it is.

"You look terrible," he tells her.

Borghild laughs so hard that she has to lean on the stone. When she stops, they're both crying.

"Come sit down," says Hjalmar. "You can have the warm end."

He gives her his arm, and they walk back past you. She doesn't say anything, but she puts her hand on your shoulder and leaves it there for a moment.

set oath_done

- Go back to the Latecomer Inn with them. -> inn_after_oath
- Leave them to their breakfast. -> street_from_stone

# inn_after_oath
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE LATECOMER INN[/b]

Lieutenant is standing on the bench with his front feet on the table, and Borghild's plate is empty.

"I did tell him it was getting cold," says Hjalmar. He sits his sister down at the warm end and fills her another plate. Then he fills one for you, and it's the biggest one on the table. "You talk too much," he tells you.
-> inn_menu

# inn_notes
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE LATECOMER INN[/b]

Borghild has her breakfast in front of her, and a page with writing on both sides of it. The dog is asleep beside the fire. Nobody has told him about breakfast.

"It says here that my roof leaks," she tells the table. "It doesn't."

Hjalmar writes something on a scrap of paper. It goes down the table from hand to hand, and everybody reads it on the way.

"Well, of course it leaks when it rains," says Borghild.

There's another page beside her plate, folded up small. Somebody asks her what that one says. "It says he's sorry," she tells them, and she puts it in her pocket.

He's already writing the next one. He looks up, and he sees you. He points the pencil at you, and then at the empty place at the warm end.

set notes_seen
-> inn_menu

# rent
You pay Hjalmar four copper bits. "Up the stairs, on the left," he says. "The bed sags, so don't bother trying to sleep on the edge. You'll only end up in the middle."

set has_room
-> room

# room
? (time = pre-dawn or time = night): bg stenmark_town_inn_room night
? (time != pre-dawn and time != night): bg stenmark_town_inn_room day
[b]◈ YOUR ROOM: THE LATECOMER INN[/b]

? !ts_room_seen: Your room is up under the roof. There's a big wooden bed with a fur on it, a chest, a stool, and a washstand with a jug and a clean towel. You sit down on the bed, and the middle of it sinks almost to the floor.
? ts_room_seen: Somebody has shaken out the fur and filled the jug on the washstand. The bed still sags.

? (weather = storm or weather = blizzard): The whole wall is creaking outside in the wind, and so is the bed.
? weather = rain: Rain is drumming on the slates, right over your head.
? weather = fog: There's nothing outside the window except fog.
? (weather = sleet or weather = snow): There's ice on the inside of the window.
? (time = pre-dawn or time = night) and (weather = clear or weather = overcast): Now and then somebody walks past outside, along the top of the wall. They're almost level with your window, and they try to be quiet about it.
? time = dusk and (weather = clear or weather = overcast): Out of the window you can see torches being lit, one after another, all the way around the wall.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast): The window looks out over the roofs to the Oath Stone.

set ts_room_seen
-> room_menu

# room_menu
- Train in your room. -> train
- if time = night: Sleep. [~8 Hours] -> sleep_night
- if time = pre-dawn: Sleep. [~8 Hours] -> sleep_pre-dawn
- if time = morning: Sleep. [~8 Hours] -> sleep_morning
- if time = midday: Sleep. [~8 Hours] -> sleep_midday
- if time = afternoon: Sleep. [~8 Hours] -> sleep_afternoon
- if time = dusk: Sleep. [~8 Hours] -> sleep_dusk
- Wash at the basin. [~10 min] -> wash
- if !met_hjalmar and time != morning: Go back downstairs. -> inn_first
- if !met_hjalmar and time = morning: Go back downstairs. -> inn_first_am
- if (met_hjalmar and time = morning and !heard_dog): Go back downstairs. -> inn_breakfast
- if (time = morning and siblings = talk and !told_today and !oath_done and (weather != storm and weather != blizzard)): Go back downstairs. -> inn_release
- if (time = morning and (siblings = notes and !told_today) and !notes_seen): Go back downstairs. -> inn_notes
- if met_hjalmar and !(met_hjalmar and time = morning and !heard_dog) and !(time = morning and siblings = talk and !told_today and !oath_done and (weather != storm and weather != blizzard)) and !(time = morning and (siblings = notes and !told_today) and !notes_seen): Go back downstairs. -> inn

# train
(In the game, this opens training.)
-> room_menu

# sleep_night
You blow out the candle, get in under the fur, and roll straight into the middle. You try to climb out once. Then you find out how comfortable it is.

set time = morning
unset market_day
unset told_today
unset watch_today
When you wake up, there's a pan spitting downstairs, and you can smell it from here.

-> room_menu

# sleep_pre-dawn
You close the shutters, get in under the fur, and roll into the middle. People are starting to get up downstairs, and you're asleep before they've finished.

set time = midday
unset market_day
unset told_today
unset watch_today
When you wake up, two people downstairs are arguing about a ladder.

-> room_menu

# sleep_morning
? (weather != storm and weather != blizzard): You close the shutters, get in under the fur, and roll into the middle. Somebody is sawing wood outside, and you fall asleep to the sound of it.
? (weather = storm or weather = blizzard): You close the shutters, get in under the fur, and roll into the middle. The wind is howling outside, and you fall asleep to the sound of it.

set time = afternoon
unset market_day
unset told_today
unset watch_today
When you wake up, the room is warm, and somebody downstairs is chopping something.

-> room_menu

# sleep_midday
? (weather != storm and weather != blizzard): You close the shutters, get in under the fur, and roll into the middle. Somebody is sawing wood outside, and you fall asleep to the sound of it.
? (weather = storm or weather = blizzard): You close the shutters, get in under the fur, and roll into the middle. The wind is howling outside, and you fall asleep to the sound of it.

set time = dusk
unset market_day
unset told_today
unset watch_today
When you wake up, people are pulling their boots on downstairs, ready to go up on the wall.

-> room_menu

# sleep_afternoon
? (weather != storm and weather != blizzard): You close the shutters, get in under the fur, and roll into the middle. Somebody is sawing wood outside, and you fall asleep to the sound of it.
? (weather = storm or weather = blizzard): You close the shutters, get in under the fur, and roll into the middle. The wind is howling outside, and you fall asleep to the sound of it.

set time = night
unset market_day
unset told_today
unset watch_today
When you wake up it's dark, and there's torchlight around the edges of the shutters.

-> room_menu

# sleep_dusk
You blow out the candle, get in under the fur, and roll straight into the middle. You try to climb out once. Then you find out how comfortable it is.

set time = pre-dawn
unset market_day
unset told_today
unset watch_today
When you wake up it's still dark, and somebody's yawning on the stairs.

-> room_menu

# wash
The water in the jug is hot, and it smells very slightly of onions. You take your time over it.

[b][🧼 Washed Up: Hygiene Restored to Clean][/b]

-> room_menu

# market
? (time = pre-dawn or time = night): bg thursby night
? (time != pre-dawn and time != night): bg thursby day
[b]◈ THURSBY MARKET[/b]

? !ts_market_seen: Thursby Market is at the near end of the old paving. The floor's so smooth and flat that people have put their goods straight down on it, and they sit behind them on short pieces of log.

? !ts_market_seen: Planks and beams are stacked along one whole side, higher than your head. After those come sides of pork, hides, a few furs, and sacks of charcoal that nobody wants to sit next to.
? ts_market_seen: The goods are laid out on the smooth old floor, beside the big stacks of planks and beams.

? weather = rain: It's raining, and sheets of canvas have been stretched between the stacks of planks. Everybody is trying to stand under the same one.
? weather = sleet: Sleet is coming down, and the paving is slippery enough that people are holding on to each other.
? weather = snow: It's snowing, and the smallest children have been given brushes and told to keep the floor clear.
? weather = fog: The fog is so thick that the far end of the paving has gone.
? time = dusk and weather = clear: The sun has gone down behind the wall, and people are in a hurry to be finished.
? (time = morning or time = midday or time = afternoon) and weather = clear and season = winter: The sun is out, and there's frost on the paving wherever it hasn't reached.
? (time = morning or time = midday or time = afternoon) and weather = clear and season != winter: The sun is out, and the planks smell of it.
? weather = overcast: The sky is flat and grey over the paving.

? (weather = clear or weather = overcast) and ground = sodden: There's a line of muddy boots along the edge of the paving, and people are walking around in their socks.
? (weather = clear or weather = overcast) and ground = wet: The paving is still wet, and it shines.

? !ts_market_seen: You stop in front of the pork. "How fresh is it?" you ask.

? !ts_market_seen: The half-orc woman behind it starts to answer, and then she looks over her shoulder at the Oath Stone. "Yesterday," she says. "Yesterday morning. Early."

? !ts_market_seen: "That was more than I asked for."

? !ts_market_seen: "I don't like to say too much with that thing listening." She cuts a slice off a smoked piece and holds it out to you on the knife. "This one's good, though. I'd put my hand on the stone for this one."
? ts_market_seen and time = dusk: The sellers are packing up, and swapping what they haven't sold with each other.
? ts_market_seen and market_day and time != dusk: There's hardly any floor left to walk on. Buyers are going along the stacks of planks, knocking on them and listening.
? ts_market_seen and !market_day and time != dusk and (v = 1 or v = 4): A man is telling a customer that she doesn't want this plank. She wants that one, and it's cheaper.
? ts_market_seen and !market_day and time != dusk and (v = 2 or v = 5): Somebody has asked what's wrong with a fur, and the man who's selling it is telling them. It's a long list.
? ts_market_seen and !market_day and time != dusk and (v = 3 or v = 6): Two girls are playing a game on the paving, and you're not allowed to step on the cracks. Some of the customers have joined in.

set ts_market_seen

- ⚖ Settle up with the sellers. -> market_settle
- Go back across the paving. -> street_from_market

# market_settle
(In the game, the trade panel is open beside this page. Pick what happened.)

- You bought something. -> mk_bought
- You sold something. -> mk_sold
- You did both. -> mk_both
- You didn't trade anything. -> mk_none
- You couldn't afford it. -> mk_short

# mk_bought
You go around the sellers and pay for what you picked out. They count your money in front of you, and tell you if you've got it wrong.
=== Return to the market… -> market

# mk_sold
You put your goods down on the paving, and people come over and tell you what they think of them. Then they buy them.
=== Return to the market… -> market

# mk_both
You go around the sellers, handing over what you brought and paying for what you picked out.
=== Return to the market… -> market

# mk_none
You haven't picked anything out. Somebody asks you if you're buying or just looking, and they seem happy enough with the answer.
=== Return to the market… -> market

# mk_short
You count your money, and there isn't enough of it. The seller, who's been counting it with you, had already noticed.
=== Return to the market… -> market

# market_shut
? (time = pre-dawn or time = night): bg thursby night
? (time != pre-dawn and time != night): bg thursby day
[b]◈ THURSBY MARKET[/b]

? (weather = storm or weather = blizzard): Nobody is selling anything in this. The planks have been roped down, and everything else has been carried indoors.
? (weather != storm and weather != blizzard): The sellers have gone home. They've left the planks where they are. Everybody in Thursby knows whose they are.

-> street_menu

# stone
? (time = pre-dawn or time = night): bg thursby night
? (time != pre-dawn and time != night): bg thursby day
[b]◈ THE OATH STONE[/b]

? !ts_stone_seen: The Oath Stone stands on its own at the far end of the paving, more than twice as tall as you are. It leans a little to one side, and there isn't a mark on it. Nobody has ever carved it, or even squared off the corners. The paving stops short of it all the way around, so you have to step down onto bare ground to reach it.

? !ts_stone_seen: At about the height of your chest there's a hollow in the rock, as big as a hand and as smooth as glass.
? ts_stone_seen: You step down off the paving, onto the bare ground around the Oath Stone. It leans over you a little.

? weather = rain: Rain is running down the rock and dripping out of the hollow.
? weather = sleet: Sleet is sticking to one side of the rock, and the other side is bare.
? weather = snow: There's snow on the top of the stone, but none in the hollow.
? weather = fog: The top half of the stone has disappeared in the fog.
? (time = pre-dawn or time = night) and (weather = clear or weather = overcast): The light from the torches doesn't reach down here, and the stone is only a tall black shape.
? time = dusk and (weather = clear or weather = overcast): The light's going, and the stone looks taller than it did.
? (time = morning or time = midday or time = afternoon) and weather = clear: The stone's shadow lies across the paving.
? (time = morning or time = midday or time = afternoon) and weather = overcast: The stone is the same grey as the sky.

? ((time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and !market_day and v = 6): The wedding has just finished. The families are all trying to kiss somebody, and the bride's grandmother kisses you by mistake.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and !((time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and !market_day and v = 6) and (v = 1 or v = 3 or v = 5): Two men are standing here, settling something about a fence. They've each got a hand on the stone, and they're not looking at each other.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and !((time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and !market_day and v = 6) and (v = 2 or v = 4 or v = 6): There's nobody else at this end of the paving.
? !((time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast)): You've got this end of the paving to yourself.

set ts_stone_seen
-> stone_menu

# stone_menu
- Put your hand on the stone. -> stone_hand
- Go back across the paving. -> street_from_stone

# stone_hand
? !touched_stone: You put your right hand in the hollow, and it doesn't fit. The place for the thumb is on the wrong side. So you try the left one, and it slides in as if it had been made for you.
? touched_stone: You put your left hand in the hollow, and it fits, the same as it did before.

? !touched_stone and asked_dog: So this is where Hjalmar stood. You haven't sworn to anything, but you're careful not to say a word until you've taken your hand away.
? !touched_stone and !asked_dog: You haven't sworn to anything. All the same, you're careful not to say a word until you've taken your hand away.

set touched_stone
-> stone_menu

# stone_shut
? (time = pre-dawn or time = night): bg thursby night
? (time != pre-dawn and time != night): bg thursby day
[b]◈ THE OATH STONE[/b]

You get about halfway across the paving. There's nothing out here to stop the wind, and it turns you around and sends you back.

-> street_menu

# hall_in
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

? !ts_hall_seen: The Overseer's Hall is one stone room with a fireplace, a table and some chairs. An iron-bound chest stands against the back wall, near a black board with names painted on it, and the notice board is beside the window. A sheet of paper covers most of the table. It's ruled into squares, and there's a name in every one of them.
? ts_hall_seen: The fire is lit in the stone room, and the big sheet of paper is spread out on the table.

? (weather = storm or weather = blizzard): The wind is shaking the window.
? weather = rain: Rain is running down the window.
? weather = sleet: Sleet is hitting the window.
? weather = snow: Snow has piled up along the bottom of the window.
? weather = fog: There's nothing to see in the window except fog.
? (weather = clear or weather = overcast) and ground != dry: There's mud on the floor from the door to the table.

? met_borghild and (siblings = notes and !told_today) and (v = 1 or v = 3 or v = 5): Borghild is reading a note, and she's smiling at it. She folds it up when she sees you, but she doesn't put it away.
? met_borghild and !(siblings = notes and !told_today) and (v = 1 or v = 3 or v = 5): Borghild is ruling lines on a clean sheet for next month. She points you to a chair with her pencil.
? met_borghild and (v = 2 or v = 4 or v = 6): A girl is asking Borghild if she can have her turn on the same night as her friends. Borghild listens to all of it, and then she moves the friends.
? met_borghild and asked_house and (oath_done or (siblings = notes and !told_today)): There's a blue jug on the corner of the table, with two cups beside it.

? !met_borghild and !heard_dog: A half-orc woman is sitting behind the table, with her left leg stretched out on a second chair. She's in her late fifties or so, broad and upright, with cropped grey hair and a chip out of one tusk.
? !met_borghild and heard_dog: The woman who ate the dog's breakfast is sitting behind the table, with her left leg stretched out on a second chair. Up close, you can see that there's a chip out of one of her tusks.

? !met_borghild: "Come in," she says. "Take your time." She talks so quietly that you have to go right up to the table to hear the rest of it. "I'm not going anywhere."

? !met_borghild and !heard_dog: "You look comfortable," you say.

? !met_borghild and !heard_dog: "It took me years to get the angle right." She shifts her leg an inch to the left. "I'm Borghild Toft. I'm the Overseer."

? !met_borghild and heard_dog: "I saw you at the inn," you say. "You ate the dog's breakfast."

? !met_borghild and heard_dog: "Every morning. He's never complained." She holds out her hand to you. "I'm Borghild Toft. I'm the Overseer."

? !met_borghild and !met_hjalmar: "${name}."

? !met_borghild and met_hjalmar and !asked_dog: "${name}. Toft? Like the innkeeper?"

? !met_borghild and met_hjalmar and !asked_dog: "He's my brother." She waits while you look at her tusks. "We had the same mother."

? !met_borghild and asked_dog: "${name}," you say. "Your brother told me about you."

? !met_borghild and asked_dog: "Did he? He hasn't told me about you."

? !met_borghild and has_insignia: She asks if you're here for work, and you show her your Insignia. "That's all I need to see," she says. "The jobs are on the board."
? !met_borghild and !has_insignia: "The jobs are on the board, but you'll need a Contractor's Insignia for them," she says. "I can't sell you one here. They have them at the Muster Hall in Black Pike."

set ts_hall_seen
set met_borghild
-> hall_menu_in

# hall_menu_in
- Read the notice board beside the window. -> board
- if !(asked_turns and asked_house and (asked_brother or !heard_dog) and !(asked_dog and asked_brother and !siblings)): Talk with Borghild Toft. -> borghild
- Go back out to the paving. -> street_from_hall

# hall_empty
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

? !ts_hall_seen: The door isn't locked. The Overseer's Hall is one stone room with a fireplace, a table and some chairs. An iron-bound chest stands against the back wall, near a black board with names painted on it, and the notice board is beside the window. A sheet of paper covers most of the table. It's ruled into squares, and there's a name in every one of them.
? ts_hall_seen: The door isn't locked, and there's nobody in the stone room. The big sheet of paper has a candlestick standing on each corner to hold it flat.

? (weather = storm or weather = blizzard): The wind is shaking the window.
? weather = rain: Rain is running down the window.
? weather = sleet: Sleet is hitting the window.
? weather = snow: Snow has piled up along the bottom of the window.
? weather = fog: There's nothing to see in the window except fog.
? (weather = clear or weather = overcast) and ground != dry: There's mud on the floor from the door to the table.

? time = morning: The chair behind the table has been pushed back. Somebody has written *Breakfast* across the top of the sheet, with an arrow pointing in the direction of the inn.
? (time = pre-dawn or time = night): The fire has been covered over for the night.

set ts_hall_seen
-> hall_menu_empty

# hall_menu_empty
- Read the notice board beside the window. -> board
- Go back out to the paving. -> street_from_hall

# board
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL: NOTICE BOARD[/b]

The jobs have been put up with the longest nails you've ever seen in a notice board. Some of them have had remarks added at the bottom, in different handwriting. *Not enough money*, says one. *He never pays on time*, says another, and under that, *Yes I do*. The rewards for runaways are off to one side, and nobody has written anything on those.

? !has_insignia: A card at the top says that you need a Contractor's Insignia, and that it's no good asking.

(In the game, the jobs are listed here.)

=== if (time = midday or time = afternoon or time = dusk): Step away from the board… -> board_back_in
=== if !(time = midday or time = afternoon or time = dusk): Step away from the board… -> board_back_empty

# board_back_in
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

You step away from the board. Borghild is moving somebody's name from one square to another.
-> hall_menu_in

# board_back_empty
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

You step away from the board. There's still nobody here.
-> hall_menu_empty

# borghild
Borghild takes her leg off the second chair and pushes it out from the table for you to sit on.

-> borghild_ask

# borghild_ask
- if !asked_turns: Ask if the whole village is on that sheet. -> bo_turns
- if !asked_house: Ask if she ever gets any sleep. -> bo_house
- if heard_dog and !asked_brother and !asked_dog: Ask why her brother only talks to her through the dog. -> bo_brother
- if heard_dog and !asked_brother and asked_dog: Ask for her side of the oath. -> bo_brother
- if (asked_dog and asked_brother and !siblings): Tell her that Hjalmar wants to be let off his oath. -> bo_tell
- Leave her to it. -> borghild_bye

# bo_turns
"Is that every name in the village?" you ask.

"Everyone over fourteen. We all take a turn on the wall." She runs her pencil down one side of the sheet. "I try not to put husbands and wives on together. They argue, and then nobody's watching."

"What happens if somebody misses one?"

"Nobody does. A man slept through his once. He went to every house in the village the next day and said he was sorry. I never told him to."

"I saw the empty ground outside the wall, on the east side," you say. "Is that why?"

"Yes." She puts the pencil down. "There were twenty more houses there. One night, in the winter, something came out of the Weald and broke through the old wall. It was dark, and there was smoke everywhere. If you ask four people what they saw, you'll hear four different things. By the time it got light, it was gone. So were the houses, and most of the people in them. We built the new wall closer in."

"I'm sorry," you say. "Were you here?"

"I was on the wall at Fenward. That's seven miles from here. I could see the fire." She's talking even more quietly than before. "I asked to go, and the captain said no. He was right. If it was coming our way next, he needed everybody he had. So I stood there and watched it until morning."

? met_hjalmar: "With your own brother down here."
? !met_hjalmar: "Did you have family down here?"

? met_hjalmar and !heard_dog: "It was two days before I found out that he was all right."
? !met_hjalmar: "My brother. It was two days before I found out that he was all right."
? heard_dog: "It was two days before I heard. Then a cart came through, and the driver asked for me. He had a message from the innkeeper at Thursby, and he thought he'd got it wrong." She smiles a little. "It was, 'Tell the dog we're all right.'"

You don't say anything for a moment, and neither does she.

"The old Overseer died that night, so the Baron gave me his job," says Borghild. "I've never had to explain to anyone why we need a watch."

set asked_turns
-> borghild_next

# bo_house
"You're on that list more than anybody," you say. "Don't you sleep?"

"Not in my house. It's too quiet."

"I've paid extra for quiet."

"I lived in a fort from the day I signed up. There was always somebody snoring. Now I've got a whole house, and nobody in it except me. I lie there listening, and I can't hear anybody." She taps one of her squares. "I like it better up on the wall. There's always somebody to sit with."

"What have you done with the place?"

"I bought a jug." She thinks about it. "It's blue. I saw it in the market and I liked it. It's the first thing I've ever had that the army didn't give me."

"It's a start. What's in it?"

"Nothing. I don't know what people put in them."

"Flowers," you say. "Or ale, if somebody's coming over."

"Nobody comes over."

"Have you asked anybody?"

Borghild looks at you, and then at the list, and all the names on it. "No," she says. "I just give them a time and tell them where to stand."

set asked_house
-> borghild_next

# bo_brother
? !asked_dog: "Why does your brother only talk to you through the dog?" you ask.
? asked_dog: "Hjalmar told me about the oath," you say. "I'd like to hear your side."

? !asked_dog: "He swore at the Oath Stone that he'd never say another word to me if I joined the Red Wardens. I joined." Borghild moves her leg to a better place. "I thought he'd be over it by the time I came home on leave. I came in through the door, and he looked right at me. Then he told the dog there was soup."
? asked_dog: "I thought he'd be over it by the time I came home on leave. I came in through the door, and he looked right at me. Then he told the dog there was soup." Borghild moves her leg to a better place.

"What did you do?"

"I was hungry. I ate the soup."

"I think I'd have thrown it at him."

"I nearly did. But I'd come a long way, and he'd put dumplings in it. He knows I like them." She turns the pencil over. "So I sat there and told him everything I'd been doing. He stood with his back to me and stirred the pot. He's done that every time, all these years. He's never missed a word of it."

? asked_dog: "He says you're the only person who can let him off it."
? !asked_dog: "Can't you just tell him to stop?"

? asked_dog: "I am. If he wanted me to, he'd have found a way to ask."
? !asked_dog: "I could let him off it. I'm the only one who can, because it was sworn to me. If he wanted me to, he'd have found a way to ask."

"Maybe he doesn't know how."

"Maybe. Or maybe I let him off, and he still doesn't have anything to say to me." Borghild picks up her ruler. "At least he talks to the dog."

set asked_brother
-> borghild_next

# bo_tell
"He wants you to let him off it," you say. "He told me so."

Borghild has stopped moving. "He said that?"

"He was sorry after a week. He can't ask you himself, and he won't tell anybody else here. He thinks they'd make you do it."

"They would," she says. "A week?"

"About a week."

"I've been talking to the back of that man's head since I was twenty." She puts one hand over her eyes. It takes you a moment to see that she's laughing. "A week! He could've sent the dog."

"What are you going to do?"

"I'm going to work out what to say. It has to be done right." She takes her hand away, and she wipes her eyes with the back of it. "Come have breakfast at the inn one morning. You should be there for it."

set siblings = talk
set told_today
-> borghild_next

# borghild_next
? (asked_turns and asked_house and (asked_brother or !heard_dog) and !(asked_dog and asked_brother and !siblings)): Borghild looks at the window, and then at the sheet of paper, and she picks up her pencil. You give her back the second chair, and she puts her leg up on it.

- if !asked_turns: Ask if the whole village is on that sheet. -> bo_turns
- if !asked_house: Ask if she ever gets any sleep. -> bo_house
- if heard_dog and !asked_brother and !asked_dog: Ask why her brother only talks to her through the dog. -> bo_brother
- if heard_dog and !asked_brother and asked_dog: Ask for her side of the oath. -> bo_brother
- if (asked_dog and asked_brother and !siblings): Tell her that Hjalmar wants to be let off his oath. -> bo_tell
- if !(asked_turns and asked_house and (asked_brother or !heard_dog) and !(asked_dog and asked_brother and !siblings)): Leave her to it. -> borghild_bye

-> hall_menu_in

# borghild_bye
You get up, and Borghild puts her leg back on the chair.
-> hall_menu_in

# wall
bg thursby_wall
[b]◈ THE WALL[/b]

? !ts_wall_seen: You climb the ladder beside the inn and ask the people at the top if they could use another pair of eyes. A half-orc man in a wool hat looks at you, and then he gives you a spear and a bell. "If you see something, ring that," he says. "Don't go down there to look."

? !ts_wall_seen: There's a roofed walkway along the inside of the wall, just wide enough for two. You follow it around to the east side. The empty plots are right below you. There are still doorsteps out there, in rows, and a gate with no fence on either side of it. Past that is the Weald.
? ts_wall_seen: You climb the ladder and take a spear and a bell, and somebody sends you around to the east side again, above the empty plots.

? weather = clear: The sky is clear, and you can see the tops of the trees against the stars. Far off to the east there's one small light, which is the fort at Fenward.
? weather = overcast: There are no stars, and the trees are one long black line. Far off to the east there's one small light, which is the fort at Fenward.
? weather = fog: The fog has hidden the trees, so you listen for them instead.
? weather = rain: It rains the whole time, and the roof over the walkway drips down the back of your neck.
? weather = sleet: The sleet blows in under the roof from the east, and the east is where you have to look.
? weather = snow: The snow blows in under the roof and settles on your shoulders. You shake it off, and it settles again.

? time = night and (v = 1 or v = 4): You share your piece of wall with a tall girl who's only just old enough to be up here. She talks for the whole hour, so that she won't fall asleep. You find out a lot about her aunt.
? time = night and (v = 2 or v = 5): You share your piece of wall with an old man. He tells you who used to live in the twenty houses, one after another, and what they were like. He doesn't leave anybody out.
? time = night and (v = 3 or v = 6): You share your piece of wall with the man in the wool hat. He doesn't say one word for the whole hour, but he cuts his apple in half and gives you the bigger piece.
? time = pre-dawn and met_borghild: Borghild is up here, walking back and forth to loosen her knee. After a while she comes and leans on the wall next to you. She's easy to be quiet with.
? time = pre-dawn and !met_borghild and !heard_dog: A half-orc woman with cropped grey hair is up here, walking back and forth to loosen her knee. After a while she comes and leans on the wall next to you. She doesn't say much, and she doesn't seem to need you to.
? time = pre-dawn and !met_borghild and heard_dog: The woman who eats the dog's breakfast is up here, walking back and forth to loosen her knee. After a while she comes and leans on the wall next to you. She doesn't say much, and she doesn't seem to need you to.

Nothing comes out of the Weald. When your hour's up, somebody climbs up to take your place, and tells you that there's a plate for you at the inn.

set ts_wall_seen
set watch_today
set plate

- if !met_hjalmar and time != morning: Go get your plate at the Latecomer Inn. [~5 min] -> inn_first
- if !met_hjalmar and time = morning: Go get your plate at the Latecomer Inn. [~5 min] -> inn_first_am
- if (met_hjalmar and time = morning and !heard_dog): Go get your plate at the Latecomer Inn. [~5 min] -> inn_breakfast
- if (time = morning and siblings = talk and !told_today and !oath_done and (weather != storm and weather != blizzard)): Go get your plate at the Latecomer Inn. [~5 min] -> inn_release
- if (time = morning and (siblings = notes and !told_today) and !notes_seen): Go get your plate at the Latecomer Inn. [~5 min] -> inn_notes
- if met_hjalmar and !(met_hjalmar and time = morning and !heard_dog) and !(time = morning and siblings = talk and !told_today and !oath_done and (weather != storm and weather != blizzard)) and !(time = morning and (siblings = notes and !told_today) and !notes_seen): Go get your plate at the Latecomer Inn. [~5 min] -> inn
- Climb back down to the alley. -> street_from_wall

# wall_shut
bg thursby_wall
[b]◈ THE WALL[/b]

You get as far as the bottom of the ladder. Somebody shouts down that you'll be blown off the wall, and then they'll have to go out and get you.

-> street_menu
```
