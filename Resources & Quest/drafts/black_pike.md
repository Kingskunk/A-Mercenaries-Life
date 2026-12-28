# Black Pike: the Town So Far · Playable Draft

Play this from the Story Boards server: `/draft#file=drafts/black_pike.md`. The plan is `BLACK_PIKE_PLAN.md`.

**What this is.** Everything in Black Pike that's in the game on 2026-12-27: the main street, Tanner's Steps, the Bread Cart Inn, Black Pike Market, Black Pike Muster Hall, Pennycook's General Store and the Healer's House, with every conversation. That text reads the same as the game. The game's own files are in `web/mygame/scenes/stenmark/black_pike/`. A change made here doesn't change them.

## What to switch in the side panel

| Flag | What it means |
| --- | --- |
| `season` | `autumn`, `winter`, `spring` or `summer` |
| `time` | `pre-dawn`, `morning`, `midday`, `afternoon`, `dusk` or `night` |
| `weather` | `clear`, `overcast`, `fog`, `rain`, `sleet`, `snow`, `storm` or `blizzard` |
| `ground` | `dry`, `wet` or `sodden`: what the last few days of rain left behind |
| `market_day` | On: it's market day, and the street and the market are crowded |
| `greyday` | On: it's the day Nettie shuts to have her family over for dinner |
| `hurt` | On (the draft starts with it on): he's wounded, so Gudrun can treat him |
| `old_aches` | On: he's old enough to have aches, and her treatment eases them |
| `gudrun_out` | On: Gudrun is out with a patient, and the house is shut |
| `v` | `1` to `6`: which of the small street scenes is showing |
| `by_gate` | On: he came up from Stonewatch. Off: he came down the cart road |
| `has_insignia`, `gault`, `scales` | On: he has a Contractor's Insignia, and who it's from |
| `karr`, `tested` | On: he's registered with House Karr, and has finished 15 jobs for it. `tested` opens a fourth question for the Steward |
| `has_horse` | On: adds the stalls to the stable yard |
| Any `_seen`, `met_` or `asked_` flag | Turn it off to read the first visit or a talk again |

## What the draft leaves out

- **Clock and money.** Time only moves when you sleep or change it yourself, and everything can be bought. The room doesn't run out after 24 hours.
- **Panels.** Trading, the job list, training and the stable menu are one line each.
- **Three small lines.** The room's time running out, the hall closing while you're inside, and the woman at the counter sending you away because it's nearly closing time.
- **Ranks above Tested.** Nothing in the game gives them yet.

```play
let name = Rowan
let known_names = Pike, Pennycook
let stand_ins = has_horse, hurt, old_aches, gudrun_out

# start
[b]BLACK PIKE · PLAY DRAFT[/b]

The town as it is in the game now: the street, the inn, the market, the Muster Hall, Pennycook's General Store and the Healer's House.

set hurt

- Start on a clear autumn morning, coming up from Stonewatch for the first time, with no Insignia. -> quick
- Pick the season, the hour, the weather and the way in. -> pick_season

# quick
set season = autumn
set time = morning
set weather = clear
set ground = dry
set v = 1
set by_gate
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
- Morning, on a market day. -> t_market
- Morning, on the day Nettie shuts for her family dinner. -> t_greyday
- Midday. -> t_midday
- Afternoon. -> t_afternoon
- Dusk. -> t_dusk
- Night. -> t_night

# t_before
set time = pre-dawn
unset market_day
unset greyday
-> pick_weather

# t_morning
set time = morning
unset market_day
unset greyday
-> pick_weather

# t_market
set time = morning
set market_day
unset greyday
-> pick_weather

# t_greyday
set time = morning
unset market_day
set greyday
-> pick_weather

# t_midday
set time = midday
unset market_day
unset greyday
-> pick_weather

# t_afternoon
set time = afternoon
unset market_day
unset greyday
-> pick_weather

# t_dusk
set time = dusk
unset market_day
unset greyday
-> pick_weather

# t_night
set time = night
unset market_day
unset greyday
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
set v = 1
-> pick_go

# w_wetclear
set weather = clear
set ground = sodden
set v = 1
-> pick_go

# w_grey
set weather = overcast
set ground = dry
set v = 1
-> pick_go

# w_fog
set weather = fog
set ground = dry
set v = 1
-> pick_go

# w_rain
set weather = rain
set ground = wet
set v = 1
-> pick_go

# w_sleet
set weather = sleet
set ground = wet
set v = 1
-> pick_go

# w_snow
set weather = snow
set ground = wet
set v = 1
-> pick_go

# w_storm
set weather = storm
set ground = sodden
set v = 1
-> pick_go

# w_blizzard
set weather = blizzard
set ground = wet
set v = 1
-> pick_go

# pick_go
Ready.

=== if in_town: Go back to the main street. -> street
- if !in_town: Come up from Stonewatch, in by the gate. -> way_gate
- if !in_town: Come down the cart road from the villages. -> way_cart

# way_gate
set by_gate
-> pick_insignia

# way_cart
unset by_gate
-> pick_insignia

# pick_insignia
Do you have a Contractor's Insignia?

- No. -> i_none
- Yes, from House Gault. -> i_gault
- Yes, from the Gilded Scales. -> i_scales

# i_none
unset has_insignia
unset gault
unset scales
set in_town
-> arrive

# i_gault
set has_insignia
set gault
unset scales
set in_town
-> arrive

# i_scales
set has_insignia
set scales
unset gault
set in_town
-> arrive

# arrive
[b]◈ BLACK PIKE[/b]

? by_gate and (time = pre-dawn or time = night): The gate is shut for the night. A guard holds up a lantern to see your face, asks you where you've come from, and lets you in through a small door beside it.
? by_gate and time != pre-dawn and time != night and (weather = storm or weather = blizzard): The guards have pulled back under the arch, out of the weather. One of them waves you through without asking you anything.
? by_gate and !bp_arrival_seen and time != pre-dawn and time != night and weather != storm and weather != blizzard: Two guards are searching a cart under the arch of the gate, and they have most of the load out on the ground. A third one asks you where you've come from and what the road was like. When you've told him, he asks you what else is going on down there, and seems to be asking for himself.
? by_gate and bp_arrival_seen and time != pre-dawn and time != night and weather != storm and weather != blizzard: You wait behind a cart while the guards look it over, then walk in under the arch of the gate.
? !by_gate and (time = pre-dawn or time = night): You come in along the cart road, between dark houses, and follow it down to the lamps by the gate.
? !by_gate and time != pre-dawn and time != night and (weather = storm or weather = blizzard): You come in along the cart road with your head down, staying close to the houses, and follow it down to the gate.
? !by_gate and !bp_arrival_seen and time != pre-dawn and time != night and weather != storm and weather != blizzard: The cart road brings you in between the houses and the ravine, and down the hill to the gate at the bottom of the town. Carts heading south are lined up there, waiting for the guards to search them.
? !by_gate and bp_arrival_seen and time != pre-dawn and time != night and weather != storm and weather != blizzard: You come in along the cart road and follow it down to the bottom of the street.

set bp_arrival_seen
-> street_layers

# street
[b]◈ BLACK PIKE[/b]

-> street_layers

# street_layers
? !bp_seen: Black Pike Gate is a thick stone arch, in a wall that runs from the foot of the peak to the edge of the ravine. The street climbs away from it between tall, narrow houses of dark stone, built right up against each other. Where another town would have side streets, this one has flights of steps. The peak stands straight up behind the roofs, black and bare, and you have to tip your head back to see the top of it.

? !bp_seen: The storehouse takes up most of the left side of the street, with broad steps leading up to doors twice your height. Carts are parked along the foot of the steps, beside a stone water trough. The building with the deep timber porch, a little farther up, is the Bread Cart Inn. Beyond it the cart road bends around the front of Black Pike Muster Hall and goes on out of town.

? !bp_seen: On the right, a low wall is all there is between you and the ravine. Tanner's Steps go down on that side, and the smell of the tanneries comes up.

? bp_seen: You stand just inside Black Pike Gate, with the storehouse steps on one side of the street and the ravine wall on the other. The black peak stands right behind the roofs.

? weather = blizzard: Snow is blowing down the street so thickly that you can only just make out the storehouse across from you.
? weather = storm: The wind comes up out of the ravine and throws the rain along the street in sheets. A loose shutter is banging somewhere above you.
? weather = rain: Rain pours off the slates and runs down the middle of the street toward the gate.
? weather = sleet: Sleet rattles on the roofs and turns to slush between the paving stones.
? weather = snow: Snow is falling, and there's a thick white line of it along the top of the ravine wall.
? weather = fog: Fog has come up out of the ravine and filled the street. You can't see the peak, or much of anything past the storehouse.
? (time = pre-dawn or time = night) and weather = clear: The sky is full of stars, apart from the big black piece of it where the peak is.
? (time = pre-dawn or time = night) and weather = overcast: There are no stars tonight, and the lamps only light the paving right under them.
? time = dusk and weather = clear: The last of the sun is on the very top of the peak. Down here it's nearly dark.
? (time = morning or time = midday or time = afternoon) and weather = clear and season = winter: The sky is a hard, bright blue, but the sun is behind the peak and the whole street is in shadow. Some of the lamps are still lit.
? (time = morning or time = midday or time = afternoon) and weather = clear and season != winter: Sunlight comes down between the roofs and lies in strips across the paving.
? time != pre-dawn and time != night and weather = overcast: Grey cloud hangs low over the town and hides the top of the peak.

? weather != rain and weather != sleet and weather != storm and ground = sodden: Water is still trickling down the gutters toward the gate.
? weather != rain and weather != sleet and weather != storm and ground = wet: The paving is dark and slippery from the last rain.

? (weather = storm or weather = blizzard): The street has emptied. The carts are roped down, and light shows around the edges of the shutters.
? time = pre-dawn and weather != storm and weather != blizzard: Smoke is starting to rise from the chimneys. The first carters are up, stamping their feet and hitching their horses.
? time = night and weather != storm and weather != blizzard and v = 1: Two guards are warming their hands at a brazier under the gate arch.
? time = night and weather != storm and weather != blizzard and v = 2: There's singing in the Bread Cart Inn. Somebody is playing the fiddle along with it, about half a note behind.
? time = night and weather != storm and weather != blizzard and v = 3: A lantern moves down one of the side stairs, stops at a door, and goes in.
? time = night and weather != storm and weather != blizzard and v = 4: A cat is sitting in the middle of the road, and doesn't move for you.
? time = night and weather != storm and weather != blizzard and v = 5: A baby is crying on one of the upper floors. After a while somebody starts to hum to it.
? time = night and weather != storm and weather != blizzard and v = 6: A window opens above you, a bucket of water comes down into the gutter, and the window shuts again.
? time = dusk and weather != storm and weather != blizzard: The lamps are being lit along the street. The last sacks are going up the storehouse steps, and people are climbing the stairs home.
? (time = morning or time = midday or time = afternoon) and (weather = fog or weather = rain or weather = sleet or weather = snow): There aren't many people out, and the ones who are don't stop to talk.
? market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast): The carts are lined up two deep at the foot of the storehouse steps, and people have come in from the villages to buy and sell. It's hard to walk in a straight line.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = spring: Shutters that were closed all winter are standing open, and there's bedding hanging out of half the windows.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = summer: Doors are propped open all the way up the street, and people have brought their chairs outside to work.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = autumn: Grain carts are coming in through the gate one after another, and men are carrying the sacks up the storehouse steps on their backs.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = winter: People are out getting what they need while there's light to do it by.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 1: Two boys are racing each other up a flight of steps, and the smaller one is cheating.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 2: A woman leans out of a third-floor window to shout something to her neighbor, who shouts back without looking up.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 3: The guards have half the load off a cart on its way out. The driver is sitting on the ravine wall, eating an onion while he waits.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 4: An old man is scrubbing his front step. A dog waits until he's finished, then walks across it.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 5: Three women have stopped to talk in the middle of the road, and the carts are going around them.
? !market_day and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6: A young man goes by with a ladder on his shoulder. People duck under it and carry on with what they were saying.

set bp_seen
-> street_menu

# street_menu
- [b]The Bread Cart Inn[/b]: the building with the timber porch. [~5 min] -> inn
- if !(time = night or time = pre-dawn) and !(weather = storm or weather = blizzard): [b]Black Pike Market[/b]: at the foot of the storehouse steps. [~5 min] -> market
- if (time = night or time = pre-dawn): [b]Black Pike Market[/b] (packed up for the night). -> market_shut
- if !(time = night or time = pre-dawn) and (weather = storm or weather = blizzard): [b]Black Pike Market[/b] (cleared by the weather). -> market_shut
- if !(time = night or time = pre-dawn): [b]Black Pike Muster Hall[/b]: the town hall, where the road bends. [~5 min] -> hall
- if (time = night or time = pre-dawn): [b]Black Pike Muster Hall[/b] (locked until morning). -> hall_shut
- [b]Tanner's Steps[/b], down toward the ravine. -> steps
- Leave Black Pike. -> leave
- if v = 1: (Review only) Let an hour go by. -> hour2
- if v = 2: (Review only) Let an hour go by. -> hour3
- if v = 3: (Review only) Let an hour go by. -> hour4
- if v = 4: (Review only) Let an hour go by. -> hour5
- if v = 5: (Review only) Let an hour go by. -> hour6
- if v = 6: (Review only) Let an hour go by. -> hour1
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
[b]◈ BLACK PIKE[/b]

You step down off the porch of the inn and into the street.
-> street_menu

# street_from_hall
[b]◈ BLACK PIKE[/b]

You come out of the hall and walk back down to the bottom of the street.
-> street_menu

# street_from_market
[b]◈ BLACK PIKE[/b]

You leave the carts behind and walk back out into the middle of the street.
-> street_menu

# street_from_steps
[b]◈ BLACK PIKE[/b]

You climb back up to the main street and come out by the ravine wall.
-> street_menu

# leave
(In the game, this goes to the map.)

- Come back in by the gate. -> back_gate
- Come back in along the cart road. -> back_cart
- Start again from the beginning. -> start

# back_gate
set by_gate
-> arrive

# back_cart
unset by_gate
-> arrive

# steps
[b]◈ BLACK PIKE · TANNER'S STEPS[/b]

? !bp_steps_seen: Tanner's Steps is a stone staircase with houses on both sides. It drops toward the ravine in three long flights, and the middle of every step has been worn into a dip. Each landing is just wide enough for a couple of doors and a bench.

? !bp_steps_seen: Pennycook's General Store is on the top landing, with brooms, buckets and coils of rope hung around the door. The next one down is all houses now, though a wooden boot as long as your arm still hangs over one of the doors. On the bottom landing, the healer's door has a white bear painted on it. Past that, a small stone bridge crosses the ravine to the tannery yards. They're built on a ledge under the cliff, and the bridge is the only way on or off it.
? bp_steps_seen: You start down Tanner's Steps from the main street. The tannery yards are at the bottom, on the far side of the ravine.

? weather = blizzard: The snow has blown in so deep that you can't tell where one step ends and the next begins.
? weather = storm: The wind blows straight up the stairs from the ravine and brings the rain with it. The big boot swings and creaks on its bracket.
? weather = rain: Rain runs down the stairs from one landing to the next.
? weather = sleet: The sleet has made the steps slick, and you keep one hand on the wall.
? weather = snow: A narrow path has been swept down one side, and the snow is already covering it again.
? weather = fog: You can see as far as the second landing. Below that, the stairs go on down into fog.
? (time = pre-dawn or time = night) and (weather = clear or weather = overcast): There's a lantern at each landing, and a lot of dark stairs in between.
? time = dusk and (weather = clear or weather = overcast): The light is going, and the bottom landing is already dark.
? (time = morning or time = midday or time = afternoon) and weather = clear: The sun reaches the top landing and no farther.
? (time = morning or time = midday or time = afternoon) and weather = overcast: It's dim between the houses, even at this hour.

? (weather = clear or weather = overcast or weather = fog) and ground != dry: The dips in the steps are full of rainwater.

? (weather = storm or weather = blizzard): Nobody else is out, and every door is shut.
? time = pre-dawn and weather != storm and weather != blizzard: The first tanners are on their way down to work, yawning.
? time = night and weather != storm and weather != blizzard: It's quiet. A line of light shows under a door here and there.
? time = dusk and weather != storm and weather != blizzard: Tanners are coming up from the bridge in twos and threes, done for the day.
? (time = morning or time = midday or time = afternoon) and (weather = fog or weather = rain or weather = sleet or weather = snow): A few people go up and down with their heads lowered, keeping close to the walls.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 1: An old woman is coming up with a heavy basket. She stops to rest on every landing, and won't let anybody carry it for her.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 2: Two tanners go by with a pole of wet hides between them, and everybody leans away.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 3: Some children are sliding down the steps on a plank, and arguing about whose turn it is.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 4: Two neighbors are carrying a table down to the bottom landing. They've got it stuck in a doorway, and each of them says it's the other one's fault.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 5: A man is chipping new grooves into the worst of the steps, so that people don't slip. He has to stop every time somebody wants to get past.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6: A woman sits on one of the benches plucking a chicken, and there are feathers all the way down the stairs.

set bp_steps_seen
-> steps_menu

# steps_menu
- if !(time = night or time = pre-dawn) and !(weather = storm or weather = blizzard) and !greyday: [b]Pennycook's General Store[/b]: on the top landing. [~5 min] -> store
- if (time = night or time = pre-dawn): [b]Pennycook's General Store[/b] (shut until morning). -> store_shut
- if !(time = night or time = pre-dawn) and (weather = storm or weather = blizzard): [b]Pennycook's General Store[/b] (shut against the weather). -> store_shut
- if !(time = night or time = pre-dawn) and !(weather = storm or weather = blizzard) and greyday: [b]Pennycook's General Store[/b] (shut for the day). -> store_shut
- if !(time = night or time = pre-dawn) and !gudrun_out: [b]The Healer's House[/b]: the door with the white bear. [~5 min] -> healer
- if (time = night or time = pre-dawn): [b]The Healer's House[/b] (shut until morning). -> healer_shut
- if !(time = night or time = pre-dawn) and gudrun_out: [b]The Healer's House[/b] (nobody's home). -> healer_shut
- Climb back up to the main street. -> street_from_steps

# store
[b]◈ PENNYCOOK'S GENERAL STORE[/b]

? !bp_store_seen: Pennycook's General Store is a long stone room under black beams, and there's something for sale everywhere you look. Folded blankets and furs are piled up under the window, with wool caps and mittens laid out below them. There are cheeses, sausages and coils of rope on the right, and a pair of snowshoes hanging from a beam.

? !bp_store_seen: The counter is at the back, with a small fireplace beside it and rows of clay jars on the shelves behind it. The whole place smells of wool and smoked meat.
? bp_store_seen: The shelves are full all the way up on both sides, and the fire is burning beside the counter.

? weather = rain: Rain is running down the window.
? weather = sleet: Sleet taps on the window.
? weather = snow: Snow has built up on the window ledge outside.
? weather = fog: The window is solid grey with fog.
? time = dusk and (weather = clear or weather = overcast): It's getting dark outside, and the lantern on the counter is lit.
? ground = sodden and (weather = clear or weather = overcast or weather = fog or weather = snow): There are muddy footprints all the way from the door to the counter.

? met_nettie and season = autumn and (v = 1 or v = 3 or v = 5): A woman is buying a cap, a muffler and two pairs of gloves for her son, who's leaving for the forts. He's asking her to please stop.
? met_nettie and season = autumn and (v = 2 or v = 4 or v = 6): Two carters are arguing about how much rope they need to get to Brandreth and back.
? met_nettie and season = winter and (v = 1 or v = 3 or v = 5): Three carters are standing around the fire with their hands out. None of them is buying anything, and Nettie hasn't thrown them out.
? met_nettie and season = winter and (v = 2 or v = 4 or v = 6): A man is buying lamp oil, and telling everybody it's the coldest winter he can remember.
? met_nettie and (season = spring or season = summer) and (v = 1 or v = 3 or v = 5): One of Nettie's grandchildren is sweeping the floor, and mostly moving the dirt from one side to the other.
? met_nettie and (season = spring or season = summer) and (v = 2 or v = 4 or v = 6): Nobody else is in the shop.

? met_nettie and time = morning: Nettie is standing on a box behind the counter, filling up the jars.
? met_nettie and time = midday: Nettie is eating her lunch at the counter, and she waves you in with the spoon.
? met_nettie and time = afternoon: Nettie is folding blankets. She looks over what you're wearing before she nods to you.
? met_nettie and time = dusk: Nettie is counting the day's money into a box, and she holds up a finger to ask you to wait.

? !met_nettie: A halfling woman is standing on a box behind the counter. She must be past seventy, small and round, with white curls, thick spectacles and a knitted shawl. She looks you over from your feet up, and gets to your face last.

? !met_nettie: "Are you going north?" she asks.

? !met_nettie: "I only just got here," you say.

? !met_nettie: "Everybody who comes in here is on the way to somewhere else. If it's north, don't go without a good cloak. What's your name?"

? !met_nettie: "${name}."

? !met_nettie: "Nice to meet you, Norbert."

? !met_nettie: "It's ${name}."

? !met_nettie: "Good!" She looks very pleased with you. "You'd be surprised how many people just say yes. I've got fourteen grandchildren, and I call all of them by the wrong name, to see who's paying attention."

? !met_nettie: "And that works?"

? !met_nettie: "You'd be surprised." She holds out her hand to you across the counter. "Nettie Pennycook. This is my shop. If you want something off a high shelf, you'll have to get it down yourself."

set bp_store_seen
set met_nettie
-> store_menu

# store_menu
- ⚖ Settle up with Nettie Pennycook. -> store_settle
- if !(bp_gs_asked_owed and bp_gs_asked_bench and bp_gs_asked_shawl): Talk with Nettie Pennycook. -> nettie
- Go back out to Tanner's Steps. -> steps_from_store

# store_settle
(In the game, the trade panel is open beside this page. She buys anything on this list back at half price.)

(For the cold: winter cloak, 12 silver. Winter boots, 5 silver. Wool cloak, 3 silver 5 copper. Lined gloves, 3 silver. Fur cap, 3 silver. Wool cap, 1 silver 2 copper. Wool muffler, 1 silver.)

(For the road: camp kit, 3 silver. Repair kit, 2 silver. Hooded lantern, 1 silver 2 copper. Rope, 8 copper. Shovel, 8 copper. Cooking pot, 6 copper. Oilcloth sheet, 6 copper. Water jug, 5 copper. Flint and tinderbox, 4 copper. Oil, 3 copper. Trail rations, torch, chalk sticks and lye soap, 2 copper each.)

Pick what happened.

- You bought something. -> gs_bought
- You sold something. -> gs_sold
- You did both. -> gs_both
- You picked nothing. -> gs_none
- You couldn't afford it. -> gs_short

# gs_bought
Nettie adds it all up in her head, takes your money, and ties everything together with string.
=== Go back to the counter. -> store

# gs_sold
Nettie holds everything you've brought in up to her spectacles, one thing at a time, and then she counts out your money.
=== Go back to the counter. -> store

# gs_both
Nettie looks over what you've brought in, takes it off the price of what you're buying, and the two of you settle the difference.
=== Go back to the counter. -> store

# gs_none
You haven't picked anything out. Nettie tells you to take your time.
=== Go back to the counter. -> store

# gs_short
You count your money, and there isn't enough of it. Nettie puts everything back on the shelves.
=== Go back to the counter. -> store

# nettie
You go up to the counter, and Nettie pushes her spectacles up her nose to look at you.

? !bp_gs_asked_owed and !bp_gs_saw_owed: While you're standing there, a man comes in, picks up a sack of oats, and thanks her. Then he walks out with it on his shoulder. He hasn't paid.
? !bp_gs_asked_owed and bp_gs_saw_owed: While you're standing there, a man comes in for candles, thanks her and walks out with them. He hasn't paid.

set bp_gs_saw_owed

- if !bp_gs_asked_owed: "Do you always let people walk out without paying?" -> nettie_owed
- if !bp_gs_asked_bench: "Somebody's left a bench right in the middle of the landing." -> nettie_bench
- if !bp_gs_asked_shawl: "Did you knit that shawl yourself?" -> nettie_shawl
- Let her get back to work. -> nettie_bye

# nettie_owed
"Do you always let people walk out without paying?" you ask. "I was about to go after him for you."

"No, leave him alone. He'll pay me when he's got it."

"Then you should write it down. I'd have forgotten about it by tomorrow."

"I never write it down," Nettie says. "If anybody asks me who owes me money, I'm an old woman, and I can't remember a thing."

"And do you remember?"

"He owes me one silver and four copper." She doesn't even have to think about it. "His sister owes me nine copper. Her husband thinks he's paid me, and he hasn't."

"So who are you hiding it from?"

She looks over at the door, and she lowers her voice. "Every family here pays dues to the Baron, once a year. If they get more than a year behind, they're conscripted. The whole family has to work for him until it's paid off, and that means the children too. But it isn't only the dues that count. If there's a piece of paper that says they owe money to somebody else, that gets added on."

"So it could be your sack of oats that does it."

"It was, once. I used to write everything down in a book. In 409 they conscripted a family from the bottom landing, and eleven copper of what they owed was in my book." She takes off her spectacles and wipes them on her shawl. "I threw it in the fire that night, and I haven't written anything down since."

"That was the Baron's doing," you say. "All you did was sell them something. But why would you tell me about it? I could be anybody."

"Because you were about to run down the stairs after that man, shouting that he was a thief." She puts her spectacles back on. "Now you won't."

"No, I won't. I never even saw him."

set bp_gs_asked_owed
-> nettie_next

# nettie_bench
"Somebody's left a bench right in the middle of the landing," you say. "I nearly fell over it."

"In the middle?" Nettie looks delighted. "Then she got tired halfway! It was outside my door last night."

"Who got tired?"

"The woman across the landing. It's my bench, and she says it's hers. When she isn't looking, I drag it over to my door. When I'm not looking, she drags it back to hers. We've been doing that since 417."

"You own a shop," you say. "You could just buy another bench."

"I don't want another bench. I want that one."

"Do you ever sit on it?"

"Never. My feet don't touch the ground." Nettie leans on the counter. "She was very sick one winter. She was in bed for a month, and she couldn't come out and move it. So I did it for her. I dragged it over to her door every evening, and I dragged it back to mine every morning, and I made as much noise as I could."

"So that she'd hear it."

"So that she'd know I wasn't finished with her. In the fourth week she came out in her nightgown and shouted at me. I was so happy that I went back inside and cried."

"It sounds like you missed her," you say.

"Don't you ever tell her that." She points at the door. "She isn't home. Go out there and pull it over to my side, would you?"

set bp_gs_asked_bench

- Drag the bench over to Nettie's door. -> bench_nettie
- Drag the bench over to her neighbor's door. -> bench_neighbor
- Stay out of it. -> bench_out

# bench_nettie
You go out and drag the bench over to Nettie's door. It's heavier than it looks, and the legs scrape on the stone so loudly that somebody opens a window farther down the stairs to see what's going on.

When you come back in, Nettie thanks you and gives you a dried apple ring. She gives you another one for making so much noise.

-> nettie_next

# bench_neighbor
You go out and drag the bench all the way over to the other door. When you come back in, Nettie is standing in the doorway with her hands on her hips.

"That's the wrong side!"

"I know," you say. "Now you've got something to do tonight."

She tells you that you're a terrible man, and she's grinning before she's finished saying it.

-> nettie_next

# bench_out
"I'm staying out of this one," you say. "If I help you, I'll have her after me every time I use these stairs."

"That's what my husband always said." Nettie sighs. "All right. I'll do it myself, when it's dark."

-> nettie_next

# nettie_shawl
"Did you knit that shawl yourself?" you ask. "It's good work."

"I can't knit at all. I have to buy in the caps I sell." Nettie holds out a corner of it so you can see. "My husband made it. He broke his leg on these stairs one winter, and he was stuck in bed for two months. He was so bored that he was driving me mad, so I gave him some wool and told him to make something."

"And he made you a shawl."

"He made me a fishing net!" She laughs. "But he was so proud of it that I wore it. He made me another one the winter after that, and another one every winter from then on. He got very good at it."

"How many have you got?"

"Thirty-one. He died in 421." She smooths the corner down again. "I wear a different one every day, and when I get to the end, I go back to the beginning. My daughter thinks I should put the best ones away, so they'll last. I told her they only have to last as long as I do."

"I'm sorry about your husband," you say. "I'd wear them too. Do you still wear the first one?"

"Once a month. It's nearly all holes, and I'm cold the whole day. If you ever come in here and I'm shivering, that's the one I've got on."

"Then I'll tell you how nice it looks."

"You'd better," she says.

set bp_gs_asked_shawl
-> nettie_next

# nettie_next
? (bp_gs_asked_owed and bp_gs_asked_bench and bp_gs_asked_shawl): A customer comes in and starts looking through the gloves, and Nettie goes over to tell them which pair to buy.

=== if (bp_gs_asked_owed and bp_gs_asked_bench and bp_gs_asked_shawl): Go back to the counter. -> store
- if !bp_gs_asked_owed: "Do you always let people walk out without paying?" -> nettie_owed
- if !bp_gs_asked_bench: "Somebody's left a bench right in the middle of the landing." -> nettie_bench
- if !bp_gs_asked_shawl: "Did you knit that shawl yourself?" -> nettie_shawl
- Let her get back to work. -> nettie_bye

# nettie_bye
You let her get back to work, and she climbs up on her box to straighten the jars.
-> store_menu

# store_shut
[b]◈ PENNYCOOK'S GENERAL STORE[/b]

? (time = night or time = pre-dawn): The door is locked. The brooms and buckets that hang around it have been taken inside for the night.
? time != night and time != pre-dawn and (weather = storm or weather = blizzard): The shutters are barred, and everything that hangs around the door has been taken inside.
? time != night and time != pre-dawn and weather != storm and weather != blizzard: The door is locked. Upstairs, a lot of people are all talking at the same time, and somebody is banging on a table and laughing.

-> steps_menu

# steps_from_store
[b]◈ BLACK PIKE · TANNER'S STEPS[/b]

You go back out onto the top landing.

-> steps_menu

# healer
[b]◈ THE HEALER'S HOUSE[/b]

? !bp_healer_seen: The door opens straight into somebody's kitchen. It's a low stone room with a wide fireplace, a kettle hanging over the fire, and a long table scrubbed almost white. Bundles of dried herbs hang from the beams, so low that you have to push them out of the way.

? !bp_healer_seen: There's a bench along the wall by the fire, and a shelf of jars and stoppered bottles behind the table. The room smells of vinegar and boiled linen, and a little of soup.
? bp_healer_seen: The kettle is hanging over the fire, and there's clean linen folded on the end of the table.

? (weather = storm or weather = blizzard): The wind is rattling the shutters. There's a lamp burning in the window, so that people can find the door.
? weather = rain: Rain is running down the steps outside and past the door.
? weather = sleet: You can hear sleet hitting the shutters.
? weather = snow: Somebody's wet mittens are drying by the fire.
? weather = fog: There's nothing to see out of the window except fog.
? time = dusk and (weather = clear or weather = overcast): It gets dark early on the bottom landing, and the lantern in the window is already lit.
? ground = sodden and (weather = clear or weather = overcast or weather = fog): An old sack has been put down inside the door for the mud.

? met_gudrun and season = autumn and (v = 1 or v = 3 or v = 5): A boy is sitting on the bench with his foot in a bucket of cold water, and his mother is telling him what happens to boys who jump off walls.
? met_gudrun and season = autumn and (v = 2 or v = 4 or v = 6): An old man on the bench is explaining his back to Gudrun. He looks like he's got a lot more to say about it.
? met_gudrun and season = winter and (v = 1 or v = 3 or v = 5): A man on the bench has both of his bare feet in a basin of warm water. He says he can feel his toes again, and he wishes he couldn't.
? met_gudrun and season = winter and (v = 2 or v = 4 or v = 6): The bench is full of people with coughs, and there are two more of them standing by the wall.
? met_gudrun and (season = spring or season = summer) and (v = 1 or v = 3 or v = 5): A woman who must be very close to having a baby is sitting on the bench. She's reading out a list of names, and asking Gudrun about every one of them.
? met_gudrun and (season = spring or season = summer) and (v = 2 or v = 4 or v = 6): Nobody is waiting on the bench.

? met_gudrun and time = morning: Gudrun is rolling up strips of linen at the table, and she nods to you.
? met_gudrun and time = midday: Gudrun is eating a bowl of soup standing up, with her back to the fire.
? met_gudrun and time = afternoon: Gudrun is grinding something up in a stone bowl. She looks you over for blood before she says hello.
? met_gudrun and time = dusk: Gudrun is washing her hands and arms in a bucket, all the way up to the elbows.

? !met_gudrun: A very large woman is kneeling in front of the bench, with a man's arm in her hands. She's in her middle sixties, by the look of her. Her nose has been broken more than once, she has a white braid that goes all the way down her back, and her sleeves are rolled up. The man's face is grey, and he's staring hard at the ceiling.

? !met_gudrun: "Come in, and shut the door," she says, without looking around. "Are you dying?"

? !met_gudrun: "Not that I know of," you say.

? !met_gudrun: "Then you can help me. Hold this, and pull it tight."

? !met_gudrun: She passes you the end of a strip of linen, and you pull it tight. She winds the rest of it around the man's arm and two flat pieces of wood. She's so gentle about it that he only swears once.

? !met_gudrun: "Is it going to be all right?" he asks her.

? !met_gudrun: "I don't know," she says. "I've set it straight. Don't lift anything with it, and come back in four days so I can look at it again."

? !met_gudrun: He thanks her, and he puts six eggs down on the table before he goes.

? !met_gudrun: "You didn't hesitate, I know your type," she says to you, getting up off her knees. "Mercenary, adventurer. What's your name?"

? !met_gudrun: "${name}. Do you put everybody to work when they come in here?"

? !met_gudrun: "Only if they can stand up." She shakes your hand very carefully, like she's broken a few. "I'm Gudrun. If you're hurt, sit down on the bench. If you only want to buy something, it's all up on that shelf."

set bp_healer_seen
set met_gudrun
-> healer_menu

# healer_menu
- ⚖ Settle up with Gudrun. -> healer_settle
- if hurt and !treated_today: Have Gudrun treat your wounds. [5 Copper Bits | ~15 min] -> treat
- if hurt and treated_today: Have Gudrun treat your wounds. (Come back tomorrow.) -> treat_again
- if !(bp_hh_asked_nose and bp_hh_asked_promise and bp_hh_asked_letter): Talk with Gudrun. -> gudrun
- Go back out to Tanner's Steps. -> steps_from_healer

# treat
? !bp_hh_treated: You sit down on the bench, and Gudrun pulls up a stool in front of you. "Where does it hurt?"

? !bp_hh_treated: "It would be quicker to tell you where it doesn't," you say.

? !bp_hh_treated: She takes hold of your chin and turns your head to the light, and then she looks over the rest of you. She washes the worst of it with something out of a brown bottle, and it burns so badly that your eyes water.

? !bp_hh_treated: "You could have warned me!"

? !bp_hh_treated: "Then you'd have pulled away from me." She spreads warm green paste over it and wraps it up in clean linen. "There. It's clean, and it's closed. After that it's up to you and Yrsa."

? !bp_hh_treated: "So is it going to heal?"

? !bp_hh_treated: "I don't know. I never tell people that it will. Don't get it wet, and get some sleep tonight."
? bp_hh_treated: You sit down on the bench. Gudrun washes the worst of it, spreads warm green paste over it, and wraps it up in clean linen. She tells you not to get it wet.

? old_aches: Before she lets you up, she works some of the paste into your knees, your back and your hands. That part is only age, she tells you. She can't mend it, but it'll hurt less for the next three days.

You pay her five copper.

([b]+4 HP.[/b] Once a day, and it's shared with every other healer. Sleeping at the inn resets it here.)

set bp_hh_treated
set treated_today
=== Get up off the bench… -> healer_menu

# treat_again
Gudrun looks at the linen you've already got on. She won't touch it again today, because taking it off now would only open everything up. She tells you to come back tomorrow.

-> healer_menu

# healer_settle
(In the game, the trade panel is open beside this page. Gudrun only sells. She doesn't buy anything.)

(Cold resistance potion, 6 silver. Healing potion, 4 silver. Winterward tea, 2 silver 5 copper. Warming liniment, 1 silver. Linen bandage, 5 copper.)

Pick what happened.

- You bought something. -> hh_bought
- You picked nothing. -> hh_none
- You couldn't afford it. -> hh_short

# hh_bought
Gudrun gets everything down off the shelf for you. She tells you how to use it, and then she makes you say it back to her.
=== Go back to the table… -> healer

# hh_none
You haven't picked anything out. Gudrun tells you to ask her if you don't know what something is for.
=== Go back to the table… -> healer

# hh_short
You count your money, and there isn't enough of it. Gudrun puts everything back on the shelf.
=== Go back to the table… -> healer

# gudrun
Gudrun pushes a stool toward you with her foot, and she sits down across the table with a pile of linen to fold.

? !bp_hh_asked_letter: There's a letter lying on the table. She sees you looking at it, and she puts a jar down on top of it.

-> gudrun_ask

# gudrun_ask
- if !bp_hh_asked_nose: "Somebody's broken your nose." -> gudrun_nose
- if !bp_hh_asked_promise: "You told that man you didn't know if his arm would heal." -> gudrun_promise
- if !bp_hh_asked_letter: "If you're hiding that letter, it must be a good one." -> gudrun_letter
- Let her get on with her work. -> gudrun_bye

# gudrun_nose
"Somebody's broken your nose," you say. "I hope you hit him back."

"Four different people have broken it, and I hit all of them back." Gudrun rubs the bump on it with her thumb. "I used to fight for money. There was a ring down at the tannery yards, on the nights when the tanners got paid. Anybody who could knock me down won a silver."

"I'd have stayed out of the ring and bet on you."

"You'd have made money, until I was thirty or so. After that I was slower, and I was always getting hurt. Fingers, ribs, my nose again. An old winter-wife had this house then, and I was on that bench twice a month."

"She must have been sick of the sight of you," you say. "Did she ever tell you to stop?"

"Never. She made me watch what she was doing, so I could do it myself the next time. Then one night somebody carried in a boy who'd been run over by a cart. His arm was broken, and she was over eighty, and her hands were shaking too much to set it. So she told me to do it."

"Had you ever done one before?"

"Only my own." She holds out her left arm to show you, and there's a bend in it just above the wrist. "I'd had the same bone broken in the same place, so I knew which way to pull. He screamed at me the whole time. Then I tied it up, and he stopped crying, and he asked me if I'd really knocked down a blacksmith."

"Had you?"

"Twice," says Gudrun. "I never went back to the ring after that. I came here every morning, until she got tired of sending me home."

"It can't pay as well," you say.

"It doesn't. But I've still got all my teeth, and I get a lot of eggs."

set bp_hh_asked_nose
-> gudrun_next

# gudrun_promise
"You told that man with the broken arm you didn't know if it would heal," you say. "He looked terrified. You could have just said yes."

"I could have. It would have made him feel better."

"So why didn't you?"

Gudrun puts down the linen she was folding. "Because I used to. Two decades ago a woman brought her little girl in to me with a fever. I'd seen a lot of children with worse, and they'd all got over it. So I told her that her daughter would be fine in the morning, and that she should go home and get some sleep. I said I'd sit up with her."

You can already tell where this is going. "She wasn't fine."

"She died before it got light. Her mother was asleep in bed, because I'd told her she didn't need to be here."

"You couldn't have known that," you say.

"No, I couldn't. So that's what I should have said to her." She picks up the linen again. "Winter-wives aren't supposed to promise people anything. It's Yrsa who decides which of us will still be here in the spring."

"I'd want you to tell me the truth," you say. "Even if I hated hearing it. Did you ever see the mother again?"

"I see her every day. She lives on the middle landing. She still came to me for both of her sons, after that."

"And the boys?"

"They're both bigger than she is now, and they eat like horses."

set bp_hh_asked_promise
-> gudrun_next

# gudrun_letter
"If you're hiding that letter, it must be a good one," you say.

Gudrun's whole face goes red. "It's from a man in Wetherfell. His wife was sick for a long time, and I went up there and looked after her until she died. That was a few years back. He wrote to thank me, and I wrote back. Then he wrote to tell me about his sheep."

"His sheep?"

"He's written to me every month since then, and it's always about the sheep. Which ones are lame, and which ones have had lambs. He named one after me."

"Then it isn't about the sheep," you say. "I've never named a sheep after anybody I didn't like."

"I know it isn't. I'm old, I'm not stupid." She takes the jar off the letter and turns it around so that you can read it. The writing is big and very careful. It's half a page about a ewe with a bad foot. Then, right at the bottom, it says that he's mended the roof, and he's put a second chair by the fire.

"He's asking you to come and live with him."

"He is. I've read it nine times, and I don't know what to say to him. I can set a broken leg in the dark, and I can't answer a letter."

"Do you like him?"

"Very much. He's kind, and he doesn't talk when he's got nothing to say. But there are people here who need me, and he's got thirty sheep up there that need him." She pushes the letter a little closer to you. "What would you do?"

set bp_hh_asked_letter

- "Tell him to bring the chair down here." -> letter_here
- "Go up there and sit in it." -> letter_go
- "I'm the wrong man to ask." -> letter_out

# letter_here
"Tell him to bring the chair down here," you say. "Somebody in Wetherfell must want thirty sheep."

"He'd never leave them."

"Have you asked him?"

Gudrun opens her mouth, and then she shuts it again. "No," she says. "I haven't."

She finds a pen, turns the letter over, and writes one line on the back of it. She has it folded up before the ink is dry, so that she can't change her mind.

-> gudrun_next

# letter_go
"Go up there and sit in it," you say. "I didn't say move in. Sit in his chair, eat whatever he's cooked, and come home again the next day."

"And what would I talk to him about?"

"You already know everything there is to know about his sheep."

She laughs so loudly that the jars rattle on the shelf. "I could go for one night," she says. "There's another winter-wife up by the storehouse. She could look after my people for one night." She folds the letter up and puts it in her apron pocket, and she's still smiling when she goes back to the linen.

-> gudrun_next

# letter_out
"I'm the wrong man to ask," you say. "But I wouldn't make him wait too long for an answer. He's mended a roof for you."

"That's what frightens me," says Gudrun. "If it was only the chair, I could say no."

She reads it through once more, and then she puts the jar back on top of it.

-> gudrun_next

# gudrun_next
? (bp_hh_asked_nose and bp_hh_asked_promise and bp_hh_asked_letter): Somebody bangs on the door, and a man comes in carrying a little girl with a bloody knee. Gudrun gets up and goes to look at it.

=== if (bp_hh_asked_nose and bp_hh_asked_promise and bp_hh_asked_letter): Leave them to it… -> healer
- if !bp_hh_asked_nose: "Somebody's broken your nose." -> gudrun_nose
- if !bp_hh_asked_promise: "You told that man you didn't know if his arm would heal." -> gudrun_promise
- if !bp_hh_asked_letter: "If you're hiding that letter, it must be a good one." -> gudrun_letter
- Let her get on with her work. -> gudrun_bye

# gudrun_bye
You let her get on with her work, and she takes the pile of linen over to the fire.
-> healer_menu

# healer_shut
[b]◈ THE HEALER'S HOUSE[/b]

? (time = night or time = pre-dawn): The door with the white bear on it is locked, and there's no light behind the shutters.
? time != night and time != pre-dawn: You knock, and nobody answers. A slate is hanging on the door, and somebody has written on it in chalk: [i]GONE TO A BIRTH. IF YOU'RE BLEEDING, PRESS ON IT UNTIL I GET BACK.[/i]

-> steps_menu

# steps_from_healer
[b]◈ BLACK PIKE · TANNER'S STEPS[/b]

You go back out onto the bottom landing, next to the bridge.

-> steps_menu

# market
[b]◈ BLACK PIKE MARKET[/b]

? !bp_market_seen: Black Pike Market doesn't have any stalls. The traders pull their carts up in a row at the foot of the storehouse steps, let down the back boards, and sell straight off them.

? !bp_market_seen: You can get grain, onions, cabbages and turnips here, and bread, cheese, meat and oil. One cart has nothing on it but hides and leather from the tanneries. The stone trough is at the near end of the row, and the storehouse stands over all of it, with its big doors at the top of the steps.
? bp_market_seen: The carts are pulled up in a row at the foot of the storehouse steps, with their back boards down and their goods laid out.

? (weather = rain or weather = storm): It's raining. The traders have pulled canvas over anything that can't get wet, and water is dripping off the carts.
? weather = sleet: Sleet is coming down, and the traders have pulled canvas over most of their goods.
? weather = snow: It's snowing. The traders have to brush off their goods before anybody can see what they're selling.
? weather = fog: The fog is so thick that you can't see from one end of the row to the other.
? time = dusk and weather = clear: The sun is still on the very top of the peak, but it's getting dark down here by the carts.
? time != dusk and weather = clear and season = winter: The sky is blue, but the sun can't get over the peak, and it's freezing here in the shade.
? time != dusk and weather = clear and season != winter: The sun is out, and it's shining on the carts and the storehouse steps.
? (weather = overcast or weather = blizzard): The sky is grey, and there's cloud all around the peak.

? weather != rain and weather != sleet and weather != storm and ground = sodden: Somebody has thrown straw down over the worst of the puddles.
? weather != rain and weather != sleet and weather != storm and ground = wet: The cobbles are still wet.

? !bp_market_seen: A trader with flour all down her front waves you over. "Are you buying or selling?" she asks.

? !bp_market_seen: "I'm only looking," you say.

? !bp_market_seen: "That's what they all say. Then they go home with a cheese."
? bp_market_seen and time = dusk: Most of the traders are packing up. One of them is still shouting that he isn't taking his bread home again.
? market_day and bp_market_seen and time != dusk: People have come in from the villages, and there are extra carts parked all the way down to the gate. You have to wait your turn to get near any of them.
? bp_market_seen and !market_day and time != dusk and season = autumn and (v = 1 or v = 5): People are buying food for the whole winter. A man goes past with a sack of onions on each shoulder, and then he comes back for two more.
? bp_market_seen and !market_day and time != dusk and season = winter and (v = 1 or v = 5): The traders are stamping their feet to stay warm. One of them has got into the back of his cart and wrapped himself in the hides he's selling.
? bp_market_seen and !market_day and time != dusk and (season = spring or season = summer) and (v = 1 or v = 5): One trader has sold everything he brought, and he's asleep in the back of his cart.
? bp_market_seen and !market_day and time != dusk and (v = 2 or v = 6): Two tanners are lifting a stack of raw hides down off a cart. Everybody else has moved away from the smell.
? bp_market_seen and !market_day and time != dusk and v = 3: An old man is going through a whole basket of turnips, one at a time. The woman selling them has given up watching him.
? bp_market_seen and !market_day and time != dusk and v = 4: Two carters are buying bread and cheese for the road north, and arguing about which of them paid last time.

set bp_market_seen

- ⚖ Settle up with the traders. -> market_settle
- Go back to the main street. -> street_from_market

# market_settle
(In the game, the trade panel is open beside this page. Pick what happened.)

- You bought something. -> mk_bought
- You sold something. -> mk_sold
- You did both. -> mk_both
- You picked nothing. -> mk_none
- You couldn't afford it. -> mk_short

# mk_bought
You go along the row and pay for what you picked out.
=== Go back along the row of carts. -> market

# mk_sold
You take your goods from cart to cart until they're all sold. Every trader tells you that the last one paid you too much.
=== Go back along the row of carts. -> market

# mk_both
You go from cart to cart, selling what you brought and paying for what you picked out.
=== Go back along the row of carts. -> market

# mk_none
You haven't picked anything out, so there's nothing to pay for.
=== Go back along the row of carts. -> market

# mk_short
You count your coin, and there isn't enough of it. The traders put everything back on their carts.
=== Go back along the row of carts. -> market

# market_shut
[b]◈ BLACK PIKE MARKET[/b]

? (weather = storm or weather = blizzard): Nobody is trying to sell anything in this weather. The carts have been roped down at the foot of the storehouse steps, and the traders have gone inside.
? weather != storm and weather != blizzard: The traders have gone home for the night. A few empty carts are parked at the foot of the storehouse steps.

-> street_menu

# inn
[b]◈ THE BREAD CART INN[/b]

? !met_marit: The sign hanging from the porch is a painting of a cart, piled so high with loaves that a real one would have tipped over.

? !met_marit: Inside there's one big stone hall, with black beams high up over your head. Rows of heavy tables and benches run down the middle of it. The fireplace on the left is wide enough to park a cart in, with a black pot hanging over the fire, and the bar is on the right with the barrels behind it. A door at the far end opens onto the stable yard. The whole room smells of smoke and new bread.
? met_marit: The big stone hall has the fire down one side and the bar down the other, with the rows of tables in between.

? (weather = storm or weather = blizzard): The wind howls over the chimney, and now and then it blows a puff of smoke back into the room.
? weather = rain: You can hear the rain drumming on the roof of the porch.
? weather = sleet: Sleet taps on the windows.
? weather = snow: Snow has built up in the corners of the windows.
? weather = fog: The windows are solid grey with fog.
? (weather = clear or weather = overcast) and ground != dry: The floor is wet just inside the door, where everybody stamps their boots.

? !met_marit and (weather = storm or weather = blizzard): The benches are full of people waiting for the weather to pass, and their bags are all over the floor.
? !met_marit and time = pre-dawn and weather != storm and weather != blizzard: A few people are eating by lamplight, with their coats already on.
? !met_marit and time = morning and weather != storm and weather != blizzard: Most of the benches are empty, and the tables still have last night's mugs on them.
? !met_marit and time = dusk and weather != storm and weather != blizzard: People are coming in from the street and looking for a place to sit.
? !met_marit and time = night and weather != storm and weather != blizzard: The benches are packed, and everybody is talking at once.
? !met_marit and (time = midday or time = afternoon) and weather != storm and weather != blizzard: About half the benches are taken. Most people are eating, and one man has gone to sleep next to his plate.
? met_marit and (weather = storm or weather = blizzard): The benches are full of people who can't go anywhere, and Marit is climbing over their bags with a jug in each hand.
? met_marit and time = pre-dawn and weather != storm and weather != blizzard: Marit is handing out hot porridge to a line of carters, and asking each one where he's headed.
? met_marit and time = morning and weather != storm and weather != blizzard: Marit waves at you with a cloth and goes on wiping down the tables.
? met_marit and time = dusk and weather != storm and weather != blizzard: The room is filling up, and Marit is trying to listen to two people's news at the same time.
? met_marit and time = night and weather != storm and weather != blizzard: Every bench is taken. Marit has the fiddle down off the wall, and some of the regulars are already looking at the door.
? met_marit and (time = midday or time = afternoon) and weather != storm and weather != blizzard: The old man by the fire turns his head to listen to you cross the floor, and nods. He knows your walk by now.

? !met_marit: An old man is sitting by the fire with his face turned toward the door. His eyes have clouded over, and he's listening to you walk.

? !met_marit: "That's nobody I know!" he calls out.

? !met_marit: "Thank you, Uncle!" The woman behind the bar is tall and somewhere in her twenties, with fair hair cropped short. She's already looking you over. "Did you come up from Stonewatch, or down from the villages? How's the road? You didn't pass anybody with a broken wheel, did you?"

? !met_marit: "Do I get a drink before the questions, or after?"

? !met_marit: "You can have it during." She laughs, and you see that one of her front teeth is chipped. She catches you looking. "A carter swore to me his silver was good, so I bit it to make sure."

? !met_marit: "Please tell me it wasn't."

? !met_marit: "It was very good silver. He felt terrible about it. He still brings me apples." She wipes her hand on her apron and holds it out to you across the bar. "Marit Holmgren. This is my place."

? !met_marit: You shake it. "${name}. I'll pay in copper, to be safe."

set met_marit
-> inn_menu

# inn_menu
- [2 Copper Bits] Buy a bowl of mutton stew and bread. [~20 min] [+2 Temp HP, +1 CON for 4h] -> stew
- [2 Copper Bits] Buy a mug of black ale. [~10 min] [+1 CHA for 4h] -> ale
- if !(bp_in_asked_name and bp_in_asked_road and bp_in_asked_fiddle): Talk with Marit Holmgren. -> marit
- if has_room: Go up to your room. -> room
- if !has_room: [5 Copper Bits] Take a room for 24 hours. -> rent
- Go out to the stable yard. -> yard
- Go back out to the street. -> street_from_inn

# stew
? !bp_in_had_stew: Marit puts down a bowl of mutton and barley with half a loaf balanced on top. The stew is hot and salty, and there's plenty of it. The bread is dark and heavy, with a crust you have to fight. An inn with that sign outside has to get the bread right, and this one does.
? bp_in_had_stew: The stew is mutton and barley again, and the bread is still warm in the middle. You use the last of the crust to wipe out the bowl.

[b][Meal Eaten: +2 Temporary HP | Mutton Stew and Bread (+1 CON for 4 Hours)][/b]
set bp_in_had_stew
-> inn_menu

# ale
The ale is as black as the mountain outside, and it tastes a little of burnt toast. By the bottom of the mug you've decided that you like that.

[b][Ale Drunk: +1 CHA for 4 Hours][/b]
-> inn_menu

# marit
You lean on the bar, and Marit comes over.

- if !bp_in_asked_name: "Most inns get a lion or a crown. How did yours end up with a cart of bread?" -> marit_name
- if !bp_in_asked_road: "You ask about the road like somebody who misses it." -> marit_road
- if !bp_in_asked_fiddle: "Is that your fiddle, or did somebody leave it to pay a bill?" -> marit_fiddle
- Let her get back to work. -> marit_bye

# marit_name
You point back at the door, and the painted sign hanging outside it. "Most inns get a lion or a crown. How did yours end up with a cart of bread?"

"That cart bought the gate," Marit says. "In 398 there were still imperial soldiers on it, and nobody had paid them for months. House Karr's men turned up with a cartload of bread. The soldiers took the bread, opened the gate and went home."

"The Empire built that whole wall, and it went for a cart of bread? Somebody in the capital must have choked on his dinner."

"Everybody from the south says it was a bad trade. I don't think it was. They were hungry, and nobody was coming to help them." She shrugs. "What else would you ask for?"

"I'd have asked for some cheese to go with it," you say. "But nobody got killed, and everybody got to eat. I can think of worse ways to lose a gate."

"That's why it's on the sign," she says. "My uncle says it's the best bargain anybody ever made in this town, and nobody's come up with a better one yet."

set bp_in_asked_name
-> marit_next

# marit_road
"You ask about the road like somebody who misses it," you say.

Marit stops with a mug in her hand. "Is it that obvious?" She puts it down. "I used to drive a grain cart, from Stonewatch up to Brandreth and back. I started when I was seventeen. Then my uncle's eyes got bad, and I came home to help him for a week."

You look around at the tables, the barrels and the old man by the fire. "I don't think that was a week."

"It was five years ago." She doesn't sound sorry about it. "I was cold and wet half the time, and I slept under the cart. I don't miss that part. But I woke up in a different place every morning, and I liked that a lot."

"So now you get everybody else to tell you what's out there."

"Every one of them! A man told me the big pine on the Brandreth road came down. I used to stop and eat under that tree. I nearly cried, and he thought he'd said something wrong."

"The road's still there," you say. "You could take a few days and go see it for yourself."

"I say that every year. Then it's harvest and we're full, or it's winter and the snow's too deep." She looks over at the door. "Maybe next spring. I'd like to see how big the stump is."

set bp_in_asked_road
-> marit_next

# marit_fiddle
There's a fiddle hanging on the wall behind the bar, as far from the fire as it can get. You nod at it. "Is that your fiddle, or did somebody leave it to pay a bill?"

"Both!" She looks delighted that you asked. "He drank here for nine days, and then it turned out he didn't have any money. I couldn't find anybody to buy it, so I thought I'd learn to play it."

"And now you're the best fiddler in Black Pike."

"I'm the only one, and I'm terrible. So I only play when we're full. When it's quiet, people finish their drinks and go home. When it's full they've waited for a seat, and they don't want to give it up."

"That's a cruel thing to do to people who are paying you," you say. "I'd do exactly the same."

"I've got one song nearly right." She leans closer, as if somebody might steal it. "I'm not telling you which one. If you ever hear me play it, tell me what you think it is. If you get it right, I'm getting better."

"I might get it wrong."

"Then clap anyway."

set bp_in_asked_fiddle
-> marit_next

# marit_next
? (bp_in_asked_name and bp_in_asked_road and bp_in_asked_fiddle): Somebody shouts for Marit from the far end of the room, and she goes to see what they want.

- if !bp_in_asked_name: "Most inns get a lion or a crown. How did yours end up with a cart of bread?" -> marit_name
- if !bp_in_asked_road: "You ask about the road like somebody who misses it." -> marit_road
- if !bp_in_asked_fiddle: "Is that your fiddle, or did somebody leave it to pay a bill?" -> marit_fiddle
- if !(bp_in_asked_name and bp_in_asked_road and bp_in_asked_fiddle): Let her get back to work. -> marit_bye
- if (bp_in_asked_name and bp_in_asked_road and bp_in_asked_fiddle): [2 Copper Bits] Buy a bowl of mutton stew and bread. [~20 min] [+2 Temp HP, +1 CON for 4h] -> stew
- if (bp_in_asked_name and bp_in_asked_road and bp_in_asked_fiddle): [2 Copper Bits] Buy a mug of black ale. [~10 min] [+1 CHA for 4h] -> ale
- if (bp_in_asked_name and bp_in_asked_road and bp_in_asked_fiddle) and has_room: Go up to your room. -> room
- if (bp_in_asked_name and bp_in_asked_road and bp_in_asked_fiddle) and !has_room: [5 Copper Bits] Take a room for 24 hours. -> rent
- if (bp_in_asked_name and bp_in_asked_road and bp_in_asked_fiddle): Go out to the stable yard. -> yard
- if (bp_in_asked_name and bp_in_asked_road and bp_in_asked_fiddle): Go back out to the street. -> street_from_inn

# marit_bye
You let her get back to work, and she's asking the next man about the road before you've turned around.
-> inn_menu

# rent
You put five copper on the bar, and Marit swaps it for a key. She tells you it's the second door at the top of the stairs, and that the window sticks. You take the key and go up.

set has_room
-> room

# room
[b]◈ YOUR ROOM: THE BREAD CART INN[/b]

? !bp_in_room_seen: The room is tucked up under the roof, and the ceiling slopes down so low that you have to duck to look out of the window. There's a big wooden bed with a heavy fur over it, a chest, a stool, and a washstand with a jug and a clean towel.
? bp_in_room_seen: The ceiling slopes down over the big bed, and somebody has straightened the fur and filled the jug on the washstand.

? (weather = storm or weather = blizzard): The wind shakes the shutters as if it wants to be let in.
? weather = rain: The rain is loud on the slates, right over your head.
? weather = fog: There's nothing outside the window but fog.
? (weather = sleet or weather = snow): There's a cold draft from the window, and you're glad of the fur.
? (time = pre-dawn or time = night) and (weather = clear or weather = overcast): The shutters are closed, and a candle is burning on the washstand.
? time = dusk and (weather = clear or weather = overcast): From the window you can see lamps being lit along the street, and the ravine going dark behind them.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast): The window looks out over the street and the low wall, straight across the ravine to a cliff of black rock.

set bp_in_room_seen
-> room_menu

# room_menu
- Train in your room. -> train
- if time = night: Bar the door and sleep in the bed. [~8 Hours] -> sleep_night
- if time = pre-dawn: Bar the door and sleep in the bed. [~8 Hours] -> sleep_pre-dawn
- if time = morning: Bar the door and sleep in the bed. [~8 Hours] -> sleep_morning
- if time = midday: Bar the door and sleep in the bed. [~8 Hours] -> sleep_midday
- if time = afternoon: Bar the door and sleep in the bed. [~8 Hours] -> sleep_afternoon
- if time = dusk: Bar the door and sleep in the bed. [~8 Hours] -> sleep_dusk
- Wash at the basin. [~10 min] -> wash
- Go back downstairs. -> inn

# train
(In the game, this opens training.)
-> room_menu

# sleep_night
? (time = dusk or time = night): Somebody is playing the fiddle downstairs when you lie down. You pull the fur up over your ears, and after that you don't hear a thing.
? time != dusk and time != night: You close the shutters and pull the fur up over your ears. Carts go by in the street below, and you're asleep before you've counted three of them.
set time = morning
unset market_day
unset greyday
unset treated_today
unset gudrun_out
? (time = pre-dawn or time = morning): When you wake up, you can smell bread.
? (time = dusk or time = night): When you wake up it's getting loud downstairs.
? (time = midday or time = afternoon): When you wake up there's daylight around the edges of the shutters.

-> room_menu

# sleep_pre-dawn
? (time = dusk or time = night): Somebody is playing the fiddle downstairs when you lie down. You pull the fur up over your ears, and after that you don't hear a thing.
? time != dusk and time != night: You close the shutters and pull the fur up over your ears. Carts go by in the street below, and you're asleep before you've counted three of them.
set time = midday
unset market_day
unset greyday
unset treated_today
unset gudrun_out
? (time = pre-dawn or time = morning): When you wake up, you can smell bread.
? (time = dusk or time = night): When you wake up it's getting loud downstairs.
? (time = midday or time = afternoon): When you wake up there's daylight around the edges of the shutters.

-> room_menu

# sleep_morning
? (time = dusk or time = night): Somebody is playing the fiddle downstairs when you lie down. You pull the fur up over your ears, and after that you don't hear a thing.
? time != dusk and time != night: You close the shutters and pull the fur up over your ears. Carts go by in the street below, and you're asleep before you've counted three of them.
set time = afternoon
unset market_day
unset greyday
unset treated_today
unset gudrun_out
? (time = pre-dawn or time = morning): When you wake up, you can smell bread.
? (time = dusk or time = night): When you wake up it's getting loud downstairs.
? (time = midday or time = afternoon): When you wake up there's daylight around the edges of the shutters.

-> room_menu

# sleep_midday
? (time = dusk or time = night): Somebody is playing the fiddle downstairs when you lie down. You pull the fur up over your ears, and after that you don't hear a thing.
? time != dusk and time != night: You close the shutters and pull the fur up over your ears. Carts go by in the street below, and you're asleep before you've counted three of them.
set time = dusk
unset market_day
unset greyday
unset treated_today
unset gudrun_out
? (time = pre-dawn or time = morning): When you wake up, you can smell bread.
? (time = dusk or time = night): When you wake up it's getting loud downstairs.
? (time = midday or time = afternoon): When you wake up there's daylight around the edges of the shutters.

-> room_menu

# sleep_afternoon
? (time = dusk or time = night): Somebody is playing the fiddle downstairs when you lie down. You pull the fur up over your ears, and after that you don't hear a thing.
? time != dusk and time != night: You close the shutters and pull the fur up over your ears. Carts go by in the street below, and you're asleep before you've counted three of them.
set time = night
unset market_day
unset greyday
unset treated_today
unset gudrun_out
? (time = pre-dawn or time = morning): When you wake up, you can smell bread.
? (time = dusk or time = night): When you wake up it's getting loud downstairs.
? (time = midday or time = afternoon): When you wake up there's daylight around the edges of the shutters.

-> room_menu

# sleep_dusk
? (time = dusk or time = night): Somebody is playing the fiddle downstairs when you lie down. You pull the fur up over your ears, and after that you don't hear a thing.
? time != dusk and time != night: You close the shutters and pull the fur up over your ears. Carts go by in the street below, and you're asleep before you've counted three of them.
set time = pre-dawn
unset market_day
unset greyday
unset treated_today
unset gudrun_out
? (time = pre-dawn or time = morning): When you wake up, you can smell bread.
? (time = dusk or time = night): When you wake up it's getting loud downstairs.
? (time = midday or time = afternoon): When you wake up there's daylight around the edges of the shutters.

-> room_menu

# wash
The water in the jug is so cold that it makes your teeth hurt. You get it over with quickly, and you come out of it clean and very much awake.

[b][🧼 Washed Up: Hygiene Restored to Clean][/b]

-> room_menu

# yard
[b]◈ THE BREAD CART INN: STABLE YARD[/b]

? !bp_in_yard_seen: The stable yard is behind the inn, paved with the same dark stone as the street. A row of stalls runs down the left under a slate roof. There's a rail to tie horses to and a long trough of water in the middle. On the right, saddles and harness hang in an open shed, with firewood stacked at the end of it.
? bp_in_yard_seen: The stalls run down the left of the yard, with the trough in the middle and the harness shed on the right.

? (weather = storm or weather = blizzard): The wind can't get at you in here, but you can hear it going over the roofs.
? weather = rain: Rain pours off the edge of the stable roof and splashes on the stones.
? weather = sleet: Sleet is bouncing off the stones and floating in the trough.
? weather = snow: Snow is settling on the roofs, and there's a skin of ice on the trough.
? weather = fog: The fog is so thick that the last few stalls are only shapes.
? (time = pre-dawn or time = night) and (weather = clear or weather = overcast): One lantern is burning by the back door of the inn, and the rest of the yard is dark.
? time = dusk and (weather = clear or weather = overcast): The light is going, and the peak is black against what's left of it.
? (time = morning or time = midday or time = afternoon) and weather = clear: The sun has got over the roofs and into the corners of the yard.
? (time = morning or time = midday or time = afternoon) and weather = overcast: The sky over the yard is flat and grey.
? weather != rain and weather != sleet and weather != storm and ground = sodden: There are puddles between the stones from the last rain.

? (weather = storm or weather = blizzard): The horses are all in the stalls with their blankets on.
? (time = pre-dawn or time = night) and weather != storm and weather != blizzard: A horse snorts in one of the stalls, and another one answers it.
? time = morning and weather != storm and weather != blizzard: Two carters are hitching up their teams, and arguing about which of them gets to go out first.
? time = dusk and weather != storm and weather != blizzard: A boy is going down the row of stalls with an armful of hay, talking to each horse by name.
? (time = midday or time = afternoon) and weather != storm and weather != blizzard: A woman is checking her horse's feet, one after another, and the horse is trying to eat her hat.

set bp_in_yard_seen
-> yard_menu

# yard_menu
- if has_horse: Go over to the stalls to check on your horse. -> stalls
- Go back inside. -> inn
- Go back out to the street. -> street_from_inn

# stalls
(In the game, this opens the stable menu.)
-> yard_menu

# hall_shut
[b]◈ BLACK PIKE MUSTER HALL[/b]

The wide door is locked, and the windows are dark.
-> street_menu

# hall
[b]◈ BLACK PIKE MUSTER HALL[/b]

? !bp_hall_seen: Black Pike Muster Hall is where the town pays its dues and gets its papers stamped. A long oak counter runs from one side of the room to the other, and a red banner hangs over it. Each part of the counter has its own sign: a sack of grain for dues, a cart wheel for road tolls, a house for houses and fields, and a brass disc for contract work.

? !bp_hall_seen: Behind the counter there are shelves full of record books, a strongbox, and a big map of the barony. The door at the back goes to the Steward's office. On this side there are only benches, and a rope to show people where to line up.
? bp_hall_seen: The long counter runs across the hall under its four signs, with the shelves of record books behind it and the benches in front.

? (weather = storm or weather = blizzard): The wind is so strong that the big door shakes on its hinges.
? weather = rain: Rain is running down the windows, and the lamps over the counter are lit.
? weather = sleet: Sleet taps on the windows, and it's gloomy in here.
? weather = snow: Snow has piled up on the window ledges, and the people behind the counter are working in their gloves.
? weather = fog: The windows are grey with fog.
? time = dusk and (weather = clear or weather = overcast): It's getting dark outside, and the lamps over the counter are lit.
? time != dusk and weather = clear and season = winter: There's blue sky in the windows, but the sun is behind the peak, and none of it gets in here.
? time != dusk and weather = clear and season != winter: Sunlight comes in through the windows and lies across the floor.
? time != dusk and weather = overcast: The light from the windows is grey and flat.
? weather != rain and weather != sleet and weather != storm and ground = sodden: The floor is muddy from the door as far as the counter.

? !bp_hall_seen: Two guards are standing inside the door. One of them looks you over. "Contract work is on the right, under the brass disc," he says. "If you want the Steward, ask there first. He runs the town, so there's always a wait."

? met_arvid and (weather = storm or weather = blizzard): The benches are full of people waiting for the weather to pass. Arvid has carried one of the chairs out of his office for an old woman to sit on.
? !met_arvid and (weather = storm or weather = blizzard): The benches are full of people waiting for the weather to pass.
? weather != storm and weather != blizzard and season = autumn and (v = 1 or v = 3 or v = 5): Families are lined up to pay their dues with sacks of grain. A man weighs each sack, and another man writes it down.
? weather != storm and weather != blizzard and season = autumn and (v = 2 or v = 4 or v = 6): A young man with a pack on his back is at the counter, getting his name checked off before he leaves for the forts.
? weather != storm and weather != blizzard and season = winter and (v = 1 or v = 3 or v = 5): A carter is asking when the road north will be open. The man behind the counter is telling him, not for the first time, that nobody knows.
? weather != storm and weather != blizzard and season = winter and (v = 2 or v = 4 or v = 6): Two neighbors are at the counter, arguing about which of them has to shovel the snow between their houses.
? weather != storm and weather != blizzard and season = spring and (v = 1 or v = 3 or v = 5): A couple are at the counter with a new baby, getting the name written down. The baby is screaming.
? weather != storm and weather != blizzard and season = spring and (v = 2 or v = 4 or v = 6): Two farmers are arguing over where a fence should go. They've got one map of the field between them, and neither will let go of it.
? weather != storm and weather != blizzard and season = summer and (v = 1 or v = 3 or v = 5): A line of carters is waiting to get their passes stamped.
? weather != storm and weather != blizzard and season = summer and (v = 2 or v = 4 or v = 6): There's nobody in line. A man is counting silver out of the strongbox into even piles.

? met_arvid and time = dusk and weather != storm and weather != blizzard: The door of Arvid's office is open. He's lit the candles on his desk, and he's still reading.
? met_arvid and time = morning and weather != storm and weather != blizzard and season = autumn: The door of Arvid's office is open, and he's painting another name on the board.
? met_arvid and time = morning and weather != storm and weather != blizzard and season != autumn: The door of Arvid's office is open, and he's dragging the pear tree over to the other window.
? met_arvid and time = midday and weather != storm and weather != blizzard and (v = 1 or v = 3 or v = 5): Arvid has come out to the counter, and he's listening to a man who is counting something off on his fingers.
? (time != midday or (v != 1 and v != 3 and v != 5)) and met_arvid and time != morning and time != dusk and weather != storm and weather != blizzard: Arvid is at the shelves behind the counter, looking for something in one of the record books.

set bp_hall_seen
-> hall_menu

# hall_menu
- if met_arvid and !tested and !(bp_mh_asked_names and bp_mh_asked_hand and bp_mh_asked_tree and (!tested or bp_mh_asked_sign)): Ask to see Steward Lindgren. [~40 min] -> steward
- if met_arvid and tested and !(bp_mh_asked_names and bp_mh_asked_hand and bp_mh_asked_tree and (!tested or bp_mh_asked_sign)): Ask to see Steward Lindgren. [~15 min] -> steward
- if !met_arvid and !tested and !(bp_mh_asked_names and bp_mh_asked_hand and bp_mh_asked_tree and (!tested or bp_mh_asked_sign)): Ask to see the Steward. [~40 min] -> steward
- if !met_arvid and tested and !(bp_mh_asked_names and bp_mh_asked_hand and bp_mh_asked_tree and (!tested or bp_mh_asked_sign)): Ask to see the Steward. [~15 min] -> steward
- if has_insignia and !karr: Register your Insignia with House Karr. [~10 min] -> register
- if !has_insignia: [1 Silver Mark] Buy a Contractor's Insignia. [~10 min] -> buy
- if karr: Ask how you stand with House Karr. [~5 min] -> rank
- Read the notice board by the door. [~5 min] -> board
- Go back out to the street. -> street_from_hall

# register
? !bp_mh_table_met: The woman under the brass disc is heavyset, with short red hair and ink on both hands.

You put your Insignia down on the counter in front of her. "I'm looking for work in Stenmark," you say. "Can you register this with House Karr?"

? gault: She picks it up and reads it. "You work for House Gault."

? gault: "Sometimes. Is that a problem?"

? gault: "Not for me. We're short of people. If you finish the jobs you take from us, I don't care who else you work for."
? !gault and scales: She picks it up and reads it. "You've been working for the Gilded Scales. That's fine. A lot of people who come up here have."
? !gault and !scales: She picks it up and reads your name off it. "Yes. It won't take long."

Then she takes a heavy iron stamp out of a drawer and presses it down hard on the Insignia. When she lifts it, House Karr's mark is under your name.

"You're Hired," she says. "That means you work for coin. You don't owe the Baron any dues, and nobody can send you to the forts."

"I like that second part," you say.

"Everybody does. If somebody tries to tell you different, show them that."

"What do I owe you?"

"Nothing. You only pay if you need a new one." She hands it back to you. "The jobs are on the board by the door."

[b][🏷️ Insignia registered with House Karr: Hired][/b]

set bp_mh_table_met
set karr
-> hall_menu

# buy
? !bp_mh_table_met: The woman under the brass disc is heavyset, with short red hair and ink on both hands.

You put a silver mark down on the counter in front of her. "I'd like to buy a Contractor's Insignia," you say.

She takes a blank brass disc out of a box. "What's your name?"

"${name}."

She writes it on the brass with a gold pen, and the letters sink into the metal.

Then she takes a heavy iron stamp out of a drawer and presses it down hard on the Insignia. When she lifts it, House Karr's mark is under your name.

"You're Hired," she says. "That means you work for coin. You don't owe the Baron any dues, and nobody can send you to the forts."

"I like that second part," you say.

"Everybody does. If somebody tries to tell you different, show them that."

She gives you the disc. "Don't lose it. The jobs are on the board by the door."

[b][🏷️ Acquired: Contractor's Insignia (House Karr: Hired)][/b]

set bp_mh_table_met
set has_insignia
set karr
-> hall_menu

# rank
? !bp_mh_table_met: The woman under the brass disc is heavyset, with short red hair and ink on both hands.

You hand your Insignia over the counter. "How am I doing with House Karr?"

? !tested: She reads it. "You're Hired. You haven't finished any jobs for us yet."
? tested: She reads it. "You're Tested. You've finished 15 jobs for us."

"What comes after that?"

? !tested: "Tested. You need 15 more jobs. After that I can send you in to the Steward ahead of the others."
? tested: "Trusted. You need 20 more jobs, and you need a Steward or a fort captain to sign your Insignia. Ours is through that door."

set bp_mh_table_met
-> hall_menu

# board
[b]◈ BLACK PIKE MUSTER HALL: NOTICE BOARD[/b]

The board is on the wall by the door, behind the benches. Half of it is jobs. The other half is rewards for people who have run away, from their debts or from the forts. Each one has a name, an age and a sum of money, and says to bring them to the nearest fort. One is for a woman and her two sons.

(In the game, the jobs are listed here.)

- if karr and !tested: (Review only) Finish 15 jobs, so House Karr ranks you Tested. -> make_tested
- Step away from the board. -> hall

# make_tested
set tested
-> hall

# steward
? tested: The woman at the counter reads your Insignia, sees how much work you've done for House Karr, and tells you that you can go next. You only have to wait for the Steward to finish with the person he's talking to.
? !tested: The woman at the counter tells you to sit down on the benches and wait. There are people ahead of you, and the Steward lets each of them talk for as long as they want. It's more than half an hour before she lifts the flap in the counter and tells you to go in.

[b]◈ THE STEWARD'S OFFICE[/b]

? met_arvid: Arvid marks his place on the page and nods at one of the chairs.

? !met_arvid: The Steward's office is plain and tidy, with a big desk in the middle and two chairs in front of it for visitors. Record books and rolled-up papers fill the shelves down one side. On the wall behind the desk there's a wide black board with rows of names painted on it, and a small tree is standing in a tub by one of the windows.

? !met_arvid: The man at the desk is lean and stooped, and past fifty by the look of him, with a grey beard cut short. He's holding a page flat with his left hand, and two of the fingers are missing.

? !met_arvid: He reads to the bottom of the page before he looks up. "I don't know you," he says. "Sit down, please. What do you need?"

? !met_arvid: You take one of the chairs. "Nothing yet. I like to know who runs a town before I break any of its rules."

? !met_arvid: "Most people only come to see me after they've broken one." He says it quite seriously. "I'm Arvid Lindgren. I'm the Steward of Black Pike."

? !met_arvid: "${name}."

? !met_arvid: He writes your name down, and then he turns the page around so you can check the spelling.

? !met_arvid: "You spelled it right," you say. "Why do you need it written down?"

? !met_arvid: "I meet a lot of people, and I forget names. If you come back, I want to get yours right."

set met_arvid
-> steward_menu

# steward_menu
- if !bp_mh_asked_names: "Whose names are on that board?" -> arvid_names
- if !bp_mh_asked_hand: "What happened to your hand?" -> arvid_hand
- if !bp_mh_asked_tree: "I didn't expect to find a tree in here. Is it yours?" -> arvid_tree
- if tested and !bp_mh_asked_sign: "What would I have to do to get you to sign my Insignia?" -> arvid_sign
- Let him get back to work. -> arvid_bye

# arvid_names
You look up at the black board behind him. "Whose names are on that board?" you ask.

"They're from this town, and they're away serving in the Baron's forts. I read out their names at the door in autumn, and they leave the same day. Then I paint the board black again and write up the new names."

"You do it yourself? You're the Steward. You could pay somebody to do that."

"The last Steward paid a boy to do it. I'd rather do it myself." Arvid turns in his chair to look up at the board. "When people come home in spring, they come in here and scrub their own names off. I leave a bucket of water out for them. Their children like to help."

"But some of them don't come home."

"No. I send someone to tell the family, and remove the name the same day."

"I think I'd have let the boy do it," you say. "How many have you had to do?"

"Ninety-four. It's not something you forget easily."

"Then I hope you never have to do another one."

"So do I," he says.

set bp_mh_asked_names
-> arvid_next

# arvid_hand
"What happened to your hand?" you ask. "You can tell me it's none of my business."

"I don't mind. I lost the fingers to frostbite, in the winter of 413." He turns the hand over and looks at it. "I was one of the riders at the gate then. Snow blocked the road for nine weeks, and no food could get through from the south. People here were starving. We had a storehouse full of grain, but it was meant for the forts, and the Steward we had then wouldn't open it unless the Baron told him to. So he sent me to Karr's Keep to ask."

"People were starving next to a building full of grain, and he sent you off to ask for permission?"

"He was afraid the Baron would hang him if he opened it." Arvid lays the hand flat on the page again. "It's three days to Karr's Keep in summer. In that snow it took me twelve, and nearly as long to get home."

"What did the Baron say?"

"He told me to open the storehouse and feed everybody. He said it before I'd even finished asking." Arvid takes a moment before he goes on. "Nine people had starved to death when I left. By the time I got home, it was sixty-one."

"I'm sorry," you say. "You rode through more than three weeks of snow to get them that food. I don't know what else you could have done."

"I don't either. I still think about it." He straightens the page in front of him. "In spring the Baron offered me silver for making the ride. I told him I didn't want it. I asked him to let the Steward of Black Pike open the storehouse in a bad winter, without having to send anybody to ask. He agreed, and then he made me the Steward."

"Have you ever had to open it?"

"In two winters since then. Both times the captains at the forts wrote to me and complained that I was giving away their grain."

"Let them complain. Did anybody starve?"

"No. Nobody."

"Then you made a good deal," you say. "I'd have asked him for the silver as well, though."

Arvid thinks about that. "I didn't know I could ask for both," he says.

set bp_mh_asked_hand
-> arvid_next

# arvid_tree
You look over at the little tree by the window. "I didn't expect to find a tree in here," you say. "Is it yours?"

Arvid puts his pen down. "Yes. It's a pear tree. I saw a carter eating a pear on the storehouse steps, and I asked him if I could have the core. I planted the pips in a pot, and one of them grew."

"I'd have forgotten to water it by the end of the week."

"I was surprised it lived. I'm not good at growing things." He doesn't seem to mind saying so. "My family are farmers, in Haverdale. When I was fifteen, I planted a whole field of turnips too deep, and hardly any of them came up. My father told me to find some other kind of work."

"How many is hardly any?"

"Eleven turnips."

You manage not to laugh. "Well, that's a healthy tree. You should show it to your father."

"I did. He came to visit, and he told me it wasn't getting enough sun." Arvid looks over at it. "He was right. The peak blocks most of the light, so I drag the tub from one window to the other to follow the sun."

"All that work for a pear. Does it grow any?"

"It grew four last year. I ate one, and it was terrible. I gave the other three away, and everybody told me how nice they were."

"They were being polite," you say. "Give me one of the next ones, and I'll tell you honestly how bad it is."

He picks up his pen and writes something at the bottom of the page. You can read it upside down. It says [i]Give ${name} a pear.[/i]

set bp_mh_asked_tree
-> arvid_next

# arvid_sign
You put your Insignia down on his desk. "I've done plenty of jobs for House Karr, but I can't go up another rank until a Steward signs this. What would I have to do to get you to sign it?"

He picks it up and reads all of it. "You've done a lot of work," he says. "But these are all small jobs. If I sign this, I'm telling every captain and Steward in Stenmark that they can trust you with their lives. Delivering letters doesn't prove that to me."

"So what would?"

"Say something was killing people on the road, and my guards couldn't stop it. If you stopped it, I'd sign this the same day." He hands the Insignia back to you. "There's nothing like that for you to do today."

"That's fair," you say. "I wouldn't trust somebody with my life because he brought me a letter, either."

"If something does happen, come and see me," he says. "I'd be glad to have the help."

set bp_mh_asked_sign
-> arvid_next

# arvid_next
? (bp_mh_asked_names and bp_mh_asked_hand and bp_mh_asked_tree and (!tested or bp_mh_asked_sign)): Somebody else is waiting to see him, so you get up and give them the chair.

=== if (bp_mh_asked_names and bp_mh_asked_hand and bp_mh_asked_tree and (!tested or bp_mh_asked_sign)): Go back out to the hall. -> arvid_done
- if !bp_mh_asked_names: "Whose names are on that board?" -> arvid_names
- if !bp_mh_asked_hand: "What happened to your hand?" -> arvid_hand
- if !bp_mh_asked_tree: "I didn't expect to find a tree in here. Is it yours?" -> arvid_tree
- if tested and !bp_mh_asked_sign: "What would I have to do to get you to sign my Insignia?" -> arvid_sign
- if !(bp_mh_asked_names and bp_mh_asked_hand and bp_mh_asked_tree and (!tested or bp_mh_asked_sign)): Let him get back to work. -> arvid_bye

# arvid_bye
[b]◈ BLACK PIKE MUSTER HALL[/b]

You go back out to the hall and let him work. He's found his place on the page before you've shut the door.
-> hall_menu

# arvid_done
[b]◈ BLACK PIKE MUSTER HALL[/b]

You shut the office door behind you and go back out through the flap in the counter.
-> hall_menu
```
