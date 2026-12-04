# Pitched Camps and Prisoners: Plan

Status: Phases A, B and C BUILT (2026-12-04). Agreed with the user 2026-12-04; build one phase at a time, each on its own yes.

Why: a bounty outlaw who gives up is now walked to the nearest lockup in one jump of the clock (`forts/bounty_hunt.txt` `bh_surrender` / `bh_lockup`). The user wants the prisoner to stay in the open world, but building capture and holding scenes into every town and village would never end. A camp that stays where it was pitched gives one place to hold prisoners, and it works with any tile, town or route.

This replaces the earlier choice (BOUNTY_PLAN.md, step 3) of a short walk to the lockup with no prisoner-in-tow state.

## 1. Pitched camps (Phase A, no prisoners needed)

- **Pitching.** Making camp on a wild tile (`ow_can_camp`: any tile that is not a town) pitches a camp there. The game remembers it: `camp_tile` (node id, "" for none) and `camp_day` (the day it was pitched).
- **One camp at a time.** Making camp on another tile strikes the old one and pitches the new one. While a prisoner is tied at the old camp, pitching a new one is refused (a line, no page) until the prisoner is collected.
- **On the map.** `overworldmap.js` draws a small ⛺ on the camp's node (Emoji 12 or older; ⛺ is fine). The map card for that node names it ("Your camp").
- **Coming back.** On the camp's tile, the tile page's "Make camp." becomes "Return to your camp." (the existing `overworld/camp.txt camp_hub`: sleeps, short rest, drill, washing). The camp page ends with "Leave the camp standing and go back to the road." or "Strike camp and go back to the road." (built 2026-12-04: the strike is on the camp page, not the tile page, so the tile page keeps one camp button).
- **Built (2026-12-04):** `camp_tile`, `camp_day` (the last day made or returned to), `camp_arrive` / `camp_arrive_page` (the camp page's first line prints only on the arrival page, and again on its refresh), `camp_left` (startup_parts/23). `overworld.txt` ow_here (fall-apart check, the two camp buttons), `camp.txt` (arrival lines, leave or strike), `overworldmap.js` `campHere` (the ⛺ pin, "Your camp is pitched here." on the card). Play scripts `tools/play_scripts/systems/camp_pitch_new`, `camp_return`, `camp_pitch_elsewhere`, `camp_strike`, `camp_fell_apart`. `tools/probe_overworld_map.js --stats=<json>` shows it in the real map.
- **Left too long.** A camp nobody returns to for 10 days falls apart: `camp_tile` clears with no message, and the icon goes. A tied prisoner is never left in a camp that falls apart, since the prisoner rolls to escape first (section 2).
- **What stays out.** No item stash at the camp (logged in MECHANIC_IDEAS.md). No second camp. A town tile never holds a camp.
- **Prose.** The camp's look comes from the tile's own `camp` line in `overworld-data.js` (bx: "A low island of firm ground rises among the reeds..."), so every wild tile already has one. Return lines say what is still there (the fire ring, the flattened ground), environment only, no people.

## 2. Prisoners (Phase B)

- **Taking one.** An outlaw who gives up (`bh_surrender`: Intimidation before the fight) is bound with a hemp rope (`has_hemp_rope`, used up and returned on hand-in) and becomes a prisoner in their bounty slot: `btyN_held` = "tow" (with you), "camp" (tied at your camp) or "" (none). The one bolt for freedom at the capture (Athletics or Intimidation DC 13) stays.
- **No rope (decided 2026-12-04):** the player's belt binds them instead (`btyN_rope` false), and a belt is easier to work loose at camp (30% a day against the rope's 15%, `BOUNTY_TIED_ESCAPE_PCT`).
- **Beasts** are never taken alive. Proof is carried as now.
- **In tow.** The prisoner walks with you across the real map: travel events, night halts and camps as normal. You cannot ride (the same rule as leading a stray, `overworld.txt` `ow_tr_leading`). You can enter only a place that takes the hand-in (a fort with the region's board, later a town barracks). Every other village, town or city is closed while a prisoner is in tow: the map card says why, in one line.
- **Leaving one at camp.** On the camp's tile: "Tie ${short} to a tree." Then the player is free to go anywhere. "Untie ${short} and take them along." brings them back into tow. Up to three prisoners, one per bounty slot.
- **Escape at camp.** Each day a prisoner is left tied at camp, one roll: about 15% a day (tuned in play). Rope rather than a strap, and later a picket or a camp kit, can lower it. The roll happens on the next arrival at the camp or the next look at the board, worked out from the days away (no daily timer to run). An escaped prisoner's bounty goes back to "moved on": a new sighting, trail reset, no wounds (`bh_move_quarry`, already built). Coming back to a cut rope is its own short page.
- **Escape on the road.** None besides the capture bolt, and the camp nights in Phase C.
- **Handing in.** At a board of the region, a prisoner in tow is handed in as now (`bb_hand`, the alive pool, +10 copper); the rope comes back. A prisoner tied at camp cannot be handed in from the board.
- **The old jump.** `bh_lockup` (the one-jump walk to the nearest lockup) is retired once Phase B works.

- **Built (2026-12-04):** `bounty-data.js` (`boards` per region, `bountyHeld`, `bountyTowState`, `bountyCampReturn` (the escape roll: seeded per day, so a replay agrees), `bountyCampLine`, the bind/led pools), `bounty_hunt.txt` (`bh_surrender` binds, `bh_lockup`, renamed `bh_bound`, now leads the prisoner off instead of walking to a lockup), `bounty_board.txt` (no hand-in for a prisoner at camp; the hand-in gives the rope back), `overworld.txt` (tile page lines, every way into a place keyed on `ow_entry_pos`, "Make camp" shown but not selectable while a prisoner is tied at the camp, the camp never falls apart with a prisoner in it, no riding), `camp.txt` (tie, untie, the return lines), `overworldmap.js` (no riding, "with a prisoner (walking pace)"). Play scripts `tools/play_scripts/story/forts/bounty_prisoner_*.json` (7).
- **Not checked in a browser:** how the greyed "Make camp" option looks on the real page (the play tool does not show options that cannot be taken).

## 3. Nights at a camp with a prisoner (Phase C, later)

Camp events (`travel-events-data.js` CAMP_EVENTS) that need a prisoner:
- **A try at the ropes** in the night (a Perception or Wisdom save to wake in time).
- **A bribe offer**: coin hidden somewhere for letting them go (a choice, never forced).
- **Rescue by mates: only when a mate ran.** An outlaw who gives up with mates (`bh_mates` > 0) has those mates run off (`surrenderMates` lines). Only then can they come back for their friend in the night; the slot remembers it (`btyN_mates_loose`). An outlaw taken alone, or whose mates fell in the fight, has nobody to come. (The user, 2026-12-04: no rescue unless the companion also escaped.)

- **Built (2026-12-04):** when the player beds down (`overworld.txt ow_camp_pre`) with a prisoner in tow or tied at this camp, and no stranger came to the fire, `bountyNightPlan` gives a 30% chance of a night (ropes 45, bribe 25, mates 30 by weight; seeded by the clock; `ow_event_force` "prisoner_ropes" / "prisoner_bribe" / "prisoner_mates" for tests). Pages in `forts/bounty_hunt.txt` `bh_night_ropes` (Perception DC 12 against a rope, 14 against a belt), `bh_night_bribe` (half again the reward, hidden nearby; once per prisoner, `btyN_bribed`; taking it gives up the bounty and returns the rope), `bh_night_mates` (the same companions `bountyFight` gave the quarry, `bountyArmMates`; fight, or let them go; `btyN_mates_loose` clears either way). A prisoner who gets away goes through `bountyLetGo` (shared with the camp return). Play scripts `tools/play_scripts/story/forts/bounty_night_*.json` (7).
- **Alarm (built 2026-12-04, RAW):** with a prisoner in tow or tied here, the camp page offers "Lay an Alarm ward round the camp." (`camp.txt camp_alarm`; a ritual for a wizard, a slot otherwise; `camp_alarm_tile`, `camp_alarm_end`, 8 hours). Alarm sounds when someone comes into the ward, not when a prisoner inside it slips the knots, so it does nothing on the ropes night. On the mates night, a ward with at least 4 hours left at bedtime wakes the player as they come in, and a fight opens with the player's surprise (`bh_night_ward`). Play scripts `camp_alarm_ward`, `bounty_night_mates_ward`, `bounty_night_mates_ward_spent`.

## 4. Files to touch

- `startup_parts/` (a new part beside 75_bounties.txt): `camp_tile`, `camp_day`, `btyN_held`, `btyN_mates_loose`, `btyN_rope`, the locks.
- `scenes/overworld/overworld.txt`: pitching in `ow_camp_pre` / `ow_camp`, the return and strike options on the tile page, the tow rule beside `ow_tr_leading`, the closed-town rule.
- `scenes/overworld/camp.txt`: tie and untie, the cut-rope page.
- `scenes/forts/bounty_hunt.txt`: `bh_surrender` makes a prisoner in tow; `bh_lockup` retired.
- `scenes/forts/bounty_board.txt`: hand-in of a prisoner in tow; the escape roll for prisoners at camp.
- `overworldmap.js`: the ⛺ on the camp's node, the card line, closed town cards while in tow.
- `bounty-data.js`: the escape chance, prose pools (tying, untying, cut rope, hand-in of a prisoner).
- `travel-events-data.js`, `scenes/overworld/travel_events.txt`: Phase C events.
- Play scripts (`"refresh": true`): pitch and return, strike, fall apart, tie and untie, escape at camp, hand-in from tow, a town refused while in tow.

## 5. Build order

1. Phase A: pitched camp, icon, return, strike, falls apart. Play scripts.
2. Phase B: prisoner in tow, closed towns, tie and untie at camp, escape roll, hand-in, retire `bh_lockup`. Play scripts.
3. Phase C: the night events, including the mates' rescue.
