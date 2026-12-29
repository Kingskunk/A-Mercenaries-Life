# Hawkrigg: the Whole Village · Playable Draft

Play this from the Story Boards server: `/draft#file=drafts/hawkrigg.md`. The plan is `HAWKRIGG_PLAN.md`.

**What this is.** The first draft of Hawkrigg, 2026-12-28: the lane, the False Alarm Inn, Hawkrigg Market, the Overseer's Hall and the Beacon Tower, with every conversation. Waiting for the designer's review. Nothing here is in the game.

## What to switch in the side panel

| Flag | What it means |
| --- | --- |
| `season` | `autumn`, `winter`, `spring` or `summer` |
| `time` | `pre-dawn`, `morning`, `midday`, `afternoon`, `dusk` or `night` |
| `weather` | `clear`, `overcast`, `fog`, `rain`, `sleet`, `snow`, `storm` or `blizzard` |
| `ground` | `dry`, `wet` or `sodden`: what the last few days of rain left behind |
| `market_day` | On: it's market day, and the market is crowded |
| `v` | `1` to `6`: which of the small street scenes is showing. At `6`, in the daytime and in good weather, the Overseer walks past |
| `has_insignia` | On: he has a Contractor's Insignia |
| `told_today` | On: he talked to Ragna about the wrong names today, so she hasn't done anything about it yet |
| `wed_today` | On: he gave Ragna his advice about Torsten today, so nothing has changed yet |
| Any `_seen`, `met_`, `asked_` or `told_` flag | Turn it off to read the first visit or a talk again |

## Things that only show up sometimes

- **The Overseer moves.** He's in his hall from morning to afternoon. At dusk and at night he's eating at the inn. Before dawn he's asleep.
- **The wrong names, the full way through.** Meet Ragna first. Go back to the inn at dusk or at night, and the Overseer calls her Berta. Ask her about it and tell her it's gone on long enough. Then sleep, or change the hour, and go to the inn at dusk or at night again.
- **The other way through.** Meet Ragna, then tell the Overseer in his hall that her name isn't Berta.
- **Ragna and Torsten.** Give her your advice, then come back on another night.
- **The view.** It changes with the hour and the weather, and the tower is shut in a storm.

## What the draft leaves out

- **Clock and money.** Time only moves when you sleep or change it yourself, and everything can be bought. The room doesn't run out after 24 hours.
- **Panels.** Trading, the job list and training are one line each.

```play
let name = Rowan
let known_names = Pike
let stand_ins = market_day

# start
[b]HAWKRIGG · PLAY DRAFT[/b]

The whole village: the lane, the inn, the market, the Overseer's Hall and the old beacon tower. None of it is in the game yet.

- Start on a clear autumn morning, with a Contractor's Insignia. -> quick
- Start at dusk, with the Overseer eating at the inn. -> quick_dusk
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

# quick_dusk
set season = autumn
set time = dusk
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
What time is it? (Changing the hour counts as a new day.)

- Before dawn. -> t_before
- Morning. -> t_morning
- Midday. -> t_midday
- Midday on market day. -> t_market
- Afternoon. Choose clear or overcast skies to see the Overseer outside. -> t_walk
- Dusk. -> t_dusk
- Night. -> t_night

# t_before
set time = pre-dawn
set v = 1
unset market_day
unset told_today
unset wed_today
-> pick_weather

# t_morning
set time = morning
set v = 1
unset market_day
unset told_today
unset wed_today
-> pick_weather

# t_midday
set time = midday
set v = 2
unset market_day
unset told_today
unset wed_today
-> pick_weather

# t_market
set time = midday
set v = 2
set market_day
unset told_today
unset wed_today
-> pick_weather

# t_walk
set time = afternoon
set v = 6
unset market_day
unset told_today
unset wed_today
-> pick_weather

# t_dusk
set time = dusk
set v = 1
unset market_day
unset told_today
unset wed_today
-> pick_weather

# t_night
set time = night
set v = 1
unset market_day
unset told_today
unset wed_today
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
- A storm. The market and the tower are shut. -> w_storm
- A blizzard. The market and the tower are shut. -> w_blizzard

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

=== if in_town: Return to the lane… -> street
- if !in_town: Enter Hawkrigg with a Contractor's Insignia. -> way_insignia
- if !in_town: Enter Hawkrigg without a Contractor's Insignia. -> way_none

# way_insignia
set has_insignia
set in_town
-> arrive

# way_none
unset has_insignia
set in_town
-> arrive

# arrive
[b]◈ HAWKRIGG[/b]

? (weather = storm or weather = blizzard): You come up the last of the road bent nearly double. At the top the wind hits you from the side, and you have to grab hold of a big square stone until you've got your feet under you again.
? (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): You come up onto the ridge in the dark. The road runs out between two rows of big square stones, and you walk into the corner of one of them.
? !hg_arrival_seen and (weather != storm and weather != blizzard) and !(time = pre-dawn or time = night): The last part of the road is so steep that somebody has cut steps into the edge of it. A man with a loaded wagon has stopped halfway up to rest his mules. "Go on ahead!" he calls. "We'll be here a while."
? hg_arrival_seen and (weather != storm and weather != blizzard) and !(time = pre-dawn or time = night): You come up the steep part of the road and out onto the top of the ridge.

set hg_arrival_seen
-> street_layers

# street
[b]◈ HAWKRIGG[/b]

-> street_layers

# street_layers
? !hg_seen: Hawkrigg is one long row of houses along the top of a bare ridge. They're low and built of grey stone, and every front door faces the same way. If you walk around behind them, all you see is blank wall, with hardly a window from one end to the other.

? !hg_seen: The quarry starts a few steps from the front doors. The whole side of the hill has been cut away in steps, each one taller than you are, and a cart track runs back and forth all the way to the bottom.

? !hg_seen: Square blocks of cut stone stand in rows in the yard at the top of the track, and that's where Hawkrigg Market is held. The Overseer's Hall is halfway along the row. The last house is the False Alarm Inn, built against the foot of an old beacon tower that has lost its top.

? hg_seen: The lane runs between the houses and the edge of the quarry, from the stone yard past the Overseer's Hall to the False Alarm Inn. The broken tower stands over the far end.

? weather = blizzard: The snow is going past sideways. You can see the house in front of you, and the one after that is only a dark patch.
? weather = storm: The wind is roaring over the roofs, and the rain comes down on your side of them in sheets.
? weather = rain: Rain is pouring off the edge of the lane and running down the quarry from one step to the next.
? weather = sleet: Sleet is blowing over the rooftops and coming down on the lane from above.
? weather = snow: Snow is falling, and every step of the quarry has a clean white edge.
? weather = fog: The quarry is full of fog, right up to the edge of the lane. It looks solid enough to walk on.
? (time = pre-dawn or time = night) and weather = clear: The stars are out over the quarry, and there's nothing up here to get in the way of them.
? (time = pre-dawn or time = night) and weather = overcast: There are no stars. Past the edge of the lane, everything is black.
? time = dusk and weather = clear: The sky is red behind the houses, and the bottom of the quarry is already dark.
? (time = morning or time = midday or time = afternoon) and weather = clear and season = winter: The sun is out, and it isn't doing anything about the cold. The wind goes straight through your clothes whenever there's a gap between two houses.
? (time = morning or time = midday or time = afternoon) and weather = clear and season != winter: The sun is out, and the cut stone is so bright that you have to look away from it.
? !(time = pre-dawn or time = night) and weather = overcast: The sky is low and grey, and the stone is the same color, so it's hard to tell where the quarry ends.

? ((weather = clear or weather = overcast) or weather = fog) and ground = sodden: There's a brown pool at the bottom of the quarry, and the cart track is thick with mud.
? ((weather = clear or weather = overcast) or weather = fog) and ground = wet: The lane is wet, and there are puddles all along the edge of it.

? (weather = storm or weather = blizzard): There's nobody on the lane, and every shutter is closed.
? (weather != storm and weather != blizzard) and time = pre-dawn: A few people are walking down the cart track with lanterns, one behind the other.
? (weather != storm and weather != blizzard) and time = dusk: The hammering has stopped, and people are coming up the cart track covered in white dust. Most of them are going to the inn.
? (weather != storm and weather != blizzard) and time = night and v = 1: Somebody is playing a pipe behind a closed door. They get to the same hard part every time, and stop, and start again.
? (weather != storm and weather != blizzard) and time = night and v = 2: A cat is walking along the very edge of the quarry. It doesn't look worried.
? (weather != storm and weather != blizzard) and time = night and v = 3: Three men come out of the inn together. They say good night to each other for a long time.
? (weather != storm and weather != blizzard) and time = night and v = 4: A stone comes loose somewhere below you, and you can hear it going down one step after another.
? (weather != storm and weather != blizzard) and time = night and v = 5: A woman is sitting out on her front step in a blanket, looking at the sky. She says good evening to you.
? (weather != storm and weather != blizzard) and time = night and v = 6: A baby is crying in one of the houses, and somebody is walking up and down with it. You can see the light going past the window.
? (time = morning or time = midday or time = afternoon) and (weather = fog or weather = rain or weather = sleet or weather = snow): You can hear hammering down in the quarry, but not as much of it as there would be on a good day. The few people on the lane are hurrying.
? market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast): The stone yard is packed, and there are mules tied up all the way to the Overseer's Hall.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = spring: People have carried their chairs outside, and they're sitting in front of their houses with their faces turned up to the sun.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = summer: Every door on the lane is propped open with a stone. They've got plenty of those.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = autumn: There's firewood stacked under every window, and people are still bringing more.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = winter: Most of the people on the lane are either very old or very young.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 1: Two quarrymen are arguing about whether a block is square. A third one lies down on top of it and starts to eat his lunch.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 2: A wagon loaded with stone is coming up the track, with four people pushing it. One of them is only pretending to.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 3: A woman is beating a rug over the edge of the quarry. Somebody down below is shouting at her, and she beats it harder.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 4: Some children are rolling a cheese rind down the quarry to see how far it goes. They all groan when it stops on the third step.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 5: An old man on his front step tells you what the weather will do tomorrow. The old woman next to him says that it won't.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6 and !met_kaspar and !names_done: A thin man in a neat dark coat is walking along the lane. He goes close to the houses, with one hand on the wall, and people stop talking until he's gone by.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6 and met_kaspar and !names_done: Kaspar is walking along the lane, close to the houses, with one hand on the wall. He says good day to everybody. They nod, and wait for him to go by.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6 and names_done: Kaspar is walking along the lane, close to the houses, with one hand on the wall. He says good day to everybody by name, and one or two of them say it back.

set hg_seen
-> street_menu

# street_menu
- if !((met_ragna and (time = dusk or time = night) and !heard_berta and !told_ragna and !names_done) or (told_ragna and !told_today and (time = dusk or time = night) and !names_done)): [b]The False Alarm Inn[/b]: the last house, under the tower. [~5 min] -> inn
- if (met_ragna and (time = dusk or time = night) and !heard_berta and !told_ragna and !names_done): [b]The False Alarm Inn[/b]: the last house, under the tower. [~5 min] -> inn_berta
- if (told_ragna and !told_today and (time = dusk or time = night) and !names_done): [b]The False Alarm Inn[/b]: the last house, under the tower. [~5 min] -> inn_names
- if !(time = pre-dawn or time = night) and (weather != storm and weather != blizzard): [b]Hawkrigg Market[/b]: in the stone yard. [~5 min] -> market
- if (time = pre-dawn or time = night): [b]Hawkrigg Market[/b] (gone home for the night). -> market_shut
- if !(time = pre-dawn or time = night) and (weather = storm or weather = blizzard): [b]Hawkrigg Market[/b] (cleared by the weather). -> market_shut
- if (time = morning or time = midday or time = afternoon): [b]The Overseer's Hall[/b]: halfway along the row. [~5 min] -> hall_in
- if !(time = morning or time = midday or time = afternoon): [b]The Overseer's Hall[/b]: halfway along the row. [~5 min] -> hall_empty
- if (weather != storm and weather != blizzard): [b]The Beacon Tower[/b]: up the broken stairs. [~15 min] -> tower
- if (weather = storm or weather = blizzard): [b]The Beacon Tower[/b] (too dangerous in this wind). -> tower_shut
- Leave Hawkrigg. -> leave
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
[b]◈ HAWKRIGG[/b]

You go back out to the lane.
-> street_menu

# street_from_market
[b]◈ HAWKRIGG[/b]

You leave the stone yard and walk back to the start of the row.
-> street_menu

# street_from_hall
[b]◈ HAWKRIGG[/b]

You leave the hall and step back out onto the lane.
-> street_menu

# street_from_tower
[b]◈ HAWKRIGG[/b]

You come out at the bottom of the tower, beside the inn.
-> street_menu

# leave
(In the game, this goes to the map.)

- Come back in off the road. -> arrive
- Start again from the beginning. -> start

# inn
[b]◈ THE FALSE ALARM INN[/b]

? !met_ragna: The door opens into a low stone room, with one long table running most of the way to the fire. The whole place smells of ham. Two bowls have been put to one side near the fire, with a plate over each of them.
? met_ragna: The fire is burning at the far end of the low stone room, and the whole place smells of ham.

? (weather = storm or weather = blizzard): Every so often the wind gets into the old tower, and it makes a noise like somebody blowing across the top of a bottle.
? weather = rain: There's a row of wet coats on the hooks by the door, all dripping onto the same bit of floor.
? weather = sleet: Sleet is tapping on the window.
? weather = snow: A broom is leaning by the door, and people are expected to use it on their boots.
? weather = fog: The window is grey from top to bottom.
? (weather = clear or weather = overcast) and ground != dry: The floor by the door has been mopped, and there are new footprints on it already.

? met_ragna and (weather = storm or weather = blizzard) and (time = morning or time = midday or time = afternoon): The quarry has stopped work, and the whole village seems to be in here. The noise is terrific.
? met_ragna and (weather = storm or weather = blizzard) and (time = dusk or time = night) and !names_done: The near end of the table is so full that people are eating standing up, and Ragna is passing bowls over their heads. Nobody has taken any of the empty places at the far end.
? met_ragna and (weather = storm or weather = blizzard) and (time = dusk or time = night) and names_done: There isn't a free place anywhere on the benches, and Ragna is passing bowls over people's heads. A quarryman is squeezed in right next to Kaspar, and he's asking him to pass the bread.
? met_ragna and (weather = storm or weather = blizzard) and time = pre-dawn: People are asleep all along the benches. Ragna is already up, and she puts a finger to her lips, which looks strange on her.
? met_ragna and (weather != storm and weather != blizzard) and time = pre-dawn: Ragna is chopping onions with her good ear turned to the door. The quarry crew are eating their breakfast in a row, half asleep.
? met_ragna and (weather != storm and weather != blizzard) and time = morning: The morning crowd has gone down to the quarry. Ragna is wiping the table, and singing something with only one note in it.
? met_ragna and (weather != storm and weather != blizzard) and time = midday: The benches are full, and everybody is talking at the same time. Ragna is holding three conversations and winning two of them.
? met_ragna and (weather != storm and weather != blizzard) and time = afternoon: It's quiet for once. An old couple are playing cards at the end of the table, and Ragna is telling both of them what to play.
? met_ragna and (weather != storm and weather != blizzard) and time = dusk: The quarry crew are in, white with dust, and Ragna is filling bowls as fast as they can empty them.
? met_ragna and (weather != storm and weather != blizzard) and time = night and (!wed or wed_today): Most people have gone home. Ragna is stacking bowls, and she's talking to somebody in the next room who probably can't hear her.
? met_ragna and (weather != storm and weather != blizzard) and time = night and wed = there and !wed_today: Ragna already has her coat on. A girl is covering the fire for her, so that she can go home to Torsten's house.
? met_ragna and (weather != storm and weather != blizzard) and time = night and wed = here and !wed_today: A man with a grey beard is asleep in the chair beside the fire, with a bit of wool stuffed in each ear. Ragna is stacking the bowls, and for her, she's being quiet about it.
? met_ragna and (weather != storm and weather != blizzard) and time = night and wed = same and !wed_today: Ragna and a man with a grey beard are eating their supper beside the fire, with their elbows touching.

? met_ragna and (time = dusk or time = night) and !names_done and !met_kaspar: The thin man in the dark coat is at the other end of the table, on his own.
? met_ragna and (time = dusk or time = night) and !names_done and met_kaspar and !sat_kaspar: Kaspar is at the other end of the table with a bowl of soup, and there are six empty places between him and the next person.
? met_ragna and (time = dusk or time = night) and !names_done and met_kaspar and sat_kaspar: Kaspar is at the other end of the table, on his own again. He nods to you.
? met_ragna and (weather != storm and weather != blizzard) and (time = dusk or time = night) and names_done: Kaspar is eating his soup halfway down the table. There's one empty place between him and the next person. There used to be six.

? !met_ragna and (time = morning or time = midday or time = afternoon): The table is full of people, and they're all talking. Somebody sees you in the doorway and moves up, and then the whole bench moves up, until there's a space.
? !met_ragna and (time = dusk or time = night): The near end of the table is packed with people, and they're all talking. At the far end, a thin man in a neat dark coat is eating on his own. There are six empty places between him and everybody else.
? !met_ragna and time = pre-dawn: A row of people in work clothes are eating their breakfast at the table. One of them sees you in the doorway and moves up to make a space.

? !met_ragna: "Shut the door, will you? Are you hungry? Of course you are. Look at you!" A short, wide woman comes toward you with a bowl in each hand. She's in her fifties, with a round red face and grey hair pinned up with a wooden spoon.

? !met_ragna: "I haven't said anything yet," you say.

? !met_ragna: "You were about to." She sets the bowls down and steers you around to her right. "There. Talk to me on this side. I can't hear a thing on the other. Did you walk all the way up? You must've. Sit down."

? !met_ragna: "I like it here. Usually I have to do half the talking."

? !met_ragna: She laughs. "I'm Ragna Aune. I run the place. Now, I know everybody in Hawkrigg, so who are you?"

? !met_ragna: "${name}."

? !met_ragna: "Well, ${name}, we've got pea soup with ham, ale, and a bed upstairs if you need one. Just shout if you want anything. And I mean shout."

=== if !met_ragna and !(time = dusk or time = night): Take the place they've made for you… -> inn_met
=== if !met_ragna and (time = dusk or time = night): Squeeze in at the near end of the table… -> inn_met_eve
- if met_ragna: [2 Copper Bits] Buy a bowl of pea soup with ham. [~20 min] [+2 Temp HP, +1 CON for 4h] -> soup
- if met_ragna: [2 Copper Bits] Buy a mug of ale. [~10 min] [+1 CHA for 4h] -> ale
- if met_ragna and !(asked_name and asked_lips and asked_bowls and !((heard_berta or asked_list) and !asked_berta and !names_done)): Talk with Ragna Aune. -> ragna
- if met_ragna and (time = dusk or time = night) and met_kaspar and !sat_kaspar and !names_done: Sit across from Kaspar. [~15 min] -> sit_kaspar
- if met_ragna and has_room: Go up to your room. -> room
- if met_ragna and !has_room: [4 Copper Bits] Take a room for 24 hours. -> rent
- if met_ragna: Go back out to the lane. -> street_from_inn

# inn_met
set met_ragna
[b]◈ THE FALSE ALARM INN[/b]

You sit down. The people on either side of you want to know where you've come from and what the road was like, and one of them passes you the bread before you've ordered anything.
-> inn_menu

# inn_met_eve
set met_ragna
set heard_berta
[b]◈ THE FALSE ALARM INN[/b]

You squeeze in. The people on either side of you want to know where you've come from and what the road was like. Nobody mentions the man at the far end.

He finishes his soup, and Ragna goes down there to take his bowl. "Thank you, Berta," he says. "It was very good."

You look around for somebody called Berta. There isn't anybody else there. Ragna comes back with the bowl, and one of the men next to you is suddenly very interested in his bread.
-> inn_menu

# inn_berta
[b]◈ THE FALSE ALARM INN[/b]

? !met_kaspar: The near end of the table is packed. At the far end, a thin man in a neat dark coat is eating on his own, with six empty places between him and everybody else.
? met_kaspar: The near end of the table is packed. Kaspar is at the far end, eating on his own, with six empty places between him and everybody else.

? !told_kaspar: He finishes his soup, and Ragna goes down there to take his bowl. "Thank you, Berta," he says. "It was very good."
? told_kaspar: He finishes his soup, and Ragna goes down there to take his bowl. "Thank you, Berta," he says. "It was very good." Then he sees you watching, and he looks down at the table.

? !told_kaspar and !asked_list: You look around for somebody called Berta. There isn't anybody else there. Ragna comes back with the bowl, and one of the quarrymen is suddenly very interested in his bread.
? !told_kaspar and asked_list: So that's how it works. Ragna comes back with the bowl, and one of the quarrymen is suddenly very interested in his bread.

set heard_berta
-> inn_menu

# inn_menu
- [2 Copper Bits] Buy a bowl of pea soup with ham. [~20 min] [+2 Temp HP, +1 CON for 4h] -> soup
- [2 Copper Bits] Buy a mug of ale. [~10 min] [+1 CHA for 4h] -> ale
- if !(asked_name and asked_lips and asked_bowls and !((heard_berta or asked_list) and !asked_berta and !names_done)): Talk with Ragna Aune. -> ragna
- if (time = dusk or time = night) and met_kaspar and !sat_kaspar and !names_done: Sit across from Kaspar. [~15 min] -> sit_kaspar
- if has_room: Go up to your room. -> room
- if !has_room: [4 Copper Bits] Take a room for 24 hours. -> rent
- Go back out to the lane. -> street_from_inn

# soup
? !had_soup: It's thick and green, with big pieces of smoked ham in it, and your spoon nearly stands up on its own. Ragna watches you take the first mouthful. "Good? Of course it's good," she says, and she's gone before you can agree with her.
? had_soup: The soup is as thick as ever, and there's a lot of ham in it.

[b][Meal Eaten: +2 Temporary HP | Pea Soup (+1 CON for 4 Hours)][/b]
set had_soup
-> inn_menu

# ale
The ale is dark and a little sour, and the mug is heavy enough to be used as a hammer. By the time you've finished it, you know the names of two people's children and what's wrong with somebody's knee.

[b][Ale Drunk: +1 CHA for 4 Hours][/b]
-> inn_menu

# ragna
? (time = morning or time = midday or time = afternoon): You wave to Ragna. She comes over, puts her right ear toward you, and leans on the table with both hands.
? !(time = morning or time = midday or time = afternoon): You wave to Ragna. She comes over and drops onto the bench next to you, on the side where she can hear you. "Oh, my feet," she says. "Go on."

-> ragna_ask

# ragna_ask
- if !asked_name: "What was the false alarm?" -> ragna_name
- if !asked_lips: "You keep watching my lips. Am I that interesting?" -> ragna_lips
- if !asked_bowls: "Who are you saving those two bowls for?" -> ragna_bowls
- if ((heard_berta or asked_list) and !asked_berta and !names_done) and !met_kaspar: "Why did the man in the dark coat call you Berta?" -> ragna_berta
- if ((heard_berta or asked_list) and !asked_berta and !names_done) and met_kaspar: "How'd you end up as Berta?" -> ragna_berta
- Let her get back to work. -> ragna_bye

# ragna_name
"What was the false alarm?" you ask.

"Oh, that was my great-grandfather. Well, a few more greats than that." She points up at the ceiling. "You saw the tower? The Empire paid six families up here to keep watch. If they saw an army coming, they were supposed to light the beacon."

"What did he see?"

"Fleas! His mattress was crawling with them. His wife wanted it burned, so he took it up on the tower to keep the smoke out of the house."

"Right next to a pile of dry wood?"

"And the wind was up! One spark and the whole beacon went up. They saw it thirty miles away." She spreads her arms wide. "Two hundred soldiers marched all night to get here. Come morning, there he was in his nightshirt, trying to explain about the fleas."

"I'd have gone back to bed. What did they do to him?"

"Docked him a year's pay. But what do you think two hundred men want after a night's march? Breakfast!" She points to the pot over the fire. "He made more that morning than the Empire ever paid him. We've been feeding people here ever since."

set asked_name
-> ragna_next

# ragna_lips
"You keep watching my lips. Am I that interesting?"

"I'm reading them! I had a fever when I was seven. Lost all the hearing in my left ear. This one's still good." She taps her right ear. "But when it gets loud in here, it's easier to watch. I can follow a whole conversation from across the room."

Two men down the table have their heads together. "Go on, then. What are those two talking about?"

"You." She leans out for a better look. "The one on the left thinks you could win a fight. His friend says he thought the same about his cousin."

"I take it the cousin lost."

"Broke his nose." She pats your arm. "I've told those two I can read lips. They keep forgetting."

"Must be hard to keep a secret from you."

"Oh, I always know what I'm getting for my birthday." She glances toward the far corner. "That's where my family stood when they were talking about my mother. They went all the way over there so I wouldn't hear. That's how I found out she was dying."

"That's a terrible way to find out," you say. "I'm sorry."

"I'm glad I knew. I had two weeks to sit with her and talk. My brothers only found out right at the end." She squeezes your arm. "I'd always rather know."

set asked_lips
-> ragna_next

# ragna_bowls
"Who are you saving those two bowls for?"

"Me and Torsten. We eat together every night once I've fed everybody else."

"Is Torsten your husband?"

"He's my fiancé!"

"Congratulations," you say. "When's the wedding?"

"Oh, we've been engaged since before you started shaving. He wants me to move into his house two doors down. Says it's too loud here. Well, I spent an evening at his place once. I could hear the clock ticking from the kitchen, and you know what my hearing's like."

"Two doors down and neither of you will budge?"

"It's two doors for him too! Go on, you've got an opinion. What would you do?"

set asked_bowls

- "Move in with him. You'd still be here all day." -> bowls_there
- "Ask him to move in here. He'd get used to the noise." -> bowls_here
- "You've got your own places and supper together every night. Why change it?" -> bowls_same

# bowls_there
"Move in with him. You'd still be here all day."

"And who gets up when somebody bangs on the door at midnight and wants a bed?"

"Pay someone to cover nights. You might even get some sleep."

Ragna looks over at the kitchen. "The girl who helps me with the pots might do it. She's up half the night anyway."

set wed = there
set wed_today
-> ragna_next

# bowls_here
"Ask him to move in here. He'd get used to the noise."

"He'd be up all night, telling people to keep their voices down."

"Good. Saves you getting out of bed to do it."

She looks down the length of the table. "He'd like that, actually. He'd be good at it too."

set wed = here
set wed_today
-> ragna_next

# bowls_same
"You've got your own places and supper together every night. Why change it?"

"That's what I keep telling people! Torsten's happy. I'm happy. It's everybody else who wants a wedding."

"I suspect they're after the cake."

"I'm going to tell him you said that," says Ragna.

set wed = same
set wed_today
-> ragna_next

# ragna_berta
? !met_kaspar: "Why did the man in the dark coat call you Berta?" you ask.
? met_kaspar: "How'd you end up as Berta?" you ask.

? !met_kaspar: "That's the Overseer. He's from Brandreth." Ragna leans closer. "I told him my name was Berta. We've all done it. Olle gave him his goat's name, Duke."
? met_kaspar: Ragna leans closer. "I told him that was my name. We've all done it. Olle gave him his goat's name, Duke."

? !told_kaspar: "Even Duke? He believed that?"
? told_kaspar: "What did he say when Olle told him that?"

"He said thank you and wrote it down. Same as he did with me."

? told_kaspar: You keep the other list to yourself.

? !asked_quiet: "That's a lot of people to get in on a joke. What happened?"

? !asked_quiet: Ragna stops smiling. "Halvard Strand was our Overseer before him. Grew up here. Every autumn the Baron wants a list of everyone old enough to serve at the forts. Halvard used to leave a few names off."

? !asked_quiet: "And the new Overseer caught him?"

? !asked_quiet: "He was working in Brandreth then. He spotted something in the numbers and wrote a note. Next thing we knew, men were here counting us." She twists a cloth around her hand. "They painted Halvard red and sent him to the Red Wardens. Put him right up front with the murderers. Then they took everyone he'd left off those lists. All in one autumn."

? asked_quiet: "This is about Halvard Strand, isn't it? The Overseer told me about the note."

? asked_quiet: Ragna stops smiling. She twists a cloth around her hand. "Then you know how many they took that autumn. Everyone Halvard had ever left off those lists. All at once."

"Did they take anyone in your family?"

"My sister's boy. He came home, thank the gods. Plenty didn't." She lets go of the cloth. "Still no word from Halvard. I'll tell that man my name when I'm good and ready."

set asked_berta

- "I think it's gone on long enough, Ragna. Tell him your name." -> berta_push
- "That's between you and him. I'll stay out of it." -> berta_out

# berta_push
"I think it's gone on long enough, Ragna. Tell him your name."

Ragna picks up a bowl, looks into it, and puts it down again.

? !asked_quiet: "He told us himself, you know. First night here, he stood up in this room and told us he'd written that note. We'd never have known."

? asked_quiet: "Did he tell you what he did that first night? Stood up right here and told us he'd written the note. We'd never have known."

? !asked_quiet: "That can't have been easy."

? asked_quiet: "He told me. That can't have been easy."

"We didn't make it easy." She rubs her left ear. "He comes in every night, eats every drop of soup and thanks me for it. Even the night I burned it. Everyone else gave theirs to the dog."

"You can tell him your name and still be angry with him."

"Well, I'm not doing it today," she says. "I'm not in the mood."

set told_ragna
set told_today
-> ragna_next

# berta_out
"That's between you and him. I'll stay out of it."

? !told_kaspar: "Good." She picks up the cloth again. "As far as he's concerned, I'm still Berta."

? told_kaspar: "Good." She picks up the cloth again. "I'll speak to him when I'm ready."

You nod and move your elbow so she can wipe the table.

-> ragna_next

# ragna_next
? (asked_name and asked_lips and asked_bowls and !((heard_berta or asked_list) and !asked_berta and !names_done)): Somebody down the table bangs an empty mug on the wood. Ragna's up and on her way before he can do it twice.

=== if (asked_name and asked_lips and asked_bowls and !((heard_berta or asked_list) and !asked_berta and !names_done)): Get up from the table… -> ragna_done
- if !asked_name: "What was the false alarm?" -> ragna_name
- if !asked_lips: "You keep watching my lips. Am I that interesting?" -> ragna_lips
- if !asked_bowls: "Who are you saving those two bowls for?" -> ragna_bowls
- if ((heard_berta or asked_list) and !asked_berta and !names_done) and !met_kaspar: "Why did the man in the dark coat call you Berta?" -> ragna_berta
- if ((heard_berta or asked_list) and !asked_berta and !names_done) and met_kaspar: "How'd you end up as Berta?" -> ragna_berta
- if !(asked_name and asked_lips and asked_bowls and !((heard_berta or asked_list) and !asked_berta and !names_done)): Let her get back to work. -> ragna_bye

# ragna_bye
You let her get back to work. She's shouting at somebody across the room before she's even turned around.
-> inn_menu

# ragna_done
[b]◈ THE FALSE ALARM INN[/b]

You climb out over the bench, and the people on either side of you close up the space.
-> inn_menu

# sit_kaspar
You pick up your things, walk past the six empty places, and sit down across from Kaspar. The talk at the other end of the table stops. It doesn't start again for a while.

Kaspar lowers his spoon. "Good evening. Did they run out of room at the other end?"

"No, I thought I'd join you."

"They will not like seeing you here."

"They can come tell me. Might take them a while." You reach for the bread. "How's the soup?"

"Very good." He slides the bread closer. "I have it every night. I still look forward to it."

You tell him about the road. He listens, asking now and then about a stretch he remembers. By the time the talk picks up at the other end of the table, he's sitting back on the bench.

"Thank you for the company," he says when you get up. "I would be glad to see you here again."

set sat_kaspar
-> inn_menu

# inn_names
[b]◈ THE FALSE ALARM INN[/b]

? met_kaspar: The room is full. Kaspar is at the far end of the table, on his own, and Ragna is walking down there with his soup. She's holding it in both hands, and she's gone even redder than usual.
? !met_kaspar: The room is full. The Overseer is at the far end of the table, on his own, and Ragna is walking down there with his soup. She's holding it in both hands, and she's gone even redder than usual.

She sets the bowl in front of him. "My name's Ragna." Her voice carries to the other end of the table. "Ragna Aune. I told you it was Berta."

The whole table stops talking.

He puts down his spoon and stands. "It is a pleasure to meet you, Ragna. I am Kaspar."

"I know, Kaspar." Ragna nudges the bowl toward him. "Eat your soup."

He takes a folded piece of paper out of his coat, and a pencil, and he writes it down. From where you're standing you can see the back of the page.

? !told_kaspar: There's another list on that side, in the same neat writing. *Ragna Aune* is at the bottom of it, and the ink is old and brown. He's known the whole time.
? told_kaspar: You already know what's written there. He looks up at you, only for a moment, and you make sure that your face doesn't tell anybody anything.

Down at the other end, a man with a red beard clears his throat. "Olle," he says. He's talking to his bread. "I'm Olle. Duke's my goat."

Kaspar writes that down too. "Good evening, Olle."

Olle looks up from his bread. "Evening, Kaspar." Ragna starts to laugh. By the time she gets back to your end of the table, she's wiping her eyes on her apron.

set names_done
set heard_berta
=== Find yourself a place at the table… -> inn_after

# inn_after
[b]◈ THE FALSE ALARM INN[/b]

You take a seat halfway down the table. A little later, a quarryman sits beside you with his back half turned to Kaspar.
-> inn_menu

# rent
You pay Ragna four copper bits. She calls for hot water and points you up the stairs. "Yours is on the right. The Overseer's in the other room. You won't hear a peep out of him."

set has_room
-> room

# room
[b]◈ YOUR ROOM: THE FALSE ALARM INN[/b]

? !hg_room_seen: Your room is up under the roof, where the ceiling slopes down over a big wooden bed with a fur on it. There's a chest, a stool, and a washstand with a jug and a clean towel. One window looks out over the lane.
? hg_room_seen: The ceiling slopes down over the big bed. Somebody has shaken out the fur and filled the jug on the washstand.

? (weather = storm or weather = blizzard): The whole roof creaks when the wind leans on it, and the old tower is moaning next door.
? weather = rain: Rain is running down the window, and you can't see the quarry through it.
? weather = fog: There's nothing outside the window except grey. You wouldn't know that there was a drop out there at all.
? (weather = sleet or weather = snow): There's a little drift of white on the windowsill, on the inside.
? time = dusk and (weather = clear or weather = overcast): Lamps are being lit along the row, and the quarry has gone dark.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast): You can see right down into the quarry from here, and the people at the bottom of it look about as big as your thumb.
? (time = pre-dawn or time = night) and (weather != storm and weather != blizzard) and time = night and !names_done: Through the wall, somebody is reading a list of names out loud, very quietly. One of them is Duke.
? (time = pre-dawn or time = night) and (weather != storm and weather != blizzard) and time = night and names_done: Through the wall, you can hear somebody folding a blanket.
? (weather != storm and weather != blizzard) and time = pre-dawn: You can already hear Ragna downstairs. You could probably hear her from the quarry.

set hg_room_seen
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
- if !((met_ragna and (time = dusk or time = night) and !heard_berta and !told_ragna and !names_done) or (told_ragna and !told_today and (time = dusk or time = night) and !names_done)): Go back downstairs. -> inn
- if (met_ragna and (time = dusk or time = night) and !heard_berta and !told_ragna and !names_done): Go back downstairs. -> inn_berta
- if (told_ragna and !told_today and (time = dusk or time = night) and !names_done): Go back downstairs. -> inn_names

# train
(In the game, this opens training.)
-> room_menu

# sleep_night
You blow out the candle and get in under the fur. The noise downstairs goes on for a while, and then it turns into people saying good night, and then it stops.

set time = morning
unset market_day
unset told_today
unset wed_today
When you wake up, there's hammering coming from the quarry, and the room smells of ham.

-> room_menu

# sleep_pre-dawn
You close the shutters and get in under the fur. They're hammering down in the quarry, slow and steady, and it puts you to sleep.

set time = midday
unset market_day
unset told_today
unset wed_today
When you wake up, somebody downstairs is laughing. You think you know who.

-> room_menu

# sleep_morning
You close the shutters and get in under the fur. They're hammering down in the quarry, slow and steady, and it puts you to sleep.

set time = afternoon
unset market_day
unset told_today
unset wed_today
When you wake up, the light has moved all the way across the ceiling.

-> room_menu

# sleep_midday
You close the shutters and get in under the fur. They're hammering down in the quarry, slow and steady, and it puts you to sleep.

set time = dusk
unset market_day
unset told_today
unset wed_today
When you wake up, the hammering has stopped, and there are a lot of boots coming in downstairs.

-> room_menu

# sleep_afternoon
You close the shutters and get in under the fur. They're hammering down in the quarry, slow and steady, and it puts you to sleep.

set time = night
unset market_day
unset told_today
unset wed_today
When you wake up it's dark, and somebody has left a candle for you outside the door.

-> room_menu

# sleep_dusk
You blow out the candle and get in under the fur. The noise downstairs goes on for a while, and then it turns into people saying good night, and then it stops.

set time = pre-dawn
unset market_day
unset told_today
unset wed_today
When you wake up it's still dark, and somebody is chopping onions.

-> room_menu

# wash
The water in the jug is hot enough to steam. You take your time over it.

[b][🧼 Washed Up: Hygiene Restored to Clean][/b]

-> room_menu

# market
[b]◈ HAWKRIGG MARKET[/b]

? !hg_market_seen: Hawkrigg Market is in the yard where the cut stone waits for the wagons. The blocks are about as high as your waist and perfectly flat, so people have laid out their goods on top of them.
? hg_market_seen: The goods are laid out on the blocks of cut stone, in rows, with room for a wagon to get in between them.

? weather = rain: It's raining, and everything has been pushed together under a few big sheets of canvas.
? weather = sleet: Sleet is coming down, and the sellers have their backs to it.
? weather = snow: It's snowing, and somebody goes around with a brush to clear the tops of the blocks.
? weather = fog: You can see three blocks in any direction, and after that the market is only voices.
? time = dusk and weather = clear: The light is going, and people are packing up from the far end.
? (time = morning or time = midday or time = afternoon) and weather = clear and season = winter: The sun is out, but the stone is so cold that it hurts to put your hand on it.
? (time = morning or time = midday or time = afternoon) and weather = clear and season != winter: The sun has warmed up the stone, and a cat is asleep on the best block in the yard.
? weather = overcast: The sky is flat and grey over the yard.

? (weather = clear or weather = overcast) and ground = sodden: The wagons have left deep tracks in the mud, and you have to step over them.
? (weather = clear or weather = overcast) and ground = wet: There are puddles between the blocks.

? !hg_market_seen: "Wagon!" someone shouts. The sellers in the first row grab their goods. A woman thrusts a basket of onions into your hands.

? !hg_market_seen: "Hold these, will you?" She scoops up two cheeses and a stack of plates. Four men start levering the stone block onto the wagon.

? !hg_market_seen: "I hope you got a good price for your table."

? !hg_market_seen: "Oh, I just sell cheese and onions. The quarrymen sold the stone." She scans the yard. "Quick, put those on the big one before somebody else gets it!"

? !hg_market_seen: You set the onions on the big block. By the time you've let go of the basket, she's laid out the cheeses and cut a slice off one. "Here, try some."
? hg_market_seen and time = dusk: Most of the blocks are bare already. The sellers are sharing out what's left of a pie.
? hg_market_seen and market_day and time != dusk: Every block has something on it, and some have two people arguing over them. Some of the carts must have come a long way, because the mules are asleep on their feet.
? hg_market_seen and !market_day and time != dusk and (v = 1 or v = 4): A wagon has just been loaded, and five people are looking for somewhere to put their goods down again.
? hg_market_seen and !market_day and time != dusk and (v = 2 or v = 5): A small girl is selling eggs from a very low block. She tells you that she picked it herself, because it's her size.
? hg_market_seen and !market_day and time != dusk and (v = 3 or v = 6): Two men are measuring a block with a piece of string. The woman whose goods are on it is not getting out of their way.

set hg_market_seen

- ⚖ Settle up with the sellers. -> market_settle
- Go back out to the lane. -> street_from_market

# market_settle
(In the game, the trade panel is open beside this page. Pick what happened.)

- You bought something. -> mk_bought
- You sold something. -> mk_sold
- You did both. -> mk_both
- You didn't trade anything. -> mk_none
- You couldn't afford it. -> mk_short

# mk_bought
You go from block to block and pay for what you picked out. One of the sellers bounces your coin on the stone to hear if it's good, and she seems happy with it.
=== Return to the market… -> market

# mk_sold
You put your goods down on an empty block, and people come over to look. It doesn't take long. You hand over the last of it just before somebody shouts for you to move.
=== Return to the market… -> market

# mk_both
You go from block to block, selling what you brought and paying for what you picked out.
=== Return to the market… -> market

# mk_none
You haven't picked anything out. A man asks if you'd at least like to lift something.
=== Return to the market… -> market

# mk_short
You count your money, and there isn't enough of it. The seller puts everything back on the block, one thing at a time, in case you find some more.
=== Return to the market… -> market

# market_shut
[b]◈ HAWKRIGG MARKET[/b]

? (weather = storm or weather = blizzard): There's nobody in the yard, and the wind is whistling between the blocks. Nothing would stay on top of one for long today.
? (weather != storm and weather != blizzard): The sellers have gone home. There's nothing in the yard except the blocks of stone, in their rows, waiting for a wagon.

-> street_menu

# hall_in
[b]◈ THE OVERSEER'S HALL[/b]

? !hg_hall_seen: The Overseer's Hall is one stone room with a fireplace, a table and some chairs, and it's spotless. The papers are in straight piles. The logs beside the fire have been stacked in order of size. An iron-bound chest stands against the back wall, under a black board with names painted on it, and the notice board is beside the window.
? hg_hall_seen: The fire is lit in the stone room, and every pile of paper on the table is perfectly straight.

? (weather = storm or weather = blizzard): The wind is shaking the window, and somebody has folded a piece of paper and pushed it into the frame to stop the rattling.
? weather = rain: There's a mat inside the door, and a second mat after the first one.
? weather = sleet: Sleet is hitting the window.
? weather = snow: A path has been swept through the snow, right up to the door.
? weather = fog: There's nothing in the window but grey.
? (weather = clear or weather = overcast) and ground != dry: You wipe your feet before you've even thought about it.

? met_kaspar and !names_done and (v = 1 or v = 3 or v = 5): Kaspar is writing at the table. When he sees that it's you, he gets up to put another log on the fire.
? met_kaspar and !names_done and (v = 2 or v = 4 or v = 6): A quarryman is standing in front of the table with his hat in his hands. He answers everything that Kaspar asks him in one word, and he leaves without sitting down.
? met_kaspar and names_done and (v = 1 or v = 3 or v = 5): Kaspar is writing at the table. One of the chairs has been left pulled out, as if somebody was sitting in it not long ago.
? met_kaspar and names_done and (v = 2 or v = 4 or v = 6): An old woman is sitting in one of the chairs, complaining to Kaspar about her neighbor's chimney. He's writing down every word, and he looks delighted.

? !met_kaspar and !names_done and !heard_berta: A thin man stands up so fast that he nearly knocks over his chair. He's somewhere in his thirties, with a long serious face, and his dark coat has been brushed until there isn't a speck on it.
? !met_kaspar and (names_done or heard_berta): The thin man from the inn stands up so fast that he nearly knocks over his chair. In this light he looks younger, somewhere in his thirties, and his dark coat has been brushed until there isn't a speck on it.

? !met_kaspar: "Come in, please. Have a seat." He walks all the way around the table to pull out a chair for you, keeping well clear of the window.

? !met_kaspar: "I only came to look at the board."

? !met_kaspar: "Of course. Please, sit down." He pulls out a second chair. "Perhaps you would prefer this one. It is closer to the fire."

? !met_kaspar: You settle into the chair by the fire. "I'm surprised I didn't have to fight someone for this one."

? !met_kaspar and !names_done: "Most people prefer to stand." He sits opposite you, his back straight. "I am Kaspar Wendel, the Overseer here."
? !met_kaspar and names_done: "It has only recently been in demand." He sits opposite you, his back straight. "I am Kaspar Wendel, the Overseer here."

? !met_kaspar and !names_done and !heard_berta: "${name}," you say. "I'm only passing through."

? !met_kaspar and !names_done and !heard_berta: "I had guessed as much," says Kaspar. "You sat down."

? !met_kaspar and (names_done or heard_berta): "${name}. I saw you at the inn. I wasn't sure you'd noticed me."

? !met_kaspar and (names_done or heard_berta): "You looked at me," says Kaspar. "I notice when that happens."

? !met_kaspar and has_insignia: He asks if you're looking for work. You show him your Insignia. He checks both sides and hands it back. "You may take any job on the board."
? !met_kaspar and !has_insignia: "If you want to take a job, you will need a Contractor's Insignia," he says. "I am afraid I cannot sell you one here. You can buy one at the Muster Hall in Black Pike."

set hg_hall_seen
set met_kaspar
-> hall_menu_in

# hall_menu_in
- Read the notice board beside the window. -> board
- if !(asked_quiet and asked_wall and (asked_list or told_kaspar or names_done) and !(met_ragna and (asked_list or heard_berta) and !told_kaspar and !names_done)): Talk with Kaspar Wendel. -> kaspar
- Go back out to the lane. -> street_from_hall

# hall_empty
[b]◈ THE OVERSEER'S HALL[/b]

? !hg_hall_seen: The door isn't locked. The Overseer's Hall is one stone room with a fireplace, a table and some chairs, and it's spotless. The papers are in straight piles. The logs beside the fire have been stacked in order of size. An iron-bound chest stands against the back wall, under a black board with names painted on it, and the notice board is beside the window.
? hg_hall_seen: The door isn't locked. There's nobody in the stone room, and every chair has been pushed in under the table.

? (weather = storm or weather = blizzard): The wind is shaking the window.
? weather = rain: You can hear the rain on the slates.
? weather = sleet: Sleet is hitting the window.
? weather = snow: Snow is piling up against the bottom of the window.
? weather = fog: There's nothing in the window but grey.

? (time = dusk or time = night): A card has been propped against the candlestick. It says that the Overseer is having his supper at the inn, and that anybody who needs him should please come and interrupt him.
? time = pre-dawn: A card has been propped against the candlestick. It says that the Overseer will be here in the morning, and that visitors should please sit wherever they like.

set hg_hall_seen
-> hall_menu_empty

# hall_menu_empty
- Read the notice board beside the window. -> board
- Go back out to the lane. -> street_from_hall

# board
[b]◈ THE OVERSEER'S HALL: NOTICE BOARD[/b]

The jobs have been pinned up in straight rows, with the same space between all of them, and the writing is so neat that it could have been printed. The rewards for runaways have a row to themselves at the bottom. Somebody has drawn a small goat in the corner of one of them. It's quite good.

? !has_insignia: A card at the top says that anybody who wants one of the jobs has to have a Contractor's Insignia first.

(In the game, the jobs are listed here.)

=== if (time = morning or time = midday or time = afternoon): Step away from the board… -> hall_in
=== if !(time = morning or time = midday or time = afternoon): Step away from the board… -> hall_empty

# kaspar
? !names_done: Kaspar sets his pen parallel to the edge of the page. "Please, go ahead. I have time."
? names_done: Kaspar puts down his pen. "Please, sit down." He draws the chair beside him a little closer. "I save the other one for Olle now."

-> kaspar_ask

# kaspar_ask
- if !asked_quiet and !asked_berta: "You seem surprised when someone sits down." -> kaspar_quiet
- if !asked_quiet and asked_berta: "Ragna told me about Halvard Strand." -> kaspar_quiet_knows
- if !asked_wall: "You went a long way to avoid that window." -> kaspar_wall
- if !asked_list and !told_kaspar and !names_done: "That's a long list. Do you know everyone on it?" -> kaspar_list
- if (met_ragna and (asked_list or heard_berta) and !told_kaspar and !names_done): "The innkeeper's name isn't Berta." -> kaspar_tell
- Leave him to his papers. -> kaspar_bye

# kaspar_quiet
"You seem surprised when someone sits down."

? !names_done: "Most people stand, even when I ask them to sit. They are very polite about it."
? names_done: "I am still getting used to it. For a long time, everyone stood. I cannot blame them."

"So it's you they're avoiding. What happened?"

Kaspar squares up the papers in front of him. "I took over from Halvard Strand. He grew up here. Every autumn he had to send the Baron a list of everyone old enough to serve at the forts. For six years he left names off those lists."

"Kept a few people home with their families. Who caught him?"

"I did," says Kaspar.

You wait for him to go on.

"I checked the village lists for the Steward in Brandreth. Hawkrigg reported exactly the same number six years running. People come of age. People die. I thought someone had copied the old figure by mistake, so I wrote a note to the Steward."

-> kaspar_quiet_2

# kaspar_quiet_knows
"Ragna told me about Halvard Strand," you say.

Kaspar squares up the papers in front of him. "Then you know I was the one who reported him."

"She said you wrote a note. I'd like to hear your side of it."

"I checked the village lists for the Steward in Brandreth. For six years the number of people eligible to serve in Hawkrigg never changed. I thought someone had copied the old figure by mistake, so I wrote a note to the Steward."

-> kaspar_quiet_2

# kaspar_quiet_2
"You thought it was a copying mistake. You weren't accusing Halvard of anything."

"No. But the Steward sent men to count everyone here. They painted Halvard red and sent him to the Red Wardens. His company goes into battle first." Kaspar looks down at his hands. "They took six years' worth of recruits in one autumn."

"And you ended up here."

"The Steward told me I had done very well. Then he gave me Halvard's job."

? !asked_berta: "Do people here know you wrote the note?"

? asked_berta and !told_ragna: "Ragna knows you wrote the note. How'd she find out?"

? asked_berta and told_ragna: "Ragna said you told them yourself."

? !told_ragna: "I told them at the inn on my first evening here. I thought they should hear it from me."

? told_ragna: "I did. I thought they should hear it from me."

"That must've been a hard room to face."

"I remember standing there, waiting for someone to say something." He folds his hands. "Eventually a man asked for the bread."

set asked_quiet

- "You couldn't have known what they'd do to him." -> quiet_known
- "You should've asked what would happen before you sent that note." -> quiet_asked
- "Have you had any word from Halvard?" -> quiet_heard

# quiet_known
"You couldn't have known what they'd do to him," you say.

"The Steward said the same thing. But I was the only one in Brandreth who read those lists. If I did not know what they were for, who did?"

"I don't have a good answer for that." Kaspar nods.

-> kaspar_next

# quiet_asked
"You should've asked what would happen before you sent that note."

"Yes." Kaspar lets out a breath. "Thank you. Everyone in Brandreth insists I did nothing wrong. Here, people barely speak to me."

"I didn't say it to be kind."

"I know. That is why I wanted to hear it."

-> kaspar_next

# quiet_heard
"Have you had any word from Halvard?"

"No. I have written to all three forts. None of them has answered." He looks at the neat piles on his table. "I keep writing. If I ever get a reply, I will read it to every family here. They can shut the door on me once they have heard it."

"I hope you get that letter."

-> kaspar_next

# kaspar_wall
"You went a long way to avoid that window."

"You noticed." He keeps his eyes on you. "You can see straight down into the quarry from there. I have been afraid of heights since I was a boy."

"Can't blame you. That's a long way down."

"My brother took me up on our roof once to show me the river. Then my mother called him in for dinner."

"He left you up there?"

"Yes. I was still up there when he finished eating."

"And of all the villages in Stenmark, they gave you the one on the edge of a cliff."

"I asked for Haverdale. The farmland there is quite flat." He glances at the window. "The Steward thought I would like the view here."

"That walk to the inn must be miserable."

"I keep one hand on the wall and count the doors. There are twenty-two. Once I reach the last one, I can look up."

"You could try picking a spot on the far side of the quarry. Keep your eyes on it as you walk."

Kaspar writes that on a piece of paper, and he underlines it.

set asked_wall
-> kaspar_next

# kaspar_list
"That's a long list. Do you know everyone on it?"

"I am trying to learn their names." He turns the page so you can read it. "I practice every night. I would like to be able to greet people properly."

You run your finger down it. The writing is very neat. The man with the red beard is *Duke*. The woman next door to the hall is *Clover*. There's a pair of brothers called *Biscuit* and *Old Biscuit*.

The entry for the False Alarm Inn reads *Berta*.

? met_ragna: You read it twice. There's no mention of Ragna.

"I'd hate to get the Biscuits mixed up."

"I keep their addresses beside their names." Kaspar points to the narrow column on the left.

set asked_list
-> kaspar_next

# kaspar_tell
? !asked_berta: "The innkeeper's name isn't Berta," you say. "It's Ragna Aune."
? asked_berta: "The innkeeper's name isn't Berta," you say. "It's Ragna Aune. And Duke's a goat."

Kaspar doesn't write anything down. He takes the list, and he turns it over.

There's another list on the back, in the same neat writing. It has every house on the row in the right order, and everybody who lives in it. *Ragna Aune* is the last one.

"You knew," you say. "How long have you known?"

"I knew their names before I came here. I used to check the village lists in Brandreth. Then the first man I met introduced himself as Duke."

"And when Ragna said she was Berta, you went along with it?"

"Yes. I have taken enough from these people. If she wants me to call her Ragna, she will tell me herself." He turns the page back over and lines it up with the edge of the table. "Please do not tell them I know."

set told_kaspar
set asked_list

- "I won't say a word." -> tell_quiet
- "They'd think better of you if they knew." -> tell_better

# tell_quiet
? asked_berta: "I won't say a word." You glance down at the list. "Have you met the real Duke?"
? !asked_berta: "I won't say a word." You glance down at the list. "I'd still like to meet Duke."

? asked_berta: "Yes. Olle brought him right up to the door."
? !asked_berta: "Duke is a goat. He belongs to Olle. I can introduce you to both of them."

-> kaspar_next

# tell_better
"They'd think better of you if they knew," you say.

"I think they would be embarrassed. Then they would have one more reason to avoid me." He shakes his head. "Some of them have begun to feel sorry for me. At least they stop to talk."

"All right. They won't hear it from me."

-> kaspar_next

# kaspar_next
? (asked_quiet and asked_wall and (asked_list or told_kaspar or names_done) and !(met_ragna and (asked_list or heard_berta) and !told_kaspar and !names_done)): Somebody knocks on the open door. Kaspar is out of his chair at once, and he's already asking them to come in and sit down.

=== if (asked_quiet and asked_wall and (asked_list or told_kaspar or names_done) and !(met_ragna and (asked_list or heard_berta) and !told_kaspar and !names_done)): Leave him to his visitor… -> kaspar_done
- if !asked_quiet and !asked_berta: "You seem surprised when someone sits down." -> kaspar_quiet
- if !asked_quiet and asked_berta: "Ragna told me about Halvard Strand." -> kaspar_quiet_knows
- if !asked_wall: "You went a long way to avoid that window." -> kaspar_wall
- if !asked_list and !told_kaspar and !names_done: "That's a long list. Do you know everyone on it?" -> kaspar_list
- if (met_ragna and (asked_list or heard_berta) and !told_kaspar and !names_done): "The innkeeper's name isn't Berta." -> kaspar_tell
- if !(asked_quiet and asked_wall and (asked_list or told_kaspar or names_done) and !(met_ragna and (asked_list or heard_berta) and !told_kaspar and !names_done)): Leave him to his papers. -> kaspar_bye

# kaspar_bye
You get up, and Kaspar thanks you for coming in. He waits until you've stepped away before he pushes your chair back under the table.
-> hall_menu_in

# kaspar_done
[b]◈ THE OVERSEER'S HALL[/b]

? !names_done: You get up and give your chair to the visitor. He looks at it, and at Kaspar, and he says that he'd rather stand.
? names_done: You get up and give your chair to the visitor. He looks at it, and at Kaspar, and then he sits down on the very edge of it.
-> hall_menu_in

# tower
[b]◈ THE BEACON TOWER[/b]

? !hg_tower_seen: There's a gap where the door used to be, and you go in and start to climb. The stairs run around the inside of the wall, and they've been worn down in the middle by a lot of feet. After three turns they just stop. The top of the tower has fallen away, and all that's left is a broken edge and a piece of floor big enough for two people.
? hg_tower_seen: You climb the worn stairs to the broken edge at the top, and the piece of floor that's left there.

? !hg_tower_seen and !asked_name: The stone up here is burned black.
? !hg_tower_seen and asked_name: The stone up here is burned black. That must have been some mattress.

? (time = morning or time = midday or time = afternoon) and weather = clear: You can see for miles. Black Pike is to the south, under its own smoke. The fort at Harrock is a dark square to the northeast. Far off to the east there's a long line of trees, and they're the color of rust. That's the Vermilion Weald.
? (time = morning or time = midday or time = afternoon) and weather = overcast: The clouds are low, but you can still see the smoke over Black Pike to the south, and the dark square of the fort at Harrock to the northeast. There's a brown line along the bottom of the sky in the east, where the Vermilion Weald starts.
? time = dusk and weather = clear: The light is going. Black Pike is only a few sparks to the south, and they're lighting the torches along the walls at Harrock. The Vermilion Weald has gone dark.
? time = dusk and weather = overcast: It's too dark to see much. There are a few lights at Black Pike to the south, and a row of torches at Harrock to the northeast.
? (time = pre-dawn or time = night) and (weather = clear or weather = overcast): There's a row of torches to the northeast, which is the fort at Harrock, and a few lights to the south, at Black Pike. There isn't a single light to the east.
? weather = fog: You can see the roof of the inn below you, and nothing else at all. You might as well be in a boat.
? weather = rain: The rain has covered up everything past the bottom of the hill. You can see the road for about a mile, and then it's gone.
? weather = sleet: You get one look at the hills before the sleet gets into your eyes.
? weather = snow: The snow is coming down between you and everything else. You can just see the roofs along the row, all white.

? (weather = clear or weather = overcast) or weather = fog: The wind pulls at your clothes, and you keep one hand on the wall.
? weather = rain or weather = sleet or weather = snow: The steps are slippery, and you don't stay up here for long.

set hg_tower_seen
=== Climb back down to the lane… -> street_from_tower

# tower_shut
[b]◈ THE BEACON TOWER[/b]

You get as far as the bottom step. The wind is howling around the inside of the tower, and a piece of stone the size of your fist comes down and breaks beside your foot. You'll climb it another day.

-> street_menu
```
