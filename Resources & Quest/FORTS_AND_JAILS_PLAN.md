# Forts and Jails: Plan

Status: AGREED (2026-12-04): the user accepted all four recommendations in section 4. Nothing built yet. Build one piece at a time, each on its own yes.

Why: bounties have one board per region, and today only Fellgate (Reach) and Dennholt (Vale) carry it. The pay lines promise "any Scales fort" and "any fort in the Western Vale". A prisoner in tow can enter only those two tiles; every other town is shut to them. More forts make the boards true to their words, and town jails give a prisoner somewhere nearer to go.

See `BOUNTY_PLAN.md` (the boards, the hand-in) and `PRISONER_CAMP_PLAN.md` (prisoners in tow, the shut-town rule).

## 1. What there is today

| Tile | Name | Region | Kind | Scene |
| --- | --- | --- | --- | --- |
| fg | Fellgate | Reach (Scales) | fort | `forts/fellgate.txt`: yard and board |
| fw | Dennholt | Vale (Gault) | fort | `forts/dennholt/`: gate with board, market, inn |
| sw | Stonewatch | Reach | fort | none (map tile only) |
| bs | Black Sinks Gatehouse | Reach | fort | none (the prologue's battle is here: `prologue/battle_black_sinks.txt`) |
| fn | Carrowmark | Vale | fort | none |

Towns that already have a place a jail would sit in:
- **Port Valen** (Reach city): the Port Watch in Civic Heights (`port_valen_civic_heights.txt pv_ch_watch`): Duty Sergeant Gerrit Lund at the desk by day, a hatch by night, and a barred stair down to cells that are scenery only. Its comments list a PRISONER HOOK and a JAIL HOOK, not built. The cells scene was removed at the user's request, so this plan keeps the cells off-page.
- **Langston** (Vale town): Langston Hall (`Langston/langston_hall.txt`), the Gault clerks.
- **Hartwell** (Vale town): Hartwell Keep (`hartwell/hartwell/hartwell_keep.txt`), which already holds a tax collector brought in on a hemp rope (the Horn and Hide quest).
- **Alderford** and **Timbermouth** (Reach towns): no guard place built yet.
- **Harwick**, **Dunmow** (Vale): their map tiles have no scene to enter yet.
- Villages: none, and none planned. A village has no cells; it stays shut to a prisoner.

## 2. Forts

Each new fort gets a small yard scene in the Fellgate pattern: the gate, the yard, the region's board (`bb_open`, with its own `bty_board_look` and `bty_payer_line`), a return line in `bb_back`, and its tile added to the region's `boards`. Nothing else in the first pass. Shops, an inn or a quest can come later, one at a time.

- **Stonewatch** (Reach, danger 1).
- **Carrowmark** (Vale, danger 1).
- **Black Sinks Gatehouse** (Reach). The prologue fight happens here, so its yard must agree with what the prologue left behind. Check the prologue and the lorebook before writing it.

Pictures: each yard wants its own picture. Until one exists, the scene uses the tile's picture, as Fellgate does.

## 3. Jails

A jail is a place in a town that **takes a prisoner and pays the bounty**. It never posts bounties; only the boards do.

### 3.1 Engine (one shared page, a table entry per place)

- A new `holds` list per region in `BOUNTY_REGIONS`, next to `boards`: the tiles whose town takes prisoners. `bountyTowState` lets a prisoner in tow into a tile on either list.
- The words for each jail are in one table in `bounty-data.js` (`BOUNTY_HOLDS`): the place's name, who takes the prisoner (the payer sentence), and a one-line look.
- One shared scene, `forts/bounty_hold.txt`, holds the hand-in page. It reuses the board's hand-in code (`bb_hand`: the reward, the Insignia credit, the rope back, the slot let go, all under one lock), moved into a shared label so both pages call it.
- A return table sends the player back to the town's own page afterwards, as `bb_back` does.

### 3.2 Entering a town with a prisoner

Today the tile page shuts the town. With a jail in it, the entry opens straight onto the jail's door. You hand the prisoner over, then walk into the town as normal. You can also turn back. The rest of the town never has to know a prisoner exists.

### 3.3 First towns

1. **Port Valen**: the Port Watch desk, with Gerrit Lund by day and the hatch by night. The pay line names the Watch.
2. **Langston**: Langston Hall's clerks.
3. **Hartwell**: the Keep.
4. **Alderford** and **Timbermouth**: each needs a small place of its own first (a watch house or a reeve's lockup). These come after the first three.

## 4. Decisions (agreed 2026-12-04)

1. **Fort size.** Yard and board only for now (Fellgate size). More can come later, one piece at a time.
2. **What a jail takes.** Both prisoners and proof of a dead quarry, so a jail is any place that pays bounties, and the pay lines can become "any fort or town watch".
   - **Changed 2026-12-05 (the user's call):** the Port Watch in Port Valen and Hartwell Keep also post their region's notices (step 9). The other jails still post none. A town board shows the same shared list as the forts, so it adds a place to take work, not more bounties; the forts still pay out for any notice of their region.
3. **Pay at a jail.** The full reward and the Insignia credit, since the Watch and the Gault reeves are the same government that posted the bounty.
4. **The order.** As section 5: the engine first, then the Port Valen Watch (its desk exists), then Stonewatch and Carrowmark, then Langston and Hartwell, then Black Sinks.

## 5. Build order (proposed)

1. Engine: `holds`, `BOUNTY_HOLDS`, the shared hand-in label, `bountyTowState` reading both lists. Play scripts for the board's hand-in still pass unchanged.
   - **Built (2026-12-04):**
     - `bounty-data.js`: `holds: []` per region, `BOUNTY_HOLDS` (place, payer, look per tile), `bountyHoldTiles`, `bountyHold`. `bountyTowState` lets a prisoner in tow into a hold tile and reports `hold`, which `overworld.txt` copies to `bty_tow_hold` for the way in.
     - `bounty_board.txt`: the hand-in flags are `bb_hand_flags` and the hand-in itself is `bb_hand_do`, both callable from another scene.
     - No jail is listed yet, so nothing plays differently. A node check with Port Valen added by hand showed the gate open to a prisoner, while Timbermouth stayed shut.
   - **Moved to step 2:** the shared page `forts/bounty_hold.txt`, built with its first caller. The shut line still says "a fort with a bounty board"; it changes when the first jail opens. Like a board, a jail's gate opens to a prisoner of any region, but pays only its own region's bounties.
2. Port Valen Watch jail. Play scripts: a prisoner in tow let into Port Valen, the hand-in, the night hatch, a town still shut when it has no jail.
   - **Built (2026-12-04):**
     - `forts/bounty_hold.txt`, the shared page. `bhd_door` is the walk in with a prisoner, `bhd_desk` is reached from the town's own page, and `bhd_list` lists the hand-ins. Ways out: into the town once nobody is left on the rope, or back to the road. Its return table is `bhd_in` / `bhd_back`.
     - `BOUNTY_HOLDS.pv`: Day and Night look, payer, take and desk lines. `Overworld.bountyHoldLoad` sets them on the page.
     - The board's hand-in prints the jail's line for a prisoner led away (`bty_take_line`). A board leaves it empty.
     - On the Port Valen tile, a prisoner in tow turns the town's ways in into one option, "Take your prisoner to the Port Watch." (35 minutes). After the hand-over, "Go on into Port Valen." leads to the Civic Heights plaza.
     - The Watch page's menu offers "Hand in a bounty at the duty desk." by day and "…at the hatch." by night, for any done Reach bounty, proof or prisoner.
     - A prisoner from another region is let to the door, and a line says the notice is from that region and is paid there.
     - Reach pay line: "Fellgate or the Port Watch in Port Valen". The shut-gate line now names "a fort with a bounty board or a town watch that takes prisoners".
     - Play scripts `story/forts/bounty_jail_pv_tow_day`, `_tow_night`, `_desk_proof`, `_other_region`.
   - **Known gap:** before Civic Heights opens in the story (`civic_heights_open`), a player with a prisoner in tow at Port Valen gets no way in and no line saying why. Not checked whether a player can hold a Reach bounty before then.
3. Stonewatch yard and board.
   - **Built (2026-12-04):**
     - `forts/stonewatch.txt` follows Fellgate's shape: arrival, three layers, the Reach board, and the gate.
     - The yard is the road itself, running between two gates through the Coldspine gap, with the customs shed and scales on one side and the barracks dug into the slope opposite. The toll clerk pays out at the shed window.
     - Arriving with a prisoner on the rope gets one line from the militia.
     - Wiring: `sw_seen`, `sw_arrival_seen` and their page ids (`startup_parts/77_stonewatch.txt`, so a refresh of the first visit still reads as the first), `boards: ["fg", "sw"]`, `bb_back`, the tile entry in `overworld.txt`, the backdrop (the tile's own picture; a `scenery.js` rule for the board read here), and `compile.js`.
     - Reach pay line: "Fellgate, Stonewatch or the Port Watch in Port Valen" (Black Sinks added in step 6).
     - Play scripts `story/forts/stonewatch_yard_day`, `_yard_snow_night`, `_bounty_hand_in_tow`.
   - **Fellgate (fixed 2026-12-04, with step 4):** its first-visit lines now keep on a refresh of that page too (`fg_seen_page`, `fg_arrival_page`). Play script `story/forts/fellgate_arrive_from_map`.
4. Carrowmark yard and board.
   - **Built (2026-12-04):**
     - `forts/carrowmark.txt`: the Crown marcher castle at the mouth of Iron Gap, half castle and half fortress (reworked 2026-12-04 at the user's word). A rock-cut ditch and bridge, a barbican, a deep gate passage with a portcullis at each end and murder holes, a curtain with a tower every bowshot and throwing engines on the towers facing the valley. The far gate toward Karr is the strongest part, with its own ditch and drawbridge. Barracks, armoury, stables and smithy in the outer bailey; the keep in its inner ward stays off the page.
     - The board hangs in the gate passage between the portcullises, behind a wire grille. The paymaster's clerk pays out of a strongbox.
     - Trade (the user's option 1): the far gate stays barred and opens only for Gilded Scales convoys, sealed bar iron coming down and sealed Scales grain going up into Stenmark, watched by men-at-arms who don't trust them. No direct Gault-Karr trade. No castellan yet.
     - Wiring: `cm_seen`, `cm_arrival_seen` and their page ids (`startup_parts/78_carrowmark.txt`), `boards: ["fw", "fn"]`, `bb_back`, the tile entry, the backdrop (the fellgate picture as a stand-in, as Dennholt's gate uses), and `compile.js`.
     - Vale pay line: "Dennholt or Carrowmark".
     - Play scripts `story/forts/carrowmark_yard_day`, `_yard_fog_night`, `_bounty_hand_in_tow`.
5. Langston Hall jail, then Hartwell Keep jail.
   - **Built (2026-12-04):**
     - `BOUNTY_HOLDS.lg` and `.ht`; Vale `holds: ["lg", "ht"]`. Vale pay line: "Dennholt, Carrowmark, Langston Hall or Hartwell Keep".
     - **Langston:** the Langston Watch's watch room behind the mayor's table (named in the Hall's prose already), with a lockup under it (new detail). The Watch takes prisoners at any hour, since the chamber is open with officers on the doors after the counters shut. "Hand in a bounty to the Watch." on the Hall's menu. With a prisoner in tow, the tile offers "Take your prisoner to the Watch at Langston Hall." (10 minutes); after the hand-over, "Go on into Langston." goes to the market square.
     - **Hartwell:** the keep's watch-box by day (the captain of the gate pays from the garrison's coffer) and the postern wicket by night (the serjeant of the night watch). Prisoners go to the keep's lower lockup, where Knight-Captain Shaw already says Daven Marsh sits. With a prisoner in tow, "Take your prisoner up to Hartwell Keep." (15 minutes); after, "Go on into Hartwell." goes to the main street.
     - Back labels: `langston_hall.txt lg_hall_watch_back`, `hartwell_keep.txt ht_kp_watch_back`.
     - Play scripts `story/forts/bounty_jail_lg_tow_day`, `_lg_desk_night`, `_ht_tow_night`, `_ht_desk_proof`.
     - **Known gap:** the jail's way into Langston skips the Wolves of Langston start check, as the shop shortcuts already do.
6. Black Sinks Gatehouse yard and board.
   - **Built (2026-12-04):**
     - `forts/black_sinks.txt` (prefix `bk_`): the toll yard on the raised imperial limestone apron the company camped on after the prologue assault. The first visit says so. Since then the Scales have mended it, matching the tile text: a fresh oak gate in the old stone gatehouse, a raw timber palisade, the toll-house rebuilt, and barriers splitting the road into two wagon lanes.
     - The board is new planking on the toll-house wall by the door. The toll-house warden pays from the toll chest.
     - In the yard: wagons searched in the lanes, a mason pointing the stones cracked in the fighting, marsh folk selling eels, peat carts waiting. At night a bittern in the reeds. At dusk the barriers come down.
     - Wiring: `bk_seen`, `bk_arrival_seen` and their page ids (`startup_parts/79_black_sinks.txt`), `boards: ["fg", "sw", "bs"]`, `bb_back`, the tile entry, the backdrop (the tile's `black_sinks_gilded_scales_toll_fort` picture, also for the board read here), and `compile.js`. No ambience entry yet.
     - Reach pay line: "Fellgate, Stonewatch, the Black Sinks Gatehouse or the Port Watch in Port Valen".
     - Play scripts `story/forts/black_sinks_yard_day`, `_yard_fog_night`, `_bounty_hand_in_tow`.
7. Alderford and Timbermouth places, then their jails.
   - **Built (2026-12-04), lighter than planned:** both towns already had a watch in their prose, so neither got a new hub place. Each jail is a hand-in point on the existing watch, reached three ways: a prisoner in tow from the tile, a hub button shown only when a Reach bounty can be handed in, and nothing else.
     - **Alderford:** the guardroom in the palisade gatehouse, held by the Scales gatekeepers (`BOUNTY_HOLDS.af`, title "ALDERFORD GATEHOUSE"). The guard serjeant pays from a strongbox; the prisoner goes to the cell at the back. Tile: "Take your prisoner to the gatehouse guardroom." (5 minutes); after, "Go on into Alderford." runs the town's own arrival at the gate (`af_arrive`). Hub: "[b]The gatehouse guardroom[/b]: hand in a bounty to the Scales guard.", back to `af_return`.
     - **Timbermouth:** the squat stone watch post at the road end, the grey coats with the Scales' river-serpent badge (`BOUNTY_HOLDS.tm`). The watch serjeant pays from an iron box chained to the wall; the post's one cell. Tile: "Take your prisoner to the watch post." (5 minutes); after, "Go on into Timbermouth." goes to the square (the full hub; the first-visit hours notice at the post is skipped on that path). Hub: "[b]The watch post[/b]: hand in a bounty to the watch.", back via the new `tm_watch_back`.
     - Pictures: `generic_watch_captain_office` by day, `generic_watch_post_night` after dark (new `sceneryNight` field in `BOUNTY_HOLDS`).
     - Reach `holds: ["pv", "af", "tm"]`. Reach pay line: "Fellgate, Stonewatch, the Black Sinks Gatehouse, or the watch in Port Valen, Alderford or Timbermouth".
     - Play scripts `story/forts/bounty_jail_af_tow_day`, `_af_desk_night`, `_tm_tow_night`, `_tm_desk_day`.
8. Update the pay lines in `BOUNTY_REGIONS` once each region has more than one place to be paid.
9. Town boards at the Port Watch and Hartwell Keep.
   - **Built (2026-12-05):**
     - **Port Valen:** a second plank beside the Watch's own black board under the gatehouse eave, readable at any hour: "Read the Reach's wanted notices beside the Watch's board." on the Watch menu (`pv_ch_watch_bounties`). The duty sergeant pays by day, the night sergeant at the hatch after dark. Like the Watch itself, it opens only once Civic Heights is open.
     - **Hartwell:** the dispatch board in the covered watch-box beside the keep's arch, read by day or under the night lanterns: "Read the Vale's wanted notices on the watch-box's dispatch board." (`ht_kp_bounties`). The captain of the gate pays by day, the serjeant of the night watch through the postern wicket at night.
     - Both return through the jail's own back label (`bb_back`: `pv_ch_watch_back`, `ht_kp_watch_back`). No time cost, as at the forts. The desk's own hand-in option stays.
     - Play scripts `story/forts/bounty_board_pv_take_day`, `_pv_hand_in_night`, `_ht_take_day`, `_ht_hand_in_night`.
