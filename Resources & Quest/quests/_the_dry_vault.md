# The Dry Vault (Middle Ward Quest Three)

Closing chapter for *A Key for Every Door*. Converges all four endings (`strategic`, `lawful`, `pragmatic`, `compromised` [both `copied` and `stolen`]) into one decisive investigation across the Middle Ward and Harbor Quayside, closing every unresolved character thread permanently.

- **Sidebar ID:** `the_dry_vault`
- **Scene File:** `web/mygame/scenes/port_valen/MiddlewardQuest/the_dry_vault.txt`
- **Variable Prefix:** `dv_`
- **Prerequisite:** `a_key_quest_stage = "resolved"` and `((a_key_resolved_day = 0) or (campaign_day >= (a_key_resolved_day + 1)))`
- **Level-Up Pool:** Counts as +1 in `count_finished_middle_ward` when `dv_success` is `true` (`watch`, `rudge_ruined`, `hush_silver`). `failed` earns `0` coin and no level-up credit.
- **Standalone Build First:** Build and test all 5 entry modes and 4 endings via `dev_hub.txt` first; wire the 5 open-world hub hooks last.

---

## 1. Mystery & Canon Continuity

- **Culprit:** **Doran Creel**, chief buyer at **Rudge & Sons** (one of the three wharf shipping houses just landward of the Cargo Quay customs gate that tie double-knotted brass cord around their errand boys' wrists). Introduced strictly as *"a thin man in a grey coat"* until named (`met_doran_creel`).
- **Motive:** Creel skimmed 54 silver marks from Master Rudge's freight purse to cover private losses and faces a quarterly audit next week. All season he paid quay runners to buy surplus rope and sailcloth ahead of **Ruth Hollis** (`mw_rumor_daughters`). Needing one quick score to plug his books, he hired a key-copying crew to case Vael's clients and go after Hollis's vault.
- **Hesta Rook's Seal:** The three rooms entered in Terrace Lodgings belonged to Vael's senior apprentice, a customs clerk, and Hesta Rook (mint plate engraver) — the three tenants tied to Vael's biggest lock accounts (`mw_vael_customers_talk`). The thief read Hesta's mint work slips looking for strongroom access, saw her sister's finely engraved metal seal on a mint engraver's table, mistook it for a mint coin stamp, and pocketed it. Creel locked it in his back-office desk alongside the carved *Vael & Son* printing block.
- **Re-Keyed Bolts:** Master Vael **already re-keyed Kess's lodgings and Hollis's iron vault** right after *A Key for Every Door*. Hollis stays behind his own counter on Lantern Lane (`lorebook-port-valen.js`); **Ruth Hollis** handles quay buying and Middle Ward errands.
- **Original Thief's Status:**
  - `lawful` / `compromised (copied)`: In Port Watch lockup.
  - `strategic` / `pragmatic`: Skipped town after losing the book and wax molds.
  - `compromised (stolen)`: Got paid and still works for Creel (appears in Rudge's yard in Beat 3).
- **Historical Flag Preservation:** Never mutate `a_key_*` flags (`a_key_resolution`, `a_key_pattern_book`, `a_key_kess_favor`, `a_key_vael_favor`, `a_key_lodgings_compromised`). Gate `mw_locksmiths_close` Layer 5 on `*if (dv_quest_stage = "resolved")` **before** `*elseif (a_key_quest_stage = "resolved")` so Quest 1's Lorebook history stays intact and hub lines never conflict.

---

## 2. Entry Matrix (5 Prior States → 1 Spine)

| Prior State | `dv_entry_mode` | Hook Location | Starting Edge / Complication |
|---|---|---|---|
| `strategic` (`recovered`) | `"sting"` | Locksmiths' Close (Day) | Has passphrase (`dv_has_passphrase = true`), Vael's dummy leather book (`dv_dummy_book = true`, Adv on fountain signal), Ned in Kess's hall confirms brass-cord houses. +1 SM honor bonus on clean win (6 SM total). |
| `lawful` (`recovered`) | `"watch_tip"` | Locksmiths' Close (Day) | Cooperating boy's Watch testimony confirms wharf wrist cord; Sergeant Lund alerts the customs gate patrol (`dv_watch_ready = true`). No passphrase. |
| `pragmatic` (`recovered`) | `"cold_lead"` | Lantern Lane (Day) *(Vael's shop points here if visited first)* | Kess cold, Ned bolted, Hollis hires you bluntly behind his counter. Has passphrase (`dv_has_passphrase = true`) from `a_key_turn_thief`, no dummy book. |
| `compromised` (`copied`) | `"copied_race"` | Locksmiths' Close (Day) | Other Vael clients refused to pay for re-keying; a customs cash-box was opened cleanly using the torn pages. Pail-carrier accomplice still active. No passphrase. |
| `compromised` (`stolen`) | `"stolen_race"` | Locksmiths' Close (Day) | Customs cash-box and trunk-road strongbox opened cleanly; Vael's name is dying. Original thief is still on Creel's payroll in Beat 3. No passphrase. |

---

## 3. Open-World Hub Hooks (Option A)

All quest prose lives in `the_dry_vault.txt`. Only thin gated buttons are added to the two district files:

1. **`port_valen_middle_ward.txt` (`mw_locksmiths_close`, Daytime, non-Hallowday, `street_life != "empty"`):**
   - Hook (`dv_quest_stage = "unstarted"`, `a_key_resolution != "pragmatic"`):
     `# Step into Vael's shop, where a woman in a canvas coat is talking to Vael.` → `the_dry_vault dv_hook`
   - Check-in (`dv_quest_stage = "offered"` or `"active"`):
     `# Check in at Vael's shop about the wharf buyer.` → `the_dry_vault dv_checkin`
   - Pointer in `mw_vael_shop` (`a_key_resolution = "pragmatic"`, `dv_quest_stage = "unstarted"`): one ambient line from Vael mentioning Hollis's daughter was looking for the man who heard the errand boy shout Hollis's name on Lantern Lane.
2. **`port_valen_middle_ward.txt` (`mw_lantern_lane`):**
   - Hook (`dv_quest_stage = "unstarted"`, `a_key_resolution = "pragmatic"`, Daytime open hours):
     `# Step into Hollis's store, where Hesta Rook waits by the window.` → `the_dry_vault dv_hook_lantern`
   - Lead C (`dv_quest_stage = "active"`, `not(dv_lead_vault_done)`, non-Blizzard):
     `# Check the rear alley behind Hollis & Daughters. [~20 min]` → `the_dry_vault dv_lead_vault` (returns to `mw_lantern_lane`)
3. **`port_valen_middle_ward.txt` (`mw_conduit_square`, `Dusk` or `Night`, `dv_quest_stage = "active"`, `not(dv_lead_fountain_done)`):**
   - If `dv_has_passphrase`:
     `# Try the errand boy's signal by the south lion spout. [~45 min]` → `the_dry_vault dv_lead_fountain_sting` (returns to `mw_conduit_square`)
   - If `not(dv_has_passphrase)`:
     `# Watch the lion fountain from Mother Marda's eaves. [~45 min]` → `the_dry_vault dv_lead_fountain_stakeout` (returns to `mw_conduit_square`)
4. **`port_valen.txt` (`pv_poi_quays_menu`, `Morning`–`Afternoon`, `dv_quest_stage = "active"`, `not(dv_lead_wharf_done)`):**
   - `# Trace the knotted brass wrist cord along the shipping houses. [~30 min]` → `the_dry_vault dv_lead_wharf` (returns to `pv_poi_quays_menu`)
5. **`port_valen.txt` (`port_valen_harbor_pois`, `Dusk` or `Night`, `dv_quest_stage = "active"`, `(dv_rudge_found) or (dv_fountain_traced)`):**
   - `# Slip into the quayside lane beside Rudge & Sons.` → `the_dry_vault dv_approach` (plays Beats 3–5 straight through to morning closure in `mw_locksmiths_close`)

---

## 4. Beat-by-Beat Mechanics & Clocks

*Rule: Roll BEFORE `calendar advance_time` on every option that both rolls and spends time. At most one `advance_time` per page. Call `calendar ensure_navigable_weather` at the start of outdoor beats (`dv_lead_wharf`, `dv_lead_fountain_*`, `dv_lead_vault`, `dv_approach`).*

### Beat 1: Hook & Briefing (`dv_hook` / `dv_hook_lantern` → `dv_briefing_menu`)
- **Scenery:** `middle_ward_vael_shop` (maps to `generic_workshop_smithy`) or `generic_trade_shop` (`mw_hollis_store` on `cold_lead`).
- **Continuity:** If `dv_hook_lantern` fires with `not(mw_store_seen)`, print Hollis's full first-visit intro and set `mw_store_seen true`. Set `met_ruth_hollis true` when introduced.
- **Choices:** Three one-shot talk topics (Ruth's empty quay carts with `mw_rumor_daughters` tie-in; Hesta's work slips and seal; the three brass-cord wharf houses respecting `a_key_runner_done`), plus Accept (`dv_quest_stage = "active"`, returns to current hub) or Decline (`dv_quest_stage = "offered"`, returns to current hub).

### Beat 2: Open-World Leads (Need 1 Core Lead to Unlock Beat 3; 2+ Grant Leverage)
- **Lead A — Cargo Quay (`dv_lead_wharf`, Day, 30 min, scenery `city_harbour`):**
  1. *Ask Voss / check clearance rolls* (`Investigation` DC 12; Adv if `(silt_gate_quest_stage = "active") or (silt_gate_quest_stage = "resolved")` or `mw_rumor_daughters`).
  2. *Talk to errand boys* (`Persuasion` / `Insight` DC 12; Adv if `a_key_runner_trust`).
  3. *Watch loading yards* (`Perception` / `Stealth` DC 12).
  - **Pass:** Sets `dv_rudge_found`, `dv_creel_named`, `dv_books_found`, `met_doran_creel`.
  - **Fail:** Sets `dv_rudge_found` and `dv_creel_alerted` (+1 DC in Beat 3).
- **Lead B1 — Lion Fountain Signal (`dv_lead_fountain_sting`, Dusk/Night, 45 min, scenery `middle_ward`):**
  - `Deception` / `Performance` DC 12 (Adv if `dv_dummy_book`) OR `[Spell: Disguise Self]` via `dungeon dg_spell_source` / `dg_spell_cast` (auto-pass).
  - **Pass:** Sets `dv_fountain_traced`, `dv_creel_seen`. **Fail:** Sets `dv_fountain_traced`, `dv_creel_alerted`.
- **Lead B2 — Lion Fountain Watch (`dv_lead_fountain_stakeout`, Dusk/Night, 45 min, scenery `middle_ward`):**
  - `Stealth` / `Perception` DC 12 OR `[Cantrip: Minor Illusion]` (auto-pass).
  - **Pass:** Sets `dv_fountain_traced`, `dv_creel_seen`. **Fail:** Sets `dv_fountain_traced`, `dv_creel_alerted`.
- **Lead C — Hollis's Rear Alley (`dv_lead_vault`, Optional, 20 min, scenery `generic_city_street`):**
  1. *Inspect pry marks & chalk* (`Investigation` / `Sleight of Hand` DC 11; Adv with `has_lockpick_set` or `has_tool_kit`) → `dv_vault_prepped` (puts second yard guard at Mid-Range in Beat 3).
  2. *Fit padlock or door bolt* (`has_padlock` or `has_door_bolt`, no roll) → `dv_alley_secured`.
  3. *Alert Lantern Lane Watch patrol* (`Persuasion` DC 12, hidden if `dv_watch_ready`) → `dv_watch_ready`.

### Beat 3: Rudge & Sons Yard at Night (`dv_approach` → `dv_yard_fight` / `dv_reckoning`)
- **Scenery:** `port_valen_cargo_warehouse_watch` (yard). **Base DC:** `12` (`13` if `dv_creel_alerted`).
- **Approaches:**
  1. *Slip across timber stack & pry rear window* (`Stealth` / `Sleight of Hand`; `has_lockpick_set` grants Adv). Pass → `dv_yard_toughs_up = true`, enter `dv_reckoning`. Fail → `combat_enemy_advantage = true`, enter `dv_yard_fight`.
  2. `[Cantrip: Mage Hand]` or `[Cantrip: Minor Illusion]` (via `dg_spell_source` / `dg_spell_cast`) → `dv_yard_toughs_up = true`, enter `dv_reckoning`.
  3. *Bluff gate men with Rudge's audit / passphrase* (`Deception` / `Persuasion`; Adv with `dv_books_found` or `dv_creel_seen`) OR `[Spell: Charm Person]`. Pass → hired men leave, enter `dv_reckoning`. Fail → `dv_yard_fight`.
  4. *Warn hired men off* (`Intimidation`; branch prose on `roll_boon_used = "thaumaturgy"`). Pass + `dv_watch_ready` → both men leave → `dv_reckoning`. Pass without Watch → `dv_one_foe = true` → `dv_yard_fight`. Fail → `dv_yard_fight`.
  5. *Kick side gate open* → `dv_yard_fight` (player acts first).
- **Combat (`dv_yard_fight`, via `combat.txt fight_library`):**
  - `combat_open_sky = true`, `combat_player_can_die = true`, `scenery_combat_place = "port_valen_cargo_warehouse_watch"`.
  - If `dv_one_foe`: `combat_enemy_count = 1`, Slot 1 `maceman` (`"the heavy yard guard"`, Range `1`).
  - Else: `combat_enemy_count = 2`, Slot 1 `knifeman` (`"the thief from the close"` on `stolen_race`, else `"the lean yard guard"`, Range `1`), Slot 2 `maceman` (`"the heavy yard guard"`, Range `2` if `dv_vault_prepped` or `dv_alley_secured`, else `1`).
  - Outcomes: `"victory"` → `dv_reckoning`; `"fled"` / `"rescued"` → `dv_end_failed`; `"player_died"` → `death death_screen`.

### Beat 4 & 5: Back Office Reckoning (`dv_reckoning`) → Dawn Closure
- **Scenery:** `generic_warehouse_undercroft` (office) → dawn clock advance (advance hours to `07:00` next morning via `calendar advance_time` with neglect death check before Beat 5) → `middle_ward_close` (`◈ THE LOCKSMITHS' CLOSE`).
- **Endings:**
  1. **`watch`** (`dv_end_watch`): Hold Creel in the back office until the customs gate Watch arrives and makes the arrest (no roll if crew cleared, `has_iron_manacles`, or `dv_watch_ready`; else `Athletics` / `Intimidation` DC 12, fail → `dv_end_failed`). **Reward:** `50c` (or `60c` if `a_key_resolution = "strategic"`). `dv_success = true`.
  2. **`rudge_ruined`** (`dv_end_rudge`, requires `dv_books_found`): Carry both buying books out yourself and hand them directly to Master Rudge on his step at seventh bell (`met_master_rudge = true`). **Reward:** `50c` (or `60c` if `strategic`). `dv_success = true`.
  3. **`hush_silver`** (`dv_end_hush`): Take Creel's `80c` (8 Silver Marks), recover Hesta's seal, the carved block, and Vael's stolen patterns, and let Creel burn his buying books and board a midnight barge. `0c` from Hollis/Vael; Kess & Vael stay guarded. `dv_success = true`.
  4. **`failed`** (`dv_end_failed`): Creel burns the block, drops Hesta's seal in the canal, and flees; his crew hits Ruth's morning buying cart on the switchbacks; on `compromised`, Vael's patterns are fenced in Dredge-End; Hesta gives Kess notice. `0c`, `dv_success = false`, `dv_ward_hit = true`.

---

## 5. Variables & Registration Checklist

### New Globals (`startup_parts/` + `node tools/build_startup.js`)
- `a_key_resolved_day 0` *(also stamp `*set a_key_resolved_day campaign_day` in all 5 ending labels of `a_key_for_every_door.txt`)*
- `dv_quest_stage "unstarted"` (`"unstarted"`, `"offered"`, `"active"`, `"resolved"`)
- `dv_resolution "none"` (`"none"`, `"watch"`, `"rudge_ruined"`, `"hush_silver"`, `"failed"`)
- `dv_entry_mode ""` (`"sting"`, `"watch_tip"`, `"cold_lead"`, `"copied_race"`, `"stolen_race"`)
- `dv_success false`, `dv_reward_claimed false`, `dv_ward_hit false`, `dv_aftermath_heard false`
- `dv_has_passphrase false`, `dv_dummy_book false`, `dv_watch_ready false`
- `dv_lead_wharf_done false`, `dv_lead_fountain_done false`, `dv_lead_vault_done false`
- `dv_rudge_found false`, `dv_creel_named false`, `dv_books_found false`, `dv_creel_seen false`, `dv_creel_alerted false`
- `dv_fountain_traced false`, `dv_vault_prepped false`, `dv_alley_secured false`
- `dv_yard_toughs_up false`, `dv_one_foe false`, `dv_enemy_adv false`
- `dv_asked_ruth false`, `dv_asked_hesta false`, `dv_asked_vael false`
- `met_ruth_hollis false`, `met_doran_creel false`, `met_errand_boy_ned false`, `met_master_rudge false`

### Registry Touchpoints
- `compile.js`: `verifyFileName("port_valen/MiddlewardQuest/the_dry_vault.txt")`
- `web/mygame/scenery.js`: `SCENE_PLACES` entry + `scenery_subplace` rule for `port_valen/MiddlewardQuest/the_dry_vault`
- `web/mygame/quest-data.js`: `the_dry_vault` entry (spoiler-free `goal` pointing to remaining open-world hubs, chronological `clues` gated strictly on discovered flags)
- `Resources & Quest/QUESTS.md`: add `the_dry_vault` row
- `web/mygame/names-data.js`: add `"Doran"`, `"Creel"`, `"Ruth"`, `"Rudge"` to `RESERVED`
- `web/mygame/lorebook-port-valen.js`: append gated `dv_*` paragraphs to `vael`, `hollis`, `kess`; add `people` entries for `ruth_hollis` (`met_ruth_hollis`) and `doran_creel` (`met_doran_creel`)
- `port_valen_middle_ward.txt`: Layer 5 aftermath in `mw_locksmiths_close` (`dv_quest_stage = "resolved"` before `a_key_quest_stage = "resolved"`), `mw_lantern_lane` failure line (`dv_ward_hit`), `mw_baths_gossip` one-shot rung (`dv_aftermath_heard`), and `count_finished_middle_ward` (`*if (dv_success)`).
- `dev_hub.txt`: Jump presets for all 5 entry modes + `dev_reset_the_dry_vault`.
- `tools/play_scripts/story/port_valen/`: Refresh-safe scripts covering `watch`, `rudge_ruined`, `hush_silver`, `failed`, and entry modes (`sting` + `stolen_race`).


---


## 6. Startup Variables (`startup_parts/` + `a_key_for_every_door.txt`)

Add to your Middle Ward quest startup part (or a new file in `web/mygame/scenes/startup_parts/`), then run `node tools/build_startup.js`:

```choicescript
*comment ====================================================================================
*comment THE DRY VAULT -- Middle Ward Quest Three (A Key for Every Door Finale)
*comment ====================================================================================
*create a_key_resolved_day 0

*create dv_quest_stage "unstarted"
*create dv_resolution "none"
*create dv_entry_mode ""
*create dv_success false
*create dv_reward_claimed false
*create dv_ward_hit false
*create dv_aftermath_heard false

*create dv_has_passphrase false
*create dv_dummy_book false
*create dv_watch_ready false
*create dv_lead_wharf_done false
*create dv_lead_fountain_done false
*create dv_lead_vault_done false

*create dv_rudge_found false
*create dv_creel_named false
*create dv_books_found false
*create dv_creel_seen false
*create dv_creel_alerted false
*create dv_fountain_traced false
*create dv_vault_prepped false
*create dv_alley_secured false
*create dv_yard_toughs_up false
*create dv_one_foe false
*create dv_enemy_adv false

*create dv_asked_ruth false
*create dv_asked_hesta false
*create dv_asked_vael false

*create met_ruth_hollis false
*create met_doran_creel false
*create met_errand_boy_ned false
*create met_master_rudge false
```

Also add `*set a_key_resolved_day campaign_day` inside all five ending blocks of `web/mygame/scenes/port_valen/MiddlewardQuest/a_key_for_every_door.txt` (`a_key_watch_thin`, `a_key_lawful`, `a_key_pragmatic`, `a_key_strategic`, `a_key_compromised`). Defaulting `a_key_resolved_day` to `0` ensures older saves with `a_key_quest_stage = "resolved"` pass the gate `((a_key_resolved_day = 0) or (campaign_day >= (a_key_resolved_day + 1)))` immediately.

---

## 7. Quest Journal Entry (`web/mygame/quest-data.js`)

Place directly after the `a_key_for_every_door` object inside `window.QUESTLOG`:

```javascript
    {
      id: "the_dry_vault",
      title: "The Dry Vault",
      place: function (s) {
        if (truthy(s.dv_rudge_found) || truthy(s.dv_fountain_traced)) {
          return "Harbor Quayside · Rudge & Sons (Dusk or Night)";
        }
        return "Middle Ward & Cargo Quay";
      },
      giver: function (s) {
        if (s.dv_entry_mode === "cold_lead") {
          return truthy(s.met_ruth_hollis) ? "Hollis & Ruth Hollis, Lantern Lane" : "Hollis, Lantern Lane";
        }
        return truthy(s.met_ruth_hollis) ? "Master Vael & Ruth Hollis, Locksmiths' Close" : "Master Vael, Locksmiths' Close";
      },
      goal: function (s) {
        if (truthy(s.dv_rudge_found) || truthy(s.dv_fountain_traced)) {
          return "Go to Harbor Quayside at dusk or night and slip into the quayside lane beside Rudge & Sons (or finish any remaining leads first).";
        }
        if (!truthy(s.dv_lead_wharf_done) && !truthy(s.dv_lead_fountain_done)) {
          return "Trace the knotted brass wrist cord at Cargo Quay by day, or check the lion fountain in Conduit Square at dusk or night.";
        }
        if (!truthy(s.dv_lead_wharf_done)) {
          return "Trace the knotted brass wrist cord along the shipping houses at Cargo Quay by day.";
        }
        return truthy(s.dv_has_passphrase)
          ? "Go to Conduit Square at dusk or night and try the errand boy's signal by the south lion spout."
          : "Go to Conduit Square at dusk or night and watch the lion fountain from Mother Marda's eaves.";
      },
      clues: function (s) {
        var c = [];
        if (s.dv_entry_mode === "sting") {
          c.push("Vael lent you a dummy leather book for the lion fountain drop, and Ned confirmed the wharf cord clue.");
        } else if (s.dv_entry_mode === "watch_tip") {
          c.push("The cooperating errand boy tied the job to a wharf shipping house using brass wrist cord; Sergeant Lund alerted the customs gate patrol.");
        } else if (s.dv_entry_mode === "cold_lead") {
          c.push("Hollis hired you to track the buyer using the lion fountain passphrase you heard in Locksmiths' Close.");
        } else if (s.dv_entry_mode === "copied_race") {
          c.push("Someone opened a customs cash-box on the quay without a scratch using the torn sheets passed to the pail-carrier.");
        } else if (s.dv_entry_mode === "stolen_race") {
          c.push("Someone opened a customs cash-box and a trunk-road strongbox cleanly using Vael's stolen pattern book.");
        }
        if (truthy(s.dv_asked_ruth)) {
          c.push("Someone at the docks has been buying surplus rope and sailcloth ahead of Ruth Hollis's cart all season, and pried at Hollis's rear shutter after dark.");
        }
        if (truthy(s.dv_asked_hesta)) {
          c.push("The three entered rooms in Terrace Lodgings belonged to Vael's apprentice, a customs man, and Hesta Rook; the thief likely mistook her sister's engraved seal for a mint mark.");
        }
        if (truthy(s.dv_asked_vael)) {
          c.push("Three shipping houses just landward of the Cargo Quay customs gate tie double-knotted brass cord on their errand boys: Bell & Quay, Mallow Freight, and Rudge & Sons.");
        }
        if (truthy(s.dv_creel_named)) {
          c.push("Doran Creel, chief buyer at Rudge & Sons, has been buying ahead of Ruth Hollis and is short on his accounts before Master Rudge's quarterly check.");
        } else if (truthy(s.dv_rudge_found)) {
          c.push("The knotted brass wrist cord traced back to Rudge & Sons just landward of the Cargo Quay customs gate.");
        }
        if (truthy(s.dv_fountain_traced)) {
          c.push("You traced the man in the grey coat from Conduit Square's lion fountain down to Rudge & Sons' side yard.");
        }
        if (truthy(s.dv_vault_prepped)) {
          c.push("Chalk sighting marks behind Hollis & Daughters showed how the buyer's hired men place their watch.");
        }
        if (truthy(s.dv_alley_secured)) {
          c.push("You fitted extra iron onto the rear shutter behind Hollis & Daughters.");
        }
        if (truthy(s.dv_watch_ready) && s.dv_entry_mode !== "watch_tip") {
          c.push("The Lantern Lane patrol passed word to the customs gate Watch to answer a whistle by Rudge & Sons.");
        }
        if (truthy(s.dv_creel_alerted)) {
          c.push("Word reached Rudge & Sons that someone is asking after their yard; the gate will be watched closely tonight.");
        }
        return c;
      },
      active: function (s) {
        return s.dv_quest_stage === "active";
      }
    },
```

---

## 8. Lorebook Updates (`web/mygame/lorebook-port-valen.js`)

### A. Append to Existing Entries (`vael`, `hollis`, `kess`)

**1. In `vael` (`body: function (s)`), append directly after the `a_key_resolution` `if/else if` chain (leave Quest 1's lines intact):**

```javascript
        if (s.dv_resolution === "watch") {
          out.push("The buyer behind the copied keys, [[doran_creel|Doran Creel]], was arrested by the Port Watch. Vael split the forged Vael & Son printing block on his anvil" + (s.a_key_pattern_book === "copied" || s.a_key_pattern_book === "stolen" ? ", recovered his missing lock drawings, and wiped the chalked question mark off his slate." : " and put the matter behind him."));
        } else if (s.dv_resolution === "rudge_ruined") {
          out.push("Master Rudge stripped [[doran_creel|Doran Creel]] off the quay rolls after reading his mismatched buying books. Vael destroyed the forged printing block" + (s.a_key_pattern_book === "copied" || s.a_key_pattern_book === "stolen" ? ", recovered his missing lock drawings, and wiped the chalked question mark off his slate." : " and returned to his bench."));
        } else if (s.dv_resolution === "hush_silver") {
          out.push("You brought back the forged printing block" + (s.a_key_pattern_book === "copied" || s.a_key_pattern_book === "stolen" ? " and his missing lock drawings" : "") + ", though the buyer slipped downriver before dawn. Vael smashed the block on his anvil and stayed cool toward you.");
        } else if (s.dv_resolution === "failed") {
          out.push("The buyer burned the forged printing block and vanished" + (s.a_key_pattern_book === "copied" || s.a_key_pattern_book === "stolen" ? " after fencing Vael's stolen lock drawings in Dredge-End, costing him orders across the ward." : ", leaving Vael's customers uneasy."));
        }
```

**2. In `hollis` (`body: function (s)`), append directly after the `mw_rumor_daughters` check (and add `"ruth_hollis"` to `see`):**

```javascript
        if (s.dv_resolution === "watch" || s.dv_resolution === "rudge_ruined") {
          out.push("Once [[doran_creel|Doran Creel]] was put out of business at Rudge & Sons, the quay squeeze ended and [[ruth_hollis|Ruth Hollis]] brought back full carts again. Hollis pooled silver with Vael to pay you.");
        } else if (s.dv_resolution === "hush_silver") {
          out.push("The quay squeeze ended overnight after the buyer fled downriver, though Hollis held his silver box shut when the man escaped justice.");
        } else if (s.dv_resolution === "failed") {
          out.push("Two men jumped [[ruth_hollis|Ruth Hollis]]'s morning buying cart on the harbor road and took the store's silver box. Hollis bolted a second iron bar across his rear shutter.");
        }
```

**3. In `kess`, convert `body` from a static array to `body: function (s)` (preserving both existing paragraphs) and append:**

```javascript
      body: function (s) {
        var out = [
          "A tall, straight-backed human landlady in her late fifties with sharp angular features, thin stern lips, and dark slate eyes behind round iron-rimmed spectacles. Her iron-grey hair is scraped into a severe knot pinned with a carved bone bodkin, and she wears a high-collared black wool dress brushed clean of lint. From behind her sloped writing desk, with a tin rent box at her elbow, she provides clean straw, a dry roof, quiet stairs, and Master Vael's deadbolts on every door.",
          "No blood in her hallway, no thieves under her rafters, and no Watchmen asking questions, so long as the coin hits the tin on time."
        ];
        if (s.dv_resolution === "watch") {
          out.push("After [[doran_creel|Doran Creel]] was arrested and Hesta Rook got her sister's seal back, order returned to Terrace Lodgings." + (s.a_key_resolution === "pragmatic" ? " Kess even softened toward you for tying off the loose end." : ""));
        } else if (s.dv_resolution === "rudge_ruined") {
          out.push("After Master Rudge ruined [[doran_creel|Doran Creel]] quietly and Hesta Rook got her sister's seal back, Kess welcomed having the affair settled without Watch patrols on her porch.");
        } else if (s.dv_resolution === "hush_silver") {
          out.push("Hesta Rook got her sister's seal back, though Kess locked her spare keys back inside her iron tin once she heard the buyer walked away.");
        } else if (s.dv_resolution === "failed") {
          out.push("With her sister's engraved seal lost for good, Hesta Rook gave notice and moved out of Terrace Lodgings.");
        }
        return out;
      },
```

---

### B. New People Entries (`ruth_hollis`, `doran_creel`)

Add under `PEOPLE: MIDDLE WARD` / `PEOPLE: QUAYSIDE` in `web/mygame/lorebook-port-valen.js`:

```javascript
    {
      id: "ruth_hollis", category: "people", title: "Ruth Hollis",
      sub: "Buyer for Hollis & Daughters",
      role: "Buyer, Hollis & Daughters General Goods (Lantern Lane)",
      link: ["Ruth Hollis"],
      tags: ["Middle Ward", "Trade"],
      aliases: ["Ruth", "Hollis's daughter", "Hollis & Daughters"],
      unlock: "met_ruth_hollis",
      body: function (s) {
        var out = [
          "The older daughter of [[hollis|Hollis]], a stocky human woman in her thirties with short dark hair tucked under a plain wool cap and a heavy canvas coat. While her father works behind the counter on Lantern Lane, Ruth goes down to the harbor at first light to buy surplus rope, sailcloth, and tin off the quay."
        ];
        if (s.dv_resolution === "watch" || s.dv_resolution === "rudge_ruined") {
          out.push("With [[doran_creel|Doran Creel]] removed from Rudge & Sons, nobody is buying ahead of her on the quay and her morning carts come up the switchbacks full again.");
        } else if (s.dv_resolution === "hush_silver") {
          out.push("Once the buyer fled downriver, the quay squeeze ended overnight, though she and her father stayed cool about letting him slip away.");
        } else if (s.dv_resolution === "failed") {
          out.push("Two men jumped her morning buying cart on the harbor road and took the store's silver box before she reached the quay.");
        }
        return out;
      },
      see: ["hollis", "vael", "middle_ward"]
    },
    {
      id: "doran_creel", category: "people", title: "Doran Creel",
      sub: "Chief buyer, Rudge & Sons",
      role: "Chief buyer, Rudge & Sons (Cargo Quay)",
      link: ["Doran Creel", "Creel"],
      tags: ["Quayside", "Middle Ward", "Trade"],
      aliases: ["Doran", "Creel", "man in a grey coat", "Rudge & Sons"],
      unlock: "met_doran_creel",
      body: function (s) {
        var out = [
          "A thin human man in his late thirties, clean-shaven, with pale brown hair combed flat and a grey wool coat with horn buttons. He worked as chief buyer for Rudge & Sons, a shipping house just landward of the Cargo Quay customs gate whose errand boys wear double-knotted brass thread around their wrists."
        ];
        if (truthy(s.dv_books_found)) {
          out.push("Short of silver in his employer's freight purse before a quarterly check, he bought small lots ahead of [[ruth_hollis|Ruth Hollis]] on the quay and hired a key-copying crew to go after [[vael|Vael]]'s patterns and [[hollis|Hollis]]'s vault.");
        }
        if (s.dv_resolution === "watch") {
          out.push("Held in his back office until the customs gate patrol arrived, he was arrested by the Port Watch alongside his forged printing block and mismatched buying books.");
        } else if (s.dv_resolution === "rudge_ruined") {
          out.push("When you laid his two mismatched buying books before Master Rudge at first light, Rudge stripped his name off every quay roll in Port Valen.");
        } else if (s.dv_resolution === "hush_silver") {
          out.push("He paid you eight silver marks to burn his buying books and slip onto a midnight barge downriver, leaving Hesta Rook's seal, the forged printing block, and Vael's drawings behind.");
        } else if (s.dv_resolution === "failed") {
          out.push("He burned the forged printing block in his office stove, dropped Hesta Rook's seal in the canal, and vanished downriver while his men hit Ruth Hollis's morning cart.");
        }
        return out;
      },
      see: ["vael", "hollis", "ruth_hollis", "kess", "cargo_quay"]
    },
```

---

## 9. Other Data Registry Additions

- **`web/mygame/names-data.js` (`RESERVED`):** Add `"Doran"`, `"Creel"`, `"Ruth"`, `"Rudge"`.
- **`Resources & Quest/QUESTS.md` (table row under `Quests the sidebar lists`):**
  ```markdown
  | The Dry Vault | `the_dry_vault` | `port_valen/MiddlewardQuest/the_dry_vault.txt` | Locksmiths' Close by day (or Lantern Lane after a `pragmatic` finish) once *A Key for Every Door* resolves | `watch`, `rudge_ruined`, `hush_silver`, `failed` | `quests/the_dry_vault.md` |
  ```
- **`web/mygame/scenery.js`:**
  - `SCENE_PLACES`: `"port_valen/MiddlewardQuest/the_dry_vault": "middle_ward"`
  - `scenery_subplace` rule:
    `function (s) { return s.sceneName === "port_valen/MiddlewardQuest/the_dry_vault" && s.scenery_subplace ? s.scenery_subplace : undefined; }`
- **`port_valen_middle_ward.txt` (`mw_locksmiths_close` Layer 5):** Put `*if (dv_quest_stage = "resolved")` **above** `*elseif (a_key_quest_stage = "resolved")` so Quest 3's final state cleanly supersedes Quest 1's temporary aftermath lines without altering any `a_key_*` flags.
- **`port_valen_middle_ward.txt` (`count_finished_middle_ward`):** Add:
  ```choicescript
  *if (dv_success)
    *set quests_finished + 1
  ```
```