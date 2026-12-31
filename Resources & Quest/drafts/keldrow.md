# Keldrow: the Whole Village · Playable Draft

Play this from the Story Boards server: `/draft#file=drafts/keldrow.md`. The plan is `KELDROW_PLAN.md`.

**What this is.** The second draft of Keldrow, written again from the start as a salt village: the lane, the White Bear inn, the Salt House, the Market and the Overseer's Hall, with every conversation. The spring and the beehives are part of the lane now. It's in the game (2026-12-31), and the White Bear was rewritten as a normal inn the same day.

**Every place has its picture now,** by day and by night.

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
| `flirted` | On: he offered to take Thyra to see the world |
| Any `_seen`, `met_` or `asked_` flag | Turn it off to read the first visit or a talk again |

## Things that only show up sometimes

- **The dice game** is on before dawn and at night, on its own page.
- **The Overseer** is in his hall from midday to dusk. In the morning he's in the salt house, counting baskets, and a soldier lets you in to read the notice board. At night the hall is locked.
- **The soldier at the bottom of the lane** looks through your pack when you leave, except in a storm or a blizzard. There's a short talk the first time and one line after that.
- **The market** is open from morning to dusk, and shut in a storm or a blizzard.
- **Washing in the pool** is a choice at the Salt House. The two old women are only there the first time you wash by day.
- **What the bees said.** Ask Bjarne what he says to his bees, sleep, and go back to him the next day.

## What the draft leaves out

- **Clock and money.** Time only moves when you sleep or change it yourself, and everything can be bought. The bed doesn't run out after 24 hours.
- **Panels.** The trade panel, the job list, training, filling a waterskin and looking after a horse are one line each.
- **Weather on the pictures.** The draft shows the plain day or night picture. The game adds rain, snow and fog on top of it.

```play
let name = Rowan
let repeats_ok = week
let known_names = Sigrid, Pike
let stand_ins = market_day, has_horse

# start
[b]KELDROW · PLAY DRAFT[/b]

The whole village, written again from the start. None of it is in the game yet.

- Start on a clear autumn afternoon, with everything open. -> quick
- Start on a clear autumn night, when the dice are out. -> quick_night
- Pick the season, the hour and the weather. -> pick_season

# quick
set season = autumn
set time = afternoon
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

- Before dawn. The hall and the market are shut. -> t_before
- Morning. The hall is open, but only for the notice board. -> t_morning
- Midday. -> t_midday
- Afternoon. -> t_afternoon
- Dusk. -> t_dusk
- Night. The hall and the market are shut. -> t_night

# t_before
set time = pre-dawn
set v = 1
unset bees_today
-> pick_weather

# t_morning
set time = morning
set v = 1
unset bees_today
-> pick_weather

# t_midday
set time = midday
set v = 2
unset bees_today
-> pick_weather

# t_afternoon
set time = afternoon
set v = 4
unset bees_today
-> pick_weather

# t_dusk
set time = dusk
set v = 1
unset bees_today
-> pick_weather

# t_night
set time = night
set v = 1
unset bees_today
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
- A storm. The market is shut, and so is the pool. -> w_storm
- A blizzard. The market is shut, and so is the pool. -> w_blizzard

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
- if !in_town: Enter Keldrow with a Contractor's Insignia. -> way_insignia
- if !in_town: Enter Keldrow without a Contractor's Insignia. -> way_none

# way_insignia
set has_insignia
set in_town
-> arrive

# way_none
unset has_insignia
set in_town
-> arrive

# arrive
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW[/b]

? !kd_arrival_seen and (weather = storm or weather = blizzard): You come up the lane with your head down. Somebody opens a shutter just wide enough to shout through. "The door with the bear on it!" Then it slams.
? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): There's a soldier sitting on a wall at the bottom of the lane. He gets up when he sees you. "Are you carrying any salt?" he asks.

? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): "I've only just got here."

? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): "You're fine going in. It's coming out that I have to ask about." He has a look at your pack anyway. "If you buy any, make sure there's a stamp on the sack."

? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): "What if there isn't?"

? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): "Then somebody's stolen it from the Baron, and you've got it." He sits back down on his wall. "The inn's the one with the bear on the door."
? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): You've only gone a few steps up the lane when somebody holds up a lantern in front of you. It's a soldier, and he has a good look at your face, and then at your pack.

? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): "What are you looking for?" you ask.

? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): "Salt. You haven't got any." He lowers the lantern. "If you want a bed, it's the door with the bear on it. Go in quietly, or you'll wake all of them."
? kd_arrival_seen and (weather = storm or weather = blizzard): You come up the lane with your head down, holding on to the walls.
? kd_arrival_seen and (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): You walk up the lane in the dark. The soldier at the bottom of it holds up his lantern to see who you are, and lets you past.
? kd_arrival_seen and (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): You walk up the lane from the road. The soldier on the wall looks at your pack, and nods.

set kd_arrival_seen
-> street_layers

# street
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW[/b]

-> street_layers

# street_layers
? !kd_seen: Keldrow has about sixty stone houses, and it's easy to tell which ones are lived in, because they still have doors. Everything worth taking has been stripped from the others and used to mend the rest.

? !kd_seen: The lane runs up to a stone pool in the middle of the village, with steps down into it and warm water steaming inside. The White Bear is right beside it, long and low, with a white bear painted on the door. The next building up is the salt house. You can smell the smoke from here.

? !kd_seen: The Overseer's Hall is across the lane, and the padlock on its door is as big as your fist. The house next to it has been given a new door, and there are spears leaning behind the window, so that must be where the soldiers sleep.

? !kd_seen: Farther up there's a high stone wall with a row of straw beehives along the top of it, and after one last house, the mountain begins.
? kd_seen: The lane runs up between the houses to the steaming pool, with the White Bear and the salt house on one side and the Overseer's Hall on the other. The beehives are at the top end, under the mountain.

? weather = blizzard: You can't see across the lane for snow. The only bare ground is the strip around the spring, where the snow melts as it lands.
? weather = storm: Rain is coming down the lane sideways, and the wind is screaming over the chimneys.
? weather = rain: It's raining, and it's blowing in at the empty doorways and running across the floors.
? weather = sleet: Sleet is coming down, and it's piling up in all the empty doorways.
? weather = snow: It's snowing. There's white on everything except the pool and the ground around it.
? weather = fog: There's fog all the way up the lane, and you can't tell where it stops and the steam from the spring starts.
? (time = pre-dawn or time = night) and weather = clear: The stars are out, and the steam from the spring is white against the dark.
? (time = pre-dawn or time = night) and weather = overcast: There are no stars. The windows of the inn are all you've got to see by.
? time = dusk and weather = clear: The sun has gone from the lane, but the top of the mountain is still pink.
? (time = morning or time = midday or time = afternoon) and weather = clear and season = winter: The sun is out, but it's too low to get over the mountain, and the whole village is in shadow.
? (time = morning or time = midday or time = afternoon) and weather = clear and season != winter: The sun is out, and it's shining straight through some of the houses.
? (time != pre-dawn and time != night) and weather = overcast: The sky is low and grey, and the top of the mountain has gone into it.

? ((weather = clear or weather = overcast) or weather = fog) and ground = sodden: The lane is deep in mud. Old floorboards have been laid across the worst of it.
? ((weather = clear or weather = overcast) or weather = fog) and ground = wet: The lane is muddy, and there are puddles in some of the doorways.

? (weather = storm or weather = blizzard): Nobody's out except the soldier at the hall door, and he has pulled his cloak right over his head.
? (weather != storm and weather != blizzard) and time = pre-dawn: You can hear shoveling in the salt house. The rest of the village is asleep.
? (weather != storm and weather != blizzard) and time = dusk: People are changing over at the salt house. The ones coming out are red in the face, and the ones going in have brought their supper with them.
? (weather != storm and weather != blizzard) and time = night and v = 1: Somebody is snoring so loudly that you can hear it from the middle of the lane.
? (weather != storm and weather != blizzard) and time = night and v = 2: Somebody is singing in the salt house to stay awake. Somebody else is asking them to stop.
? (weather != storm and weather != blizzard) and time = night and v = 3: Two old women are walking home from the spring with wet hair. They're arm in arm, so that neither of them slips.
? (weather != storm and weather != blizzard) and time = night and v = 4: An owl is living in one of the empty houses. It looks out of the window at you.
? (weather != storm and weather != blizzard) and time = night and v = 5: Two men have come out of the salt house to cool down. They've taken their shirts off, and they're steaming.
? (weather != storm and weather != blizzard) and time = night and v = 6: The soldier outside the hall is walking up and down to keep his feet warm. He counts his steps under his breath.
? (time = morning or time = midday or time = afternoon) and (weather = fog or weather = rain or weather = sleet or weather = snow): There's hardly anybody out, and the ones who are have pulled sacks over their heads.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = spring: Two people are up on a roof, patching it with slates from the house next door.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = summer: Everybody who isn't working seems to be outside, and most of them are sitting around the spring with their feet in it.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = autumn: A man is taking up the floor in one of the empty houses, and he's stacking the boards outside his own.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = winter: Ashes have been put down on the path to every house that's lived in, so that nobody slips.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 1: An old man and an old woman are carrying a door up the lane between them. Every few steps they put it down and have a rest.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 2: Some children are playing hide-and-seek in the empty houses. There are so many places to hide that the girl who's looking has sat down in the lane and given up.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 3: A woman is hanging out her washing in the windows of the house next to hers. Nobody lives there to mind.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 4: Two men are dragging a sledge up to the salt house, piled high with peat. They've stopped to argue about whose turn it is to push.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 5: A wagon is being loaded outside the hall. One soldier counts the sacks as they go on, and then another one counts them again.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6: A dog goes into one empty house and comes out of a different one.

set kd_seen
-> street_menu

# street_menu
- if !met_thyra: [b]The White Bear[/b]: the inn beside the spring. [~5 min] -> inn_first
- if met_thyra: [b]The White Bear[/b]: the inn beside the spring. [~5 min] -> inn
- [b]The Salt House[/b]: the pans, and the warm pool outside. [~5 min] -> salt
- if (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): [b]Keldrow Market[/b]: in two of the empty houses. [~5 min] -> market
- if (weather = storm or weather = blizzard): [b]Keldrow Market[/b] (not in this weather). -> market_shut
- if (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): [b]Keldrow Market[/b] (shut until morning). -> market_shut
- if (time = midday or time = afternoon or time = dusk) and !met_ivar: [b]The Overseer's Hall[/b]: jobs, and the salt store. [~5 min] -> hall_first
- if (time = midday or time = afternoon or time = dusk) and met_ivar: [b]The Overseer's Hall[/b]: jobs, and the salt store. [~5 min] -> hall
- if time = morning: [b]The Overseer's Hall[/b]: jobs, and the salt store. [~5 min] -> hall_morning
- if (time = pre-dawn or time = night): [b]The Overseer's Hall[/b] (locked until morning). -> hall_shut
- if (weather != storm and weather != blizzard) and !kd_exit_seen: Leave Keldrow. -> leave_first
- if !((weather != storm and weather != blizzard) and !kd_exit_seen): Leave Keldrow. -> leave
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
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW[/b]

You go back out into the lane.
-> street_menu

# street_from_salt
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW[/b]

? !kd_salt_out: The soldier by the door has a look at your hands, and then he makes you shake out your sleeves. When he's happy, you go back out into the lane, and it feels twice as cold as it did before.
? !!kd_salt_out and (v = 1 or v = 3 or v = 5): You shake out your sleeves for the soldier and go back out into the lane.
? !!kd_salt_out and (v = 2 or v = 4 or v = 6): The soldier has a look at your hands and lets you go. It's freezing in the lane after the heat of the pans.

set kd_salt_out
-> street_menu

# street_from_spring
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW[/b]

You leave the pool and go back to the lane.
-> street_menu

# street_from_market
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW[/b]

You go back up the lane, past the empty houses.
-> street_menu

# street_from_hall
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW[/b]

You go back out, past the soldier on the door.
-> street_menu

# street_from_stable
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW[/b]

You go back out into the lane.
-> street_menu

# leave_first
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW[/b]

? (time != pre-dawn and time != night): The soldier at the bottom of the lane gets up off his wall and holds out his hand for your pack.
? (time = pre-dawn or time = night): The soldier at the bottom of the lane puts his lantern down on the wall and holds out his hand for your pack.

"I have to look at everybody who's going out," he says. "If there's any salt in here, it needs the Overseer's stamp on the sack." He takes your things out one at a time and puts them in a row along the wall.

"Does anybody ever try to sneak some out?" you ask.

"There was a man who went past me every morning on his way to dig peat, with a loaf of bread under his arm. He'd hollowed it out and filled it with salt. I'd never have known, but one morning I was hungry."

"What happened to him?"

"The Red Wardens have got him. Ten years."

"Ten years, for a loaf of bread?"

"I only had to report it. I didn't know they'd give him ten years." He puts your things back and hands you the pack. "You're all right. You can go."
set kd_exit_seen

(In the game, this goes to the map.)

- Come back up from the road. -> arrive
- Start again from the beginning. -> start

# leave
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW[/b]

? (weather = storm or weather = blizzard): You walk back down the lane to the road. There's nobody at the bottom of it in this weather.

? (weather != storm and weather != blizzard) and !!kd_exit_seen and (time = pre-dawn or time = night): The soldier at the bottom of the lane holds his lantern over your pack while he looks through it, and then he lets you go.
? (weather != storm and weather != blizzard) and !!kd_exit_seen and (time != pre-dawn and time != night) and (v = 1 or v = 3 or v = 5): The soldier at the bottom of the lane looks through your pack, gives it back to you, and sits down on his wall again.
? (weather != storm and weather != blizzard) and !!kd_exit_seen and (time != pre-dawn and time != night) and (v = 2 or v = 4 or v = 6): There's a cart at the bottom of the lane, and the soldier has his arm in a barrel of turnips, right up to the shoulder. He has a quick look in your pack with his other hand, and lets you go.
(In the game, this goes to the map.)

- Come back up from the road. -> arrive
- Start again from the beginning. -> start

# inn_first
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE WHITE BEAR[/b]

The door opens into a stone room with a long table down the middle and a big fire at the far end. There's a pot over the fire, and the whole place smells of beef.

? (weather = storm or weather = blizzard): The wind is moaning in the chimney.
? weather = rain: Rain is running down the windows.
? weather = sleet: Sleet is tapping on the windows.
? weather = snow: Snow is piling up on the windowsills.
? weather = fog: The windows are white with fog.
? (weather = clear or weather = overcast) and ground != dry: There's a row of muddy boots just inside the door.

A woman comes in from the back with a pile of sheets in her arms. She's about thirty, thin and freckled, with long brown hair tied up in a scarf.

"Shut the door," she says. "You're letting the warm out."

You shut it and hold your hands out toward the fire. "I can see why you'd want to hang on to it."

"You can have as much of it as you like, as long as that stays shut." She puts the sheets down on the end of the table. "There's salt beef in the pot, and a room's four coppers if you're staying. I'm Thyra."

"${name}."

"Where have you come from, ${name}? You can tell me while you eat."

? (time = pre-dawn or time = night): Four people are playing dice at the near end of the table.

set met_thyra
-> inn_menu

# inn
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE WHITE BEAR[/b]

A pot of salt beef is hanging over the fire, and the whole room smells of it.

? (weather = storm or weather = blizzard): The wind is moaning in the chimney.
? weather = rain: Rain is running down the windows.
? weather = sleet: Sleet is tapping on the windows.
? weather = snow: Snow is piling up on the windowsills.
? weather = fog: The windows are white with fog.
? (weather = clear or weather = overcast) and ground != dry: There's a row of muddy boots just inside the door.

? (weather = storm or weather = blizzard): The people from the draftier houses have come in to sit out the weather. The benches are full, and Thyra is climbing over everybody's legs with bowls of beef.
? (weather != storm and weather != blizzard) and time = pre-dawn: Some people have just finished at the salt house, and they're having their supper while everybody else is still in bed.
? (weather != storm and weather != blizzard) and time = morning: Two carters are finishing their breakfast, and Thyra is going past them with an armful of sheets.
? (weather != storm and weather != blizzard) and time = midday and (v = 1 or v = 3 or v = 5): Some people from the salt house have come in to eat. They've taken the seats that are farthest from the fire.
? (weather != storm and weather != blizzard) and time = midday and (v = 2 or v = 4 or v = 6): A carter is eating beside the fire, and Thyra is asking him about a bridge he crossed last week. She wants to know what it's made of.
? (weather != storm and weather != blizzard) and time = afternoon: It's quiet. Thyra is mending a sheet at the table, and a few people have stayed on after their dinner to talk to her.
? (weather != storm and weather != blizzard) and time = dusk: The benches are full. Thyra is going up and down the table with bowls of beef, and asking everybody where they've been.
? (weather != storm and weather != blizzard) and time = night: It's quieter now. Thyra is sitting beside the fire with some mending in her lap.

? flirted and v = 2 and (weather != storm and weather != blizzard): When she sees you, she pushes a piece of hair back under her scarf.
? flirted and v = 5 and (weather != storm and weather != blizzard): She has saved you the place nearest the fire.

? (time = pre-dawn or time = night): Four people are playing dice at the near end of the table.

-> inn_menu

# inn_menu
- [2 Copper Bits] Buy salt beef and turnips. [~20 min] [+2 Temp HP, +1 CON for 4h] -> beef
- [2 Copper Bits] Buy a mug of ale. [~10 min] [+1 CHA for 4h] -> ale
- if (time = pre-dawn or time = night): Take a seat at the dice game. -> dice
- if (!asked_bear or !asked_box or !asked_world): Talk with Thyra. -> thyra
- if has_bed: Go up to your room. -> bed
- if !has_bed: [4 Copper Bits] Take a room for 24 hours. -> rent
- Go through to the stable. -> stable
- Go back out into the lane. -> street_from_inn

# beef
? !had_beef: The beef has been in the pot so long that it comes apart when you look at it. There's bread and honey on the side. "Have a bite of one and then a bite of the other," Thyra tells you. You do, and she's right.
? had_beef: You have a bite of the beef, and then a bite of the bread and honey, and you go on like that until they're both gone.

[b][Meal Eaten: +2 Temporary HP | Salt Beef and Turnips (+1 CON for 4 Hours)][/b]
set had_beef
-> inn_menu

# ale
The ale has honey in it, and it's sweeter than you were expecting. It's gone before you've noticed.

[b][Ale Drunk: +1 CHA for 4 Hours][/b]
-> inn_menu

# dice
? (time = pre-dawn or time = night): bg stenmark_village_inn night
? (time != pre-dawn and time != night): bg stenmark_village_inn day
[b]◈ THE WHITE BEAR: DICE[/b]

? !dice_seen: Two of the players are off-duty soldiers, and the other two have just finished at the pans. They move up so that you can sit down on the bench. "It's four coppers," says one of the soldiers. "And we don't take salt."
? dice_seen: They move up so that you can sit down. It's four coppers a round.

set dice_seen
-> dice_menu

# dice_menu
- [4 Copper Bits] Play a round. [DC 10] [~15 min] -> pass: dice_won | fail: dice_lost
- Get up from the dice game. -> inn

# dice_won
? v = 1 or v = 3 or v = 5: You throw a pair of sixes. One of the soldiers swears, and the other one laughs at him.
? v = 2 or v = 4 or v = 6: It's close, and you win it on the last throw. They push the coins across the table to you.

[b][🎲 Dice Wager Won: +8 Copper Bits][/b]
-> dice_menu

# dice_lost
? v = 1 or v = 3 or v = 5: You throw a pair of ones, and all four of them laugh.
? v = 2 or v = 4 or v = 6: The dice are kinder to everybody else. One of the men from the pans takes your coins, and pats you on the arm.

[b][🎲 Dice Wager Lost: 4 Copper Bits][/b]
-> dice_menu

# thyra
Thyra sits down at the end of the table nearest the fire, and nods at the bench across from her.

-> thyra_ask

# thyra_ask
- if !asked_bear: Ask about the bear on the door. -> th_bear
- if !asked_box: Ask what people leave behind here. -> th_box
- if !asked_world: Ask if she ever gets a day off. -> th_world
- Let her get on with her work. -> thyra_bye

# thyra_next
? !(!asked_bear or !asked_box or !asked_world): Somebody calls out for more beef, and Thyra gets up to see to it.

- if !asked_bear: Ask about the bear on the door. -> th_bear
- if !asked_box: Ask what people leave behind here. -> th_box
- if !asked_world: Ask if she ever gets a day off. -> th_world
- if (!asked_bear or !asked_box or !asked_world): Let her get on with her work. -> thyra_bye

-> inn_menu

# thyra_bye
You get up and leave her to it.
-> inn_menu

# th_bear
"Is that the Winter Mother on your door?" you ask. "Somebody's rubbed her nose off."

"Everybody has. You're supposed to touch it on your way out when it's snowing, and then she'll see you home." She leans over and gives the pot a stir. "My grandfather painted her. The wind had taken the roof off the winter before, and he thought that if there was a bear on the door, she'd know this was her house and leave it alone."

"That sounds sensible to me. Did it work?"

"The roof came off again the same winter."

"What did he do?"

"He painted her bigger. He said she couldn't have seen it."

You look up at the beams. "It's still on, so she must've noticed."

"My mother always said it was because he'd used longer nails the second time." Thyra looks up at them as well. "I touch the nose anyway."

"I'll do the same. I'm not going to argue with a bear."

set asked_bear
-> thyra_next

# th_box
"People must leave some strange things behind in their rooms," you say.

She goes and gets a wooden box off a shelf, and puts it in your lap. It has one glove in it, a baby's rattle, a very bad painting of a cow, and a set of wooden teeth.

"Somebody forgot his teeth?"

"He came back for them, and then he forgot them again." She takes an old envelope out from the bottom of the box. There's nothing in it. "This was the best one. A drover left a letter under his pillow. It was to a woman in Hawkrigg, asking her to marry him. He'd written at the end that he was never going to send it."

"You read his letter?"

"I had to find out whose it was." She doesn't look very sorry about it. "So I sent it for him."

"You didn't."

"I gave it to the next person who was going that way. I couldn't sleep for a week. I kept thinking about him coming back in here and shouting at me."

"I would've shouted," you say. "Did he come back?"

"The next autumn, and he'd brought her with him. She told me how brave it was of him to send that letter. He was standing right behind her, and he'd gone bright red, and he didn't say a word." She puts the lid back on the box. "He left me a silver mark under the pillow."

"And she still doesn't know?"

"I've never told anybody except you. So if you're ever in Hawkrigg, you'd better not say anything either."

set asked_box
-> thyra_next

# th_world
"Do you ever get a day off?" you ask.

"I went to Wetherfell once, when my cousin got married."

"How was it?"

"It was lovely. I saw a hill I'd never seen before." She isn't joking. "That's the farthest I've ever been. I was born upstairs, and there's always somebody who wants feeding. So I ask everybody where they've come from."

"What have you learned so far?"

"There's a street in Brandreth that shines when it rains. There's a tower in Hawkrigg with no top on it. And one man told me that the sea's louder than the wind, and another man told me it doesn't make a sound, and I don't know who to believe." She leans across the table. "It's your turn. Where have you been that I haven't?"

- Tell her about the sea. -> tw_sea
- Tell her about a crowded city street. -> tw_crowd
- Make up a town for her. -> tw_lie
- Offer to take her to see it for herself. -> tw_come

# tw_sea
"They're both right," you say. "Some days it's so flat that you can hear people talking on a boat, and you can't even see the boat. Other days you can stand next to a man and shout, and he'll only see your mouth move."

"What color is it?"

"Grey, mostly."

"The last one said blue."

"Then he got lucky with the weather. It's blue for about a week, and everybody goes home and talks about that week."

"Grey," she says. She looks a bit let down. "What does it smell like?"

"Salt and fish."

"So it's like here, with fish."

"It's a lot like here. There's just more of it, and nobody's trying to boil it."

She laughs at that. "I'd still like to see it."

set asked_world
set world = sea
-> thyra_next

# tw_crowd
"Think of your lane," you say. "Now fill it with people, from one wall to the other, until you can't put your elbows out. Now do that to every lane for a mile in every direction."

"Where are they all going?"

"I've never found out. You can walk around all day and not see the same face twice."

"And none of them know who you are?"

"Not one. You could sit down in the middle of the street and cry, and they'd walk around you."

"That's horrible." She thinks about it for a moment. "I'd like to try it for an afternoon."

set asked_world
set world = crowd
-> thyra_next

# tw_lie
"There's a town in the south that's built on the back of a turtle," you say.

She puts her chin on her hand. "Is there?"

"It's a very old turtle. It only moves about once a year, and they ring a bell first, so that everybody can hold on to their plates."

"What does it eat?"

You hadn't got that far. "Tax collectors."

She laughs so hard that she has to put her hand over her mouth. "I nearly believed you," she says. "I would have, if you'd said cabbages."

"I'll remember that for the next innkeeper."

"No, you'll come back and tell me a real one."

set asked_world
set world = lie
-> thyra_next

# tw_come
"I could tell you about it," you say, "or you could come and look. I know the roads, and I'm very good company."

She laughs, and then she sees that you mean it. Her ears go pink. "Who's going to look after this place?"

"They've got beef and clean sheets. They'd last a few days."

"They'd have burned the beef by the first night, and let the fire go out by the second." She folds her hands in her lap, and then she unfolds them again. "Do you say this to every woman who tells you to shut the door?"

"Only the ones who feed me afterward."

"I feed everybody." She's still pink, but she looks you over again, and she takes longer about it this time. "Ask me again when I've found somebody who can cook."

set asked_world
set world = come
set flirted
-> thyra_next

# rent
You give Thyra four copper bits. "It's at the top of the stairs," she says. "There's another blanket in the chest if you're cold."

set has_bed
-> bed

# bed
? (time = pre-dawn or time = night): bg stenmark_town_inn_room night
? (time != pre-dawn and time != night): bg stenmark_town_inn_room day
[b]◈ YOUR ROOM: THE WHITE BEAR[/b]

? !bed_seen: Your room is up under the roof. There's a big wooden bed with a fur on it, a chest, a stool, and a washstand with a jug, a basin and a clean towel. The sheets have been mended so many times that there's more thread in them than sheet.
? bed_seen: The bed has been made again, and the jug on the washstand is full.

? (weather = storm or weather = blizzard): The wind is howling around the roof, and the shutters are rattling.
? weather = rain: Rain is running down the window.
? weather = sleet: Sleet is tapping on the window.
? weather = snow: Snow is piling up on the windowsill.
? weather = fog: The window is white with fog.
? (weather = clear or weather = overcast) and (time = pre-dawn or time = night): You can see the light of the salt house fires from the window.
? (weather = clear or weather = overcast) and (time != pre-dawn and time != night): You can see the steam coming off the pool from the window.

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
- Go back downstairs. -> inn

# train
(In the game, this opens training.)
-> bed_menu

# sleep_night
You lie down under the fur. The sheets smell of soap. Downstairs, Thyra is asking somebody where they've come from.

set time = morning
unset bees_today
When you wake up, you can smell hot bread.

-> bed_menu

# sleep_pre-dawn
You lie down under the fur, just as everybody else is starting to get up. You can hear them looking for their boots.

set time = midday
unset bees_today
When you wake up, a carter downstairs is telling Thyra about a bridge, and she's asking him to start again from the beginning.

-> bed_menu

# sleep_morning
You close the shutters and lie down under the fur. They don't keep out much of the light, but the bed's warm.

set time = afternoon
unset bees_today
When you wake up, two people downstairs are playing cards, and accusing each other of cheating.

-> bed_menu

# sleep_midday
You close the shutters and lie down under the fur. They don't keep out much of the light, but the bed's warm.

set time = dusk
unset bees_today
When you wake up, it's getting dark, and you can smell the beef from downstairs.

-> bed_menu

# sleep_afternoon
You close the shutters and lie down under the fur. They don't keep out much of the light, but the bed's warm.

set time = night
unset bees_today
When you wake up it's dark, and people are talking downstairs.

-> bed_menu

# sleep_dusk
You lie down under the fur. The sheets smell of soap. Downstairs, Thyra is asking somebody where they've come from.

set time = pre-dawn
unset bees_today
When you wake up it's still dark, and somebody downstairs is raking out the fire.

-> bed_menu

# wash
The water in the jug has been warmed over the fire. You wash at the basin, and dry yourself off with the towel.

[b][🧼 Washed Up: Hygiene Restored to Clean][/b]

-> bed_menu

# stable
? (time = pre-dawn or time = night): bg stenmark_village_stable night
? (time != pre-dawn and time != night): bg stenmark_village_stable day
[b]◈ THE WHITE BEAR: STABLE[/b]

? !stable_seen: There's a barn built onto the end of the inn, with wooden stalls down the left side and a water trough down the right. At the far end there's a ladder up to the hay, and a big double door that leads out to the yard and the well. Some of the stalls have been mended with old front doors, and one of them still has its knocker.
? stable_seen: There's clean straw in the stalls, and the trough is full.

? (weather = storm or weather = blizzard): The wind is roaring over the roof, but it's dry in here. Three goats have been brought in, and they've all got into the same stall.
? (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): It's dark, and something in the end stall is chewing.
? (weather != storm and weather != blizzard) and time = morning: A boy is filling the trough from a bucket. He gives the door with the knocker on it a knock as he goes past.
? (weather != storm and weather != blizzard) and (time = midday or time = afternoon): Two hens are asleep in the straw, and there's a goat up the ladder.
? (weather != storm and weather != blizzard) and time = dusk: The oxen from a salt wagon have been put in for the night. They take up two stalls each.

set stable_seen
-> stable_menu

# stable_menu
- if has_horse: Go over to the stalls to check on your horse. -> stable_horse
- Fill your waterskin at the well. -> waterskin
- if !met_thyra: Go back inside. -> inn_first
- if met_thyra: Go back inside. -> inn
- Go back out into the lane. -> street_from_stable

# stable_horse
(In the game, this opens the stalls, where you can brush, feed and shoe your horse, or pay what you owe.)
-> stable_menu

# waterskin
(In the game, this fills your waterskin.)
-> stable_menu

# salt
? (time = pre-dawn or time = night): bg stenmark_salt_house night
? (time != pre-dawn and time != night): bg stenmark_salt_house day
[b]◈ THE SALT HOUSE[/b]

? !kd_salt_seen: The heat hits you in the face as soon as you open the door. There are four iron pans in here, each of them as big as a cart and no deeper than your hand, and there's a fire burning under every one. A wooden channel comes in through the wall and fills them up from the spring.
? !!kd_salt_seen: The four iron pans are bubbling, and the fires are lit under all of them. It's so hot that your shirt sticks to you as you walk in.

? !kd_salt_seen and (time != pre-dawn and time != night): A soldier is sitting on a stool just inside the door, next to the baskets of wet salt. His face is bright red.
? !kd_salt_seen and (time = pre-dawn or time = night): A soldier is sitting on a stool just inside the door, next to the baskets of wet salt. It's so warm in here that he's having trouble staying awake.
? !!kd_salt_seen and (time != pre-dawn and time != night) and (v = 1 or v = 4): The soldier on the stool by the door has taken off everything that he's allowed to take off.
? !!kd_salt_seen and (time = pre-dawn or time = night) and (v = 1 or v = 3 or v = 5): The soldier on the stool by the door is sitting up very straight, with his eyes shut.
? !!kd_salt_seen and (time = pre-dawn or time = night) and (v = 2 or v = 4 or v = 6): The soldier by the door has opened it a crack, and he's sitting with his face in the gap.

? (weather = storm or weather = blizzard): You can't hear the weather at all in here. You can only hear the fires.
? weather = snow or weather = sleet: The snow on your shoulders has melted before you've shut the door.

? !kd_salt_seen: A woman is standing over the nearest pan, pulling a long wooden rake through the water. Wet white salt piles up in front of it. She lifts it out with a shovel, tips it into a basket, and sees you watching.

? !kd_salt_seen: "It looks like snow," you say.

? !kd_salt_seen: "It's a lot heavier than snow. You can have a go, if you don't believe me."

? !kd_salt_seen: You take the rake and give it a pull. It hardly moves. You try again with your whole back, and you get a heap about the size of a loaf. "How many of these do you do in a day?"

? !kd_salt_seen: "I stopped counting. It makes your arms hurt." She takes the rake back and does twice as much with one hand. "The mountain's full of salt. The water runs through it and brings some out with it, and we boil the water until it's gone. Then it drips in the baskets overnight, and it goes up over the fire to dry."

? !kd_salt_seen: "And you can't ever let the fires go out?"

? !kd_salt_seen: "If they go out, the pans crack. So somebody's here all night." She nods at the peat stacked against the wall. "All of that will be gone by the end of the week, and then we've got to dig some more."

? !kd_salt_seen: You look back at the soldier by the door. "Is he here all night as well?"

? !kd_salt_seen: "One of them always is. They think we'll go home with it in our shoes."

? !kd_salt_seen: "And do you?"

? !kd_salt_seen: "It hurts your feet," she says.
? !!kd_salt_seen and time = morning and !met_ivar: A heavy man with a key around his neck is walking along the row of baskets, counting them out loud. Nobody talks to him until he's finished.
? !!kd_salt_seen and time = morning and met_ivar: Ivar Dahl is walking along the row of baskets, counting them out loud. He holds up a hand to you, and gets to the end before he says good morning.
? !!kd_salt_seen and (time = midday or time = afternoon) and (v = 1 or v = 3 or v = 5): Two women are raking the same pan from opposite ends, and trying to get to the middle first.
? !!kd_salt_seen and (time = midday or time = afternoon) and (v = 2 or v = 4 or v = 6): A man is shoveling peat under the end pan. He's so covered in soot that you only notice him when he turns around.
? !!kd_salt_seen and time = dusk: The people who've finished are drinking water out of a bucket, one after another, and pouring what's left over their heads.
? !!kd_salt_seen and time = night: Somebody has put a pan of eggs on top of the salt to cook. There's exactly one each, and everybody's watching them.
? !!kd_salt_seen and time = pre-dawn: A man is asleep on a heap of empty sacks. The woman at the next pan pokes him with her rake every time his fire gets low.

set kd_salt_seen
-> salt_menu

# salt_menu
- Stand beside the pans and get warm. [~10 min] -> salt_warm
- if (weather != storm and weather != blizzard) and (time != pre-dawn and time != night) and !women_seen: Wash in the pool outside. [~30 min] -> bathe_first
- if (weather != storm and weather != blizzard) and !((time != pre-dawn and time != night) and !women_seen): Wash in the pool outside. [~30 min] -> bathe
- if (weather = storm or weather = blizzard): Wash in the pool outside (not in this weather). -> bathe_shut
- Go back out into the lane. -> street_from_salt

# salt_warm
You stand as close to the fires as you can, and you turn around when your front's done. By the time you've had enough, you can taste salt on your lips.

[b][Warmed Through: You're No Longer Cold][/b]
-> salt_menu

# bathe_first
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ THE SPRING[/b]

? !kd_pool_seen: The pool is only a few steps from the salt house. Warm water runs down into it out of the rock, and it has turned all of the stones around the edge orange. At one end it's deep enough to sit in up to your neck.
? kd_pool_seen: Steam is coming off the pool, and the orange stones around it are warm to stand on.

? (time = morning or time = midday or time = afternoon) and weather = clear: You can see all the way to the bottom. There are some coins down there, and a boot.

You scoop some of the water up in your hand and taste it. Two old women are sitting on the wall with their feet in the pool, and they watch you pull a face.

"Everybody does that," says one of them. "It's salt."

"I noticed. Is this what goes in the pans?"

"No, they fill the pans up there, where it comes out of the rock," says the other one. "This is just what's left over." She wiggles her toes in it. "And it's had our feet in it since breakfast."

You leave your clothes on the wall. They both turn their backs to be polite, and once you're in up to your neck, they turn around again and go on talking.

? (weather = snow or weather = sleet): Your face is freezing, and the rest of you is as warm as if you'd never got out of bed.
? weather = rain: The rain is cold on the top of your head, and the rest of you doesn't care.
? weather = fog: The fog and the steam close in all around you, and there's nothing left except the water.
? (weather = clear or weather = overcast) and season = winter: It's so cold out that your wet hair starts to freeze. You sink a bit lower.
? (weather = clear or weather = overcast) and season != winter: The heat gets into your shoulders first, and then your back. You stay in until your fingers have gone wrinkly.

When you've dried off, there's a fine white dust of salt all over your arms, and you brush it away.

[b][🧼 Washed Up: Hygiene Restored to Clean][/b]
[b][Warmed Through: You're No Longer Cold][/b]
set kd_pool_seen
set women_seen
-> pool_menu

# bathe
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ THE SPRING[/b]

? !kd_pool_seen: The pool is only a few steps from the salt house. Warm water runs down into it out of the rock, and it has turned all of the stones around the edge orange. At one end it's deep enough to sit in up to your neck.
? kd_pool_seen: Steam is coming off the pool, and the orange stones around it are warm to stand on.

? (time != pre-dawn and time != night) and (v = 1 or v = 4): Two old men have their feet in the water. They're arguing about a horse that one of them sold to the other when they were young.
? (time != pre-dawn and time != night) and (v = 2 or v = 5): Three people have come straight from the salt house and got in with their clothes on. They're only washing the soot off.
? (time != pre-dawn and time != night) and (v = 3 or v = 6): An old man is asleep in the deep end with his hat on. A little girl has been told to shout if he goes under.

? (time != pre-dawn and time != night): You leave your clothes on the wall and get in. Everybody moves over to make room for you.
? (time = pre-dawn or time = night): You leave your clothes on the wall and get in. Nobody else is here, so you lie on your back. There's so much salt in the water that you float without trying.

? (weather = snow or weather = sleet): Your face is freezing, and the rest of you is as warm as if you'd never got out of bed.
? weather = rain: The rain is cold on the top of your head, and the rest of you doesn't care.
? weather = fog: The fog and the steam close in all around you, and there's nothing left except the water.
? (weather = clear or weather = overcast) and season = winter: It's so cold out that your wet hair starts to freeze. You sink a bit lower.
? (weather = clear or weather = overcast) and season != winter: The heat gets into your shoulders first, and then your back. You stay in until your fingers have gone wrinkly.

When you've dried off, there's a fine white dust of salt all over your arms, and you brush it away.

[b][🧼 Washed Up: Hygiene Restored to Clean][/b]
[b][Warmed Through: You're No Longer Cold][/b]
set kd_pool_seen
-> pool_menu

# pool_menu
- Go back into the salt house. -> salt
- Go back to the lane. -> street_from_spring

# bathe_shut
? weather = storm: You put your head outside. The wind is throwing the water right over the wall of the pool, and you'd get a bath without having to get in.
? weather = blizzard: You put your head outside. You could get in. Getting out again, with your clothes under a foot of snow, would be the hard part.

-> salt_menu

# market
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW MARKET[/b]

? !kd_market_seen: Two of the empty houses near the bottom of the lane still have good roofs, so that's where the market is. The sellers stand inside, where the salt stays dry, and they sell to you through the windows.

? !kd_market_seen: There's a lot of salt, in sacks of every size. After that there's some honey, a basket of turnips, and not much else.
? !!kd_market_seen: The sellers are at the windows of their two empty houses, with the sacks of salt stacked up behind them.

? weather = rain: Rain is dripping off the edge of the roof, straight down the necks of the people who are buying.
? weather = sleet: Sleet is blowing in at the windows, and the sacks have been moved farther back.
? weather = snow: It's snowing, and every windowsill has been brushed clean for the goods.
? weather = fog: You have to go right up to each window to see what's in it.
? time = dusk and weather = clear: The light's going, and the sellers are starting to count their coins.
? (time = morning or time = midday or time = afternoon) and weather = clear: It's so bright out here that it takes you a moment to see who's standing at the windows.
? weather = overcast: Under this grey sky, the salt is the brightest thing in the lane.

? (weather = clear or weather = overcast) and ground != dry: Somebody has put straw down under the windows to soak up the mud.

? !kd_market_seen: "Hold out your hand," says the woman at the first window, and she drops a pinch of salt into it. "Go on."

? !kd_market_seen: You lick it off your palm. "It's very salty."

? !kd_market_seen: "It's the best salt in Stenmark."

? !kd_market_seen: "Who else makes it?"

? !kd_market_seen: "Nobody." She turns one of the sacks around to show you the ink stamp on the front, a mountain with three lines under it. "The Overseer stamps every sack himself. If anybody stops you on the road, show them that."
? !!kd_market_seen and time = dusk: The sellers are passing what they haven't sold back into the house, one sack at a time.
? !!kd_market_seen and time != dusk and market_day: There's a line at both windows. A cheesemaker from Wetherfell is buying four sacks at once, and the people behind her aren't happy about it.
? !!kd_market_seen and time != dusk and !market_day and (v = 1 or v = 4): The woman selling the salt is talking to the old man through the wall between their windows. He's whispering, so she keeps saying "What?"
? !!kd_market_seen and time != dusk and !market_day and (v = 2 or v = 5): A soldier is buying honey. He's asked for the smallest jar, and now he's asking if there's a smaller one.
? !!kd_market_seen and time != dusk and !market_day and (v = 3 or v = 6): A small boy is helping his grandmother sell turnips. He tells everybody that he doesn't like them.

set kd_market_seen
-> market_menu

# market_menu
(In the game, the Trade button opens the trade panel here, and buying and selling happen inside it.)

- if !met_bjarne: Go over to the old man at the second window. -> bjarne_first
- if met_bjarne and (!asked_bees or !asked_daughter or !asked_rings or (asked_bees and !bees_today and !bees_answer)): Talk with Bjarne Foss. -> bjarne
- Go back up the lane. -> street_from_market

# market_shut
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW MARKET[/b]

? (weather = storm or weather = blizzard): Boards have been nailed over the windows, and the salt has gone back to the hall until the weather's over.
? (weather != storm and weather != blizzard): There's nobody at the windows. All the salt has gone back to the hall for the night.

-> street_menu

# hall_first
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

? !kd_hall_seen: The soldier on the door looks at your hands and your pack, and then he lets you in.
? kd_hall_seen: The soldier on the door knows you by now, and he lets you in.

? !kd_hall_seen: It's one stone room, with a fireplace, a table and some chairs. There's a notice board beside the window, and the wall around it is covered in sheets of paper with nothing on them except numbers. You can smell salt, but you can't see it.
? kd_hall_seen: The fire is lit, and there's a new sheet of numbers on the wall.

? (weather = storm or weather = blizzard): The wind is shaking the window.
? weather = rain: Rain is running down the window.
? weather = sleet: Sleet is hitting the window.
? weather = snow: Snow has piled up along the bottom of the window.
? weather = fog: There's nothing to see in the window except fog.
? (weather = clear or weather = overcast) and ground != dry: There's mud on the floor from the door to the table.

A heavy man is standing at the table, running his finger down a list. He's about fifty, with a shaved head and small white burn scars all the way up his arms, and there's an iron key on a chain around his neck. He holds up his other hand to stop you from talking.

"Fifty-two," he says, when he gets to the bottom. "Sorry. If somebody talks to me before I get to the end, I have to start again."

"Fifty-two what?"

"Sacks." He points at the ceiling. Every beam in it has bent in the middle. "It's dry up there, over the fire. They're right above your head."

You take a step to the left.

"They're above that bit as well," he says. "I'm Ivar Dahl. I'm the Overseer."

? has_insignia: "${name}." You show him your Insignia, and he leans over to read it.
? !has_insignia: "${name}."

? has_insignia: "Good. The jobs are on the board there, and you can take any of them. When you've finished one, come and find me."
? !has_insignia: "If you're looking for work, the jobs are on the board there, but you'll need a Contractor's Insignia. They sell them at the Muster Hall in Black Pike."

set met_ivar
set kd_hall_seen
-> hall_menu

# hall
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

The fire is lit in the stone room, and the beams are still holding up the salt.

? (weather = storm or weather = blizzard): The wind is shaking the window.
? weather = rain: Rain is running down the window.
? weather = sleet: Sleet is hitting the window.
? weather = snow: Snow has piled up along the bottom of the window.
? weather = fog: There's nothing to see in the window except fog.
? (weather = clear or weather = overcast) and ground != dry: There's mud on the floor from the door to the table.

? time = midday: Ivar is stamping empty sacks at the table, one after another. There's a plate beside him with a cloth over it.
? time = afternoon and (v = 1 or v = 3 or v = 5): Ivar is up a ladder with his head through a hole in the ceiling, counting. He sticks one hand out to let you know he's seen you.
? time = afternoon and (v = 2 or v = 4 or v = 6): Ivar is working out some numbers on the back of an old list. He gets to the end, shakes his head, and goes through them again.
? time = dusk: Ivar is putting up a new sheet of numbers on the wall. He stands back to look at it, and he doesn't seem to like it.

-> hall_menu

# hall_menu
- Read the notice board beside the window. -> board
- if (!asked_salt or !asked_key or !asked_lunch): Talk with Ivar Dahl. -> ivar
- Read the sheets of numbers on the wall. -> hall_numbers
- Go back out to the lane. -> street_from_hall

# hall_numbers
There's one sheet for every month, and each of them has *80* written at the top. Underneath, somebody has put down what the village really made. *61. 74. 58. 66.* One of the older sheets says *83*, and there's a little star drawn next to it.
-> hall_menu

# hall_numbers_am
There's one sheet for every month, and each of them has *80* written at the top. Underneath, somebody has put down what the village really made. *61. 74. 58. 66.* One of the older sheets says *83*, and there's a little star drawn next to it.
-> hall_menu_morning

# hall_morning
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

? !kd_hall_seen: There's a soldier on the door. "The Overseer's in the salt house until midday, counting," he says. "You can come in and read the board, but I've got to watch you do it."
? kd_hall_seen and met_ivar: "Ivar's in the salt house until midday," says the soldier on the door. He lets you in, and he stands in the doorway behind you.
? kd_hall_seen and !met_ivar: "He's still in the salt house," says the soldier on the door. He lets you in, and he stands in the doorway behind you.

? !kd_hall_seen: It's one stone room, with a fireplace, a table and some chairs. There's a notice board beside the window, and the wall around it is covered in sheets of paper with nothing on them except numbers. You can smell salt, but you can't see it.
? kd_hall_seen: The fire is lit in the stone room, and there's nobody at the table.

? (weather = storm or weather = blizzard): The wind is shaking the window.
? weather = rain: Rain is running down the window.
? weather = sleet: Sleet is hitting the window.
? weather = snow: Snow has piled up along the bottom of the window.
? weather = fog: There's nothing to see in the window except fog.
? (weather = clear or weather = overcast) and ground != dry: There's mud on the floor from the door to the table.

set kd_hall_seen
-> hall_menu_morning

# hall_menu_morning
- Read the notice board beside the window. -> board
- Read the sheets of numbers on the wall. -> hall_numbers_am
- Go back out to the lane. -> street_from_hall

# hall_shut
? (time = pre-dawn or time = night): bg keldrow night
? (time != pre-dawn and time != night): bg keldrow day
[b]◈ KELDROW[/b]

The padlock is on, and there are two soldiers on the door instead of one. "Come back in the morning," one of them says.

-> street_menu

# ivar
Ivar pulls out a chair for you, and moves a covered plate out of the way to make some room on the table.

-> ivar_ask

# ivar_ask
- if !asked_salt: Ask who all the salt is for. -> iv_salt
- if !asked_key: Ask if he's ever lost the key. -> iv_key
- if !asked_lunch: Ask if he's going to eat his lunch. -> iv_lunch
- Let him get back to his numbers. -> ivar_bye

# ivar_next
? !(!asked_salt or !asked_key or !asked_lunch): The soldier on the door puts his head in to say that there's a wagon coming, and Ivar gets up to look for his list.

- if !asked_salt: Ask who all the salt is for. -> iv_salt
- if !asked_key: Ask if he's ever lost the key. -> iv_key
- if !asked_lunch: Ask if he's going to eat his lunch. -> iv_lunch
- if (!asked_salt or !asked_key or !asked_lunch): Let him get back to his numbers. -> ivar_bye

-> hall_menu

# ivar_bye
You put the chair back. Ivar finds his place on the list with one finger, and starts counting again.
-> hall_menu

# iv_salt
"That's a very big padlock for some salt," you say. "Who's it all for?"

"The Baron. It's his spring, they're his pans, and it's his salt. I just run it for him." Ivar sits down. "It's the only salt in Stenmark. The rest has to come all the way from the coast, and he has to pay for that."

"So he sells it?"

"He sells most of it. The forts get theirs first, because the soldiers live on salted meat all winter. After that it goes to every butcher and cheesemaker and tanner in Stenmark. He makes a lot of money out of this lane."

"So that's what all the soldiers are for."

"There are eight of them, and a sergeant. They'll do what I tell them, as long as it's about the salt."

"It doesn't look as if much of the money comes back here."

"No." He doesn't argue about it. "We owe him eighty sacks a month. That was easy enough when my father worked the pans. But there's fresh water getting into the spring, somewhere down in the rock, and there's a bit more of it every year. So we boil more water, and we burn more peat, and we end up with less salt."

"And it's still eighty sacks."

"It's still eighty. In a good month there's some left over, and people can sell it at the market. In a bad month I have to write down what we're short, and we owe that on top of the next eighty." He rubs his head with both hands. "The ones who got too far behind were conscripted. That means he can send you wherever he needs people until you've paid it off, and he needed them in the mine at Stainbeck. That's whose houses those are, out there."

"And you're the one who had to write the names down," you say. "I'm sorry. That's a hard thing to do to your own neighbors."

"I worked the pans with most of them. I think that's why he gave me the job. He knew I'd get the numbers right." He looks at the lists on the wall. "I write to him every autumn, and I ask him to come and taste the water."

"What does he say?"

"He says that if he lowers it for us, every village in Stenmark will find something wrong with its own dues."

"He's probably right about that."

"He is," says Ivar. "I still can't make eighty sacks."

set asked_salt
-> ivar_next

# iv_key
"Have you ever lost that key?" you ask.

Ivar looks over at the door to make sure it's shut. "Once."

"How long did it take you to notice?"

"No time at all. I'd been in the spring after supper, and when I got out, it wasn't around my neck." He lowers his voice. "There was a wagon coming for the salt in the morning. So I knocked on one door, and I told one person."

"One person, in a village this size?"

"By midnight the whole lane was in the water. There were grandmothers in there, feeling along the bottom with their toes. The soldier on the door came over to ask what was going on, and my wife told him that it was a holy night."

"Was it?"

"No. He took his boots off and got in."

You try not to laugh, and you don't manage it. "Did they find it?"

"They found two rings and somebody's teeth. The key was in my other coat." He puts his hand over his eyes. "I had to go back out there and tell them."

"What did they say?"

"Not much, that night. But it's been years now, and people still ask me which coat I'm wearing."

set asked_key
-> ivar_next

# iv_lunch
"Aren't you going to eat that?" you ask.

"In a minute." Ivar lifts the cloth off the plate. It's a pie, with a leaf made out of pastry on the top. "What does it smell like to you?"

You lean over it. "Beef and onions. It smells really good. Why?"

"I can't smell it. I can't taste it either. I stood over those pans for too many years, and one winter everything started to taste the same, and then it didn't taste of anything."

"I'm sorry," you say. "That's a rotten thing to lose."

"You get used to it. It's my wife I worry about. She's proud of her cooking, and I've never told her."

"She hasn't noticed?"

"I tell her it's delicious. If it's something new, I watch the children's faces first." He pushes the plate across the table to you. "You could help me out, though. Have a bite, and tell me what to say tonight."

You have a bite. Then you have another one, to be sure. "Tell her the pastry's perfect. And tell her you noticed the pepper."

"I noticed the pepper," Ivar says to himself. He says it again, with more feeling. "Is there a lot of it?"

"There's plenty. It's good, though."

"I noticed the pepper," he says, and he writes it down on the back of his hand.

set asked_lunch
-> ivar_next

# board
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL: NOTICE BOARD[/b]

? !kd_board_seen: The biggest notice is right in the middle of the board. It offers a reward for the name of anybody who's selling salt without a stamp.

? !kd_board_seen: The jobs are pinned up underneath it in straight rows. The rewards for runaways are down one side, and some of them have been there so long that the ink has faded.
? kd_board_seen: The jobs are pinned up in straight rows, underneath the big notice about stolen salt.

? !has_insignia: A card at the bottom says that you need a Contractor's Insignia to take any of these.

set kd_board_seen

(In the game, the jobs are listed here.)

=== if (time = midday or time = afternoon or time = dusk): Step away from the board… -> board_back
=== if time = morning: Step away from the board… -> board_back_morning

# board_back
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

You step away from the board. Ivar has lost his place on the list, and he starts again from the top.
-> hall_menu

# board_back_morning
bg stenmark_overseers_hall
[b]◈ THE OVERSEER'S HALL[/b]

You step away from the board. The soldier is still standing in the doorway.
-> hall_menu_morning

# bjarne_first
The old man takes up most of the window. He's very big and completely bald, with thick white eyebrows, and he must be well over seventy. He has three plain rings on, all on the same finger, and a row of little honey jars in front of him.

He leans out until his face is close to yours. "It's from up there," he whispers, and he points up the lane to where the beehives are. "I'm Bjarne Foss. I look after them."

"${name}," you whisper back. "Is it a secret?"

"Is what a secret?"

"The honey. We're whispering."

"Are we?" whispers Bjarne. He thinks about it. "It's the bees. They don't like a lot of noise, and I forget to stop."

set met_bjarne
-> bjarne_ask

# bjarne
Bjarne moves a few jars along so that he can lean on the windowsill.

-> bjarne_ask

# bjarne_ask
- if !asked_bees: Ask what he says to his bees. -> bj_bees
- if asked_bees and !bees_today and !bees_answer: Ask what the bees said about you. -> bj_answer
- if !asked_daughter: Ask if he has any family here. -> bj_daughter
- if !asked_rings: Ask about the three rings on his finger. -> bj_rings
- Leave him to sell his honey. -> bjarne_bye

# bjarne_next
? !(!asked_bees or !asked_daughter or !asked_rings or (asked_bees and !bees_today and !bees_answer)): Somebody comes up behind you to buy some honey, and Bjarne starts to count their coins. It takes him a while.

- if !asked_bees: Ask what he says to his bees. -> bj_bees
- if asked_bees and !bees_today and !bees_answer: Ask what the bees said about you. -> bj_answer
- if !asked_daughter: Ask if he has any family here. -> bj_daughter
- if !asked_rings: Ask about the three rings on his finger. -> bj_rings
- if (!asked_bees or !asked_daughter or !asked_rings or (asked_bees and !bees_today and !bees_answer)): Leave him to sell his honey. -> bjarne_bye

-> market_menu

# bjarne_bye
You move out of the way of the next customer. Bjarne puts his jars back in a straight line.
-> market_menu

# bj_bees
? season = winter: "Do you talk to your bees much?" you ask. "I'd have thought they were asleep in this weather."
? season != winter: "Do you talk to your bees much?" you ask.

? season = winter: "They're only resting. I go up every evening and tell them the news. You have to. Who's been born, who's died, who's put a new roof on. If nobody tells them, they get offended, and one day they all fly off and live somewhere else."
? season != winter: "Every evening. I tell them the news. You have to. Who's been born, who's died, who's put a new roof on. If nobody tells them, they get offended, and one day they all fly off and live somewhere else."

"I've known people like that."

"I got it from my wife's mother. She never lost a hive." He leans a bit farther out of the window and has a good look at you. "They'll want to hear about you tonight. What should I tell them?"

- Tell them you're only passing through. -> bw_passing
- Claim you're a good friend to have. -> bw_friend
- Call yourself the best-looking man in Keldrow. -> bw_handsome
- Admit that you're tired. -> bw_tired

# bw_passing
"Tell them I'm only passing through," you say.

"Only passing through," Bjarne whispers to himself, so that he'll remember it. "They won't mind that. So are they, most of the summer."

set asked_bees
set bees_today
set bees_word = passing
-> bjarne_next

# bw_friend
"Tell them I'm a good friend to have."

"They'll want to know who says so."

"I do."

"I'll tell them that as well," whispers Bjarne.

set asked_bees
set bees_today
set bees_word = friend
-> bjarne_next

# bw_handsome
"Tell them I'm the best-looking man in Keldrow."

Bjarne has another long look at you. "Have you met everybody?"

"Not yet."

"Then I'll tell them it's what you think so far," he whispers.

set asked_bees
set bees_today
set bees_word = handsome
-> bjarne_next

# bw_tired
"Tell them I'm tired," you say. You hadn't meant to say it.

Bjarne doesn't make anything of it. He finds an empty crate and passes it out to you through the window. You sit on it with your back against the wall, and for a while the two of you watch people go up and down the lane. "I'll tell them," he whispers.

set asked_bees
set bees_today
set bees_word = tired
-> bjarne_next

# bj_answer
? bees_word = passing: "Did you tell the bees about me?" you ask.
? bees_word = passing: "I said that you were only passing through." Bjarne looks at you for a moment. "And now I'll have to tell them that you came back."

? bees_word = friend: "What did the bees say?" you ask. "Do they want me for a friend?"
? bees_word = friend: "They'd like to see some proof," Bjarne whispers. "But they're not against it."

? bees_word = handsome: "What did the bees say about me?" you ask. "Did you tell them about my looks?"
? bees_word = handsome: "I did. They wanted to know what the others look like." He thinks about it. "So I told them, and they said you're probably right."

? bees_word = tired: "Did you tell the bees I was tired?" you ask.
? bees_word = tired: "I did. They said you should sit down." Bjarne passes the empty crate out through the window again. "I told them you already had, and they said to do it again."

set bees_answer
-> bjarne_next

# bj_daughter
"Have you got any family here?" you ask.

"This was my daughter's house." Bjarne pats the windowsill. "I put this window in for her. She and her husband got too far behind with what they owed, and the Baron sent them to the mine at Stainbeck to work it off. The little ones went with them."

"I'm sorry," you say. "Couldn't you go with her?"

"I asked. They wanted people who could swing a pick, and my knees are finished. I can't get up there to see her, either. And she never learned to write. It wouldn't help if she had, because I can't read."

"So you don't hear anything at all?"

"I hear from her every month." He points behind him. There are two jars of honey standing on a shelf, away from the others, and one of them has a bit of blue wool tied around it. "The salt wagon goes that way. That one's for her, and the other one's for the driver, so that hers gets there. When she's finished it, she sends me the jar back with something in it."

"What does she send?"

He feels around in his shirt pocket and holds out his hand. There's a tooth in it, a very small one. "That was in the last one. My grandson's about the right age for it," he whispers. "And the time before that, it was a curl of hair. It was red, and none of them have red hair. So there must be a new one."

"You've got a new grandchild," you say. "Congratulations."

"I have." He wipes his eyes with the back of his wrist, and he's smiling. "I told the bees the same night."

set asked_daughter
-> bjarne_next

# bj_rings
"You've got three wedding rings on," you say. "Is that one for each wife?"

"One for each wedding. There were only two wives."

"You'll have to explain that."

"I was a cattle drover. I'd go off when the snow melted and come home when it fell. One year I came home, and Sigrid told me she'd sold my chair, because nobody ever sat in it." He turns the first ring around. "We had a big argument about it. It wasn't really about the chair."

"No, it never is. So that was the end of it?"

"For a few years. I married a widow in Brandreth. She was a nice woman, but I talk to the cows in my sleep. She said there wasn't room in the bed." He turns the second ring. "Then my knees went, and I couldn't drive cattle any more. I came back here to ask Sigrid who she'd sold my chair to, so that I could buy it back."

"You came all this way for a chair?"

"That's what I told her. She let me in, and it was in the kitchen. It had been there the whole time." He's smiling. "So I sat down in it. We were married again by the spring, and I never went anywhere after that."

"She got what she wanted in the end, then."

"So did I. We had a lot of good years." He looks up the lane. "She's buried up there, behind the hives. I tell her the news as well."

set asked_rings
-> bjarne_next
```
