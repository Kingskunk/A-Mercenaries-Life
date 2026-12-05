# Camp scenery to generate (temporary)

## Instructions for the image agent

Use your own image generator. Do not run `gen-image.ps1` or any other tool in this repository, and do not follow `BACKDROP_ART_WORKFLOW.md`'s ChatGPT-in-Chrome steps.

Make 14 pictures: a day and a night picture for each of the 7 camps below.

1. **Day picture:** generate it from the camp's day prompt, exactly as written.
2. **Night picture:** make it as an edit of that camp's day picture, not as a new generation. Use the night prompt below, plus that camp's own "Night extra" line. The camera, the fire ring, the kit, the rocks, the trees and the skyline must stay exactly where they are in the day picture. Only the light changes.
3. **Size:** 1672 × 941 pixels, landscape PNG. Crop or resize to that exact size if your generator gives another one.
4. **Save** both pictures to `Wallpaper/` at the repository root, named `<File name>_Day.png` and `<File name>_Night.png` (for example, `Wallpaper/Camp_Vale_Road_Day.png` and `Wallpaper/Camp_Vale_Road_Night.png`). Do not overwrite any other file in `Wallpaper/`.
5. **Check each picture before saving it.** Redo it if any of these appear: people, animals, a tent, text or letters, modern objects (metal camping gear, plastic, lanterns with glass globes, cars, power lines), wheel ruts or tyre tracks, or a view from above.
6. **Change nothing else.** Do not edit code, scenes or data files, and do not run the build. The designer wires the pictures into the game afterwards.

None of the pictures shows a tent, so they fit whether or not the player owns a camp kit. Each camp shows the same small kit: a stone fire ring, a bedroll, a pack and a kettle.

| File name | Tiles it covers |
| --- | --- |
| `Camp_Vale_Road` | Western Vale roads: Western Vale Road, The Northwest Road, The Downs Road, The West Downs Road, Fold Crossing, Verdant Way, Mossy Road, Maple Turn |
| `Camp_Reach_Road` | Valen Reach roads: The River Road, Ashrun Mouth, The High Grey Road |
| `Camp_Hill_Road` | Roads through hills: The Ashrun Cutoff, Greybank Rise, The Crossfield Road, Limestone Cut, Longshade Edge |
| `Camp_Forest` | Woods and wooded roads: Westwood, South Westwood, The Tangled Forest, The Longshade, West, Upper, Northeast and Deep Longshade |
| `Camp_Moor` | Hills and moors: The Scar Hills, The Gullet Gorge, The Splitjaw Ravines, Heather Moors, The Rattlestone Foothills |
| `Camp_Plains` | The Chalk Plains |
| `Camp_Marsh` | The Brackwater Marshes |

## Night prompt (the same for all seven; add the camp's "Night extra" line at the end)

```
Use the attached image as the exact scene. Keep the camera, composition, fire ring, bedroll, pack, kettle, rocks, trees, road and skyline in exactly the same place and shape. Change the lighting to night: a deep blue-grey moonlit night with a few faint stars, a pale moon haze in the sky, dark land, cool shadows. The ground stays dry. The campfire is now lit and burning low: warm orange firelight falls on the bedroll, the pack and the kettle, and fades out within a few paces. Beyond the firelight everything is dark and cool blue. There are no windows, lamps or lanterns anywhere. No people, no animals, no text, no watermark.
```

---

## Camp_Vale_Road (day)

```
A wide 16:9 cinematic landscape of a traveller's roadside camp on open chalk downland. Realistic, detailed, gritty historical-drama still, photo-real painting, no cartoon outlines, no fantasy glow.
Setting: pre-industrial English-style countryside of rolling grassy downs, a pale chalk-and-flint road curving away over a low rise, and a ragged hawthorn hedgerow along one side of it. The camp is in a grassy hollow a few paces off the road, in the lee of the hedge. Nearest the viewer: a ring of flint stones around a cold fire of grey ash and a few charred sticks with a thread of smoke, a dented iron kettle beside it, a rolled wool bedroll on a patch of flattened grass, a canvas pack leaning on it, and a small stack of gathered dead wood. No tent.
Camera: first-person point of view, as if the viewer is standing at the edge of the camp, at standing eye height (about 1.6 m), looking level, with a natural 28 to 35 mm lens. Not an aerial, overlook or bird's-eye view. The fire ring and kit at arm's length to two paces in the lower part of the frame, the hedge and road at 10 to 30 paces, and a hazy distance of rolling downs with a lone beech clump under a wide pale sky. Horizon about mid-frame.
Light and colour: soft natural daylight, muted palette of pale chalk, olive and straw-coloured grass, dark hawthorn, grey ash and brown canvas. Nothing saturated.
Everything is worn and used: frayed bedroll edges, a soot-blackened kettle, trampled grass. The road is dry pale chalk with scattered flints: no mud, no puddles, no wheel ruts, no tyre or tread tracks, no parallel tracks.
No people, no animals. No text, no signs, no logo, no watermark, no border.
```

**Night extra:** "The hedge is a black shape against the sky and the road shows only as a faint pale line."

---

## Camp_Reach_Road (day)

```
A wide 16:9 cinematic landscape of a traveller's roadside camp in a green river valley. Realistic, detailed, gritty historical-drama still, photo-real painting, no cartoon outlines, no fantasy glow.
Setting: pre-industrial English-style lowland of lush meadow grass, alder and willow trees, low dry-stone walls of grey stone, and a dirt road running beside a slow river. The camp is on a dry grassy bank between the road and the river, sheltered by an old leaning willow and a stretch of grey stone wall. Nearest the viewer: a ring of grey river stones around a cold fire of ash and charred sticks with a thread of smoke, a dented iron kettle, a rolled wool bedroll on the grass, a canvas pack leaning on it, and a small pile of driftwood. No tent.
Camera: first-person point of view, as if the viewer is standing at the edge of the camp, at standing eye height (about 1.6 m), looking level, with a natural 28 to 35 mm lens. Not an aerial, overlook or bird's-eye view. The fire ring and kit at arm's length to two paces in the lower part of the frame, the willow, wall and road at 10 to 30 paces, the river glinting beyond, and a hazy distance of soft green hills under a pale overcast sky. Horizon about mid-frame.
Light and colour: soft natural daylight, muted palette of deep green grass, grey stone, silver-green willow, brown water, grey ash and brown canvas. Nothing saturated.
Everything is worn and used: frayed bedroll edges, a soot-blackened kettle, moss on the wall. The road is dry packed earth with scattered stones: no mud, no puddles, no wheel ruts, no tyre or tread tracks, no parallel tracks.
No people, no animals, no boats. No text, no signs, no logo, no watermark, no border.
```

**Night extra:** "The river shows only as a faint dull sheen. A low mist lies along the far bank."

---

## Camp_Hill_Road (day)

```
A wide 16:9 cinematic landscape of a traveller's camp beside a road climbing through rough hills. Realistic, detailed, gritty historical-drama still, photo-real painting, no cartoon outlines, no fantasy glow.
Setting: pre-industrial English-style upland of steep grassy slopes, grey limestone outcrops, scattered gorse and a few wind-bent thorn trees. A stony dirt road climbs across the hillside and bends out of sight over a shoulder of the hill. The camp is on a small flat shelf just off the road, in the lee of a large grey boulder that breaks the wind. Nearest the viewer: a ring of grey stones around a cold fire of ash and charred sticks with a thread of smoke, a dented iron kettle, a rolled wool bedroll on the turf against the boulder, a canvas pack leaning on it, and a small heap of gorse wood. No tent.
Camera: first-person point of view, as if the viewer is standing at the edge of the camp, at standing eye height (about 1.6 m), looking level, with a natural 28 to 35 mm lens. Not an aerial, overlook or bird's-eye view. The fire ring and kit at arm's length to two paces in the lower part of the frame, the boulder and the road at a few to 20 paces, and beyond the road a fall of land to a hazy valley with further hills under a grey, windy sky. Horizon about mid-frame.
Light and colour: soft natural daylight, muted palette of grey limestone, dull green turf, dark gorse, grey ash and brown canvas. Nothing saturated.
Everything is worn and used: frayed bedroll edges, a soot-blackened kettle, lichen on the boulder. The road is dry stony earth: no mud, no puddles, no wheel ruts, no tyre or tread tracks, no parallel tracks.
No people, no animals. No text, no signs, no logo, no watermark, no border.
```

**Night extra:** "The firelight catches the face of the boulder. The hills beyond are black shapes against the sky."

---

## Camp_Forest (day)

```
A wide 16:9 cinematic landscape of a traveller's camp in an old broadleaf forest. Realistic, detailed, gritty historical-drama still, photo-real painting, no cartoon outlines, no fantasy glow.
Setting: pre-industrial English-style ancient woodland of huge oaks and beeches with thick mossy trunks, ferns and bracken, and a deep layer of fallen leaves. A narrow earth track winds between the trunks and out of sight. The camp is in a small clearing beside the track, between the great roots of an old oak that make a windbreak. Nearest the viewer: a ring of mossy stones around a cold fire of ash and charred sticks with a thread of smoke, a dented iron kettle, a rolled wool bedroll on the leaves between two roots, a canvas pack leaning against the trunk, and a small stack of fallen branches. No tent.
Camera: first-person point of view, as if the viewer is standing at the edge of the camp, at standing eye height (about 1.6 m), looking level, with a natural 28 to 35 mm lens. Not an aerial, overlook or bird's-eye view. The fire ring and kit at arm's length to two paces in the lower part of the frame, the oak and the track at a few to 15 paces, and further trunks fading into green-grey woodland haze. Trunks rise out of the top of the frame; a little pale sky shows through the canopy. Horizon about mid-frame.
Light and colour: soft dappled daylight under the canopy, muted palette of brown bark, dull green moss and fern, russet leaves, grey ash and brown canvas. Nothing saturated.
Everything is worn and used: frayed bedroll edges, a soot-blackened kettle, roots worn smooth. The track is dry earth and leaf litter: no mud, no puddles, no wheel ruts, no tyre or tread tracks, no parallel tracks.
No people, no animals. No text, no signs, no logo, no watermark, no border.
```

**Night extra:** "The firelight reaches the nearest trunks and roots. Beyond them the forest is black, with no sky showing through the canopy except a few faint stars."

---

## Camp_Moor (day)

```
A wide 16:9 cinematic landscape of a traveller's camp on a high, wild moor among rocky hills. Realistic, detailed, gritty historical-drama still, photo-real painting, no cartoon outlines, no fantasy glow.
Setting: pre-industrial English-style upland of heather, coarse grass, bracken and bare dark gritstone outcrops, with no road and no trees except one stunted wind-bent rowan. The camp is tucked under an overhanging gritstone outcrop that gives shelter from the wind. Nearest the viewer: a ring of dark stones around a cold fire of ash and charred heather roots with a thread of smoke, a dented iron kettle, a rolled wool bedroll on a bed of cut bracken under the overhang, a canvas pack leaning on the rock, and a small heap of dry heather stems. No tent.
Camera: first-person point of view, as if the viewer is standing at the edge of the camp, at standing eye height (about 1.6 m), looking level, with a natural 28 to 35 mm lens. Not an aerial, overlook or bird's-eye view. The fire ring and kit at arm's length to two paces in the lower part of the frame, the outcrop close on one side, and a long view across rolling heather moor to hazy rocky hilltops under a heavy grey sky. Horizon about mid-frame.
Light and colour: soft, cold natural daylight, muted palette of brown-purple heather, dark grey gritstone, dull straw grass, grey ash and brown canvas. Nothing saturated.
Everything is worn and used: frayed bedroll edges, a soot-blackened kettle, lichen on the rock. The ground is dry peat and heather: no mud, no puddles, no paths worn into tracks, no tyre or tread tracks, no parallel tracks.
No people, no animals. No text, no signs, no logo, no watermark, no border.
```

**Night extra:** "The firelight lights the underside of the overhang. The moor beyond is a black sweep with the hills dark against the sky."

---

## Camp_Plains (day)

```
A wide 16:9 cinematic landscape of a traveller's camp on wide open grassland. Realistic, detailed, gritty historical-drama still, photo-real painting, no cartoon outlines, no fantasy glow.
Setting: pre-industrial English-style chalk plain of long pale grass and wildflowers stretching flat to the horizon, with no road and no trees except a single far-off windblown thorn. A low weathered standing stone stands a few paces from the camp. The camp is in the long grass beside the stone, the only shelter there is. Nearest the viewer: a ring of white chalk and flint stones around a cold fire of ash and charred sticks with a thread of smoke, a dented iron kettle, a rolled wool bedroll on a patch of flattened grass, a canvas pack leaning on it, and a small bundle of dry sticks. No tent.
Camera: first-person point of view, as if the viewer is standing at the edge of the camp, at standing eye height (about 1.6 m), looking level, with a natural 28 to 35 mm lens. Not an aerial, overlook or bird's-eye view. The fire ring and kit at arm's length to two paces in the lower part of the frame, the standing stone at a few paces, and a vast flat distance of pale grass under a huge sky with high thin clouds. Horizon a little below mid-frame, so the sky feels wide.
Light and colour: soft natural daylight, muted palette of pale straw grass, white chalk, grey stone, grey ash and brown canvas. Nothing saturated.
Everything is worn and used: frayed bedroll edges, a soot-blackened kettle, lichen on the standing stone. The ground is dry turf and chalk: no mud, no puddles, no paths worn into tracks, no tyre or tread tracks, no parallel tracks.
No people, no animals. No text, no carvings, no signs, no logo, no watermark, no border.
```

**Night extra:** "A wide sky full of stars over the flat dark plain. The firelight catches one face of the standing stone."

---

## Camp_Marsh (day)

```
A wide 16:9 cinematic landscape of a traveller's camp on a dry island in a reed marsh. Realistic, detailed, gritty historical-drama still, photo-real painting, no cartoon outlines, no fantasy glow.
Setting: pre-industrial English-style fenland of tall brown reeds, dark still pools, sedge tussocks and a few low alder and willow scrubs, flat to the horizon. The camp is on a small raised hummock of dry grass, the one firm ground in sight, with a fallen grey alder trunk along one side for a seat and windbreak. Nearest the viewer: a ring of stones around a cold fire of ash and charred sticks with a thread of smoke, a dented iron kettle, a rolled wool bedroll on the dry grass, a canvas pack leaning on the fallen trunk, and a small bundle of dry reeds and sticks. No tent.
Camera: first-person point of view, as if the viewer is standing at the edge of the camp, at standing eye height (about 1.6 m), looking level, with a natural 28 to 35 mm lens. Not an aerial, overlook or bird's-eye view. The fire ring and kit at arm's length to two paces in the lower part of the frame, the fallen trunk at a pace or two, the reeds and dark pools at 5 to 30 paces, and a hazy flat distance of reed beds under a low grey sky. Horizon about mid-frame.
Light and colour: soft, damp natural daylight, muted palette of brown reed, dark peaty water, grey-green sedge, grey ash and brown canvas. Nothing saturated.
Everything is worn and used: frayed bedroll edges, a soot-blackened kettle, moss on the trunk. The hummock is dry grass; the pools are still and flat, with no boats and no paths worn into tracks.
No people, no animals, no birds. No text, no signs, no logo, no watermark, no border.
```

**Night extra:** "A low white mist lies over the reeds and pools. The pools show only a faint dull sheen."
