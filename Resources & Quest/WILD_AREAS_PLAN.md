# Wild Areas Plan

Started 2026-12-03. Broad wild tiles like the Splitjaw Ravines: generic ground that can hold any number of Known Places (a dungeon, a castle, towers, a camp) for the future bounty system. Each area is environment only: no fixed occupants (the bounty engine fills them).

## Naming rule

A landmark name, the way people would call it out: one vivid word plus the kind of ground, like the Splitjaw Ravines (the user, 2026-12-03: bare names such as Ravenscar or Windmoor sound like towns). No region word (Grey, Valen, Vale), no compass word, nothing implying a set (a "Southern" X implies a Northern one), and no echo of an existing tile name.

## Areas (names agreed 2026-12-03, renamed the same day, positions under discussion)

| Area | Ground |
|---|---|
| The Brackwater Marshes | Coastal salt marsh, reed beds and tidal creeks west of Brinewick |
| The Heather Moors | Bare upland moor between Alderford and Marlcross |
| The Rattlestone Foothills | Coldspine foothills, gullies and scree beside Stonewatch |
| The Chalk Plains | Open chalk downland in the Western Vale |
| The Scar Hills | Rough hills, gorse, cliffs and caves south of Harwick and Dennholt |
| The Tangled Forest | Old, close forest north and west of Azure Lake |
| The Gullet Gorge | Deep ravines into the range east of Broadmead, Splitjaw's counterpart; clear of the Iron Gap |

BUILT 2026-12-03 in overworld-data.js (ids bx, hm, rf, cp, sh, tf, gg; spurs after GEN:END places, slow spurs on the new "rough" terrain). Positions: The Brackwater Marshes -2.15,-1.2 spur Brinewick ~7 mi; Heather Moors (no "The": the longer label has no room east of the Grey) 1.4,-1.9 spur Marlcross ~6 mi; The Rattlestone Foothills 1.25,-5 spur Stonewatch ~9 mi; The Chalk Plains -9.85,-8.6 spur West Downs Road ~5 mi; The Scar Hills -12.45,-8.85 spur Harwick ~4 mi; The Tangled Forest -11.5,-13.6 spur Reedmere ~8 mi; The Gullet Gorge -6.75,-8.5 spur Broadmead ~6 mi (east of Carrowmark is the Iron Gap, the one Gault-Karr crossing, so no wild area there).

Map kinds (the user, 2026-12-03): The Brackwater Marshes is **marsh**, The Chalk Plains is **plains** (open wild grassland: the Vale downs are level, so hills was wrong), The Tangled Forest is forest, the other four are hills like the Splitjaw Ravines. No moor or downs kind. Marsh and plains kinds BUILT 2026-12-03 (colour, legend, card name, tools); no travel events, halts or road jobs list them yet.

Known Places for map tiles do not exist yet (Splitjaw has none). That system is needed before the sites below can be visited.

## First Known Places (the former site tiles)

These were built as their own map tiles on 2026-12-03 and removed the same day when the user chose areas instead. Their text is kept here for the Known Places. Proposed home in brackets.

### Signal Tower (ruin; in The Heather Moors, or a Known Place of Greybank Rise)

- **info:** A broken signal tower of the old Empire on a grassy rise above the Grey River. Its top has fallen, but the lower floors of fitted grey stone still stand, with a stair climbing inside the wall to where the upper rooms used to be.
- **walk:** A sheep track leaves the paved road and climbs a grassy rise above the Grey. The broken tower stands on the skyline the whole way, taller and more ragged with every step.
- **camp:** The tower's lower walls still stand head high on the windward side. Fallen blocks lie in the grass around them, and the rise looks out over the river in every direction but one.
- **here:** The tower rises from the crown of the rise, its upper courses fallen into a heap of grey blocks round its foot. The doorway gapes on the landward side, and the river bends below.
- **hereNight:** The tower is a black stump against the stars. Wind moans through the gaps where its floors used to be, and far below the river shows as a faint pale line.
- **hereStorm:** Rain drives against the tower's open side and pours down its inner stair. The rise is bare to the weather, and the river below has vanished in the murk.

### Old Workings (cave; in The Rattlestone Foothills)

- **info:** A worked-out ore mine in the foot of the Coldspine. Timbered tunnels run back into the mountain, and the lower passages have long since filled with water. Little worth digging is left in it.
- **walk:** A stony path climbs away from the pass road along the foot of the mountains. It winds between old heaps of waste rock grown over with heather, toward a square black opening in the slope.
- **camp:** A level shelf of packed rubble lies outside the mine mouth, where the ore was once sorted. A rotten timber shed leans against the slope beside it, open on one side.
- **here:** A square opening framed in old black timbers leads into the mountainside. Cold air breathes out of it, smelling of wet stone and rust, and heaps of grey waste rock spread down the slope below.
- **hereNight:** The mine mouth is a deeper black in the dark slope. Water drips somewhere inside, and the cold coming out of the tunnel is sharper than the night air.
- **hereStorm:** Rain sheets down the mountain and runs into the mine mouth in a dirty stream. Inside, the tunnel roars faintly with water.

### Grey Barrow (ruin; in The Heather Moors)

- **info:** An ancient burial mound on a bare ridge of the Valen Hills, older than the Empire. A passage lined with standing slabs runs into the mound's end, and a few great capstones lie tumbled at its mouth.
- **walk:** A track runs out from the high rye fields onto open hill grazing, then climbs a long bare ridge. The barrow shows from far off, a green hump on the crest with grey stones at one end.
- **camp:** The lee side of the mound breaks the wind. The turf is short and dry here, cropped by sheep, and there is no other cover anywhere on the ridge.
- **here:** A long grassy mound runs along the ridge top, its far end faced with upright grey slabs around a low black entrance. The hills fall away on every side.
- **hereNight:** The mound is a long dark shape against the stars, and the slabs at its end stand pale. The entrance is a pocket of deeper black between them.
- **hereStorm:** Wind tears across the bare ridge and flattens the grass on the mound. Rain streams down the grey slabs and gathers in a pool across the barrow's mouth.

### Drowned Quarry (cave; in The Heather Moors)

- **info:** A flooded limestone quarry in the eastern hills, where the high ground drops toward the coast. It was cut deep for the stone of Alderford's imperial weir, then abandoned to fill with rain and spring water. Old cuttings and tunnels open in its walls above and below the waterline.
- **walk:** An old haul road for stone carts runs east from the high fields toward the coast, its ruts grown over with grass. It ends at the lip of a great cut in the hillside, full of still green water.
- **camp:** A flat floor of cut stone lies at the quarry's edge, where the blocks were once squared. Broken blocks give some shelter from the wind off the sea.
- **here:** Sheer pale walls drop into a pool of still green water. Ledges and old cutting faces step down the sides, and dark openings lead back into the hill just above the waterline.
- **hereNight:** The quarry is a pit of darkness with a faint sheen of water at its bottom. Small sounds echo off the walls: a falling pebble, a drip, the slap of water.
- **hereStorm:** Rain lashes the green pool to grey froth. Water pours down the quarry walls in white threads, and the ledges are slick with pale mud.

### Saltwreck (ruin; in The Brackwater Marshes)

- **info:** A ships' graveyard on the edge of the tidal flats. A ledge of black rock lies just under the water at high tide and bares at low tide, and hulls of many ages have struck it. Some still sit on the rock; others have broken up and sunk into the mud.
- **walk:** A track runs out across the salt flats from the brine sheds, between drying pans and channels of grey water. Past the last pans it gives out on mud and shingle, and the wrecks come into sight along the shore.
- **camp:** The largest hull lies on its side high on the shingle, its ribs roofing a dry space under the old deck. The wind still finds its way in between the planks.
- **here:** Black rock runs out into the sea in a long, ragged ledge. Broken hulls lie along it and across the mud: bare ribs, a mast stump, a stern half buried in the flats. The air smells of salt, tar and rotting weed.
- **hereNight:** The wrecks are black shapes on blacker water. The tide sucks and gurgles around the ledge, and old timbers creak in the wind.
- **hereStorm:** The sea breaks white over the ledge and bursts against the hulls. Spray blows across the flats, and loose planks bang and grind among the rocks.

### The Swallow (cave; in The Heather Moors)

- **info:** A sinkhole in the limestone of the Valen Hills, where a stream drops into the earth and vanishes. Behind the falling water a cave opens into the hillside, and passages follow the stream on underground.
- **walk:** A path leaves the road and follows a small stream up into the limestone hills. The stream grows louder between grey banks, then turns into a hollow and pours down into the ground.
- **camp:** A ring of grey boulders on the hollow's rim gives a little shelter. The ground is damp from the spray, but the stream above the drop runs clean.
- **here:** The stream runs into a wide, ferny hollow and drops over a lip of grey rock into darkness. Spray drifts up from below, and the roar of the falling water comes back from somewhere far down.
- **hereNight:** The hollow is a black bowl full of the noise of water. Cold, wet air rises from the drop, and the stream glints only where it slides over the lip.
- **hereStorm:** The stream has swollen brown and thunders over the lip into the dark. The hollow's sides run with mud, and the drop throws up a fog of spray.

### Marsh Chapel (ruin; in The Brackwater Marshes)

- **info:** A chapel of the old Empire where the Longshade meets the salt marsh. Its roof is gone and its walls are slowly sinking into the soft ground, and at the highest tides its door opens onto water.
- **walk:** There is no path, only the forest thinning toward the coast. The trees give way to alder and reed, the ground turns soft and salty, and a roofless stone chapel rises out of the marsh.
- **camp:** The chapel's raised end still stands clear of the water, with a stone floor dry enough to sleep on. The walls block the wind, but the reek of the marsh comes in through the windows.
- **here:** Grey stone walls rise from the reeds, their tops broken and ragged. The doorway and tall windows stand empty, and inside, marsh water lies in dark pools on the old floor. Gulls cry over the flats beyond.
- **hereNight:** The chapel's empty windows frame the night sky. Frogs call in the reeds, water laps against the walls, and the forest behind is a black wall.
- **hereStorm:** Rain hammers the marsh and blows through the roofless chapel. The pools inside spread and join, and the reeds thrash flat in the wind.

### Blackwater Sink (cave; in West Longshade (existing tile))

- **info:** A deep hollow in the western Longshade where several brooks gather in a black pool and drain away into the rock. A cave mouth opens beneath the roots of the great trees above the pool.
- **walk:** There is no path, only old trees and mossy stone. The ground slopes steadily down into a deep, shadowed hollow, where the brooks run dark and disappear.
- **camp:** A flat shelf of moss above the pool is the only level ground in the hollow. It is damp, the trees close in overhead, and little light reaches it.
- **here:** Old trees lean over a still pool of black water at the bottom of a deep hollow. On the far side, the water slides away under a low lip of rock into a cave mouth half hidden by roots.
- **hereNight:** The hollow is utterly dark. The pool cannot be seen, only heard, gurgling softly as it drains into the rock.
- **hereStorm:** Rain runs down every side of the hollow into the pool, which churns and swirls toward the cave mouth. Water roars somewhere beneath the rock.

### Harrow Keep (ruin; in The Chalk Plains)

- **info:** An imperial fort on a low hill of the open downs, empty since the Empire lost the Marches in the Grey Rising thirty years ago. Its garrison marched out and never came back. Its walls still stand in places, but the gate is gone and the roofs have fallen in.
- **walk:** A track leaves the downs road and runs across open grassland toward a low hill. The ruin on its crown grows from a grey stub into broken walls and a gatehouse.
- **camp:** The gatehouse arch still holds its roof, a dry corner out of the wind. The walls around the yard turn most of the weather that blows across the open downs.
- **here:** Broken walls of squared grey stone ring the crown of the hill. The gatehouse stands without its gate, and inside, grass grows over the yard between roofless barracks and a fallen tower.
- **hereNight:** The fort's walls are black against the stars, and the wind sighs through the empty gatehouse. Grass rustles across the open yard.
- **hereStorm:** Rain sweeps across the downs and pours through the roofless barracks. Water streams from the gatehouse arch, and the yard is a sheet of mud.

### The Dry Cuts (cave; in The Scar Hills)

- **info:** Old prospecting mines in the mountains south of Dennholt, dug in search of metal that was never found in any amount worth the work. The ground here is poor in ore, and the cuts show it: test pits, short tunnels and long trenches, all given up.
- **walk:** A stony path climbs from the castle's quarry into the gap between two mountain shoulders. Old trenches and tunnel mouths line its sides, each a little higher than the last.
- **camp:** A short tunnel ends a few strides into the rock, dry and out of the wind. Its floor is gritty, and old pick marks score its walls.
- **here:** Trenches and pits scar the mountainside, and dark tunnel mouths open in the rock between them. Heaps of broken stone spill down the slope, and the wind whistles across the cuts.
- **hereNight:** The tunnel mouths are pits of deeper darkness in the night slope. The wind rises in the cuts and dies away again.
- **hereStorm:** Rain sheets down the mountainside and fills the trenches with brown water. Loose stone slides and rattles down the old heaps.

### Emberley (ruin; in The Chalk Plains)

- **info:** A small farming village left empty, between the farmland and the coast. Its houses still stand around a green, but their thatch has rotted away and their fields have gone to thistle and scrub.
- **walk:** A lane runs west from the farmland, its hedges grown wild and tall. Grass covers the wheel ruts, and the first empty houses appear around a bend.
- **camp:** The soundest house on the green still has most of its roof. Its hearth is cold and its floor is thick with leaves, but the walls are solid.
- **here:** Empty houses stand around an overgrown green, their roofs sagging or gone. Doors hang open, nettles crowd the doorways, and a stone well sits in the middle of the green under a broken winch.
- **hereNight:** The empty houses are black shapes around the green. A loose shutter knocks in the wind, and owls call from the roofless barns.
- **hereStorm:** Rain drums on what is left of the roofs and pours through the gaps. The green is flooded, and the lane is a stream of mud.

### The Broken Aqueduct (ruin; in The Chalk Plains, or a Known Place of Palmcote)

- **info:** A line of imperial arches that once carried water across the grassland to the planted slopes round Palmcote. It breaks off mid-span, and long stretches of it have fallen. It can be seen for miles.
- **walk:** A track leaves the planted slopes and crosses open grassland. Ahead, a line of tall stone arches strides across the grass and stops short in midair.
- **camp:** Under the last whole span, fallen blocks make a sheltered corner out of the wind. Rainwater collects in the cracked channel overhead and drips through.
- **here:** Tall arches of pale stone march across the grass in a straight line, carrying a stone channel along their tops. A few spans on, the line ends in a jagged break, and fallen blocks lie in the grass below.
- **hereNight:** The arches stand black against the stars, and the wind hums through them. The broken end reaches out over nothing.
- **hereStorm:** Rain sheets off the arches, and water pours from the broken channel at the jagged end. The grassland around them is grey with driven rain.

### Hollowmouth (cave; in The Scar Hills)

- **info:** A large cave in the hills south of Harwick. Its mouth is wide enough to drive a wagon through, and it opens into a high chamber with passages leading on into the dark.
- **walk:** A rough path climbs from the town's pastures into the hills, through gorse and scattered rock. It ends below a cliff where a huge cave opens like a mouth.
- **camp:** The cave mouth gives a wide stone floor under a high roof, dry and out of the wind. The darkness at the back is never far away.
- **here:** A huge opening in the rock face gapes over a slope of fallen stone. Inside, the cave floor rises into a high chamber, and cold air flows out, smelling of earth and wet rock.
- **hereNight:** The cave mouth is a great black arch in the night slope. Cold air flows out of it steadily, and small sounds echo from somewhere deep inside.
- **hereStorm:** Rain sweeps across the slope but stops at the cave mouth. Water pours off the lip of rock above in a thin curtain.

### Chalk Pits (cave; in The Chalk Plains)

- **info:** Old chalk diggings on the open downs, worked out long ago. Pits, shafts and tunnels run down under the turf, and some have fallen in.
- **walk:** A track runs out across the open downs, cutting through short turf and white chalk. It leads to a stretch of ground pocked with grassy hollows and pits.
- **camp:** A wide, grassy hollow out of the wind makes a fair place to camp. Chalk dust whitens everything, and the edges of the nearby shafts crumble underfoot.
- **here:** White chalk shows through the grass in pits and hollows scattered across the down. Some are shallow bowls; others drop into dark shafts with crumbling white edges.
- **hereNight:** The pits and shafts are pools of shadow in the pale grass, and the chalk shows faintly under the stars.
- **hereStorm:** Rain turns the chalk to white slurry, and water pours into the pits and shafts. The ground around them is slick and treacherous.

### Lowmere (ruin; in The Tangled Forest)

- **info:** A village drowned when the lake rose. Its rooftops and a chapel tower stand in the shallows off the north shore, and its lanes run down from the bank into the water.
- **walk:** A track leaves the reed meadows and runs along the lake shore. It ends where the water has covered it, and rooftops show in the shallows ahead.
- **camp:** A house on the dry bank still stands above the waterline, with a sound floor and a roof full of holes. Reeds grow right up to its walls.
- **here:** Rooftops rise from the still water of the lake, and a stone tower stands above them with its bell opening empty. On the shore, the last houses stand half in the water, their doorways flooded.
- **hereNight:** The drowned rooftops are dark humps on the starlit water. The tower stands black above them, and the water laps quietly at the sunken doorways.
- **hereStorm:** Waves roll in over the drowned roofs and break against the tower. Spray blows across the shore, and the half-sunk houses shudder in the wind.


## Sound and pictures (2026-12-03)

Sound (ambience.js): marsh kind plays marshland; plains and hills kinds play open_road; the Rattlestone Foothills, the Scar Hills and the Gullet Gorge play a new highland bed (mountain_road_day by day, nature_outdoors_night by night), and the gorge lays river_current_stream over it. The Tangled Forest plays forest.

Pictures: all six pairs made by the designer and built 2026-12-03 (Wallpaper/ to scenery/*.webp via gen_ui_art.js --scenery); The Tangled Forest uses the forest picture. Checked live: each tile paints its own key.

## Backdrop prompts (2026-12-03, drafts for the designer)

Six pairs, written from each tile's `here` text in `overworld-data.js` and the house style in `BACKDROP_ART_WORKFLOW.md` section 1. The Tangled Forest already uses the forest picture. Each file name becomes the tile's own picture key (`The_Gullet_Gorge_Day.png` is `the_gullet_gorge`, the tile's name), so no `ALIAS` line is needed. Make one day picture per area, then the night picture as an edit of it (`gen-image.ps1 -Night ... -NightExtra "<night line>"`).

These are wild places, so the village template is changed: no buildings, no chimney smoke, no lamplit windows at night. The dry-ground rule still holds for mud, puddles and ruts. The marsh creeks and the gorge stream are permanent water, part of the place, not the weather.

Every day prompt ends with the same two lines:

```
Light and colour: soft overcast natural daylight, muted palette, nothing saturated. Realistic, gritty historical-drama still, photo-real painting, no cartoon outlines, no fantasy glow. 16:9, at least 1672x941.
No people, no animals as the subject, no buildings, no paths that look like roads, no mud, no puddles, no wheel ruts or tracks. No text, no signs, no logo, no watermark, no border.
```

### The Brackwater Marshes (`The_Brackwater_Marshes_Day.png`, `_Night.png`)

```
A wide 16:9 view standing inside a coastal salt marsh in pre-industrial England. Reeds stand head high on both sides of the frame, pale gold and grey-green. Between them winds a creek of slow brown water, and beyond it pools of still grey water and low islands of firm ground with a few stunted, wind-bent alders and grey stones half sunk in the turf. Far off, the reeds thin out toward a flat grey line where the marsh meets the sea under a low sky.
Camera: first-person point of view at standing eye height (about 1.6 m), natural 28 to 35 mm lens, looking level, horizon about mid-frame. Foreground: tussock grass and the reed edge within arm's reach, a strip of firm ground underfoot leading into the frame. The creek and the first alder island at 10 to 30 paces. Not aerial, not an overlook.
```

Night line: `The creeks and pools catch a faint grey moon sheen. Pale low mist lies over the water between the reeds. No lights anywhere.`

### Heather Moors (`Heather_Moors_Day.png`, `_Night.png`)

```
A wide 16:9 view standing on open upland moor in pre-industrial England. Heather and coarse grass roll away in long low swells in every direction, brown, purple-grey and olive. Grey limestone outcrops break through the heather, and a dark round sinkhole opens in a grassy hollow a short way ahead. A faint sheep track thins out through the heather and fades. Wide grey sky, wind-flattened grass, no trees except one small stunted thorn far off.
Camera: first-person point of view at standing eye height (about 1.6 m), natural 28 to 35 mm lens, looking level, horizon about mid-frame. Foreground: heather and a lichen-covered grey stone within arm's reach. The sinkhole and an outcrop at 10 to 30 paces. Not aerial, not an overlook.
```

Night line: `The moor is a dark rolling sea under the stars, the outcrops pale grey shapes. No lights anywhere.`

### The Rattlestone Foothills (`The_Rattlestone_Foothills_Day.png`, `_Night.png`)

```
A wide 16:9 view standing at the foot of a great mountain range in pre-industrial England. Long slopes of loose grey scree run down from a steep mountain wall, cut by narrow gullies choked with boulders. A rock overhang shelters a dry hollow at the foot of one gully. Here and there an old abandoned prospecting cut, a dark square notch in the slope with a small heap of broken stone below it. Sparse tough grass and heather between the stones. The mountain wall rises into low cloud.
Camera: first-person point of view at standing eye height (about 1.6 m), natural 28 to 35 mm lens, looking slightly up toward the mountain, horizon about mid-frame. Foreground: grey scree and a boulder within arm's reach. The gully mouth and overhang at 10 to 30 paces. Not aerial, not an overlook.
```

Night line: `The mountain wall is a black mass against the stars, the scree faintly pale. No lights anywhere.`

### The Chalk Plains (`The_Chalk_Plains_Day.png`, `_Night.png`)

```
A wide 16:9 view standing on open chalk downland grassland in pre-industrial England. Short pale-green turf rolls away to a wide sky, with white chalk showing through where the grass is thin. A long, low, straight bank of old earth, grassed over, runs across the land in the middle distance. A single lone hawthorn tree leans with the wind. A shallow grassy pit with white chalk sides. No hedges, no fields, no walls, nothing built.
Camera: first-person point of view at standing eye height (about 1.6 m), natural 28 to 35 mm lens, looking level, horizon about mid-frame. Foreground: short turf and a patch of white chalk within arm's reach. The thorn tree and the chalk pit at 10 to 30 paces, the old earth bank beyond. Not aerial, not an overlook.
```

Night line: `The plains lie pale and open under a wide starry sky, the earth bank a long dark line. No lights anywhere.`

### The Scar Hills (`The_Scar_Hills_Day.png`, `_Night.png`)

```
A wide 16:9 view standing in rough hill country in pre-industrial England. Slopes of gorse and bracken climb between broken grey cliffs, bare rock faces like old scars on the hillsides. Dark cave mouths open at the foot of the nearest cliff, half hidden by gorse. Grey boulders lie scattered in the bracken. A faint sheep path wanders up between them and disappears among the rocks. A few ravens high above the crags.
Camera: first-person point of view at standing eye height (about 1.6 m), natural 28 to 35 mm lens, looking slightly up the slope, horizon about mid-frame. Foreground: gorse and a boulder within arm's reach. The cliff and its cave mouths at 10 to 30 paces. Not aerial, not an overlook.
```

Night line: `The cliffs are pale shapes in the dark and the cave mouths are black. No lights anywhere.`

### The Gullet Gorge (`The_Gullet_Gorge_Day.png`, `_Night.png`)

```
A wide 16:9 view standing on the floor of a deep, narrow mountain gorge in pre-industrial England. Walls of bare grey rock rise steeply on both sides, so close the sky is a thin pale strip far overhead. A clear stream runs fast and white over stones along the gorge floor, beside a bar of grey gravel. A side ravine opens off into the mountain on one side. Ferns and moss cling to the lower rock, and a few fallen boulders lie in the stream.
Camera: first-person point of view at standing eye height (about 1.6 m), natural 28 to 35 mm lens, looking level up the gorge, horizon about mid-frame. Foreground: the gravel bar and the stream edge within arm's reach. The gorge narrowing and the side ravine at 10 to 30 paces. Not aerial, not an overlook.
```

Night line: `The gorge is black, the sky a narrow band of stars far above, the stream a faint pale ribbon. No lights anywhere.`
