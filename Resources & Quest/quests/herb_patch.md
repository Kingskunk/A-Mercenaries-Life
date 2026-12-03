
---

### 1. `web/mygame/overworld-data.js`
Add one row inside `TRAVEL_EVENTS` (around line 556, alongside `caught_animal` and `lost_traveller`):

```javascript
    { id: "herb_patch", kinds: ["road", "forest", "hills"], territories: [], weight: [2, 2, 2, 2], when: ["day"] },
```

*(Using `["road", "forest", "hills"]` matches `caught_animal` so the encounter can appear across the Western Vale's road network as well as Longshade `woodroad` and `hills` tiles. Variant 0 automatically switches between `silverleaf` on forest/woodroad tiles and `sage` on road/hills tiles.)*

---

### 2. `web/mygame/scenes/overworld/overworld.txt`
Add one dispatch branch inside `*label ow_event`:

```choicescript
*if (ow_event_id = "herb_patch")
  *goto_scene overworld/travel_events te_herb_patch
```

---

### 3. `web/mygame/scenes/overworld/travel_events.txt`
Append this block to the bottom of `web/mygame/scenes/overworld/travel_events.txt`:


```choicescript
*comment ====================================================================================
*comment THE UNREACHABLE PATCH. In daylight on a road, forest, woodroad or hills tile.
*comment Three seeded variations (te_variant 0 to 2, from ow_event_seed):
*comment   0 = high rock shelf with silverleaf (forest/woodroad) or sage (road/hills)
*comment   1 = split oak weeping oakheart balsam beneath a paper wasp nest
*comment   2 = briar bank of brambleberries guarded by a giant viper (optional venom harvest)
*comment te_extra (0 to 4) varies patch richness (te_extra = 4 adds +1 piece) and viper talk.
*comment Reuses existing te_* globals (te_drop1, te_drop1_name, te_loot, te_hurt) and
*comment stat_bump_locked; needs no new startup variables.
*comment ====================================================================================
*label te_herb_patch
*set te_wet false
*set te_pay 0
*set te_ok false
*gosub te_variety
*script stats.te_kind = window.Overworld.nodes[stats.ow_pos].kind; stats.te_danger = window.Overworld.dangerOf(stats.ow_pos);
*if (te_variant = 0)
  *goto te_hp_v0
*if (te_variant = 1)
  *goto te_hp_v1
*goto te_hp_v2

*comment ── VARIANT 0: THE CRUMBLING ROCK SHELF (silverleaf or sage) ──────────────────────
*label te_hp_v0
*if ((te_kind = "forest") or (te_kind = "woodroad"))
  *set te_drop1 "silverleaf"
  *set te_drop1_name "silverleaf"
*else
  *set te_drop1 "sage"
  *set te_drop1_name "sage"
*gosub_scene dungeon dg_spell_source "mage_hand" "Mage Hand" 0 "cantrip"
*temp te_hp0_mh dg_ss_can
*temp te_hp0_mh_tag dg_ss_tag
*gosub_scene dungeon dg_spell_source "jump" "Jump" 0 "spell"
*temp te_hp0_jump dg_ss_can
*temp te_hp0_jump_tag dg_ss_tag
[b]◈ ON THE ROAD[/b]
*line_break
*if (te_drop1 = "silverleaf")
  A crisp smell of crushed leaves drifts down off a steep bank beside the road. Ten feet up, where a fallen limb has opened a break in the canopy, a thick cluster of soft silver leaves clings to a narrow shelf of loose grey stone.
*else
  A warm, dusty smell of herbs drifts down off a steep cutting beside the road. Ten feet up, growing out of a narrow seam of pale stone, sits a full cluster of broad grey leaves you know at once: wild sage.
*if (te_extra = 4)
  The stems stand unusually thick and untouched, enough for more than the usual handful.
*if (weather_wet)
  Rain darkens the rock face and leaves the footholds slick with mud and grit.
*elseif ((ground_state = "sodden") or (ground_state = "wet"))
  The rock face is still dark from earlier rain, and loose gravel trickles down whenever a gust brushes the lip.
*else
  The stone below the shelf is dry and flaky, ready to break away under careless weight.

*choice
  # Climb the bank to the ledge. [~20 min]@{show_stat_hints  [Athletics / Acrobatics DC 12]|}@{has_hemp_rope  [Rope: Adv]|}
    *goto te_hp_v0_climb
  # Look for a gentler way up from behind. [~30 min]@{show_stat_hints  [Survival / Nature DC 12]|}
    *goto te_hp_v0_scout
  *if (te_hp0_mh)
    # Pluck the ${te_drop1_name} with Mage Hand. [~10 min] [${te_hp0_mh_tag}]
      *goto te_hp_v0_mh
  *if (te_hp0_jump)
    # Leap up to the ledge with Jump. [~10 min] [${te_hp0_jump_tag}]
      *goto te_hp_v0_jump
  # Leave the ledge and walk on.
    *goto te_hp_v0_walk

*label te_hp_v0_walk
You eye the loose stone beneath the shelf and decide it is not worth a twisted ankle. You step back onto the track and walk on.
*goto te_end

*label te_hp_v0_climb
*if (has_hemp_rope)
  *set advantage true
  You toss a looped end of your rope over a stout root jutting out beside the shelf, test the pull twice, and start up the bank with the line tight in your grip.
*else
  You test the lowest holds along the bank and start up toward the narrow shelf.
*set check_task_type "footing"
*gosub_scene dice_engine roll_skill_check 12 "athletics" "" "acrobatics" "" "" ""
*set check_task_type "none"
*set te_ok check_success
*if (te_ok)
  *set te_loot 2
  *if (te_extra = 4)
    *set te_loot 3
  *gosub te_hp_grant_v0
  *if (check_skill = "Athletics")
    You haul yourself over the lip before the loose stone can shift, pinch the stems off near the base, and drop lightly back to the verge.
  *else
    You balance your weight on the firmer seams, steady yourself along the narrow shelf just long enough to pluck the stems whole, and slide back down to the road.
  *if (has_hemp_rope)
    A sharp flick brings your rope free of the root above, and you coil it as you pack the leaves away.

  [b][🌿 Gathered: ${te_loot} ${te_drop1_name}][/b]
  *set minutes_to_pass 20
*else
  *gosub te_hp_bruise
  Halfway up, a flat shelf of stone shears away under your ${feet_prose}. You slide back to the verge in a rattle of gravel, scraping your elbow hard on the bank while the falling rubble strips the stems off the ledge and buries them in grit.
  *if (te_hurt > 0)

    [b][🩸 Lost ${te_hurt} HP][/b]
  *set minutes_to_pass 35
*set time_advance_call_id "te_hp_v0_climb_time"
*gosub te_clock
*goto te_end

*label te_hp_v0_scout
You leave the loose face alone and push into the brush along the shoulder, looking for a firmer way round to the top of the bank.
*gosub_scene dice_engine roll_skill_check 12 "survival" "" "nature" "" "" ""
*set te_ok check_success
*if (te_ok)
  *set te_loot 2
  *if (te_extra = 4)
    *set te_loot 3
  *gosub te_hp_grant_v0
  *if (check_skill = "Survival")
    Thirty paces back you find an old deer run winding up between tight roots. It brings you right above the ledge, where you lie flat on solid earth, reach down, and snap the stems free without dislodging a stone.
  *else
    You follow a seam of tougher soil around the shoulder of the bank until the slope eases, reach the shelf from above, and pinch the healthy stems away without tearing up the roots.

  [b][🌿 Gathered: ${te_loot} ${te_drop1_name}][/b]
  *set minutes_to_pass 30
*else
  The brush behind the bank turns into thick thorn and deadfall with no way through to the rim. After half an hour of snagging your clothes and circling back to the same ditch, you give it up and return to the road with nothing to show for it.
  *set minutes_to_pass 35
*set time_advance_call_id "te_hp_v0_scout_time"
*gosub te_clock
*goto te_end

*label te_hp_v0_mh
*gosub_scene dungeon dg_spell_source "mage_hand" "Mage Hand" 0 "cantrip"
*gosub_scene dungeon dg_spell_cast "mage_hand"
*set te_ok true
*set te_loot 2
*if (te_extra = 4)
  *set te_loot 3
*gosub te_hp_grant_v0
You stay squarely on the road and send a pale spectral hand drifting up to the stone shelf. Finger by finger it snaps the best stems free without shaking a pebble loose, then lowers the fresh bundle straight into your palm.

[b][🌿 Gathered: ${te_loot} ${te_drop1_name}][/b]
*set minutes_to_pass 10
*set time_advance_call_id "te_hp_v0_mh_time"
*gosub te_clock
*goto te_end

*label te_hp_v0_jump
*gosub_scene dungeon dg_spell_source "jump" "Jump" 0 "spell"
*gosub_scene dungeon dg_spell_cast "jump"
*set te_ok true
*set te_loot 2
*if (te_extra = 4)
  *set te_loot 3
*gosub te_hp_grant_v0
*if (dg_ss_cost = "scroll")
  You unroll the scroll and read its sharp blue line aloud until the paper crumbles, and a sudden lightness floods your legs.
*elseif (dg_ss_cost = "slot")
  You murmur the word and feel the spell leave you, lightness gathering in your legs.
*else
  You wake the old knack in your legs with a quick word.

One easy spring clears the crumbling face altogether. You land steady on the narrow lip, pluck the stems free, and drop back to the road without bruising a heel.

[b][🌿 Gathered: ${te_loot} ${te_drop1_name}][/b]
*set minutes_to_pass 10
*set time_advance_call_id "te_hp_v0_jump_time"
*gosub te_clock
*goto te_end

*label te_hp_grant_v0
*if (not(stat_bump_locked)) or (not(locked_stat_bump_page_id = page_id))
  *if (te_drop1 = "silverleaf")
    *set silverleaf (silverleaf + te_loot)
  *else
    *set sage (sage + te_loot)
  *set stat_bump_locked true
  *set locked_stat_bump_page_id page_id
*return

*comment ── VARIANT 1: THE WASP NEST OVER OAKHEART BALSAM ──────────────────────────────
*label te_hp_v1
*gosub te_fire_pick
*gosub_scene dungeon dg_spell_source "mage_hand" "Mage Hand" 0 "cantrip"
*temp te_hp1_mh dg_ss_can
*temp te_hp1_mh_tag dg_ss_tag
*gosub_scene dungeon dg_spell_source "control_flames" "Control Flames" 0 "cantrip"
*temp te_hp1_cf ((te_fire) and (dg_ss_can))
*temp te_hp1_cf_tag dg_ss_tag
[b]◈ ON THE ROAD[/b]
*line_break
Beside the verge stands an old oak split down one side by an old storm. Thick amber clots of oakheart balsam ooze down the raw scar, filling the air with a sharp, sweet resin smell.
*if (te_extra = 4)
  The seam has wept heavily for weeks, crusting the bark with generous beads of amber.

Just above the richest seam hangs a grey paper wasp nest the size of a bucket.
*if (weather_wet)
  Tucked dry beneath the leaning overhang of bark, dozens of yellow wasps crawl tight over the shell, restless at the damp.
*else
  Yellow wasps drift in and out of the mouth in a low, steady hum right above the weeping bark.

*choice
  *if (te_hp1_cf)
    # Smoke the nest with Control Flames and scrape the resin. [~15 min] [${te_hp1_cf_tag}]
      *goto te_hp_v1_cf
  *if ((te_fire) and (not(te_hp1_cf)))
    # Light damp leaves to smoke the nest. [~20 min]@{show_stat_hints  [Survival / Nature DC 10]|}@{has_pitch_torch  [Torch: Adv]|}
      *goto te_hp_v1_smoke
  *if (te_hp1_mh)
    # Scrape the resin with Mage Hand from a safe distance. [~10 min] [${te_hp1_mh_tag}]
      *goto te_hp_v1_mh
  # Reach below the nest with steady hands. [~15 min]@{show_stat_hints  [Sleight of Hand / Nature DC 13]|}
    *goto te_hp_v1_reach
  # Leave the nest alone and walk on.
    *goto te_hp_v1_walk

*label te_hp_v1_walk
You give the humming trunk a wide berth and walk on.
*goto te_end

*label te_hp_v1_cf
*gosub_scene dungeon dg_spell_source "control_flames" "Control Flames" 0 "cantrip"
*gosub_scene dungeon dg_spell_cast "control_flames"
*set te_ok true
*set te_loot 2
*if (te_extra = 4)
  *set te_loot 3
*gosub te_hp_grant_v1
*if (has_tinderbox)
  Beneath the sheltered roots you gather a twist of damp moss and dead leaves and strike a spark from your tinderbox until a small flame catches.
*elseif (known_fire_bolt)
  Beneath the sheltered roots you gather a twist of damp moss and dead leaves and touch a tiny thread of fire to the edge until it catches.
*else
  Beneath the sheltered roots you gather a twist of damp moss and dead leaves and flick a spark into it until a small flame catches.

With a slow turn of your hand you flatten the flame into a cool smoulder and guide a thick ribbon of grey smoke straight up across the nest's mouth. Within moments the humming drops to a sluggish crawl. You pry the amber resin off the bark, stamp the moss out, and wrap your find away.

[b][🌿 Gathered: ${te_loot} oakheart balsam][/b]
*set minutes_to_pass 15
*set time_advance_call_id "te_hp_v1_cf_time"
*gosub te_clock
*goto te_end

*label te_hp_v1_smoke
*if (has_pitch_torch)
  *set advantage true
  Beneath the leaning trunk you touch a spark to the tarred tip of your pitch torch just long enough to raise a heavy plume of pitch smoke beneath the nest, then hold it steady downwind.
*elseif (has_tinderbox)
  Beneath the sheltered roots you scrape dry tinder together with damp leaves and moss, strike a spark from your tinderbox, and fan the thin grey smoke up toward the nest.
*elseif (known_fire_bolt)
  Beneath the sheltered roots you touch a small spark of fire to a pile of damp leaves and wave the rising smoke up toward the nest.
*else
  Beneath the sheltered roots you light a handful of damp leaves with a flick of your fingers and fan the grey smoke up toward the nest.
*gosub_scene dice_engine roll_skill_check 10 "survival" "" "nature" "" "" ""
*set te_ok check_success
*if (te_ok)
  *set te_loot 2
  *if (te_extra = 4)
    *set te_loot 3
  *gosub te_hp_grant_v1
  *if (check_skill = "Survival")
    You read the drift of the air and hold the smoke steady across the paper opening until the wasps go sluggish and tuck back inside. You pry the thick amber clots free before the smoke clears.
  *else
    You hold the smoke cool and slow so it dulls the nest instead of panicking it, then ease the hardened amber off the lower scar without disturbing a wing.
  *if (has_pitch_torch)
    You snuff the torch tip in the dirt and stow it before walking on.

  [b][🌿 Gathered: ${te_loot} oakheart balsam][/b]
  *set minutes_to_pass 20
*else
  *gosub te_hp_bruise
  A sudden shift in the breeze whips the smoke back into your eyes and clears the mouth of the nest. A dozen furious wasps pour straight out of the paper shell, stinging your neck and knuckles as you slap at the air and bolt down the road.
  *if (te_hurt > 0)

    [b][🩸 Lost ${te_hurt} HP][/b]
  *set minutes_to_pass 30
*set time_advance_call_id "te_hp_v1_smoke_time"
*gosub te_clock
*goto te_end

*label te_hp_v1_mh
*gosub_scene dungeon dg_spell_source "mage_hand" "Mage Hand" 0 "cantrip"
*gosub_scene dungeon dg_spell_cast "mage_hand"
*set te_ok true
*set te_loot 2
*if (te_extra = 4)
  *set te_loot 3
*gosub te_hp_grant_v1
Standing ten paces clear of the oak, you guide a pale spectral hand along the lower split in the bark. It pries the hardened amber resin free without jarring the trunk, and the wasps never leave their shell.

[b][🌿 Gathered: ${te_loot} oakheart balsam][/b]
*set minutes_to_pass 10
*set time_advance_call_id "te_hp_v1_mh_time"
*gosub te_clock
*goto te_end

*label te_hp_v1_reach
You hold your breath, steady your shoulders, and slide your fingers slowly toward the lowest clot of amber resin beneath the humming paper shell.
*gosub_scene dice_engine roll_skill_check 13 "sleight_of_hand" "" "nature" "" "" ""
*set te_ok check_success
*if (te_ok)
  *set te_loot 1
  *if (te_extra = 4)
    *set te_loot 2
  *gosub te_hp_grant_v1
  *if (check_skill = "Sleight of Hand")
    Your fingers work the hardened resin loose without vibrating the bark, lifting the rich amber away while the wasps drone on overhead.
  *else
    You wait for the brief lull between returning workers, ease the resin off the lowest seam, and back away slowly before the nest notices you.

  [b][🌿 Gathered: ${te_loot} oakheart balsam][/b]
  *set minutes_to_pass 15
*else
  *gosub te_hp_bruise
  A brittle flake of bark snaps loud under your thumb. The low hum turns sharp in a heartbeat, and angry wasps pour down the trunk, driving you back down the road with burning welts across your neck and wrists.
  *if (te_hurt > 0)

    [b][🩸 Lost ${te_hurt} HP][/b]
  *set minutes_to_pass 30
*set time_advance_call_id "te_hp_v1_reach_time"
*gosub te_clock
*goto te_end

*label te_hp_grant_v1
*if (not(stat_bump_locked)) or (not(locked_stat_bump_page_id = page_id))
  *set oakheart_balsam (oakheart_balsam + te_loot)
  *set stat_bump_locked true
  *set locked_stat_bump_page_id page_id
*return

*comment ── VARIANT 2: THE GIANT VIPER IN THE BRAMBLEBERRIES ──────────────────────────
*label te_hp_v2
*gosub_scene dungeon dg_swa_check
*gosub te_swa_hint_set
*gosub_scene dungeon dg_spell_source "mage_hand" "Mage Hand" 0 "cantrip"
*temp te_hp2_mh dg_ss_can
*temp te_hp2_mh_tag dg_ss_tag
[b]◈ ON THE ROAD[/b]
*line_break
Along the shoulder of the track, a thick arch of thorny briars hangs heavy with ripe, dark brambleberries, untouched by birds or passing hands.
*if (te_extra = 4)
  The upper canes bend almost to the ditch under the weight of the fruit.

As you step closer, a dry scrape stops you short.
*if (weather_wet)
  Tucked dry beneath the woven canes on a flat grey stone lies a giant viper as thick as your forearm, six feet of dark scales coiled tight.
*else
  Coiled on a flat grey stone directly beneath the ripest canes lies a giant viper as thick as your forearm, six feet of dark scales.
Its broad head lifts a hand's width off the rock, yellow eyes fixed on your ${feet_prose} as a forked tongue tests the air.

*choice
  # Pick from the far side quietly. [~20 min]@{show_stat_hints  [Stealth / Sleight of Hand DC 12]|}
    *goto te_hp_v2_sneak
  # Coax the viper off the stone. [~20 min]@{show_stat_hints  [Animal Handling / Nature DC 12]|}
    *goto te_hp_v2_coax
  *if (dg_swa_can)
    # Speak with the viper. ${te_swa_hint}
      *goto te_hp_v2_speak
  *if (te_hp2_mh)
    # Pick the berries with Mage Hand from back here. [~10 min] [${te_hp2_mh_tag}]
      *goto te_hp_v2_mh
  # Step in with your ${weapon} and kill the viper.
    *goto te_hp_v2_fight_direct
  # Leave the briars and walk on.
    *goto te_hp_v2_walk

*label te_hp_v2_walk
You back off a pace, leave the briars the whole verge, and walk on. The viper lowers its head back to the stone as you go.
*goto te_end

*label te_hp_v2_sneak
Staying well outside its strike reach, you circle slowly to the far edge of the briar tangle and reach gently for the high canes.
*gosub_scene dice_engine roll_skill_check 12 "stealth" "" "sleight_of_hand" "" "" ""
*if (check_success)
  *set te_ok true
  *set te_loot 2
  *if (te_extra = 4)
    *set te_loot 3
  *gosub te_hp_grant_v2
  *if (check_skill = "Stealth")
    Your steps send no tremor through the dirt. You strip ripe berries off the far canes and step back while the viper never shifts off its stone.
  *else
    You ease the thorns aside without shaking the arch, pluck handfuls of dark berries into a cloth, and withdraw before the viper bothers to uncoil.

  [b][🌿 Gathered: ${te_loot} brambleberry][/b]
  *set minutes_to_pass 20
  *set time_advance_call_id "te_hp_v2_sneak_time"
  *gosub te_clock
  *goto te_end
*else
  A dry briar cane snaps sharp under your ${feet_prose}. The giant viper whips out of the thorns in one smooth coil, fangs bared!
  *set combat_enemy_advantage true
  *goto te_hp_v2_fight

*label te_hp_v2_coax
You pick up a long dead branch from the ditch, leave the viper a clear lane toward the grass, and tap the dirt gently on the far side of the stone.
*gosub_scene dice_engine roll_skill_check 12 "animal_handling" "" "nature" "" "" ""
*if (check_success)
  *set te_ok true
  *set te_loot 2
  *if (te_extra = 4)
    *set te_loot 3
  *gosub te_hp_grant_v2
  *if (check_skill = "Animal Handling")
    You move slowly and leave plenty of room so it sees a way out instead of a trap. After a long stare, the viper pours smoothly off the stone and slides away into the ditch, leaving the briars to you.
  *else
    You tap the ground lightly to send a steady tremor through the stone without waving near its head. Deciding the spot is too noisy, the viper uncoils and glides away into the tall grass, leaving the ripe berries clear.

  [b][🌿 Gathered: ${te_loot} brambleberry][/b]
  *set minutes_to_pass 20
  *set time_advance_call_id "te_hp_v2_coax_time"
  *gosub te_clock
  *goto te_end
*else
  The branch catches a thorn and jerks right across the viper's line of sight. With a loud hiss it lunges straight out of the briars at you!
  *set combat_enemy_advantage true
  *goto te_hp_v2_fight

*label te_hp_v2_speak
*gosub_scene dungeon dg_swa_cast
*if (dg_swa_cost = "ritual")
  You crouch back from the briars and speak the words slowly, the long way, and ten minutes of murmuring later the viper's dry hiss sharpens into sense.
*elseif (dg_swa_cost = "slot")
  You murmur the words and feel the spell leave you, and the viper's dry hiss sharpens into sense.
*elseif (dg_swa_cost = "scroll")
  You unroll the scroll and read it aloud until the parchment crumbles, and the viper's dry hiss sharpens into sense.
*elseif (dg_swa_cost = "active")
  The spell is still on you, and the viper's dry hiss resolves into plain sense.
*else
  You let the old knack loose, and the viper's dry hiss sharpens into sense.

*if ((te_extra modulo 2) = 0)
  "Good stone," the viper hisses, slow and flat. "Mine. Step closer, tall meat, and I bite."

  "Stay on your rock," you tell it, pointing up at the high canes. "I only want the dark berries overhead. My feet stay back on the dirt."

  The viper tastes the air twice, yellow eyes slitted. "Sour things. No blood in them. Take them, then, and leave the stone quiet."
*else
  "Too heavy," the viper rasps, coiling tighter. "Too loud. Go walk somewhere else."

  "I'm not here for you," you say, pointing to the high briars. "Just the berries up top, then I'm gone."

  The viper watches you a long moment without blinking. "No blood in berries. Reach high, stay off my tail, and be quick about it."

It shifts its coils a foot back into the shade while you strip ripe berries from the upper canes.
*set te_ok true
*set te_loot 2
*if (te_extra = 4)
  *set te_loot 3
*gosub te_hp_grant_v2

[b][🌿 Gathered: ${te_loot} brambleberry][/b]
*if (dg_swa_cost = "ritual")
  *set minutes_to_pass 25
*else
  *set minutes_to_pass 15
*set time_advance_call_id "te_hp_v2_speak_time"
*gosub te_clock
*goto te_end

*label te_hp_v2_mh
*gosub_scene dungeon dg_spell_source "mage_hand" "Mage Hand" 0 "cantrip"
*gosub_scene dungeon dg_spell_cast "mage_hand"
*set te_ok true
*set te_loot 2
*if (te_extra = 4)
  *set te_loot 3
*gosub te_hp_grant_v2
Staying well back on the road, you send a pale spectral hand into the upper briars. The giant viper tracks the rustling canes with flat yellow eyes and strikes once at empty air while your magic carries handfuls of ripe berries straight back to your satchel.

[b][🌿 Gathered: ${te_loot} brambleberry][/b]
*set minutes_to_pass 10
*set time_advance_call_id "te_hp_v2_mh_time"
*gosub te_clock
*goto te_end

*label te_hp_v2_fight_direct
You step straight toward the briar bank with your ${weapon} at the ready. The giant viper rises off the flat stone with a sharp hiss and coils to strike!
*set combat_enemy_advantage false
*goto te_hp_v2_fight

*label te_hp_v2_fight
*set combat_is_nonlethal false
*set combat_no_morale true
*set combat_open_sky true
*set combat_lib_1 "beast"
*set combat_enemy_name_override "Giant Viper"
*set combat_enemy_epithet_override "the giant viper"
*set combat_enemy_hp_override 9
*set combat_enemy_ac_override 12
*set combat_enemy_atk_override 3
*set combat_enemy_dmg_sides_override 4
*set combat_enemy_dmg_type_override "piercing"
*set combat_enemy_ability_1_override "venom"
*set combat_lib_2 ""
*gosub_scene combat fight_library
*if (combat_outcome = "player_died")
  *set death_cause "combat"
  *gosub te_death_place
  *set death_enemy_epithet "the giant viper by the road"
  *goto_scene death death_screen
*if (combat_outcome = "victory")
  *goto te_hp_v2_won
*if (combat_outcome = "rescued")
  You stagger back onto the road with venom burning through your veins and your vision swimming. By the time your stomach settles and you can stand straight again, the viper has slipped deep into the briars out of sight.
  *set minutes_to_pass 45
  *set time_advance_call_id "te_hp_v2_rescued_time"
  *gosub te_clock
  *goto te_end
You break clear of the thorns and put twenty paces between yourself and the ditch. The viper does not follow you onto the open road.
*set minutes_to_pass 20
*set time_advance_call_id "te_hp_v2_fled_time"
*gosub te_clock
*goto te_end

*label te_hp_v2_won
*set te_ok true
*set te_loot 2
*if (te_extra = 4)
  *set te_loot 3
*gosub te_hp_grant_v2
The giant viper goes limp across the flat stone, its dark coils unrolling into the grass. With the briars quiet, you strip handfuls of ripe berries into your pack.

[b][🌿 Gathered: ${te_loot} brambleberry][/b]

Beside the stone, the dead snake's jaws still glisten with clear venom. Herbalists pay well for a full phial, if your hands are steady enough not to nick a finger on the fangs.
*set minutes_to_pass 15
*set time_advance_call_id "te_hp_v2_won_time"
*gosub te_clock
*choice
  # Milk the dead viper for its venom. [~15 min]@{show_stat_hints  [Survival DC 12]|}
    *goto te_hp_v2_milk
  # Leave the carcass and get back on the road.
    *goto te_hp_v2_leave

*label te_hp_v2_leave
You leave the carcass in the ditch for the crows and step back onto the track.
*goto te_end

*label te_hp_v2_milk
You pin the viper's head flat against the stone with a dry twig and work carefully at the glands behind its jaw.
*gosub_scene dice_engine roll_skill_check 12 "survival" "" "" "" "" ""
*if (check_success)
  *if (not(stat_bump_locked)) or (not(locked_stat_bump_page_id = page_id))
    *set viper_venom (viper_venom + 1)
    *set stat_bump_locked true
    *set locked_stat_bump_page_id page_id
  Clear, bitter venom beads steadily off the fangs into a small stoppered phial. You wipe your fingers on the grass and tuck it safely into your satchel.

  [b][🧪 Harvested: 1 viper venom][/b]
*else
  *if (not(stat_bump_locked)) or (not(locked_stat_bump_page_id = page_id))
    *if (hp_current > 1)
      *set te_hurt 1
      *set hp_current (hp_current - 1)
    *else
      *set te_hurt 0
    *set stat_bump_locked true
    *set locked_stat_bump_page_id page_id
  The twig slips off the flat stone, and one curved fang scratches your thumb before you jerk clear. A sharp burn runs up your hand while the rest of the venom spills into the dirt.
  *if (te_hurt > 0)

    [b][🩸 Lost 1 HP][/b]
*set minutes_to_pass 15
*set time_advance_call_id "te_hp_v2_milk_time"
*gosub te_clock
*goto te_end

*label te_hp_grant_v2
*if (not(stat_bump_locked)) or (not(locked_stat_bump_page_id = page_id))
  *set brambleberry (brambleberry + te_loot)
  *set stat_bump_locked true
  *set locked_stat_bump_page_id page_id
*return

*comment ── shared bruised/stung HP roll for failed harvest attempts (floors at 1 HP) ──
*label te_hp_bruise
*if (not(stat_bump_locked)) or (not(locked_stat_bump_page_id = page_id))
  *rand te_hurt 1 2
  *if (hp_current <= 1)
    *set te_hurt 0
  *elseif (hp_current <= te_hurt)
    *set te_hurt (hp_current - 1)
    *set hp_current 1
  *else
    *set hp_current (hp_current - te_hurt)
  *set stat_bump_locked true
  *set locked_stat_bump_page_id page_id
*return
```

---

### Quick Verification Checklist After Pasting
1. **Confirm `"venom"` ability ID:** Check `tools/ability_book.json` to make sure the poison on-hit rider ID matches `"venom"` (as cited in `GAMEPLAY_MECHANICS_RULES.md` §6). If you want the viper fight to be lethal instead of matching `te_night_beasts`'s non-fatal rescue fallback, add `*set combat_player_can_die true` under `*label te_hp_v2_fight`.
2. **Run your standard checks:**
   ```bash
   node tools/check_overworld_map.js
   node tools/lint_all.js web/mygame/scenes/overworld/travel_events.txt
   node tools/quicktest_scene.js overworld/travel_events
   node tools/quicktest_scene.js overworld/overworld
   ```
3. **Force-test all 3 variants in a play script:** Set `"ow_event_force": "herb_patch"` in a scripted play JSON and vary `campaign_day` / `clock_hour` (which shifts `ow_event_seed` and `te_variant` between `0`, `1`, and `2`) with `"refresh": true` and `"requireNoDeadSpace": true`.