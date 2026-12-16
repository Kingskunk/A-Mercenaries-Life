# The Deep Ashstone Barrow, the way out · Backdrop prompts (2026-12-15)

Prompts for the five places built on 2026-12-15 (`ruins/deep_ashstone_barrow.txt`). They follow `BACKDROP_ART_WORKFLOW.md` (first-person eye-height camera, a natural lens, no people, no text). Each picture shows only what the page's prose says, seen from where the player stands when the page opens. They also match the look of the deep barrow's existing pictures (`Deep_Ashstone_Barrow_Standing_Stones.png`): dark, detailed and painted to look like a photo, firelit, with magic light only where the prose has it.

**How to run them.** Make each base picture first. A variant (the slab raised, the chest open, the back door at night) is an **edit of its base picture**: attach the base image and send the edit prompt, so the view stays the same. With the gen-image tool, send the edit in the same chat (`-Night -ChatUrl`, or `-Then`).

**Style anchor** (start every base prompt with this):

```
Dark fantasy underground scene, realistic and detailed, photo-real painting like a still from a gritty historical drama, no cartoon outlines. Inside an ancient barrow deep under a hill: rough natural rock, old cut stone, moss. First-person view at standing eye height (about 1.6 m), looking level, natural 28 to 35 mm lens, not aerial, not fisheye. Wide 16:9, at least 1672x941. No people, no animals, no text, no watermark, no border.
```

---

## 1. Hallway 5 · `Deep_Ashstone_Barrow_Hallway_5.png` (single)

The player has just come up the stair from the Standing Stones and stands at the top of the steps, looking along the ledge.

```
[style anchor]
The viewer stands at the top of a short flight of worn stone steps that has just climbed over a ridge of dark rock. Ahead lies a narrow ledge of pale, dry sand between rock walls. A few paces ahead on the ledge stands a six-sided bowl of black iron on short squat legs, full of bright orange flame, with no wood or coal in it: the fire rises from the bare iron. Beyond the bowl, a passage of loose grey stones turns left and climbs away into shadow. On the right, below the edge of the ledge, a thin waterfall spills down the rock into a small green pool. The fire bowl is the main light, warm orange on the sand and rock, with cool blue-grey darkness and faint mist beyond it.
```

## 2. Hallway 6 · `Deep_Ashstone_Barrow_Lever_Hall.png`, plus `_Slab_Up`

The player has come up the passage from the south and stands where it turns.

```
[style anchor]
A narrow natural rock passage floored with loose grey stones, yellow-green moss in the cracks between them, climbing gently toward the viewer's eye line. A few paces ahead the passage turns sharply left. On the rock wall facing the viewer at the corner, at chest height, a small square box of old dark wood is fixed to the stone, and a rusted iron ring hangs beneath it on a short chain. Just past the corner, to the left, a huge squared slab of pale smooth stone fills the tunnel completely from wall to wall and floor to roof, with no gap round it. Dim, warm orange light comes from behind the viewer; the slab and the corner are in soft shadow.
```

**Edit, `Deep_Ashstone_Barrow_Lever_Hall_Slab_Up.png`:**

```
Use the attached image as the exact scene. Keep the camera, the passage, the wooden box, the ring and chain, and the walls exactly the same. Change only the slab: it is raised up into the roof, so its bottom edge is above head height, and the dark tunnel runs on beyond it. A little dust hangs in the air under it. No people, no text, no watermark.
```

## 3. Hallway 7 · `Deep_Ashstone_Barrow_Ledge_Cavern.png` (single)

The player stands at the mouth of the tunnel from the slab, looking across the cavern to the drop.

```
[style anchor]
A small, low cavern of grey rock with a flat floor of pale dust. Behind the viewer, out of frame, a mossy tunnel. Across the cavern, ten paces ahead, the floor simply ends at a broken, uneven edge. Beyond the edge nothing of the room below can be seen, only a warm orange glow rising from below and lighting the far wall and the underside of the roof. The rest of the cavern is cool and grey, lit only by that glow.
```

## 4. Room 6, the Horned Shrine · `Deep_Ashstone_Barrow_Horned_Shrine.png`, plus `_Chest_Open`

The player has climbed down the ledges on the east side and stands near their foot, looking across the room toward the north wall.

```
[style anchor]
An oval cave lit deep warm orange from end to end. The floor is rough cobbles with patches of yellow moss. On the far wall, high up, a huge white horned skull of an ox is fixed to the rock, its horns as broad as a cart wheel. Below it stands a low round stone dais, and on it a shallow stone bowl holding a smaller skull, with a dull red glow lying in the bowl. On each side of the dais, a six-pointed star is cut into the cobbled floor and filled with flame that rises straight out of the stone, with no wood or oil. Thin white roots push up through the cracks near the two fires. On the right edge of the frame, against the wall below broken rock ledges, stands a closed wooden chest bound with iron straps and shut with a heavy, rust-brown iron lock. On the left, the cave runs on into darkness.
```

**Edit, `Deep_Ashstone_Barrow_Horned_Shrine_Chest_Open.png`:**

```
Use the attached image as the exact scene. Keep everything exactly the same except the chest on the right: its lid stands open, the old wood split round the lock, and the chest is empty but for a little dry straw. No people, no text, no watermark.
```

## 5. The Back Door · `Deep_Ashstone_Barrow_Back_Door_Day.png` and `_Night`

The player stands in the passage, looking west up toward the way out. The page has a day and a night version, so this is a pair.

```
[style anchor]
A rough cave passage climbing gently toward the open air. A low white mist creeps along the floor toward the viewer. From the roof hang thick, tangled roots, more of them the further the passage goes, until at the far end they fall like a curtain. Through gaps in the roots at the end, grey-green daylight shows open sky and, far below and out of the hill, the reeds of a marsh. The passage is cold and damp; the only light is the daylight from the end.
```

**Edit, `Deep_Ashstone_Barrow_Back_Door_Night.png`:**

```
Use the attached image as the exact scene. Keep the camera, the passage, the roots and the mist exactly the same. Change the light to night: through the roots, a deep blue-grey night sky with a few stars, and far below a dark marsh under a sheet of pale mist. The passage is in deep blue shadow. No people, no text, no watermark.
```

---

## Wiring, once the pictures are in `Wallpaper/`

`web/mygame/scenery.js` `DEEP_ASHSTONE_ROOMS` gets `dab_j5`, `dab_j6`, `dab_j7`, `dab_r6` and `dab_x2`. `deepAshstoneKey` adds `_slab_up` in `dab_j6` when `dab_slab_up`, `_chest_open` in `dab_r6` when `dab_r6_chest`, and the night version at `dab_x2`. Done 2026-12-15: the eight pictures (1680x945) are in `Wallpaper/`, registered by `tools/gen_ui_art.js` and wired in `scenery.js`. Sound (`ambience.js`): the shrine a crypt's hush, the halls and the back door the underground quiet, with the falls under Hallway 5 and the marsh at the back door laid over it.
