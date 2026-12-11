# Hold the Fold — Caldby Quest Build Package

- **Sidebar id:** `caldby_hold_fold`
- **Scene file:** `web/mygame/scenes/harwick/caldby/hold_the_fold.txt`
- **Startup file:** `web/mygame/scenes/startup_parts/83_caldby_hold_the_fold.txt`
- **Story Board:** `Resources & Quest/boards/hold_the_fold.json`
- **Playable Draft:** `Resources & Quest/drafts/hold_the_fold.md`
- **Level / Trigger:** Level 2+ (`character_level >= 2`), never on Visit 1, checked once per distinct arrival day in `caldby.txt cb_arrive` (40% / 75% / 100% escalating odds).
- **Architecture:** Contained loop once committed at Ewan Hurst's table in *The Bellwether* (option to delay before committing keeps the player in open Caldby to eat, shop, or rest).
- **Endings:** `deterred`, `both_saved`, `one_lost` (all three count toward `quests_finished`; `deterred` and `both_saved` award `+1 Heroic Inspiration`); `both_lost` and `fold_lost` (do not count toward `quests_finished`).

---

## 1. New Art Prompts

### 1.1 New Backdrop Pair (`caldby_west_fold`)
Generate via `BACKDROP_ART_WORKFLOW.md` (`gen-image.ps1`) and save to `Wallpaper/Caldby_West_Fold_Day.png` and `Wallpaper/Caldby_West_Fold_Night.png`:

* **Day (`Caldby_West_Fold_Day.png`):** First-person eye-level view standing just inside a low grey fieldstone hillside sheepfold on cropped upland turf, muted earthy medieval palette. Along the left stone wall, a patched gap of split ash rails and woven hazel hurdles opens onto rough grass. Behind the near stone wall rises a low grassy bank. Speckled hill ewes huddle near the far stone corner. Thirty paces past the outer fence stands the dense dark green evergreen pine timberline of a mountain forest, with bare grey mountain ridges rising into overcast highland sky above. Dry packed earth and cropped pasture grass underfoot, no wheel ruts, no people, no text.
* **Night (`Caldby_West_Fold_Night.png`):** Exact night version of the day scene under cold starlight and dark indigo hill shadows. Pale grey fieldstone walls catch faint moonlight, the pine timberline stands pitch black past the broken west hurdle gap, and the ewes press tight into deep shadow along the far corner wall.

### 1.2 New Lorebook Portraits (`tools/portrait_prompts.json` -> `portraits/`)
Chest-up visual-only prompts following `CONTENT_WORKFLOW.md` §4.3 (no `"painting"`, no `"candlelight"`, no waist-level gear, no small props):

* **`ewan_hurst`:** `oil portrait style, rich oil brushwork, chest-up portrait of a weathered human hill shepherd in his late fifties, lined sun-browned face, tired resolute grey eyes, close-cropped grizzled brown and grey hair, stubbled jaw, wearing a thick coarse grey wool coat over a plain undyed wool shirt, warm low-key amber lighting, dark moody background`
* **`nolan_hurst`:** `oil portrait style, rich oil brushwork, chest-up portrait of a stocky proud young human man in his early twenties, heavy dark brows, stubbled chin, dark determined eyes, tousled dark brown hair, wearing a rough dun wool vest over a coarse homespun linen shirt, warm low-key amber lighting, dark moody background`
* **`lyle_hurst`:** `oil portrait style, rich oil brushwork, chest-up portrait of a lean freckled human youth of seventeen, pale weathered cheeks, alert watchful hazel eyes, messy sandy-brown hair, wearing a patched brown wool tunic over a plain linen collar, warm low-key amber lighting, dark moody background`

---

## 2. Startup File (`web/mygame/scenes/startup_parts/83_caldby_hold_the_fold.txt`)

Run `node tools/build_startup.js` after creating this file.

```choicescript
*comment ====================================================================================
*comment CALDBY: HOLD THE FOLD (harwick/caldby/hold_the_fold.txt)
*comment Level 2+ distinct-day visit trigger + quest state, prep, ally outcomes, and aftermath.
*comment ====================================================================================

*create cb_visit_days 0
*create cb_last_visit_day 0
*create cb_hf_ready false
*create cb_hf_roll_day 0
*create cb_hf_eligible_days 0

*create cb_hf_stage 0
*create cb_hf_ending ""
*create cb_hf_finished false
*create cb_hf_success false
*create cb_hf_done_day 0
*create cb_hf_declined false
*create cb_hf_reward_given false

*create met_ewan_hurst false
*create met_nolan_hurst false
*create met_lyle_hurst false

*create cb_hf_asked_pens false
*create cb_hf_asked_wolves false

*create cb_hf_prep_colm false
*create cb_hf_prep_dagna false
*create cb_hf_dusk_start false
*create cb_hf_on_fold false
*create cb_hf_prep_count 0
*create cb_hf_prep_max 2

*create cb_hf_wall_tried false
*create cb_hf_prep_wall false
*create cb_hf_tracks_tried false
*create cb_hf_prep_tracks false
*create cb_hf_knows_bait false
*create cb_hf_fire_tried false
*create cb_hf_prep_fire false
*create cb_hf_boys_tried false
*create cb_hf_boys_steady false

*create cb_hf_enemy_adv false
*create cb_hf_alpha_wounded false
*create cb_hf_nolan_alive true
*create cb_hf_lyle_alive true
*create cb_hf_nolan_abandoned false
*create cb_hf_fled_fight false
*create cb_hf_alpha_skinned false
*create cb_hf_skin_tried false
*create cb_hf_nolan_secret_kept false

*create cb_hf_colm_after false
*create cb_hf_dagna_after false
```

---

## 3. Complete Scene File (`web/mygame/scenes/harwick/caldby/hold_the_fold.txt`)

```choicescript
*comment ====================================================================================
*comment HOLD THE FOLD (Caldby, Viscounty of Harwick)
*comment Level 2+ quest triggered on a later distinct-day arrival in Caldby (cb_hf_ready).
*comment Hook: The Bellwether back table (bellwether.txt); optional breadcrumb at The Gathering Hall.
*comment Backdrops: generic_village_inn, caldby, generic_village_gathering_hall, caldby_west_fold.
*comment ====================================================================================

*label cb_hf_meet_hursts
*set scenery_subplace "generic_village_inn"
*if (cb_hf_declined)
  Ewan Hurst is still at the back table with his splinted leg propped out, watching the door while Nolan and Lyle pack dry bread and smooth stones into an old canvas bag. When you walk over, Ewan lifts his chin.

  "Ready to take the job, ${name}? Five silver marks still stands if you'll go up with them before dark."
  *if (time_period = "Dusk")

    Light is already dropping beyond the leaded casements. Heading up now leaves time for only one quick fix at the fold before dark.
  *goto cb_hf_meet_menu
*set met_ewan_hurst true
*set met_nolan_hurst true
*set met_lyle_hurst true
You stop beside the plank bench. Up close, the older shepherd is a weathered man in his late fifties wearing a thick grey wool coat, his jaw set tight against the ache in his braced knee. The spearman is twenty or so, stocky with heavy dark brows and a stubbled chin; the slinger beside him looks barely seventeen, lean and freckled, eyeing your gear before he looks at your face.

"Sounds like you've got wolf trouble on the ridge," you say, resting a hand on the bench back. "If you're short on hands, I'm listening."

The stocky boy sets his whetstone down hard. "We don't need a hired nursemaid, Da."

"Shut your mouth, Nolan," the older man says without looking away from you. He blows out a slow breath and offers a calloused hand. "Ewan Hurst. That loud one is Nolan, and the quiet one is Lyle. What do folk call you?"

"${name}," you tell him, taking his hand.

"Well, ${name}, I won't dress it up," Ewan says bluntly. "Grey wolves out of the trees hit my west fold twice in four nights. Took four ewes. With my knee splinted like this I can't climb up there, and Harwick's levy pulled half the young shepherds off the ridge last month. These two mean to go up at sundown and hold the fence themselves."

Lyle shifts on the bench, glancing sideways at his brother. "Somebody has to, Da."

"I've got five silver marks pooled between myself and three neighbors," Ewan says, tapping a worn leather pouch inside his coat. "Go up to the west fold with them before dark. Hold the ewes through the night, and bring both my boys back alive. Five marks in your palm when you walk back through that door."
*if (time_period = "Dusk")

  Light is already fading outside the casements. If you head up right now, you will only have time for one quick fix at the fold before full dark.

*label cb_hf_meet_menu
*choice
  *if (not(cb_hf_asked_pens))
    # Ask why they don't drive the ewes into the village pens.
      *set cb_hf_asked_pens true
      "There's a walled paddock right on the square," you say, thumbing toward the door. "Why leave the flock up against the trees at all?"

      "Because there's sixty breeding ewes in that fold, ${name}, not six," Ewan says grimly. "Half of them belong to three neighbors whose own lads got called up by Harwick's levy to drive supply carts. Cram them into the muddy mule paddock and they'll break the rails or take hoof rot in three days. They have to hold the slope."

      "And we can hold it," Nolan mutters, thumbing the edge of his spearhead.

      *goto cb_hf_meet_menu
  *if (not(cb_hf_asked_wolves))
    # Ask how big a pack hit the fold.
      *set cb_hf_asked_wolves true
      "Four ewes in two nights is bold for ordinary hill wolves," you say, watching their faces. "How many came over the wall?"

      "Two or three," Ewan says, frowning. "Hungry ones, testing a broken hurdle along the west side."

      At the end of the bench, Nolan's jaw tightens a fraction and his eyes drop to the grain of the table. Lyle kicks his brother's boot once under the plank, quick and quiet, before either of them looks back up.

      *goto cb_hf_meet_menu
  # Take the job and head out tonight.@{show_stat_hints  [5 Silver Marks]|}
    *goto cb_hf_accept
  # Ask for a little time to get your gear together first.
    *set cb_hf_declined true
    "Give me a little time to sort my gear first," you say, stepping back from the bench. "If I'm standing in the cold all night, I want a hot bowl in me and my pack ready."

    Ewan nods once, practical as ever. "Fair enough, ${name}. We'll be right at this table while the light holds."

    *goto_scene harwick/caldby/bellwether cb_bw_hall
  # Turn it down and step away from the table.
    *set cb_hf_declined true
    "Chasing wolves in the dark with two stubborn boys isn't my kind of night," you say, stepping back from the bench.

    Ewan's shoulders sink half an inch, though he only gives a curt nod. "Fair enough. Nobody owes us a night in the cold."

    "Told you we didn't need him," Nolan says tightly, picking his whetstone back up.

    *goto_scene harwick/caldby/bellwether cb_bw_hall

*label cb_hf_accept
*set cb_hf_stage 1
*set cb_hf_on_fold false
*if (time_period = "Dusk")
  *set cb_hf_dusk_start true
  *set cb_hf_prep_max 1
*else
  *set cb_hf_dusk_start false
  *set cb_hf_prep_max 2
"Five silver marks, payable when we get back," you say. "Tell your boys to listen when the sun goes down and I'll stand the wall with them."

Ewan lets out a breath he looks like he has been holding since morning. "Done. Nolan, Lyle, get up to the west fold and check the hurdles. ${name} will meet you up there before dusk."

Nolan shoulders his ash spear without a word and heads for the door, Lyle hurrying at his heels with his sling coiled around one fist. Ewan settles back onto the bench with a grimace, rubbing his splinted knee. "I'll be right here by Dagna's hearth till morning. Don't let Nolan charge out on his own."
*page_break Step out onto Caldby's square…
*goto cb_hf_caldby_prep_hub

*comment ── CONTAINED VILLAGE PREP HUB ── Optional leads with Colm (if Hall open) and Dagna before climbing up.
*label cb_hf_caldby_prep_hub
*set scenery_subplace "caldby"
*gosub_scene harwick/caldby/caldby cb_hall_hours

[b]◈ CALDBY[/b]
*line_break
*if (weather_wet)
  Rain streaks down off the mountain flanks over the sloped gravel square and darkens the stone walls climbing the west ridge.
*elseif ((weather = "Snow") or (weather = "Sleet"))
  Wet snow sits along the stone walls climbing the west ridge, and the evergreens beyond stand pale and quiet.
*elseif (time_period = "Dusk")
  Evening light fades over the sloped gravel square as shadows lengthen out from the dark edge of the Azure Lake woods.
*else
  Daylight sits clear over Caldby's gravel square. Up the western track, stone sheepfolds step toward the dark evergreen edge of the Azure Lake woods.

Nolan and Lyle have already started up toward the West Slope Fold. You have a few minutes to ask around Caldby before following them up the track, or you can head straight up now.
*if (not(cb_ok_hall))
  Across the square, the heavy plank doors of The Gathering Hall stand ${cb_hall_closed_reason}.

*choice
  *if ((cb_ok_hall) and (not(cb_hf_prep_colm)))
    # Speak with @{(met_cb_head) Colm Wetherby|the village head} at The Gathering Hall. [~10 min]
      *goto cb_hf_lead_colm
  *if (not(cb_hf_prep_dagna))
    # Ask @{(met_dagna) Dagna Copperpot|the innkeeper} about the wolves. [~5 min]
      *goto cb_hf_lead_dagna
  # Follow Nolan and Lyle up to the West Slope Fold. [~10 min]
    *goto cb_hf_climb_fold
  # Wait until dusk and climb straight up to the fold.
    *goto cb_hf_wait_to_dusk

*label cb_hf_lead_colm
*set scenery_subplace "generic_village_gathering_hall"
*set cb_hf_prep_colm true
*set hours_to_pass 0
*set minutes_to_pass 10
*set time_advance_call_id "cb_hf_lead_colm"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen

[b]◈ THE GATHERING HALL[/b]
*line_break
*if (not(met_cb_head))
  *set met_cb_head true
  *set cb_hall_seen true
  *set cb_gh_gave_name true
  A stocky, broad man in his late fifties sits behind the front trestle table in a sheepskin waistcoat, a carved horn whistle hanging at his collar. "Colm Wetherby, village head," he says with a curt nod as you step up and give your name. "What brings you in, ${name}?"
*else
  Colm Wetherby is behind the front trestle table checking flock marks against a notched stick. He sets his charcoal down and looks up as you approach.

"Ewan Hurst hired me to stand the west fold tonight," you tell him. "He left a few things out. What's really riding on that flock?"

Colm lets out a short breath through his nose. "More than Ewan's pride, ${name}. Three neighbor families folded their breeding ewes in with his when Harwick's levy called their sons up for cart duty. Worse, Ewan pledged this season's whole clip to a Harwick wool buyer to cover winter feed. If the wolves break that pen tonight, four families go short."

He taps a folded slip of paper tucked under a stone on his table. "And here's why Nolan is spoiling for a fight. Harwick's quartermaster put Nolan's name on the next levy roll because Ewan refused to hand over his best mule. The boy thinks if he kills the pack leader and proves the ridge falls apart without him, I can argue an exemption for him at Harwick. He's half right, and wholly stupid about how to stay alive long enough to see it."

"Anything up on that slope I can put to use?" you ask.

"Charcoal burners stacked dry pine brush just inside the trees west of the fold," Colm says. "Good resin in it. Burns hot and smokes thick."
*page_break Walk back out onto Caldby's square…
*goto cb_hf_caldby_prep_hub

*label cb_hf_lead_dagna
*set scenery_subplace "generic_village_inn"
*set cb_hf_prep_dagna true
*set met_dagna true
*set hours_to_pass 0
*set minutes_to_pass 5
*set time_advance_call_id "cb_hf_lead_dagna"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen

[b]◈ THE BELLWETHER[/b]
*line_break
Dagna Copperpot is wiping pewter mugs behind the sideboard while Ewan sits quietly by the far bench nursing cold tea. You lean on the plank out of Ewan's earshot. "You've watched these hills long enough, Dagna. What actually turns Caldby's wolves?"

Dagna glances once toward Ewan's hunched back and lowers her voice. "No sheep of mine up there, ${name}, so take it for plain tavern talk. Ordinary hill wolves hate two things: stinging pine smoke in their noses and loud iron clatter echoing off stone. You don't always have to bleed them to break their nerve, long as they don't smell fresh carrion waiting for them."

She sets a mug down with a flat clink. "And watch young Lyle. The lad can knock a crow off a post with that sling when his feet are behind a stone wall. Out in open grass, he forgets to shoot and runs right after his brother."
*page_break Step back out onto Caldby's square…
*goto cb_hf_caldby_prep_hub

*comment ── BEAT 1: WEST SLOPE FOLD (DAYLIGHT / HASTY DUSK PREP) ──
*label cb_hf_climb_fold
*set scenery_subplace "caldby_west_fold"
*set exposure_base_mins 10
*gosub_scene calendar calc_exposure
*set hours_to_pass 0
*set minutes_to_pass 10
*set time_advance_call_id "cb_hf_climb_fold"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*goto cb_hf_fold_day

*label cb_hf_fold_day
*set scenery_subplace "caldby_west_fold"
*set cb_hf_on_fold true

[b]◈ THE WEST SLOPE FOLD[/b]
*line_break
A narrow pasture track climbs ten minutes west of Caldby's square to a broad stone sheepfold perched thirty paces from the black pine wall of the Azure Lake woods. Inside, sixty speckled ewes crop short turf nervously, ears twitching toward the trees. Along the western wall, a section of woven hazel hurdles has been shoved inward, leaving a ragged gap wide enough for three wolves abreast. Behind the near wall rises a low grassy bank overlooking the whole pen, and a gaunt grey herd dog strains quietly at a short chain beside the gate.

Nolan paces outside the broken hurdle, testing the grip of his ash spear, while Lyle sits perched on the near wall turning smooth river stones in his fingers.
*if (cb_hf_dusk_start)

  "You cut it close," Nolan calls over his shoulder, glancing at the darkening ridge. "Light's going fast. We've got time for one quick job before they come."
*else

  "Came up early, did you?" Nolan calls over his shoulder, chin lifted. "Nothing's moving till the light drops."

*label cb_hf_fold_day_menu
*if (cb_hf_prep_count >= cb_hf_prep_max)
  The last light slips down behind the bare peaks above the wood. No daylight left for more work.
  *page_break Take your place as dusk falls…
  *goto cb_hf_dusk_pack
*temp cb_hf_left (cb_hf_prep_max - cb_hf_prep_count)
*temp cb_hf_mend_can false
*temp cb_hf_mend_tag ""
*gosub_scene dungeon dg_spell_source "mending" "Mending" 10 "cantrip"
*if (dg_ss_can)
  *set cb_hf_mend_can true
  *set cb_hf_mend_tag dg_ss_tag
*temp cb_hf_swa_can false
*temp cb_hf_swa_tag ""
*gosub_scene dungeon dg_spell_source "speak_with_animals" "Speak with Animals" 5 "ritual"
*if (dg_ss_can)
  *set cb_hf_swa_can true
  *set cb_hf_swa_tag dg_ss_tag
*temp cb_hf_wall_hint ""
*if (show_stat_hints)
  *set cb_hf_wall_hint " [Athl / Inv / SoH DC 12]"
  *if (has_tool_kit)
    *set cb_hf_wall_hint " [Athl / Inv / SoH DC 12, Repair Kit +1]"
*temp cb_hf_fire_hint ""
*if (show_stat_hints)
  *set cb_hf_fire_hint " [Surv DC 13 or Oil / Torch]"
  *if (cb_hf_prep_colm)
    *set cb_hf_fire_hint " [Surv DC 13, Adv or Oil / Torch]"
*temp cb_hf_boys_hint ""
*if (show_stat_hints)
  *set cb_hf_boys_hint " [Pers / Intim DC 13]"
  *if ((cb_hf_prep_colm) or (cb_hf_knows_bait))
    *set cb_hf_boys_hint " [Pers / Intim DC 13, Adv]"

*choice
  *if (not(cb_hf_wall_tried))
    # Mend the broken west hurdle. [~20 min]${cb_hf_wall_hint}
      *goto cb_hf_prep_wall_act
  *if ((not(cb_hf_wall_tried)) and (cb_hf_mend_can))
    # Cast Mending on the split hurdle rails. [${cb_hf_mend_tag}]
      *goto cb_hf_prep_wall_mending
  *if (not(cb_hf_tracks_tried))
    # Read the tracks around the west gap. [~20 min]@{show_stat_hints  [Surv / Nat DC 12]|}
      *goto cb_hf_prep_tracks_act
  *if ((not(cb_hf_tracks_tried)) and (cb_hf_swa_can))
    # Ask Ewan's dog what came from the trees. [${cb_hf_swa_tag}]
      *goto cb_hf_prep_tracks_swa
  *if (not(cb_hf_fire_tried))
    # Stack pine brush along the trees. [~20 min]${cb_hf_fire_hint}
      *goto cb_hf_prep_fire_act
  *if (not(cb_hf_boys_tried))
    # Talk sense into Nolan and Lyle. [~20 min]${cb_hf_boys_hint}
      *goto cb_hf_prep_boys_act
  # Hold the wall and wait for dusk.
    *goto cb_hf_wait_to_dusk

*label cb_hf_prep_wall_act
*set check_task_type "repair"
*gosub_scene dice_engine roll_skill_check 12 "athletics" "" "investigation" "" "sleight_of_hand" ""
*if (not(cb_hf_wall_tried))
  *set cb_hf_wall_tried true
  *set cb_hf_prep_count (cb_hf_prep_count + 1)
  *if (check_success)
    *set cb_hf_prep_wall true
*set exposure_base_mins 20
*gosub_scene calendar calc_exposure
*set hours_to_pass 0
*set minutes_to_pass 20
*set time_advance_call_id "cb_hf_prep_wall"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*if (cb_hf_prep_wall)
  You haul two spare ash rails off the dry stack, wedge the loose fieldstones firm, and lash the sagging hazel hurdle tight until the wide breach narrows to a single choked gap one man can hold. Even Nolan stops pacing long enough to test the crossbar with his heel and give a grudging nod.
*else
  You brace your weight against the sagging hurdle to force a spare rail into place, and the dry ash snaps clean across with a loud crack. The ewes bolt to the far corner in a wave of bleating wool. Twenty minutes are gone, and the west gap stands just as wide as you found it.

*goto cb_hf_fold_day_menu

*label cb_hf_prep_wall_mending
*gosub_scene dungeon dg_spell_source "mending" "Mending" 10 "cantrip"
*gosub_scene dungeon dg_spell_cast "mending"
*if (not(cb_hf_wall_tried))
  *set cb_hf_wall_tried true
  *set cb_hf_prep_wall true
  *set cb_hf_prep_count (cb_hf_prep_count + 1)
*set exposure_base_mins 10
*gosub_scene calendar calc_exposure
*set hours_to_pass 0
*set minutes_to_pass 10
*set time_advance_call_id "cb_hf_prep_wall_mend"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
You lay your palms over the splintered ash rails and trace the slow working of Mending along each crack. Split wood pulls shut grain by grain without a sound, leaving the hurdle tighter than the day it was cut, narrowed to one clean gap at the center. Lyle stares with wide eyes and mutters under his breath, while Nolan steps back half a pace and crosses his arms.

*goto cb_hf_fold_day_menu

*label cb_hf_prep_tracks_act
*gosub_scene dice_engine roll_skill_check 12 "survival" "" "nature" "" "" ""
*if (not(cb_hf_tracks_tried))
  *set cb_hf_tracks_tried true
  *set cb_hf_prep_count (cb_hf_prep_count + 1)
  *if (check_success)
    *set cb_hf_prep_tracks true
    *set cb_hf_knows_bait true
*set exposure_base_mins 20
*gosub_scene calendar calc_exposure
*set hours_to_pass 0
*set minutes_to_pass 20
*set time_advance_call_id "cb_hf_prep_tracks"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*if (cb_hf_knows_bait)
  You crouch outside the broken hurdle and trace the muddy turf ten paces toward the pines. Half-buried under a kicked pile of ferns lie the chewed ribs and stained fleece of a stillborn lamb, dragged there with a hemp cord still knotted around one hock. Around the bones, deep pawprints twice the width of the others cut clean through the smaller tracks of three lean hill wolves.

  You stand up holding the knotted hemp cord. "Four wolves, Nolan. One of them is huge, and it's not here by accident. You baited the gap."

  Nolan's face goes dull red. He glances quickly toward the village below and drops his voice to a hiss. "Keep your voice down. Two nights ago I thought if I drew the big one close in the moonlight, I could put a spear through it and end it. It didn't come alone. Don't tell Da."
*else
  You sweep the turf outside the gap for twenty minutes, but sixty hooves have churned the wet grass into a soup of prints. You spot wolf tracks heading back into the pines, yet you cannot tell how many came over the wall or what drew them to this exact corner.

*goto cb_hf_fold_day_menu

*label cb_hf_prep_tracks_swa
*gosub_scene dungeon dg_spell_source "speak_with_animals" "Speak with Animals" 5 "ritual"
*temp swa_mins 5
*if (dg_ss_cost = "ritual")
  *set swa_mins 15
*gosub_scene dungeon dg_spell_cast "speak_with_animals"
*if (not(cb_hf_tracks_tried))
  *set cb_hf_tracks_tried true
  *set cb_hf_prep_tracks true
  *set cb_hf_knows_bait true
  *set cb_hf_prep_count (cb_hf_prep_count + 1)
*set exposure_base_mins swa_mins
*gosub_scene calendar calc_exposure
*set hours_to_pass 0
*set minutes_to_pass swa_mins
*set time_advance_call_id "cb_hf_prep_tracks_swa"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*if (dg_ss_cost = "active")
  The spell is still on you from earlier. You crouch beside the gaunt grey herd dog at the gate and meet its amber eyes.
*elseif (dg_ss_cost = "ritual")
  You spend ten quiet minutes murmuring the ritual cadence of Speak with Animals beside the gate, then crouch down to meet the gaunt grey herd dog's amber eyes.
*elseif (dg_ss_cost = "scroll")
  You break the seal on your Animal Speech scroll, let the inked lines fade into the air, and crouch beside the gaunt grey herd dog at the gate.
*else
  You speak the quiet words of Speak with Animals and crouch beside the gaunt grey herd dog at the gate.

Its low whine resolves into sharp, anxious barks. [i]Loud boy dragged dead little sheep outside the wall two darks ago. Stupid smell. Brought the big grey leader with the torn ear and three lean shadows straight to our fence. They come back when the sun drops. Big one is not afraid of sticks.[/i]

You stand up and look straight at Nolan by the gap. "Your dog tells a fuller story than you did. A dead lamb two nights ago, and a big scarred grey alpha with three lean wolves behind it."

Nolan's jaw drops, his face flushing dark red. "Bloody hell. Keep your voice down. I thought I could spear the leader myself and end it. Don't tell Da."

*goto cb_hf_fold_day_menu

*label cb_hf_prep_fire_act
*if ((has_lamp_oil) or (has_pitch_torch))
  *if (weather_wet)
    The pine needles outside the wall are soaked through in this rain. An open ground fire will not last once the fight starts, though lamp oil or a pitch torch packed under the dry lee of the wall will still raise thick smoke to turn the pack.
  *else
    Resinous pine brush sits piled just inside the trees, and oil or a pitch torch from your pack will let you lay two fast-catching fire piles beside the gap without guessing at damp kindling.
  *choice
    *if (has_lamp_oil)
      # Use a flask of Oil to soak the pine brush cleanly. [Spends 1 Oil, ~20 min]
        *if (not(cb_hf_fire_tried))
          *gosub_scene equipment sell_gear "lamp_oil"
          *set cb_hf_fire_tried true
          *set cb_hf_prep_fire true
          *set cb_hf_prep_count (cb_hf_prep_count + 1)
        *goto cb_hf_prep_fire_done
    *if (has_pitch_torch)
      # Wedge a Torch into the pine brush to guarantee a flare. [Spends 1 Torch, ~20 min]
        *if (not(cb_hf_fire_tried))
          *gosub_scene equipment sell_gear "pitch_torch"
          *set cb_hf_fire_tried true
          *set cb_hf_prep_fire true
          *set cb_hf_prep_count (cb_hf_prep_count + 1)
        *goto cb_hf_prep_fire_done
    # Gather dry resin knots by hand and save your supplies. [~20 min]@{show_stat_hints  [Surv DC 13@{(cb_hf_prep_colm) , Adv|}]|}
      *goto cb_hf_prep_fire_roll
*goto cb_hf_prep_fire_roll

*label cb_hf_prep_fire_roll
*if (cb_hf_prep_colm)
  *set advantage true
*gosub_scene dice_engine roll_skill_check 13 "survival" "" "" "" "" ""
*if (not(cb_hf_fire_tried))
  *set cb_hf_fire_tried true
  *set cb_hf_prep_count (cb_hf_prep_count + 1)
  *if (check_success)
    *set cb_hf_prep_fire true
*goto cb_hf_prep_fire_done

*label cb_hf_prep_fire_done
*set exposure_base_mins 20
*gosub_scene calendar calc_exposure
*set hours_to_pass 0
*set minutes_to_pass 20
*set time_advance_call_id "cb_hf_prep_fire"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*if (cb_hf_prep_fire)
  *if (weather_wet)
    The pine needles outside the wall are soaked through in this rain. An open ground fire will not live five minutes once a fight starts, so you drag resinous knots from the trees and pack two tight smudge bundles under the dry lee of the wall, ready to belch blinding pine smoke across the gap at dusk.
  *else
    You haul armfuls of resinous pine brush from the wood edge and stack two tight fire piles flanking the west gap, tucked with dry kindling and ready to flare at a spark.
*else
  You gather brush from the timberline and try to bed down a pair of fire piles, but the green needles refuse to catch and collapse into a wet heap. Twenty minutes slip away with nothing left ready to burn.

*goto cb_hf_fold_day_menu

*label cb_hf_prep_boys_act
*if ((cb_hf_prep_colm) or (cb_hf_knows_bait))
  *set advantage true
*gosub_scene dice_engine roll_skill_check 13 "persuasion" "" "intimidation" "" "" ""
*if (not(cb_hf_boys_tried))
  *set cb_hf_boys_tried true
  *set cb_hf_prep_count (cb_hf_prep_count + 1)
  *if (check_success)
    *set cb_hf_boys_steady true
*set exposure_base_mins 20
*gosub_scene calendar calc_exposure
*set hours_to_pass 0
*set minutes_to_pass 20
*set time_advance_call_id "cb_hf_prep_boys"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*if (cb_hf_boys_steady)
  *if (cb_hf_prep_colm)
    "Colm told me Harwick put your name on the next levy roll," you say quietly, stepping in beside Nolan. "Getting your throat torn open outside this wall won't keep you off a supply cart, and it leaves Lyle to carry you home."
  *elseif (cb_hf_knows_bait)
    "You already brought a scarred alpha to your own doorstep with that lamb," you tell Nolan, keeping your voice low enough that Lyle barely catches it. "If you charge out there alone, you hand it two more meals."
  *else
    "Standing out in the open grass doesn't make you brave, Nolan," you say evenly. "It just puts a wolf at your back while your little brother jumps off the wall to save you."

  Nolan's grip tightens on the ash shaft for three slow heartbeats. Beside him, Lyle quietly clears his throat. "He's right, Nolan. I can hit anything that crosses the gap from up on the bank."

  Nolan exhales through his teeth and steps back behind the wall. "Fine. We hold the line beside you. Stay up on the bank, Lyle, and don't come down."
*else
  "Listen to me," you say, stepping toward the gap. "Stay behind the wall when they come and let me take the first rush."

  Nolan's chin comes up hard, his pride stung raw. "My father pays you to stand beside us, not boss us off our own ground. I know where they broke through, and I'm meeting them right here."

  Lyle hesitates, then hops down off the wall to stand two paces behind his brother's shoulder. Neither of them is listening to any more lectures tonight.

*goto cb_hf_fold_day_menu

*comment ── WAIT TO DUSK / NIGHT TRANSITION ── Advances cleanly into early night (20:00 if earlier, else +30m).
*label cb_hf_wait_to_dusk
*set scenery_subplace "caldby_west_fold"
*temp cb_hf_wait_mins 30
*if (clock_hour < 20)
  *set cb_hf_wait_mins (((20 - clock_hour) * 60) - clock_minute)
  *if (cb_hf_wait_mins < 30)
    *set cb_hf_wait_mins 30
  *if (cb_hf_wait_mins > 240)
    *comment Jump morning/midday waits straight to 19:30 dusk instead of waiting all the way to 20:00.
    *set cb_hf_wait_mins (((19 - clock_hour) * 60) + (30 - clock_minute))
    *if (cb_hf_wait_mins < 30)
      *set cb_hf_wait_mins 30
*set exposure_base_mins cb_hf_wait_mins
*gosub_scene calendar calc_exposure
*set hours_to_pass ((cb_hf_wait_mins - (cb_hf_wait_mins modulo 60)) / 60)
*set minutes_to_pass (cb_hf_wait_mins modulo 60)
*set time_advance_call_id "cb_hf_wait_dusk"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*goto cb_hf_dusk_pack

*comment ── BEAT 2: DUSK PACK ARRIVES (APPROACH BEAT BEFORE COMBAT) ──
*label cb_hf_dusk_pack
*set scenery_subplace "caldby_west_fold"
*set cb_hf_stage 2
*gosub_scene calendar ensure_navigable_weather
*if (not(cb_hf_on_fold))
  *set cb_hf_on_fold true
  [b]◈ THE WEST SLOPE FOLD[/b]
  *line_break
Twilight drains off the bare ridges, leaving the Azure Lake timberline a solid wall of black. The tethered herd dog at the gate stops pacing, lowers its head, and lets out one deep, rumbling growl. Behind you, the sixty ewes crowd tight into the eastern corner in a nervous shuffle of hooves.
*if (weather_wet)

  Cold rain drives across the slope, plastering wool and hair flat and turning the grass outside the gap slick.
*elseif ((weather = "Snow") or (weather = "Sleet"))

  Biting snow sweeps off the ridges, riming the stone wall and turning breath into sharp white plumes.
*else

  Cold hill air drops off the peaks, carrying the sharp tang of pine resin and wet fleece.

Out of the shadow of the pines slip four low shapes. Three lean hill wolves fan out silently along the grass. Between them stalks a massive, scarred grey alpha with a torn ear and broad chest, muzzle low, tracking straight toward the broken west corner.
*if (cb_hf_boys_steady)

  Beside you behind the stone wall, Nolan plants his boots and levels his ash spear without a word, while Lyle settles one knee onto the raised turf bank behind cover with a stone seated in his sling.
*else

  Ahead of the wall, Nolan steps straight out into the open grass with his spear couched, muttering a curse under his breath as Lyle scrambles close behind him with his sling swinging.

The scarred alpha halts twenty paces out, yellow eyes locked on the gap, muscles coiling for the rush.

*temp d_dc 14
*if (cb_hf_knows_bait)
  *set d_dc 12
*temp cb_hf_deter_hint ""
*if (show_stat_hints)
  *set cb_hf_deter_hint ((" [Anim Hand / Intim DC " & d_dc) & "]")
  *if ((cb_hf_prep_fire) and (cb_hf_prep_wall))
    *set cb_hf_deter_hint ((" [Anim Hand / Intim DC " & d_dc) & ", Adv]")
*temp cb_hf_amb_hint ""
*if (show_stat_hints)
  *set cb_hf_amb_hint " [Stl / Per DC 13]"
  *if ((cb_hf_prep_tracks) or (cb_hf_boys_steady))
    *set cb_hf_amb_hint " [Stl / Per DC 13, Adv]"
*temp cb_hf_cf_can false
*temp cb_hf_cf_tag ""
*if (cb_hf_prep_fire)
  *gosub_scene dungeon dg_spell_source "control_flames" "Control Flames" 0 "cantrip"
  *if (dg_ss_can)
    *set cb_hf_cf_can true
    *set cb_hf_cf_tag dg_ss_tag
*temp cb_hf_mi_can false
*temp cb_hf_mi_tag ""
*gosub_scene dungeon dg_spell_source "minor_illusion" "Minor Illusion" 0 "cantrip"
*if (dg_ss_can)
  *set cb_hf_mi_can true
  *set cb_hf_mi_tag dg_ss_tag
*temp cb_hf_dswa_can false
*temp cb_hf_dswa_tag ""
*gosub_scene dungeon dg_spell_source "speak_with_animals" "Speak with Animals" 0 "spell"
*if (dg_ss_can)
  *set cb_hf_dswa_can true
  *set cb_hf_dswa_tag dg_ss_tag

*choice
  # Drive the pack back with smoke and clatter.${cb_hf_deter_hint}
    *goto cb_hf_app_deter
  *if (cb_hf_cf_can)
    # Roar the brushfires up across the gap. [${cb_hf_cf_tag}]@{show_stat_hints  [Arc / Intim DC 11]|}
      *goto cb_hf_app_deter_cf
  *if (cb_hf_mi_can)
    # Raise baying hounds and shouts in the trees. [${cb_hf_mi_tag}]@{show_stat_hints  [Arc / Dec DC 12]|}
      *goto cb_hf_app_deter_mi
  *if (cb_hf_dswa_can)
    # Challenge the scarred alpha directly. [${cb_hf_dswa_tag}]@{show_stat_hints  [Intim / Pers DC 13]|}
      *goto cb_hf_app_deter_swa
  # Hold quiet behind the wall and ambush the alpha.${cb_hf_amb_hint}
    *goto cb_hf_app_ambush
  # Step into the gap ahead of the boys and meet them.
    *goto cb_hf_app_direct
  # Pull Nolan and Lyle back to Caldby before the pack hits.@{show_stat_hints  [Pers / Intim DC 11]|}
    *goto cb_hf_app_retreat

*label cb_hf_app_deter
*temp deter_dc 14
*if (cb_hf_knows_bait)
  *set deter_dc 12
*if ((cb_hf_prep_fire) and (cb_hf_prep_wall))
  *set advantage true
*gosub_scene dice_engine roll_skill_check deter_dc "animal_handling" "" "intimidation" "" "" ""
*if (check_success)
  *if ((cb_hf_prep_fire) and (cb_hf_knows_bait))
    You kick a live brand straight into the stacked pine brush and right over the lamb bones Nolan dragged outside the gap. Thick, stinging smoke roars up into the wind while you hammer iron against the wall in a sharp, ringing clatter.
  *elseif (cb_hf_prep_fire)
    You kick a live brand straight into the stacked pine brush flanking the gap. Thick, stinging pine smoke roars up into the wind while you hammer iron against the wall in a sharp, ringing clatter.
  *else
    You swing a flaring brand wide across the gap and hammer iron against the stone wall in a sharp, ringing clatter that carries up the whole hillside.
  *if (roll_boon_used = "thaumaturgy")
    Your voice booms three times natural volume off the bare rock ridges above, rolling through the pines like a horn blast.

  The three lean hill wolves flatten their ears, whirl on the wet grass, and bolt headlong back into the timberline. The scarred grey alpha holds its ground for two long heartbeats, lips peeled back over yellow fangs as the stinging smoke rolls straight into its muzzle and buries the scent of the flock. Then it drops its tail, turns, and lopes away up the dark slope toward the wild deer trails.

  For three seconds Nolan stares after the vanishing shadows, knuckles white on his spear. "You let it run," he breathes, half angry.

  "And every single ewe is still breathing," Lyle says quietly, letting his sling drop. "So are we."

  Nolan looks back at the quiet fold, lets out a long breath, and lowers his spearhead.
  *goto cb_hf_deter_secret_gate
*set cb_hf_enemy_adv true
Your shout and clatter carry too high. Instead of turning the wolves, the sudden racket panics the flock behind you; sixty ewes slam straight into the timber hurdle with a deafening crash. The scarred grey alpha seizes the chaos without a pause, bounding low across the grass with its pack surging right on its flanks.
*page_break Hold the gap…
*goto cb_hf_fight

*label cb_hf_app_deter_cf
*gosub_scene dungeon dg_spell_source "control_flames" "Control Flames" 0 "cantrip"
*gosub_scene dungeon dg_spell_cast "control_flames"
*gosub_scene dice_engine roll_skill_check 11 "arcana" "" "intimidation" "" "" ""
*if (check_success)
  *if (cb_hf_knows_bait)
    You snap a hand forward and seize the glowing pine brush beside the gap with Control Flames. Orange fire leaps six feet high in an instant, rolling a blistering wall of thick smoke straight over Nolan's bait pit and into the advancing pack.
  *else
    You snap a hand forward and seize the glowing pine brush beside the gap with Control Flames. Orange fire leaps six feet high in an instant, rolling a blistering wall of thick smoke straight across the opening and into the advancing pack.

  The three younger wolves yelp and scatter into the woods; the scarred alpha recoils from the sudden blaze, sneezing through the smoke, and breaks away up the ridge for good.

  Nolan shields his eyes from the glare, staring as the last grey tail disappears into the pines. "Bloody hell," he mutters, letting his spear point drop. "Guess that settles it."
  *goto cb_hf_deter_secret_gate
*set cb_hf_enemy_adv true
The flame flares crookedly inward instead of out, spooking the ewes into the hurdle while the scarred alpha darts around the glare and charges straight through the breach.
*page_break Hold the gap…
*goto cb_hf_fight

*label cb_hf_app_deter_mi
*gosub_scene dungeon dg_spell_source "minor_illusion" "Minor Illusion" 0 "cantrip"
*gosub_scene dungeon dg_spell_cast "minor_illusion"
*gosub_scene dice_engine roll_skill_check 12 "arcana" "" "deception" "" "" ""
*if (check_success)
  You flick a silent hand toward the dark trees behind the pack. Instantly the black timberline erupts with the baying of six hunting hounds, cracking branches, and rough shouting voices closing straight on the wolves' rear. Every head in the pack snaps round at once. Thinking themselves boxed between the stone wall and a full hunting party, the three hill wolves break first, and the scarred alpha cuts uphill after them, vanishing over the ridge without a backward glance.

  Lyle blinks into the silent woods and looks at you with quiet awe. "Didn't even spill a drop of blood."
  *goto cb_hf_deter_secret_gate
*set cb_hf_enemy_adv true
The phantom barking rings thin and hollow against the hill wind. The scarred alpha barely twitches an ear before dropping its head and driving straight at the gap ahead of its pack.
*page_break Hold the gap…
*goto cb_hf_fight

*label cb_hf_app_deter_swa
*gosub_scene dungeon dg_spell_source "speak_with_animals" "Speak with Animals" 0 "spell"
*gosub_scene dungeon dg_spell_cast "speak_with_animals"
*gosub_scene dice_engine roll_skill_check 13 "intimidation" "" "persuasion" "" "" ""
*if (check_success)
  *if (dg_ss_cost = "active")
    With the spell still holding on you, you step to the edge of the stone wall and meet the scarred alpha's yellow gaze.
  *elseif (dg_ss_cost = "scroll")
    You tear open the Animal Speech scroll, catch the spell as the ink dissolves, and step to the wall to meet the scarred alpha's yellow gaze.
  *else
    You speak the low words of Speak with Animals, step to the edge of the stone wall, and meet the scarred alpha's yellow gaze.

  *if (cb_hf_knows_bait)
    You growl back in its own harsh cadence: the dead lamb is gone, the wall holds fire and iron, and three lean hunters will die in the mud tonight if it crosses that wall.
  *else
    You growl back in its own harsh cadence: this fold holds fire, iron, and no easy meat, and three lean hunters will die in the mud tonight if it crosses that wall.

  The big grey wolf bares its teeth, weighing the bristling posture in the gap against the empty belly under its ribs. At last it huffs once, low in its chest, turns its scarred shoulder, and trots back into the pines with the three younger wolves slinking at its heels.

  Nolan lowers his spear slowly, staring at you. "What in the name of the Sun did you just say to it?"
  *goto cb_hf_deter_secret_gate
*set cb_hf_enemy_adv true
The scarred alpha answers your warning with a ragged snarl of its own, too hungry to yield. It surges straight forward before you can draw back from the wall.
*page_break Hold the gap…
*goto cb_hf_fight

*label cb_hf_deter_secret_gate
*set cb_hf_nolan_alive true
*set cb_hf_lyle_alive true
*if (cb_hf_knows_bait)
  *choice
    # Keep Nolan's bait secret between the two of you.
      *set cb_hf_nolan_secret_kept true
      As Lyle checks the gate latch behind you, you stop beside Nolan at the turn of the track. "No sense telling Ewan about the lamb," you say quietly. "The pack's broken and you've still got both legs under you. Just don't try a stunt like that again."

      Nolan stares at his boots for a beat, then meets your eyes with real respect. "Won't happen again, ${name}. And when we get down to the shed, I'm putting two sacks of my own clipped wool onto your shoulder on top of Da's silver."
      *page_break Walk back down to The Bellwether…
      *goto cb_hf_end_deterred
    # Tell Ewan the truth about the bait down at the inn.
      *page_break Walk back down to The Bellwether…
      *goto cb_hf_end_deterred
*page_break Walk back down to The Bellwether…
*goto cb_hf_end_deterred

*label cb_hf_app_ambush
*if ((cb_hf_prep_tracks) or (cb_hf_boys_steady))
  *set advantage true
*gosub_scene dice_engine roll_skill_check 13 "stealth" "" "perception" "" "" ""
*if (check_success)
  *set cb_hf_alpha_wounded true
  You hold utterly still behind the stone wall, motioning Nolan down with one flat hand until the scarred alpha commits its weight to the narrow opening. The moment its forepaws clear the gap, you loose your opening strike right alongside Lyle's whistling sling stone. The big wolf yelps as the blow tears across its shoulder, stumbling sideways before the pack can even close.
  *page_break Fight the pack…
  *goto cb_hf_fight
*set cb_hf_enemy_adv true
*if (cb_hf_boys_steady)
  A loose coping stone slips beneath your elbow and clatters loud down the outer face of the wall.
*else
  Before the pack even reaches the gap, Nolan lets out a tight shout and lunges early off his heels.

The scarred alpha snaps its head up at once and veers sideways, sending two lean wolves fanning wide around the flanks while it charges straight at the opening before you can set your feet.
*page_break Defend yourself…
*goto cb_hf_fight

*label cb_hf_app_direct
You step straight into the mouth of the gap ahead of Nolan and Lyle, your ${weapon_prose} ready and your stance planted wide on the turf. If the pack wants the ewes or the boys behind you, they have to come through you first. The scarred grey alpha drops its head, bares its fangs, and charges.
*page_break Face the pack…
*goto cb_hf_fight

*label cb_hf_app_retreat
*gosub_scene dice_engine roll_skill_check 11 "persuasion" "" "intimidation" "" "" ""
*if (check_success)
  "Look at the size of that lead wolf, Nolan," you snap, catching his coat sleeve hard. "Four of them in the dark and your brother's seventeen. Leave the ewes and get down the lane while you still can."

  Nolan starts to pull away, catches sight of Lyle's pale face beside him, and curses fiercely under his breath. Together you haul both boys back over the near wall and run for the lower cottages as the pack pours through the gap behind you into a storm of panicked bleating.
  *page_break Walk down to Caldby…
  *goto cb_hf_end_fold_lost
"We're pulling back!" you call, grabbing at Nolan's arm. "Leave the fold!"

"Not on my life!" Nolan tears his wool sleeve out of your fingers and charges straight into the dark opening with his ash spear lowered, Lyle scrambling after him with a frightened shout. The pack closes in a blur of grey fur and bared teeth.
*choice
  # Charge in after them before the pack drags Nolan down.
    *set cb_hf_enemy_adv true
    You swear under your breath and sprint straight into the gap behind Nolan as the scarred alpha lunges out of the dark.
    *page_break Fight the pack…
    *goto cb_hf_fight
  # Leave him to his pride and head back to Caldby.
    *set cb_hf_nolan_abandoned true
    You halt at the turn of the track as a spear cracks against stone and snarls tear open the dark behind the fold wall. You turn your back and walk down toward Caldby's lighted shutters.
    *page_break Reach Caldby…
    *goto cb_hf_end_fold_lost

*comment ── BEAT 3: LETHAL NIGHT FIGHT (4 WOLVES + 2 HURST ALLIES) ──
*label cb_hf_fight
*set scenery_combat_place "caldby_west_fold"
*set combat_open_sky true
*set combat_player_can_die true
*set combat_no_flee false
*if (cb_hf_enemy_adv)
  *set combat_enemy_advantage true

*comment Enemies: Scarred Grey Alpha + 2 Hill Wolves Round 1, 3rd Hill Wolf arrives Round 2.
*set combat_enemy_count 4
*set combat_lib_1 "beast"
*set combat_enemy_name_override "Scarred Grey Alpha"
*set combat_enemy_epithet_override "the scarred grey alpha"
*if (cb_hf_alpha_wounded)
  *set combat_enemy_hp_override 22
*else
  *set combat_enemy_hp_override 28
*set combat_enemy_ac_override 13
*set combat_enemy_atk_override 5
*set combat_enemy_range 1

*set combat_lib_2 "beast"
*set combat_enemy2_name_override "Hill Wolf"
*set combat_enemy2_epithet_override "the first hill wolf"
*set combat_enemy2_hp_override 13
*set combat_enemy2_ac_override 12
*set combat_enemy2_atk_override 4
*set combat_enemy2_range 1

*set combat_lib_3 "beast"
*set combat_enemy3_name_override "Hill Wolf"
*set combat_enemy3_epithet_override "the second hill wolf"
*set combat_enemy3_hp_override 13
*set combat_enemy3_ac_override 12
*set combat_enemy3_atk_override 4
*set combat_enemy3_range 2

*set combat_lib_4 "beast"
*set combat_enemy4_name_override "Hill Wolf"
*set combat_enemy4_epithet_override "the third hill wolf"
*set combat_enemy4_hp_override 13
*set combat_enemy4_ac_override 12
*set combat_enemy4_atk_override 4
*set combat_enemy4_arrives 2
*set combat_enemy4_enters_at 2

*comment Allies: Nolan Hurst (guard, 2026-12-11 overrides) + Lyle Hurst (slinger, 2026-12-11 overrides).
*set combat_ally_count 2
*set combat_ally_lib_1 "guard"
*set combat_ally1_name_override "Nolan Hurst"
*set combat_ally1_epithet_override "Nolan"
*set combat_ally1_hp_override 18
*set combat_ally1_ac_override 12
*set combat_ally1_atk_override 4
*if (cb_hf_boys_steady)
  *set combat_ally1_range 1
*else
  *set combat_ally1_range 0

*set combat_ally_lib_2 "slinger"
*set combat_ally2_name_override "Lyle Hurst"
*set combat_ally2_epithet_override "Lyle"
*set combat_ally2_hp_override 12
*set combat_ally2_ac_override 11
*set combat_ally2_atk_override 4
*if (cb_hf_boys_steady)
  *set combat_ally2_range 2
*else
  *set combat_ally2_range 1

*comment Terrain: mended Chokepoint or plain Cover wall at gap (pos 4) + High Ground bank (pos 2) + dry Fire patch (pos 5).
*set combat_terrain_layout "fixed"
*set combat_terrain1_position 4
*if (cb_hf_prep_wall)
  *set combat_terrain1_type "chokepoint"
  *set combat_terrain1_capacity 1
*else
  *set combat_terrain1_type "cover"
  *set combat_terrain1_capacity 2
*set combat_terrain2_position 2
*set combat_terrain2_type "high_ground"
*set combat_terrain2_capacity 2
*if ((cb_hf_prep_fire) and (not(weather_wet)))
  *set combat_terrain3_position 5
  *set combat_terrain3_type "fire"
  *set combat_terrain3_capacity 2

*gosub_scene combat fight_library
*goto cb_hf_after_fight

*label cb_hf_after_fight
*if (combat_outcome = "player_died")
  *set death_cause "wolves"
  *goto_scene death death_screen
*if (combat_outcome = "fled")
  *set cb_hf_fled_fight true
  You vault the low stone wall and break down the dark hillside track toward Caldby's lanterns. Behind you, panicked ewes scatter across the turf and sharp cries fade under the snarls of the pack.
  *page_break Reach Caldby…
  *goto cb_hf_end_fold_lost

*comment Check ally survival (fight_cleanup preserves combat_ally1_hp / combat_ally2_hp).
*if (combat_ally1_hp > 0)
  *set cb_hf_nolan_alive true
*else
  *set cb_hf_nolan_alive false
*if (combat_ally2_hp > 0)
  *set cb_hf_lyle_alive true
*else
  *set cb_hf_lyle_alive false

*if ((cb_hf_nolan_alive) and (cb_hf_lyle_alive))
  The last wolf collapses in the trampled grass beside the stone wall, and stillness settles back over the slope save for your ragged breathing and the soft bleating of the ewes. Nolan leans heavily on his ash spear with a tear down one sleeve, staring down at the broad, scarred carcass of the grey alpha. Lyle slides down off the turf bank, trembling slightly as he checks his brother's ribs.

  "We held it," Nolan breathes, wiping sweat off his brow. "Every ewe still alive."
  *goto cb_hf_post_both_menu
*elseif ((not(cb_hf_nolan_alive)) and (cb_hf_lyle_alive))
  The last grey wolf drops in the wet grass, and the slope falls terribly quiet. Beside the broken hurdle, Nolan lies motionless across his snapped spear haft, blood pooling dark under his wool coat. Lyle drops his leather sling and falls to his knees beside his brother, shaking his shoulder twice before going utterly still.

  After a long minute, the boy stands up pale and dry-eyed, reaches down, and lifts the unbroken iron spearhead out of the mud. "Help me carry him," Lyle says, his voice flat and far older than seventeen.
  *page_break Carry Nolan down to Caldby…
  *goto cb_hf_end_one_lost
*elseif ((cb_hf_nolan_alive) and (not(cb_hf_lyle_alive)))
  The last wolf goes limp in the trampled turf, leaving only the frightened shuffle of ewes behind the wall. Ten paces back by the wall, Lyle lies crumpled beside his scattered sling stones, his throat torn open where a flanking wolf broke past the gap.

  Nolan stumbles over, drops his ash spear into the dirt, and stares down at his little brother without making a sound. Every ounce of loud pride drains out of his face. When he finally bends to lift Lyle in his arms, his hands shake so hard you have to steady his elbow.
  *page_break Carry Lyle down to Caldby…
  *goto cb_hf_end_one_lost
*else
  When the scarred alpha finally hits the dirt, nobody answers when you call out across the pen. Nolan lies sprawled outside the gap beside his spear; ten paces back along the wall, Lyle lies quiet in the wet grass with his sling still knotted round his wrist. Inside the pen, sixty speckled ewes blink calmly back at you in the dark.

  You catch your breath, steady your ${weapon_prose}, and turn down the track alone.
  *page_break Walk down to Caldby alone…
  *goto cb_hf_end_both_lost

*label cb_hf_post_both_menu
*choice
  *if (not(cb_hf_skin_tried))
    # Skin the Scarred Grey Alpha before heading down. [~15 min]@{show_stat_hints  [Survival DC 12]|}
      *gosub_scene dice_engine roll_skill_check 12 "survival" "" "" "" "" ""
      *if (not(cb_hf_skin_tried))
        *set cb_hf_skin_tried true
        *if (check_success)
          *set cb_hf_alpha_skinned true
          *set raw_hide (raw_hide + 1)
          *gosub_scene equipment grant_gear "furs" 2
      *set exposure_base_mins 15
      *gosub_scene calendar calc_exposure
      *set hours_to_pass 0
      *set minutes_to_pass 15
      *set time_advance_call_id "cb_hf_skin_alpha"
      *gosub_scene calendar advance_time
      *gosub_scene calendar recalc_hp_from_neglect
      *if (hp_current <= 0)
        *set death_cause "starvation"
        *if (neglect_damage_fatigue > neglect_damage_hunger)
          *set death_cause "exhaustion"
        *goto_scene death death_screen
      *if (cb_hf_alpha_skinned)
        You kneel in the grass and work cleanly along the scarred alpha's heavy flanks before the cold stiffens it, rolling up the thick grey pelt and sound hide for Caldby's market.
        *line_break
        [b][🌿 Harvested: 2 Furs, 1 Raw Hide][/b]
      *else
        Your fingers are stiff from the night air and the cut slips twice through the tangled, scarred pelt, ruining the hide for any buyer. You wipe your hands on the grass and stand up.

      *goto cb_hf_post_both_menu
  *if (cb_hf_knows_bait)
    # Keep Nolan's bait secret between the two of you.
      *set cb_hf_nolan_secret_kept true
      While Lyle checks the herd dog's chain by the gate, you step up beside Nolan. "The alpha is dead and the fold held," you tell him quietly. "No need to tell your father about the lamb you dragged out here. Just use your head next time."

      Nolan swallows hard, his jaw working once before he meets your gaze. "I owe you more than silver for that, ${name}. Soon as we hit the square, I'm giving you two sacks of my own clipped wool out of the shed."
      *page_break Walk back down to The Bellwether…
      *goto cb_hf_end_both_saved
  *if (cb_hf_knows_bait)
    # Tell Ewan the truth about the bait down at the inn.
      *page_break Walk back down to The Bellwether…
      *goto cb_hf_end_both_saved
  *if (not(cb_hf_knows_bait))
    # Walk back down to The Bellwether with both boys.
      *page_break Walk back down to The Bellwether…
      *goto cb_hf_end_both_saved

*comment ── ENDINGS ──
*label cb_hf_end_deterred
*set scenery_subplace "generic_village_inn"
*set hours_to_pass 0
*set minutes_to_pass 15
*set time_advance_call_id "cb_hf_end_deterred"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*if (not(cb_hf_reward_given))
  *set cb_hf_reward_given true
  *set cb_hf_ending "deterred"
  *set cb_hf_stage 5
  *set cb_hf_finished true
  *set cb_hf_success true
  *set cb_hf_done_day campaign_day
  *set currency_add_amount 50
  *gosub_scene economy currency_add
  *if (cb_hf_nolan_secret_kept)
    *gosub_scene equipment grant_gear "wool" 2
  *gosub_scene dice_engine heroic_award "caldby_hold_fold"
  *set tavern_item_cost_copper 0
  *set tavern_item_hp_heal 0
  *set tavern_item_temp_hp 2
  *set tavern_item_type "food"
  *set tavern_item_buff_name "Mutton, Barley, and Turnip Stew"
  *set tavern_item_buff_desc "+1 CON"
  *set tavern_item_buff_stat "con"
  *set tavern_item_buff_bonus 1
  *set tavern_item_buff_minutes 240
  *gosub_scene economy buy_tavern_item
  *gosub_scene calendar update_hub_condition

[b]◈ THE BELLWETHER[/b]
*line_break
When you push open the heavy door of The Bellwether with both Hurst boys at your heels, Ewan struggles upright on his oak stick so fast his stool scrapes loud over the flagstones. He looks Nolan up and down, then Lyle, and his eyes close for one long second.

"Both of them," he whispers, sitting back down hard. "Not a scratch."
*if (cb_hf_nolan_secret_kept)

  Nolan gives you a quiet nod and steps out to the shearing shed, returning minutes later with two tight sacks of washed Caldby wool that he sets beside your pack.
*elseif (cb_hf_knows_bait)

  When you lay out what Nolan dragged to the west gap two nights ago, Ewan's jaw turns to granite. Nolan takes the dressing-down in silence with his eyes on the floor.

Ewan unties his worn pouch and counts five bright silver marks into your palm. "Four families' ewes safe, and nobody hurt. The village head will have something real to put in front of Harwick's clerk now." Behind the sideboard, Dagna Copperpot sets a steaming wooden bowl of mutton stew on the plank in front of you without asking for copper. "Eat while it's hot, ${name}. Good work up there."
*line_break
[b][💰 Reward: 5 Silver Marks | +1 Heroic Inspiration | Free Mutton Stew (+2 Temp HP, +1 CON for 4h)]@{cb_hf_nolan_secret_kept  [🧶 Bonus: 2 Wool]|}[/b]
*page_break Step back out onto Caldby's square…
*goto_scene harwick/caldby/caldby cb_return

*label cb_hf_end_both_saved
*set scenery_subplace "generic_village_inn"
*set hours_to_pass 0
*set minutes_to_pass 15
*set time_advance_call_id "cb_hf_end_both_saved"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*if (not(cb_hf_reward_given))
  *set cb_hf_reward_given true
  *set cb_hf_ending "both_saved"
  *set cb_hf_stage 5
  *set cb_hf_finished true
  *set cb_hf_success true
  *set cb_hf_done_day campaign_day
  *set currency_add_amount 50
  *gosub_scene economy currency_add
  *if (cb_hf_nolan_secret_kept)
    *gosub_scene equipment grant_gear "wool" 2
  *gosub_scene dice_engine heroic_award "caldby_hold_fold"
  *set tavern_item_cost_copper 0
  *set tavern_item_hp_heal 0
  *set tavern_item_temp_hp 2
  *set tavern_item_type "food"
  *set tavern_item_buff_name "Mutton, Barley, and Turnip Stew"
  *set tavern_item_buff_desc "+1 CON"
  *set tavern_item_buff_stat "con"
  *set tavern_item_buff_bonus 1
  *set tavern_item_buff_minutes 240
  *gosub_scene economy buy_tavern_item
  *gosub_scene calendar update_hub_condition

[b]◈ THE BELLWETHER[/b]
*line_break
When the plank door swings inward and both Nolan and Lyle follow you into the hearth light, Ewan hauls himself up on his oak stick and grips Lyle's shoulder with a trembling hand before looking Nolan over from head to boot.

"You brought them both back," Ewan says hoarsely, sinking back onto the bench. "And the pack's dead?"

"Four of them, including a scarred alpha twice the size of a hound," you tell him. "The ewes are untouched."
*if (cb_hf_nolan_secret_kept)

  Nolan catches your eye, nods once, and slips out to the yard shed, coming back with two tight sacks of washed wool he sets beside your pack.
*elseif (cb_hf_knows_bait)

  When you tell Ewan about the baited lamb Nolan dragged outside the gap two nights ago, the relief in Ewan's face hardens into quiet fury while Nolan stares grimly at the flagstones.

Ewan counts five silver marks out of his pooled leather pouch into your hand. "Every copper earned, ${name}. Four families owe you their season." From behind the sideboard, Dagna slides a free bowl of hot mutton stew across the wood with a dry nod. "Sit down and get the chill out of your shoulders, ${name}. On the house tonight."
*line_break
[b][💰 Reward: 5 Silver Marks | +1 Heroic Inspiration | Free Mutton Stew (+2 Temp HP, +1 CON for 4h)]@{cb_hf_nolan_secret_kept  [🧶 Bonus: 2 Wool]|}[/b]
*page_break Step back out onto Caldby's square…
*goto_scene harwick/caldby/caldby cb_return

*label cb_hf_end_one_lost
*set scenery_subplace "caldby"
*set hours_to_pass 0
*set minutes_to_pass 20
*set time_advance_call_id "cb_hf_end_one_lost"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*if (not(cb_hf_reward_given))
  *set cb_hf_reward_given true
  *set cb_hf_ending "one_lost"
  *set cb_hf_stage 5
  *set cb_hf_finished true
  *set cb_hf_success true
  *set cb_hf_done_day campaign_day
  *set currency_add_amount 30
  *gosub_scene economy currency_add
  *gosub_scene calendar update_hub_condition

[b]◈ CALDBY[/b]
*line_break
By the time you carry the body down onto Caldby's gravel square, shutters are cracking open along the stepped lanes. Dagna Copperpot steps out beneath her eaves, takes one look at what you are carrying, and reaches up to pull the tarnished brass sheep-bell over her lintel three slow, heavy strokes.
*if (cb_bw_asked_bell)
  The same old ram-bell she rings to guide lost folk home in the snow tolls flat and mournful across the dark square.

Ewan hobbles out into the doorway on his oak stick and goes dead white. When the crowd clears and the door shuts behind the neighbors, Ewan counts three silver marks onto the sideboard without lifting his eyes.

"You held the fold," he says in a hollow voice. "The rest has to pay for the grave and the neighbors' share. Take it, ${name}."
*if (not(cb_hf_nolan_alive))

  Across the room, Lyle sits dry-eyed by the embers with Nolan's iron spearhead laid across his knees, staring at nothing.
*else

  Across the room, Nolan sits hunched over his hands, the loud pride gone out of him for good.
*line_break
[b][💰 Reward: 3 Silver Marks | Fold Held, One Son Lost][/b]
*page_break Step back out onto Caldby's square…
*goto_scene harwick/caldby/caldby cb_return

*label cb_hf_end_both_lost
*set scenery_subplace "generic_village_inn"
*set hours_to_pass 0
*set minutes_to_pass 15
*set time_advance_call_id "cb_hf_end_both_lost"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*if (not(cb_hf_reward_given))
  *set cb_hf_reward_given true
  *set cb_hf_ending "both_lost"
  *set cb_hf_stage 5
  *set cb_hf_finished true
  *set cb_hf_done_day campaign_day
  *set currency_add_amount 20
  *gosub_scene economy currency_add

[b]◈ THE BELLWETHER[/b]
*line_break
When you push open the inn door alone, streaked with blood and quiet, Ewan does not even ask. He stares past your shoulder at the empty dark outside, and every bit of color drains out of his weathered face.

"The sheep?" he asks at last, his voice barely a whisper.

"The pack is dead," you tell him quietly. "The ewes are safe in the pen. I couldn't save your boys, Ewan."

He sits without moving for a long minute, then pulls two silver marks from his pouch and slides them across the scarred plank without looking up. "For the ewes," he says flatly. "Leave me be now."
*line_break
[b][💰 Reward: 2 Silver Marks | Both Sons Lost][/b]
*page_break Step back out onto Caldby's square…
*goto_scene harwick/caldby/caldby cb_return

*label cb_hf_end_fold_lost
*set scenery_subplace "caldby"
*set hours_to_pass 0
*set minutes_to_pass 20
*set time_advance_call_id "cb_hf_end_fold_lost"
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*if (not(cb_hf_reward_given))
  *set cb_hf_reward_given true
  *set cb_hf_ending "fold_lost"
  *set cb_hf_stage 5
  *set cb_hf_finished true
  *set cb_hf_done_day campaign_day
  *if (cb_hf_nolan_abandoned)
    *set cb_hf_nolan_alive false

[b]◈ CALDBY[/b]
*line_break
*if (cb_hf_nolan_abandoned)
  By first light, two shepherds drag Lyle down off the slope, pale and shivering with cold, with word that Nolan died in the gap and half the breeding ewes lie torn along the west fence.
*elseif (cb_hf_fled_fight)
  By first light, neighbors haul Nolan down the lane with his shoulder mauled open and Lyle limping beside him; half the breeding ewes lie slaughtered inside the broken wall.
*else
  By first light, half the breeding ewes lie slaughtered inside the torn west wall. Both brothers are alive, though Nolan will not look at anyone on the square.

Word runs fast around the granite trough: once the Harwick wool buyer hears the flock is broken, Ewan has no silver left to pay anyone, and the village head will have to strike the Hurst grazing share off the village roll.
*line_break
[b][Outcome: The Fold Fell][/b]
*page_break Step back onto Caldby's square…
*goto_scene harwick/caldby/caldby cb_return

*comment ── LEVEL-UP POOL COUNTING LABEL ── Called from character_progression.txt refresh_quests_finished.
*label count_finished_caldby_hold_fold
*if (cb_hf_success)
  *set quests_finished (quests_finished + 1)
*return

*comment ── DEV HUB RESET HELPER ──
*label dev_reset_caldby_hold_fold
*set cb_visit_days 2
*set cb_last_visit_day (campaign_day - 1)
*set cb_hf_ready true
*set cb_hf_roll_day campaign_day
*set cb_hf_eligible_days 1
*set cb_hf_stage 0
*set cb_hf_ending ""
*set cb_hf_finished false
*set cb_hf_success false
*set cb_hf_done_day 0
*set cb_hf_declined false
*set cb_hf_reward_given false
*set met_ewan_hurst false
*set met_nolan_hurst false
*set met_lyle_hurst false
*set cb_hf_asked_pens false
*set cb_hf_asked_wolves false
*set cb_hf_prep_colm false
*set cb_hf_prep_dagna false
*set cb_hf_dusk_start false
*set cb_hf_on_fold false
*set cb_hf_prep_count 0
*set cb_hf_prep_max 2
*set cb_hf_wall_tried false
*set cb_hf_prep_wall false
*set cb_hf_tracks_tried false
*set cb_hf_prep_tracks false
*set cb_hf_knows_bait false
*set cb_hf_fire_tried false
*set cb_hf_prep_fire false
*set cb_hf_boys_tried false
*set cb_hf_boys_steady false
*set cb_hf_enemy_adv false
*set cb_hf_alpha_wounded false
*set cb_hf_nolan_alive true
*set cb_hf_lyle_alive true
*set cb_hf_nolan_abandoned false
*set cb_hf_fled_fight false
*set cb_hf_alpha_skinned false
*set cb_hf_skin_tried false
*set cb_hf_nolan_secret_kept false
*set cb_hf_colm_after false
*set cb_hf_dagna_after false
*return
```

---

## 4. Caldby Hub Patches

### 4.1 `web/mygame/scenes/harwick/caldby/caldby.txt` (`cb_arrive`)
Add the distinct-day visit counter and Level 2+ trigger roll directly after `*set cb_arrival_seen true` and `*gosub cb_enter` in `cb_arrive`:

```choicescript
*comment Distinct-day arrival counter & Level 2+ trigger for Hold the Fold (replay-safe via day stamps).
*if (not(cb_last_visit_day = campaign_day))
  *set cb_last_visit_day campaign_day
  *set cb_visit_days (cb_visit_days + 1)
*if (((not(cb_hf_ready)) and (cb_hf_stage = 0)) and ((character_level >= 2) and (cb_visit_days >= 2)))
  *if (not(cb_hf_roll_day = campaign_day))
    *set cb_hf_roll_day campaign_day
    *set cb_hf_eligible_days (cb_hf_eligible_days + 1)
    *temp cb_hf_odds 40
    *if (cb_hf_eligible_days = 2)
      *set cb_hf_odds 75
    *elseif (cb_hf_eligible_days >= 3)
      *set cb_hf_odds 100
    *temp cb_hf_rng 100
    *rand cb_hf_rng 1 100
    *if (cb_hf_rng <= cb_hf_odds)
      *set cb_hf_ready true
```

### 4.2 `web/mygame/scenes/harwick/caldby/bellwether.txt`
1. **In `cb_bw_hall` `*choice` block** (above `# Sit by the sideboard...`):
```choicescript
  *if (((cb_hf_ready) and (cb_hf_stage = 0)) and (not((time_period = "Night") or (time_period = "Pre-Dawn"))))
    # Walk over to @{(met_ewan_hurst) Ewan Hurst's|the older shepherd's} back table.
      *goto_scene harwick/caldby/hold_the_fold cb_hf_meet_hursts
```
2. **In `cb_bw_street`:**
   - Guard the existing `bw_vignette = 3` (`A pair of young villagers... argue`) so it falls back to `bw_vignette = 4` whenever `((cb_hf_ready) and (cb_hf_stage = 0))` (avoids two separate arguing groups in the small taproom).
   - At the end of `cb_bw_street`, add the environmental hook tell (and one-time neutral aftermath):
```choicescript
*if (((cb_hf_ready) and (cb_hf_stage = 0)) and (not((time_period = "Night") or (time_period = "Pre-Dawn"))))

  At the back plank table farthest from the hearth, @{(met_ewan_hurst) Ewan Hurst sits with his splinted leg propped out while Nolan and Lyle pack stones and gear beside his oak stick|an older shepherd with a splinted leg argues quietly with two flushed young men working over an ash spear and a braided cord sling}.
*if ((cb_hf_stage = 5) and (not(cb_hf_dagna_after)))
  *set cb_hf_dagna_after true
  *if ((cb_hf_ending = "deterred") or (cb_hf_ending = "both_saved"))

    Dagna gives you an approving nod over the sideboard. "Word is the Hursts' ewes are grazing clean up on the west ridge again, ${name}. Good to see both lads walking through the square."
  *elseif (cb_hf_ending = "one_lost")

    Dagna's greeting is quieter than usual today. "They buried the Hurst boy up behind the north wall yesterday morning, ${name}. Hard night for a small village."
  *elseif (cb_hf_ending = "both_lost")

    Dagna glances toward the empty back bench and sets her mug down softly. "Whole house gone quiet in one night. Folk are still talking low around the hearth."
  *elseif (cb_hf_ending = "fold_lost")

    Dagna gives you only a brief, cool nod from behind the sideboard before turning back to her kettle.
```

### 4.3 `web/mygame/scenes/harwick/caldby/caldby_gathering_hall.txt`
1. **In `cb_gh_street`** (at the end, after the existing vignette block):
```choicescript
*if ((cb_hf_stage = 5) and (not(cb_hf_colm_after)))
  *if ((cb_hf_ending = "both_lost") and (campaign_day >= (cb_hf_done_day + 3)))
    *set cb_hf_colm_after true

    Colm looks up from the pasture chart, his face grave. "Ewan Hurst sold off his ewes to his neighbors yesterday and packed a cart for a cousin's hearth down the Harwick road, ${name}. Nothing left up here to hold him."
  *elseif (not(cb_hf_ending = "both_lost"))
    *set cb_hf_colm_after true
    *if ((cb_hf_ending = "deterred") or (cb_hf_ending = "both_saved"))

      Colm taps the folded muster sheet on his table with a dry nod. "Harwick's clerk took my flock count this morning, ${name}. Four families kept their ewes intact, and Nolan Hurst's levy slip is pushed back a season. You earned your silver."
    *elseif (cb_hf_ending = "one_lost")

      Colm's nod is sober as he marks a clean notch on the pasture chart. "Four families still have their ewes because you stood that wall, ${name}, though the village is poorer for losing one of Ewan's boys."
    *elseif (cb_hf_ending = "fold_lost")

      Colm glances up coolly from a crossed-out mark on his charcoal chart. "Ewan Hurst lost his ridge share after the wolves broke his west fence. Three neighbors are scraping through on short stock now."
```
2. **Optional Breadcrumb inside `cb_gh_front` (right after `*gosub cb_gh_layers`):**
```choicescript
*if (((cb_hf_ready) and (cb_hf_stage = 0)) and (cb_gh_asked_woods))
  Colm glances up from the west corner of his charcoal chart. "Before you head out, ${name}: grey wolves out of the woods hit Ewan Hurst's west fold twice this week. Ewan's knee is splinted from a mule kick, and his two boys are over at The Bellwether arguing with him about holding the wall themselves."
```

---

## 5. Registration & Data Entries

### 5.1 `compile.js`
Add beside Caldby's other `verifyFileName` lines:
```js
verifyFileName("harwick/caldby/hold_the_fold");
```

### 5.2 `web/mygame/scenes/character_progression.txt` (`refresh_quests_finished`)
Add one line inside `refresh_quests_finished`:
```choicescript
*gosub_scene harwick/caldby/hold_the_fold count_finished_caldby_hold_fold
```

### 5.3 `web/mygame/scenery.js` & `web/mygame/ambience.js`
* **`scenery.js` `SCENE_PLACES`:**
  ```js
  "harwick/caldby/hold_the_fold": "caldby_west_fold",
  ```
* **`scenery.js` `scenery_subplace` rule list:**
  ```js
  function (s) { return s.sceneName === "harwick/caldby/hold_the_fold" && s.scenery_subplace ? s.scenery_subplace : undefined; },
  ```
* **`ambience.js` `ALIAS`:**
  ```js
  caldby_west_fold: "forest",
  ```
  *(Uses the outdoor forest/hill night bed with full weather audio when outside.)*

### 5.4 `web/mygame/names-data.js` (`RESERVED`)
Append to `RESERVED`:
```js
"Ewan", "Nolan", "Lyle", "Hurst"
```

### 5.5 `web/mygame/quest-data.js`
Add to `window.QUESTLOG` (zero em dashes, strictly spoiler-free):

```js
    {
      id: "caldby_hold_fold",
      title: "Hold the Fold",
      place: "Caldby",
      giver: function (s) {
        return truthy(s.met_ewan_hurst) ? "Ewan Hurst, The Bellwether" : "An older shepherd at The Bellwether";
      },
      goal: function (s) {
        var st = Number(s.cb_hf_stage) || 0;
        if (st === 2) return "Hold the West Slope Fold against the wolf pack and bring Nolan and Lyle Hurst back alive.";
        return "Prepare for dusk in Caldby or up at the West Slope Fold, then hold the flock with Nolan and Lyle Hurst.";
      },
      clues: function (s) {
        var c = [];
        if (Number(s.cb_hf_stage) >= 1) {
          c.push("Grey wolves out of the Azure Lake woods have hit Ewan Hurst's west fold twice in four nights; Ewan pooled five silver marks with three neighbors to hold the ewes and bring both his sons back alive.");
        }
        if (truthy(s.cb_hf_prep_colm)) {
          c.push("Colm Wetherby says three neighbor families share that fold's breeding ewes, Ewan's wool clip is pledged to a Harwick buyer, and Harwick's quartermaster put Nolan on the next levy roll.");
        }
        if (truthy(s.cb_hf_prep_dagna)) {
          c.push("Dagna Copperpot says thick pine smoke and iron clatter turn ordinary wolves, and young Lyle shoots straightest from behind a stone wall.");
        }
        if (truthy(s.cb_hf_prep_wall)) {
          c.push("You mended the broken west hurdle, narrowing the breach into a tight gap.");
        }
        if (truthy(s.cb_hf_knows_bait)) {
          c.push("Nolan secretly dragged a stillborn lamb outside the west gap two nights ago, drawing four wolves led by a massive scarred grey alpha.");
        }
        if (truthy(s.cb_hf_prep_fire)) {
          c.push("You stacked resinous pine brush along the wood edge outside the west gap.");
        }
        if (truthy(s.cb_hf_boys_steady)) {
          c.push("Nolan agreed to hold the stone wall beside you and keep Lyle up on the raised bank with his sling.");
        }
        return c;
      },
      active: function (s) {
        var st = Number(s.cb_hf_stage) || 0;
        return st >= 1 && st < 5;
      }
    },
```

### 5.6 `web/mygame/lorebook-harwick.js`
1. **Add gated aftermath inside the `caldby` entry's `body` function (right before `return out;`):**
```js
        if (truthy(s.cb_hf_finished)) {
          if (s.cb_hf_ending === "deterred" || s.cb_hf_ending === "both_saved") {
            out.push("After grey wolves out of the Azure Lake woods threatened the Hurst fold on the west slope, you stood the wall with Ewan Hurst's sons and brought both boys and all four families' breeding ewes through the night unharmed.");
          } else if (s.cb_hf_ending === "one_lost") {
            out.push("During a night wolf attack on the west slope, you helped hold the shared breeding flock at the Hurst fold, though one of Ewan Hurst's sons fell beside the stone wall.");
          } else if (s.cb_hf_ending === "both_lost") {
            out.push("After both of Ewan Hurst's sons fell defending the west slope fold, Ewan sold his surviving ewes to neighbors and left Caldby.");
          } else if (s.cb_hf_ending === "fold_lost") {
            out.push("Wolves broke the Hurst family's west slope fold in the dark, killing half the breeding ewes and costing Ewan Hurst his pasture share.");
          }
        }
```

2. **Add three People entries to `lorebook-harwick.js` (zero em dashes, lasting descriptions only):**
```js
    {
      id: "ewan_hurst", category: "people", title: "Ewan Hurst",
      sub: "Hill shepherd of Caldby's west slope",
      role: "Shepherd, Caldby",
      tags: ["Caldby", "Harwick"],
      aliases: ["Ewan", "Hurst", "west fold"],
      link: ["Ewan Hurst"],
      unlock: "met_ewan_hurst",
      body: function (s) {
        var out = [
          "A weathered human hill shepherd in his late fifties living in [[caldby|Caldby]], wearing a thick grey wool coat and walking with an oak stick after a mule kick left his left knee splinted. Plainspoken and stubborn, he tends sixty breeding ewes shared with three neighbor households whose sons were called up by Harwick's levy."
        ];
        if (s.cb_hf_ending === "deterred" || s.cb_hf_ending === "both_saved") {
          out.push("After you stood the west slope fold and brought both [[nolan_hurst|Nolan]] and [[lyle_hurst|Lyle]] back unharmed, he paid the pooled five silver marks and met his Harwick wool advance on time.");
        } else if (s.cb_hf_ending === "one_lost") {
          out.push("Though you saved the shared flock on the west slope, losing one of his sons left him grey and hollowed out; he paid three silver marks out of what remained after the grave.");
        } else if (s.cb_hf_ending === "both_lost") {
          out.push("After both his sons died holding the west slope fold, he paid two silver marks for the saved ewes and went quiet." + (Number(s.campaign_day) >= (Number(s.cb_hf_done_day) || 0) + 3 ? " Three days later he sold his surviving flock to neighbors and left Caldby for a cousin's cottage down the Harwick road." : ""));
        } else if (s.cb_hf_ending === "fold_lost") {
          out.push("After wolves tore through half the breeding ewes on the west slope, he defaulted on his Harwick wool advance and lost his ridge pasture share.");
        }
        return out;
      },
      see: ["caldby", "nolan_hurst", "lyle_hurst", "colm_wetherby"]
    },

    {
      id: "nolan_hurst", category: "people", title: "Nolan Hurst",
      sub: "Elder son of Ewan Hurst",
      role: "Shepherd, Caldby",
      tags: ["Caldby", "Harwick"],
      aliases: ["Nolan", "Hurst"],
      link: ["Nolan Hurst"],
      unlock: "met_nolan_hurst",
      body: function (s) {
        var out = [
          "The elder son of [[ewan_hurst|Ewan Hurst]] in [[caldby|Caldby]], a stocky, proud young human man in his early twenties with heavy dark brows, a stubbled jaw, and a rough ash spear."
        ];
        if (truthy(s.cb_hf_prep_colm)) {
          out.push("Harwick's quartermaster put his name on the next levy roll after Ewan refused to surrender his best pack mule.");
        }
        if (truthy(s.cb_hf_knows_bait)) {
          out.push("Hoping to kill the pack leader alone and prove the ridge needed him, he secretly dragged a stillborn lamb outside the west fold gap, drawing four wolves led by a massive scarred grey alpha.");
        }
        if (s.cb_hf_ending === "deterred" || s.cb_hf_ending === "both_saved") {
          out.push("He came back off the west slope whole alongside [[lyle_hurst|Lyle]], and [[colm_wetherby|Colm Wetherby]] used the intact four-family flock counts to push his Harwick levy slip back a season." + (truthy(s.cb_hf_nolan_secret_kept) ? " Grateful that you kept his baited lamb quiet from his father, he gave you two sacks of his own clipped wool." : ""));
        } else if (s.cb_hf_ending === "one_lost" && !truthy(s.cb_hf_nolan_alive)) {
          out.push("He fell beside the broken west hurdle defending the shared ewes against the wolf pack.");
        } else if (s.cb_hf_ending === "one_lost" && truthy(s.cb_hf_nolan_alive)) {
          out.push("After his younger brother [[lyle_hurst|Lyle]] died beside the stone wall, the loud pride drained out of him for good.");
        } else if (s.cb_hf_ending === "both_lost") {
          out.push("He fell beside the west fold gap holding off the wolf pack alongside his brother.");
        } else if (s.cb_hf_ending === "fold_lost") {
          out.push(truthy(s.cb_hf_nolan_abandoned) ? "After charging alone into the dark gap, he died trying to hold off the wolf pack." : "He survived the broken fold, though the loss of half the breeding ewes left him grim and silent.");
        }
        return out;
      },
      see: ["caldby", "ewan_hurst", "lyle_hurst", "colm_wetherby"]
    },

    {
      id: "lyle_hurst", category: "people", title: "Lyle Hurst",
      sub: "Younger son of Ewan Hurst",
      role: "Shepherd, Caldby",
      tags: ["Caldby", "Harwick"],
      aliases: ["Lyle", "Hurst"],
      link: ["Lyle Hurst"],
      unlock: "met_lyle_hurst",
      body: function (s) {
        var out = [
          "The younger son of [[ewan_hurst|Ewan Hurst]] in [[caldby|Caldby]], a lean, freckled seventeen-year-old human youth carrying a braided leather cord sling. Quieter and more observant than his older brother [[nolan_hurst|Nolan]], he followed Nolan up to the west fold rather than let him face the dark alone."
        ];
        if (s.cb_hf_ending === "deterred" || s.cb_hf_ending === "both_saved") {
          out.push("He walked back into Caldby unharmed beside Nolan after the fold held through the night.");
        } else if (s.cb_hf_ending === "one_lost" && !truthy(s.cb_hf_lyle_alive)) {
          out.push("He died beside the stone wall when a flanking wolf broke past the west fold gap.");
        } else if (s.cb_hf_ending === "one_lost" && truthy(s.cb_hf_lyle_alive)) {
          out.push("After Nolan fell by the broken hurdle, Lyle set down his sling, took up his brother's iron spearhead, and grew hard overnight.");
        } else if (s.cb_hf_ending === "both_lost") {
          out.push("He died beside the stone wall during the night wolf attack on the west slope fold.");
        } else if (s.cb_hf_ending === "fold_lost") {
          out.push("He made it down from the broken west fold alive, shaken by the slaughter of the shared flock.");
        }
        return out;
      },
      see: ["caldby", "ewan_hurst", "nolan_hurst"]
    }
```

### 5.7 `Resources & Quest/QUESTS.md`
Add one row to the "Quests the sidebar lists" table:
```markdown
| Hold the Fold | `caldby_hold_fold` | `harwick/caldby/hold_the_fold.txt` | Ewan Hurst and his sons at The Bellwether in Caldby (Level 2+, on a later distinct-day return) | `deterred`, `both_saved`, `one_lost`, `both_lost`, `fold_lost` | `quests/hold_the_fold.md` |
```

### 5.8 `web/mygame/scenes/dev_hub.txt`
Add a Dev Hub test jump under Harwick / Caldby:
```choicescript
  # Caldby: Hold the Fold (Level 2, Morning at The Bellwether)
    *set character_level 2
    *gosub_scene character_stats update_dnd_stats
    *set current_district "caldby"
    *set ow_pos "cb"
    *set clock_hour 10
    *set clock_minute 0
    *set time_period "Morning"
    *set day_of_week "Marketday"
    *set weather "Clear"
    *gosub_scene calendar update_hub_condition
    *gosub_scene harwick/caldby/hold_the_fold dev_reset_caldby_hold_fold
    *goto_scene harwick/caldby/bellwether cb_bw_hall
```

---

## 6. Verification & Play-Script Checklist

After wiring the files above:

1. **Rebuild startup & check generators:**
   ```bash
   node tools/build_startup.js
   node tools/gen_city_data.js
   node tools/check_city_settlements.js --write
   ```
2. **Lint & Quicktest:**
   ```bash
   node tools/lint_all.js web/mygame/scenes/harwick/caldby
   node tools/quicktest_parallel.js --changed
   ```
3. **Write 5 Play Scripts in `tools/play_scripts/story/harwick/`** (all with `"refresh": true`, `"requireNoDeadSpace": true`, `"expect"`, and reward vars + `quests_finished` in `watch`):
   * `caldby_hold_fold_deterred.json` — full prep (Colm + tracks + fires + boys) -> non-combat deterrent -> keep Nolan's secret -> `50c`, `+1 Heroic Inspiration`, `has_wool`, `cb_hf_success = true`.
   * `caldby_hold_fold_both_saved.json` — seeded fight (`seed` + `refreshText: true`), ambush -> victory with both sons alive -> skin Alpha -> `50c`, `raw_hide`, `has_furs`, `+1 Heroic Inspiration`.
   * `caldby_hold_fold_one_lost.json` — victory with one ally down -> `30c`, `cb_hf_success = true`, no Heroic Inspiration, verify Dagna bell callback gated on `cb_bw_asked_bell`.
   * `caldby_hold_fold_both_lost.json` — victory with both allies down -> `20c`, `cb_hf_success = false`, Gathering Hall 3-day aftermath.
   * `caldby_hold_fold_lost.json` — retreat or fled fight -> `0c`, `cb_hf_success = false`, Caldby aftermath.
4. **Run the play scripts & update Story Board:**
   ```bash
   node tools/play_all.js caldby_hold_fold
   ```
   Then mark the built cards `"status": "built"` in `Resources & Quest/boards/hold_the_fold.json` and check `/boards` for green coverage badges and zero Flag Ledger warnings.