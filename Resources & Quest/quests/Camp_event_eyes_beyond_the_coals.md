Here is the complete, updated implementation package for **#8: Eyes Beyond the Coals** (`camp_beasts`) with all 12 review fixes applied.

---

## 1. Exact Insertion Points

### A. Startup Variables — `web/mygame/scenes/startup_parts/<te_* part file>.txt`
*(Add beside the existing `te_beast` / `te_company` creates, then run `node tools/build_startup.js`.)*

```choicescript
*comment ── CAMP EVENT: EYES BEYOND THE COALS (te_camp_beasts) ──
*create te_cb_bait "none"
*create te_cb_bait_name ""
*create te_cb_bait_phrase ""
*create te_cb_warn "none"
*create te_cb_lost_bait false
*create te_cb_wolves 1
*create te_cb_cast_cost ""
*create te_cb_force_beast ""
```

### B. Event Table — `web/mygame/overworld-data.js`
Add the second row inside `CAMP_EVENTS` (immediately after `share_fire`):

```javascript
  var CAMP_EVENTS = [
    { id: "share_fire", kinds: ["road", "forest", "hills"], territories: [], weight: [2, 2, 2, 2], when: ["dusk", "dark"] },
    { id: "camp_beasts", kinds: ["road", "forest", "hills"], territories: [], weight: [1, 2, 3, 4], when: ["dusk", "dark"] }
  ];
```
*Note: `kindIn` in `overworld-data.js` automatically matches `"woodroad"` tiles (`r3`, `le`, `ln`) whenever `"road"` or `"forest"` is listed.*

### C. Overworld Dispatch & Cleanup — `web/mygame/scenes/overworld/overworld.txt`
1. **In `*label ow_camp_pre`**, directly under `*if (ow_event_id = "share_fire")`:
```choicescript
*if (ow_event_id = "share_fire")
  *goto_scene overworld/travel_events te_share_fire
*if (ow_event_id = "camp_beasts")
  *goto_scene overworld/travel_events te_camp_beasts
```
2. **In `*label ow_camp`**, directly under `*set ow_event_id "none"`:
```choicescript
*label ow_camp
*set ow_event_id "none"
*set te_cb_force_beast ""
```
3. **In `*label ow_event_done`**, directly under `*set ow_event_id "none"`:
```choicescript
*label ow_event_done
*set ow_event_id "none"
*set te_cb_force_beast ""
*goto ow_here
```

### D. Camp Return Routing — `web/mygame/scenes/overworld/travel_events.txt`
1. **In `*label te_end`**, update the camp check so quiet resolutions of `camp_beasts` proceed to `ow_camp` sleep (while fleeing combat bypasses `te_end` and goes directly to `ow_event_done`):
```choicescript
*label te_end
*if ((ow_event_id = "share_fire") or (ow_event_id = "camp_beasts"))
  *page_break Settle down for the night…
  *goto_scene overworld/overworld ow_camp
*page_break Back on the road…
*goto_scene overworld/overworld ow_event_done
```
2. **Append Section 2 below** to the end of `web/mygame/scenes/overworld/travel_events.txt` (after `*label te_ford_level`).

---

## 2. Complete ChoiceScript Layout (`web/mygame/scenes/overworld/travel_events.txt`)

```choicescript
*comment ====================================================================================
*comment EYES BEYOND THE COALS (CAMP EVENT). Reached from overworld.txt ow_camp_pre when
*comment ow_event_id = "camp_beasts". Picks a beast by tile terrain and seed (wolf, boar,
*comment fox, or feral dogs; effective danger 3 wolf spawns a pair). Offers Control Flames
*comment (when a fire is burning), driving it back (campfire/light flat bonus, horse/Alarm
*comment advantage, sidebar Thaumaturgy preview when no other advantage applies), tossing 1
*comment scrap food, Speak with Animals (replay-locked), waiting it out / pack defense, or
*comment fighting (with optional Survival DC 11 skinning for wolf/boar). Quiet outcomes
*comment proceed to ow_camp sleep -> ow_here; fleeing abandons camp and returns directly to
*comment ow_event_done -> ow_here with fatigue uncleared.
*comment ====================================================================================

*label te_camp_beasts
*set te_company "none"
*set te_wet false
*set te_ok false
*set te_pay 0
*set te_cb_lost_bait false
*set te_cb_cast_cost ""
*gosub te_fire_pick
*gosub te_means_pick
*gosub te_cb_pick_beast
*gosub te_cb_pick_bait
*gosub te_cb_pick_warn
*gosub_scene dungeon dg_spell_source "speak_with_animals" "Speak with Animals" 0 "spell"
*temp cb_swa_can dg_ss_can
*temp cb_swa_tag dg_ss_tag
*if (time_period = "Dusk")
  *set te_dark "dusk"
*else
  *set te_dark "dark"
*temp cb_plural ((te_beast = "dogs") or (te_cb_wolves = 2))
*temp cb_pronoun "it"
*temp cb_sub "it"
*temp cb_verb_s "s"
*if (cb_plural)
  *set cb_pronoun "them"
  *set cb_sub "they"
  *set cb_verb_s ""
*temp cb_scare_dc 10
*temp cb_wait_dc 12
*if (te_beast = "dogs")
  *set cb_scare_dc (11 + te_danger)
  *if (cb_scare_dc > 13)
    *set cb_scare_dc 13
  *set cb_wait_dc 11
*elseif (te_beast = "wolf")
  *set cb_scare_dc (12 + te_danger)
  *if (cb_scare_dc > 14)
    *set cb_scare_dc 14
  *set cb_wait_dc 12
*elseif (te_beast = "boar")
  *set cb_scare_dc (13 + te_danger)
  *if (cb_scare_dc > 15)
    *set cb_scare_dc 15
  *set cb_wait_dc 12
*temp cb_scare_hint ""
*temp cb_wait_hint ""
*temp cb_pack_hint ""
*if (show_stat_hints)
  *if (not(te_cb_warn = "none"))
    *set cb_scare_hint ((" [Intimidation/Survival/Animal Handling DC " & cb_scare_dc) & ", Adv]")
    *set cb_wait_hint ((" [Stealth/Animal Handling DC " & cb_wait_dc) & ", Adv]")
    *set cb_pack_hint " [Sleight of Hand/Perception DC 11, Adv]"
  *else
    *set cb_scare_hint ((" [Intimidation/Survival/Animal Handling DC " & cb_scare_dc) & "]")
    *set cb_wait_hint ((" [Stealth/Animal Handling DC " & cb_wait_dc) & "]")
    *set cb_pack_hint " [Sleight of Hand/Perception DC 11]"
[b]◈ THE CAMP[/b]
*line_break
*if (te_fire)
  You are settling in for the night beside your small fire, watching the coals settle down into a steady red bed.
*else
  You are settling into your camp without a fire, letting your eyes adjust to the ${te_dark} around the verge.

*if (te_cb_warn = "horse")
  On the picket line, ${horse_name} snaps ${horse_pos} head up and blows out a sharp warning snort toward the far edge of camp, stamping once.
*elseif (te_cb_warn = "alarm")
  A faint, silent tug pulls at the back of your mind as something crosses the unseen ward you traced around camp before turning in.

*if (te_beast = "wolf")
  *if (te_cb_wolves = 2)
    Two lean grey shapes step clear of the ${te_dark} just beyond camp, heads low and ears pinned forward. Pale eyes catch what light there is as the pair fans out a few paces apart, testing your stillness.
  *else
    A lone timber wolf steps clear of the ${te_dark} at the edge of camp, ribs gaunt under coarse grey fur. Its head hangs low, pale eyes locked on your pack as it eases a careful pace nearer.
*elseif (te_beast = "boar")
  Heavy grunting breaks from the brush beside camp, and a dark barrel of a wild boar pushes into view on short legs, pale tusks gleaming beside its snout. It roots once at the edge of your ground and swings its heavy head toward you.
*elseif (te_beast = "dogs")
  Two gaunt, half-wild dogs pad out of the ${te_dark} along the road verge, hackles bristling over sharp shoulder bones. Neither makes a sound as they circle toward the edge of your gear.
*else
  A small red fox slips out of the ${te_dark} with its ears pricked and brush held low, sharp amber eyes fixed squarely on your pack. It freezes six paces off when you stir, then creeps another quiet step closer instead of bolting.
*choice
  *if ((te_fire) and (known_control_flames))
    # Flare the campfire into a wall of sparks. [Control Flames]
      *goto te_cb_control_flames
  # Drive ${cb_pronoun} back from camp.${cb_scare_hint}
    *goto te_cb_scare
  *if (not(te_cb_bait = "none"))
    # Toss ${cb_pronoun} ${te_cb_bait_phrase} to buy a quiet night. [Spends 1 ${te_cb_bait_name}]
      *goto te_cb_feed
  *if (cb_swa_can)
    # Speak to ${cb_pronoun} before ${cb_sub} come${cb_verb_s} closer. [${cb_swa_tag}]
      *goto te_cb_speak
  *if (te_beast = "fox")
    # Sit still and pull your pack clear.${cb_pack_hint}
      *goto te_cb_fox_pack
    # Fling a stone to send it running.@{show_stat_hints  [Athletics/Acrobatics DC 10]|}
      *goto te_cb_fox_stone
  *if (not(te_beast = "fox"))
    # Stay low and wait for ${cb_pronoun} to move on.${cb_wait_hint}
      *goto te_cb_wait
    # Grab your ${weapon} and face ${cb_pronoun}. [Combat]
      *goto te_cb_fight_direct

*comment ── PATH 1: CONTROL FLAMES (burning fire required, at-will cantrip, 10 min, no cost) ──
*label te_cb_control_flames
You lift an open palm toward the coals and snap your fingers upward. The small campfire surges three feet high with a loud crack, throwing a bright curtain of orange sparks out across the verge.

*if (te_beast = "wolf")
  *if (te_cb_wolves = 2)
    Both wolves recoil from the sudden glare, low growls breaking off as they wheel back into the ${te_dark} and vanish.
  *else
    The wolf flattens its ears against the sudden glare, backs three quick paces, and vanishes into the ${te_dark}.
*elseif (te_beast = "boar")
  The boar snorts in alarm as hot sparks rain near its snout, pivots hard on its short legs, and crashes away through the brush.
*elseif (te_beast = "dogs")
  Both dogs flinch from the burst of flame and bolt down the verge with their tails tucked low.
*else
  The fox springs backward off all four paws at the snap of flame and streaks out of sight without a backward glance.

You lower your hand and let the fire settle back to an even red glow. The camp is quiet again.
*set minutes_to_pass 10
*set time_advance_call_id "te_cb_cf_time"
*gosub te_clock
*goto te_end

*comment ── PATH 2: TOSS A SCRAP OF FOOD (no roll, spends 1 bait unit, 10 min) ──
*label te_cb_feed
*if ((not(stat_bump_locked)) or (not(locked_stat_bump_page_id = page_id)))
  *gosub_scene equipment sell_gear te_cb_bait
  *set stat_bump_locked true
  *set locked_stat_bump_page_id page_id
You draw ${te_cb_bait_phrase} from your gear and pitch it well clear of camp into the ${te_dark}.

*if (te_beast = "wolf")
  *if (te_cb_wolves = 2)
    The nearer wolf lunges onto the scrap first, snaps it up, and trots off with the second trailing close behind it. Neither turns back toward your camp.
  *else
    The wolf darts onto the scrap, clamps it in its jaws, and carries it off out of sight without looking back.
*elseif (te_beast = "boar")
  The boar grunts eagerly, turns aside from your camp to nose the scrap out of the grass, and shoves off into the brush chewing loudly.
*elseif (te_beast = "dogs")
  Both dogs rush the scrap together, snapping at each other over the bite before trotting off down the road to finish it.
*else
  The fox pounces on the scrap before it finishes rolling, lifts it cleanly in its jaws, and slips away into the ${te_dark}.

[b][🍖 Spent: 1 ${te_cb_bait_name}][/b]
*set minutes_to_pass 10
*set time_advance_call_id "te_cb_feed_time"
*gosub te_clock
*goto te_end

*comment ── PATH 3: SPEAK WITH ANIMALS (replay-locked active / free / slot / scroll, 15 min) ──
*label te_cb_speak
*if ((not(stat_bump_locked)) or (not(locked_stat_bump_page_id = page_id)))
  *gosub_scene dungeon dg_spell_source "speak_with_animals" "Speak with Animals" 0 "spell"
  *set te_cb_cast_cost dg_ss_cost
  *gosub_scene dungeon dg_spell_cast "speak_with_animals"
  *set stat_bump_locked true
  *set locked_stat_bump_page_id page_id
*if (te_cb_cast_cost = "active")
  The spell is still on you, and the low sounds from the edge of camp sharpen into plain words.
*elseif (te_cb_cast_cost = "scroll")
  You draw the scroll clear and read its quick lines aloud before the parchment crumbles into ash.
*elseif (te_cb_cast_cost = "slot")
  You murmur the quick words of the spell and feel the magic open between you as ears swivel your way.
*else
  You let the old knack loose, and the animal's low huffing resolves into rough speech.

*if (te_beast = "wolf")
  "Nothing for you here," you say steadily. "Only iron, and I'm awake."

  *if (te_cb_wolves = 2)
    "Smelled cold meat," the nearer wolf answers in a thin rasp. "Two-legs with sharp light. Too much trouble." It dips its head once to its mate, and both grey shapes melt back into the ${te_dark}.
  *else
    "Hungry night," the wolf replies in a dry rasp, eyes narrowing at your stance. "Too wide awake. Better prey down the ridge." It turns slow and melts back into the ${te_dark}.
*elseif (te_beast = "boar")
  "Easy, tusker," you call out low. "This patch is taken for the night. Plenty of roots past the hedge."

  "Loud two-legs," the boar grunts back, pawing the earth once more out of plain stubbornness. "Too loud anyway. Have your dirt." It swings its heavy shoulders around and crashes off into the brush.
*elseif (te_beast = "dogs")
  "Move along," you tell them firmly. "No scraps tonight, and no easy bite."

  "Thin pickings," the nearer dog whines low, ears flattening as its partner backs a step. "Mean voice. Try the next ditch." Both turn and lope off down the road.
*else
  "Step back from the pack, little thief," you say dryly. "I've been watching you since the hedge."

  The fox sits neatly on its haunches and tilts its head. "You weren't supposed to be awake," it answers, crisp and put out. "Not even a rind? Terrible host." It flicks its tail once and trots off into the ${te_dark}.
*set minutes_to_pass 15
*set time_advance_call_id "te_cb_speak_time"
*gosub te_clock
*goto te_end

*comment ── PATH 4: DRIVE IT BACK (Intimidation/Survival/Animal Handling; roll BEFORE advance_time) ──
*label te_cb_scare
*set te_dc 10
*if (te_beast = "dogs")
  *set te_dc (11 + te_danger)
  *if (te_dc > 13)
    *set te_dc 13
*elseif (te_beast = "wolf")
  *set te_dc (12 + te_danger)
  *if (te_dc > 14)
    *set te_dc 14
*elseif (te_beast = "boar")
  *set te_dc (13 + te_danger)
  *if (te_dc > 15)
    *set te_dc 15
*gosub te_cb_scare_light
*temp cb_thaum false
*if (not(te_cb_warn = "none"))
  *set advantage true
*else
  *gosub_scene dice_engine boon_preview "thaumaturgy"
  *set cb_thaum boon_will_apply
*if (cb_thaum)
  You rise to your full height and let your voice boom out unnaturally across the verge while the air snaps cold around you.
*else
  You rise straight up, widen your shoulders, and shout sharp and hard into the ${te_dark}.
*if (te_flat > 0)
  *if (te_fire)
    You kick a charred branch out of the coals, sending a bright spray of embers spinning across the dirt.
  *elseif (te_means = "own")
    You swing your light in a wide, flashing arc across camp.
  *else
    Pale light gathers across your open palm as you thrust it forward.
*set check_flat_bonus te_flat
*gosub_scene dice_engine roll_skill_check te_dc "intimidation" "" "survival" "" "animal_handling" ""
*set check_flat_bonus 0
*set check_flat_bonus_label ""
*if (check_success)
  *if (te_beast = "wolf")
    *if (te_cb_wolves = 2)
      The nearer wolf hesitates, breaks eye contact, and wheels back into the ${te_dark} with its mate close at its heels.
    *else
      The timber wolf holds your gaze a taut heartbeat, then drops its tail and slips back into the ${te_dark}.
  *elseif (te_beast = "boar")
    The boar swings its tusked head side to side, grunts once, and wheels off into the brush in a noisy rush.
  *elseif (te_beast = "dogs")
    The nearer dog flinches first, and a moment later both are loping away down the dark road.
  *else
    The fox pins its ears back, pivots cleanly, and streaks away into the ${te_dark}.
  *if (te_cb_warn = "horse")

    You step over to the picket line and lay a steady palm along ${horse_name}'s neck until ${horse_pos} breathing slows.
  *set minutes_to_pass 15
  *set time_advance_call_id "te_cb_scare_time"
  *gosub te_clock
  *goto te_end
*else
  *if (te_beast = "fox")
    Your shout only makes the fox bolt sideways, straight past your reaching arm and right across the corner of your gear.
    *goto te_cb_fox_fail
  *if (te_beast = "wolf")
    *if (te_cb_wolves = 2)
      Neither wolf gives ground. The nearer one drops into a rush while the other circles fast for your flank.
    *else
      The wolf does not flinch. Its lip curls back, and it lunges straight into camp.
  *elseif (te_beast = "boar")
    The boar refuses to yield. It drops its tusked head low and charges straight across the verge.
  *else
    The noise only sets them off. The nearer dog snarls and springs forward while its partner cuts wide.
  *if (te_cb_warn = "none")
    *set combat_enemy_advantage true
  *else
    *set combat_enemy_advantage false
  *page_break Defend your camp…
  *goto te_cb_fight

*comment ── PATH 5: STAY LOW AND WAIT IT OUT (wolf / boar / dogs; roll BEFORE advance_time) ──
*label te_cb_wait
*set te_dc 12
*if (te_beast = "dogs")
  *set te_dc 11
*if (not(te_cb_warn = "none"))
  *set advantage true
*if ((te_beast = "dogs") or (te_cb_wolves = 2))
  You draw your knees in, keep your breath slow and even, and stay utterly still while they test the edge of camp.
*else
  You draw your knees in, keep your breath slow and even, and stay utterly still while it tests the edge of camp.
*gosub_scene dice_engine roll_skill_check te_dc "stealth" "" "animal_handling" "" "" ""
*if (check_success)
  *if (te_beast = "wolf")
    *if (te_cb_wolves = 2)
      The pair circles the far edge of camp, noses working the breeze, then loses interest and pads off into the ${te_dark}.
    *else
      The wolf tests the wind for a long minute, finds nothing easy to take, and pads quietly away into the ${te_dark}.
  *elseif (te_beast = "boar")
    The boar roots noisily along a clump of grass ten paces off, ignores your still shape, and wanders back into the brush.
  *else
    The two dogs sniff the cold road margin, find nothing left out, and trot on into the ${te_dark}.
  *set minutes_to_pass 20
  *set time_advance_call_id "te_cb_wait_time"
  *gosub te_clock
  *goto te_end
*else
  *if ((not(te_beast = "boar")) and (not(te_cb_bait = "none")))
    *if ((not(stat_bump_locked)) or (not(locked_stat_bump_page_id = page_id)))
      *set te_cb_lost_bait true
      *gosub_scene equipment sell_gear te_cb_bait
      *set stat_bump_locked true
      *set locked_stat_bump_page_id page_id
    *if (te_beast = "dogs")
      One dog creeps right up to your pack before you can shift, jaws snapping shut on ${te_cb_bait_phrase}. Before you get a knee under you, both dogs bolt down the verge with your food.
    *elseif (te_cb_wolves = 2)
      Your stillness only makes the pair bolder. The nearer wolf darts in, tears free ${te_cb_bait_phrase} from the corner of your pack, and both carry it off into the ${te_dark} before you can close the gap.
    *else
      Your stillness only makes it bolder. Quick jaws dart into the corner of your pack, tear free ${te_cb_bait_phrase}, and carry it off into the ${te_dark} before you can close the gap.

    [b][🍖 Lost: 1 ${te_cb_bait_name}][/b]
    *set minutes_to_pass 15
    *set time_advance_call_id "te_cb_wait_loss_time"
    *gosub te_clock
    *goto te_end
  *if (te_beast = "boar")
    The boar catches your scent directly, snorts sharp and loud, and barrels straight into camp.
  *elseif ((te_beast = "dogs") or (te_cb_wolves = 2))
    Finding nothing left loose by your pack, they lock onto your breathing and close straight in.
  *else
    Finding nothing left loose by your pack, it locks onto your breathing and closes straight in.
  *if (te_cb_warn = "none")
    *set combat_enemy_advantage true
  *else
    *set combat_enemy_advantage false
  *page_break Defend your camp…
  *goto te_cb_fight

*comment ── PATH 6A & 6B: FOX-ONLY BASELINE OPTIONS (roll BEFORE advance_time) ──
*label te_cb_fox_pack
*if (not(te_cb_warn = "none"))
  *set advantage true
You watch the fox's shoulders instead of its eyes, waiting for the exact beat before it darts in to whip your pack strap out of reach.
*gosub_scene dice_engine roll_skill_check 11 "sleight_of_hand" "" "perception" "" "" ""
*if (check_success)
  You draw the pack smoothly across your knees right as it lunges. The fox skids to a halt over empty grass, gives you one sharp, resentful glance, and slips away into the ${te_dark}.
  *set minutes_to_pass 10
  *set time_advance_call_id "te_cb_fox_pack_time"
  *gosub te_clock
  *goto te_end
*else
  It moves a hair quicker than your hand, darting right under your reach into the open flap of your pack.
  *goto te_cb_fox_fail

*label te_cb_fox_stone
You palm a heavy pebble beside your heel and whip it low across the grass to crack near its paws.
*gosub_scene dice_engine roll_skill_check 10 "athletics" "" "acrobatics" "" "" ""
*if (check_success)
  The stone smacks smartly into the dirt inches from its forepaws. The fox leaps sideways and streaks back into the ${te_dark} at a dead run.
  *set minutes_to_pass 5
  *set time_advance_call_id "te_cb_fox_stone_time"
  *gosub te_clock
  *goto te_end
*else
  The pebble skips wide behind it and startles the fox straight forward across your gear.
  *goto te_cb_fox_fail

*label te_cb_fox_fail
*if ((not(stat_bump_locked)) or (not(locked_stat_bump_page_id = page_id)))
  *if (not(te_cb_bait = "none"))
    *set te_cb_lost_bait true
    *gosub_scene equipment sell_gear te_cb_bait
  *else
    *set te_cb_lost_bait false
  *set stat_bump_locked true
  *set locked_stat_bump_page_id page_id

*if (te_cb_lost_bait)
  Before you can grab it by the scruff, the fox clamps down on ${te_cb_bait_phrase} and bolts out of camp with your food swinging from its jaws.

  [b][🍖 Lost: 1 ${te_cb_bait_name}][/b]
  *set minutes_to_pass 15
*else
  Finding nothing loose to eat, it snags a pouch tie with its teeth, drags half your small kit across the dirt, and streaks away into the ${te_dark}. It takes a sour twenty-five minutes by feel to gather and re-pack your gear before you can lie down.
  *set minutes_to_pass 25
*set time_advance_call_id "te_cb_fox_fail_time"
*gosub te_clock
*goto te_end

*comment ── PATH 7: DIRECT COMBAT & RESOLUTION (wolf / boar / dogs) ──
*label te_cb_fight_direct
You climb smoothly to your feet with your ${weapon} ready and square off at the edge of camp.
*set combat_enemy_advantage false
*goto te_cb_fight

*label te_cb_fight
*set scenery_combat_place "prologue_camp_night"
*set combat_is_nonlethal false
*set combat_player_can_die false
*set combat_open_sky true
*comment MORALE OFF to match te_night_beasts so victory/skinning text always matches the defeated beast.
*set combat_no_morale true
*if (te_kind = "road")
  *set combat_terrain_layout "random_light"
*else
  *set combat_terrain_layout "random_standard"
*set combat_lib_2 ""
*set combat_lib_3 ""
*if (te_beast = "wolf")
  *if (te_cb_wolves = 2)
    *set combat_lib_1 "beast"
    *set combat_enemy_name_override "Wolf"
    *set combat_enemy_epithet_override "the nearer wolf"
    *set combat_enemy_hp_override 7
    *set combat_enemy_ac_override 12
    *set combat_enemy_atk_override 3
    *set combat_lib_2 "beast"
    *set combat_enemy2_name_override "Wolf"
    *set combat_enemy2_epithet_override "the other wolf"
    *set combat_enemy2_hp_override 7
    *set combat_enemy2_ac_override 12
    *set combat_enemy2_atk_override 3
    *set combat_enemy2_range 2
  *else
    *set combat_lib_1 "beast"
    *set combat_enemy_name_override "Timber Wolf"
    *set combat_enemy_epithet_override "the timber wolf"
    *set combat_enemy_hp_override 10
    *set combat_enemy_ac_override 12
    *set combat_enemy_atk_override 3
*elseif (te_beast = "boar")
  *set combat_lib_1 "beast"
  *set combat_enemy_name_override "Wild Boar"
  *set combat_enemy_epithet_override "the wild boar"
  *set combat_enemy_hp_override 11
  *set combat_enemy_ac_override 11
  *set combat_enemy_atk_override 4
*else
  *set combat_lib_1 "beast"
  *set combat_enemy_name_override "Dog"
  *set combat_enemy_epithet_override "the nearer dog"
  *set combat_enemy_hp_override 5
  *set combat_enemy_ac_override 11
  *set combat_enemy_atk_override 2
  *set combat_lib_2 "beast"
  *set combat_enemy2_name_override "Dog"
  *set combat_enemy2_epithet_override "the other dog"
  *set combat_enemy2_hp_override 5
  *set combat_enemy2_ac_override 11
  *set combat_enemy2_atk_override 2
  *set combat_enemy2_range 2
*gosub_scene combat fight_library
*set scenery_combat_place ""
*if (combat_outcome = "player_died")
  *set death_cause "combat"
  *gosub te_death_place
  *if (te_beast = "wolf")
    *set death_enemy_epithet "the wolves at camp"
  *elseif (te_beast = "boar")
    *set death_enemy_epithet "the boar at camp"
  *else
    *set death_enemy_epithet "the dogs at camp"
  *goto_scene death death_screen
*if (combat_outcome = "victory")
  *goto te_cb_fight_won
*if (combat_outcome = "rescued")
  *goto te_cb_fight_rescued
*goto te_cb_fight_fled

*label te_cb_fight_won
*set minutes_to_pass 15
*set time_advance_call_id "te_cb_fight_win_time"
*gosub te_clock
*if (te_beast = "dogs")
  The last dog goes still on the grass, and the road falls quiet again. Nothing on them is worth taking, so you drag them off the verge and return to your bedroll.
  *goto te_end
*if (te_beast = "boar")
  The wild boar collapses heavily beside camp and does not rise. Between the thick hide, meat, and curved tusks, it is worth a quick quarter hour's work if you have the stomach for dressing game in the dark.
*else
  *if (te_cb_wolves = 2)
    The second wolf drops beside the first, and the night settles quiet around your camp. Both winter coats are whole enough to fetch coin from a trapper or hide yard if you take the time to skin them.
  *else
    The timber wolf drops motionless at the edge of camp, and the night goes still. Its thick grey pelt is whole enough to fetch coin from a trapper or hide yard if you take a quarter hour to skin it.
*choice
  *if (te_beast = "boar")
    # Dress the carcass before turning in. [~15 min]@{show_stat_hints  [Survival DC 11]|}
      *goto te_cb_skin
  *if (te_beast = "wolf")
    # Skin @{(te_cb_wolves = 2) the wolves|the wolf} before turning in. [~15 min]@{show_stat_hints  [Survival DC 11]|}
      *goto te_cb_skin
  # Drag it clear of camp and turn in.
    You haul the dead weight well downwind of camp so nothing else smells it before morning, wipe your hands on the grass, and return to your gear.
    *goto te_end

*label te_cb_skin
*gosub_scene dice_engine roll_skill_check 11 "survival" "" "" "" "" ""
*set minutes_to_pass 15
*set time_advance_call_id "te_cb_skin_time"
*gosub te_clock
*if (check_success)
  *if ((not(stat_bump_locked)) or (not(locked_stat_bump_page_id = page_id)))
    *if (te_beast = "boar")
      *gosub_scene equipment grant_gear "boar_meat" 1
      *gosub_scene equipment grant_gear "animal_fat" 1
      *set raw_hide (raw_hide + 1)
      *set boar_tusk (boar_tusk + 1)
    *else
      *set raw_hide (raw_hide + te_cb_wolves)
    *set stat_bump_locked true
    *set locked_stat_bump_page_id page_id
  *if (te_beast = "boar")
    Working quick and clean before the carcass stiffens, you take a sound cut of meat, a parcel of fat, the tough hide, and a curved tusk, then drag the rest downwind of camp.

    [b][🥩 Gained: 1 Pork Meat, 1 Animal Fat, 1 Raw Hide, 1 Boar Tusk][/b]
  *else
    *if (te_cb_wolves = 2)
      Working methodically in the poor light, you strip both pelts clean, roll them tight for your pack, and haul the remains downwind of camp.

      [b][🐾 Gained: 2 Raw Hides][/b]
    *else
      Working cleanly in the poor light, you take the grey pelt off whole, roll it tight for your pack, and haul the remains downwind of camp.

      [b][🐾 Gained: 1 Raw Hide][/b]
*else
  *if (te_beast = "boar")
    Your hands slip on the tough bristle in the poor light, nicking the gut and spoiling the meat. You wipe your hands on the grass and haul the ruined carcass downwind of camp.
  *elseif (te_cb_wolves = 2)
    You rush the work in the poor light and tear both pelts down the flank past saving. You wipe your hands and haul the remains downwind of camp.
  *else
    You rush the work in the poor light and tear the pelt down the flank past saving. You wipe your hands and haul the carcass downwind of camp.
*goto te_end

*label te_cb_fight_rescued
*if ((not(stat_bump_locked)) or (not(locked_stat_bump_page_id = page_id)))
  *if (not(te_cb_bait = "none"))
    *set te_cb_lost_bait true
    *gosub_scene equipment sell_gear te_cb_bait
  *else
    *set te_cb_lost_bait false
  *set stat_bump_locked true
  *set locked_stat_bump_page_id page_id
You come to on the cold dirt, aching from head to heel. Whatever came out of the dark has already wandered off, leaving you battered and shivering.
*if (te_cb_lost_bait)

  Your pack lies open beside your knees, and ${te_cb_bait_phrase} is gone.

  [b][🍖 Lost: 1 ${te_cb_bait_name}][/b]
*set minutes_to_pass 45
*set time_advance_call_id "te_cb_rescued_time"
*gosub te_clock
*goto te_end

*label te_cb_fight_fled
*if (has_horse)
  You yank ${horse_name}'s slip-knot free, haul yourself into the saddle with your pack, and ride hard into the dark until nothing follows behind you. You do not go back to the cold camp tonight.
*else
  You snatch up your pack and break away from camp into the dark, your ${feet_prose} pounding the verge until your lungs burn and nothing follows behind you. You do not go back to the cold camp tonight.
*set minutes_to_pass 30
*set time_advance_call_id "te_cb_fled_time"
*gosub te_clock
*page_break Back on the road…
*goto_scene overworld/overworld ow_event_done

*comment ── HELPERS FOR te_camp_beasts ──
*label te_cb_pick_beast
*set name_seed ow_event_seed
*set name_salt 36
*set name_n 3
*gosub_scene names name_roll
*script var o = window.Overworld, n = o.nodes[stats.ow_pos], d = o.dangerOf(stats.ow_pos), r = Number(stats.name_rolled) || 0, f = String(stats.te_cb_force_beast || ""); stats.te_danger = d; stats.te_kind = n.kind; if (f) { stats.te_beast = f; } else if (n.kind === "road") { stats.te_beast = (r === 0) ? "fox" : ((r === 1) ? "dogs" : (d >= 1 ? "wolf" : "fox")); } else { stats.te_beast = (r === 0) ? "wolf" : ((r === 1) ? "boar" : "fox"); } stats.te_cb_wolves = (stats.te_beast === "wolf" && d >= 3) ? 2 : 1;
*return

*label te_cb_pick_bait
*set te_cb_bait "none"
*set te_cb_bait_name ""
*set te_cb_bait_phrase ""
*if (has_boar_meat)
  *set te_cb_bait "boar_meat"
  *set te_cb_bait_name "Pork Meat"
  *set te_cb_bait_phrase "a cut of pork"
*elseif (has_venison)
  *set te_cb_bait "venison"
  *set te_cb_bait_name "Venison"
  *set te_cb_bait_phrase "a strip of venison"
*elseif (has_beef)
  *set te_cb_bait "beef"
  *set te_cb_bait_name "Beef"
  *set te_cb_bait_phrase "a cut of beef"
*elseif (has_fish)
  *set te_cb_bait "fish"
  *set te_cb_bait_name "Fish"
  *set te_cb_bait_phrase "a salted fish"
*elseif (has_dressed_chicken)
  *set te_cb_bait "dressed_chicken"
  *set te_cb_bait_name "Chicken Meat"
  *set te_cb_bait_phrase "a piece of chicken"
*elseif (has_trail_rations)
  *set te_cb_bait "trail_rations"
  *set te_cb_bait_name "Trail Rations"
  *set te_cb_bait_phrase "a parcel of trail rations"
*return

*label te_cb_pick_warn
*set te_cb_warn "none"
*if (has_horse)
  *set te_cb_warn "horse"
*elseif ((known_alarm) and (character_class = "wizard"))
  *set te_cb_warn "alarm"
*return

*label te_cb_scare_light
*set te_flat 0
*set check_flat_bonus_label ""
*if (te_fire)
  *set te_flat 2
  *set check_flat_bonus_label " | campfire"
*elseif (te_means = "own")
  *set te_flat 2
  *set check_flat_bonus_label " | light in hand"
*elseif (te_means = "glow")
  *set te_flat 1
  *set check_flat_bonus_label " | light"
*return
```

---

## 3. Existing Helpers & Variables Used (With Source Files)

| Symbol / Helper | Role Here | Source File (from Bundle) |
| --- | --- | --- |
| `CAMP_EVENTS`, `campEventPlan`, `Overworld.nodes`, `Overworld.dangerOf` | Schedules `camp_beasts` on dusk/dark campable tiles and reads tile `kind` / effective danger | `web/mygame/overworld-data.js` |
| `ow_camp_pre`, `ow_camp`, `ow_event_done`, `ow_here` | Dispatches camp event, runs 8h/dawn camp sleep, clears `ow_event_id`, returns to map | `web/mygame/scenes/overworld/overworld.txt` |
| `ow_pos`, `ow_on`, `ow_can_camp`, `ow_camp_mode`, `ow_event_id`, `ow_event_seed`, `ow_event_force`, `ow_event_last_day` | Overworld/camp state & deterministic seed | `web/mygame/scenes/overworld/overworld.txt` |
| `te_fire_pick`, `te_means_pick`, `te_clock`, `te_death_place`, `te_end` | Detects fire/light sources, advances outdoor clock + neglect death check, sets death location, routes to `ow_camp` | `web/mygame/scenes/overworld/travel_events.txt` |
| `te_company`, `te_wet`, `te_ok`, `te_pay`, `te_fire`, `te_means`, `te_dark`, `te_beast`, `te_danger`, `te_kind`, `te_dc`, `te_flat` | Shared travel-event globals | `web/mygame/scenes/overworld/travel_events.txt` |
| `names name_roll`, `name_seed`, `name_salt`, `name_n`, `name_rolled` | Deterministic seeded roll for beast selection (unused salt `36`) | Called in `travel_events.txt` *(defined in `names.txt`)* |
| `dice_engine roll_skill_check`, `dice_engine boon_preview`, `check_success`, `check_flat_bonus`, `check_flat_bonus_label`, `advantage`, `boon_will_apply` | Skill checks, campfire/light flat bonus, early-warning advantage, sidebar `Thaumaturgy` preview | Called in `travel_events.txt`, `bolted_mare.txt`, `lovely_letter.txt`; rules in `GAMEPLAY_MECHANICS_RULES.md` §1, §5 |
| `dungeon dg_spell_source`, `dungeon dg_spell_cast`, `dg_ss_can`, `dg_ss_cost`, `dg_ss_tag` | Evaluates & casts `Speak with Animals` (`active` / `free` / `slot` / `scroll`) | Called in `bolted_mare.txt`, `greybank_frying_pan.txt`; rules in `GAMEPLAY_MECHANICS_RULES.md` §1, §10 |
| `combat fight_library`, `combat_is_nonlethal`, `combat_player_can_die`, `combat_open_sky`, `combat_no_morale`, `combat_enemy_advantage`, `combat_terrain_layout`, `combat_lib_1..3`, `combat_enemy*_override`, `combat_enemy2_range`, `combat_outcome` | Runs beast combat and returns `victory` / `rescued` / `fled` / `player_died` | Called in `travel_events.txt`, `bolted_mare.txt`, `horn_and_hide.txt`; rules in `GAMEPLAY_MECHANICS_RULES.md` §6 |
| `equipment grant_gear`, `equipment sell_gear` | Grants `boar_meat` / `animal_fat`; spends 1 unit of catalog bait food | `grant_gear` verified in `travel_events.txt`, `greybank_frying_pan.txt`, `lovely_letter.txt`; `sell_gear` cited in `GAMEPLAY_MECHANICS_RULES.md` §2 & `EQUIPMENT_AND_ITEMS_REFERENCE.md` §11–14 |
| `has_boar_meat`, `has_venison`, `has_beef`, `has_fish`, `has_dressed_chicken`, `has_trail_rations`, `has_animal_fat`, `spare_*`, `raw_hide`, `boar_tusk`, `has_scroll_speak_with_animals` | Catalog bait/loot items and counted salvage | `web/mygame/inventory-data.js`, `EQUIPMENT_AND_ITEMS_REFERENCE.md` §11 |
| `has_horse`, `horse_name`, `horse_pos`, `known_control_flames`, `has_tinderbox`, `known_fire_bolt`, `known_prestidigitation`, `known_light`, `weapon`, `feet_prose`, `show_stat_hints` | Camp, mount, spell, worn-gear, and UI globals | `overworld.txt`, `travel_events.txt`, `greybank_frying_pan.txt`, `NARRATIVE_GUIDELINES.md` §1 |
| `stat_bump_locked`, `locked_stat_bump_page_id`, `page_id`, `time_advance_call_id`, `minutes_to_pass`, `time_period` | Replay locks & clock variables | `travel_events.txt`, `GAMEPLAY_MECHANICS_RULES.md` §1 |
| `scenery_combat_place`, `"prologue_camp_night"` | Night-camp combat backdrop key | Backdrop key list in bundle header; usage in `bolted_mare.txt`, `horn_and_hide.txt` |
| `death death_screen`, `death_cause`, `death_enemy_epithet`, `death_location_name` | Combat/neglect death routing | `travel_events.txt`, `overworld.txt` |

---

## 4. Flagged Items Not Verifiable From the Bundle

Verify these 7 items against the full repo before running `quicktest` / `play_all`:

1. **`equipment.txt` `sell_gear` parameter count & lock behavior** (`equipment.txt` not in bundle): Confirm whether `sell_gear` takes 1 arg (`*gosub_scene equipment sell_gear te_cb_bait`) or 2 (`*gosub_scene equipment sell_gear te_cb_bait 1`), and confirm it doesn't touch `stat_bump_locked` internally.
2. **Exact `startup_parts/*.txt` file** (`startup_parts/` not in bundle): Put the 8 `te_cb_*` `*create` lines in the part file holding `te_beast` / `te_company`, then run `node tools/build_startup.js`.
3. **`known_alarm` and `character_class` literal `"wizard"`** (`character_progression.txt` & `startup_parts/` not in bundle): Confirm `known_alarm` exists as a `*create`d global set by `refresh_known_spells` and `character_class` stores lowercase `"wizard"`.
4. **`dice_engine.txt` `boon_preview "thaumaturgy"` on multi-skill `roll_skill_check`** (`dice_engine.txt` not in bundle): Confirm whether sidebar `Thaumaturgy` fires on `roll_skill_check te_dc "intimidation" "" "survival" "" "animal_handling" ""` when `Survival` or `Animal Handling` beats `Intimidation`. If `Thaumaturgy` only applies when `Intimidation` wins, print Thaumaturgy flavor from `roll_boon_used` *after* the roll instead of calling `boon_preview` beforehand.
5. **`web/mygame/scenery.js` combat backdrop rule** (`scenery.js` not in bundle): Confirm `scenery_combat_place` applies automatically during `combat.txt` when called from `overworld/travel_events` so `"prologue_camp_night"` displays.
6. **`combat.txt` flee button label & post-flee pause** (`combat.txt` not in bundle): Confirm `"Break off and run"` is the exact button label and check whether fleeing prints an extra `*page_break` before returning to `te_cb_fight_fled` (for Case 6).
7. **`tools/scripted_play.js` JSON schema & `overworld/camp.txt`** (not in bundle): Confirm top-level keys (`scene`, `label`, `steps` with `pick`) against `tools/scripted_play.js`'s header and an existing `tools/play_scripts/systems/*.json` script, and confirm `overworld/camp.txt` routes both `"8h"` and `"dawn"` sleeps to `overworld/overworld ow_camp_pre`.

---

## 5. Scripted-Play Cases (`tools/play_scripts/systems/`, Refresh Enabled)

### Case 1: `camp_beasts_control_flames.json`
*Asserts: 0 cost, 10 min event + 480 min sleep across midnight (`21:00 Day 5 -> 05:10 Day 6`), fatigue cleared, deterministic rollover, returns to `r3` on the map, refresh-safe.*
```json
{
  "scene": "overworld/overworld",
  "label": "ow_camp_pre",
  "refresh": true,
  "refreshText": true,
  "requireNoDeadSpace": true,
  "seed": 4201,
  "stats": {
    "race": "human",
    "ow_on": true,
    "ow_pos": "r3",
    "ow_can_camp": true,
    "ow_camp_mode": "8h",
    "ow_event_force": "camp_beasts",
    "te_cb_force_beast": "wolf",
    "campaign_day": 5,
    "clock_hour": 21,
    "clock_minute": 0,
    "time_period": "Night",
    "calendar_month": "Leo",
    "calendar_month_num": 5,
    "weather": "Clear",
    "weather_day": "Clear",
    "weather_day_wet": false,
    "weather_tomorrow": "Clear",
    "forecast_missed": false,
    "has_tinderbox": true,
    "known_control_flames": true,
    "has_boar_meat": true,
    "spare_boar_meat": 0,
    "minutes_since_rest": 900,
    "minutes_since_meal": 120,
    "hp_current": 12,
    "hp_max": 12
  },
  "watch": [
    "campaign_day", "clock_hour", "clock_minute", "ow_on", "ow_pos",
    "ow_event_id", "te_cb_force_beast", "has_boar_meat", "minutes_since_rest"
  ],
  "steps": [
    { "pick": "Flare the campfire into a wall of sparks" },
    { "pick": "Settle down for the night" }
  ],
  "expect": {
    "vars": {
      "campaign_day": 6,
      "clock_hour": 5,
      "clock_minute": 10,
      "ow_on": true,
      "ow_pos": "r3",
      "ow_event_id": "none",
      "te_cb_force_beast": "",
      "has_boar_meat": true,
      "minutes_since_rest": 0
    },
    "text": [
      "You slept 8 hours on the road. Fatigue cleared.",
      "Longshade Edge"
    ]
  }
}
```

### Case 2: `camp_beasts_feed_scrap.json`
*Asserts: exactly 1 Pork Meat spent (`spare_boar_meat: 1 -> 0`, `has_boar_meat: true`, no double-spend on refresh), 10 min + 480 min sleep (`05:10 Day 6`), fatigue cleared, returns to `r3`.*
```json
{
  "scene": "overworld/overworld",
  "label": "ow_camp_pre",
  "refresh": true,
  "refreshText": true,
  "requireNoDeadSpace": true,
  "seed": 4202,
  "stats": {
    "race": "human",
    "ow_on": true,
    "ow_pos": "r3",
    "ow_can_camp": true,
    "ow_camp_mode": "8h",
    "ow_event_force": "camp_beasts",
    "te_cb_force_beast": "boar",
    "campaign_day": 5,
    "clock_hour": 21,
    "clock_minute": 0,
    "time_period": "Night",
    "calendar_month": "Leo",
    "calendar_month_num": 5,
    "weather": "Clear",
    "weather_day": "Clear",
    "weather_day_wet": false,
    "weather_tomorrow": "Clear",
    "forecast_missed": false,
    "has_tinderbox": true,
    "has_boar_meat": true,
    "spare_boar_meat": 1,
    "minutes_since_rest": 900,
    "minutes_since_meal": 120,
    "hp_current": 12,
    "hp_max": 12
  },
  "watch": [
    "campaign_day", "clock_hour", "clock_minute", "has_boar_meat",
    "spare_boar_meat", "ow_on", "ow_pos", "ow_event_id", "minutes_since_rest"
  ],
  "steps": [
    { "pick": "Toss it a cut of pork to buy a quiet night" },
    { "pick": "Settle down for the night" }
  ],
  "expect": {
    "vars": {
      "campaign_day": 6,
      "clock_hour": 5,
      "clock_minute": 10,
      "has_boar_meat": true,
      "spare_boar_meat": 0,
      "ow_on": true,
      "ow_pos": "r3",
      "ow_event_id": "none",
      "minutes_since_rest": 0
    },
    "text": [
      "Spent: 1 Pork Meat",
      "Longshade Edge"
    ]
  }
}
```

### Case 3: `camp_beasts_speak_animals_scroll.json`
*Asserts: exactly 1 Animal Speech Scroll consumed (`spare_scroll_speak_with_animals: 1 -> 0`, `te_cb_cast_cost: "scroll"`, no double-spend or `refreshText` drift even after `15 min` expires the 10-minute timer), food untouched, 15 min + 480 min sleep (`05:15 Day 6`), returns to `r1`.*
```json
{
  "scene": "overworld/overworld",
  "label": "ow_camp_pre",
  "refresh": true,
  "refreshText": true,
  "requireNoDeadSpace": true,
  "seed": 4203,
  "stats": {
    "race": "human",
    "ow_on": true,
    "ow_pos": "r1",
    "ow_can_camp": true,
    "ow_camp_mode": "8h",
    "ow_event_force": "camp_beasts",
    "te_cb_force_beast": "fox",
    "character_class": "fighter",
    "campaign_day": 5,
    "clock_hour": 21,
    "clock_minute": 0,
    "time_period": "Night",
    "calendar_month": "Leo",
    "calendar_month_num": 5,
    "weather": "Clear",
    "weather_day": "Clear",
    "weather_day_wet": false,
    "weather_tomorrow": "Clear",
    "forecast_missed": false,
    "has_tinderbox": true,
    "has_scroll_speak_with_animals": true,
    "spare_scroll_speak_with_animals": 1,
    "has_trail_rations": true,
    "spare_trail_rations": 0,
    "minutes_since_rest": 900,
    "minutes_since_meal": 120,
    "hp_current": 12,
    "hp_max": 12
  },
  "watch": [
    "campaign_day", "clock_hour", "clock_minute", "te_cb_cast_cost",
    "has_scroll_speak_with_animals", "spare_scroll_speak_with_animals",
    "has_trail_rations", "ow_on", "ow_pos", "ow_event_id"
  ],
  "steps": [
    { "pick": "Speak to it before it comes closer" },
    { "pick": "Settle down for the night" }
  ],
  "expect": {
    "vars": {
      "campaign_day": 6,
      "clock_hour": 5,
      "clock_minute": 15,
      "te_cb_cast_cost": "scroll",
      "has_scroll_speak_with_animals": true,
      "spare_scroll_speak_with_animals": 0,
      "has_trail_rations": true,
      "ow_on": true,
      "ow_pos": "r1",
      "ow_event_id": "none"
    },
    "text": [
      "Terrible host.",
      "The River Road"
    ]
  }
}
```

### Case 4: `camp_beasts_scare_fox_fail.json`
*Asserts fail-forward cost: starts at `01:00` Pre-Dawn (`"dark"` with no midnight rollover consuming `rand`), rolls `2` vs DC 10 (`human`, no Halfling Lucky), fox steals exactly 1 Trail Rations (`spare_trail_rations: 1 -> 0`, `te_cb_lost_bait: true`, no double-loss on refresh), 15 min + 480 min sleep (`09:15 Day 5`), returns to `r1`.*
```json
{
  "scene": "overworld/overworld",
  "label": "ow_camp_pre",
  "refresh": true,
  "refreshText": true,
  "requireNoDeadSpace": true,
  "rand": [2],
  "stats": {
    "race": "human",
    "ow_on": true,
    "ow_pos": "r1",
    "ow_can_camp": true,
    "ow_camp_mode": "8h",
    "ow_event_force": "camp_beasts",
    "te_cb_force_beast": "fox",
    "campaign_day": 5,
    "clock_hour": 1,
    "clock_minute": 0,
    "time_period": "Pre-Dawn",
    "calendar_month": "Leo",
    "calendar_month_num": 5,
    "weather": "Clear",
    "weather_day": "Clear",
    "weather_day_wet": false,
    "weather_tomorrow": "Clear",
    "forecast_missed": false,
    "has_tinderbox": false,
    "has_horse": false,
    "has_hooded_lantern": false,
    "has_trail_rations": true,
    "spare_trail_rations": 1,
    "charisma": 10,
    "wisdom": 10,
    "minutes_since_rest": 900,
    "minutes_since_meal": 120,
    "hp_current": 12,
    "hp_max": 12
  },
  "watch": [
    "campaign_day", "clock_hour", "clock_minute",
    "has_trail_rations", "spare_trail_rations", "te_cb_lost_bait",
    "ow_on", "ow_pos", "ow_event_id"
  ],
  "steps": [
    { "pick": "Drive it back from camp" },
    { "pick": "Settle down for the night" }
  ],
  "expect": {
    "vars": {
      "campaign_day": 5,
      "clock_hour": 9,
      "clock_minute": 15,
      "has_trail_rations": true,
      "spare_trail_rations": 0,
      "te_cb_lost_bait": true,
      "ow_on": true,
      "ow_pos": "r1",
      "ow_event_id": "none"
    },
    "text": [
      "Lost: 1 Trail Rations",
      "The River Road"
    ]
  }
}
```

### Case 5: `camp_beasts_boar_fight_skin.json`
*Asserts combat victory + skinning rewards: explicit Fighter kit vs 11 HP Wild Boar, grants exactly `+1 boar_meat`, `+1 animal_fat`, `+1 raw_hide`, `+1 boar_tusk` (none doubled on refresh), 15 min fight + 15 min skinning + 480 min sleep (`05:30 Day 6`), fatigue cleared, returns to `r3`. Tune the `"Attack"` step count / `"Push Forward"` / `seed` once locally with `"refresh": true` already on.*
```json
{
  "scene": "overworld/overworld",
  "label": "ow_camp_pre",
  "refresh": true,
  "refreshText": true,
  "requireNoDeadSpace": true,
  "seed": 4208,
  "stats": {
    "race": "human",
    "ow_on": true,
    "ow_pos": "r3",
    "ow_can_camp": true,
    "ow_camp_mode": "8h",
    "ow_event_force": "camp_beasts",
    "te_cb_force_beast": "boar",
    "character_class": "fighter",
    "character_level": 2,
    "strength": 18,
    "constitution": 16,
    "wisdom": 16,
    "str_mod": 4,
    "wis_mod": 3,
    "prof_bonus": 2,
    "skill_survival": true,
    "weapon": "longsword",
    "weapon_damage": "1d8 slashing",
    "weapon_type": "melee",
    "equipped_weapon_id": "longsword",
    "has_longsword": true,
    "armor_class": 16,
    "hp_current": 26,
    "hp_max": 26,
    "campaign_day": 5,
    "clock_hour": 21,
    "clock_minute": 0,
    "time_period": "Night",
    "calendar_month": "Leo",
    "calendar_month_num": 5,
    "weather": "Clear",
    "weather_day": "Clear",
    "weather_day_wet": false,
    "weather_tomorrow": "Clear",
    "forecast_missed": false,
    "has_tinderbox": true,
    "has_boar_meat": false,
    "spare_boar_meat": 0,
    "has_animal_fat": false,
    "spare_animal_fat": 0,
    "raw_hide": 0,
    "boar_tusk": 0,
    "minutes_since_rest": 900,
    "minutes_since_meal": 120
  },
  "watch": [
    "campaign_day", "clock_hour", "clock_minute", "combat_outcome", "hp_current",
    "has_boar_meat", "spare_boar_meat", "has_animal_fat", "spare_animal_fat",
    "raw_hide", "boar_tusk", "ow_on", "ow_pos", "ow_event_id", "minutes_since_rest"
  ],
  "steps": [
    { "pick": "face it. [Combat]" },
    { "pick": "Attack" },
    { "pick": "Attack" },
    { "pick": "Dress the carcass before turning in" },
    { "pick": "Settle down for the night" }
  ],
  "expect": {
    "vars": {
      "campaign_day": 6,
      "clock_hour": 5,
      "clock_minute": 30,
      "has_boar_meat": true,
      "spare_boar_meat": 0,
      "has_animal_fat": true,
      "spare_animal_fat": 0,
      "raw_hide": 1,
      "boar_tusk": 1,
      "ow_on": true,
      "ow_pos": "r3",
      "ow_event_id": "none",
      "minutes_since_rest": 0
    },
    "text": [
      "Gained: 1 Pork Meat, 1 Animal Fat, 1 Raw Hide, 1 Boar Tusk",
      "Longshade Edge"
    ]
  }
}
```

### Case 6: `camp_beasts_fight_flee.json`
*Asserts abandoned-camp consequence: fleeing combat spends 30 min (`21:00 -> 21:30 Day 5`), bypasses `ow_camp` sleep entirely (fatigue stays uncleared), clears `ow_event_id` and `te_cb_force_beast`, and returns directly to `r3`. Confirm locally whether `combat.txt` prints a `*page_break` step after `"Break off and run"`.*
```json
{
  "scene": "overworld/overworld",
  "label": "ow_camp_pre",
  "refresh": true,
  "refreshText": true,
  "requireNoDeadSpace": true,
  "seed": 4209,
  "stats": {
    "race": "human",
    "feet_prose": "marching boots",
    "ow_on": true,
    "ow_pos": "r3",
    "ow_can_camp": true,
    "ow_camp_mode": "8h",
    "ow_event_force": "camp_beasts",
    "te_cb_force_beast": "wolf",
    "character_class": "rogue",
    "dexterity": 16,
    "hp_current": 12,
    "hp_max": 12,
    "campaign_day": 5,
    "clock_hour": 21,
    "clock_minute": 0,
    "time_period": "Night",
    "calendar_month": "Leo",
    "calendar_month_num": 5,
    "weather": "Clear",
    "weather_day": "Clear",
    "weather_day_wet": false,
    "weather_tomorrow": "Clear",
    "forecast_missed": false,
    "has_tinderbox": true,
    "has_horse": false,
    "minutes_since_rest": 900,
    "minutes_since_meal": 120
  },
  "watch": [
    "campaign_day", "clock_hour", "clock_minute",
    "minutes_since_rest", "ow_on", "ow_pos", "ow_event_id", "te_cb_force_beast"
  ],
  "steps": [
    { "pick": "face it. [Combat]" },
    { "pick": "Break off and run" },
    { "pick": "Back on the road" }
  ],
  "expect": {
    "vars": {
      "campaign_day": 5,
      "clock_hour": 21,
      "clock_minute": 30,
      "ow_on": true,
      "ow_pos": "r3",
      "ow_event_id": "none",
      "te_cb_force_beast": ""
    },
    "text": [
      "You do not go back to the cold camp tonight.",
      "Longshade Edge"
    ],
    "noText": [
      "You slept 8 hours on the road. Fatigue cleared."
    ]
  }
}
```

---

## 6. Verification Commands

```bash
node tools/build_startup.js
node tools/check_overworld_map.js
node tools/lint_all.js web/mygame/scenes/overworld/travel_events.txt
node tools/lint_all.js web/mygame/scenes/overworld/overworld.txt
node tools/quicktest_parallel.js --changed
node tools/play_all.js camp_beasts
```