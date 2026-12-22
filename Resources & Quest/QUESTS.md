# Quest Index

One row per quest, with separate tables for repeatable jobs and selected untracked story beats. The scene files contain the full routes, conditions, and dialogue.

- **Sidebar id** is the `id` in `web/mygame/quest-data.js`, spelled the same. A quest the sidebar lists must have a row here.
- **Scene file** is under `web/mygame/scenes/`.
- **Endings** gives the recorded resolution values or a short description of the implemented outcomes.
- **Write-up** points to the supporting file, folder, or plan. "None" means there is no write-up linked here.

To add a quest: add its object to `quest-data.js`, add its row here, and add its people and places to the Lorebook. Write a file in `quests/` only when the quest needs more than its row.

Some write-ups describe earlier versions or planned chapters. Use the live scene and `quest-data.js` for the current entry conditions, sidebar behavior, and outcomes.

---

## Quests the sidebar lists

| Quest | Sidebar id | Scene file | Starts with | Endings | Write-up |
| --- | --- | --- | --- | --- | --- |
| The Hale Ring | `hale_ring` | `overworld/travel_events.txt` | A ring found on the road (a rare travel event) | `returned_free`, `returned_paid`, `sold` | `quests/hale_ring.md` |
| The Weight of the Road | `weight_road` | `alderford/whitefold/the_weight_of_the_road.txt` | The Whitefold road wall collapses; the player offers help to Edda Cale | `road_rebuilt`, `pasture_bypass`, `fund_stabilized`, `road_lost` | `quests/weight_road.md`, `quests/THE_WEIGHT_OF_THE_ROAD_PLAN.md` |
| The Wolves of Langston | `wolves_of_langston` | `Langston/wolves_of_langston_chapter_1.txt` to `Langston/wolves_of_langston_chapter_6.txt`, `Langston/wolves_of_langston_epilogue.txt` | A road encounter on the approach to Langston, followed by Mayor Anathram's contract | `complete` after chapter 6, with an epilogue on a later visit | `quests/wolves_of_langston.md` (chapter 1) |
| Toll Register Delivery | `toll_register` | `prologue/battle_black_sinks.txt`, `prologue/alderford.txt` | Finding the toll register at the Black Sinks | Turned in, or used as leverage | `quests/toll_register.md` |
| Silt-Gate Contraband | `silt_gate` | `port_valen/port_valen_dredge_end.txt`, `port_valen/port_valen.txt` | Kestrel in the watchtower, then Dockmaster Voss | `leverage` (one ending) | `quests/silt_gate.md` |
| The Dry Lion | `dry_lion` | `port_valen/MiddlewardQuest/dry_lion.txt` | A fountain lion runs dry in Conduit Square | `city_sealed`, `hidden_repaired`, `line_registered`, `failed` | `quests/dry_lion.md` |
| When the Water Runs | `when_the_water_runs` | `port_valen/MiddlewardQuest/when_the_water_runs.txt` | Optional red-wax notice in Conduit Square (Morning/Midday) after *The Dry Lion* resolves | `city_roll`, `quiet_settlement`, `bribe_taken`, `failed` | `quests/when_the_water_runs.md` |
| A Key for Every Door | `a_key_for_every_door` | `port_valen/MiddlewardQuest/a_key_for_every_door.txt` | Hesta Rook's room is entered. Visit Locksmiths' Close by day after meeting Vael and renting at Terrace Lodgings for at least three days | `lawful`, `pragmatic`, `strategic`, `compromised` | None |
| The Dry Vault | `the_dry_vault` | `port_valen/MiddlewardQuest/the_dry_vault.txt` | Locksmiths' Close by day (or Lantern Lane after a `pragmatic` finish) once *A Key for Every Door* resolves | `watch`, `rudge_ruined`, `hush_silver`, `failed` | `quests/_the_dry_vault.md` |
| The Rotten Rib | `rotten_rib` | `port_valen/port_valen.txt` | Ysolde in her workroom, after Vane's summons | `blackmail`, `failed` | `quests/rotten_rib.md` |
| The Muffled Bell | `muffled_bell` | `port_valen/port_valen.txt` | Nobody offers it: a silent wreck-bell on a foul night at the Pier | `reported`, `pocketed`, `bloodied`, `wrecked` | `quests/muffled_bell.md` |
| The Quiet Block | `quiet_block` | `port_valen/port_valen.txt` | Nobody offers it: the dawn auction at the Fishmongers' Slip | `lawful`, `pragmatic`, `strategic`, `failed` | `quests/quiet_block.md` |
| The Stolen Shroud | `stolen_shroud` | `port_valen/port_valen_dredge_end.txt` | Nobody offers it: the robbed friar at the Alley Shrine | `returned`, `fee`, `pocketed`, `escaped`, `cold` | `quests/stolen_shroud.md` |
| Varren's Errand | `varren_errand` | `port_valen/varren_quests/varren_errand.txt` | Sergeant Varren in the armory shed, after Vane's summons | `arrested`, `escaped` | `quests/varren_errand.md` |
| Five Silver | `lyra_errand` | `port_valen/lyra_quests/lyra_quest.txt` | A steward is speaking with Lyra in Dredge-End at dusk, after Vane grants the player leave to operate independently | `paid`, `unpaid` | None |
| The Silvered Thread | `lyra_nine_court` | `port_valen/lyra_quests/lyra_nine_court.txt`, `alderford/rennick.txt` | Visit Lyra at the Port Valen barracks after she repays the five silver and Vane's debrief is complete | Parts 1 and 2 are built. Part 2 (The Morvath Seal) runs `alderford_lead` > `rennick_house` > `barrow` > `ring_done` > (`lyra_papers`) > `part2_done`. Each part counts toward levelling up. Severin's papers run on into Simeon and the amulet (`port_valen/simeon_penn.txt`, `drafts/simeon_and_the_amulet.md`), and his shop off Lantern Lane opens the next day. It leads into Three Crowns | `quests/THE_NINE_COURT_PLAN.md` |
| Severin's Amulet / The Second Road | `second_road` | `port_valen/simeon_penn.txt` | Finish the amulet conversation in Angel's cellar. The title changes when the writing is read. | Runs alongside Three Crowns. Report the translation, the standing stones and Anneth's card in any order. The shrine, gems and copied rows are optional. The last report earns one quest completion. Keep `sp_research_day` positive for the permanent credit. The next act can begin at the shop when `campaign_day >= sp_research_day`, seven days later. | `drafts/simeon_and_the_standing_stones.md` |
| Sound Ash | `sound_ash` | `timbermouth/sound_ash.txt` | A woman takes a broken wheel spoke round the tables at the Split Pine, Morning to Dusk, once the player has met Ressa Hale and Edda Roan. Any level, no fight | `named`, `quiet`, `sold`, `lost`. The leads are open for three days from the first talk with Imke, yes or no; after that Ressa tells it (`lost`, `tm_sa_missed`). Contained from Edda's answer to the end. All but `lost` count toward levelling up. | `drafts/sound_ash.md`, `boards/sound_ash.json` |
| Marlow's Amulet | `marlows_amulet` | `port_valen/simeon_penn.txt` (`sp_marlow`), `timbermouth/marlows_amulet.txt` | Ask Simeon what else he's found in Severin's papers, once The Second Road is complete | A short errand: take the amulet home to Marlow's General Store. Jonas made up the trapper, and Clara gets the amulet. `ma_gift` is `goods` (lantern, oil, three rations) or `refused` (Heroic Inspiration). `ma_day` dates the return for Clara's roleplay. The amulet leaves the pack for good. Doesn't count toward levelling up. | `drafts/marlows_amulet.md` |
| Three Crowns | `three_crowns` | `port_valen/lyra_quests/three_crowns.txt` | The Open Hand by day, three days after Lyra hears Grell's name (`tc_part2_day`) | `killed`, `court` (with the rent page: bond +6, Heroic Inspiration), `court_weak`. Every ending gives a card from Anneth's workbox to take to Simeon (`sp_card`; the quest log stays open until `sp_card_shown`; `drafts/anneths_card.md`) and the Slipknife Ring, and Lyra leaves the Iron Carrion for Anneth's rooms: visits from Afternoon to Dusk, nine staggered repairs, a bath. Two days after the last repair Lyra asks the player to supper (`lyra_evenings.txt`, Tideday and Greyday from Dusk, `le_stage`; draft `drafts/lyra_evenings.md`): a casual lover, +1 DEX for 24 hours, up to 48 from the roleplay (`lyra_supper`, `lyra_loft`; `quests/lyra_backstory.md`). From the end of the quest she is seen at work in the Open Hand every Morning and Midday but Hallowday (presence only, no talk). Counts toward levelling up | `drafts/three_crowns.md`, `boards/three_crowns.json` |
| The Night List | `black_oath_night_list` | `port_valen/black_oath/black_oath_night_list.txt` | The woman upstairs at the rope-and-oil house, after Hask's sponsorship | `completed`, `failed` | `quests/black_oath_night_list.md`, `boards/black_oath.json` |
| The Short Purse | `black_oath_short_purse` | `port_valen/black_oath/black_oath_short_purse.txt` | The woman upstairs | `recovered_enforced`, `covered_pocket`, `brokered_compromise`, `failed_muscle` | `boards/black_oath.json` |
| The Third Vote | `black_oath_third_vote` | `port_valen/black_oath/black_oath_third_vote.txt` | Korrigan at the Gangway Loft after three enforcer contracts | Single converged Sworn ending (`third_vote_completed`; `+1 Heroic Inspiration` if all 4 Oath allies survive; unlocks The Blind Arch hub & night-ambush wave-through; counts toward levelling up) | `drafts/black_oath_act2.md`, `boards/black_oath.json` |
| The Innocent Smile | `innocent_smile` | `overworld/valen_reach_alyndra.txt` | Meet Alyndra in a Valen Reach settlement at dusk or night, from level 2 | `resolved` after the vault expedition. Declining the invitation allows a later offer | None |
| Ambrose's Deep-Wood Order | `ambrose_order` | `port_valen/port_valen_middle_ward.txt` | Master Ambrose, the Still-Room in Herb-Pounder Close | Delivered; repeats by season | `Ambrose's Deep-Wood Order.md` |
| The Troubled Water | `bark_poisoned_water` | `longshade/longshade_forest.txt` | Bark, the old tree in the Longshade | Finished, or failed by leaving the burning grove | None |
| Word of Aldis Pellam | `overdue_peddler` | `timbermouth/barleycross/overdue_peddler.txt` | Merel Pellam's missing-gatherer notice at Timbermouth's Factor's Hall or on Barleycross's notice post, with the Contractor's Insignia | `resolved` on reporting back to Merel | None |
| The End of the Lane | `pellam_farm_deal` | `timbermouth/barleycross/pellam_farm_deal.txt` | The Barleycross notice post or the Lane, 14 days after Word of Aldis Pellam | `owned`, `sold` | `quests/pellam_farm_deal.md` |
| The Boundary Stone | `pellam_boundary_stone` | `timbermouth/barleycross/pellam_boundary_stone.txt` | The Pellam farm yard, by day, once two fields are worked and a harvest is in | `won` (strip bought for 6 gold), `lost` (leased for 1 gold a year) | `quests/pellam_boundary_stone.md` |
| The Clearing | `pellam_clearing` | `timbermouth/barleycross/pellam_clearing.txt` | Merel asks at the farm yard at dusk, with trust 3+, at least 90 days after the deal, outside winter and severe weather. Set out on a suitable morning | `pf_clearing_done` (+2 trust, Merel's first trust gate). Turning back delays a new attempt by 90 days | `quests/pellam_farm_phase6.md` §6 |
| Harvest Home | `harvest_home` | `timbermouth/barleycross/harvest_home.txt` | Listed for Pellam farm partners from 20 Scorpio until their first visit. The yearly feast opens 26–30 Scorpio at dusk or night on the Barleycross common | Attend the feast. With trust 6+, the cottage, and 90 days since the deal, Merel can ask to spend the night (`pf_lover` or `pf_lover_declined`) | `quests/pellam_farm_phase6.md` §9 |
| Linnet Goes Missing | `pellam_linnet` | `timbermouth/barleycross/pellam_linnet.txt` | The Pellam farm yard on a morning at least seven days after the Clearing, outside winter and severe weather. The entry stays visible during the search or until the follow-up lesson if the Lane found her | `pf_linnet_ok` (+1 trust, Merel's second trust gate), from walking her home or giving a later riding or sling lesson. Only finding her and walking her home earns quest completion credit | `quests/pellam_farm_phase6.md` §7 |
| A Frying Pan, Spick and Span | `greybank_pan` | `overworld/greybank_frying_pan.txt` | A 10% daytime road event on Greybank Rise (`ar2`) | `returned`, `pocketed` | None |
| Sparks in the Holt | `ashrun_forge` | `timbermouth/ashrun_holt/burnt_smithy.txt` | Durgan's notice on Ashrun Holt's board of cords (requires the Contractor's Insignia; credits `hall_jobs_scales`) | `returned_peaceful`, `returned_subdued`, `bribed` | None |
| The Mare on the Down | `broadmead_mare` | `Langston/broadmead/bolted_mare.txt` | Remount Yard notice under STRAYS AND BRANDS on Broadmead's Contract Board (requires an Insignia registered with House Gault; credits `hall_jobs_gault`) | `returned` (`settled`, `law`, `paid`, `brawled`, `recovered`), `lost` | `quests/broadmead_mare.md` |
| The Bell in the Beans | `fallowmere_bell` | `Langston/fallowmere/bell_in_the_beans.txt` | Aubrey Fenn's Contract Board posting in Fallowmere (House Gault registration), or Piers Weller at the Grey Gander | `relieved`, `consecrated`, `slain`, `fled_field` | `quests/fallowmere_bell.md` |
| The Sour Casks | `barolo_sour_casks` | `Langston/barolo/sour_casks.txt` | House Durnell posting on Barolo's Contract Board (requires an Insignia registered with House Gault; credits `hall_jobs_gault`) | `turned_in`, `quiet_leverage`, `bribed`, `bribed_caught`, `escaped` | `quests/barolo_sour_casks.md` |
| The False Mark | `barolo_false_mark` | `Langston/barolo/false_mark.txt` | Three days after The Sour Casks, by day (not on Hallowday): the dumped barrel at Barolo Market, Durnell Yard (Cellan Durnell, after `turned_in`, `quiet_leverage` or `bribed`) or the Village Head's Hall (Hobart Thring, after `bribed_caught` or `escaped`). The offer holds until dusk. | `ruined_public`, `cleared_force`, `sold_out`, `failed` | `drafts/false_mark.md`, `boards/false_mark.json` |
| Short Weight | `palmcote_short_weight` | `hartwell/palmcote/short_weight.txt` | Stepping onto Palmcote's lane at dusk, night or before dawn, once Odda and Nora Greer are met (a picker running from the estate patrol); a daytime breadcrumb at the olive yard | `exposed`, `raided`, `heist`, `blackmail`, `escaped`; `betrayed_early`, `sold_out`, `ignored`; losses `fled_lane`, `fled_press`, `fled_hall`, `fled_road` | `quests/Short_Weight_Palmcote` |
| Horn & Hide | `oxworth_horn_hide` | `hartwell/oxworth/horn_and_hide.txt` | Daven Marsh at The Yoke & Horn in Oxworth | `paid_clean`, `exposed_to_bram`, `extorted`, `yard_blood`, `fled_yard` | `quests/Horn & Hide` |
| Tar & Teeth | `millstow_tar_and_teeth` | `hartwell/millstow/tar_and_teeth.txt` | Orik at Millstow's Lake Landing or following the southern-cove shore track after hearing any village rumor | `smuggler_deal`, `village_clean`, `double_cross_blood`, `cove_bait`, `fled_cove` | `quests/tar_and_teeth.md` |
| One Door Too Many | `hartwell_one_door_too_many` | `hartwell/hartwell/one_door_too_many.txt` | Contract Board in Hartwell Hall (Level 2+, House Gault registration; credits `hall_jobs_gault`) | `ordinary`, `silence`, `restitution`; loss `hungry_cellar` | `drafts/one_door_too_many.md` |
| Room Four's Baggage | `hartwell_room_fours_baggage` | `hartwell/hartwell/room_fours_baggage.txt` | Evening hook at The Golden Press (level 3+), rolled on arrival in Hartwell (`ht_rb_arrival`) | `smashed`, `watch`, `sold`; loss `blood` | `drafts/room_fours_baggage.md` |
| The Singing Tunnel | `redvein_singing_tunnel` | `alderford/redvein/singing_tunnel.txt` | Overseer Berek's notice on Redvein's Gather House rail (requires Contractor's Insignia) or meeting Berek at the Eastcut gate | `paid_clean`, `blackmail_greedy`, `blackmail_widows`, `exposed_to_mara`, `berek_killed`, `fled_berek` | `quests/singing_tunnel` |
| Old Debt on the Ridge | `redvein_old_debt` | `alderford/redvein/old_debt.txt` | Entering The Red Lantern at Dusk or Night at least 2 days after exposing Berek and having Ilyra's aftermath meal | `soren_dead`, `betrayed`, `declined`, `fled_ruin` | `quests/singing_tunnel` |
| No Early Bird | `marlcross_early_bird` | `port_valen/marlcross/no_early_bird.txt` | Meeting Hanna Croft at The Wayfarer's Rest in Marlcross, then returning to the crossing at dusk or night | `escort_only`, `windmill_friends`, `windmill_romance`; losses `ignored`, `refused_escort`, `fled_yard`, `fled_track` | `quests/no_early_bird` |
| A Lovely Letter | `timbermouth_lovely_letter` | `timbermouth/lovely_letter.txt` | Speaking with Loran at the bowyer's bench in Workshops' Lane or Callum Mercer at The Split Pine in Timbermouth | `loran_wins`, `callum_wins`, `loran_honest`, `callum_honest`, `exposed_both`, `won_clara`, `extorted`; loss `bluff_failed` | `quests/lovely_letter` |
| The Uncut Coat | `addercombe_uncut_coat` | `harwick/addercombe/uncut_coat.txt` | Rafe Sutton at The Old Levy Store in Addercombe (Level 2+, on a later distinct-day return, Rafe already met) | `quiet_roster`, `exposed_all`, `hush_silver`, `lost`, `missed` | `drafts/uncut_coat.md`, `boards/uncut_coat.json` |
| Hold the Fold | `caldby_hold_fold` | `harwick/caldby/hold_the_fold.txt` | Ewan Hurst and his sons at The Bellwether in Caldby (Level 2+, on a later distinct-day return) | `deterred`, `both_saved`, `one_lost`, `both_lost`, `fold_lost` | `quests/hold_the_fold.md` |
| Six Miles East | `six_miles_east` | `harwick/esthorpe/six_miles_east.txt` | Owen Yardley, a wounded Dennholt escort, at the Esthorpe well with Kellan Brook in irons (Level 2+, second visit day, three paid House Gault bounties, 7 a.m. to 4 p.m.) | `delivered`, `lost`, `freed`, `passed` | `drafts/six_miles_east.md`, `boards/six_miles_east.json` |

## Hiring Hall jobs and parcels the sidebar lists

These repeat and are listed under their own heading in the sidebar.

| Job | Sidebar id | Scene file |
| --- | --- | --- |
| Vermin in the Walls | `hall_pests` | `port_valen/radiant/hall_pests.txt` |
| A House to Be Moved | `hall_haul` | `port_valen/radiant/hall_haul.txt` |
| The Night Watch | `hall_watch` | `port_valen/radiant/hall_watch.txt` |
| Music for an Evening | `hall_perform` | `port_valen/radiant/hall_perform.txt` |
| Wagon Escort | `hall_escort` | `port_valen/radiant/hall_escort.txt` |
| Courier parcels | `courier_1`, `courier_2`, `courier_3` | `port_valen/radiant/hall_courier.txt` |
| Road & Woodland Contracts | `hall_road` | `port_valen/radiant/hall_road.txt` |
| Urgent Supply Orders | `hall_supply` | `port_valen/radiant/hall_supply.txt` |
| Writ & Summons Service | `hall_writ` | `port_valen/radiant/hall_writ.txt` |
| Strayed Stock & Lost Property | `hall_stray` | `port_valen/radiant/hall_stray.txt` |

## Story beats and day work the sidebar does not list

| Name | Scene file | What it is | Write-up |
| --- | --- | --- | --- |
| Assault on the Sinks Gatehouse | `prologue/battle_black_sinks.txt` | The prologue battle | `quests/black_sinks_assault.md` |
| The Fish-Curing Lofts Extortion | `prologue/alderford.txt` | Alderford side task | `quests/alderford_fish_curing.md` |
| The Granary Cellar Infestation | `prologue/alderford.txt` | Alderford side task | `quests/alderford_granary.md` |
| Crane Three | `port_valen/port_valen.txt` | Repeatable dock labour for Dell Ostrey | `quests/crane_three.md` |
| Hask's Real Money | `port_valen/port_valen_dredge_end.txt` | Repeatable courier round; leads to the Black Oath | `quests/scrap_yard_courier.md` |
| Vane's Debrief | `port_valen/vane_debrief.txt` | Vane reviews the three commanders' quests a day after the last is turned in; says he will send for the player again | `quests/vane_debrief.md` |
| The Hedge and the Byre | `timbermouth/barleycross/pellam_hedge.txt` | A spring or summer morning at the farm after the deal. Tam can lend his ox if the Garrows are friendly. A weak hedge gives again 30 days later | `quests/pellam_farm_phase6.md` §4 |
| The Taxman | `timbermouth/barleycross/pellam_taxman.txt` | The assessor visits the farm by day while land tax is unpaid (year days 215–224). Pay in person at full price or with a discount. Refusing his private offer sets `pf_tax_refused` | `quests/pellam_farm_phase6.md` §5 |
| The Hard Winter | `timbermouth/barleycross/pellam_winter.txt` | Wenna comes to the farm by day during a regional hard winter or the farm's guaranteed second winter, with at least two bushels to spare. A fair sale or loan earns trust, a loan befriends the Garrows and returns a quarter extra at harvest, and selling dear cools relations | `quests/pellam_farm_phase6.md` §8 |
| The Unreachable Patch | `overworld/travel_events.txt` | Repeatable daytime travel encounter. A rock shelf, a wasp nest, or a viper guards something worth gathering | `quests/herb_patch.md` |
