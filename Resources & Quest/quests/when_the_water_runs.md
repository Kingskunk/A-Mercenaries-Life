# When the Water Runs — Full Scene & Wiring Draft

* **Follows:** *The Dry Lion* (`port_valen/MiddlewardQuest/dry_lion.txt`)
* **Board:** `Resources & Quest/boards/dry_lion.json` (`When the Water Runs · proposed player paths`)
* **Target Scene File:** `web/mygame/scenes/port_valen/MiddlewardQuest/when_the_water_runs.txt`
* **District:** Port Valen, Middle Ward (Conduit Square & covered porch off Locksmiths' Close)
* **Economy Anchor:** 20 years of unpaid city line-shares = **2 Gold Crowns (20 Silver Marks)** + Magistrates' Court fines; Keldmer's hush ceiling = **1 Gold Crown (10 Silver Marks)**; Bribe = **6 Silver Marks** (or **8 Silver Marks** if you overheard his 1-Gold-Crown limit); City Roll = **4 Silver Marks**; Quiet Settlement = **3 Silver Marks**; Failed = **0 coin**.

---

### 1. `web/mygame/scenes/startup_parts/24_district_tracking.txt`

Add beside the existing *Dry Lion* flags, then run `node tools/build_startup.js`:

```choicescript
*comment Dry Lion timestamp for When the Water Runs trigger
*create dry_lion_resolved_day 0

*comment When the Water Runs: Middle Ward follow-up closing The Dry Lion.
*create wwr_quest_stage "unstarted"
*comment   "unstarted" | "active" | "resolved"
*create wwr_resolution ""
*comment   "city_roll" | "quiet_settlement" | "bribe_taken" | "failed"
*create wwr_hook_seen false
*create wwr_leverage 0
*create wwr_prep_choice ""
*create wwr_prep_succeeded false
*create wwr_table_choice ""
*create wwr_table_succeeded false
*create wwr_tap_exposed false
*create wwr_keldmer_alert false
*create wwr_crowd_cold false
*create wwr_guard_hurt false
*create wwr_guards_beaten false
*create wwr_ward_perk false
*create wwr_marda_pasty_day 0
*create wwr_reward_claimed false
*create wwr_aftermath_heard false
*create wwr_marda_aftermath_heard false
*create wwr_merrin_aftermath_heard false
*create met_esmond_keldmer false
```

---

### 2. `web/mygame/scenes/port_valen/MiddlewardQuest/when_the_water_runs.txt`

```choicescript
*comment ====================================================================================
*comment WHEN THE WATER RUNS (Middle Ward follow-up closing The Dry Lion)
*comment Plan: Resources & Quest/quests/when_the_water_runs.md
*comment Board: Resources & Quest/boards/dry_lion.json
*comment
*comment Triggered from mw_conduit_square (port_valen/port_valen_middle_ward.txt) on Morning
*comment or Midday once The Dry Lion is resolved and the cooldown has elapsed:
*comment   - city_sealed / hidden_repaired: campaign_day >= dry_lion_resolved_day + 1
*comment   - failed: campaign_day > dry_lion_outage_until_day
*comment   - line_registered: campaign_day >= dry_lion_resolved_day + 3
*comment
*comment Stages (wwr_quest_stage):
*comment   "unstarted" | "active" | "resolved"
*comment
*comment Endings (wwr_resolution):
*comment   "city_roll" | "quiet_settlement" | "bribe_taken" | "failed"
*comment ====================================================================================

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 0: THE RED-WAX NOTICE (Conduit Square)
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label wwr_hook
*gosub_scene calendar ensure_navigable_weather
*set scenery_subplace "middle_ward_conduit_square"
*set wwr_hook_seen true
[b]◈ CONDUIT SQUARE[/b]
*line_break
A fresh notice stamped with thick red wax has been nailed to the corner timber by the alley mouth off Locksmiths' Close. Half a dozen tenants from the tenement court stand crowded in front of it, shoulders hunched and voices sharp.
*if (weather = "Rain")
  Rain darkens the top edge of the paper under the eaves, though the heavy black lettering still holds.
*elseif ((weather = "Snow") or (weather = "Sleet"))
  Cold grey sleet speckles the timber post around the sheet while the tenants stamp their boots on the wet flags.
*elseif (weather = "Fog")
  Damp harbor mist hangs low between the alley walls, clinging to the edges of the pinned sheet.

*if (dry_lion_resolution = "city_sealed")
  The notice declares the court's standpipe permanently closed by city order and affirms that monthly rents stand unchanged, water share included. A few paces back from the crowd, Tomas Saye stands beside the fountain curb with a folded city arrears notice tucked under his arm, watching the alley mouth with a tight jaw. Near the wall, Nadi Venn catches sight of you and looks straight through you without a word.

  "The landlord's rent-collector is setting up his table under the covered porch," Tomas says quietly as you step over. "My office pulled the old line books after we capped that tap. Twenty winters of unpaid city water shares on that building, two gold crowns in arrears, while he kept charging forty families for water inside their rent. I'm a water clerk, not a Watchman. I can't walk into a private rent collection and stop tenants from signing a waiver, and Nadi won't give me the time of day after I capped her pipe. If he gets their marks on a release, my office loses half its case."
*elseif (dry_lion_resolution = "hidden_repaired")
  The notice posts a new pipe-damage levy on every rented room in the court, citing the trench that was opened in Conduit Square and tacking the charge straight onto the regular water rent. Before you finish reading the last line, Nadi Venn slips out from the alley shadow and catches your sleeve, her copper eyes darting toward the fountain.

  "The landlord's rent-collector is setting up his table under the covered porch right now," she murmurs, keeping her voice low. "He heard the square was dug up over our branch and brought two hired guards and a stack of papers blaming the court for the cracked pipe. If we drag the city water clerk into the yard, he'll see the unlisted patch you made and cap us dry. If we sign his paper, he bleeds forty families for a pipe his employer stopped paying on twenty winters ago."
*elseif (dry_lion_resolution = "failed")
  The bronze lions pour clear water into the square again after the city crew rebuilt the street, though the damaged tenement branch beside the basin is capped with bolted iron. The red-wax notice bills every room in the court for the collapsed trench on top of the standing water rent. Across the square, Mother Marda sets down a flour sack by her doorway and jerks her chin toward the alley.

  "The landlord's rent-collector came down from the hill ten minutes ago with two hired guards," Marda calls quietly as you pass. "Setting up under the covered porch off the close to collect signatures and fines from people who haven't had a working tap since the trench went. Nadi's in there with the rest of them."
*else
  *comment line_registered
  *if (day_of_week = "Tideday")
    Tomas Saye is just rolling his line plan shut beside the alley mouth after the third-bell inspection, handing Nadi Venn a dated clerk's note stamped in blue ink. "Twenty winters of unpaid city line-shares on this building," Tomas tells her cleanly. "Two gold crowns in arrears, owed by the owner, not the rooms. Keep that paper dry."
  *else
    Nadi Venn stands by the notice with a folded clerk's note from Tomas's inspection gripped tight in one hand, blue city ink showing along the crease. "Tomas put it in writing," she says quietly as you walk up. "Twenty winters of unpaid city line-shares, two gold crowns owed by the landlord, not the rooms."

  The red-wax sheet nailed to the post ignores the inspection altogether, demanding every tenant sign a release accepting the closure of the tap before the ten-day emergency tag expires. "The landlord's rent-collector is already under the covered porch with two hired guards," Nadi says, tilting her chin down the alley. "He wants our marks on his book before the city clerk's notice reaches the Magistrates' Court."

*choice
  # Step into the dispute before the rent-collector opens his book.
    *if (wwr_quest_stage = "unstarted")
      *set wwr_quest_stage "active"
      *if (dry_lion_resolution = "line_registered")
        *set wwr_leverage 1
    *goto wwr_prep
  # Leave the court to settle with its landlord.
    You step back from the pinned notice and leave the tenants arguing under the eaves.

    *goto_scene port_valen/port_valen_middle_ward mw_conduit_square

*label wwr_return
*if (wwr_quest_stage = "active")
  *goto wwr_prep
*goto_scene port_valen/port_valen_middle_ward mw_conduit_square

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 1: ONE PREPARATION MOVE (~20 min)
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label wwr_prep
*set scenery_subplace "middle_ward_conduit_square"
*temp wwr_yard_dc 12
*if ((dry_lion_resolution = "city_sealed") or (dry_lion_resolution = "failed"))
  *set wwr_yard_dc 14
Down the narrow mouth of the alley, two heavy-shouldered hired guards in boiled leather are setting a folding oak table beneath the stone arch of the covered porch. A neat man in a slate wool coat is unbuckling a dispatch case beside an iron strongbox, taking his time before he rings his little brass handbell to call the tenants forward.

You have roughly twenty minutes before he opens the rent book. Enough time for one move, not two.

*choice
  # Pull the city arrears roll with Tomas. [~20 min]@{show_stat_hints  [@{dry_lion_clerk_favor Adv, |}Invest / Pers DC 12]|}
    *goto wwr_prep_city
  # Gather old receipts and ward witnesses. [~20 min]@{show_stat_hints  [@{dry_lion_yard_favor Adv, |}Persuasion DC ${wwr_yard_dc}]|}
    *goto wwr_prep_yard
  # Slip onto the stair landing and eavesdrop on his setup. [~20 min]@{show_stat_hints  [Stealth / Percept / Insight DC 12]|}
    *goto wwr_prep_collector

*label wwr_prep_city
*set wwr_prep_choice "city"
*if (dry_lion_clerk_favor)
  *set advantage true
You walk quickly back to the fountain curb where Tomas Saye is sorting folders in his leather map case. "I need the exact arrears figure and the line-book citation before that rent-collector calls the first name," you tell him. "Not a summary. The numbers he cannot wave away."
*gosub_scene dice_engine roll_skill_check 12 "investigation" "" "persuasion" "" "" ""
*if (check_success)
  *if (not(wwr_prep_succeeded))
    *set wwr_prep_succeeded true
    *set wwr_leverage + 1
  Tomas flips through two bound sheaves of Second Terrace rolls and pulls a stamped ledger sheet from the back pocket. Between the two of you, you match the lot number, the last paid winter, and the Magistrates' lien rule: two gold crowns in unpaid city water shares, plus court penalties if the owner contests it. He copies the lot entry and signs the bottom edge with his grease pencil.
  *if (dry_lion_resolution = "hidden_repaired")
    *set wwr_tap_exposed true

    As he hands you the sheet, his eyes narrow on the wet flagstones trailing out of the alley mouth. "Wait," Tomas says quietly, tapping the damp stone with his boot heel. "I didn't issue a permit for that yard branch. Someone patched that sleeve under my nose. Put that on the table and my office will have to list the pipe properly, one way or the other."
*else
  Tomas digs through his case, pulling out three mismatched terrace rolls from the wrong ward before realizing the older water-share ledger is still locked in the Civic Heights clerk's chest. By the time you finish checking the loose sheets, twenty minutes are gone and you have nothing stamped to put on the rent-collector's table.
  *if (dry_lion_resolution = "hidden_repaired")
    *set wwr_tap_exposed true

    Worse, your questions about the court's old lot number catch Tomas's eye. He follows the wet drag of bucket water back toward the alley mouth, his expression hardening. "That yard is still drawing off the main," he mutters. "When this is over, I'm inspecting that sleeve myself."
*set hours_to_pass 0
*set minutes_to_pass 20
*set time_advance_call_id "wwr_prep_city"
*gosub_scene calendar advance_time
*page_break Walk to the covered porch…
*goto wwr_porch

*label wwr_prep_yard
*set wwr_prep_choice "yard"
*temp wwr_yard_dc 12
*if ((dry_lion_resolution = "city_sealed") or (dry_lion_resolution = "failed"))
  *set wwr_yard_dc 14
*if (dry_lion_yard_favor)
  *set advantage true
You duck into the narrow stairways around the court, knocking on half-shut doors and speaking low to the tenants leaning over the wooden rail. "Don't go down there empty-handed," you tell them. "Bring every monthly rent receipt that lists a water share, and bring neighbors from the square who will stand in the arch and watch him read them."
*gosub_scene dice_engine roll_skill_check wwr_yard_dc "persuasion" "" "" "" "" ""
*if (check_success)
  *if (not(wwr_prep_succeeded))
    *set wwr_prep_succeeded true
    *set wwr_leverage + 1
  One by one, tin boxes and folded kerchiefs come down from high shelves. Within fifteen minutes Nadi is holding a tied bundle of browned monthly receipts going back twelve winters, every single one bearing the same ink tally for the court's water share. Out at the alley mouth, Mother Marda wipes flour from her forearms and plants herself square in the arch, with Merrin standing silent beside her in her bathhouse apron. Forty families have witnesses now.
*else
  *set wwr_crowd_cold true
  A few doors crack open an inch and shut again. A weaver's wife shakes her head from the landing. "Last time a tenant waved old paper at the landlord's collector, his hired men threw the man's loom into the cobbles," she says flatly. Nadi keeps her own thin packet tucked inside her shawl, and the rest of the court hangs back in the shadows of the stairs.
*set hours_to_pass 0
*set minutes_to_pass 20
*set time_advance_call_id "wwr_prep_yard"
*gosub_scene calendar advance_time
*page_break Walk to the covered porch…
*goto wwr_porch

*label wwr_prep_collector
*set wwr_prep_choice "collector"
You slip quietly up the shadowed timber stair that overlooks the covered porch from behind a stack of laundry baskets, timing your steps to the clatter of a grain wagon in Conduit Square. Below you, the rent-collector unlocks his iron strongbox to check the coin rolls inside while briefing the older of his two hired guards in a low, clipped voice.
*gosub_scene dice_engine roll_skill_check 12 "stealth" "" "perception" "" "insight" ""
*if (check_success)
  *if (not(wwr_prep_succeeded))
    *set wwr_prep_succeeded true
    *set wwr_leverage + 1
  You catch every word clearly through the stair slats. The rent-collector taps a separate dark-paper pouch inside the strongbox: ten silver marks, one full gold crown, held back on his employer's strict order to buy quiet signatures or settle the pipe quietly if anyone threatens to drag the building before the Magistrates' Court. "Not a copper more," he tells the guard, relocking the lid. Now you know his exact ceiling.
*else
  *set wwr_keldmer_alert true
  A dry stair tread creaks underfoot. The guard standing by the inner arch snaps his head up and spots your boots through the railing slats. "You on the stairs, down in the square where I can see you," he barks, hand dropping to his ash cudgel. Below him, the rent-collector snaps the strongbox shut and watches you descend with cool, narrow attention.
*set hours_to_pass 0
*set minutes_to_pass 20
*set time_advance_call_id "wwr_prep_collector"
*gosub_scene calendar advance_time
*page_break Walk to the covered porch…
*goto wwr_porch

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 2: THE COVERED PORCH (~20 min)
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label wwr_porch
*set scenery_subplace "middle_ward_close"
*gosub_scene dungeon dg_spell_source "thaumaturgy" "Thaumaturgy" 0 "cantrip"
*temp wwr_can_th dg_ss_can
*temp wwr_tag_th dg_ss_tag
*gosub_scene dungeon dg_spell_source "minor_illusion" "Minor Illusion" 0 "cantrip"
*temp wwr_can_mi dg_ss_can
*temp wwr_tag_mi dg_ss_tag
*gosub_scene dungeon dg_spell_source "charm_person" "Charm Person" 0 "spell"
*temp wwr_can_cp dg_ss_can
*temp wwr_tag_cp dg_ss_tag
[b]◈ COVERED PORCH: LOCKSMITHS' CLOSE[/b]
*line_break
The vaulted stone porch off Locksmiths' Close shelters a wide dry flagstone landing between the alley mouth and the tenement stairs.
*if (weather = "Rain")
  Rain drums steadily on the slate eaves beyond the arch, throwing a curtain of grey runoff across the cobbles outside.
*elseif ((weather = "Snow") or (weather = "Sleet"))
  Cold wind rattles the alley shutters beyond the stone arch, leaving the sheltered porch smelling of damp wool and wet mortar.

Behind the folding oak table sits a neat, grey-templed man in his mid-forties wearing a slate wool coat with polished brass buttons, ink-stained linen cuffs, and an iron-bound rent ledger spread open beside a latched strongbox. Two heavy-shouldered hired guards in boiled leather flank the table, ash cudgels looped at their belts.

The man rings a small brass handbell once, cuts the ring dead with his thumb, and looks up over his spectacles.
*if (not(met_esmond_keldmer))
  *set met_esmond_keldmer true
  "Esmond Keldmer, rent-collector for the landlord," he says in a clipped, unhurried voice. "Tenants of the north court will step forward by room number, sign the water-service release, and settle the repair assessment. The city does not pay for private pipes, and neither does my employer."
*else
  "Tenants of the north court will step forward by room number," Esmond Keldmer says in his clipped, unhurried voice. "Sign the water-service release and settle the repair assessment."

*if (wwr_keldmer_alert)
  His gaze flicks straight to you at the edge of the crowd, cool and measuring, and one of the hired guards shifts a half-step closer to the table corner.

He dips his nib and taps the top line of a fresh parchment sheet. "Room four. Venn. Step up and make your mark."

Nadi Venn steps forward with her child clinging to her skirt, jaw set tight. Before her fingers touch the pen, you have one clear opening to break Keldmer's footing at the table.

*choice
  # Audit Room Four's ledger line beside Nadi's receipts. [~20 min]@{show_stat_hints  [@{((wwr_prep_choice = "yard") and (wwr_prep_succeeded)) Adv, |}Investigation DC 12]|}
    *goto wwr_table_audit
  # Catch the wording trap in Keldmer's release. [~20 min]@{show_stat_hints  [@{wwr_keldmer_alert Disadv, |}Insight DC 12]|}
    *goto wwr_table_waiver
  # Stand down the hired guards crowding Nadi back. [~20 min]@{show_stat_hints  [Athletics / Intimidation DC 12]|}
    *goto wwr_table_block
  *if (wwr_can_th)
    # [Thaumaturgy] Carry the ledger figures across the court. [~20 min]@{show_stat_hints  [Arcana DC 11]|}
      *goto wwr_table_thaumaturgy
  *if ((not(wwr_can_th)) and (wwr_can_mi))
    # [Minor Illusion] Project the unpaid tally over the table. [~20 min]@{show_stat_hints  [Arcana DC 11]|}
      *goto wwr_table_illusion
  *if (((not(wwr_can_th)) and (not(wwr_can_mi))) and (wwr_can_cp))
    # [Charm Person] Soften Keldmer into naming his limit. [${wwr_tag_cp}, ~20 min]@{show_stat_hints  [Arcana DC 10]|}
      *goto wwr_table_charm

*label wwr_table_audit
*set wwr_table_choice "audit"
*if ((wwr_prep_choice = "yard") and (wwr_prep_succeeded))
  *set advantage true
You step up beside Nadi as her witness while Keldmer turns the open rent book toward her for Room Four's mark. "Hold the pen," you tell her, pointing cleanly at the ink column beside her name without touching his book. "If the landlord stopped paying the city twenty winters ago, explain why the third column on the very line you want her to sign still bills two copper a month for conduit upkeep."
*gosub_scene dice_engine roll_skill_check 12 "investigation" "" "" "" "" ""
*if (check_success)
  *if (not(wwr_table_succeeded))
    *set wwr_table_succeeded true
    *set wwr_leverage + 1
  Your finger tracks straight down the repeated marginal mark running through every room on the open leaf, matching the ink tallies on Nadi's browned monthly receipts. Keldmer's hand twitches toward the page corner to turn it, too late. A murmur ripples through the tenants packed under the arch as they crane to see their own room numbers lined up under the water charge. Keldmer pulls his spectacles down an inch and stares at you in flat silence.
*else
  *set wwr_keldmer_alert true
  Keldmer turns the thick page with a crisp snap before you can match the room lines, laying his brass ruler across a dense block of annual maintenance clauses. "General building upkeep, written into every lease since the last reign," he says smoothly, closing the flap on the old tally. "Do not interrupt my accounts if you cannot read them." A few tenants at the back glance down at their boots.
*goto wwr_porch_done

*label wwr_table_waiver
*set wwr_table_choice "waiver"
*if (wwr_keldmer_alert)
  *set disadvantage true
You lean over the parchment Keldmer has slid toward Nadi, tracking the cramped legal script beneath the bold heading before she can dip the nib. "Read the bottom paragraph aloud, Keldmer," you say quietly. "The part beneath the ink line."
*gosub_scene dice_engine roll_skill_check 12 "insight" "" "" "" "" ""
*if (check_success)
  *if (not(wwr_table_succeeded))
    *set wwr_table_succeeded true
    *set wwr_leverage + 1
  You catch the trap buried in three mild-looking words: [i]"settled in full, waiving prior claims and acknowledging unauthorized modification of the branch."[/i] You read the clause aloud so every person under the stone porch hears it clearly. "Sign that and you hand him a confession to show the Magistrates, and forgive twenty years of water rent in the same stroke." Nadi pulls her hand back from the pen as if the ink were hot iron, and an angry rumble rolls across the landing.
*else
  Keldmer slides his thumb neatly over the dense clerk's script and recites a bland summary of standard tenancy terms, talking smoothly over your half-caught phrases until the crowd looks unsure whether you actually spotted a trap or are only guessing at big words. Nadi hesitates, glancing between you and the pen.
*goto wwr_porch_done

*label wwr_table_block
*set wwr_table_choice "block"
When Nadi hesitates over the pen, the taller hired guard steps in hard behind her shoulder, crowding her child against the table edge with a heavy hand on his cudgel. You step straight into the gap between the guard and the woman, planting your feet on the dry flags. "Back off the table," you tell him evenly. "She signs nothing with a stick at her ribs."
*gosub_scene dice_engine roll_skill_check 12 "athletics" "" "intimidation" "" "" ""
*if (check_success)
  *if (not(wwr_table_succeeded))
    *set wwr_table_succeeded true
    *set wwr_leverage + 1
  You hold your ground without giving an inch, locking eyes with the guard until his jaw works and his hand eases off the ash grip. Behind you, the tenants under the arch stop edging toward the stairs and press forward instead, filling the landing shoulder to shoulder. Keldmer taps his pen once against the inkwell, realizing his hired muscle will not clear this porch quietly.
*else
  *set wwr_keldmer_alert true
  *if (not(wwr_guard_hurt))
    *set wwr_guard_hurt true
    *if (hp_current > 3)
      *set hp_current - 3
    *else
      *set hp_current 1
  The guard drops his shoulder and drives you hard back into the brick jamb of the archway. Stone cracks against your ribs, knocking the wind out of your lungs as you catch yourself on the mortar. The tenants flinch back a pace, and Keldmer does not even blink as he resets his inkpot. "Keep your hands clear of my men," he says coldly.

  [b][-3 HP][/b]

  *choice
    # Throw hands with Keldmer's hired guards under the arch. [Nonlethal Brawl]
      *goto wwr_porch_brawl
    # Catch your breath and stay out of their reach.
      *goto wwr_porch_done

*label wwr_porch_brawl
*set scenery_combat_place "middle_ward_close"
*set combat_player_can_die false
*set combat_is_nonlethal true
*set combat_open_sky false
*set combat_no_morale false
*set combat_terrain_layout "fixed"
*set combat_terrain1_type "cover"
*set combat_terrain1_position 0
*set combat_terrain2_type "difficult_terrain"
*set combat_terrain2_position 1
*set combat_terrain3_type "cover"
*set combat_terrain3_position 2
*set combat_lib_1 "swordsman"
*set combat_enemy_name_override "Hired Guard"
*set combat_enemy_epithet_override "the first guard"
*set combat_enemy_hp_override 12
*set combat_enemy_ac_override 12
*set combat_enemy_atk_override 3
*set combat_enemy_range 1
*set combat_lib_2 "swordsman"
*set combat_enemy2_name_override "Second Guard"
*set combat_enemy2_epithet_override "the second guard"
*set combat_enemy2_hp_override 12
*set combat_enemy2_ac_override 12
*set combat_enemy2_atk_override 3
*set combat_enemy2_range 2
*set combat_lib_3 ""
*gosub_scene combat fight_library
*set scenery_combat_place ""
*set scenery_subplace "middle_ward_close"
*if (combat_outcome = "victory")
  *set wwr_guards_beaten true
  *if (not(wwr_table_succeeded))
    *set wwr_table_succeeded true
    *set wwr_leverage + 1
  The first guard hits the dry flags hard beside the folding table, dropping his ash cudgel; the second staggers back against the alley wall with a split lip and raises both hands. Keldmer's pen freezes over his inkwell, the cool composure gone from his eyes. Nobody under the arch moves to help him.
*else
  The two guards pin your arms and shove you hard across the flagstones before a Watch whistle shrills two streets over and makes them step back. You haul yourself upright, bruised and breathless, while Keldmer straightens his cuffs and taps the inkpot.
*goto wwr_porch_done

*label wwr_table_thaumaturgy
*set wwr_table_choice "arcane"
*gosub_scene dungeon dg_spell_source "thaumaturgy" "Thaumaturgy" 0 "cantrip"
*gosub_scene dungeon dg_spell_cast "thaumaturgy"
You step to the center of the stone arch and speak the sharp, ringing syllables of Thaumaturgy, letting the cantrip catch your voice and throw it hard against the vaulted ceiling.
*gosub_scene dice_engine roll_skill_check 11 "arcana" "" "" "" "" ""
*if (check_success)
  *if (not(wwr_table_succeeded))
    *set wwr_table_succeeded true
    *set wwr_leverage + 1
  Your voice booms cleanly across the porch and out into Locksmiths' Close, crisp enough to draw heads to every open shutter above the alley: twenty winters of collected water rent, zero paid to the city roll, and a release sheet trying to make the tenants swallow the debt. Keldmer's pen freezes over the parchment as half the street turns to stare into the arch.
*else
  The resonance catches awkwardly under the low stone vault, breaking into a muddled echo that rattles the lanterns without carrying the words cleanly. Keldmer waits for the sound to die, then dryly turns back to Nadi. "Street tricks do not settle an account."
*goto wwr_porch_done

*label wwr_table_illusion
*set wwr_table_choice "arcane"
*gosub_scene dungeon dg_spell_source "minor_illusion" "Minor Illusion" 0 "cantrip"
*gosub_scene dungeon dg_spell_cast "minor_illusion"
With a flick of your fingers beneath your cloak, you weave Minor Illusion over the open rent ledger, raising a stark phantom of Keldmer's own water-share column in clear black ink hanging a span above the table.
*gosub_scene dice_engine roll_skill_check 11 "arcana" "" "" "" "" ""
*if (check_success)
  *if (not(wwr_table_succeeded))
    *set wwr_table_succeeded true
    *set wwr_leverage + 1
  Every tenant under the porch can read the neat rows of copper tallies floating above the strongbox, twenty winters stacked plain in the air. The crowd erupts into angry murmurs, and both hired guards step back a half-pace from the shimmer while Keldmer's knuckles whiten on his brass ruler.
*else
  The phantom figures waver and smear in the draught from the alley mouth, blurring into unreadable dark streaks before vanishing. Keldmer does not look up from his nib. "If you are finished waving smoke over my ledger, we have rooms to settle."
*goto wwr_porch_done

*label wwr_table_charm
*set wwr_table_choice "arcane"
*gosub_scene dungeon dg_spell_source "charm_person" "Charm Person" 0 "spell"
*gosub_scene dungeon dg_spell_cast "charm_person"
You lean close across the corner of the table, catching Keldmer's eye over his spectacles and weaving the quiet cadence of Charm Person beneath a calm, reasonable tone.
*gosub_scene dice_engine roll_skill_check 10 "arcana" "" "" "" "" ""
*if (check_success)
  *if (not(wwr_table_succeeded))
    *set wwr_table_succeeded true
    *set wwr_leverage + 1
  The tight line around Keldmer's mouth eases. He sets his pen in the groove of the inkwell and leans across the corner of the table, speaking low to you as if to a colleague from the counting house. "Look, between us, my instructions are simply to keep this lot off the Magistrates' docket. I have authority to settle up to a gold crown if the yard stays quiet." He blinks a beat later as Nadi, standing right at your elbow, catches every word.
*else
  *set wwr_keldmer_alert true
  Keldmer's eyes sharpen behind his lenses, and he draws back an inch from the table edge, tapping the iron lid of his strongbox. "Careful with your whispers, friend," he says flatly, nodding once to his guards. "I have dealt with hedge-mages at the customs wharf before. Try that again and my men clear the porch."
*goto wwr_porch_done

*label wwr_porch_done
*set hours_to_pass 0
*set minutes_to_pass 20
*set time_advance_call_id "wwr_porch_1"
*gosub_scene calendar advance_time
*page_break Press Keldmer for terms…
*goto wwr_climax

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 3: THE SETTLEMENT (~15 min)
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label wwr_climax
*set scenery_subplace "middle_ward_close"
*temp wwr_climax_dc 16
*if (wwr_leverage >= 2)
  *set wwr_climax_dc 10
*elseif (wwr_leverage = 1)
  *set wwr_climax_dc 13
The murmuring under the stone porch drops to a taut hush. Nadi stands with her pen untouched, the crowd watching your face and Keldmer's in turn.

*if (wwr_leverage >= 1)
  Esmond Keldmer closes his spectacles slowly and lays them across the open ledger. He studies you for three quiet seconds, weighing the two-gold-crown Magistrates' lien against the strongbox beside his elbow.

  "Step to the corner of the table," he says softly, low enough that the crowd behind Nadi cannot catch the words. His fingers unlatch the iron box a thumb's width, showing a neat stack of bright silver marks wrapped in dark paper. "Six silver marks, paid right now. You sign the witness line stating the court ran an unauthorized tap without the owner's knowledge, and you walk out to Conduit Square. No Magistrates, no trench bill on your head, and six marks heavier in your purse."
*else
  Esmond Keldmer does not offer a coin or a concession. He sees no proof strong enough to drag his employer into Magistrates' Court, and he knows it. He taps the pen twice beside Nadi's name on the release sheet.

  "We have wasted twenty minutes," Keldmer says briskly. "Either you have something that will stand up before a Magistrate, or Room Four signs the release and pays the levy."

*temp wwr_can_squeeze false
*if ((wwr_prep_choice = "collector") and (wwr_prep_succeeded))
  *set wwr_can_squeeze true
*temp wwr_city_adv ((wwr_prep_choice = "city") and (wwr_prep_succeeded))
*temp wwr_truce_adv ((wwr_prep_choice = "collector") and (wwr_prep_succeeded))
*choice
  # Force Keldmer to put the yard onto the city roll. [~15 min]@{show_stat_hints  [@{wwr_city_adv Adv, |}Pers / Invest / Intim DC ${wwr_climax_dc}]|}
    *goto wwr_climax_roll
  *if (not(wwr_tap_exposed))
    # Broker a quiet repair and permanent rent credit. [~15 min]@{show_stat_hints  [@{wwr_truce_adv Adv, |}Pers / Insight / Intim DC ${wwr_climax_dc}]|}
      *goto wwr_climax_truce
  *if ((wwr_leverage >= 1) and (wwr_can_squeeze))
    # Squeeze Keldmer for eight silver marks and sign his paper. [~15 min]@{show_stat_hints  [8 Silver Marks]|}
      *goto wwr_climax_bribe_squeeze
  *if (wwr_leverage >= 1)
    # Take Keldmer's six silver marks and sign his paper. [~15 min]@{show_stat_hints  [6 Silver Marks]|}
      *goto wwr_climax_bribe
  *if (wwr_leverage = 0)
    # Back out and let the court settle on Keldmer's terms. [~15 min]
      *goto wwr_climax_walkout

*label wwr_climax_roll
*if ((wwr_prep_choice = "city") and (wwr_prep_succeeded))
  *set advantage true
"Keep your silver in the box," you tell Keldmer, loud enough for the entire porch to hear. "The city roll shows twenty winters of unpaid line-shares on this lot. Either you sign the arrears bond today and put the court's standpipe back on the public register, or Tomas Saye files the lien at Civic Heights before the bell."
*gosub_scene dice_engine roll_skill_check wwr_climax_dc "persuasion" "" "investigation" "" "intimidation" ""
*set hours_to_pass 0
*set minutes_to_pass 15
*set time_advance_call_id "wwr_climax_1"
*gosub_scene calendar advance_time
*if (check_success)
  *goto wwr_end_roll
*else
  *goto wwr_end_failed

*label wwr_climax_truce
*if ((wwr_prep_choice = "collector") and (wwr_prep_succeeded))
  *set advantage true
"You do not want this lot read out in Magistrates' Court, and the court does not want forty families waiting on a city dig," you tell Keldmer evenly. "Take the hush money out of that strongbox, fund a proper collar and line repair, and write a permanent water-credit into the rent book so nobody pays twice again. Everybody walks away clean."
*gosub_scene dice_engine roll_skill_check wwr_climax_dc "persuasion" "" "insight" "" "intimidation" ""
*set hours_to_pass 0
*set minutes_to_pass 15
*set time_advance_call_id "wwr_climax_1"
*gosub_scene calendar advance_time
*if (check_success)
  *goto wwr_end_truce
*else
  *goto wwr_end_failed

*label wwr_climax_bribe_squeeze
"I heard you counting ten silver marks into that reserve pouch on the stair," you murmur across the strongbox lid, low enough that nobody behind Nadi catches it. "Eight silver marks, or I read your employer's ceiling aloud to the porch."

Keldmer's jaw works once. Without another word, he slips two extra silver marks beside the paper-wrapped roll and slides eight across the dark wood. You sign your name neatly on the witness line while Nadi stares at the wet ink in silence, then pulls her child close and steps back into the stairs.
*set hours_to_pass 0
*set minutes_to_pass 15
*set time_advance_call_id "wwr_climax_1"
*gosub_scene calendar advance_time
*goto wwr_end_bribe

*label wwr_climax_bribe
You lean forward, take the pen from the groove beside the inkwell, and sign your name neatly on the witness line at the foot of Keldmer's statement. Keldmer slides the paper-wrapped roll of six silver marks across the dark wood without a change of expression.

"Sensible," he murmurs, blotting the ink before turning the page toward Nadi.

At your elbow, Nadi Venn stares at the wet signature, then at the silver slipping into your palm. She says nothing. She simply pulls her child close to her hip and steps back into the shadows of the stairs.
*set hours_to_pass 0
*set minutes_to_pass 15
*set time_advance_call_id "wwr_climax_1"
*gosub_scene calendar advance_time
*goto wwr_end_bribe

*label wwr_climax_walkout
You look from Keldmer's cool stare to the two hired guards waiting beside the table, then step back from the ledger without another word.
*set hours_to_pass 0
*set minutes_to_pass 15
*set time_advance_call_id "wwr_climax_1"
*gosub_scene calendar advance_time
*goto wwr_end_failed

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment RESOLUTIONS (4 Permanent Endings)
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label wwr_end_roll
*set scenery_subplace "middle_ward_close"
Keldmer's jaw sets for a long moment.
*if (((dry_lion_resolution = "city_sealed") or (dry_lion_resolution = "line_registered")) or (wwr_prep_choice = "city"))
  He glances past you toward the alley mouth, where Tomas Saye stands waiting with his rolled line plan and a city seal ready in his palm, then down at the forty tenants watching every move of his pen.
*else
  He looks out at the forty tenants packed under the arch, then at Mother Marda already sending her bakehouse boy across Conduit Square to fetch the Second Terrace water clerk from the fountain curb. Within minutes Tomas Saye steps under the porch with his rolled line plan and a city seal ready in his palm.

"Very well," Keldmer says flatly. He unlocks the iron strongbox, counts out the arrears bond onto the corner of the table, and draws a fresh registration sheet from his dispatch case. With clipped, angry strokes he enters the court's standpipe onto the Second Terrace public roll and countersigns the bond beneath Tomas's wax.

Tomas checks the lot number twice, nods once, and presses the square brass city tag into Nadi's hand to be bolted onto the yard standpipe. "Listed and bonded," Tomas tells the porch cleanly. "No private landlord can cap that branch again without an order from the Water Commissioners."

A rough cheer breaks out under the stone arch. While Keldmer snaps his strongbox shut and marches out past the fountain with his hired guards at his heels, Tomas counts four silver marks from the district maintenance purse into your palm. "Four silver marks for bringing a twenty-year defaulter onto the book without a single paving stone pried up," he says with a brief, tired smile. "The Second Terrace owes you one."
*if (not(wwr_reward_claimed))
  *set wwr_reward_claimed true
  *set currency_add_amount 40
  *gosub_scene economy currency_add
*set wwr_quest_stage "resolved"
*set wwr_resolution "city_roll"
*set wwr_ward_perk true
*set dry_lion_marda_favor true
*set dry_lion_merrin_favor true
*set dry_lion_clerk_favor true
*set dry_lion_yard_favor true
*gosub_scene calendar update_hub_condition

[b][Reward: 4 Silver Marks | Yard Standpipe Registered | Middle Ward Favor][/b]
*page_break Return to Conduit Square…
*goto_scene port_valen/port_valen_middle_ward mw_conduit_square

*label wwr_end_truce
*set scenery_subplace "middle_ward_close"
Keldmer studies the open rent ledger for a long beat, running a thumb along the brass clasp of his strongbox. He does the arithmetic in his head faster than anyone on the porch: a Magistrates' lien costs two gold crowns and drags his employer's name through Civic Heights; a quiet settlement and a rent-book credit comes well under his one-gold-crown limit.

*if ((dry_lion_resolution = "city_sealed") or (dry_lion_resolution = "failed"))
  "No Magistrates' docket, and no lien on the landlord," Keldmer says tightly. "I pay the reconnection fee at the Water Commissioners' desk out of my box, hire a pipe-fitter to seat a proper bronze collar on the branch, and enter a permanent water-credit line for every room in the north court. Your witnesses sign that the account is settled."
*else
  "No city clerks in the yard, and no lien on the landlord," Keldmer says tightly. "I pay a pipe-fitter out of my box to seat a proper bronze collar on the branch, and I enter a permanent water-credit line for every room in the north court. Your witnesses sign that the account is settled."

Nadi reads every single word of the new ledger entry aloud while Mother Marda leans over her shoulder to verify the ink. When the dry wax hits the page, Keldmer snaps his strongbox shut and leaves under the arch with his guards without looking back.

Before you reach the alley mouth, Nadi catches up with you, pressing three worn silver marks into your palm alongside a nod from Marda and Merrin. "From the court, the bakehouse, and the baths," Nadi says quietly, slipping the countersigned credit slip into her shawl. "Our water runs, our rent drops back where it belongs, and nobody has to look over their shoulder for hired muscle. Thank you, ${name}."
*if (not(wwr_reward_claimed))
  *set wwr_reward_claimed true
  *set currency_add_amount 30
  *gosub_scene economy currency_add
*set wwr_quest_stage "resolved"
*set wwr_resolution "quiet_settlement"
*set wwr_ward_perk true
*set dry_lion_marda_favor true
*set dry_lion_merrin_favor true
*set dry_lion_yard_favor true
*gosub_scene calendar update_hub_condition

[b][Reward: 3 Silver Marks | Quiet Settlement | Middle Ward Favor][/b]
*page_break Return to Conduit Square…
*goto_scene port_valen/port_valen_middle_ward mw_conduit_square

*label wwr_end_bribe
*set scenery_subplace "middle_ward_close"
*temp wwr_bribe_pay 60
*temp wwr_bribe_label "6 Silver Marks"
*if ((wwr_prep_choice = "collector") and (wwr_prep_succeeded))
  *set wwr_bribe_pay 80
  *set wwr_bribe_label "8 Silver Marks"
With your signed witness line tucked safely inside his dispatch case, Esmond Keldmer snaps the iron-bound ledger shut and stands. The two hired guards fold the oak table in practiced silence while Keldmer pins a fresh copy of the closure order over the alley post.

"The landlord is cleared of any arrears claim," Keldmer says to the silent landing, adjusting his cuffs. "The yard tap remains closed, and rents stand as written. Good day."

He walks out into Conduit Square with his men behind him. Nobody under the covered porch speaks to you as you follow them out. Across the square, Mother Marda turns back to her oven hearth without meeting your eyes, and Merrin pulls her bathhouse curtain shut. The silver sits heavy and cold in your pocket.
*if (not(wwr_reward_claimed))
  *set wwr_reward_claimed true
  *set currency_add_amount wwr_bribe_pay
  *gosub_scene economy currency_add
*set wwr_quest_stage "resolved"
*set wwr_resolution "bribe_taken"
*set wwr_ward_perk false
*set dry_lion_marda_favor false
*set dry_lion_merrin_favor false
*set dry_lion_yard_favor false
*gosub_scene calendar update_hub_condition

[b][Reward: ${wwr_bribe_label} | Middle Ward Cools Toward You][/b]
*page_break Return to Conduit Square…
*goto_scene port_valen/port_valen_middle_ward mw_conduit_square

*label wwr_end_failed
*set scenery_subplace "middle_ward_close"
Esmond Keldmer does not raise his voice. He simply snaps the iron-bound ledger shut, locks the brass clasp on his strongbox, and nods once to his hired guards.

"Nothing here will hold before a Magistrate," Keldmer says coolly. "The landlord files a formal tampering notice with the ward clerk this afternoon. The yard tap stays capped for good, and monthly rents stand unchanged."

The guards shoulder the folding table and clear the arch ahead of him. Behind them, the porch empties in heavy silence. Nadi Venn gathers her child against her shoulder and climbs the narrow wooden stairs without looking back, leaving the red-wax notice still nailed to the timber post by the alley mouth.
*set wwr_quest_stage "resolved"
*set wwr_resolution "failed"
*set dry_lion_yard_favor false
*gosub_scene calendar update_hub_condition

[b][Outcome: Keldmer Walks Out | Yard Tap Lost][/b]
*page_break Return to Conduit Square…
*goto_scene port_valen/port_valen_middle_ward mw_conduit_square

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment DEV HUB RESET HELPER
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label dev_reset_when_the_water_runs
*set dry_lion_quest_stage "resolved"
*set dry_lion_hook_seen true
*set dry_lion_resolved_day (campaign_day - 3)
*set dry_lion_outage_until_day (campaign_day - 1)
*set met_tomas_saye true
*set met_nadi_venn true
*set wwr_quest_stage "unstarted"
*set wwr_resolution ""
*set wwr_hook_seen false
*set wwr_leverage 0
*set wwr_prep_choice ""
*set wwr_prep_succeeded false
*set wwr_table_choice ""
*set wwr_table_succeeded false
*set wwr_tap_exposed false
*set wwr_keldmer_alert false
*set wwr_crowd_cold false
*set wwr_guard_hurt false
*set wwr_guards_beaten false
*set wwr_ward_perk false
*set wwr_marda_pasty_day 0
*set wwr_reward_claimed false
*set wwr_aftermath_heard false
*set wwr_marda_aftermath_heard false
*set wwr_merrin_aftermath_heard false
*set met_esmond_keldmer false
*return
```

---

### 3. Prerequisite Fixes & Hub Wiring Patches

#### A. `web/mygame/scenes/port_valen/MiddlewardQuest/dry_lion.txt`

1. **In `dry_lion_offer` (lines 51–54):** ensure `met_tomas_saye` is set even when the player skipped option 3 (`dry_lion_clerk_intro`):
```choicescript
*label dry_lion_offer
*if (not(met_tomas_saye))
  *set met_tomas_saye true
  The surveyor taps his dull brass city badge. "Tomas Saye, water clerk for the Second Terrace," he says briefly.
```
2. **In all four resolution labels** (`dry_lion_city_sealed`, `dry_lion_hidden_repaired`, `dry_lion_registered`, `dry_lion_failed`), add right beside `*set dry_lion_quest_stage "resolved"`:
```choicescript
*set dry_lion_resolved_day campaign_day
```

#### B. `web/mygame/scenes/port_valen/port_valen_middle_ward.txt`

1. **In `mw_conduit_square` (lines 40–48):** update the returning fountain description to reflect post-outage `failed` and permanent `wwr_quest_stage = "resolved"` states:
```choicescript
*elseif (wwr_quest_stage = "resolved")
  *if (wwr_resolution = "city_roll")
    The fountain runs clear beneath its bronze lion heads, and a fresh brass city tag shines on the alley branch off Locksmiths' Close.
  *elseif (wwr_resolution = "quiet_settlement")
    The fountain runs clear beneath its bronze lion heads, and the alley off Locksmiths' Close hums with quiet morning buckets again.
  *else
    The fountain runs clear beneath its bronze lion heads; the old tenement branch by Locksmiths' Close sits sealed under bolted iron.
*elseif ((dry_lion_resolution = "failed") and (campaign_day <= dry_lion_outage_until_day))
  The fountain stands dry beneath its bronze lion heads, roped off while the city repair crew is awaited.
*elseif (dry_lion_resolution = "failed")
  The fountain runs clear again after the city crew rebuilt the street, though the damaged yard branch beside it sits capped with iron.
*elseif (dry_lion_resolution = "city_sealed")
  The fountain runs hard beneath its bronze lion heads; a clean keyed cap now sits on the old branch beside it.
*elseif (dry_lion_resolution = "hidden_repaired")
  The fountain runs clear, with fresh wedges and a neat new sleeve visible at the service opening.
*elseif (dry_lion_resolution = "line_registered")
  The fountain runs clear beside a temporary city seal tied to the service fence.
```

2. **In `mw_conduit_square` (just above `*choice`):** compute `wwr_eligible` and add the optional environmental tell + hub menu buttons (never a forced ambush):
```choicescript
*temp wwr_eligible false
*if (((dry_lion_quest_stage = "resolved") and (wwr_quest_stage = "unstarted")) and ((time_period = "Morning") or (time_period = "Midday")))
  *if (((dry_lion_resolution = "city_sealed") or (dry_lion_resolution = "hidden_repaired")) and (campaign_day >= (dry_lion_resolved_day + 1)))
    *set wwr_eligible true
  *elseif ((dry_lion_resolution = "failed") and (campaign_day > dry_lion_outage_until_day))
    *set wwr_eligible true
  *elseif ((dry_lion_resolution = "line_registered") and (campaign_day >= (dry_lion_resolved_day + 3)))
    *set wwr_eligible true

*if (wwr_eligible)
  By the alley mouth off Locksmiths' Close, a fresh red-wax notice has been nailed to the corner post, and a tight knot of tenants stands arguing in front of it.
```
Inside `mw_conduit_square`'s `*choice` block:
```choicescript
  *if (wwr_eligible)
    # Check the red-wax notice by the alley off Locksmiths' Close.
      *goto_scene port_valen/MiddlewardQuest/when_the_water_runs wwr_hook
  *if (wwr_quest_stage = "active")
    # Return to the rent dispute off Locksmiths' Close.
      *goto_scene port_valen/MiddlewardQuest/when_the_water_runs wwr_return
```

3. **In `mw_bakehouse` (lines 1910–1954):**
   * **Permanent Greyday perk (`wwr_ward_perk`):** When `wwr_ward_perk`, `day_of_week = "Greyday"`, and `not(wwr_marda_pasty_day = campaign_day)`, show `# [Free · Greyday] Accept a hot mutton-and-leek pasty on Mother Marda. [~15 min]` (`tavern_item_cost_copper 0`, stamps `wwr_marda_pasty_day campaign_day`, same `+1 Temp HP, +1 DEX for 4h` pasty buff).
   * Replace the repeating `dry_lion_marda_favor` reaction with a one-shot *When the Water Runs* aftermath when resolved:
```choicescript
    *if ((wwr_quest_stage = "resolved") and (not(wwr_marda_aftermath_heard)))
      # Ask Marda how the court off Locksmiths' Close is faring.
        *set wwr_marda_aftermath_heard true
        *if (wwr_resolution = "city_roll")
          Marda laughs once and wipes flour across her apron. "Brass tag on the pipe and a landlord's rent-collector sent uphill with his tail tucked. Best morning this square has seen all year."
        *elseif (wwr_resolution = "quiet_settlement")
          Marda nods toward the alley mouth. "Proper bronze collar on the branch and a credit line in the rent book. Quiet work, and it holds."
        *elseif (wwr_resolution = "bribe_taken")
          Marda does not look up from her dough trough. "The court carries pails from the public basin now. People remember who held the pen for the landlord."
        *else
          Marda sighs and shifts a loaf toward the back stones. "Keldmer capped them for good. Forty families hauling buckets up three flights of stairs, and the rent didn't drop a copper."
        *goto mw_bakehouse
    *elseif ((dry_lion_marda_favor) and (not(wwr_quest_stage = "resolved")))
      # Ask Marda how the water line is holding.
        *if (dry_lion_resolution = "hidden_repaired")
          Marda checks the oven kettle before she answers. "Still clear. The yard sends word if the flags soften, and I keep wedges by the back wall. That is better than waiting for a promise."
        *else
          Marda dusts her hands together. "Tomas put a date on that inspection. Dates can be missed, but a date on a city board is something a person can point at."
        *goto mw_bakehouse
```

4. **In `mw_baths_inside` (lines 3545–3605):**
   * **Permanent soak discount (`wwr_ward_perk`):** Compute `*temp mw_soak_cost 3` and `*if (wwr_ward_perk)` -> `*set mw_soak_cost 1` above `*choice`, and use `${mw_soak_cost}` in the soak button (`[1 Copper Bit]` instead of `[3 Copper Bits]`) and `currency_add_amount (0 - mw_soak_cost)`.
   * Fix the missing `*goto mw_baths_inside` indentation bug on `hidden_repaired` and add the one-shot *When the Water Runs* aftermath:
```choicescript
  *if ((wwr_quest_stage = "resolved") and (not(wwr_merrin_aftermath_heard)))
    # Ask Merrin how the alley dispute settled.
      *set wwr_merrin_aftermath_heard true
      *if (wwr_resolution = "city_roll")
        Merrin squares a warm towel stack with a crisp nod. "On the public roll at last. That landlord won't touch the branch again without the Council watching."
      *elseif (wwr_resolution = "quiet_settlement")
        Merrin glances toward the boiler arch. "New collar on the pipe and no hired guards on the cobbles. Cleaner than a court fight."
      *elseif (wwr_resolution = "bribe_taken")
        Merrin's face stays flat as slate. "The court lost its tap, and Keldmer left smiling. Take your soak if you're paying, and keep your voice down."
      *else
        Merrin folds a cloth tight. "Sealed for good. Nadi's folk haul from the fountain now, and the rent stayed right where it was."
      *goto mw_baths_inside
  *elseif ((dry_lion_merrin_favor) and (not(wwr_quest_stage = "resolved")))
    # Ask Merrin how the line is holding.
      *if (dry_lion_resolution = "hidden_repaired")
        Merrin glances toward the boiler room. "It holds because people who use it are watching it. That is more care than most pipes get."
      *else
        Merrin folds a towel into a tight square. "The city mark is still on the fence. If the clerk comes back, he will find us here."
      *goto mw_baths_inside
```

5. **In `mw_baths_gossip` (lines 3640–3680):**
   * Add priority rung `10` for `(wwr_quest_stage = "resolved") and (not(wwr_aftermath_heard))` right ahead of `dry_lion_aftermath_heard`.
   * Fix the `dry_lion_aftermath_heard` `else` (`failed`) line at line 3676 so it never says *"No bath until the city crew comes"* inside a working hot room:
```choicescript
  *elseif ((wwr_quest_stage = "resolved") and (not(wwr_aftermath_heard)))
    *set mw_gossip_pick 10
```
And in the output ladder:
```choicescript
*elseif (mw_gossip_pick = 10)
  *set wwr_aftermath_heard true
  *if (wwr_resolution = "city_roll")
    A low chuckle drifts through the steam. "A landlord's rent-collector paid two gold crowns in arrears bond down by Locksmiths' Close." "Good," another voice answers. "Twenty winters overdue."
  *elseif (wwr_resolution = "quiet_settlement")
    "Heard Keldmer bought a new pipe collar for the north court out of his own strongbox," someone murmurs. "Cheaper than a Magistrate's writ," another replies. "Still counts as a win."
  *elseif (wwr_resolution = "bribe_taken")
    "Somebody signed Keldmer's paper for six silver marks and left forty families carrying buckets," a voice says flatly. Nobody laughs. A wooden ladle clacks hard against a tub rim.
  *else
    "Keldmer walked out of Locksmiths' Close without dropping a copper," a washerwoman sighs. "The yard tap is capped for good, and the landlord didn't lose a night's sleep."
```
And replace line 3676:
```choicescript
  *else
    "Two days without hot water while the city crew dug the square," someone grumbles. "And the alley branch stayed capped when they laid the stones back down."
```

6. **In `count_finished_middle_ward` (lines 3735–3743):**
```choicescript
*if ((wwr_quest_stage = "resolved") and (not(wwr_resolution = "failed")))
  *set quests_finished + 1
```

---

### 4. `web/mygame/quest-data.js`

Add directly after `dry_lion`:

```javascript
    {
      id: "when_the_water_runs", title: "When the Water Runs", place: "Middle Ward",
      giver: function (s) {
        if (s.dry_lion_resolution === "city_sealed") return "Tomas Saye, Conduit Square";
        if (s.dry_lion_resolution === "failed") return "Mother Marda & Nadi Venn, Conduit Square";
        return "Nadi Venn, Locksmiths' Close";
      },
      goal: function (s) {
        if (s.wwr_prep_choice && !s.wwr_table_choice) {
          return "Confront rent-collector Esmond Keldmer at his table under the covered porch off Locksmiths' Close.";
        }
        return "Gather leverage in Conduit Square before the landlord's rent-collector opens his rent book under the covered porch.";
      },
      clues: function (s) {
        var c = [];
        if (s.dry_lion_resolution === "line_registered") {
          c.push("Tomas Saye's dated inspection note records twenty winters of unpaid city water shares (two gold crowns) owed by the landlord.");
        }
        if (s.wwr_prep_choice === "city" && truthy(s.wwr_prep_succeeded)) {
          c.push("Tomas pulled the stamped lot sheet confirming two gold crowns in city arrears and a Magistrates' lien.");
        } else if (s.wwr_prep_choice === "city") {
          c.push("The older water-share ledger was locked at Civic Heights, leaving you without a stamped arrears sheet.");
        }
        if (truthy(s.wwr_tap_exposed)) {
          c.push("Tomas noticed the yard is still drawing water off the main; a quiet off-the-books settlement is no longer possible.");
        }
        if (s.wwr_prep_choice === "yard" && truthy(s.wwr_prep_succeeded)) {
          c.push("Nadi holds twelve winters of monthly rent receipts showing water charges baked into rent, backed by Marda and Merrin.");
        } else if (s.wwr_prep_choice === "yard") {
          c.push("The tenants feared the hired guards and kept their old rent receipts locked indoors.");
        }
        if (s.wwr_prep_choice === "collector" && truthy(s.wwr_prep_succeeded)) {
          c.push("You overheard Keldmer briefing his guard: his employer authorized up to one gold crown to keep the building out of Magistrates' Court.");
        } else if (s.wwr_prep_choice === "collector") {
          c.push("One of the hired guards spotted you on the stair landing, putting the rent-collector on his guard.");
        }
        return c;
      },
      active: function (s) { return s.wwr_quest_stage === "active"; }
    },
```

---

### 5. `web/mygame/lorebook-port-valen.js`

#### A. New People Entry (`esmond_keldmer`)

```javascript
    {
      id: "esmond_keldmer", category: "people", title: "Esmond Keldmer",
      sub: "Rent-collector for an absentee uphill landlord",
      role: "Rent-Collector (Middle Ward tenements)",
      tags: ["Middle Ward"],
      aliases: ["Keldmer", "Esmond", "rent-collector"],
      link: ["Esmond Keldmer", "Keldmer"],
      unlock: "met_esmond_keldmer",
      body: function (s) {
        var out = [
          "A neat, grey-templed human rent-collector in his mid-forties employed by an absentee uphill landlord who owns the tenement court off Locksmiths' Close. He wears a slate wool coat with polished brass buttons, ink-stained linen cuffs, and spectacles, traveling down to the Second Terrace with an iron-bound rent ledger, a latched strongbox, and two hired guards. He is a salaried rent-collector, never a Gilded Scales Factor, and treats every dispute as a ledger problem to be settled at the lowest cost."
        ];
        if (s.wwr_resolution === "city_roll") {
          out.push("Cornered under the covered porch off Locksmiths' Close with city arrears records and witnesses against him, he posted the arrears bond and entered the tenement court's standpipe onto the Second Terrace public roll.");
        } else if (s.wwr_resolution === "quiet_settlement") {
          out.push("Rather than face a Magistrates' lien for twenty winters of unpaid city water shares, he paid out of his strongbox for a sound bronze collar and entered a permanent water-credit into the north court's rent book.");
        } else if (s.wwr_resolution === "bribe_taken") {
          out.push("He paid you six silver marks to sign a witness statement blaming the tenants for an unauthorized tap, clearing his employer's arrears while leaving the court's standpipe closed.");
        } else if (s.wwr_resolution === "failed") {
          out.push("Seeing no proof that would hold before a Magistrate, he snapped his ledger shut, filed a tampering notice, and left the north court without a working tap.");
        }
        return out;
      },
      see: ["middle_ward", "tomas_saye", "nadi_venn"]
    },
```

#### B. Append `wwr_resolution` Outcome Paragraphs to `tomas_saye` and `nadi_venn`

Convert `body` arrays on `tomas_saye` and `nadi_venn` to `body: function (s)` returning their existing two paragraphs plus a third paragraph reflecting `s.wwr_resolution` (`"city_roll"`, `"quiet_settlement"`, `"bribe_taken"`, `"failed"`).

---

### 6. Engine, Registry & Art Notes

* **`compile.js` (`verifyFileName`):**
  ```javascript
  verifyFileName("port_valen/MiddlewardQuest/when_the_water_runs.txt");
  ```
* **`web/mygame/names-data.js` (`RESERVED`):**
  Add `"Esmond"`, `"Keldmer"`.
* **`web/mygame/scenery.js`:**
  **No changes and no new backdrops needed.** Line 500 already maps `middle_ward_conduit_square` and `middle_ward_close` to `"middle_ward"` for every scene under `port_valen/MiddlewardQuest/`.
* **`Resources & Quest/QUESTS.md` (add row under Middle Ward):**
  ```markdown
  | When the Water Runs | `when_the_water_runs` | `port_valen/MiddlewardQuest/when_the_water_runs.txt` | Optional red-wax notice in Conduit Square (Morning/Midday) after *The Dry Lion* resolves | `city_roll`, `quiet_settlement`, `bribe_taken`, `failed` | `quests/when_the_water_runs.md` |
  ```
* **`web/mygame/scenes/dev_hub.txt`:**
  Add a test entry calling `*gosub_scene port_valen/MiddlewardQuest/when_the_water_runs dev_reset_when_the_water_runs`, setting `dry_lion_resolution "line_registered"`, `current_district "middle_ward"`, `time_period "Morning"`, and jumping to `port_valen/port_valen_middle_ward mw_conduit_square`.

---

### 7. Build, Verification & Play Scripts Plan

Run in order once approved and wired in:

```bash
node tools/build_startup.js
node tools/lint_all.js web/mygame/scenes/port_valen/MiddlewardQuest/when_the_water_runs.txt
node tools/lint_all.js web/mygame/scenes/port_valen/MiddlewardQuest/dry_lion.txt
node tools/lint_all.js web/mygame/scenes/port_valen/port_valen_middle_ward.txt
node tools/quicktest_parallel.js --changed
node tools/play_all.js wwr_
```

Write four `"refresh": true` play scripts in `tools/play_scripts/story/port_valen/`:

| Script | Route | Expected End State |
| --- | --- | --- |
| `wwr_city_roll.json` | `line_registered` -> Beat 1 city roll (pass) -> Beat 2 audit (pass) -> Force city roll (DC 10, pass) | `+40` copper (4 SM), `wwr_resolution = "city_roll"`, all 4 Middle Ward favor flags `true`, brass tag line in Conduit Square |
| `wwr_quiet_settlement.json` | `hidden_repaired` -> Beat 1 yard receipts (pass) -> Beat 2 waiver (pass) -> Broker quiet repair (DC 10, pass) | `+30` copper (3 SM), `wwr_resolution = "quiet_settlement"`, `wwr_tap_exposed = false`, Marda/Merrin/yard favor `true` |
| `wwr_bribe_taken.json` | `city_sealed` -> Beat 1 city roll (pass) -> Beat 2 block (pass) -> Take 6 SM bribe | `+60` copper (6 SM), `wwr_resolution = "bribe_taken"`, Marda/Merrin/yard favor `false` |
| `wwr_failed_guard.json` | `failed` -> Beat 1 eavesdrop (fail, `wwr_keldmer_alert`) -> Beat 2 block (fail, `-3 HP`) -> Back out / fail DC 16 | `+0` copper, `-3 HP` once (refresh-safe), `wwr_resolution = "failed"` |
