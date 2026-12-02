# The Bell in the Beans (`fallowmere_bell`)

*A grounded Level 1 to 2 undead sidequest for **Fallowmere** in the Western Vale (House Gault). Built to follow `QUEST_DESIGN_RULES.md`, `NARRATIVE_GUIDELINES.md`, `GAMEPLAY_MECHANICS_RULES.md`, and `CONTENT_WORKFLOW.md`.*

---

## 1. Metadata & Overview

| Field | Value |
| --- | --- |
| **Title** | The Bell in the Beans |
| **Sidebar ID** | `fallowmere_bell` (`web/mygame/quest-data.js`) |
| **Scene File** | `web/mygame/scenes/Langston/fallowmere/bell_in_the_beans.txt` |
| **Startup Part** | `web/mygame/scenes/startup_parts/72_fallowmere_bell.txt` |
| **Settlement & Region** | Fallowmere (`fm`), Western Vale (House Gault) |
| **Triggers (Dual Hook)** | **1. Contract Board** (`village_heads_hall.txt` / `notice_board.txt`, `cr_origin = "fm"`): Aubrey Fenn's posting under `FIELD AND BOUNDARY`, gated on House Gault Insignia (`cr_can`).<br>**2. Inn Tell** (`grey_gander.txt`): Piers Weller sitting by the hearth with a bent ploughshare, rusted helmet, and cracked bronze bell. Open to any character without an Insignia; the player must actively accept before the quest enters the sidebar. |
| **Target Level & Fight** | Level 1 to 2 solo undead combat (`zombie` library type: **18 HP** [13 HP after Stealth ambush], **AC 13**, **ATK +3**, `Undead Fortitude`, poison immunity). Lethal (`combat_player_can_die = true`), `combat_open_sky = true`, `combat_no_morale = true`. |
| **Rewards** | **4 Silver Marks** (40 copper) from Fallowmere's village chest + **1 House Gault Insignia job** (if `hall_gault_registered = true`) + **Level-up pool credit** (`fm_bell_success = true`) + **Heroic Inspiration** (`"fm_bell_rest"`) on `"relieved"` or `"consecrated"`. |
| **Endings (`fm_bell_ending`)** | `"relieved"` (watch relief), `"consecrated"` (Veyra rite or cleansing item), `"slain"` (combat victory), `"fled_field"` (losing ending: no pay, no Insignia credit, no level-up credit). |

### Cast
* **Aubrey Fenn** *(existing, `fm_know_head`)*: Fallowmere's anxious, kind village head and surveyor. Short looping sentences (at most one tangled sentence per reply, then a plain one), apologizes often, winds his knotted cord round his fingers. Introduces himself if `not(fm_know_head)`.
* **Ione Brackett** *(existing, `met_ione`)*: Dry, unflappable half-elf innkeeper at The Grey Gander. Short level sentences, deadpan understatement, `"Hm."`, polishes a pewter mug while talking.
* **Piers Weller** *(new, `met_piers_weller`, add `"Piers"`, `"Weller"` to `RESERVED`)*: Human ploughman in his mid-thirties with weathered skin, short sandy hair, coarse stubble, pale tired eyes, and scraped knuckles. Broke his ploughshare on the buried grave.
* **Corporal Edmon Crowe** *(new, long-dead, add `"Edmon"`, `"Crowe"` to `RESERVED`)*: Meridian Empire garrison corporal from the Broken Crown War (thirty years dead), buried in haste beneath the west hawthorn hedge with a blessed grave bell of Veyra the Dawn-Warden. Never met alive; needs no Lorebook `people` entry or portrait.

---

## 2. Scenery, Ambience & New Backdrop

### Beat-by-Beat Scenery Map
| Beat | Location | Key | Notes |
| --- | --- | --- | --- |
| **1A, 2B, 5** | Village Head's Hall | `generic_village_gathering_hall` | Existing hall backdrop and quiet indoor ambience with muffled weather |
| **1B, 2A, 2C** | The Grey Gander | `fallowmere_grey_gander` | Existing inn backdrop and day/night tavern ambience with muffled weather |
| **3, 4 & Combat** | Western Bean Strip | **`fallowmere_bean_strip`** | Installed day/night pair with open-grassland ambience by day, night nature after dark, and full outdoor weather |

### New Backdrop Pair: `fallowmere_bean_strip`
The matching source images are in `Wallpaper/fallowmere_bean_strip_Day.png` and `Wallpaper/fallowmere_bean_strip_Night.png`. Running `node tools/gen_ui_art.js --scenery` built `scenery/fallowmere_bean_strip_day.webp` and `scenery/fallowmere_bean_strip_night.webp` and registered the pair in `web/mygame/scenery-data.js`. The shared pasture backdrop is the fallback when the pair is absent from the manifest.

The quest uses the installed scenery and ambience mappings. `scenery_subplace` selects the Hall, the Grey Gander, or the western strip. Combat sets `scenery_combat_place "fallowmere_bean_strip"` to keep the same backdrop and outdoor sound during the fight.

* **Day Prompt:**
  > First-person eye-level view standing at the edge of a flat, quiet medieval farming strip at the edge of an open valley. Freshly ploughed dark brown soil furrows and low rows of bean plants stop abruptly near an old, tangled hawthorn hedge bordering a shallow earthen drainage ditch. Right beside the hedge roots, a broken patch of turned earth exposes a shallow hollow of flat grey stones, a few rotted leather scraps, and an overturned brass lantern lying in the dirt nearby. Flat hedged grain fields stretch into the muted distance under a pale overcast sky. Grounded dark fantasy painterly realism, muted earthy greens, browns, and slate greys, no people, no figures, no creatures, no modern elements, no wheel tracks.
* **Night Edit Prompt:**
  > Same exact composition, camera angle, furrows, hawthorn hedge, shallow ditch, exposed stone hollow, and overturned brass lantern in the dirt, transformed into deep dusk and night. Cold pale moonlight and thin low mist lie across the flat bean strips and dark hawthorn branches, casting long silver-grey shadows across the turned earth. The brass lantern in the dirt is dark and unlit. Muted dark blues, slate greys, and deep shadows, eerie quiet atmosphere, no people, no glowing magic, no figures.

---

## 3. Piers Weller Portrait

The installed 512 x 768 portrait is [portraits/piers_weller.webp](../../portraits/piers_weller.webp). Piers's Lorebook entry and the portrait unlock when he introduces himself at the Grey Gander. The production prompt is registered in `tools/portrait_prompts.json`.

```json
  "piers_weller": "Chest-up painterly fantasy portrait of a weathered human farmer in his mid-thirties with tired pale blue-grey eyes, furrowed sandy brows, messy short sandy-brown hair, and coarse light-brown stubble along a lean jaw. Wearing a rough dark-brown coarse wool work tunic over a worn unbleached linen shirt collar. Tired, wary expression. Warm low-key amber lighting, dark moody background, realistic dark fantasy oil painting style."
```

---

## Implementation and Review

The quest is live. Start in Fallowmere at Aubrey Fenn's Contract Board with a Contractor's Insignia registered with House Gault, or take the job from Piers at the Grey Gander. The developer shortcut is **Dev Hub > Quests > The Bell in the Beans (Fallowmere)**. It brings you to the green with both entrances available under their normal eligibility rules.

- [Live quest scene](../../web/mygame/scenes/Langston/fallowmere/bell_in_the_beans.txt) and [startup variables](../../web/mygame/scenes/startup_parts/72_fallowmere_bell.txt). Aubrey's survey and Ione's advice live in their respective talk menus. Ione gives advantage on scouting the dry bank. Detect Magic reveals the grave seal and Speak with Animals lets the farm dog point out firm ground.
- Crowe can be relieved, consecrated, defeated in lethal combat, or left holding his post if the player flees. The soldier drops his spear before fighting so the zombie library's unarmed attacks agree with the prose. A successful ambush starts him at 13 HP. Otherwise he starts at 18 HP.
- The rite, Saint Althea's Water, a charged Silverstar, and a Remove Curse Scroll all lead to consecration. The item routes spend one copy or the current seasonal charge. Consecration and relief of the watch have distinct aftermaths.
- Aubrey takes reports through the side door outside public hours. A successful report pays four Silver Marks, grants one completed-quest credit toward leveling, and counts as a House Gault job for registered contractors. Relief and consecration put Heroic Inspiration below the rest of the rewards. A report after fleeing pays nothing.
- The scripted routes under `tools/play_scripts/story/langston/fallowmere_bell_*.json` cover both quest hooks, all four endings, after-hours turn-in, reward order, the daylight ambush and the Silverstar charge. Additional playthroughs exercised the unaccepted inn hook, direct night arrival, spell scrolls, and both outcomes of the Religion attempt.

---

<details>
<summary>Original quest draft and proposed wiring</summary>

The draft below preserves the design handoff. Use the linked live files for the implemented code and integration details.

## 4. Startup Variables (`web/mygame/scenes/startup_parts/71_fallowmere_bell.txt`)

```choicescript
*comment ── FALLOWMERE: THE BELL IN THE BEANS (Aubrey Fenn, Piers Weller & Corporal Edmon Crowe) ──
*create met_piers_weller false
*create fm_bell_stage 0
*comment   0 = unstarted, 1 = active (board or inn), 2 = resolved at strip (report to Aubrey), 5 = finished
*create fm_bell_first "none"
*comment   "board" | "inn"
*create fm_bell_contract false
*create fm_bell_aubrey_stamped false
*create fm_bell_finished false
*create fm_bell_success false
*create fm_bell_ending "none"
*comment   "relieved" | "consecrated" | "slain" | "fled_field"
*create fm_bell_reward_claimed false
*create fm_bell_item_spent false
*create fm_bell_asked_where false
*create fm_bell_inspected_finds false
*create fm_bell_clue_bell false
*create fm_bell_clue_orders false
*create fm_bell_clue_ione false
*create fm_bell_searched_hollow false
*create fm_bell_clue_tube false
*create fm_bell_scouted_ground false
*create fm_bell_prep_ground false
*create fm_bell_dog_asked false
*create fm_bell_ambushed false
```

---

## 5. Scene File (`web/mygame/scenes/Langston/fallowmere/bell_in_the_beans.txt`)

```choicescript
*comment ====================================================================================
*comment THE BELL IN THE BEANS (Fallowmere village quest)
*comment Plan: Resources & Quest/quests/fallowmere_bell.md
*comment Dual Hook:
*comment   1. Fallowmere Contract Board (notice_board.txt, cr_origin = "fm", House Gault Insignia)
*comment   2. Piers Weller at The Grey Gander (grey_gander.txt, open without Insignia)
*comment
*comment Stages (fm_bell_stage):
*comment   0 = unstarted
*comment   1 = active (investigate in village or go out to the western bean strip)
*comment   2 = resolved at the strip (report back to Aubrey Fenn)
*comment   5 = finished (fm_bell_finished = true)
*comment
*comment Endings (fm_bell_ending): "relieved" | "consecrated" | "slain" | "fled_field"
*comment ====================================================================================

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 1A: CONTRACT BOARD HOOK (Village Head's Hall)
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label fm_bell_notice_take
*set scenery_subplace "generic_village_gathering_hall"
*set fm_bell_contract true
*if (fm_bell_stage = 0)
  *set fm_bell_stage 1
  *set fm_bell_first "board"
You press your Contractor's Insignia to the sheet pinned beside the study door. The brass warms in your palm, and thin lines settle across the metal: four silver marks from Fallowmere's chest to clear whatever is walking the western bean strip after dark.

*if (not(fm_know_head))
  *set fm_know_head true
  Behind the plank counter, the lean man in the faded russet coat looks up so fast he knocks a brass rule across his rolls. "Oh, right! Aubrey Fenn, village head, sorry!" he says in a rush, winding his knotted cord twice round his knuckles. "Thank goodness, yes, someone who isn't afraid of a dark ditch. Piers Weller broke his plough on old iron two mornings back, and now nobody will go near the west hedge once the sun drops. I have the old survey rolls right here if you want a look, or Piers is still over at The Grey Gander."
*else
  Behind the plank counter, Aubrey Fenn looks up so fast he knocks a brass rule across his rolls. "Oh, right! Thank goodness, yes, someone who isn't afraid of a dark ditch," he says in a rush, winding his knotted cord twice round his knuckles. "Sorry, I mean, Piers Weller broke his plough on old iron two mornings back, and now nobody will go near the west hedge once the sun drops. I have the old survey rolls right here if you want a look, or Piers is still over at The Grey Gander."

*choice
  # Ask what his old rolls say about that hedge. [~10 min]
    *goto fm_bell_aubrey_talk
  # Step back to the Hall.
    *set scenery_subplace ""
    *goto_scene Langston/fallowmere/village_heads_hall fm_hall_front

*label fm_bell_notice_need
*set scenery_subplace "generic_village_gathering_hall"
You reach for the sheet, and the red wax seal beside House Gault's mark shows official Hall work. Taking this posting off the board requires a Contractor's Insignia registered with House Gault. The clerks at Langston Hall can register a disc you carry or sell you one already registered.

Across the room, @{(fm_know_head) Aubrey Fenn|the village head} glances up apologetically. "Sorry, Hall rules on the board. Though if you just want to hear what happened, Piers Weller is sitting over at The Grey Gander with the iron he dug up."
*page_break Step back from the board…
*set scenery_subplace ""
*set cr_origin "fm"
*goto_scene port_valen/radiant/notice_board nb_read


*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 1B & 2A: PIERS WELLER (The Grey Gander)
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label fm_bell_piers_talk
*temp fm_can_dm false
*temp fm_tag_dm ""
*set scenery_subplace "fallowmere_grey_gander"
*if (not(met_piers_weller))
  *set met_piers_weller true
  You pull out the opposite stool and nod at the bent iron and sacking on the planks. "Rough morning in the furrows?"

  The farmer lifts pale, tired eyes under sandy brows. He is in his mid-thirties, lean and weathered, with dry mud along his cuffs and scraped knuckles. "Piers Weller," he says flatly, pushing his untouched beer half an inch away. "And it wasn't just the ploughshare. My ox pulled up sharp at the west thorn hedge yesterday morning. When I dug the iron free, that helmet and that cracked little bell came up with it."

  He taps the sacking once, lightly, as if afraid it might ring. "Last night, soon as the light left the sky, a faint ringing came right across the flat bean strips. Just one flat tap, then another, slow as a walking man. My dog crawled under the bench and wouldn't bark. When I carried a lantern out to the ditch to shout whoever it was off my crop, something tall stood up out of the turned mud in rusted mail."

  "And you didn't stay to ask its name," you say.

  *if (fm_bell_contract)
    "I dropped my lantern in the beans and ran all the way to the pond," Piers mutters.

    "I already took @{(fm_know_head) Aubrey Fenn's|the village head's} sheet off the board," you tell him.

    Piers lets out a short, relieved breath. "Good. Then take a look at this rubbish before you go out there."
  *else
    "I dropped my lantern in the beans and ran all the way to the pond," Piers mutters. "@{(fm_know_head) Aubrey Fenn|The village head} put four silver marks up at the Hall this morning for anyone who puts it down or gets it gone. Take a look at this rubbish if you mean to go out there."
*else
  Piers glances up from his mug as you step back to his bench. The bent ploughshare, rusted helmet, and sacking bundle still lie untouched between you.

*goto fm_bell_piers_menu

*label fm_bell_piers_menu
*gosub_scene dungeon dg_spell_source "detect_magic" "Detect Magic" 10 "ritual"
*set fm_can_dm dg_ss_can
*set fm_tag_dm dg_ss_tag
*if ((fm_bell_stage > 0) and ((fm_bell_inspected_finds) and ((fm_bell_asked_where) and ((fm_bell_clue_bell) or (not(fm_can_dm))))))
  Piers wraps the cracked bell back inside its sacking and stares down into his beer. "Good luck out there," he mutters.
  *page_break Step back to the taproom…
  *set scenery_subplace ""
  *goto_scene Langston/fallowmere/grey_gander fm_gg_hall
*choice
  *if (fm_bell_stage = 0)
    # Offer to deal with the western bean strip. "I'll see to it."
      *set fm_bell_stage 1
      *set fm_bell_first "inn"
      "I'll go out to your strip and see to whatever is standing by the hedge," you tell him.

      Piers rubs a hand across his stubbled jaw and nods once. "Thank you. @{(fm_know_head) Aubrey|The village head} holds the village chest over at the Hall, and he has old field rolls from his father's day if you want them."

      *goto fm_bell_piers_menu
  *if (not(fm_bell_inspected_finds))
    # Inspect the helmet and cracked bell. [~10 min]@{show_stat_hints  [History/Religion/Inv DC 11]|}
      *goto fm_bell_inspect_finds
  *if ((fm_can_dm) and (not(fm_bell_clue_bell)))
    # Study the helmet and bell with Detect Magic. [${fm_tag_dm}]
      *goto fm_bell_inspect_dm
  *if (not(fm_bell_asked_where))
    # Ask how to find the western bean strip.
      *set fm_bell_asked_where true
      "Where does your strip lie?" you ask.

      "Take the lane straight west past the pond," Piers says, pointing a scarred thumb toward the door. "Fifteen minutes past the last cottage, right up against the thick hawthorn hedge by the drainage ditch. You can't miss where my plough tore the corner open."

      *goto fm_bell_piers_menu
  # Leave Piers to his beer.
    *set scenery_subplace ""
    *goto_scene Langston/fallowmere/grey_gander fm_gg_hall

*label fm_bell_inspect_finds
*set fm_bell_inspected_finds true
You unwrap the sacking and tilt the rusted helmet and small bronze bell toward the hearth fire.
*gosub_scene dice_engine roll_skill_check 11 "history" "" "religion" "" "investigation" ""
*set minutes_to_pass 10
*set time_advance_call_id "fm_bell_inspect"
*gosub_scene Langston/fallowmere/fallowmere fm_walk_time
*if (check_success)
  *set fm_bell_clue_bell true
  A deep dent splits one side of the bronze bell, cutting straight through a small engraved mark: a closed dark doorway beneath a rising sun. Veyra the Dawn-Warden. During the wars thirty years back, soldiers burying a comrade far from a temple sometimes laid a blessed bell over the chest to hold the grave quiet until a priest arrived. Cracking the bronze broke that quiet.

  Turning the pitted helmet over, you rub dry clay from the inner rim. A tarnished three-headed hawk sits stamped in the iron, the mark of the old Meridian legions, with cramped letters scratched beside it by knife point: E. CROWE, 4TH.

  "Meridian war iron," you tell Piers, setting the bell back in its sacking. "And you split the grave seal that was holding him down."

  Piers goes a shade paler and pulls his hand back from the planks.
*else
  Both pieces are plainly military work, thirty years old or more, yet the crusted clay and deep pitting hide whatever marks were stamped into them. You wrap the bell back into its sacking without learning who owned it.

*goto fm_bell_piers_menu

*label fm_bell_inspect_dm
*gosub_scene dungeon dg_spell_source "detect_magic" "Detect Magic" 10 "ritual"
*gosub_scene dungeon dg_spell_cast "detect_magic"
*set fm_bell_inspected_finds true
*set fm_bell_clue_bell true
*if (dg_ss_cost = "ritual")
  *set minutes_to_pass 15
*else
  *set minutes_to_pass 5
*set time_advance_call_id "fm_bell_inspect_dm"
*gosub_scene Langston/fallowmere/fallowmere fm_walk_time
*if (dg_ss_cost = "active")
  The spell is still on you as you unwrap the sacking beside the hearth.
*elseif (dg_ss_cost = "ritual")
  You murmur the slow ritual over the wrapped bronze until thin pale lines sharpen in your sight.
*elseif (dg_ss_cost = "scroll")
  You read the narrow slip quietly under your breath until the parchment crumbles and pale threads come clear around the iron.
*else
  You focus your sight on the cracked bronze and rusted helmet as the spell settles over your eyes.

Pale gold threads cling to the split lip of the bell, frayed like a snapped bowstring. It was an old abjuration ward, cut right through the closed-doorway sunburst of Veyra the Dawn-Warden when the plough hit it. Scraping dry clay off the inner rim of the helmet, you also uncover a stamped Meridian hawk and scratched letters: E. CROWE, 4TH.

"A broken grave seal," you tell Piers quietly. "Your plough snapped the ward holding a Meridian soldier quiet."

Piers stares at the sacking and pulls his mug two inches further away.

*goto fm_bell_piers_menu


*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 2B: AUBREY FENN'S OLD SURVEY ROLLS (Village Head's Hall)
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label fm_bell_aubrey_talk
*set scenery_subplace "generic_village_gathering_hall"
*set fm_bell_clue_orders true
*if ((hall_gault_registered) and (not(fm_bell_contract)))
  *set fm_bell_contract true
  *set fm_bell_aubrey_stamped true
*set minutes_to_pass 10
*set time_advance_call_id "fm_bell_aubrey"
*gosub_scene Langston/fallowmere/fallowmere fm_walk_time
*if (not(fm_know_head))
  *set fm_know_head true
  "I heard about the trouble on the western bean strip," you say at the counter. "Show me what the old rolls say about that hedge."

  The lean clerk jumps slightly and catches his tangled surveyor's cord on his wrist. "Aubrey Fenn, village head, sorry! Yes, right, the old rolls."
*else
  "Show me what your old rolls say about that western hedge," you tell Aubrey.

Aubrey hurries to the back shelf, knocks two rolls askew, apologizes to them, and spreads a yellowed parchment map across the plank counter under two brass weights. His inked finger traces out to Fallowmere's westernmost boundary.

"Right, here, this corner Piers just turned," Aubrey says quickly, twisting his knotted cord round his wrist. "My father drew this roll thirty-one autumns back, just after the Broken Crown War went quiet. Old folks called that ditch the Pikeman's Bank, nobody ever ploughed it, I mean, I should have warned Piers, sorry. When the Meridian garrison dissolved, a small rear patrol held that west hedge three days against raiders off the downs. One corporal took a bolt through the leg and wouldn't leave his post while the rest went east for a cart."

"And the cart never came back," you say.

Aubrey nods with an unhappy wince. "The whole legion broke up that week. Whoever buried him under the thorn hedge did it in a hurry, with no priest out from Langston. If that's him standing up in Piers's beans, he died waiting on a relief that never arrived."
*if (fm_bell_aubrey_stamped)

  He glances down at your House Gault Insignia and presses his wax seal onto the counter sheet. "I've put your name down on the Hall posting too, so Langston's clerks count it proper when you're done."

*page_break Step back to the Hall…
*set scenery_subplace ""
*goto_scene Langston/fallowmere/village_heads_hall fm_hall_front


*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 3: THE WESTERN BEAN STRIP (Daylight Scout & Prep)
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label fm_bell_strip
*temp fm_can_swa false
*temp fm_tag_swa ""
*gosub_scene calendar ensure_navigable_weather
*set scenery_subplace "fallowmere_bean_strip"
*set minutes_to_pass 15
*set time_advance_call_id "fm_bell_strip_walk"
*gosub_scene Langston/fallowmere/fallowmere fm_walk_time
[b]◈ THE WESTERN BEAN STRIP[/b]
*line_break
*if (((time_period = "Dusk") or (time_period = "Night")) or (time_period = "Pre-Dawn"))
  *goto fm_bell_watch_body
Fifteen minutes west of Fallowmere's pond, the flat hedged strips run out against a thick line of gnarled hawthorn beside a shallow drainage ditch.
*gosub fm_bell_sky

Near the hedge corner, fresh dark furrows stop dead where Piers Weller's plough sheared off. Half-turned earth exposes a narrow stone hollow, rotted leather straps, and a rusted iron buckle. An overturned brass lantern lies ten paces back among crushed bean stalks@{(met_piers_weller)  where Piers dropped it.|, its glass cracked against a stone.} In broad daylight, nothing moves in the hollow.

A shaggy brown farm dog sits well back by the wooden field gate, whining softly and refusing to set a paw on the ploughed strip.

*goto fm_bell_strip_menu

*label fm_bell_strip_menu
*set scenery_subplace "fallowmere_bean_strip"
*gosub_scene dungeon dg_spell_source "speak_with_animals" "Speak with Animals" 10 "ritual"
*set fm_can_swa dg_ss_can
*set fm_tag_swa dg_ss_tag
*choice
  *if (not(fm_bell_searched_hollow))
    # Search the turned stones and shallow hollow. [~20 min]@{show_stat_hints  [Investigation/Perception DC 12]|}
      *goto fm_bell_search_hollow
  *if (not(fm_bell_scouted_ground))
    # Scout the hedge bank and clear firm footing. [~20 min]@{show_stat_hints  [Survival/Nature DC 12]|}
      *goto fm_bell_scout_ground
  *if ((fm_can_swa) and (not(fm_bell_dog_asked)))
    # Speak with the farm dog waiting by the gate. [${fm_tag_swa}]
      *goto fm_bell_ask_dog
  # Wait under the hedge until dusk settles. [Until Dusk]
    *goto fm_bell_wait_dusk
  # Walk back to Fallowmere first. [~15 min]
    *set scenery_subplace ""
    *set minutes_to_pass 15
    *set time_advance_call_id "fm_bell_strip_back"
    *gosub_scene Langston/fallowmere/fallowmere fm_walk_time
    *goto_scene Langston/fallowmere/fallowmere fm_return

*label fm_bell_search_hollow
*set fm_bell_searched_hollow true
You kneel beside the flat grey stones and sift carefully through the damp earth and tangled hawthorn roots.
*gosub_scene dice_engine roll_skill_check 12 "investigation" "" "perception" "" "" ""
*set minutes_to_pass 20
*set time_advance_call_id "fm_bell_search"
*gosub_scene Langston/fallowmere/fallowmere fm_walk_time
*if (check_success)
  *set fm_bell_clue_tube true
  Wedged tight beneath a gnarled root sits a tarnished brass dispatch tube. You twist the waxed cap free and slide out a brittle slip of Meridian parchment. Most of the ink has bled into brown stains, yet two crisp lines remain: Corporal Edmon Crowe, Fourth Banner. Hold the west hedge line until properly relieved.
*else
  You work through the wet clay and rotted leather straps, turning up only rusted buckles and broken potsherds. If anything else lay buried beside the stones, the mud has swallowed it.

*if (((time_period = "Dusk") or (time_period = "Night")) or (time_period = "Pre-Dawn"))
  As you straighten up, the last daylight drains from the western sky.
  *page_break Look toward the hedge…
  *goto fm_bell_watch_body
*goto fm_bell_strip_menu

*label fm_bell_scout_ground
*set fm_bell_scouted_ground true
You pace along the drainage ditch and the edge of the hawthorn hedge, testing the soil underfoot and checking the gaps between the thorny branches.
*gosub_scene dice_engine roll_skill_check 12 "survival" "" "nature" "" "" ""
*set minutes_to_pass 20
*set time_advance_call_id "fm_bell_scout"
*gosub_scene Langston/fallowmere/fallowmere fm_walk_time
*if (check_success)
  *set fm_bell_prep_ground true
  The turned bean furrows are ankle-deep mud that would slow anyone in a scramble. Along the dry root bank of the hawthorn hedge, though, you find a solid shelf of packed turf with clean sightlines and stout branches to break an attack. If steel comes out tonight, you know where to plant your feet.
*else
  Water from the shallow ditch has soaked straight across the corner of the field, leaving the whole approach soft and slick with no clean patch to use.

*if (((time_period = "Dusk") or (time_period = "Night")) or (time_period = "Pre-Dawn"))
  As you finish pacing the bank, the evening chill drops over the field.
  *page_break Look toward the hedge…
  *goto fm_bell_watch_body
*goto fm_bell_strip_menu

*label fm_bell_ask_dog
*gosub_scene dungeon dg_spell_source "speak_with_animals" "Speak with Animals" 10 "ritual"
*gosub_scene dungeon dg_spell_cast "speak_with_animals"
*set fm_bell_dog_asked true
*set fm_bell_prep_ground true
*if (dg_ss_cost = "ritual")
  *set minutes_to_pass 15
*else
  *set minutes_to_pass 5
*set time_advance_call_id "fm_bell_dog"
*gosub_scene Langston/fallowmere/fallowmere fm_walk_time
*if (dg_ss_cost = "active")
  The spell is still on you as you crouch by the wooden gate rail.
*elseif (dg_ss_cost = "ritual")
  You crouch by the gate rail and murmur the long chant until the hound's nervous whining resolves into blunt words.
*elseif (dg_ss_cost = "scroll")
  You read the brown scroll quietly by the gate until the parchment crumbles and the hound's whining turns clear.
*else
  You murmur the words of the spell as you crouch by the gate rail, and the dog's ears swivel toward you.

"What comes out of that ditch after dark?" you ask gently.

The dog flattens its ears, staring past you at the thorn roots. "Smells of cold iron and dry bone," it huffs quickly. "Stands up when the red light leaves the sky. Never leaves the hedge. Waits for someone to cross the ditch, then swings hard. Ground by the big thorn root stays hard and dry, two legs. Don't step in the wet furrow."

You scratch behind its rough ear and turn back toward the strip.

*if (((time_period = "Dusk") or (time_period = "Night")) or (time_period = "Pre-Dawn"))
  The red light is already draining from the sky behind the hedge.
  *page_break Look toward the hedge…
  *goto fm_bell_watch_body
*goto fm_bell_strip_menu

*label fm_bell_wait_dusk
*temp fm_now_m ((clock_hour * 60) + clock_minute)
*temp fm_wait_m (1080 - fm_now_m)
*if (fm_wait_m < 15)
  *set fm_wait_m 15
*set hours_to_pass ((fm_wait_m - (fm_wait_m modulo 60)) / 60)
*set minutes_to_pass (fm_wait_m modulo 60)
*set time_advance_call_id "fm_bell_wait_dusk"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*set hours_to_pass 0
*set minutes_to_pass 0
You settle back in the lee of the wooden gate and wait out the afternoon while the shadows of the hawthorn stretch long across the bean rows. When the light turns copper and drops below the distant fields, you rise and walk back toward the corner ditch.
*page_break Approach the hawthorn hedge…
*goto fm_bell_watch_body


*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 4: THE WATCH AT THE HEDGE (Dusk / Night / Pre-Dawn)
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label fm_bell_watch_body
*set scenery_subplace "fallowmere_bean_strip"
*temp fm_relief_dc 15
*if ((fm_bell_clue_orders) or ((fm_bell_clue_tube) or (fm_bell_clue_bell)))
  *set fm_relief_dc 12
*temp fm_relief_adv false
*if (((fm_bell_clue_orders) and (fm_bell_clue_tube)) or (((fm_bell_clue_orders) and (fm_bell_clue_bell)) or ((fm_bell_clue_tube) and (fm_bell_clue_bell))))
  *set fm_relief_adv true
*temp fm_relief_hint ""
*if (show_stat_hints)
  *if (fm_relief_adv)
    *set fm_relief_hint ((" [Persuasion/History DC " & fm_relief_dc) & ", Adv]")
  *else
    *set fm_relief_hint ((" [Persuasion/History DC " & fm_relief_dc) & "]")
*temp fm_rite_hint ""
*if (show_stat_hints)
  *if (fm_bell_clue_bell)
    *set fm_rite_hint " [Religion DC 13, Adv]"
  *else
    *set fm_rite_hint " [Religion DC 13]"
*temp fm_stealth_hint ""
*if (show_stat_hints)
  *if (fm_bell_prep_ground)
    *set fm_stealth_hint " [Stealth DC 12, Adv]"
  *else
    *set fm_stealth_hint " [Stealth DC 12]"
*gosub fm_bell_sky

Out across the dark bean strips, a thin, flat sound carries over the wind, like a cracked bronze bell tapped once against stone. There is no bell anywhere in the field.

Down by the hawthorn corner, earth shifts inside the stone hollow. A tall, gaunt figure pulls itself upright out of the ditch without a groan or a hurried step. Rusted mail hangs loose over dried sinew and a rotted grey soldier's cloak, pale bone showing along a split cheekbone. In its gauntleted hands, it rests a pitted iron spear upright against its shoulder, standing squarely across the boundary ditch like a sentry on night watch.

Empty sockets turn toward you across the dark furrows. The dead soldier does not charge. He lifts the spear point an inch off his shoulder and holds his line.

*choice
  # Relieve the dead soldier from his watch.${fm_relief_hint}
    *goto fm_bell_relieve
  # Trace Veyra's doorway and speak the closing rite.${fm_rite_hint}
    *goto fm_bell_rite
  *if (has_althea_phial)
    # Pour Saint Althea's Water over the grave stones. [Spends 1 Phial]
      *goto fm_bell_use_water
  *if ((has_silverstar) and (silverstar_charged))
    # Touch the Silverstar to the boundary stones. [Spends Charge]
      *goto fm_bell_use_silverstar
  *if (has_scroll_remove_curse)
    # Read your Remove Curse Scroll over the grave. [Spends Scroll]
      *goto fm_bell_use_scroll
  # Creep through the hawthorn hedge to strike first.${fm_stealth_hint}
    *goto fm_bell_stealth
  # Step across the furrow with your ${weapon} ready. [Lethal Combat]
    *goto fm_bell_direct

*label fm_bell_relieve
*temp r_dc 15
*if ((fm_bell_clue_orders) or ((fm_bell_clue_tube) or (fm_bell_clue_bell)))
  *set r_dc 12
*temp r_adv false
*if (((fm_bell_clue_orders) and (fm_bell_clue_tube)) or (((fm_bell_clue_orders) and (fm_bell_clue_bell)) or ((fm_bell_clue_tube) and (fm_bell_clue_bell))))
  *set r_adv true
*if (fm_bell_clue_tube)
  You stop three paces short of the muddy ditch, hands open and voice steady as a muster sergeant's. "Corporal Edmon Crowe, Fourth Banner," you call clearly across the dark furrows. "The Broken Crown War ended thirty years ago. The legion is gone, and the west hedge is peaceful farmland now. Your post is stood down. You are relieved of watch."
*elseif (fm_bell_clue_bell)
  You stop three paces short of the muddy ditch, hands open and voice steady. "Soldier Crowe, Fourth," you call clearly across the dark furrows. "The war ended thirty years ago. The Meridian legions are gone, and this line is held by peaceful farms now. Your watch is over. Stand down."
*elseif (fm_bell_clue_orders)
  You stop three paces short of the muddy ditch, hands open and voice level. "Corporal at the Pikeman's Bank," you call clearly across the dark furrows. "The Broken Crown War ended thirty years ago. No cart is coming out from the garrison, and the line is safe. Your watch is relieved. Stand down."
*else
  You halt at the ditch edge, holding both hands clear, and speak with steady firmness. "Soldier, stand down. Whatever war put you in this ditch ended decades ago. Your relief is here. Lay down your spear and rest."
*if (r_adv)
  *set advantage true
*gosub_scene dice_engine roll_skill_check r_dc "persuasion" "" "history" "" "" ""
*if (check_success)
  *set fm_bell_ending "relieved"
  *set fm_bell_stage 2
  *set minutes_to_pass 15
  *set time_advance_call_id "fm_bell_relieve_ok"
  *gosub_scene Langston/fallowmere/fallowmere fm_walk_time
  For three long heartbeats, only the wind moves through the hawthorn leaves. The dead soldier stands motionless, sockets fixed on your face as though weighing your bearing against an old roster in his head.

  Slowly, the grip on his rusted gauntlet relaxes. He steps forward one pace, drives the butt of his pitted spear upright into the firm turf beside the ditch, and raises two bone fingers to his brow in a crisp Meridian salute.

  Then the tension leaves him all at once. The rusted mail rings hollow as the body folds neatly back into the stone hollow, settling into dry bone and old cloth. The wind drops, and the faint chime in the air goes silent for good.

  You draw the flat stones back over his bones and leave the rusted spear standing at the hedge to mark the grave.
  *goto fm_bell_after_strip
*else
  Your voice carries across the beans, yet the words miss the mark. The dead soldier's jaw shifts with a dry click. He drops his spear point smoothly into a guard stance and strides straight out of the hollow toward you!
  *set fm_bell_ambushed false
  *set combat_enemy_advantage false
  *page_break Meet him by the ditch…
  *goto fm_bell_fight

*label fm_bell_rite
You kneel briefly at the lip of the furrow, draw the closed doorway and rising sun of Veyra the Dawn-Warden into the dark earth, and speak the closing prayer over the broken grave. "The threshold is shut, soldier. Night is done. Step beyond the door and lie still."
*if (fm_bell_clue_bell)
  *set advantage true
*gosub_scene dice_engine roll_skill_check 13 "religion" "" "" "" "" ""
*if (check_success)
  *set fm_bell_ending "consecrated"
  *set fm_bell_stage 2
  *set minutes_to_pass 15
  *set time_advance_call_id "fm_bell_rite_ok"
  *gosub_scene Langston/fallowmere/fallowmere fm_walk_time
  The words land with a quiet weight across the field. As you finish the rite, the dry metallic hum on the wind snaps off. The dead soldier pauses at the ditch edge, his gauntleted hand opening slowly until his rusted spear drops onto the grass. Without a sound, the pitted armor collapses inward onto the stones, empty and still.

  You kick loose earth and flat stones back over the hollow to seal the threshold.
  *goto fm_bell_after_strip
*else
  Halfway through the prayer, the old phrasing slips away from you in the dark. Before you can rise from one knee, the dead soldier steps silently across the ditch and thrusts!
  *set fm_bell_ambushed false
  *set combat_enemy_advantage true
  *page_break Defend yourself…
  *goto fm_bell_fight

*label fm_bell_use_water
*comment BUILD CHECK: verify sell_gear param signature in equipment.txt (sell_gear <id> vs sell_gear <id> 1).
*if (not(fm_bell_item_spent))
  *set fm_bell_item_spent true
  *gosub_scene equipment sell_gear "althea_phial" 1
*set fm_bell_ending "consecrated"
*set fm_bell_stage 2
*set minutes_to_pass 10
*set time_advance_call_id "fm_bell_water_ok"
*gosub_scene Langston/fallowmere/fallowmere fm_walk_time
You pull the wax stopper from your flask of Saint Althea's Water and cast a clean arc across the exposed grave stones and the dead soldier's iron boots.

Where the blessed water strikes, white vapor hisses softly off the damp clay. The broken ward knits shut in a single hushed pulse. The dead soldier shudders once, lets his rusted spear slip from his fingers onto the grass, and settles back into the stone hollow as quiet bone and old mail.

You push the flat stones neatly back over the grave.
*goto fm_bell_after_strip

*label fm_bell_use_silverstar
*if (not(fm_bell_item_spent))
  *set fm_bell_item_spent true
  *set silverstar_charged false
*set fm_bell_ending "consecrated"
*set fm_bell_stage 2
*set minutes_to_pass 10
*set time_advance_call_id "fm_bell_star_ok"
*gosub_scene Langston/fallowmere/fallowmere fm_walk_time
You unpin the Silverstar and press the starburst brooch firmly against the flat stone at the head of the hollow.

Clean silver light flares once across the dark furrows, warm against your palm as its single charge spends itself. The faint chime on the wind snaps off. The dead soldier lowers his pitted spear, sinks back onto the stones, and collapses into quiet dust and rusted iron.

You tuck the spent brooch safely away and draw earth over the stones.
*goto fm_bell_after_strip

*label fm_bell_use_scroll
*comment BUILD CHECK: verify sell_gear param signature in equipment.txt (sell_gear <id> vs sell_gear <id> 1).
*if (not(fm_bell_item_spent))
  *set fm_bell_item_spent true
  *gosub_scene equipment sell_gear "scroll_remove_curse" 1
*set fm_bell_ending "consecrated"
*set fm_bell_stage 2
*set minutes_to_pass 10
*set time_advance_call_id "fm_bell_scroll_ok"
*gosub_scene Langston/fallowmere/fallowmere fm_walk_time
You break the white wax seal on your Remove Curse Scroll and read the crisp lines aloud across the ditch.

Pale script flares bright off the paper as it crumbles to ash in the breeze. The dead soldier freezes mid-step, his rusted gauntlet opening so his spear drops softly into the grass. Without a sound, the old mail folds inward onto the stones and lies still.

You pull the flat stones back across the hollow.
*goto fm_bell_after_strip

*label fm_bell_stealth
Keeping low along the twisted roots of the hawthorn hedge, you edge around the corner of the ditch to strike before the dead sentry turns.
*if (fm_bell_prep_ground)
  *set advantage true
*gosub_scene dice_engine roll_skill_check 12 "stealth" "" "" "" "" ""
*if (check_success)
  *set fm_bell_ambushed true
  *set combat_enemy_advantage false
  You slip cleanly behind the dry thorn bank and surge out with your ${weapon}, landing a solid opening blow across his rusted shoulder plates before he can square his stance!
  *page_break Press the attack…
  *goto fm_bell_fight
*else
  *set fm_bell_ambushed false
  *set combat_enemy_advantage true
  A dry hawthorn branch snaps sharply under your ${feet_prose}. The dead soldier pivots with unnatural speed and lunges across the ditch before you can clear the brush!
  *page_break Defend yourself…
  *goto fm_bell_fight

*label fm_bell_direct
You step cleanly onto the dark field with your ${weapon} raised. The dead soldier does not speak or hesitate. He drops his spear point into line and advances across the ditch.
*set fm_bell_ambushed false
*set combat_enemy_advantage false
*page_break Meet him in the furrows…
*goto fm_bell_fight

*label fm_bell_fight
*set scenery_combat_place "fallowmere_bean_strip"
*set combat_player_can_die true
*set combat_is_nonlethal false
*set combat_open_sky true
*set combat_no_morale true
*set combat_terrain_layout "fixed"
*if (fm_bell_prep_ground)
  *set combat_terrain1_type "cover"
  *set combat_terrain1_position 0
  *set combat_terrain2_type "difficult_terrain"
  *set combat_terrain2_position 1
  *set combat_terrain3_type "water"
  *set combat_terrain3_position 3
*else
  *set combat_terrain1_type "difficult_terrain"
  *set combat_terrain1_position 1
  *set combat_terrain2_type "cover"
  *set combat_terrain2_position 2
  *set combat_terrain3_type "water"
  *set combat_terrain3_position 3
*comment BUILD CHECK: confirm zombie's attack flavor lines in combat_prose.txt match cleanly.
*set combat_lib_1 "zombie"
*set combat_enemy_name_override "Risen Soldier"
*set combat_enemy_epithet_override "the dead soldier"
*if (fm_bell_ambushed)
  *set combat_enemy_hp_override 13
*else
  *set combat_enemy_hp_override 18
*set combat_enemy_ac_override 13
*set combat_enemy_atk_override 3
*set combat_enemy_range 1
*set combat_lib_2 ""
*set combat_lib_3 ""
*gosub_scene combat fight_library
*set scenery_combat_place ""
*set scenery_subplace "fallowmere_bean_strip"
*if (combat_outcome = "player_died")
  *set death_cause "combat"
  *set death_location_name "Fallowmere's western bean strip"
  *set death_enemy_epithet "the dead soldier by the hedge"
  *goto_scene death death_screen
*if (combat_outcome = "victory")
  *set fm_bell_ending "slain"
  *set fm_bell_stage 2
  *set minutes_to_pass 15
  *set time_advance_call_id "fm_bell_fight_win"
  *gosub_scene Langston/fallowmere/fallowmere fm_walk_time
  Your final blow breaks the last stubborn strength holding the dead soldier upright. Rusted mail and pitted iron clatter across the flat stones as the bones collapse into the turned mud and stay still.

  Only wet earth and wind remain along the hawthorn hedge. You push the flat stones back over the remains.
  *goto fm_bell_after_strip
*else
  *set fm_bell_ending "fled_field"
  *set fm_bell_stage 2
  *set minutes_to_pass 15
  *set time_advance_call_id "fm_bell_fight_flee"
  *gosub_scene Langston/fallowmere/fallowmere fm_walk_time
  You break away across the muddy bean rows, your ${feet_prose} heavy with clay, until the hedge falls behind you in the dark. Looking back from the wooden field gate, you see the gaunt shape stop squarely at the edge of the ditch and lift its rusted spear back to its shoulder. It will not chase past its post, yet nobody in Fallowmere is ploughing that ground tonight.
  *goto fm_bell_after_strip

*label fm_bell_after_strip
*choice
  # Walk straight to the Village Head's Hall to tell @{(fm_know_head) Aubrey|the village head}. [~15 min]
    *goto fm_bell_resolve_strip
  # Head back to Fallowmere's green first. [~15 min]
    *set scenery_subplace ""
    *set minutes_to_pass 15
    *set time_advance_call_id "fm_bell_back_green"
    *gosub_scene Langston/fallowmere/fallowmere fm_walk_time
    *goto_scene Langston/fallowmere/fallowmere fm_return


*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 5: RECKONING AT THE VILLAGE HEAD'S HALL
*comment Two entry points so walk time and arrival heading stay exact:
*comment   fm_bell_resolve_strip = straight from the bean strip (+15 min, prints Hall heading)
*comment   fm_bell_resolve_hall  = from village_heads_hall.txt (+5 min, no duplicate heading)
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label fm_bell_resolve_strip
*set minutes_to_pass 15
*gosub fm_bell_resolve_pay
[b]◈ THE VILLAGE HEAD'S HALL[/b]
*line_break
*goto fm_bell_resolve_body

*label fm_bell_resolve_hall
*set minutes_to_pass 5
*gosub fm_bell_resolve_pay
*goto fm_bell_resolve_body

*label fm_bell_resolve_pay
*set scenery_subplace "generic_village_gathering_hall"
*set fm_bell_stage 5
*set fm_bell_finished true
*if (not(fm_bell_reward_claimed))
  *set fm_bell_reward_claimed true
  *if (((fm_bell_ending = "relieved") or (fm_bell_ending = "consecrated")) or (fm_bell_ending = "slain"))
    *set fm_bell_success true
    *set currency_add_amount 40
    *gosub_scene economy currency_add
    *if (hall_gault_registered)
      *script window.Insignia.credit(stats, "gault");
    *gosub_scene character_progression refresh_level_up_progress
*set time_advance_call_id "fm_bell_resolve_time"
*gosub_scene Langston/fallowmere/fallowmere fm_walk_time
*return

*label fm_bell_resolve_body
*temp fm_res_intro false
*if (not(fm_know_head))
  *set fm_res_intro true
  *set fm_know_head true
*if (((time_period = "Dusk") or (time_period = "Night")) or (time_period = "Pre-Dawn"))
  *if (fm_res_intro)
    Though the Hall's shutters are bolted for the evening, a lean man in a wrinkled wool shirt opens the side door himself with a tallow candle in one hand and a knotted cord looped round his wrist. "Oh, sorry, Aubrey Fenn, village head! Wait, is this about the west strip? Thank goodness, come inside!"
  *else
    Though the Hall's shutters are bolted for the evening, Aubrey Fenn opens the side door himself in a wrinkled wool shirt, holding a tallow candle in one hand with his knotted surveyor's cord still looped round his wrist. "Oh, sorry, I mean, no, thank goodness you came straight here!" he says quickly, waving you inside.
*else
  *if (fm_res_intro)
    Behind the plank counter, the lean clerk looks up from his boundary rolls and drops his quill beside the inkpot. "Aubrey Fenn, village head, sorry! You've come about the western bean strip?"
  *else
    Aubrey Fenn looks up from his boundary rolls the instant you cross the threshold, setting his quill down beside the inkpot.

*if ((fm_bell_ending = "relieved") or (fm_bell_ending = "consecrated"))
  *if ((fm_bell_clue_orders) or (fm_bell_clue_tube))
    You tell Aubrey what stood in the west ditch: a corporal from the old Meridian garrison@{(fm_bell_clue_bell) , woken when Piers's ploughshare split the grave bell buried with him,|} and now laid cleanly back to rest.

    Aubrey lets out a long, shaky breath and drops onto his wooden stool. "Thirty years waiting for a relief that never came," he murmurs, rubbing his freckled forehead. "Well, that's... I'll enter a proper note in the parish roll tonight, and send word to the temple in Langston so a novice marks his corner stone properly on the next round. Thank you. Truly."
  *elseif (fm_bell_clue_bell)
    You tell Aubrey what stood in the west ditch: a soldier from the old Meridian garrison, woken when Piers's ploughshare split the grave bell buried with him, and now laid cleanly back to rest.

    Aubrey lets out a long, shaky breath and drops onto his wooden stool. "My father's old roll marked a garrison grave at that corner, thirty years back," he murmurs, rubbing his freckled forehead. "I'll enter a proper note tonight and send word to Langston's temple so a novice marks his corner stone on the next round. Thank you. Truly."
  *else
    You tell Aubrey that whatever stood in rusted mail beside the west hedge has been laid cleanly back to rest, and that the bean strip is quiet again.

    Aubrey lets out a long, shaky breath and drops onto his wooden stool. "Quiet again. Oh, thank goodness," he says, rubbing his freckled forehead. "I'll enter a proper note in the parish roll tonight and ask Langston's temple to send a novice out to bless that corner stone properly on the next round. Thank you. Truly."

  He unlocks a small tin box beneath the counter and counts four silver marks cleanly into your palm.

  [b][💰 Received: 4 Silver Marks][/b]
  *if (hall_gault_registered)
    *line_break
    [b][🏷️ Insignia · House Gault · ${hall_jobs_gault} @{(hall_jobs_gault = 1) job|jobs} finished][/b]
  *gosub_scene dice_engine heroic_award "fm_bell_rest"
*elseif (fm_bell_ending = "slain")
  You tell Aubrey the western bean strip is safe to plough again, and that the dead soldier in the ditch will not stand up a second time.

  Aubrey swallows once, eyeing the mud on your ${feet_prose}. "Good. Yes, good, Piers will be out with a new ploughshare by first light, though I'll still tell him to leave two paces round that thorn hedge just in case. Sorry for the mess of it."

  He unlocks the village tin box beneath the counter and counts four silver marks onto the planks.

  [b][💰 Received: 4 Silver Marks][/b]
  *if (hall_gault_registered)
    *line_break
    [b][🏷️ Insignia · House Gault · ${hall_jobs_gault} @{(hall_jobs_gault = 1) job|jobs} finished][/b]
*else
  You tell Aubrey plainly that the dead soldier still holds the western hedge.

  Aubrey's shoulders drop, and he winds his knotted cord tight round his knuckles. "Right. I see," he says quietly, reaching for a fresh sheet of parchment. "Sorry, I can't pay out of the village chest while the strip's still barred. I'll send a rider to Langston Hall at first light to hire four militia spears. It'll take a bite out of the bean tax, and Piers loses his sowing, though I can't blame you for walking back in one piece."

  No coin changes hands, your Insignia stays untouched, and Aubrey bends back over his desk in silence.

*page_break Step back out onto Fallowmere's green…
*set scenery_subplace ""
*goto_scene Langston/fallowmere/fallowmere fm_return


*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment SKY HELPER, LEVEL-UP COUNTER & DEV RESET
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label fm_bell_sky
*if (weather = "Rain")
  Rain falls steadily across the flat strips and runs in dark ribbons down the bean furrows.
*elseif (weather = "Storm")
  Wind lashes the hawthorn branches and drives heavy rain across the open field.
*elseif (weather = "Fog")
  Thick mist sits low across the furrows and hides the far hedges in grey cloud.
*elseif ((weather = "Snow") or (weather = "Sleet"))
  Cold sleet and wet snow settle along the thorn branches and turn the turned clay to slush.
*elseif (weather = "Blizzard")
  Driven snow sweeps across the flat strips, burying the ditch under pale drifts.
*elseif (weather = "Clear")
  *if ((time_period = "Night") or (time_period = "Pre-Dawn"))
    Starlight lies pale across the flat fields and dark hawthorn branches.
  *elseif (time_period = "Dusk")
    The last copper light fades behind the distant hedges and stretches long shadows over the furrows.
  *else
    Open daylight lies flat across Fallowmere's western strips.
*else
  *if ((time_period = "Night") or (time_period = "Pre-Dawn"))
    A low starless sky presses down over the bean strips, hiding the far hedges.
  *else
    Flat grey light sits over the turned earth and dulls the hawthorn hedge.

*if ((ground_state = "sodden") and (not(weather_wet)))
  Standing water pools in the fresh furrows from recent rain, squelching at every step.
*elseif ((ground_state = "wet") and (not(weather_wet)))
  The turned clay stays damp and slick from the last rain.
*return

*comment replay-ok: refresh_quests_finished resets quests_finished to 0 before calling each counter.
*label count_finished_fallowmere_bell
*if (fm_bell_success)
  *set quests_finished + 1
*return

*label dev_reset_fallowmere_bell
*set met_piers_weller false
*set fm_bell_stage 0
*set fm_bell_first "none"
*set fm_bell_contract false
*set fm_bell_aubrey_stamped false
*set fm_bell_finished false
*set fm_bell_success false
*set fm_bell_ending "none"
*set fm_bell_reward_claimed false
*set fm_bell_item_spent false
*set fm_bell_asked_where false
*set fm_bell_inspected_finds false
*set fm_bell_clue_bell false
*set fm_bell_clue_orders false
*set fm_bell_clue_ione false
*set fm_bell_searched_hollow false
*set fm_bell_clue_tube false
*set fm_bell_scouted_ground false
*set fm_bell_prep_ground false
*set fm_bell_dog_asked false
*set fm_bell_ambushed false
*return
```

---

## 6. Exact Wiring Edits to Existing Fallowmere & Engine Files

### A. `web/mygame/scenes/Langston/fallowmere/fallowmere.txt`
1. In `*label fm_enter`, add `*set scenery_subplace ""`.
2. In `*label fm_menu` (above `# [b]The roads out of the village[/b]`):
   ```choicescript
   *if (fm_bell_stage = 1)
     # [b]The western bean strip[/b]: follow the lane to the hawthorn hedge. [~15 min]
       *goto_scene Langston/fallowmere/bell_in_the_beans fm_bell_strip
   ```

### B. `web/mygame/scenes/Langston/fallowmere/village_heads_hall.txt`
1. In `*label fm_hall_front` `*choice` (above `# Look over the Contract Board`):
   ```choicescript
   *if ((fm_bell_stage = 1) and (not(fm_bell_clue_orders)))
     # Ask @{(fm_know_head) Aubrey Fenn|the village head} about the west bean strip. [~10 min]
       *goto_scene Langston/fallowmere/bell_in_the_beans fm_bell_aubrey_talk
   *if (fm_bell_stage = 2)
     # Report to @{(fm_know_head) Aubrey Fenn|the village head} about the west strip.
       *goto_scene Langston/fallowmere/bell_in_the_beans fm_bell_resolve_hall
   ```
2. In `*label fm_hall_closed` (right before `*goto_scene Langston/fallowmere/fallowmere fm_return`):
   ```choicescript
   *if (fm_bell_stage = 2)
     *choice
       # Knock on the side door to tell @{(fm_know_head) Aubrey|the village head} about the west strip.
         *goto_scene Langston/fallowmere/bell_in_the_beans fm_bell_resolve_hall
       # Leave it till morning and step back to the green.
         *goto_scene Langston/fallowmere/fallowmere fm_return
   ```
3. In `*label fm_hl_street` (after the `*if (hl_first) *return` and vignette lines):
   ```choicescript
   *if (fm_bell_finished)
     *if ((fm_bell_ending = "relieved") or (fm_bell_ending = "consecrated"))
       A fresh note pinned beside the study door records a marked corner stone along the western bean strip.
     *elseif (fm_bell_ending = "slain")
       Piers Weller's strip sits cleanly ticked off on the open roll on the counter.
     *else
       A sealed letter to Langston Hall asking for militia spears sits weighted down by an inkpot on the counter.
   ```

### C. `web/mygame/scenes/Langston/fallowmere/grey_gander.txt`
1. In `*label fm_gg_hall` (right after computing `gg_talk_done`):
   ```choicescript
   *if ((fm_bell_stage = 1) and (not(fm_bell_clue_ione)))
     *set gg_talk_done false
   ```
2. In `*label fm_gg_hall` `*choice` (above `# Go out through the arch to the cart yard.`):
   ```choicescript
   *if ((not(fm_bell_finished)) and ((fm_bell_stage = 0) or ((fm_bell_stage = 1) and ((not(fm_bell_inspected_finds)) or ((not(fm_bell_asked_where)) or ((not(fm_bell_clue_bell)) and ((known_detect_magic) or (has_scroll_detect_magic))))))))
     # Speak with @{(met_piers_weller) Piers Weller|the muddy farmer} by the hearth.
       *goto_scene Langston/fallowmere/bell_in_the_beans fm_bell_piers_talk
   ```
3. At the end of `*label fm_gg_street`:
   ```choicescript
   *if ((not(fm_bell_finished)) and (fm_bell_stage < 2))
     At a corner bench near the hearth, @{(met_piers_weller) Piers Weller sits|a muddy farmer sits} alone over an untouched mug of beer. A bent ploughshare rests on the planks beside a rusted helmet and a small cracked bronze bell wrapped in sacking.
   *elseif (fm_bell_finished)
     *if (fm_bell_success)
       By the hearth, the corner bench where Piers sat with his broken ploughshare stands empty again.
     *else
       At a back bench, two farmhands mutter over their beer about the western bean strip standing unploughed.
   ```
4. In `*label fm_gg_talk_menu`:
   * Update the exit check to:
     ```choicescript
     *if ((((fm_gg_asked_work) and (fm_gg_asked_self)) and ((fm_gg_asked_dice) or (gg_dice_up))) and ((not(fm_bell_stage = 1)) or (fm_bell_clue_ione)))
     ```
   * Add choice inside `fm_gg_talk_menu`:
     ```choicescript
     *if ((fm_bell_stage = 1) and (not(fm_bell_clue_ione)))
       # Ask what she knows about the western bean strip.
         *goto fm_gg_talk_bell
     ```
   * Add label at the bottom of `grey_gander.txt`:
     ```choicescript
     *label fm_gg_talk_bell
     *set fm_bell_clue_ione true
     *set minutes_to_pass 5
     *set time_advance_call_id "fm_gg_talk_bell"
     *gosub_scene calendar advance_time
     *if (met_piers_weller)
       "Piers says something stood up in the western bean strip after dark," you say. "You've lived here longer than most. What do you make of it?"
     *else
       "Aubrey posted four silver marks over trouble in the western bean strip," you say. "You've lived here longer than most. What do you make of it?"

     Ione finishes wiping a pewter mug and sets it squarely on the planks. "My father reaped those strips twenty years. His rule was plain: stay ten paces clear of the west thorn hedge, drop a pinch of salt on the corner stone in autumn, and don't dig where nobody remembers digging."

     She meets your eyes levelly. "If you go out there at dusk, don't waste breath trying to scare old war dead. Ordinary steel puts them down slow unless you hit clean and hard. Fire, bright light, or blessed water finishes what iron leaves twitching. Mind the ditch mud." A beat. "Hm."

     *goto fm_gg_talk_menu
     ```

### D. `web/mygame/scenes/port_valen/radiant/notice_board.txt` (`nb_read`)
Add Fallowmere's posting when `cr_origin = "fm"` and `fm_bell_stage = 0` (mirroring Broadmead's `broadmead_mare` block):
* Heading: `[b]FIELD AND BOUNDARY[/b]`
* Copy: *"WESTERN BEAN STRIP: old iron struck near the west thorn hedge; disturbed ground and trouble after dark. Four silver marks from the village chest once the strip is safe to plough. Ask at this counter. Aubrey Fenn."*
* Choice gated on `cr_can` -> `*goto_scene Langston/fallowmere/bell_in_the_beans fm_bell_notice_take`; else -> `*goto_scene Langston/fallowmere/bell_in_the_beans fm_bell_notice_need`.

### E. Engine & Registry Updates
* `web/mygame/scenes/character_progression.txt` (`refresh_quests_finished`): add `*gosub_scene Langston/fallowmere/bell_in_the_beans count_finished_fallowmere_bell`.
* `compile.js` (`verifyFileName`): add `verifyFileName("Langston/fallowmere/bell_in_the_beans.txt");`.
* `web/mygame/names-data.js` (`RESERVED`): add `"Piers"`, `"Weller"`, `"Edmon"`, `"Crowe"`.
* **Done** — `web/mygame/scenery.js` maps `Langston/fallowmere/bell_in_the_beans` to `fallowmere_bean_strip` by default and honors the quest's `scenery_subplace` for indoor beats.
* **Done** — `web/mygame/ambience.js` maps `fallowmere_bean_strip` to `open_road`, which crossfades the grassland and night-nature loops and uses outdoor weather levels.
* `web/mygame/scenes/dev_hub.txt`: add a test jump for `The Bell in the Beans` calling `dev_reset_fallowmere_bell`.
* `Resources & Quest/QUESTS.md`:
  ```markdown
  | The Bell in the Beans | `fallowmere_bell` | `Langston/fallowmere/bell_in_the_beans.txt` | Aubrey Fenn's Contract Board posting (House Gault Insignia) or Piers Weller at The Grey Gander in Fallowmere | `relieved`, `consecrated`, `slain`, `fled_field` | `quests/fallowmere_bell.md` |
  ```

---

## 7. `web/mygame/quest-data.js` Entry

```javascript
    {
      id: "fallowmere_bell",
      title: "The Bell in the Beans",
      place: "Fallowmere",
      giver: function (s) {
        if (s.fm_bell_first === "board" || truthy(s.fm_bell_contract)) {
          return truthy(s.fm_know_head) ? "Aubrey Fenn, the Village Head's Hall" : "The Village Head's Hall";
        }
        return truthy(s.met_piers_weller) ? "Piers Weller, The Grey Gander" : "A ploughman at The Grey Gander";
      },
      goal: function (s) {
        var st = Number(s.fm_bell_stage) || 0;
        var head = truthy(s.fm_know_head) ? "Aubrey Fenn" : "the village head";
        if (st === 2) {
          return "Report back to " + head + " at Fallowmere's Village Head's Hall.";
        }
        return "Go out to Fallowmere's western bean strip after sundown and deal with what rose by the hawthorn hedge (or gather leads in the village first).";
      },
      clues: function (s) {
        var c = [];
        if (truthy(s.met_piers_weller)) {
          c.push("Piers Weller's plough hooked an old iron helmet and a cracked bronze bell beside the west thorn hedge; after dark, a figure in rusted mail stood up out of the ditch.");
        }
        if (truthy(s.fm_bell_clue_bell)) {
          c.push("The cracked bronze bell carries the closed-doorway mark of Veyra the Dawn-Warden, buried to hold a hasty war grave quiet. Inside the helmet rim is a Meridian three-headed hawk and the scratched name E. Crowe, 4th.");
        }
        if (truthy(s.fm_bell_clue_orders)) {
          c.push("Aubrey Fenn's thirty-year-old parish roll marks that corner as the Pikeman's Bank, where a wounded Meridian corporal held the west hedge during the Broken Crown War waiting on a relief cart that never returned.");
        }
        if (truthy(s.fm_bell_clue_ione)) {
          c.push("Ione Brackett warned that old war dead do not yield to threats; hard strikes, fire, radiant light, or blessed water stop what ordinary steel leaves twitching.");
        }
        if (truthy(s.fm_bell_clue_tube)) {
          c.push("A brass dispatch tube under the hedge roots holds a faded Meridian order: Corporal Edmon Crowe, Fourth Banner, to hold the west hedge line until properly relieved.");
        }
        if (truthy(s.fm_bell_prep_ground)) {
          c.push("A dry root bank along the hawthorn hedge gives solid footing and cover clear of the muddy bean furrows.");
        }
        return c;
      },
      active: function (s) {
        var st = Number(s.fm_bell_stage) || 0;
        return st >= 1 && st < 5;
      }
    },
```

---

## 8. `web/mygame/lorebook-langston.js` Entries

### New People Entry: `piers_weller`
*(Also add `"piers_weller"` to `fallowmere`'s `see` array.)*

```javascript
    {
      id: "piers_weller", category: "people", title: "Piers Weller",
      sub: "Ploughman of Fallowmere's western strips",
      role: "Ploughman, Fallowmere",
      tags: ["Fallowmere"],
      aliases: ["Piers", "Weller", "ploughman", "bean strip"],
      link: ["Piers Weller", "Piers"],
      unlock: "met_piers_weller",
      body: function (s) {
        var out = [
          "A plainspoken human ploughman in his mid-thirties who works the western bean strips outside [[fallowmere|Fallowmere]]. He has weathered skin, short sandy hair, coarse jaw stubble, and pale, tired eyes under sandy brows, wearing a heavy coarse wool work tunic over an undyed linen shirt.",
          "While turning the far corner by the hawthorn hedge, his ploughshare hooked a rusted Meridian helmet and a cracked bronze grave bell, waking a dead soldier in the ditch after dark."
        ];
        if (s.fm_bell_ending === "relieved" || s.fm_bell_ending === "consecrated") {
          out.push("Once the dead soldier was laid back to rest, Piers went back to sowing the western bean strip, leaving two wide paces untouched beside the hawthorn corner.");
        } else if (s.fm_bell_ending === "slain") {
          out.push("After you put the dead soldier down in the mud, Piers hammered out a new ploughshare and returned to the western strip, steering his ox clear of the hedge stones.");
        } else if (s.fm_bell_ending === "fled_field") {
          out.push("With the western hedge still barred after sundown, he lost the season's sowing until militia spears rode out from Langston to clear the corner.");
        }
        return out;
      },
      see: ["fallowmere", "aubrey_fenn", "ione_brackett"]
    },
```

### Gated Aftermath Paragraph on `fallowmere`
*(Append inside `fallowmere`'s `body` function before `return out;`)*

```javascript
        if (truthy(s.fm_bell_finished)) {
          if (s.fm_bell_ending === "relieved") {
            out.push("At the western edge of the bean strips, a rusted spear now stands upright by the hawthorn corner where an old war dead was finally relieved from watch.");
          } else if (s.fm_bell_ending === "consecrated") {
            out.push("A newly marked corner stone now seals the hawthorn ditch at the western edge of the bean strips where an old soldier rose after dark.");
          } else if (s.fm_bell_ending === "slain") {
            out.push("After a dead soldier rose beside the western hawthorn hedge, you put the body down in the furrows so the bean strips could be ploughed again.");
          } else if (s.fm_bell_ending === "fled_field") {
            out.push("After an unburied dead soldier drove everyone off the western bean strip, [[aubrey_fenn|Aubrey Fenn]] had to hire militia spears out of Langston at a heavy cost to the village chest.");
          }
        }
```

---

## 9. Build & Verification Checklist

1. **Before Wiring Live:**
   * Verify `sell_gear` parameter signature in `web/mygame/scenes/equipment.txt` (`sell_gear <id>` vs `sell_gear <id> 1`) for `althea_phial` and `scroll_remove_curse`.
   * Verify `zombie`'s attack flavor lines in `web/mygame/scenes/combat_prose.txt` read cleanly with the Risen Soldier's intro.
   * **Done** — generated the Western Bean Strip pair and built it with `node tools/gen_ui_art.js --scenery`. Checked the planned scenery and sound states for the field by day, at dusk, at night and in combat, plus the Hall and inn.
   * Generate `portraits/piers_weller.webp` via `node tools/gen_portraits.js --sync` / `--ids piers_weller`.
2. **Build & Generate:**
   * Create `71_fallowmere_bell.txt` -> `node tools/build_startup.js`.
   * Create `Langston/fallowmere/bell_in_the_beans.txt` using the scenery setters in the draft and wire into `fallowmere.txt`, `village_heads_hall.txt`, `grey_gander.txt`, `notice_board.txt`, `character_progression.txt`, `compile.js`, `names-data.js`, `quest-data.js`, `lorebook-langston.js`, `dev_hub.txt`, and `QUESTS.md`.
   * Run `node tools/gen_city_data.js` if any menu steps shifted, and verify with `node tools/check_city_settlements.js`.
3. **Linters & Quicktest:**
   * `node tools/lint_all.js web/mygame/scenes/Langston/fallowmere/`
   * `node tools/quicktest_parallel.js --changed`
4. **Play Scripts (`tools/play_scripts/story/Langston/`, all `"refresh": true`, `"requireNoDeadSpace": true`):**
   * `fallowmere_bell_relieved.json` (board hook -> Aubrey + Piers + daylight tube -> wait to dusk -> relieve watch -> straight to Hall at dusk -> verify +40c, +1 `hall_jobs_gault`, Heroic Inspiration, `fm_bell_success = true`).
   * `fallowmere_bell_consecrated.json` (inn hook without Insignia -> inspect bell -> Religion pass or `althea_phial` -> green first -> knock at closed Hall -> verify +40c, `hall_jobs_gault` unchanged, `fm_bell_success = true`).
   * `fallowmere_bell_slain.json` (daylight ground scout -> stealth ambush 13 HP -> lethal zombie fight victory -> verify +40c, `fm_bell_success = true`).
   * `fallowmere_bell_fled.json` (direct fight -> flee -> report to Aubrey -> verify 0c, no Insignia credit, `fm_bell_success = false`, aftermath flags).
```

---

### Third-Pass Audit Summary (Everything Caught & Folded In Above)
* **Dead-space hazard fixed:** Removed the redundant `*gosub_scene calendar ensure_navigable_weather` from inside `fm_bell_watch_body`, because arriving at `fm_bell_strip` at dusk printed `[b]◈ THE WESTERN BEAN STRIP[/b]` + `*line_break` right before jumping into `fm_bell_watch_body` (calling `calendar.txt` after a `*line_break` triggers a dead-space failure). `fm_bell_strip` already calls `ensure_navigable_weather` before the heading.
* **Subtle rank leak fixed across Beat 4 & Lorebook:** Changed every un-gated `"dead corporal"` / `"Risen Corporal"` in `fm_bell_relieve`, `fm_bell_rite`, `fm_bell_use_*`, `fm_bell_stealth`, `fm_bell_fight`, and `piers_weller`'s Lorebook entry to `"dead soldier"` / `"Risen Soldier"` so players who never read Aubrey's map or the brass tube never hear the rank `"corporal"` out of nowhere.
* **Stats-replay stability & runtime 1-button menu fixed:** Replaced `*temp fm_just_signed` with persistent `fm_bell_aubrey_stamped` (so opening Stats on Aubrey's map page doesn't hide his final paragraph on replay), and added a clean closing auto-exit at the top of `fm_bell_piers_menu` once `fm_bell_stage > 0` and all of Piers's topics are used up.
* **Verified clean across every check:**
  * Zero duplicate `*temp` names, zero `*temp`s inside `*gosub` or looped menus.
  * Every operator pair parenthesized pairwise.
  * Max choice button length across all 28 buttons: **87 chars** (well under the 109-char wrap limit).
  * Zero em dashes, zero `"keep"` ownership phrasings, zero assumed weapon/clothing references, and every exit clears `scenery_subplace ""`.
  * At most one `advance_time` per page, with every roll executed before time advances and every `advance_time` covered by a neglect death check.

</details>
