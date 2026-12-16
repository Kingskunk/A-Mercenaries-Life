# The Deep Ashstone Barrow, the way out · Playable Draft (2026-12-15, built the same day in `ruins/deep_ashstone_barrow.txt`)

**Built, with these changes from the draft:** Hallway 5 was rewritten from the map (two flights of stone steps to a sand ledge with an iron fire bowl, not a plank walkway); the climb buttons read "Go west, climbing down the ledges." and "Go east, climbing back up the ledges."; picking the chest's lock needs a Lockpick Set (advantage), as elsewhere; Hallway 7 and the back door read the same from either side. The draft below is kept as written.

Play this from the Story Boards server (`/draft#file=drafts/deep_ashstone_barrow_last_rooms.md`). It covers the last five places on the map, all still on the map file's `unbuilt` list: Hallway 5 (`dab_j5`), Hallway 6 with the lever (`dab_j6`), Hallway 7, the small cavern (`dab_j7`), Room 6 (`dab_r6`) and the exit (`dab_x2`). The player has come up the stair from the Standing Stones (`dab_r5`).

## What the designer decided (2026-12-15)

- **Hallway 6 is the lever junction.** A lever lifts the stone slab that blocks the tunnel west.
- **Hallway 7 is a small open cavern.** From its edge you climb down into Room 6.
- **Room 6 has no fight, no trap and no rune magic.** It's the last room before the exit.
- **Room 6 is a shrine, lit by the leyline.** The barrow sits on a strong leyline (Nine Court board, "The leyline"), and that is what keeps its fires burning this deep. The builders put their shrine where it runs closest, by the way out. The player never hears the word: he feels the warmth and sees fires burning with no fuel.
- **The chest** holds a little coin, a scroll and an Opal.
- **A regrowing plant** grows here, not one from the Ashstone Barrow.
- **The exit** leads out into the same marsh tile as the Ashstone Barrow's own cave mouth (`ow_pos "bx"`).
- **Level-up points (2026-12-15).** The deep barrow gets one point in all, for killing the draugr (`dab_r5_draugr = "dead"`), in a new `count_finished_deep_ashstone_barrow` called from `character_progression.txt` beside the Ashstone Barrow's. The back door and the standing stones give none. The Ashstone Barrow's four stay as they are: the puzzle already covers Rook, and the spider comes too early for one.
- **It's a way in too (2026-12-15).** Once the player has come out through it (`dab_x2_found`), the marsh tile lists it under Known places, beside the Ashstone Barrow's hidden cave, and the climb up starts a deep barrow run at the exit.

## Choices made here, for the designer to change

- **The lever just works.** No check. Pulling the iron ring raises the slab, and it stays up for good (a permanent flag, `dab_slab_up`, which the dungeon's refill never clears).
- **The slab is the reason for the lever.** The lever is only on the Hallway 6 side. Seen from Hallway 7, the slab is a blank wall with no handle. The player can only find the cave mouth by coming through it from inside, so by the time he uses it as a way in, the slab is already up.
- **The climb is the room's challenge.** Down from Hallway 7 into Room 6, and back up again: Athletics or Acrobatics (the better), DC 12. A fail means you slip and take 1d6, but you still get where you were going, so nobody is stuck.
- **The chest is locked.** Two ways in:
  - **Pick it:** Sleight of Hand with thieves' tools, DC 12, 10 minutes. A fail costs the time and you can try again, or force it.
  - **Force it:** Athletics, DC 12. A pass takes 5 minutes. A fail takes 10 more minutes of hammering and wrenches your shoulder for 1d4.
  - The deep barrow has no wandering encounters (`dab_table` is empty), so noise can't bring anything. The cost of forcing is HP and time.
- **The chest:** 1 gold crown and 2 silver marks (120c), one Opal (`gem_opal`), one Misty Step scroll (`scroll_misty_step`).
- **The plant:** Pale Crackroot (`pale_crackroot`), Nature or Survival DC 11, through `dungeon.txt dg_forage`, back at the dungeon's refill. It grows in the warm cracks round the fire circles.
- **An optional look at the dais:** History or Religion, DC 12. A pass tells the player what the room was for: a shrine where the dead were given their last gifts on the way in. A fail sees only carvings of cattle. No reward beyond understanding it, like the History check at the standing stones.
- **Room 6 is a safe camp** once you're down: warm and dry, so ⛺ Make camp and sleep (with a camp kit), at warm. The two fire circles count as the room's light.
- **Titles:** Hallway 5, Hallway 6, Hallway 7 like the other halls; "The Horned Shrine" for Room 6; "The Barrow's Back Door" for the exit. Both names are mine.

## Questions for the designer

0. **Hallway 5 is my guess.** You haven't described it yet, so the walkway over the gap and the fire ring in its floor are invented. Tell me what the map shows there and I'll rewrite it.
1. **Does Room 6 need a name of your own?**
2. **Is a fall on the climb (1d6) too much**, or about right next to the draugr?


## How it plays

```play
let weapon_prose = longsword

# j5
[b]◈ HALLWAY 5[/b]

The stair from the standing stones climbs through the rock and comes out on a walkway of thick old planks, laid across a gap in the cave floor. Below the boards there's only dark, and the roar of the waterfalls comes up through the cracks between them.

At the far end of the walkway, a ring of carved stone is set into the floor, and a fire burns orange inside it with nothing to feed it. North of it, a passage climbs away over loose stones.
- Go north, up the passage. -> j6
- Go south, down the stair. -> r5

# r5
(The Standing Stones, already built.)
- Go north, up the stair. -> j5

# j6
[b]◈ HALLWAY 6[/b]

The passage climbs north over loose grey stones, with yellow moss in the cracks between them, and then turns hard to the west. On the north wall, at chest height, a small wooden box is fixed to the rock. An iron ring hangs under it on a short chain, rusted dark.
? not dab_slab_up: Just past the corner, a great squared slab of pale stone fills the tunnel from wall to wall. There's no gap round it anywhere, not even enough to slip a knife into.
? dab_slab_up: Just past the corner, the slab that closed the tunnel hangs up in the roof, and the passage runs on west underneath it.
- once if not dab_slab_up: Pull the iron ring. -> lever
- if dab_slab_up: Go west, under the slab. -> j7
- Go south, back down the passage. -> j5

# lever
You take the ring in both hands and pull. For a moment nothing moves. Then the chain gives a hand's width, something knocks inside the box, and a deep grinding starts up in the rock all round you.

The slab lifts. It rises slowly, shedding dust and grit, until its bottom edge is above your head, and there it stops with a heavy thud. Cold air comes through underneath it, smelling of earth.
set dab_slab_up
-> j6

# j7
[b]◈ HALLWAY 7[/b]

West of the slab, the tunnel winds a long way through the rock, over the same mossy stones. Then it opens out into a small cavern with a dusty floor, and on the far side the floor just stops.

You come to the edge. Below you, a drop about three times your own height falls away in broken ledges of rock, down into a room lit orange. The warmth of it comes up over the edge and onto your face.
- Climb down the ledges. [Athletics / Acrobatics DC 12] -> down: r6_down | slip: r6_slip
- Go east, back under the slab. -> j6

# r6_down
You find the first ledge with your foot, then the next, and lower yourself from one to the other until you drop the last little way onto the floor.
-> r6

# r6_slip
Halfway down, a ledge crumbles under your boot. You drop, hit the next one hard with your hip, and slide the rest of the way to the bottom in a rush of dust.
(1d6 damage.)
-> r6

# r6
[b]◈ THE HORNED SHRINE[/b]

The room at the bottom is warm, warmer than anywhere else you've been down here, and lit orange from end to end. The floor is rough cobbles, with yellow moss spread across them in patches.

A huge horned skull is fixed high on the north wall, white and broad as a cart wheel across the horns. Below it, on a low round dais, sits a smaller skull in a shallow bowl of stone, and a red glow lies in the bowl round it. On either side of the dais, a six-pointed figure is cut into the floor and filled with fire. Neither has any wood or oil in it. The flames come straight up out of the stone.

You can feel the warmth through the soles of your boots, and a faint hum, like a held note, that you feel more in your teeth than hear. A wooden chest stands against the east wall, below the ledges you came down. To the west, the cave goes on into the dark.
-> r6_menu

# r6_menu
- once if not dab_r6_chest_open: Open the chest. -> r6_chest
- once: Look at the dais. [History / Religion DC 12] -> knows: r6_dais_pass | none: r6_dais_fail
- if not dab_r6_picked: Gather the pale roots by the fires. [Nature / Survival DC 11] [~15 min] -> got: r6_root | spoiled: r6_root_fail
- ⛺ Make camp and sleep. -> r6_camp
- Climb back up the ledges. [Athletics / Acrobatics DC 12] -> up: j7_up | slip: j7_slip
- Go west, into the dark. -> x2

# r6_chest
The chest is old wood bound with iron straps, and its lid is held shut by a heavy iron lock, rusted brown but whole.
- Pick the lock. [Sleight of Hand DC 12, needs thieves' tools] [~10 min] -> open: r6_picked | jammed: r6_pick_fail
- Force it open. [Athletics DC 12] [~5 min] -> open: r6_forced | stuck: r6_force_fail
- Leave it for now. -> r6_menu

# r6_pick_fail
The pins inside are thick with rust, and they won't sit. After a while you have to give up and take your picks out.
- Try the lock again. [Sleight of Hand DC 12] [~10 min] -> open: r6_picked | jammed: r6_pick_fail
- Force it open. [Athletics DC 12] [~5 min] -> open: r6_forced | stuck: r6_force_fail
- Leave it for now. -> r6_menu

# r6_picked
The last pin gives with a gritty click, and the lock drops open in your hand.
-> r6_loot

# r6_forced
You get your fingers under the lid, brace a foot against the chest and heave. The old wood splits round the lock with a crack that echoes off the walls, and the lid comes up.
-> r6_loot

# r6_force_fail
The lid won't give. You heave and twist at it until the wood finally splits round the lock, but something pulls in your shoulder as it goes.
(1d4 damage, 10 more minutes.)
-> r6_loot

# r6_loot
set dab_r6_chest_open
Inside, packed in dry rushes, there's a little heap of coins, a scroll in a case of hard leather, and a milky stone the size of your thumbnail. When you turn it, colours move inside it, green and red and blue, like light on oil.

[b][💰 Found: 1 Gold Crown and 2 Silver Marks][/b]
[b][📜 Found: Scroll of Misty Step][/b]
[b][💎 Found: Opal][/b]
-> r6_menu

# r6_dais_pass
You crouch by the dais. Round its edge, worn almost smooth, runs a line of carved cattle, one behind the other, all walking the same way. Small clay bowls lie broken in the dust at its foot, dozens of them, and a few still hold a crust of something that might once have been grain.

You know this from old stories. The people who built barrows like this one carried their dead in past a shrine to their herd-god and left gifts there, food for the road and something of value, so the dead wouldn't go down to the dark with nothing. This was the last thing they saw on the way in.
-> r6_menu

# r6_dais_fail
You crouch by the dais. Round its edge, worn almost smooth, runs a line of carved cattle, one behind the other, all walking the same way. Broken clay bowls lie in the dust at its foot. Whatever it all meant to whoever carved it, you can't work it out.
-> r6_menu

# r6_root
In the cracks round the fire circles, where the stone is warmest, white roots have pushed up through the cobbles, thin and twisted and split along their length. You work a few of them loose.
[b][🌿 Found: Pale Crackroot][/b]
set dab_r6_picked
-> r6_menu

# r6_root_fail
In the cracks round the fire circles, white roots have pushed up through the cobbles. They're brittle, and the first two snap off short in your fingers, too broken to be any use. The rest will need time to grow back.
set dab_r6_picked
-> r6_menu

# r6_camp
(The shared camp scene: warm, dry, sleep until morning.)
-> r6_menu

# j7_up
You go up the ledges one at a time, testing each one before you trust it, and pull yourself over the edge into the dust.
-> j7

# j7_slip
A ledge crumbles under your hand near the top, and you drop back down onto the one below and bark your shin. You get a grip on the second try and haul yourself over the edge.
(1d6 damage.)
-> j7

# x2
[b]◈ THE BARROW'S BACK DOOR[/b]

The cave runs west from the shrine and climbs, and the warmth falls away behind you. The air turns cold and damp and starts to smell of mud and rotting reeds. Roots come down through the roof, more and more of them, until you're pushing through them like a curtain.
? day: Then there's daylight ahead, grey and green through the roots, and through the gap you can see open sky and, far below, the reeds of a marsh.
? night: Then there's night sky ahead through the roots, pricked with stars, and far below, the marsh lies dark under a sheet of mist.
- Climb out through the roots, down to the marsh. -> out
- Go east, back to the shrine. -> r6

# out
You push through the roots into the open air. The cave mouth is a low crack in a steep face of the barrow's hill, hidden behind a fall of rock and a mat of roots, and you'd never have seen it from below. You pick your way down the slope over loose stones and wet turf until the ground levels out among the reeds.
=== Into the marsh…
set dab_x2_found
-> marsh

# marsh
(The overworld, the marsh tile `bx`. Under Known places, beside the hidden cave of the first barrow:)
- if dab_x2_found: Climb up to the low crack in the hillside. -> enter

# enter
You leave the reeds and pick your way up the steep side of the hill, over loose stones and wet turf, to the fall of rock that hides the crack. You push through the roots and duck inside.
-> x2
```

## Notes for the build

- **Five pages come off the map's `unbuilt` list:** `dab_j5`, `dab_j6`, `dab_j7`, `dab_r6`, `dab_x2`. Each needs `dg_seen_`/`dg_mark_` lines in `dab_forget_map` and `dg_done_` in `dab_respawn` (the checker, `tools/check_dungeon_map.js`, asks for them).
- **The way from j6 to j7 is hidden until the slab is up:** the map file's edge becomes `["dab_j6", "dab_j7", "dab_slab_up"]` (a hidden edge, GAMEPLAY_MECHANICS_RULES.md "Hidden edges").
- **The climb** sits on the way between j7 and r6, so it's two moves with a check each, written by hand like the bridge in Hallway 4.
- **Room flags:** `dab_r6_chest_open` is for good. `dab_r6_picked` clears in `dab_respawn` with the plants. `dab_slab_up` is never cleared.
- **The camp** goes through `dungeon.txt dg_sleep` with the warm setting, as the Ashstone Barrow's braziered rooms do.
- **The exit** ends the run (`dg_run_end`), walks 20 minutes and lands on the overworld at `bx`, like `ruins/ashstone_barrow.txt ab_x2_out`. Pictures: the five places have no backdrop yet.
- **The way in:** a new flag `dab_x2_found` (startup_parts `80_ashstone_barrow.txt` and `mygame.js`), set on arriving at the exit from inside. `overworld/overworld.txt` gets a second `bx` option gated on it, after the Ashstone Barrow's, which goes to a new `dab_x2_enter` (20 minutes up, then `dg_run_begin` with `dg_start "dab_x2"`), copied from `ab_x2_enter`. The tile card's Known places list picks the option up by itself (`overworldmap.js`).
- **Prose rules checked:** no em dashes; the fires and the hum are what the player feels, and nobody names the leyline; the History pass says "you know this from old stories" rather than telling him something he couldn't know.
