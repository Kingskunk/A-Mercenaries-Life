# When the Water Runs — Full Quest Specification

* **Status:** Design & implementation spec (for review before writing scene code)
* **Follows:** *The Dry Lion* (`port_valen/MiddlewardQuest/dry_lion.txt`)
* **Board:** `Resources & Quest/boards/dry_lion.json` (`When the Water Runs · proposed player paths`)
* **Target Scene File:** `web/mygame/scenes/port_valen/MiddlewardQuest/when_the_water_runs.txt`
* **Hub & Aftermath File:** `web/mygame/scenes/port_valen/port_valen_middle_ward.txt`
* **Sidebar Quest ID:** `when_the_water_runs` (`web/mygame/quest-data.js`)
* **District:** Middle Ward (Conduit Square, alley off Locksmiths' Close, covered rent porch)
* **Total Time Cost:** ~55 minutes (Beat 1: 20 min, Beat 2: 20 min, Beat 3: 15 min)

---

## 1. Premise & Economic Logic

*The Dry Lion* resolved the broken pipe in Conduit Square, but left the underlying cause open: an absentee landlord in the Patrician Quarter stopped paying the city water line-share twenty winters ago while continuing to collect a water fee inside the rent of forty tenement families.

In *When the Water Runs*, the landlord's rent-collector, **Esmond Keldmer**, arrives under the covered porch off Locksmiths' Close with two hired debt-bailiffs and a red-wax notice nailed by the alley mouth. Twenty years of unpaid city line-shares comes to **2 Gold Crowns (20 Silver Marks)** in arrears plus Magistrates' Court fines. Every number in the quest scales cleanly to that figure:
* **Landlord's arrears:** 2 Gold Crowns (20 Silver Marks)
* **Keldmer's hush ceiling (from his master's writ):** up to 1 Gold Crown (10 Silver Marks)
* **Keldmer's bribe to the player (only if Leverage 1+):** 6 Silver Marks (`currency_add_amount 60`)
* **City Roll reward (`end_roll`):** 4 Silver Marks (`currency_add_amount 40`)
* **Quiet Settlement reward (`end_truce`):** 3 Silver Marks (`currency_add_amount 30`)
* **Failure (`end_failed`):** 0 coin

Every ending permanently settles the yard's water status and closes the *Dry Lion* arc.

---

## 2. Prerequisite Fixes to Live Files (Before/With Build)

Small gaps in the live files that *When the Water Runs* depends on:

1. **`web/mygame/scenes/port_valen/MiddlewardQuest/dry_lion.txt`**
   * Add `*set dry_lion_resolved_day campaign_day` inside all four resolution labels (`dry_lion_city_sealed`, `dry_lion_hidden_repaired`, `dry_lion_registered`, `dry_lion_failed`).
   * Ensure `*set met_tomas_saye true` is set on `dry_lion_offer` (with a brief introduction line if the player skipped `dry_lion_clerk_intro`) so no player can finish *The Dry Lion* with `met_tomas_saye = false` while the prose calls him "Tomas".
2. **`web/mygame/scenes/port_valen/port_valen_middle_ward.txt`**
   * Add a post-outage fountain line in `mw_conduit_square` (lines 40–47) for `dry_lion_resolution = "failed"` once `campaign_day > dry_lion_outage_until_day` (city crew restored the public fountain and capped the damaged yard feed).
   * Fix the hot-room aftermath line at line 3676 for `failed` (currently says *"No bath until the city crew comes"* even though the player can only enter the hot room after the baths reopen).
   * Fix the missing `*goto mw_baths_inside` indentation bug at line 3602 under Merrin's `dry_lion_merrin_favor` option (currently falls through into `mw_baths_gossip` on `hidden_repaired`).

---

## 3. Variables (`startup_parts/24_district_tracking.txt`)

Rebuild `startup.txt` with `node tools/build_startup.js` after adding:

```choicescript
*comment Dry Lion timestamp for When the Water Runs trigger
*create dry_lion_resolved_day 0

*comment When the Water Runs: Middle Ward follow-up closing The Dry Lion.
*create wwr_quest_stage "unstarted"
*create wwr_resolution ""
*create wwr_hook_seen false
*create wwr_leverage 0
*create wwr_prep_choice ""
*create wwr_prep_succeeded false
*create wwr_table_choice ""
*create wwr_table_succeeded false
*create wwr_tap_exposed false
*create wwr_keldmer_alert false
*create wwr_crowd_cold false
*create wwr_bailiff_hurt false
*create wwr_reward_claimed false
*create wwr_aftermath_heard false
*create met_esmond_keldmer false
```

### Resolution Values (`wwr_resolution`)
* `"city_roll"` — Lawful: yard standpipe permanently put on the city roll.
* `"quiet_settlement"` — Strategic: Keldmer funds a proper repair and enters a permanent water-credit in the rent book.
* `"bribe_taken"` — Pragmatic: player took Keldmer's 6 Silver Marks and signed his statement.
* `"failed"` — Failure: Keldmer snapped the ledger shut and walked out; yard loses its tap for good.

---

## 4. Cast & Naming Notes

* **Esmond Keldmer** (`met_esmond_keldmer`): The Patrician landlord's **rent-collector** (never call him a Factor; in canon, a Factor is a Gilded Scales merchant lord). Mid-forties, neat slate wool coat with brass buttons, ink-stained cuffs, leather dispatch case buckled under one arm, iron-bound rent ledger and small strongbox. Calm, clipped, transactional—never raises his voice unless cornered.
* **Two Hired Debt-Bailiffs** (unnamed by default per `QUEST_DESIGN_RULES.md` §5): Heavy-shouldered dockside muscle in boiled leather coats with ash cudgels at their belts. They flank Keldmer's table under the covered porch and physically intervene if `table_block` fails.
* **Returning NPCs:**
  * **Tomas Saye** (`met_tomas_saye`): City water clerk for the Second Terrace.
  * **Nadi Venn** (`met_nadi_venn`): Tiefling tenant of the court off Locksmiths' Close.
  * **Mother Marda** & **Merrin**: Optional ward witnesses in Beat 1 and aftermath commentators in `port_valen_middle_ward.txt`.

---

## 5. Trigger & Entry (`port_valen_middle_ward.txt`)

### Eligibility Condition (evaluated in `mw_conduit_square`)
Create a `*temp wwr_eligible false` check in `mw_conduit_square`:

```choicescript
*temp wwr_eligible false
*if (((dry_lion_quest_stage = "resolved") and (wwr_quest_stage = "unstarted")) and ((time_period = "Morning") or (time_period = "Midday")))
  *if (((dry_lion_resolution = "city_sealed") or (dry_lion_resolution = "hidden_repaired")) and (campaign_day >= (dry_lion_resolved_day + 1)))
    *set wwr_eligible true
  *elseif ((dry_lion_resolution = "failed") and (campaign_day > dry_lion_outage_until_day))
    *set wwr_eligible true
  *elseif ((dry_lion_resolution = "line_registered") and (campaign_day >= (dry_lion_resolved_day + 3)))
    *set wwr_eligible true
```

*Note:* If `dry_lion_resolved_day` is `0` (for an older test state where `dry_lion_quest_stage = "resolved"` was set manually), `campaign_day >= 1` / `>= 3` still works cleanly.

### Hub Presentation (`mw_conduit_square`)
* **Environmental Tell (in the street layer, when `wwr_eligible` is true):** One short sentence noting a fresh red-wax notice nailed to the timber post by the alley mouth off Locksmiths' Close, with a knot of tenants arguing in front of it.
* **Optional Hub Menu Button (never a forced ambush):**
  ```choicescript
  *if (wwr_eligible)
    # Check the red-wax notice by the alley off Locksmiths' Close.
      *goto_scene port_valen/MiddlewardQuest/when_the_water_runs wwr_hook
  *if (wwr_quest_stage = "active")
    # Return to the rent dispute off Locksmiths' Close.
      *goto_scene port_valen/MiddlewardQuest/when_the_water_runs wwr_return
  ```
* Walking past leaves the button available on any later eligible Morning or Midday.

---

## 6. Scene Flow & Label Map (`when_the_water_runs.txt`)

All outdoor square beats respect `weather_severity` / `weather_wet` or take place under the **covered porch** off Locksmiths' Close (sheltered from rain and snow, using at most one muffled weather detail per `NARRATIVE_GUIDELINES.md` §10).

### Label Summary

| Label | Beat | Time | Mutates State? |
| --- | --- | --- | --- |
| `wwr_hook` | Red-wax notice & 4 route-specific intros | 0 min | `wwr_hook_seen`, sets initial `wwr_leverage` on accept |
| `wwr_return` | Resume router if player backed out | 0 min | Routes to `wwr_prep` |
| `wwr_prep` | Beat 1: Pick 1 of 3 prep moves | 20 min | `wwr_prep_choice`, `wwr_prep_succeeded`, `wwr_leverage`, `wwr_tap_exposed`, `wwr_crowd_cold`, `wwr_keldmer_alert` |
| `wwr_porch` | Beat 2: Covered porch, Keldmer intro, 3–4 active table plays | 20 min | `met_esmond_keldmer`, `wwr_table_choice`, `wwr_table_succeeded`, `wwr_leverage`, `wwr_keldmer_alert`, `hp_current` (on `table_block` fail), `spell_slots_1` (on `Charm Person`) |
| `wwr_climax` | Beat 3: Keldmer's quiet offer (if Leverage 1+) & final choice | 15 min | Routes to resolution check or `wwr_end_bribe` |
| `wwr_end_roll` | Resolution: Legal City Line (`city_roll`) | 0 min | `wwr_quest_stage`, `wwr_resolution`, `+40` copper (4 SM), favor flags |
| `wwr_end_truce` | Resolution: Quiet Settlement (`quiet_settlement`) | 0 min | `wwr_quest_stage`, `wwr_resolution`, `+30` copper (3 SM), favor flags |
| `wwr_end_bribe` | Resolution: Keldmer's Silver (`bribe_taken`) | 0 min | `wwr_quest_stage`, `wwr_resolution`, `+60` copper (6 SM), revokes Marda/Merrin favor |
| `wwr_end_failed` | Resolution: Keldmer Walks Out (`failed`) | 0 min | `wwr_quest_stage`, `wwr_resolution` |

---

### Beat 0: `*label wwr_hook` (Arrival — `[b]◈ CONDUIT SQUARE[/b]`)
* Sets `*set scenery_subplace "middle_ward_conduit_square"` and `*set wwr_hook_seen true`.
* Prose branches cleanly on `dry_lion_resolution`:
  * **`city_sealed`:** The red-wax notice announces that the yard tap is permanently closed and rent remains unchanged. Tomas (`dry_lion_clerk_favor`) is nearby with a city arrears summons for the landlord's rent-collector; Nadi watches you coldly from the alley mouth.
  * **`hidden_repaired`:** The red-wax notice posts a new "pipe-damage levy" on top of the water-rent. Nadi (`dry_lion_yard_favor`) catches your sleeve and warns that dragging city clerks in risks exposing the unlisted repair.
  * **`failed`:** The public fountain runs again, and the city crew capped the damaged yard feed. The red-wax notice bills the tenants for the collapsed trench; Marda nods toward the alley and tells you the rent-collector is setting up under the covered porch right now.
  * **`line_registered`:** If `day_of_week = "Tideday"`, Tomas is just finishing his third-bell inspection and handing Nadi his dated note; on any later day, Nadi already holds the dated note naming the landlord responsible for 20 years of unpaid line-shares (2 Gold Crowns). Keldmer is under the porch trying to get signatures before the 10-day emergency tag expires.
* **Choice:**
  1. `# Step into the dispute before the rent-collector opens his book.`
     * Sets `*set wwr_quest_stage "active"`.
     * If `dry_lion_resolution = "line_registered"`, sets `*set wwr_leverage 1` (replay-safe: guarded by `not(wwr_prep_choice != "")` or only set when transitioning from `"unstarted"` to `"active"`).
     * `*goto wwr_prep` (same page or clean transition without duplicate title).
  2. `# Leave the court to settle with its landlord.`
     * Short exit line, then `*goto_scene port_valen/port_valen_middle_ward mw_conduit_square` (no `*page_break` on exit per `NARRATIVE_GUIDELINES.md` §13).

---

### Beat 1: `*label wwr_prep` (Pick 1 Prep Move — `[~20 min]`)
Player has time for **one** move before Keldmer calls tenants up to the porch table. No free auto-win.

* **Option 1: `# Pull the city arrears roll with Tomas. [~20 min]`**
  * *Hint:* `[Invest / Pers DC 12]` (or `[Adv, Invest / Pers DC 12]` if `dry_lion_clerk_favor`).
  * *Code:*
    * `*set wwr_prep_choice "city"`
    * `*if (dry_lion_clerk_favor)` → `*set advantage true`
    * `*gosub_scene dice_engine roll_skill_check 12 "investigation" "" "persuasion" "" "" ""`
  * *Success:* `*set wwr_prep_succeeded true`, `*set wwr_leverage +1`. You get the exact 2-Gold-Crown arrears figure and Magistrates' lien citation. **Trade-off:** if `dry_lion_resolution = "hidden_repaired"`, Tomas realizes the yard tap is still drawing water (`*set wwr_tap_exposed true`).
  * *Failure:* Tomas cannot pull the old roll from the clerk's chest in time (`+0 Leverage`; on `hidden_repaired`, your questions still draw his suspicion and set `*set wwr_tap_exposed true`).
  * *Time:* `minutes_to_pass 20`, `time_advance_call_id "wwr_prep_city"`, `*gosub_scene calendar advance_time`.
  * `*page_break Walk to the covered porch…` → `*goto wwr_porch`

* **Option 2: `# Gather old receipts and ward witnesses. [~20 min]`**
  * *Hint:* `[Persuasion DC 12]` (with `Adv` if `dry_lion_yard_favor`; `DC 14` on `city_sealed` or `failed`).
  * *Code:*
    * `*set wwr_prep_choice "yard"`
    * `*temp yard_dc 12`
    * `*if ((dry_lion_resolution = "city_sealed") or (dry_lion_resolution = "failed"))` → `*set yard_dc 14`
    * `*if (dry_lion_yard_favor)` → `*set advantage true`
    * `*gosub_scene dice_engine roll_skill_check yard_dc "persuasion" "" "" "" "" ""`
  * *Success:* `*set wwr_prep_succeeded true`, `*set wwr_leverage +1`. Tenants bring out stacked quarter-day receipts proving water was baked into rent for 20 years, and Marda (or Merrin) steps out to stand visibly at the alley mouth.
  * *Failure:* Tenants keep their papers shut (`+0 Leverage`, `*set wwr_crowd_cold true`).
  * *Time:* `minutes_to_pass 20`, `time_advance_call_id "wwr_prep_yard"`, `*gosub_scene calendar advance_time`.
  * `*page_break Walk to the covered porch…` → `*goto wwr_porch`

* **Option 3: `# Watch the rent-collector's cart before he opens. [~20 min]`**
  * *Hint:* `[Sleight / Stealth / Insight DC 12]` (with `Adv` if `known_mage_hand`).
  * *Code:*
    * `*set wwr_prep_choice "collector"`
    * `*if (known_mage_hand)` → `*set advantage true`
    * `*gosub_scene dice_engine roll_skill_check 12 "sleight_of_hand" "" "stealth" "" "insight" ""`
    *(Note: verify `roll_skill_check` supports 3 skills; if 2 max, split into `sleight_of_hand`/`stealth` or `insight` sub-choice—check `dice_engine.txt` before coding!)*
  * *Success:* `*set wwr_prep_succeeded true`, `*set wwr_leverage +1`. You read the Patrician landlord's private writ: Keldmer is authorized to pay up to 1 Gold Crown to keep the building out of Magistrates' Court.
  * *Failure:* One of the two hired bailiffs catches you lingering by the cart (`+0 Leverage`, `*set wwr_keldmer_alert true`).
  * *Time:* `minutes_to_pass 20`, `time_advance_call_id "wwr_prep_collector"`, `*gosub_scene calendar advance_time`.
  * `*page_break Walk to the covered porch…` → `*goto wwr_porch`

---

### Beat 2: `*label wwr_porch` (Arrival — `[b]◈ COVERED PORCH: LOCKSMITHS' CLOSE[/b]`, `[~20 min]`)
* Sets `*set scenery_subplace "middle_ward_locksmiths_close"`.
* Sheltered under the stone archway/porch (no sky layer; at most one muffled weather detail if raining/snowing).
* Introduces **Esmond Keldmer** (`*set met_esmond_keldmer true` when he speaks his name) and his two hired bailiffs beside the ledger and iron strongbox.
* Before Nadi is called up to sign Keldmer's release, the player makes **one** active play at the table:

* **Option 1: `# Audit Keldmer's ledger beside Nadi's receipts. [~20 min]`** `[Investigation DC 12]`
  * *Success:* `*set wwr_table_choice "audit"`, `*set wwr_table_succeeded true`, `*set wwr_leverage +1`. Exposes the matching water surcharge down the whole rent column in front of forty families.
  * *Failure:* Keldmer flips the page to an unpaid maintenance clause (`+0 Leverage`, `*set wwr_keldmer_alert true`).

* **Option 2: `# Catch the wording trap in Keldmer's release. [~20 min]`** `[Insight DC 12]` *(Disadvantage if `wwr_keldmer_alert`)*
  * *Success:* `*set wwr_table_choice "waiver"`, `*set wwr_table_succeeded true`, `*set wwr_leverage +1`. You read the "settled in full" waiver aloud before Nadi touches the pen.
  * *Failure:* Keldmer talks smoothly over you, making it look like you are guessing (`+0 Leverage`).

* **Option 3: `# Stand down the bailiffs crowding Nadi back. [~20 min]`** `[Athletics / Intimidation DC 12]`
  * *Success:* `*set wwr_table_choice "block"`, `*set wwr_table_succeeded true`, `*set wwr_leverage +1`. The bailiffs step back and the court holds its ground.
  * *Failure:* A bailiff shoves you hard into the brick archway:
    * Replay-safe damage guard:
      ```choicescript
      *if (not(wwr_bailiff_hurt))
        *set wwr_bailiff_hurt true
        *if (hp_current > 3)
          *set hp_current -3
        *else
          *set hp_current 1
      ```
    * `+0 Leverage`, `*set wwr_keldmer_alert true`. (Physical impact described in prose; `[-3 HP]` in bracketed banner only.)

* **Option 4 (Arcane — shown only if caster has a matching spell):**
  * `*if (known_thaumaturgy or known_minor_illusion)`
    * `# [Cantrip] Carry the ledger figures across the court. [~20 min]` `[Arcana DC 11]`
    * *Success:* `+1 Leverage`. *Failure:* Spell fizzles (`+0 Leverage`).
  * `*elseif (known_charm_person and (spell_slots_1 >= 1))`
    * `# [Charm Person] Soften Keldmer into naming his limit. [~20 min]` `[1st-Level Slot, Arcana DC 10]`
    * Spends 1st-level slot (`*set spell_slots_1 -1`, replay-guarded by `not(wwr_table_choice = "arcane")`).
    * *Success:* `+1 Leverage`. *Failure:* Slot spent, `+0 Leverage`, `*set wwr_keldmer_alert true`.

* All Beat 2 branches advance 20 minutes (`time_advance_call_id "wwr_porch_1"`) and break cleanly into `*goto wwr_climax`.

---

### Beat 3: `*label wwr_climax` (No new title — same place, `[~15 min]`)
* **DC Scaling Formula:**
  ```choicescript
  *temp wwr_climax_dc 16
  *if (wwr_leverage >= 2)
    *set wwr_climax_dc 10
  *elseif (wwr_leverage = 1)
    *set wwr_climax_dc 13
  ```
* **Keldmer's Quiet Offer:**
  * If `wwr_leverage >= 1`: Keldmer sees a 2-Gold-Crown Magistrates' lien coming and quietly offers **6 Silver Marks** if you sign his witness line blaming the tenants for an unauthorized tap and walk away.
  * If `wwr_leverage = 0`: Keldmer offers no bribe—he taps the pen beside Nadi's name and demands she sign or pay the levy.

* **Final Choices:**
  1. `# Force Keldmer to put the yard onto the city roll. [~15 min]` `[Pers / Invest DC ${wwr_climax_dc}]`
     * `*gosub_scene dice_engine roll_skill_check wwr_climax_dc "persuasion" "" "investigation" "" "" ""`
     * Advance 15 min (`wwr_climax_1`).
     * `*if (check_success)` → `*goto wwr_end_roll`
     * `*else` → `*goto wwr_end_failed`
  2. `*if (not(wwr_tap_exposed))`
     `# Broker a quiet repair and permanent rent credit. [~15 min]` `[Pers / Insight DC ${wwr_climax_dc}]`
     * `*gosub_scene dice_engine roll_skill_check wwr_climax_dc "persuasion" "" "insight" "" "" ""`
     * Advance 15 min (`wwr_climax_1`).
     * `*if (check_success)` → `*goto wwr_end_truce`
     * `*else` → `*goto wwr_end_failed`
  3. `*if (wwr_leverage >= 1)`
     `# Take Keldmer's six silver marks and sign his paper. [~15 min]` `[6 Silver Marks]`
     * Advance 15 min (`wwr_climax_1`).
     * `*goto wwr_end_bribe`

*(Note: When `wwr_leverage = 0` and `wwr_tap_exposed = true`, the player has 1 forced-confrontation option—to avoid a 1-option choice block in `lint_choices`, keep a fallback `# Back out and let the court settle on Keldmer's terms.` → `*goto wwr_end_failed` when `wwr_leverage = 0`!)*

---

## 7. Endings, Rewards & World Aftermath

| Label | `wwr_resolution` | Coin (`currency_add_amount`) | Favor Flags | Permanent World State |
| --- | --- | --- | --- | --- |
| `wwr_end_roll` | `"city_roll"` | `40` (4 Silver Marks) | `dry_lion_marda_favor true`, `dry_lion_merrin_favor true`, `dry_lion_clerk_favor true`, `dry_lion_yard_favor true` | Yard standpipe permanently listed on city roll; landlord pays arrears bond. |
| `wwr_end_truce` | `"quiet_settlement"` | `30` (3 Silver Marks) | `dry_lion_marda_favor true`, `dry_lion_merrin_favor true`, `dry_lion_yard_favor true` | Keldmer pays from hush allowance for a sound repair and permanent rent-book water credit. |
| `wwr_end_bribe` | `"bribe_taken"` | `60` (6 Silver Marks) | `dry_lion_marda_favor false`, `dry_lion_merrin_favor false`, `dry_lion_yard_favor false` | Landlord cleared of debt; yard tap stays capped (or sealed on next sweep); ward cools toward player. |
| `wwr_end_failed` | `"failed"` | `0` | Unchanged (`dry_lion_yard_favor false`) | Keldmer walks out and files tampering notice; yard loses tap for good; rents unchanged. |

* Every ending sets `*set wwr_quest_stage "resolved"`, guards coin with `*if (not(wwr_reward_claimed))`, calls `*gosub_scene calendar update_hub_condition`, and exits cleanly to `port_valen/port_valen_middle_ward mw_conduit_square` (no duplicate `[b]◈ CONDUIT SQUARE[/b]` banners mid-page).
* **Middle Ward Aftermath (`port_valen_middle_ward.txt`):**
  * **Conduit Square return line:** Reflects permanent yard status when `wwr_quest_stage = "resolved"` (e.g., brass city plate on the alley branch on `city_roll`; quiet working yard on `quiet_settlement`; sealed alley line on `bribe_taken`/`failed`).
  * **Marda & Merrin:** Replace the repeating quoted *Dry Lion* favor dialogue with a one-shot reaction to `wwr_resolution` (and remove the dead-click back menu on Marda).
  * **Hot-Room Gossip (`mw_baths_gossip`):** Add one priority rung for `(wwr_quest_stage = "resolved") and (not(wwr_aftermath_heard))` with 4 distinct outcome lines.

---

## 8. Sidebar, Index & Lorebook Updates

* **`web/mygame/quest-data.js`:** Add `id: "when_the_water_runs"`, `title: "When the Water Runs"`, `place: "Middle Ward"`, tracking `wwr_prep_choice`, `wwr_table_choice`, and `wwr_leverage` clues while `wwr_quest_stage === "active"`.
* **`Resources & Quest/QUESTS.md`:** Add index row for *When the Water Runs* (`when_the_water_runs`, `port_valen/MiddlewardQuest/when_the_water_runs.txt`, endings `city_roll`, `quiet_settlement`, `bribe_taken`, `failed`, write-up `quests/when_the_water_runs.md`).
* **`web/mygame/lorebook-port-valen.js`:**
  * Add **`esmond_keldmer`** (`unlock: "met_esmond_keldmer"`): Rent-collector for an absentee Patrician Quarter landlord (explicitly not a Factor), with outcome-reactive final paragraph.
  * Append `wwr_resolution` aftermath lines to **`tomas_saye`** and **`nadi_venn`**.

---

## 9. Verification & Play-Script Plan

Before calling the build done:
1. `node tools/build_startup.js`
2. `node tools/lint_all.js web/mygame/scenes/port_valen/MiddlewardQuest/when_the_water_runs.txt`
3. `node tools/lint_all.js web/mygame/scenes/port_valen/MiddlewardQuest/dry_lion.txt`
4. `node tools/lint_all.js web/mygame/scenes/port_valen/port_valen_middle_ward.txt`
5. `node tools/quicktest_parallel.js --changed`
6. Add play scripts in `tools/play_scripts/story/port_valen/` with `"refresh": true`:
   * `wwr_city_roll.json` (`line_registered` → Beat 1 + Beat 2 → `city_roll`, verifies `+40` copper & flags)
   * `wwr_quiet_settlement.json` (`hidden_repaired` → yard receipts → `quiet_settlement`, verifies `+30` copper)
   * `wwr_bribe_taken.json` (`city_sealed` → Beat 1 success → `bribe_taken`, verifies `+60` copper & revoked favor)
   * `wwr_failed_bailiff.json` (`failed` → bailiff shove `-3 HP` → `failed`, verifies HP loss & replay safety)
7. `node tools/play_all.js wwr_`
