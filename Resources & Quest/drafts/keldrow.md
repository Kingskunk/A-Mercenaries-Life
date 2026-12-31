# Keldrow: the Whole Village · Playable Draft

Play this from the Story Boards server: `/draft#file=drafts/keldrow.md`. The plan is `KELDROW_PLAN.md`.

**What this is.** The first draft of Keldrow: the lane, the Winter-Wife's House, the Spring, the Beehives, the Notice Board and the House with the Bowl, with every conversation. Waiting for the designer's review. Nothing here is in the game.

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
| `bowl_seen` | On: he's been up to the last house and seen the supper on the doorstep |
| `lie_t`, `lie_b` | On: Thyra, or Bjarne, has told him the supper is for the Winter Mother |
| `bowl` | Empty, `fed` or `looked`: what he did about it |
| `told_today` | On: he did it today, so nothing has changed yet |
| `flirted` | On: he offered to take Thyra to see the world |
| Any `_seen`, `met_` or `asked_` flag | Turn it off to read the first visit or a talk again |

## Things that only show up sometimes

- **The supper on the doorstep.** Walk up the lane at dusk or at night, in any weather except a storm or a blizzard. Look at the bowl, then ask Thyra or Bjarne about it.
- **Leaving food.** Once either of them has told you the lie, go back to the bowl at dusk or at night. Then sleep, and go and see Thyra.
- **Going in to look.** On any night. Then sleep, and see how people treat you. You can own up to Thyra.
- **Before dawn** the bowl is still there, but it's empty.
- **Bjarne on the bowl.** He gives himself away if he's already told you that he tells the bees everything.
- **What you tell the bees** about yourself changes what he says to them when you come back.

## What the draft leaves out

- **Clock and money.** Time only moves when you sleep or change it yourself, and everything can be bought. The bed doesn't run out after 24 hours. Leaving food doesn't check that you have a ration.
- **Panels.** The job list, training, filling a waterskin and looking after a horse are one line each.
- **Pictures.** Keldrow's own aren't made yet. The road picture stands in for the lane, and Gudrun's kitchen in Black Pike stands in for Thyra's house.
- **Weather on the pictures.** The draft shows the plain day or night picture. The game adds rain, snow and fog on top of it.

```play
let name = Rowan
let repeats_ok = week
let known_names = Yrsa, Sigrid, Pike
let stand_ins = has_horse

# start
[b]KELDROW · PLAY DRAFT[/b]

The whole village: the lane, the Winter-Wife's House, the spring, the beehives, the notice board and the last house. None of it is in the game yet.

- Start on a clear autumn morning, with a Contractor's Insignia. -> quick
- Start on a clear autumn evening, when the supper goes out. -> quick_dusk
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
- Afternoon. -> t_afternoon
- Dusk. -> t_dusk
- Night. -> t_night

# t_before
set time = pre-dawn
set v = 1
unset told_today
unset food_today
unset honey_today
unset treated_today
-> pick_weather

# t_morning
set time = morning
set v = 1
unset told_today
unset food_today
unset honey_today
unset treated_today
-> pick_weather

# t_midday
set time = midday
set v = 2
unset told_today
unset food_today
unset honey_today
unset treated_today
-> pick_weather

# t_afternoon
set time = afternoon
set v = 4
unset told_today
unset food_today
unset honey_today
unset treated_today
-> pick_weather

# t_dusk
set time = dusk
set v = 1
unset told_today
unset food_today
unset honey_today
unset treated_today
-> pick_weather

# t_night
set time = night
set v = 1
unset told_today
unset food_today
unset honey_today
unset treated_today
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
- A storm. The spring, the beehives and the last house are shut. -> w_storm
- A blizzard. The spring, the beehives and the last house are shut. -> w_blizzard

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
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ KELDROW[/b]

? !kd_arrival_seen and (weather = storm or weather = blizzard): You come up the lane with your head down. Somebody opens a shutter just wide enough to shout through. "The door with the bear on it!" Then it slams.
? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): An old man is standing in a doorway at the bottom of the lane, peeling a turnip. "Which road did you come by?" he asks.

? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): "The long one. Is there a short one?"

? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): "No." He turns the turnip over. "You won't meet anybody else here. There's nobody about."

? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): "I didn't ask."

? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time != pre-dawn and time != night): "No," he says. "Well. There isn't."
? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): You've only gone a few steps up the lane when a shutter opens beside you. "Are you sick?" a woman asks.

? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): "Only tired."

? !kd_arrival_seen and (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): "Same door. It's the one with the bear on it." The shutter closes again.
? kd_arrival_seen and (weather = storm or weather = blizzard): You come up the lane with your head down, holding on to the walls.
? kd_arrival_seen and (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): You walk up the lane in the dark. A shutter opens a crack as you go past, and closes again.
? kd_arrival_seen and (weather != storm and weather != blizzard) and (time != pre-dawn and time != night) and !(bowl = looked and !told_today): You walk up the lane from the road. Somebody in a doorway lifts a hand to you.
? kd_arrival_seen and (weather != storm and weather != blizzard) and (time != pre-dawn and time != night) and (bowl = looked and !told_today): You walk up the lane from the road. People stand in their doorways and watch you come, and one or two of them go inside.

set kd_arrival_seen
-> street_layers

# street
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ KELDROW[/b]

-> street_layers

# street_layers
? !kd_seen: Keldrow has about sixty stone houses, and it's easy to tell which ones are lived in, because they still have doors. Everything worth taking has been stripped from the others and used to mend the rest.

? !kd_seen: The lane runs straight up to the spring in the middle of the village. The water comes up warm into a stone pool with steps down into it and a low wall around it. The Winter-Wife's House is right beside it, long and low, with a white bear painted on the door.

? !kd_seen: The Overseer's Hall is across from it, with a padlock on the door and a notice board on the wall outside. A row of straw beehives stands behind a high wall at the top end, and after one last house, the mountain begins.
? kd_seen: The lane runs up between the empty houses to the spring, with the Winter-Wife's House on one side and the locked hall on the other. The beehives are at the top end, under the mountain.

? weather = blizzard: You can't see across the lane for snow. The only bare ground is the strip around the spring, where the snow melts as it lands.
? weather = storm: Rain is coming down the lane sideways, and the wind is screaming over the chimneys.
? weather = rain: It's raining, and it's blowing in at the empty doorways and running across the floors.
? weather = sleet: Sleet is coming down, and it's piling up in all the empty doorways.
? weather = snow: It's snowing. There's white on everything except the pool and the ground around it.
? weather = fog: There's fog all the way up the lane, and you can't tell where it stops and the steam from the spring starts.
? (time = pre-dawn or time = night) and weather = clear: The stars are out, and the steam from the spring is white against the dark.
? (time = pre-dawn or time = night) and weather = overcast: There are no stars. A few lit windows near the spring are all you've got to see by.
? time = dusk and weather = clear: The sun has gone from the lane, but the top of the mountain is still pink.
? (time = morning or time = midday or time = afternoon) and weather = clear and season = winter: The sun is out, but it's too low to get over the mountain, and the whole village is in shadow.
? (time = morning or time = midday or time = afternoon) and weather = clear and season != winter: The sun is out, and it's shining straight through some of the houses.
? (time != pre-dawn and time != night) and weather = overcast: The sky is low and grey, and the top of the mountain has gone into it.

? ((weather = clear or weather = overcast) or weather = fog) and ground = sodden: The lane is deep in mud. Somebody has laid old floorboards across the worst of it.
? ((weather = clear or weather = overcast) or weather = fog) and ground = wet: The lane is muddy, and there are puddles in some of the doorways.

? (weather = storm or weather = blizzard): Nobody's out. There's smoke blowing off the chimney of the Winter-Wife's House, and a light in the window.
? (weather != storm and weather != blizzard) and time = pre-dawn: There's one window lit in the whole village, and it's in the Winter-Wife's House.
? (weather != storm and weather != blizzard) and time = dusk: People are going in for the night, and there's a smell of soup all the way up the lane.
? (weather != storm and weather != blizzard) and time = night and v = 1: Somebody is snoring so loudly that you can hear it from the middle of the lane.
? (weather != storm and weather != blizzard) and time = night and v = 2: Somebody is coughing behind a shutter. Somebody else tells them to go and see the girl about it, and stop being stubborn.
? (weather != storm and weather != blizzard) and time = night and v = 3: Two old women are walking home from the spring with wet hair. They're arm in arm, so that neither of them slips.
? (weather != storm and weather != blizzard) and time = night and v = 4: An owl is living in one of the empty houses. It looks out of the window at you.
? (weather != storm and weather != blizzard) and time = night and v = 5 and (bowl != looked): For a moment you think you can hear a baby crying. Then it stops, and nobody else in the lane seems to have heard it.
? (weather != storm and weather != blizzard) and time = night and v = 5 and !(bowl != looked): All the shutters in the lane are closed, and nobody's talking behind them.
? (weather != storm and weather != blizzard) and time = night and v = 6: An old man is going along the lane with a lantern, checking that the doors are shut on all the houses that have one.
? (time = morning or time = midday or time = afternoon) and (weather = fog or weather = rain or weather = sleet or weather = snow): There's hardly anybody out, and the ones who are have pulled sacks over their heads.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = spring: Two people are up on a roof, patching it with slates from the house next door.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = summer: Everybody seems to be outside, sitting on somebody else's doorstep.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = autumn: A man is taking up the floor in one of the empty houses, and stacking the boards for firewood.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and season = winter: Ashes have been put down on the path to every house that's lived in, so that nobody slips.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 1: An old man and an old woman are carrying a door up the lane between them. Every few steps they put it down and have a rest.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 2: Some children are playing hide-and-seek in the empty houses. There are so many places to hide that the girl who's looking has sat down in the lane and given up.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 3: A woman is hanging out her washing in the windows of the house next to hers. Nobody lives there to mind.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 4: The wall around the spring is full of old people with their feet in the water.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 5: A woman is beating a mattress in a doorway. When you look past her, she moves over, so that you can't see in.
? (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast) and v = 6: A dog goes into one empty house and comes out of a different one.

? (bowl = fed and !told_today) and fed_talk and (time = morning or time = midday or time = afternoon) and (weather = clear or weather = overcast): People say hello to you by name now.

? (weather != storm and weather != blizzard) and time = dusk and (bowl != looked) and !bowl_seen: A woman comes out of her house with a covered bowl in both hands. She carries it to the very top of the lane, puts it down on the doorstep of the last house, and hurries home. That house has no door, and there's no light in it.
? (weather != storm and weather != blizzard) and time = dusk and (bowl != looked) and bowl_seen: Somebody has already put the bowl out on the last doorstep.
? (weather != storm and weather != blizzard) and time = night and (bowl != looked) and !bowl_seen: At the very top of the lane, somebody has left a covered bowl on the doorstep of the last house. The house has no door, and there's no light in it.
? (weather != storm and weather != blizzard) and time = night and (bowl != looked) and bowl_seen: The bowl is out on the last doorstep, with its lid on.
? (weather != storm and weather != blizzard) and time = pre-dawn and (bowl != looked): You can just make out a bowl on the doorstep of the last house, at the very top of the lane.
? (weather != storm and weather != blizzard) and (time = pre-dawn or time = night) and !(bowl != looked): There's nothing on the doorstep of the last house.

set kd_seen
-> street_menu

# street_menu
- if !met_thyra: [b]The Winter-Wife's House[/b]: beside the spring, with the white bear on the door. [~5 min] -> house_first
- if met_thyra and (bowl = fed and !told_today and !fed_talk): [b]The Winter-Wife's House[/b]: beside the spring, with the white bear on the door. [~5 min] -> house_fed
- if met_thyra and !(bowl = fed and !told_today and !fed_talk): [b]The Winter-Wife's House[/b]: beside the spring, with the white bear on the door. [~5 min] -> house
- if (weather != storm and weather != blizzard): [b]The Spring[/b]: the stone pool in the middle of the village. [~5 min] -> spring
- if (weather = storm or weather = blizzard): [b]The Spring[/b] (not in this weather). -> spring_shut
- if (weather != storm and weather != blizzard) and (time != pre-dawn and time != night) and !met_bjarne: [b]The Beehives[/b]: at the top of the lane. [~5 min] -> bees_first
- if (weather != storm and weather != blizzard) and (time != pre-dawn and time != night) and met_bjarne: [b]The Beehives[/b]: at the top of the lane. [~5 min] -> bees
- if (weather = storm or weather = blizzard): [b]The Beehives[/b] (not in this weather). -> bees_shut
- if (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): [b]The Beehives[/b] (gone in for the night). -> bees_shut
- [b]The Notice Board[/b]: outside the locked hall. [~5 min] -> board
- if (weather != storm and weather != blizzard) and (time = dusk or (time = pre-dawn or time = night)) and (bowl != looked) and !food_today and !(bowl = fed and time = pre-dawn): [b]The House with the Bowl[/b]: the last house before the mountain. [~5 min] -> last_house
- Leave Keldrow. -> leave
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

# street_from_house
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ KELDROW[/b]

You go back out into the lane.
-> street_menu

# street_from_spring
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ KELDROW[/b]

You leave the spring and go back to the lane.
-> street_menu

# street_from_bees
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ KELDROW[/b]

You close the gate in the wall behind you and walk back down the lane.
-> street_menu

# street_from_board
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ KELDROW[/b]

You leave the board and step back into the lane.
-> street_menu

# street_from_last
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ KELDROW[/b]

You walk back down the lane, toward the spring.
-> street_menu

# street_from_stable
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ KELDROW[/b]

You go back out into the lane.
-> street_menu

# leave
You walk back down the lane to the road.

(In the game, this goes to the map.)

- Come back up from the road. -> arrive
- Start again from the beginning. -> start

# house_first
? (time = pre-dawn or time = night): bg stenmark_healers_house night
? (time != pre-dawn and time != night): bg stenmark_healers_house day
[b]◈ THE WINTER-WIFE'S HOUSE[/b]

The door opens into one long room. There are twelve beds in a row down the left side, with blankets hung between them, and a fire at the far end with a pot over it. Two of the beds have people in them. The others are empty, but every one of them has been made up, with clean sheets and the corner turned down.

? (weather = storm or weather = blizzard): The wind is moaning in the chimney.
? weather = rain: Rain is running down the windows.
? weather = sleet: Sleet is tapping on the windows.
? weather = snow: Snow is piling up on the windowsills.
? weather = fog: The windows are white with fog.
? (weather = clear or weather = overcast) and ground != dry: There's a row of muddy boots just inside the door.

? (time != pre-dawn and time != night): A woman is coming down the room toward you, and one of her feet lands harder than the other. She's about thirty, thin and freckled, with long brown hair tied up in a scarf and an iron brace on her left leg.
? (time = pre-dawn or time = night): A woman gets up from a chair beside the fire and comes down the room toward you. One of her feet lands harder than the other. She's about thirty, thin and freckled, with long brown hair tied up in a scarf and an iron brace on her left leg.

"Shut the door," she says. "Sit down there. What's wrong with you?"

"Nothing. I'm in excellent shape."

"Everybody says that." She turns your hands over and looks at them, and then she looks at your eyes. "When did you last sleep in a proper bed?"

"That depends on what you'd call a proper bed."

"One of these. It's two coppers, and soup's another two. If you're hurt, I'll see to that as well." She lets go of your hands. "I'm Thyra. I'm the winter-wife here."

"${name}. I was looking for the inn, but I think I've found it."

"You've found everything there is."

? (bowl = looked and !told_today): She doesn't smile when she says it. "Somebody saw you going into the last house," she adds, quietly, and she goes back to the fire.
? !(bowl = looked and !told_today): She goes back to the fire to stir the pot.
set met_thyra
-> house_menu

# house
? (time = pre-dawn or time = night): bg stenmark_healers_house night
? (time != pre-dawn and time != night): bg stenmark_healers_house day
[b]◈ THE WINTER-WIFE'S HOUSE[/b]

There's a fire at the far end of the long room, and a pot over it. Most of the twelve beds are empty, and all of them are made.

? (weather = storm or weather = blizzard): The wind is moaning in the chimney.
? weather = rain: Rain is running down the windows.
? weather = sleet: Sleet is tapping on the windows.
? weather = snow: Snow is piling up on the windowsills.
? weather = fog: The windows are white with fog.
? (weather = clear or weather = overcast) and ground != dry: There's a row of muddy boots just inside the door.

? (bowl = looked and !told_today and !said_sorry): Thyra sees that it's you, and goes on with what she was doing. The people in the beds stop talking.
? !(bowl = looked and !told_today and !said_sorry) and (weather = storm or weather = blizzard): The people from the draftier houses have come in to sit out the weather. They're on the ends of the beds, and Thyra keeps telling them to get off the clean sheets.
? !(bowl = looked and !told_today and !said_sorry) and (weather != storm and weather != blizzard) and time = pre-dawn: Thyra is awake already. She's putting wood on the fire, one piece at a time, so as not to wake anybody.
? !(bowl = looked and !told_today and !said_sorry) and (weather != storm and weather != blizzard) and time = morning: Thyra is making the empty beds. She shakes out each sheet, whether it's been slept in or not.
? !(bowl = looked and !told_today and !said_sorry) and (weather != storm and weather != blizzard) and time = midday and (v = 1 or v = 3 or v = 5): Thyra is changing the bandage on an old woman's foot, and telling her what she thinks of her shoes.
? !(bowl = looked and !told_today and !said_sorry) and (weather != storm and weather != blizzard) and time = midday and (v = 2 or v = 4 or v = 6): Thyra is listening to an old man's chest with her ear against his back. He's trying to talk to her, and she tells him to breathe instead.
? !(bowl = looked and !told_today and !said_sorry) and (weather != storm and weather != blizzard) and time = afternoon: Thyra is cutting up an old sheet for bandages. One of the people in the beds is rolling them up for her.
? !(bowl = looked and !told_today and !said_sorry) and (weather != storm and weather != blizzard) and time = dusk: Thyra is going from bed to bed with bowls of soup, and she waits beside each one until it's finished.
? !(bowl = looked and !told_today and !said_sorry) and (weather != storm and weather != blizzard) and time = night: Thyra is in the chair beside the fire, with her bad leg up on a stool and some mending in her lap. Everybody else is asleep.
? flirted and !(bowl = looked and !told_today and !said_sorry): When she sees you, she pushes a piece of hair back under her scarf.

-> house_menu

# house_menu
- [2 Copper Bits] Buy turnip soup, with bread and honey. [~20 min] [+2 Temp HP, +1 CON for 4h] -> soup
- [1 Copper Bit] Buy a cup of hot water and honey. [~10 min] [+1 CHA for 4h] -> honeywater
- if !treated_today: [5 Copper Bits] Have Thyra treat your wounds. [~15 min] -> treat
- if treated_today: Have Thyra treat your wounds. (Come back tomorrow.) -> treat_no
- if (!asked_beds or !asked_leg or !asked_world or (bowl_seen and !lie_t and !bowl) or (bowl = looked and !told_today and !said_sorry)): Talk with Thyra. -> thyra
- if has_bed: Go to your bed. -> bed
- if !has_bed: [2 Copper Bits] Take a bed for 24 hours. -> rent
- Go through to the stable. -> stable
- Go back out into the lane. -> street_from_house

# soup
? (bowl = fed and !told_today) and fed_talk: Thyra fills one of the bowls with a lid, and brings you that. The soup's the same as everybody else's, but there's more of it.
? !((bowl = fed and !told_today) and fed_talk) and !had_soup: The soup is mostly turnip, and it's thick and hot. The bread comes on the side, with honey on it. Thyra stands there until you've eaten all of it, and then she takes the bowl away.
? !((bowl = fed and !told_today) and fed_talk) and had_soup: You have the soup first, and save the bread and honey for last.

[b][Meal Eaten: +2 Temporary HP | Turnip Soup with Bread and Honey (+1 CON for 4 Hours)][/b]
set had_soup
-> house_menu

# honeywater
It's only hot water with a big spoonful of honey stirred into it. You can feel it all the way down.

[b][Honey Water Drunk: +1 CHA for 4 Hours][/b]
-> house_menu

# treat
? !treat_seen: Thyra sits you down on the end of a bed and has a look at you. She washes everything that needs washing, and then she reaches for a jar and starts spreading honey on it.

? !treat_seen: "Is that supper?" you ask.

? !treat_seen: "It keeps a cut clean. Don't lick it."

? !treat_seen: "I wasn't going to."

? !treat_seen: "You'd be surprised how many do." She ties off the bandage, and pulls the knot tight with her teeth.
? treat_seen: Thyra washes the cuts, puts honey on them and wraps them up. She's quick, and she's gentler than she sounds.

[b][Wounds Treated: +4 HP][/b]
set treat_seen
set treated_today
-> house_menu

# treat_no
Thyra looks at the bandages she's already put on you, and tells you to leave them alone until tomorrow.
-> house_menu

# thyra
? (bowl = looked and !told_today and !said_sorry): You go over to the fire. Thyra doesn't look around.
? !(bowl = looked and !told_today and !said_sorry): You go over to the fire. Thyra moves a pile of sheets off the other chair so that you can sit down, and goes on folding.

-> thyra_ask

# thyra_ask
- if !asked_beds and !(bowl = looked and !told_today and !said_sorry): Ask why she's made up so many beds. -> th_beds
- if !asked_leg and !(bowl = looked and !told_today and !said_sorry): Ask how she came to be the winter-wife. -> th_leg
- if !asked_world and !(bowl = looked and !told_today and !said_sorry): Ask if she ever gets a day off. -> th_world
- if (bowl_seen and !lie_t and !bowl): Ask who the supper on the last doorstep is for. -> th_bowl
- if (bowl = looked and !told_today and !said_sorry): Own up to going into the last house. -> th_sorry
- Let her get on with her work. -> thyra_bye

# thyra_next
? !(!asked_beds or !asked_leg or !asked_world or (bowl_seen and !lie_t and !bowl) or (bowl = looked and !told_today and !said_sorry)): Somebody in one of the beds asks for some water, and Thyra goes to get it.

- if !asked_beds and !(bowl = looked and !told_today and !said_sorry): Ask why she's made up so many beds. -> th_beds
- if !asked_leg and !(bowl = looked and !told_today and !said_sorry): Ask how she came to be the winter-wife. -> th_leg
- if !asked_world and !(bowl = looked and !told_today and !said_sorry): Ask if she ever gets a day off. -> th_world
- if (bowl_seen and !lie_t and !bowl): Ask who the supper on the last doorstep is for. -> th_bowl
- if (bowl = looked and !told_today and !said_sorry): Own up to going into the last house. -> th_sorry
- if (!asked_beds or !asked_leg or !asked_world or (bowl_seen and !lie_t and !bowl) or (bowl = looked and !told_today and !said_sorry)): Let her get on with her work. -> thyra_bye

-> house_menu

# thyra_bye
You get up and leave her to it.
-> house_menu

# th_beds
"That's a lot of clean sheets for a couple of patients," you say. "Are you expecting somebody?"

"I'm always expecting somebody." She pulls the top sheet of the pile straight. "They used to come here from all over Stenmark. The woman who had this house before me could remember them queuing down the lane, as far as the road. She used to walk along the line with a bucket of soup and a ladle."

"All that way for a warm bath?"

"For her. It's always been the winter-wife they came to see. The first one only settled here because she liked the spring. Then sick people came to find her, and whoever had come with them got tired of sleeping on the ground and built a house."

"So where did they all go?"

"Nowhere. They're still sick. They're just doing it at home." She stops folding. "The Baron's riders are on every road now, looking for runaways. If you're grey in the face, and you can't get to the end of a sentence without coughing, you look like one. They stopped a man on his way to me and held him for two days, and he died before they'd made up their minds about him. After that, people stayed at home."

You look down the row of beds. "I'm sorry. That's a stupid way to lose somebody."

"It is." She puts the sheet on the pile and picks up the next one. "It only takes me an hour to make them. I'd hate for somebody to get all the way here and find that I wasn't ready."

set asked_beds
-> thyra_next

# th_leg
"I thought a winter-wife would be older," you say. "I was expecting white hair and a stick."

"So was my first patient. He was about eighty, and he'd walked here with a bad chest. He took one look at me and said he'd wait for the real one."

"How long did he wait?"

"Until supper. I had to tell him that the real one was dead, and she'd left me her spoons." She smiles a little. "I was nineteen. He let me listen to his chest in the end, but he kept his eyes shut."

"Nineteen's young to have all this handed to you."

"I'd been learning it since I was seven. I had a fever, and when it went away my leg didn't work any more." She knocks on the iron brace with her knuckles. "My father carried me here on his back. There were four more of us at home and the harvest was still in the field, so he had to leave me with her until spring."

"That's a long winter when you're seven."

"I cried for most of it. In the end she got tired of listening to me, and gave me a lamp to hold while she worked. I was good at holding the lamp." She shrugs. "When my father came back I could walk again, and he'd brought me a new pair of shoes. I told him I couldn't leave, because I had patients."

"What did he say to that?"

"He asked them if it was true. They all said it was."

set asked_leg
-> thyra_next

# th_world
"Do you ever get a day off?" you ask.

"I went to Wetherfell once. It was a difficult birth, and they needed two of us."

"That doesn't sound like a day off."

"It was lovely. I saw a hill I'd never seen before." She isn't joking. "That's the furthest I've been since I was seven. I can't leave them for long, so I ask everybody where they're from. People get very talkative when you're holding their foot."

"What have you learned so far?"

"There's a street in Brandreth that shines when it rains. There's a tower in Hawkrigg with no top on it. And I've been told that the sea's louder than the wind, and I've been told that it doesn't make a sound, and I don't know who to believe." She puts down the sheet she's folding. "It's your turn. Where have you been that I haven't?"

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

"Grey," she says to herself, as if she's putting it away on a shelf. "What does it smell like?"

"Salt and fish. You stop noticing after a day. Then you go away for a year, and you miss it."

set asked_world
set world = sea
-> thyra_next

# tw_crowd
"Think of this lane," you say. "Now fill it with people, from one wall to the other, until you can't put your elbows out. Now do that to every lane for a mile in every direction."

"Where are they all going?"

"I've never found out. You can walk around all day and not see the same face twice."

"And none of them know who you are?"

"Not one. You could sit down in the middle of the street and cry, and they'd walk around you."

"That's horrible." She thinks about it, and looks along the row of beds. "I'd like to try it for an afternoon."

set asked_world
set world = crowd
-> thyra_next

# tw_lie
"There's a town in the south that's built on the back of a turtle," you say.

She picks up the sheet again. "Is there?"

"It's a very old turtle. It only moves about once a year, and they ring a bell first, so that everybody can hold on to their plates."

"What does it eat?"

You hadn't got that far. "Tax collectors."

She laughs, and claps her hand over her mouth, because somebody's asleep. "I nearly believed you," she whispers. "I would have, if you'd said cabbages."

"I'll remember that for the next winter-wife."

"No, you'll come back and tell me a real one."

set asked_world
set world = lie
-> thyra_next

# tw_come
"I could tell you about it," you say, "or you could come and look. I know the roads, and I'm very good company."

She laughs, and then she sees that you mean it. Her ears go pink. "With this leg?"

"I'd walk slowly. I'd even carry the bags."

"And who's going to look after everybody here?"

"They've got soup and clean sheets. They'd last a few days."

"They'd be up on a roof by the second day, and I'd come back to a row of broken hips." She folds the sheet in half, and in half again, and by now it's a very small sheet. "Do you say this to every woman who asks you what's wrong with you?"

"Only the ones who hold my hand first."

"I was checking you for a fever." She's still pink, but she looks you over, and it isn't the way she did it when you walked in. "Ask me again when all twelve of these are empty."

set asked_world
set world = come
set flirted
-> thyra_next

# th_bowl
"Somebody's left a bowl of soup on the doorstep of the last house," you say. "With a spoon."

"That's for the Winter Mother." She says it before you've quite finished. "It's an old custom."

"I know the one. You put a bowl out for Yrsa on the first night of snow, if she's spared somebody in your family. Once a year."

"We've got a lot to thank her for."

"Every night?"

"There are a lot of us who've been ill."

"And she uses a spoon."

Thyra puts the sheets down. It's gone very quiet in the room. "Nobody lives in that house," she says. "If you ask me again, that's what I'll tell you, and so will everybody else in Keldrow."

"All right," you say. "Nobody lives there."

"Thank you."

set lie_t
-> thyra_next

# th_sorry
"I went into the last house," you say.

"I know you did." She's scrubbing a pan, and she doesn't stop. "What did you find?"

"Warm ashes, and a child's sock."

? (lie_t or lie_b): "Then nobody lives there. We did tell you that."
? !(lie_t or lie_b): "Then nobody lives there. That's what I'd have told you, if you'd asked."

"I didn't mean to scare anybody."

She puts the pan down. "Have you ever tried to get a small child up a mountain in the dark?" She's keeping her voice low, and it's shaking. "They were going to stay until he'd stopped coughing. They could have had another week."

? (lie_t or lie_b): "I should've left it alone. You as good as asked me to."
? !(lie_t or lie_b): "I should've asked you about it before I went in."

"Yes. You should've."

"I haven't told anybody what I saw," you say, "and I'm not going to."

She looks at you for a while. Then she picks up the pan again. "Good," she says. "Your bed's still yours if you want it. I've never turned anybody out, and I won't start with you. But stay away from other people's doorsteps."

set said_sorry
-> thyra_next

# house_fed
? (time = pre-dawn or time = night): bg stenmark_healers_house night
? (time != pre-dawn and time != night): bg stenmark_healers_house day
[b]◈ THE WINTER-WIFE'S HOUSE[/b]

? (weather = storm or weather = blizzard): The wind is moaning in the chimney.
? weather = rain: Rain is running down the windows.
? weather = sleet: Sleet is tapping on the windows.
? weather = snow: Snow is piling up on the windowsills.
? weather = fog: The windows are white with fog.
? (weather = clear or weather = overcast) and ground != dry: There's a row of muddy boots just inside the door.

Thyra is drying a wooden bowl with a lid. She stops when she sees that it's you.

"There was some food on a doorstep," she says. "Next to the soup."

"That was for the Winter Mother. I thought she might be getting tired of turnips."

Thyra looks down the row of beds. An old man in one of them shuts his eyes and starts to snore, not very well.

"There were three of them," she says quietly. "They've gone now, and your food went with them. They've got the whole mountain to get over, and it's a lot easier if you've had something to eat."

"I was told that nobody lived there."

"Nobody does. They only ever stay a few days, and then there's somebody else." She puts the bowl up on a shelf, beside a row of others just like it. "The Baron would have every one of us working off a debt for this, if he knew."

"Then he won't hear it from me."

"No. I don't think he will." She ladles out some soup, takes one of the bowls with a lid back down off the shelf, and pours it into that. "Sit down and eat. This one's on the house."

You sit down on the end of the nearest bed, and she doesn't tell you to get off the sheets.

[b][Meal Eaten: No Longer Hungry][/b]
set fed_talk
-> house_menu

# rent
You give Thyra two copper bits, and she gives you a blanket. "Take the one on the end," she says. "It's the furthest from the snoring."

set has_bed
-> bed

# bed
? (time = pre-dawn or time = night): bg stenmark_healers_house night
? (time != pre-dawn and time != night): bg stenmark_healers_house day
[b]◈ YOUR BED: THE WINTER-WIFE'S HOUSE[/b]

? !bed_seen: Your bed is the last one in the row, against the end wall. There's a blanket hanging from a rope on the open side, and a stool with a jug, a basin and a clean cloth on it. The sheets have been mended so many times that there's more thread in them than sheet.
? bed_seen: The bed at the end of the row has been made again, and the jug on the stool is full.

? (weather = storm or weather = blizzard): The wind is moaning in the chimney.
? weather = rain: Rain is running down the windows.
? weather = sleet: Sleet is tapping on the windows.
? weather = snow: Snow is piling up on the windowsills.
? weather = fog: The windows are white with fog.
? (weather = clear or weather = overcast) and ground != dry: There's a row of muddy boots just inside the door.

set bed_seen
-> bed_menu

# bed_menu
- Train beside your bed. -> train
- if time = night: Sleep. [~8 Hours] -> sleep_night
- if time = pre-dawn: Sleep. [~8 Hours] -> sleep_pre-dawn
- if time = morning: Sleep. [~8 Hours] -> sleep_morning
- if time = midday: Sleep. [~8 Hours] -> sleep_midday
- if time = afternoon: Sleep. [~8 Hours] -> sleep_afternoon
- if time = dusk: Sleep. [~8 Hours] -> sleep_dusk
- Wash at the basin. [~10 min] -> wash
- if (bowl = fed and !told_today and !fed_talk): Get up and go over to the fire. -> house_fed
- if !(bowl = fed and !told_today and !fed_talk): Get up and go over to the fire. -> house

# train
(In the game, this opens training.)
-> bed_menu

# sleep_night
You pull the blanket across on its rope and lie down. Somebody further along the row is snoring, and somebody else is telling him to turn over. The sheets smell of soap.

set time = morning
unset told_today
unset food_today
unset honey_today
unset treated_today
When you wake up, there's a smell of hot bread, and somebody has put another blanket over you.

-> bed_menu

# sleep_pre-dawn
You pull the blanket across on its rope and lie down. The fire's been built up, and Thyra is walking about as quietly as the brace will let her.

set time = midday
unset told_today
unset food_today
unset honey_today
unset treated_today
When you wake up, Thyra is telling somebody that a hot bath isn't the same thing as medicine.

-> bed_menu

# sleep_morning
You pull the blanket across on its rope and lie down. It doesn't keep much of the light out, but it's warm, and Thyra tells everybody to keep their voices down.

set time = afternoon
unset told_today
unset food_today
unset honey_today
unset treated_today
When you wake up, two people on the other side of the blanket are playing cards, and accusing each other of cheating.

-> bed_menu

# sleep_midday
You pull the blanket across on its rope and lie down. It doesn't keep much of the light out, but it's warm, and Thyra tells everybody to keep their voices down.

set time = dusk
unset told_today
unset food_today
unset honey_today
unset treated_today
When you wake up, the lamps are being lit, and the pot over the fire is bubbling.

-> bed_menu

# sleep_afternoon
You pull the blanket across on its rope and lie down. It doesn't keep much of the light out, but it's warm, and Thyra tells everybody to keep their voices down.

set time = night
unset told_today
unset food_today
unset honey_today
unset treated_today
When you wake up it's dark, and you can hear Thyra's brace on the floorboards, going slowly up and down the row.

-> bed_menu

# sleep_dusk
You pull the blanket across on its rope and lie down. Somebody further along the row is snoring, and somebody else is telling him to turn over. The sheets smell of soap.

set time = pre-dawn
unset told_today
unset food_today
unset honey_today
unset treated_today
When you wake up it's still dark. Nobody else is awake except Thyra, and she's trying not to make a noise with the firewood.

-> bed_menu

# wash
The water in the jug comes straight from the spring, and it's still warm. You wash behind the blanket, trying not to knock the stool over.

[b][🧼 Washed Up: Hygiene Restored to Clean][/b]

-> bed_menu

# stable
? (time = pre-dawn or time = night): bg stenmark_village_stable night
? (time != pre-dawn and time != night): bg stenmark_village_stable day
[b]◈ THE WINTER-WIFE'S HOUSE: STABLE[/b]

? !stable_seen: There's a barn built onto the end of the house, with wooden stalls down the left side and a water trough down the right. At the far end there's a ladder up to the hay, and a big double door. Some of the stalls have been mended with old front doors, and one of them still has its knocker.
? stable_seen: There's clean straw in the stalls, and the trough is full.

? (weather = storm or weather = blizzard): The wind is roaring over the roof, but it's dry in here. Three goats have been brought in, and they've all got into the same stall.
? (weather != storm and weather != blizzard) and (time = pre-dawn or time = night): It's dark, and something in the end stall is chewing.
? (weather != storm and weather != blizzard) and time = morning: An old man is filling the trough from a bucket. He gives the door with the knocker on it a knock as he goes past.
? (weather != storm and weather != blizzard) and (time = midday or time = afternoon): Two hens are asleep in the straw, and there's a goat up the ladder.
? (weather != storm and weather != blizzard) and time = dusk: A boy is counting the hens. He gets to the end, looks worried, and starts again.

set stable_seen
-> stable_menu

# stable_menu
- if has_horse: Go over to the stalls to check on your horse. -> stable_horse
- if !met_thyra: Go back into the house. -> house_first
- if met_thyra and (bowl = fed and !told_today and !fed_talk): Go back into the house. -> house_fed
- if met_thyra and !(bowl = fed and !told_today and !fed_talk): Go back into the house. -> house
- Go back out into the lane. -> street_from_stable

# stable_horse
(In the game, this opens the stalls, where you can brush, feed and shoe your horse, or pay what you owe.)
-> stable_menu

# spring
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ THE SPRING[/b]

? !kd_spring_seen: Warm water comes out of a crack in the rock and runs down into the pool. It's about as long as a wagon, and deep enough at one end to sit in up to your neck. It smells a little of iron, and it's turned all of the stones around it orange.
? kd_spring_seen: Steam is coming off the pool, and the orange stones around it are warm to stand on.

? weather = rain: The rain is making rings all over the water.
? weather = sleet: Sleet is falling into the pool and disappearing.
? weather = snow: The snow is melting before it gets as far as the water.
? weather = fog: You can't see the far end of the pool. You can hear somebody splashing in it.
? (time = pre-dawn or time = night) and (weather = clear or weather = overcast): The steam is so thick in the dark that you find the edge of the pool with your foot.
? time = dusk and (weather = clear or weather = overcast): The light's going, and the steam is rising straight up.
? (time = morning or time = midday or time = afternoon) and weather = clear: You can see all the way to the bottom. There are some coins down there, and a boot.
? (time = morning or time = midday or time = afternoon) and weather = overcast: The water is the same grey as the sky.

? !kd_spring_seen and (time != pre-dawn and time != night): Two old women are sitting on the wall with their feet in the water. "Is it true that it cures people?" you ask them.

? !kd_spring_seen and (time != pre-dawn and time != night): "It cured my sister's back," says one of them.

? !kd_spring_seen and (time != pre-dawn and time != night): "Your sister's dead," says the other.

? !kd_spring_seen and (time != pre-dawn and time != night): "She is. But she could touch her toes."
? kd_spring_seen and (time != pre-dawn and time != night) and (bowl = looked and !told_today): The people sitting on the wall take their feet out of the water, and remember that they've got things to do.
? kd_spring_seen and (time != pre-dawn and time != night) and !(bowl = looked and !told_today) and (v = 1 or v = 4): Two old men have their feet in the water. They're arguing about a horse that one of them sold to the other when they were young.
? kd_spring_seen and (time != pre-dawn and time != night) and !(bowl = looked and !told_today) and (v = 2 or v = 5): A woman is washing blankets at the shallow end, and treading on them to get the water out.
? kd_spring_seen and (time != pre-dawn and time != night) and !(bowl = looked and !told_today) and (v = 3 or v = 6): An old man is asleep in the deep end with his hat on. A little girl has been told to shout if he goes under.
? (time = pre-dawn or time = night): You've got it to yourself.

set kd_spring_seen
-> spring_menu

# spring_menu
- Get in and wash. [~30 min] -> bathe
- Fill your waterskin where the water comes out of the rock. -> waterskin
- Go back to the lane. -> street_from_spring

# bathe
? (time != pre-dawn and time != night) and !(bowl = looked and !told_today) and !bathed: You leave your clothes on the wall. Everybody turns their back to be polite, and once you're in up to your neck, they all turn around again and go on talking.
? (time != pre-dawn and time != night) and (bowl = looked and !told_today): You leave your clothes on the wall and get in. You've got the whole pool to yourself, and you can feel people looking at you from their doorways.
? (time != pre-dawn and time != night) and !(bowl = looked and !told_today) and bathed: You leave your clothes on the wall and get in. Somebody moves over to make room for you.
? (time = pre-dawn or time = night): You leave your clothes on the wall and get in. Nobody's here, so you lie on your back and float.

? (weather = snow or weather = sleet): Your face is freezing, and the rest of you is as warm as if you'd never got out of bed.
? weather = rain: The rain is cold on the top of your head, and the rest of you doesn't care.
? weather = fog: The fog and the steam close in all around you, and there's nothing left except the water.
? (weather = clear or weather = overcast) and season = winter: It's so cold out that your wet hair starts to freeze. You sink a bit lower.
? (weather = clear or weather = overcast) and season != winter: The heat gets into your shoulders first, and then your back. You stay in until your fingers have gone wrinkly.

[b][🧼 Washed Up: Hygiene Restored to Clean][/b]
[b][Warmed Through: You're No Longer Cold][/b]
set bathed
-> spring_menu

# waterskin
(In the game, this fills your waterskin.)
-> spring_menu

# spring_shut
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ THE SPRING[/b]

? weather = storm: The wind is throwing the water right over the wall. You'd get a bath without having to get in.
? weather = blizzard: You could get in. Getting out again, with your clothes under a foot of snow, would be the hard part.

-> street_menu

# bees_first
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ THE BEEHIVES[/b]

You go in through a gate in the wall. It's warmer in here, and a lot quieter. Twelve straw beehives are standing in a row on stone shelves, and there's a shed at the end with its door open.

? weather = rain: The bees are staying in, out of the rain.
? weather = sleet: Sleet is bouncing off the tops of the hives.
? weather = snow: There's a little cap of snow on every hive.
? weather = fog: The fog has come over the wall, and you can hear the hives before you can see them.
? (weather = clear or weather = overcast) and season = winter: The hives have been wrapped in sacking for the winter. If you stand very still, you can hear a faint hum inside them.
? (weather = clear or weather = overcast) and season != winter: Bees are going in and out of the hives, and some of them stop to have a look at you.

A very big, bald old man has his ear against one of the hives, and he's whispering to it. He holds up one finger to you, finishes what he was saying, and straightens up. It takes him a while.

"Come round this side," he whispers. "Slowly. There. Now they can see who you are."

"What do they think of me?" you whisper back.

"They haven't said." He must be well over seventy. He has thick white eyebrows, and three plain rings, all on the same finger. "Bjarne Foss. I look after them."

"${name}. Do we have to whisper?"

"Are we whispering?" he whispers.

set met_bjarne
-> bees_menu

# bees
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ THE BEEHIVES[/b]

The twelve hives stand in their row behind the wall, out of the wind.

? weather = rain: The bees are staying in, out of the rain.
? weather = sleet: Sleet is bouncing off the tops of the hives.
? weather = snow: There's a little cap of snow on every hive.
? weather = fog: The fog has come over the wall, and you can hear the hives before you can see them.
? (weather = clear or weather = overcast) and season = winter: The hives have been wrapped in sacking for the winter. If you stand very still, you can hear a faint hum inside them.
? (weather = clear or weather = overcast) and season != winter: Bees are going in and out of the hives, and some of them stop to have a look at you.

? (bowl = looked and !told_today and !said_sorry): Bjarne nods to you, and goes on mending a hive. He doesn't tell the bees that you're here.
? (bowl = fed and !told_today): Bjarne sees you coming, and bends down to tell the nearest hive about it. He sounds pleased.
? !(bowl = looked and !told_today and !said_sorry) and !(bowl = fed and !told_today) and bees_word = passing: Bjarne tells the bees that the traveler's back.
? !(bowl = looked and !told_today and !said_sorry) and !(bowl = fed and !told_today) and bees_word = friend: Bjarne tells the bees that their friend's here.
? !(bowl = looked and !told_today and !said_sorry) and !(bowl = fed and !told_today) and bees_word = handsome: Bjarne tells the bees that the handsome one's back. He says it with a completely straight face.
? !(bowl = looked and !told_today and !said_sorry) and !(bowl = fed and !told_today) and bees_word = tired: Bjarne tells the bees that you're back, and that you're looking a bit less tired.
? !(bowl = looked and !told_today and !said_sorry) and !(bowl = fed and !told_today) and !bees_word and (v = 1 or v = 4): Bjarne is sitting in the doorway of the shed, weaving straw into the bottom half of a new hive.
? !(bowl = looked and !told_today and !said_sorry) and !(bowl = fed and !told_today) and !bees_word and (v = 2 or v = 5): Bjarne is in the shed, watching honey run through a cloth into a jar. It isn't in any hurry, and neither is he.
? !(bowl = looked and !told_today and !said_sorry) and !(bowl = fed and !told_today) and !bees_word and (v = 3 or v = 6): Bjarne is standing in the middle of the row with his eyes shut, listening.

-> bees_menu

# bees_menu
- if !honey_today: [4 Copper Bits] Buy a jar of honey. -> honey
- if honey_today: Buy a jar of honey. (Come back tomorrow.) -> honey_no
- if (!asked_night or !asked_bees or !asked_rings or (bowl_seen and !lie_b and !bowl)) and !(bowl = looked and !told_today and !said_sorry): Talk with Bjarne Foss. -> bjarne
- Go back to the lane. -> street_from_bees

# honey
? !had_honey: Bjarne goes into the shed and comes out with a small jar wrapped in straw. "It's one a day," he whispers. "They're only little."
? had_honey: Bjarne brings you a jar from the shed. He holds it up to the light first, to check it.

[b][🍯 Honey Added][/b]
set had_honey
set honey_today
-> bees_menu

# honey_no
Bjarne shows you the shelf in the shed. There are only a few jars on it, and he'd like them to last.
-> bees_menu

# bees_shut
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ THE BEEHIVES[/b]

? (weather = storm or weather = blizzard): The gate in the wall has been tied shut with rope, and there are big stones on top of all the hives. The shed's locked.
? (weather != storm and weather != blizzard): The gate in the wall is shut, and the shed is dark. You can hear a low hum on the other side.

-> street_menu

# bjarne
Bjarne sits down on an upturned bucket, a bit at a time, and points you to another one.

-> bjarne_ask

# bjarne_ask
- if !asked_bees: Ask who he was whispering to. -> bj_bees
- if !asked_night: Ask what happened to the people in the empty houses. -> bj_night
- if !asked_rings: Ask about the three rings on his finger. -> bj_rings
- if (bowl_seen and !lie_b and !bowl): Ask who the supper on the last doorstep is for. -> bj_bowl
- Leave him with his bees. -> bjarne_bye

# bjarne_next
? !(!asked_night or !asked_bees or !asked_rings or (bowl_seen and !lie_b and !bowl)): "I'd better get on," Bjarne whispers. It takes him two tries to get up off the bucket.

- if !asked_bees: Ask who he was whispering to. -> bj_bees
- if !asked_night: Ask what happened to the people in the empty houses. -> bj_night
- if !asked_rings: Ask about the three rings on his finger. -> bj_rings
- if (bowl_seen and !lie_b and !bowl): Ask who the supper on the last doorstep is for. -> bj_bowl
- if (!asked_night or !asked_bees or !asked_rings or (bowl_seen and !lie_b and !bowl)): Leave him with his bees. -> bjarne_bye

-> bees_menu

# bjarne_bye
You get up. Bjarne stays where he is for a bit, with his hands on his knees.
-> bees_menu

# bj_bees
"You were talking to that hive when I first came in," you say. "Was it a private conversation?"

"I was telling them the news. You have to. Who's been born, who's died, who's put a new roof on. If nobody tells them, they get offended, and one day they all fly off and live somewhere else."

"I've known people like that."

"I got it from my wife's mother. She never lost a hive." He leans over and knocks on the straw with one knuckle, very gently. "This is ${name}," he tells the bees. "He's come up the lane to see us." He looks at you. "What else should I tell them?"

- Tell them you're only passing through. -> bw_passing
- Claim you're a good friend to have. -> bw_friend
- Call yourself the best-looking man in Keldrow. -> bw_handsome
- Admit that you're tired. -> bw_tired

# bw_passing
"I'm only passing through," you say.

"He's only passing through," Bjarne whispers to the hive. He listens for a moment. "They say that's all right. So are they, most of the summer."

set asked_bees
set bees_word = passing
-> bjarne_next

# bw_friend
"Tell them I'm a good friend to have."

"He says he's a good friend to have." Bjarne listens to the hive, and then he nods. "They'd like to see some proof. But they're not against it."

"That's fair."

set asked_bees
set bees_word = friend
-> bjarne_next

# bw_handsome
"Tell them I'm the best-looking man in Keldrow."

Bjarne has a long look at you. Then he bends down to the hive. "He says he's the best-looking man in Keldrow," he whispers. He thinks about it. "He's probably right. You've seen the others."

set asked_bees
set bees_word = handsome
-> bjarne_next

# bw_tired
"Tell them I'm tired," you say. You hadn't meant to say it.

Bjarne doesn't make anything of it. "He's tired," he whispers to the hive. Then he sits there with you for a while, listening to it. "It's a good place to sit," he says. "You can come and do it whenever you like."

set asked_bees
set bees_word = tired
-> bjarne_next

# bj_night
"There are a lot of empty houses here," you say. "What happened to everybody?"

"They ran." His voice is no louder than before. "The Baron has to have his dues, every year, whether it was a good year or not. What you can't pay gets written down, and it goes to your children after you. There were people here who owed more than they'd earn in their lives."

"So they stopped waiting for it to get better."

"A quarter of the village went in one night. They went up the lane in the dark, past this wall, with their shoes in their hands so that nobody would hear." He looks at the gate. "I heard them. I was lying in bed with my eyes open. I knew they were going, because my daughter had asked me to come."

"And you said no?"

"I told her that somebody had to look after the bees."

? (season = winter or weather = snow or weather = sleet or weather = rain): You wait. He rubs his knees with both hands.
? (season != winter and weather != snow and weather != sleet and weather != rain): You wait. One of the bees walks across the back of his hand, and he lets it.

? (season = winter or weather = snow or weather = sleet or weather = rain): "It was my knees," he says. "I'd have got about halfway up. She'd have stopped for me, and she had two little ones with her, and the riders would have caught all of them. So I said it was the bees. She was very angry with me."
? (season != winter and weather != snow and weather != sleet and weather != rain): "It was my knees," he says to the bee. "I'd have got about halfway up. She'd have stopped for me, and she had two little ones with her, and the riders would have caught all of them. So I said it was the bees. She was very angry with me."

"Did they get over?"

"I don't know. I can't ask anybody without telling them who I'm asking about."

"I'm sorry," you say. "You did a hard thing for her. I hope she's worked it out by now."

"She was always quick." He wipes his eyes with the back of his wrist. "What they owed was shared out among the rest of us. So the next winter some more went, and then some more. I don't blame any of them."

set asked_night
-> bjarne_next

# bj_rings
"You've got three wedding rings on," you say. "Is that one for each wife?"

"One for each wedding. There were only two wives."

"You'll have to explain that."

"I was a cattle drover. I'd go off when the snow melted and come home when it fell. One year I came home, and Sigrid told me she'd sold my chair, because nobody ever sat in it." He turns the first ring around. "We had a big argument about it. It wasn't really about the chair."

"No, it never is. So that was the end of it?"

"For six years. I married a widow in Brandreth. She was a nice woman, but I talk to the cows in my sleep. She said there wasn't room in the bed." He turns the second ring. "Then my knees went, and I couldn't drive cattle any more. I came back here to ask Sigrid who she'd sold my chair to, so that I could buy it back."

"You came all this way for a chair?"

"That's what I told her. She let me in, and it was in the kitchen. It had been there the whole time." He's smiling. "So I sat down in it. We were married again by the spring, and I never went anywhere after that."

"She got what she wanted in the end, then."

"So did I. We had nineteen years." He lays his hand flat on the straw. "She's up behind the wall there. I tell her the news as well."

set asked_rings
-> bjarne_next

# bj_bowl
"There's a bowl of soup on the doorstep of the last house," you say. "Who's it for?"

Bjarne looks at the wall. The last house is just on the other side of it. "The Winter Mother," he whispers.

"Doesn't she get hers on the first night of snow?"

"She does. We like to get in early."

"Every night? With a spoon?"

"She's a bear," says Bjarne. "It'd be a terrible mess without a spoon."

? asked_bees: "What do the bees think about it?"

? asked_bees: "I haven't told them." He stops. You can see him going back over what he's just said.

? asked_bees: "I thought you told them everything."

? asked_bees: "I do," he says unhappily.

? asked_bees: You decide to let him off. "Then I won't mention it to them either."
? !asked_bees: He's gone red all the way up to the top of his head. You decide to let him off. "That makes sense," you say. "I'd want a spoon as well."

set lie_b
-> bjarne_next

# board
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ THE NOTICE BOARD[/b]

? !kd_board_seen: The padlock on the Overseer's Hall is as big as your fist, and it's gone rusty. You look in through the window. There's one stone room, with a fireplace, a table covered in dust, and an iron-bound chest standing open with nothing in it.

? !kd_board_seen: Somebody still looks after the notice board, though. It's under the edge of the roof, out of the rain, and the jobs have been pinned up neatly. Every one of them has the Haverdale tax collector's stamp at the bottom.
? kd_board_seen: The hall is still locked, and there's still nothing in the chest. The jobs are pinned up in neat rows under the edge of the roof.

? (time = pre-dawn or time = night): You have to hold up a light to read them.
? (weather = storm or weather = blizzard): The wind is trying to pull them off the wall.

? !kd_board_seen: The board doesn't rattle, because there's a wad of folded paper pushed in behind one corner. You can read some of the words on the outside of it: *Reward*, and *runaway*, and *last seen*.
? kd_board_seen: The rewards for runaways are still folded up behind the corner of the board, and they're doing a good job of holding it still.

? !has_insignia: A card at the bottom says that you need a Contractor's Insignia to take any of these, and that they sell them at the Muster Hall in Black Pike.

set kd_board_seen

(In the game, the jobs are listed here.)

=== Step away from the board… -> street_from_board

# last_house
? (time = pre-dawn or time = night): bg stenmark_road night
? (time != pre-dawn and time != night): bg stenmark_road day
[b]◈ THE LAST HOUSE[/b]

? !bowl_seen: The last house stands on its own, a few steps from where the mountain goes up. It has no door and no shutters, and you can't see anything inside except the dark.
? bowl_seen: You walk up to the last house. It's as dark inside as it was before.

? time != pre-dawn and !bowl_seen: There's a wooden bowl on the doorstep, with a lid on it and a spoon laid across the top. You lift the lid. It's turnip soup, with a thick slice of bread and honey pushed down the side, and it's still hot.
? time != pre-dawn and bowl_seen: The bowl on the doorstep has its lid on, and the spoon laid across the top. It's still warm.
? time = pre-dawn: The wooden bowl on the doorstep has been scraped clean. The lid has been put back on, and the spoon laid across the top of it.

? !bowl_seen: You listen, but you can't hear anybody in there.

set bowl_seen
-> last_menu

# last_menu
- if (time = dusk or time = night) and (lie_t or lie_b) and !food_today: [1 Ration] Leave some of your own food beside the bowl. -> leave_food
- if !bowl: Go inside and look around. -> look_in
- Leave it alone and go back down the lane. -> street_from_last

# leave_food
? !bowl: You get some food out of your pack and put it down beside the bowl, close to the wall where nobody will step on it.

? !bowl: "It's only food," you say to the empty doorway. Nobody answers. You walk back down the lane, and you don't look behind you.
? bowl = fed: You put some food down beside the bowl, close to the wall, and walk back down the lane.

set bowl = fed
set told_today
set food_today
-> street_menu

# look_in
You step over the bowl and go in. It's one room, and it takes your eyes a moment to get used to the dark.

Somebody has swept the floor. There's no fire, but when you hold your hand over the ashes, they're warm. A blanket has been folded up very small in the corner. There's a sock hanging on a nail beside the chimney to dry, and it's no longer than your finger.

The window at the back is wide open. You go over to it and look out. All you can see is the bottom of the mountain. Some stones rattle, a long way up, and then they stop.

? time != pre-dawn: You go back out the way you came in. The soup is still on the doorstep. As you start back down the lane, a light goes out in one of the windows.
? time = pre-dawn: You go back out the way you came in. As you start back down the lane, a light goes out in one of the windows.

set bowl = looked
set told_today
-> street_menu
```
