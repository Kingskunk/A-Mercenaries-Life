
### 1. `web/mygame/scenes/startup_parts/71_barolo_sour_casks.txt`

```choicescript
*comment ── BAROLO: THE SOUR CASKS (House Durnell intro quest & Durnell Yard hub) ──────────
*create met_margot_durnell false
*create met_giles_stroud false
*create ba_durnell_yard_seen false
*create ba_durnell_open false
*create ba_durnell_leverage false
*create ba_ok_durnell false
*create ba_durnell_closed_reason ""

*create ba_sc_stage 0
*comment   0 = unstarted, 1 = notice taken (report to Durnell Yard),
*comment   2 = cellar inspected (gather leads or watch after dusk),
*comment   3 = culprit cornered (report to Margot), 4 = finished
*create ba_sc_finished false
*create ba_sc_success false
*create ba_sc_reward_claimed false
*create ba_sc_bribe_taken false
*create ba_sc_ending "none"
*comment   "turned_in" | "quiet_leverage" | "bribed" | "bribed_caught" | "escaped"

*comment Clues & optional leads (additive edges, never hard gates)
*create ba_sc_clue_swap false
*create ba_sc_clue_inside false
*create ba_sc_tried_odalie false
*create ba_sc_lead_giles false
*create ba_sc_tried_market false
*create ba_sc_lead_buyer false
*create ba_sc_tried_lane false
*create ba_sc_clue_handoff false

*comment Night confrontation state
*create ba_sc_night_edge false
*create ba_sc_cask_broken false
*create ba_sc_buyer_present false
*create ba_sc_fought false

*comment Post-quest Margot Durnell talk flags (durnell_yard.txt)
*create ba_dy_asked_cellan false
*create ba_dy_asked_houses false
*create ba_dy_asked_yard false
```

---

### 2. `web/mygame/scenes/Langston/barolo/sour_casks.txt`

```choicescript
*comment ====================================================================================
*comment THE SOUR CASKS (Barolo intro quest — House Durnell)
*comment Plan: Resources & Quest/quests/barolo_sour_casks.md
*comment Triggered from Barolo's Contract Board (port_valen/radiant/notice_board.txt nb_read,
*comment cr_origin = "nv") under HOUSE AND VILLAGE, gated on an Insignia registered with House Gault.
*comment
*comment Stages (ba_sc_stage):
*comment   0 = unstarted
*comment   1 = notice taken; report to Durnell Yard along the broad cart lane
*comment   2 = cellar inspected; gather optional leads in Barolo or watch after dusk
*comment   3 = culprit cornered; report back to Margot Durnell
*comment   4 = resolved (ba_sc_finished = true)
*comment
*comment Endings (ba_sc_ending):
*comment   "turned_in" | "quiet_leverage" | "bribed" | "bribed_caught" | "escaped"
*comment ====================================================================================

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 1: THE CONTRACT BOARD (Village Head's Hall)
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label ba_sc_notice_take
*set scenery_subplace "barolo_village_heads_hall"
*set ba_know_durnell true
*if (ba_sc_stage = 0)
  *set ba_sc_stage 1
You press your Contractor's Insignia to the sheet pinned under HOUSE AND VILLAGE. The brass warms against your palm, and thin lines of light settle across its face: spoiled wine casks at Durnell Yard, three silver marks for proof, four if the loss is stopped before shipment, countersigned by Hobart Thring.

The clerk at the sloped desk glances over his spectacles without pausing his pen. "Out past the trough and along the broad cart lane," he says briskly. "Follow the stacked barrels. Show your brass at the gate."

*choice
  # Walk out along the broad cart lane to Durnell Yard now. [~10 min]
    *goto ba_sc_yard
  # Step back to the Village Head's Hall.
    *goto_scene Langston/barolo/village_heads_hall ba_hall_front

*label ba_sc_notice_need
*set scenery_subplace "barolo_village_heads_hall"
You reach for the sheet, and the village head's mark beside the dark blue wax shows House Gault's work. This posting requires a Contractor's Insignia registered with House Gault. The clerks at Langston Hall can register a disc you carry or sell you one already registered.
*page_break Step back from the posting…
*set cr_origin "nv"
*goto_scene port_valen/radiant/notice_board nb_read

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 2: DURNELL YARD & THE CELLAR INSPECTION
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label ba_sc_yard
*set scenery_subplace "barolo_durnell_yard"
*set ba_durnell_yard_seen true
*set ba_know_durnell true
*set minutes_to_pass 10
*set time_advance_call_id "ba_sc_yard_walk"
*gosub ba_sc_advance_time
[b]◈ DURNELL YARD[/b]
*line_break
The broad cart lane climbs out past the village trough and opens onto a wide walled yard stacked high with oak barrels, harnessed freight wagons, and spare wheels leaned against a stone wine barn built straight into the hillside. The air smells of fresh oak shavings, mule hay, and damp earth.
*gosub ba_sc_outdoor_sky

A yard hand checks the House Gault mark on your Contractor's Insignia at the open gate and jerks his thumb toward the wine barn steps.

Standing beside a row of chalked barrels is a compact, capable woman in her mid-twenties with sun-browned skin, dark brown hair pinned back with a wooden comb, and sharp hazel eyes. She wears a dark russet wool vest over a rolled linen shirt, chalk smudged along one forearm, with a small reckoning slate looped at her waist.

*if (not(met_margot_durnell))
  *set met_margot_durnell true
  *set ba_know_margot true
  "Margot Durnell," she says, wiping chalk dust off her fingers before offering a firm handshake. "You took the card off Hobart's board?"

  "I'm ${name}," you say, showing the brass disc. "Your notice said spoiled stock and quiet work."
*else
  Margot Durnell steps clear of the loading bay and nods once to your brass disc. "Good. You came straight here, ${name}."

She steers you out of earshot of the workers rolling casks across the cobbles. "My father is in Langston closing our autumn freight contract with buyers," she says, keeping her voice flat and tight. "He left this pressing and shipment in my hands. The day he signs, four wagons roll out of this gate. Over the last four mornings, we tapped four casks from our best reserve line, and every single one came out sharp as cheap vinegar."

"Wine turns sour sometimes," you say, eyeing the stacked wood. "What makes you think it's someone's doing?"

"Four barrels out of ten, all from the same sealed reserve rack, when the press run beside it is clean as rain?" Margot's jaw tightens, and her gaze flicks briefly up toward the stone manor roofs at the crest of the hill. "This village still calls my father a carter playing vintner. If my first solo shipment lands in Langston tasting like swill, half the hill will laugh us out of the trade. That's why I paid Hobart's fee for an outsider nobody here owns."

She pulls a heavy iron key from her belt, unlocks the low oak cellar door built into the hillside, and presses a lit tallow lantern into your hand. "The four chalked barrels sit on the far rack. Go down alone while I keep the hands busy in the yard. Tell me what you actually find."

*page_break Go down into the cellar…
*goto ba_sc_cellar

*label ba_sc_cellar
*set scenery_subplace "barolo_wine_cellar"
*gosub_scene dungeon dg_spell_source "speak_with_animals" "Speak with Animals" 15 "ritual"
*temp sc_can_swa dg_ss_can
*temp sc_tag_swa dg_ss_tag
[b]◈ THE DURNELL CELLAR[/b]
*line_break
Broad stone steps drop into a cool, vaulted room carved straight into the pale chalk of the hill. Even by lantern light, the sour bite of vinegar cuts clean through the usual rich smell of oak and fermenting grapes.

Ten heavy reserve barrels rest on low timber cradles along the left wall, four of them marked with wide white X's in Margot's chalk. At the far end of the cellar, a stout wooden cart door opens toward the outer vineyard lane, secured from inside by a sliding iron bolt. Near the foot of the stairs, a fat grey barn cat sits curled on a dry stone shelf, watching your lantern with half-shut yellow eyes.

*choice
  # Draw a cup from a chalked barrel and taste it. [~15 min]@{show_stat_hints  [Nature / Medicine / Investigation DC 12]|}
    *goto ba_sc_cellar_taste
  # Check the barrel plugs and the floor. [~15 min]@{show_stat_hints  [Perception / Sleight of Hand DC 12]|}@{has_lockpick_set  [Lockpicks: Adv]|}
    *goto ba_sc_cellar_plugs
  *if (sc_can_swa)
    # Speak with the grey barn cat watching from the stone shelf. [${sc_tag_swa}]
      *goto ba_sc_cellar_cat

*label ba_sc_cellar_taste
You pull a wooden tap on the nearest chalked barrel, catch a splash in a tin tasting cup, and hold it under the lantern before sniffing and touching a drop to your tongue.
*gosub_scene dice_engine roll_skill_check 12 "nature" "" "medicine" "" "investigation" ""
*if (check_success)
  *set ba_sc_clue_swap true
  *set ba_sc_stage 2
  *set minutes_to_pass 15
  *set time_advance_call_id "ba_sc_cellar_read"
  *gosub ba_sc_advance_time
  You spit the sour mouthful into the floor drain and tilt the cup toward the flame. Wine gone bad on its own turns cloudy and bitter, and a splash of vinegar starter takes weeks to eat through a whole barrel. This liquid is pale, thin, and watered down.

  You knock your knuckles across the oak staves and check the other three chalked casks. Every one of them was drained of Durnell's prime reserve wine and topped up again with cheap, watered vinegar so the barrels would still feel heavy and sound full until someone opened the tap. This isn't spite from a rival estate. Someone is stealing the good wine out from under Margot's nose.
*else
  *set ba_sc_stage 2
  *set minutes_to_pass 30
  *set time_advance_call_id "ba_sc_cellar_read"
  *gosub ba_sc_advance_time
  The sharp vinegar stench stings your nose and coats your tongue before you can sort out the finer notes. You test all four chalked barrels and waste half an hour comparing dregs from the bottom tap. It is plain enough the souring didn't come from rotten oak or bad grapes, though whether someone poisoned the rack out of spite or swapped the wine out escapes you.
*goto ba_sc_cellar_done

*label ba_sc_cellar_plugs
*if (has_lockpick_set)
  *set advantage true
*set check_task_type "repair"
You hold the tallow lantern low along the top curves of the four chalked barrels, checking the wooden plugs and the damp stone beneath the cradles.
*gosub_scene dice_engine roll_skill_check 12 "perception" "" "sleight_of_hand" "" "" ""
*set check_task_type "none"
*if (check_success)
  *set ba_sc_clue_inside true
  *set ba_sc_stage 2
  *set minutes_to_pass 15
  *set time_advance_call_id "ba_sc_cellar_read"
  *gosub ba_sc_advance_time
  All four chalked barrels show tiny pry scars around their top wooden plugs, smeared over clumsily with pale fresh beeswax to look untouched. Lowering the lantern to the flags, you spot two faint dark rings where wet wine casks were set down on the stone, leading straight to the back cart door.

  The heavy iron bolt on that door has no scratch on its outer crack, only fresh grey road chalk smudged across the inner handle. Nobody broke into Durnell's cellar from outside. Someone who already works down here unbolted the back door from within after dark.
*else
  *set ba_sc_stage 2
  *set minutes_to_pass 30
  *set time_advance_call_id "ba_sc_cellar_read"
  *gosub ba_sc_advance_time
  You run your fingers over the soft wax on the wooden plugs, accidentally smudging one seal before spotting faint pry marks on the oak beneath. Near the back cart door the flagstones look scuffed, though thirty minutes of crouched searching turns up nothing clear enough to prove who got through it or how.
*goto ba_sc_cellar_done

*label ba_sc_cellar_cat
*gosub_scene dungeon dg_spell_source "speak_with_animals" "Speak with Animals" 15 "ritual"
*gosub_scene dungeon dg_spell_cast "speak_with_animals"
*set ba_sc_clue_inside true
*set ba_sc_clue_swap true
*set ba_sc_stage 2
*if (dg_ss_cost = "ritual")
  *set minutes_to_pass 25
*else
  *set minutes_to_pass 15
*set time_advance_call_id "ba_sc_cellar_read"
*gosub ba_sc_advance_time
You set the tallow lantern on a barrel head and crouch level with the grey barn cat on the wall shelf.
*if (dg_ss_cost = "scroll")
  Unrolling your scroll, you murmur its lines until the paper turns to dry ash and the cat's low purr sharpens into plain words.
*elseif (dg_ss_cost = "ritual")
  You take a quiet seat on an overturned crate and murmur the long chant until the cat's slow blink and rumbling purr resolve into speech.
*elseif (dg_ss_cost = "slot")
  You speak the quiet words of the spell, and the cat's ears swivel sharply toward your voice.
*elseif (dg_ss_cost = "active")
  The spell is still on you, and the cat's lazy rumble resolves cleanly into speech.
*else
  You let the old knack loose under your breath, and the cat's ears prick toward you.

"You sleep down here after dark," you say softly. "Who's been opening those barrels?"

The cat yawns, showing small white teeth. "The loud boots who drops fish heads by the stairs," it answers in a flat, unhurried purr. "Opened the big back door when the lamps were out. Let in a tall dry man who smelled of pine pitch and cart grease. They drained the sweet dark water into two little barrels, rolled them out into the cold, and poured sharp stinking water back in. Ruined my nap."

You scratch once under its chin, and the cat closes its yellow eyes again. An inside hand, a cart buyer, and a swap.
*goto ba_sc_cellar_done

*label ba_sc_cellar_done
You climb the steps to the yard and hand Margot her lantern in the doorway.

*if ((ba_sc_clue_swap) and (ba_sc_clue_inside))
  "It isn't rival sabotage," you tell her quietly. "Someone inside your own yard is unbolting the back cellar door after dark, draining your reserve into smaller casks, and refilling the barrels with watered vinegar so nobody notices the missing weight."
*elseif (ba_sc_clue_swap)
  "This isn't spoiled wine or vinegar starter," you tell her quietly. "Someone drained your reserve out and topped the barrels up with cheap watered vinegar so they'd still feel full."
*elseif (ba_sc_clue_inside)
  "Nobody broke in from outside," you tell her quietly. "The plugs were pried and re-waxed, and someone unbolted your back cellar door from the inside after dark."
*else
  "Someone tampered with those four barrels recently," you tell her quietly. "It wasn't bad wood or natural souring. Whoever did it will probably try for the other six before your wagons roll."

Margot goes very still, her hand tightening on the iron cellar key. "Six reserve barrels left, and the wagons could roll any day," she says under her breath. "If I confront the whole yard without proof, whoever's doing it will bolt or swear it was a mistake. Ask around the village if you want a name first, or watch the back door once dusk settles. Just catch them with their hands on my wine."

*choice
  *if ((time_period = "Dusk") or (time_period = "Night"))
    # Hide behind the yard and watch the cellar door now. [~45 min]
      *goto ba_sc_night
  # Head out into Barolo to follow leads before nightfall.
    *goto_scene Langston/barolo/vineyard_roads ba_vr_hub

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 3: OPTIONAL INVESTIGATION LEADS (While ba_sc_stage = 2)
*comment Each lead is one-time and additive. Returning sends player back to that place.
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label ba_sc_lead_odalie_scene
*set scenery_subplace "barolo_red_stave"
*set ba_sc_tried_odalie true
You lean close over the oak counter while the tables around you talk over their cups.
*if (ba_sc_clue_swap)
  *set advantage true
  "I'm looking into a cellar theft for House Durnell," you say, keeping your voice below the rattle of plates. "Someone's been draining good barrels and topping them up with cheap vinegar. Have you seen a Durnell worker spending sudden coin, or an outside carter nosing around your yard after dark?"
*else
  "I'm looking into spoiled barrels over at Durnell Yard," you say, leaning in. "You hear half the village from behind this bar. Has anyone from that yard been acting strange or spending more than their wage?"

*gosub_scene dice_engine roll_skill_check 12 "persuasion" "" "insight" "" "" ""
*set minutes_to_pass 15
*set time_advance_call_id "ba_sc_lead_odalie"
*gosub ba_sc_advance_time
*if (check_success)
  *set ba_sc_lead_giles true
  *set met_giles_stroud true
  Odalie wipes the inside of a tall glass without looking up, weighing your words. At last she sets the cloth down and leans an inch closer across the oak rim.

  "I pour for all three houses, so you didn't hear this from me," she murmurs. "Durnell's cellar hand, Giles Stroud, dropped better than three silver marks at my night dice table over the last two weeks. Three nights ago he walked in sweating, paid every copper off in bright coin, and hasn't thrown a die since. Same week, a lean wine-buyer off the Langston road started parking an empty two-cask cart behind my stable wall after dusk."

  You thank her quietly.
*else
  Odalie sets her glass down with a firm click and folds her arms. "I pour for all three houses, love, and I don't trade workers' names across my counter," she says evenly. "If Margot Durnell has cellar trouble, she'll have to watch her own doors."

  She turns away to draw a measure from the barrel row, leaving the subject shut.

*return

*label ba_sc_lead_market_scene
*set scenery_subplace "barolo_market"
*set shop_open ""
*temp sc_mk_can_pay ((((gold * 100) + (silver * 10)) + copper) >= 3)
Near the iron scale, two rows of trestle tables trade blank oak plugs, clay jugs of sharp table vinegar, and beeswax cakes. A cooper's runner in a sawdust-dusted apron leans against a stack of empty casks watching the yard.

*choice
  # Ask the vinegar and plug sellers who has been buying. [~15 min]@{show_stat_hints  [Investigation / Persuasion DC 12]|}
    *set ba_sc_tried_market true
    "Looking for someone who bought cheap table vinegar and fresh barrel plugs this week," you tell the stall hand beside the scale. "Odd pairing for a vineyard village. Anyone stand out?"
    *gosub_scene dice_engine roll_skill_check 12 "investigation" "" "persuasion" "" "" ""
    *if (check_success)
      *set ba_sc_lead_buyer true
      *set minutes_to_pass 15
      *set time_advance_call_id "ba_sc_lead_market"
      *gosub ba_sc_advance_time
      The stall hand taps his chin, then grins knowingly. "Aye, two mornings ago. Thick-shouldered man wearing a Durnell yard apron bought two clay jugs of our sourest press-vinegar and four blank oak plugs, paid in copper and hurried off before the clerk looked up. Funny thing, a Langston road-buyer asked me the same afternoon where the broad vineyard lane runs past Durnell's back wall."

      You thank him and step clear of the scale platform.
    *else
      *set minutes_to_pass 30
      *set time_advance_call_id "ba_sc_lead_market"
      *gosub ba_sc_advance_time
      The stall holders shrug and keep calling prices over your shoulder. Half an hour of polite questioning around the tables brings nothing more than complaints about the Langston road toll and a busy crowd moving past.
    *goto_scene Langston/barolo/market ba_market_ground
  *if (sc_mk_can_pay)
    # [3 Copper Bits] Slip coin to the cooper's runner for a straight answer. [~15 min]
      *set ba_sc_tried_market true
      *set ba_sc_lead_buyer true
      *if (not(currency_txn_locked)) or (not(locked_currency_txn_page_id = page_id))
        *set currency_add_amount (0 - 3)
        *gosub_scene economy currency_add
        *set currency_txn_locked true
        *set locked_currency_txn_page_id page_id
      *set minutes_to_pass 15
      *set time_advance_call_id "ba_sc_lead_market"
      *gosub ba_sc_advance_time
      You press three copper bits into the runner's palm beside the cask stack. "Who bought cheap sour vinegar and blank oak plugs here this week?"

      He pockets the coppers smoothly and lowers his voice. "Thick-shouldered fellow in a Durnell yard apron took two jugs of sour press-vinegar and four plugs two mornings ago. And last evening I saw a Langston wine-buyer's cart pulled off the broad vineyard lane past dusk, waiting with its lantern shuttered."

      [b][💰 Paid: 3 Copper Bits][/b]

      *goto_scene Langston/barolo/market ba_market_ground
  # Leave the stalls for now.
    *goto_scene Langston/barolo/market ba_market_ground

*label ba_sc_lead_lane_scene
*set scenery_subplace "barolo_vineyard_roads"
*set ba_sc_tried_lane true
Behind Durnell Yard's hillside wall, the back cellar door opens onto a narrow grassy verge beside the broad rutted vineyard lane.
*if (ba_sc_clue_inside)
  *set advantage true
  Remembering the pale chalk dust on the inside bolt, you crouch right below the low wooden threshold and follow the crisp narrow track of an iron-shod handcart wheel.
*else
  You walk slowly along the grassy verge behind the cellar door, scanning the packed earth for fresh wheel marks breaking off from the regular harvest ruts.

*gosub_scene dice_engine roll_skill_check 12 "survival" "" "perception" "" "" ""
*if (check_success)
  *set ba_sc_clue_handoff true
  *set minutes_to_pass 15
  *set time_advance_call_id "ba_sc_lead_lane"
  *gosub ba_sc_advance_time
  Fifty paces down the broad lane, the narrow handcart tracks cut sharply behind a low drystone wall to an old stone tool hut tucked among the vines. Two dark wine spots stain the dirt outside the hut's doorway, beside wider mule-cart ruts backed cleanly in off the lane.

  This is where the swap happens, far enough from the cellar that nobody can tip Margot's remaining barrels if trouble breaks out.
*else
  *set minutes_to_pass 30
  *set time_advance_call_id "ba_sc_lead_lane"
  *gosub ba_sc_advance_time
  Dozens of harvest wagons have churned the broad lane into overlapping ruts from end to end. Half an hour of searching shows no clear side track, so you will have to watch Durnell's cellar door yourself once night settles.

*goto_scene Langston/barolo/vineyard_roads ba_vr_hub

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 4: THE NIGHT HANDOFF (Approach & Confrontation)
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label ba_sc_night_day_check
*if ((time_period = "Dusk") or (time_period = "Night"))
  *goto ba_sc_night
Daylight still fills the broad vineyard lane, and workers move up and down the rows with baskets and pruning hooks. Whoever is skimming Durnell's cellar will not roll casks out into the open until dusk or night settles over the hill.

*goto_scene Langston/barolo/vineyard_roads ba_vr_hub

*label ba_sc_night
*gosub_scene calendar ensure_navigable_weather
*set scenery_subplace "barolo_vineyard_roads"
*set minutes_to_pass 45
*set time_advance_call_id "ba_sc_night_watch"
*gosub ba_sc_advance_time
*gosub_scene dungeon dg_spell_source "minor_illusion" "Minor Illusion" 0 "cantrip"
*temp sc_can_mi dg_ss_can
*temp sc_tag_mi dg_ss_tag
*gosub_scene dungeon dg_spell_source "mage_hand" "Mage Hand" 0 "cantrip"
*temp sc_can_mh dg_ss_can
*temp sc_tag_mh dg_ss_tag
*if (ba_sc_clue_handoff)
  [b]◈ THE TOOL HUT[/b]
  *line_break
  You settle low behind the stone wall beside the tool hut fifty paces down the broad lane.
*else
  [b]◈ THE BROAD LANE[/b]
  *line_break
  You settle low in the shadow of the vineyard hedge across from Durnell's rear cellar door.
*gosub ba_sc_outdoor_sky

Three quarters of an hour crawl by before the soft crunch of wheels breaks the quiet. A broad-shouldered man in a stained wool cap and heavy canvas apron pushes a wooden handcart out through the yard's rear door, straining under two unmarked small casks of wine. Wedged between the casks sit a clay jug of sharp vinegar and four fresh wooden plugs.

*if (met_giles_stroud)
  In the thin spill of a shuttered lantern, you recognize Durnell's cellar hand, Giles Stroud.
*else
  *set met_giles_stroud true
  Waiting by a mule-drawn cart is a lean man in a clean travel coat, flanked by a thick-necked guard resting an iron-banded club over his shoulder.

  "Took you long enough, Giles," the man in the travel coat murmurs, sliding a small leather coin pouch from his sleeve. "Two casks of Margot's reserve, three silver marks, same as last time. Did you bring the vinegar to top the big ones back up?"

  "Aye," Giles Stroud whispers nervously, glancing toward the barn. "Just pay me quick. If Margot catches me missing another night, she'll check my apron."

*if (ba_sc_lead_giles)
  At the tail of a mule cart stands the lean Langston wine-buyer with a coin pouch in hand, flanked by a thick-necked guard resting an iron-banded club across his shoulder.

  "Three marks for the pair, Giles," the buyer murmurs. "Roll them up the skid, then get your vinegar jug inside before Margot checks the bolt."

Their hands are busy between the handcart and the coin pouch, and the shuttered lantern leaves the vineyard edge in deep shadow.

*choice
  # Creep up and catch them with coin and casks in hand.@{show_stat_hints  [Stealth DC 12]|}
    *goto ba_sc_night_stealth
  *if (sc_can_mi)
    # Throw the sound of a watch whistle and running boots up the lane. [${sc_tag_mi}]
      *goto ba_sc_night_mi
  *if (sc_can_mh)
    # Snap the lantern shutter closed and pull the handcart's chock loose. [${sc_tag_mh}]
      *goto ba_sc_night_mh
  # Step into the lantern light and face them down.@{show_stat_hints  [Intimidation / Persuasion DC 13]|}
    *goto ba_sc_night_confront
  # Rush straight in while their hands are full of casks. [Combat]
    *goto ba_sc_night_rush

*label ba_sc_night_stealth
*if ((ba_sc_clue_handoff) or (ba_sc_clue_inside))
  *set advantage true
Keeping low along the stone wall where the lantern throws its darkest shadow, you edge silently forward until you are two paces from the handcart.
*gosub_scene dice_engine roll_skill_check 12 "stealth" "" "" "" "" ""
*if (check_success)
  *set ba_sc_night_edge true
  *set ba_sc_buyer_present true
  You step straight into the yellow lantern spill just as the Langston buyer counts silver into Giles Stroud's open palm. Giles freezes with his mouth open, the vinegar jug clinking softly against his shin, and the hired guard jerks half a step back before his club even clears his shoulder.

  "Hands where I can see them," you say evenly. "Nobody moves a barrel."

  The buyer's eyes dart from your steady stance to the open cart and the bright coins still sitting in Giles's palm. Nobody reaches for steel.
  *goto ba_sc_decide
*else
  *set ba_sc_cask_broken true
  *set ba_sc_buyer_present false
  Loose chalk gravel grinds sharp under your ${feet_prose} three paces short of the cart.

  "Someone's on us! Dump it!" the buyer snaps.

  Giles lurches in panic, tipping the handcart hard sideways. One of the reserve casks rolls straight off the wood and cracks open against the stone wall, spilling dark red wine across the dirt. While the buyer whips his mule down the lane in the dark, his hired guard steps across the smashed barrel with his heavy club raised, and Giles snatches an oak barrel mallet off the cart!
  *set combat_enemy_advantage false
  *page_break Defend yourself in the lane…
  *goto ba_sc_fight

*label ba_sc_night_mi
*gosub_scene dungeon dg_spell_source "minor_illusion" "Minor Illusion" 0 "cantrip"
*gosub_scene dungeon dg_spell_cast "minor_illusion"
*set ba_sc_night_edge true
*set ba_sc_buyer_present false
You flick two fingers toward the bend in the broad lane. Instantly a shrill yard whistle pierces the night, followed by the heavy crunch of boots jogging down the gravel and an angry shout: "Down by the wall! Bring lanterns!"

"Curse you, Stroud, you led them straight here!" the Langston buyer hisses. He grabs his mule's bridle, snaps the whip across its flank, and rattles off down the road with his hired guard sprinting at the tailgate.

Giles drops the vinegar jug in sheer terror and tries to duck behind the handcart, only to run straight into you stepping cleanly out of the shadow beside both intact reserve casks.
*goto ba_sc_decide

*label ba_sc_night_mh
*gosub_scene dungeon dg_spell_source "mage_hand" "Mage Hand" 0 "cantrip"
*gosub_scene dungeon dg_spell_cast "mage_hand"
*set ba_sc_night_edge true
*set ba_sc_buyer_present false
You shape an unseen hand across the yard gap. In one smooth jerk it snaps the lantern shutter shut into pitch blackness and kicks the wooden wedge out from under the handcart wheel.

The loaded cart rolls straight into the hired guard's shins with a loud crack, pitching him cursing into the ditch. Thinking an ambush has sprung out of the dark, the Langston buyer hauls his mule round and whips it fast down the lane, his limping guard scrambling onto the back board behind him.

When you open the lantern shutter again, both reserve casks sit upright against the wall, and Giles Stroud stands blinking and trapped beside his vinegar jug.
*goto ba_sc_decide

*label ba_sc_night_confront
*temp sc_confront_adv false
*temp sc_thaum false
*if ((ba_sc_lead_giles) and (ba_sc_lead_buyer))
  *set sc_confront_adv true
  *set advantage true
*else
  *gosub_scene dice_engine boon_preview "thaumaturgy"
  *set sc_thaum boon_will_apply
You step squarely into the pale lantern light, calm and unhurried, blocking the mule cart's turn onto the broad lane.
*if (sc_thaum)
  Your voice rolls across the stone walls with an unnatural, booming weight that makes the mule lay its ears flat. "Leave the casks where they sit! House Durnell knows every jug of vinegar you bought at the market, and House Gault hangs men for road theft!"
*elseif (sc_confront_adv)
  "Evening, Giles," you say coldly. "Settled your Red Stave dice debts with Margot's wine, did you? And you bought two jugs of cheap vinegar at the market to hide the weight." You shift your gaze to the buyer. "That's a House Gault hanging charge over two barrels of wine. Walk away now, or explain yourself to Hobart Thring in the morning."
*else
  "Hands off those barrels," you tell them evenly. "House Durnell hired me to stop the skimming, and that vinegar jug at your feet is all the proof Hobart Thring needs."

*gosub_scene dice_engine roll_skill_check 13 "intimidation" "" "persuasion" "" "" ""
*if (check_success)
  *set ba_sc_buyer_present false
  The Langston buyer goes stone quiet, weighing two barrels of stolen wine against his neck in House Gault's court. He spares Giles one flat look, pockets his coin pouch, clicks sharply to his mule, and guides the empty cart past you down the lane with his guard walking stiffly beside the wheel.

  Left alone in the lantern light beside both intact reserve casks, Giles Stroud's shoulders slump and he lets go of the handcart handles.
  *goto ba_sc_decide
*else
  *set ba_sc_buyer_present false
  The Langston buyer narrows his eyes and measures you in the thin yellow light. "One hired walker in the dark isn't taking two casks of Barolo reserve off my cart," he snaps. He jerks his chin at his hired guard, who hefts his iron-banded club, while Giles grabs a heavy oak barrel mallet off the handcart to cover his own skin!
  *set combat_enemy_advantage true
  *page_break Defend yourself in the lane…
  *goto ba_sc_fight

*label ba_sc_night_rush
*set ba_sc_buyer_present false
You close the gap fast while their arms are wrapped around the oak casks. The Langston buyer yells a curse and dives for his mule's reins, leaving his hired guard scrambling to raise his heavy club as Giles snatches an oak mallet off the handcart!
*set combat_enemy_advantage false
*page_break Meet them in the lane…
*goto ba_sc_fight

*label ba_sc_fight
*set scenery_combat_place "barolo_vineyard_roads"
*set combat_player_can_die false
*set combat_is_nonlethal false
*set combat_nonlethal_slot 2
*set combat_open_sky true
*set combat_no_morale false
*set combat_terrain_layout "fixed"
*set combat_terrain1_type "cover"
*set combat_terrain1_position 0
*set combat_terrain2_type "difficult_terrain"
*set combat_terrain2_position 1
*set combat_lib_1 "maceman"
*set combat_enemy_name_override "Hired Guard"
*set combat_enemy_epithet_override "the hired guard"
*set combat_enemy_hp_override 12
*set combat_enemy_ac_override 12
*set combat_enemy_atk_override 3
*set combat_enemy_range 1
*set combat_lib_2 "hookman"
*set combat_enemy2_name_override "Giles Stroud"
*set combat_enemy2_epithet_override "Giles Stroud"
*set combat_enemy2_hp_override 9
*set combat_enemy2_ac_override 11
*set combat_enemy2_atk_override 2
*set combat_enemy2_range 2
*gosub_scene combat fight_library
*set scenery_combat_place ""
*set scenery_subplace "barolo_vineyard_roads"
*if (combat_outcome = "victory")
  *set ba_sc_fought true
  *if (combat_enemies_fled > 0)
    The hired guard breaks off down the dark lane after the rattling mule cart, leaving his employer to fend for himself.
  *else
    The hired guard goes down hard across the cart ruts, his heavy club rolling into the grass, while the Langston buyer whips his mule out of sight down the road.

  Beside the handcart, Giles Stroud drops his oak mallet and sinks onto one knee, clutching his bruised ribs and gasping for breath beside the clay vinegar jug.
  *goto ba_sc_decide
*else
  *if (hp_current < 1)
    *set hp_current 1
  A heavy blow catches you across the ribs and drives you into the vineyard hedge. By the time you push yourself upright, the mule cart is already rumbling fast down the broad lane with Durnell's reserve casks loaded aboard, and Giles Stroud has vanished among the dark vine rows.
  *set ba_sc_ending "escaped"
  *set ba_sc_stage 3
  *page_break Walk back to Durnell Yard…
  *goto ba_sc_resolve_escaped

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 4B: CORNERING GILES — THE DECISION
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label ba_sc_decide
Giles Stroud stares down at the clay vinegar jug between his boots, his face grey in the lantern light.

"I didn't mean to ruin the house," he bursts out, voice shaking. "I got in deep at Odalie's dice table, owed three marks and more to carters who don't wait. That Langston broker found me at the Stave and offered a mark and a half a cask to siphon off the reserve and top the big barrels up with sour vinegar. Swore nobody'd taste it till the wagons were miles down the road."

*if (ba_sc_buyer_present)
  Beside him, the Langston buyer doesn't waste breath begging. He shifts his heavy leather purse onto his palm so the silver inside clinks. "Listen to sense," the buyer says smoothly. "Three silver marks in your hand right now, what I'd have paid him for the pair. Walk back to Margot Durnell, tell her the oak staves were old and soured on their own, and everybody goes home rich and quiet."
*else
  Giles fumbles inside his stained canvas apron and holds out the buyer's heavy leather purse, his hands trembling. "He dropped his purse when he ran. Three silver marks, the price of the pair. Take it, please. Tell Margot the barrels were bad secondhand oak. I swear on my mother I'll never touch another cask."

*choice
  # March Giles and the recovered @{(ba_sc_cask_broken) cask|casks} straight back to Margot Durnell.
    "Put the purse away, Giles," you tell him evenly. "You're walking back to Durnell Yard and explaining every drop to Margot."

    Giles lets out a ragged breath, hangs his head, and picks up the handles of the handcart without another word.
    *set ba_sc_ending "turned_in"
    *set ba_sc_stage 3
    *page_break Return to Durnell Yard…
    *goto ba_sc_resolve
  *if ((ba_sc_lead_buyer) or (ba_sc_buyer_present))
    # Make Giles confess privately to Margot and name the Langston broker instead.
      "I'm not dragging House Durnell's name through a public theft trial so the rest of the hill can laugh," you say quietly. "Walk back with me, give Margot the Langston broker's name, cart marks, and buyers, and let her blackball him across the Vale. That buys you a chance to work off your debt instead of seeing a Langston rope."

      Giles blinks up at you, relief breaking through his panic. "I know his name, his yard in Langston, every tavern he deals from. I'll write it all down for Margot tonight."
      *if (ba_sc_buyer_present)
        Seeing the game dead, the Langston buyer curses under his breath, leaves the casks on the ground, and slips away toward the main road with his guard before Margot's hands can hear.
      *set ba_sc_ending "quiet_leverage"
      *set ba_sc_stage 3
      *page_break Return to Durnell Yard…
      *goto ba_sc_resolve
  # Take the 3 Silver Marks and tell Margot the barrels were bad oak.
    *if (not(ba_sc_bribe_taken))
      *set ba_sc_bribe_taken true
      *if (not(currency_txn_locked)) or (not(locked_currency_txn_page_id = page_id))
        *set currency_add_amount 30
        *gosub_scene economy currency_add
        *set currency_txn_locked true
        *set locked_currency_txn_page_id page_id
    You weigh the heavy silver purse in your palm and tuck it cleanly out of sight. "Clear out before sunrise, and don't leave a vinegar jug sitting in the lane for Margot to trip over."

    *if (ba_sc_buyer_present)
      The Langston buyer gives a dry, approving nod, helps Giles heave the unmarked casks onto the mule cart, and rolls quietly away into the night.
    *else
      Giles nods frantically, rolls the handcart out of sight behind the hedge, and vanishes down the slope toward the main road.

    [b][💰 Received: 3 Silver Marks][/b]

    *set ba_sc_stage 3
    *page_break Walk back to Durnell Yard…
    *goto ba_sc_resolve_bribe

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment BEAT 5: RECKONING AT DURNELL YARD
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label ba_sc_resolve
*set scenery_subplace "barolo_durnell_yard"
*set ba_sc_stage 4
*set ba_sc_finished true
*temp sc_pay 40
*if ((ba_sc_ending = "quiet_leverage") or (ba_sc_cask_broken))
  *set sc_pay 30
*if (not(ba_sc_reward_claimed))
  *set ba_sc_reward_claimed true
  *set ba_sc_success true
  *set ba_durnell_open true
  *if (ba_sc_ending = "quiet_leverage")
    *set ba_durnell_leverage true
  *if (not(currency_txn_locked)) or (not(locked_currency_txn_page_id = page_id))
    *set currency_add_amount sc_pay
    *gosub_scene economy currency_add
    *set currency_txn_locked true
    *set locked_currency_txn_page_id page_id
  *if (has_hall_insignia)
    *script window.Insignia.credit(stats, "gault");
  *gosub_scene character_progression refresh_level_up_progress
*set minutes_to_pass 20
*set time_advance_call_id "ba_sc_resolve_clean"
*gosub ba_sc_advance_time
[b]◈ DURNELL YARD[/b]
*line_break
A single lamp burns inside the stone barn doorway, where Margot Durnell waits beside the empty loading bay with her arms folded against the night air. She straightens sharply as you bring Giles Stroud and the handcart into the yellow light.

*if (ba_sc_ending = "turned_in")
  Giles hangs his head while you lay out the whole story: the dice losses at the Red Stave, the Langston buyer's deal, the siphoned reserve wine, and the clay jug of sour vinegar used to hide the weight.

  Margot's anger drains into stunned quiet as she looks at her own barrelman. "I half expected Lady Maelin's hand," she says slowly. "And all along it was my own cellar key and a pair of bone dice."

  She signals two waking yard hands to take charge of Giles until morning. "Hobart Thring's clerk can enter the spoiled casks on the village roll at first light. Giles will work every copper of that wine off hauling staves instead of swinging in Langston."

  *if (ba_sc_cask_broken)
    She glances at the single recovered barrel on the handcart and counts three silver marks into your palm. "Three marks, ${name}, with one held back for the reserve cask that broke in the lane. Still cheap at the price to save the rest of the rack."
  *else
    She counts four silver marks cleanly into your palm. "Four silver marks, as posted on the board, ${name}. You saved my whole autumn shipment."

  "Glad the rest of the rack is safe," you tell her.

  "The gate hands will know your face from tomorrow on," Margot says firmly. "Stop by Durnell Yard whenever you're in Barolo. When my father gets back from Langston, House Durnell won't forget who shot straight with us."
*else
  You step inside the stone doorway with Giles and explain the quiet offer: instead of handing the rest of the hill a public cellar scandal, Giles is ready to give up the Langston wine-broker's full name, yard, and routes so House Durnell can warn every estate on the hill and blackball him at Langston's market.

  Margot studies Giles's pale face, then turns to you with a sharp, approving light in her eyes. "You think like a landowner, ${name}, not a hired sword. If I drag Giles before the public benches, the Veyres laugh all winter. If I carry that Langston broker's name up to Lady Maelin and Mistress Tressa before his carts hit the road, both houses owe Durnell a nod."

  She sets a blank sheet and ink beside the lantern for Giles to write every name down, then counts three silver marks into your palm. "Three marks for keeping the loss quiet and putting real leverage in my hands. Come by Durnell Yard whenever your road brings you through Barolo. When Cellan returns from Langston, I'll have bigger work that needs someone discreet."

*if (sc_pay = 40)
  [b][💰 Received: 4 Silver Marks][/b]
*else
  [b][💰 Received: 3 Silver Marks][/b]
*if (has_hall_insignia)
  *line_break
  [b][🏷️ Insignia · House Gault · ${hall_jobs_gault} @{(hall_jobs_gault = 1) job|jobs} finished][/b]
*if (ba_sc_ending = "quiet_leverage")
  *gosub_scene dice_engine heroic_award_footer "ba_sc_leverage"

*page_break Walk back to the Vineyard Roads…
*goto_scene Langston/barolo/vineyard_roads ba_vr_hub

*label ba_sc_resolve_bribe
*set scenery_subplace "barolo_durnell_yard"
*if (not(ba_sc_clue_inside))
  *set advantage true
[b]◈ DURNELL YARD[/b]
*line_break
A single lamp burns inside the stone barn doorway, where Margot Durnell waits with her arms folded against the cool night air. She steps out as you walk through the gate empty-handed.

"Well?" she asks sharply. "Did anyone show at the back door?"

"Nobody came near it," you lie smoothly. "I went over the spoiled barrels again. There's no saboteur, just four cheap secondhand oak barrels that weren't washed clean before pressing. The vinegar taste came straight out of the old wood."

*gosub_scene dice_engine roll_skill_check 12 "deception" "" "" "" "" ""
*if (check_success)
  *comment Deliberate: Margot believes the lie and signs the job closed, so it counts as a finished job (level-up pool, Insignia).
  *set ba_sc_ending "bribed"
  *set ba_durnell_open true
  *set ba_sc_stage 4
  *set ba_sc_finished true
  *if (not(ba_sc_reward_claimed))
    *set ba_sc_reward_claimed true
    *set ba_sc_success true
    *if (not(currency_txn_locked)) or (not(locked_currency_txn_page_id = page_id))
      *set currency_add_amount 20
      *gosub_scene economy currency_add
      *set currency_txn_locked true
      *set locked_currency_txn_page_id page_id
    *if (has_hall_insignia)
      *script window.Insignia.credit(stats, "gault");
    *gosub_scene character_progression refresh_level_up_progress
  *set minutes_to_pass 20
  *set time_advance_call_id "ba_sc_resolve_bribe_ok"
  *gosub ba_sc_advance_time
  Margot frowns, chewing the inside of her cheek as she weighs that against the pile of bought barrels stacked by the barn wall. At last she lets out a tired breath.

  "My father bought a cheap lot of used barrels last spring to save coin," she mutters. "Better bad oak than a knife in the back, I suppose. Here, two silver marks for your time and a quiet answer, and I'll sign your brass closed."

  She presses the coins into your palm and taps your Contractor's Insignia shut. "Come by the yard when you're looking for work. I'll tell the men at the gate to let you through."

  [b][💰 Received: 2 Silver Marks][/b]
  *if (has_hall_insignia)
    *line_break
    [b][🏷️ Insignia · House Gault · ${hall_jobs_gault} @{(hall_jobs_gault = 1) job|jobs} finished][/b]
*else
  *set ba_sc_ending "bribed_caught"
  *set ba_durnell_open false
  *set ba_sc_stage 4
  *set ba_sc_finished true
  *set ba_sc_success false
  *set minutes_to_pass 20
  *set time_advance_call_id "ba_sc_resolve_bribe_fail"
  *gosub ba_sc_advance_time
  Margot stares straight into your eyes without blinking, then lifts the lantern off its hook and marches past you down the stone cellar steps. A minute later she climbs out holding a fresh flake of soft beeswax between two fingers, her face pale with fury.

  "Old oak doesn't smear fresh wax over pry marks, and it doesn't leave red wine rings leading straight to my back door," she says, voice tight as wire. "Whoever's robbing me just paid you better than Hobart's board did."

  She points one steady finger toward the cart-lane gate. "Not a copper from my hand, and your brass stays unmarked. Get out and don't set foot past my wall again."

  You still have the three silver marks you took. Margot tells the men at the gate to turn you away if you come back.

*page_break Walk back to the Vineyard Roads…
*goto_scene Langston/barolo/vineyard_roads ba_vr_hub

*label ba_sc_resolve_escaped
*set ba_durnell_open false
*set scenery_subplace "barolo_durnell_yard"
*set ba_sc_stage 4
*set ba_sc_finished true
*set ba_sc_success false
*set minutes_to_pass 20
*set time_advance_call_id "ba_sc_resolve_lost"
*gosub ba_sc_advance_time
[b]◈ DURNELL YARD[/b]
*line_break
When you limp into Durnell Yard, Margot Durnell is already standing beside the open back cellar door with a lantern held high. Two more reserve cradles sit half empty on the stone floor, and the cold smell of cheap vinegar hangs fresh in the stairwell.

She listens in stony silence as you explain how Giles Stroud and the Langston road-buyer got away down the broad lane with two more casks of her reserve.

"Six barrels ruined or gone out of ten," Margot says flatly, setting the lantern down on the sill. "The posting promised coin for proof and stopping the loss. Neither came through my gate tonight."

No silver changes hands, your Contractor's Insignia stays untouched, and Margot pulls the heavy oak gate shut behind you without another glance.

*page_break Walk back to the Vineyard Roads…
*goto_scene Langston/barolo/vineyard_roads ba_vr_hub

*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*comment SHARED SKY, TIME, LEVEL-UP COUNTER & DEV RESET
*comment ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

*label ba_sc_outdoor_sky
*if (weather = "Rain")
  Rain darkens the pale stone walls and collects in the ruts of the cart lane.
*elseif (weather = "Storm")
  Wind whips across the vine rows and drives cold rain sideways along the walls.
*elseif (weather = "Fog")
  Pale mist hangs low over the terraces and swallows the far end of the lane.
*elseif ((weather = "Snow") or (weather = "Sleet"))
  Cold slush gathers along the walls and dampens the pale stone underfoot.
*elseif (weather = "Blizzard")
  Blowing snow drives across the slope and hides the rows beyond the nearest wall.
*elseif ((time_period = "Night") or (time_period = "Pre-Dawn"))
  Night lies deep over the hill, with starlight picking out the pale stone along the lane.
*elseif (time_period = "Dusk")
  Fading evening light stretches long shadows down between the vine rows.
*elseif (weather = "Clear")
  Bright daylight warms the pale stone walls and wooden staves.
*else
  Flat grey light lies over the slope and the stacked barrels.
*if ((ground_state = "sodden") and (not(weather_wet)))
  Water still stands dark in the wheel ruts from recent rain.
*elseif ((ground_state = "wet") and (not(weather_wet)))
  The stone and earth stay damp underfoot from earlier rain.
*return

*label ba_sc_advance_time
*set hours_to_pass 0
*gosub_scene calendar advance_time
*gosub_scene calendar recalc_hp_from_neglect
*if (hp_current <= 0)
  *set death_cause "starvation"
  *if (neglect_damage_fatigue > neglect_damage_hunger)
    *set death_cause "exhaustion"
  *goto_scene death death_screen
*return

*comment replay-ok: refresh_quests_finished resets quests_finished to 0 before calling each counter.
*label count_finished_barolo_sour_casks
*if (ba_sc_success)
  *set quests_finished + 1
*return

*label dev_reset_barolo_sour_casks
*set met_margot_durnell false
*set met_giles_stroud false
*set ba_durnell_yard_seen false
*set ba_durnell_open false
*set ba_durnell_leverage false
*set ba_sc_stage 0
*set ba_sc_finished false
*set ba_sc_success false
*set ba_sc_reward_claimed false
*set ba_sc_bribe_taken false
*set ba_sc_ending "none"
*set ba_sc_clue_swap false
*set ba_sc_clue_inside false
*set ba_sc_tried_odalie false
*set ba_sc_lead_giles false
*set ba_sc_tried_market false
*set ba_sc_lead_buyer false
*set ba_sc_tried_lane false
*set ba_sc_clue_handoff false
*set ba_sc_night_edge false
*set ba_sc_cask_broken false
*set ba_sc_buyer_present false
*set ba_sc_fought false
*set ba_dy_asked_cellan false
*set ba_dy_asked_houses false
*set ba_dy_asked_yard false
*return
```

---

### 3. `web/mygame/scenes/Langston/barolo/durnell_yard.txt`

```choicescript
*comment ====================================================================================
*comment DURNELL YARD (Barolo): House Durnell's freight and wine yard on the broad cart lane.
*comment Unlocked as a persistent contact hub once ba_durnell_open = true (from sour_casks.txt).
*comment Built to CONTENT_WORKFLOW.md §1 so future House Durnell follow-up quests attach cleanly
*comment here without editing barolo.txt or sour_casks.txt.
*comment Open Morning through Dusk; shut at Night, Pre-Dawn, on the rest day, and in severe weather.
*comment ====================================================================================

*label ba_dy_hours
*set ba_ok_durnell false
*set ba_durnell_closed_reason "shut for the night"
*if (day_of_week = "Hallowday")
  *set ba_durnell_closed_reason "closed for the rest day"
  *return
*if (street_life = "empty")
  *set ba_durnell_closed_reason "shut against the weather"
  *return
*if ((((time_period = "Morning") or (time_period = "Midday")) or (time_period = "Afternoon")) or (time_period = "Dusk"))
  *set ba_ok_durnell true
  *set ba_durnell_closed_reason ""
*return

*label ba_dy
*set minutes_to_pass 10
*set time_advance_call_id "ba_dy_walk_1"
*gosub_scene Langston/barolo/barolo ba_walk_time
*gosub ba_dy_hours
*if (not(ba_ok_durnell))
  *goto ba_dy_closed
*goto ba_dy_arrive

*label ba_dy_arrive
*set scenery_subplace "barolo_durnell_yard"
*set ba_durnell_yard_seen true
*temp dy_vignette (((campaign_day * 24) + clock_hour) modulo 4) + 1

[b]◈ DURNELL YARD[/b]
*line_break
*gosub ba_dy_layers
*goto ba_dy_menu

*label ba_dy_menu
*set scenery_subplace "barolo_durnell_yard"
*set wait_ok_page page_id
*set fresh_water_page page_id
*temp dy_talk_done false
*if (((ba_dy_asked_cellan) and (ba_dy_asked_houses)) and (ba_dy_asked_yard))
  *set dy_talk_done true
*choice
  *if (not(dy_talk_done))
    # Walk over and talk with Margot Durnell.
      You cross the cobbled yard to the stone barn steps, where Margot sets her chalk slate down against a barrel head and nods you closer.

      *goto ba_dy_margot_talk_menu
  # Walk back to the Vineyard Roads.
    *goto_scene Langston/barolo/vineyard_roads ba_vr_hub
  *comment GEN:BEGIN place_steps home:barolo -- generated by tools/gen_city_settlements.js if registered
  *comment GEN:END place_steps home:barolo

*label ba_dy_closed
*set scenery_subplace "barolo_vineyard_roads"
[b]◈ DURNELL YARD[/b]
*line_break
*if (day_of_week = "Hallowday")
  The timber gate across House Durnell's yard stands latched for the rest day. Stacked barrels stand beneath the barn eaves, and no wagons are harnessed in the stalls.
*elseif (street_life = "empty")
  Canvas tarps are lashed hard over the barrel stacks, and the heavy yard gate stands barred against the weather.
*else
  The cart-lane gate is bolted for the night, and the broad cobbles inside lie empty under a single shuttered barn lamp.

*goto_scene Langston/barolo/vineyard_roads ba_vr_hub

*comment ── FOUR-LAYER PLACE DESCRIPTION ──
*label ba_dy_layers
*gosub ba_dy_place
*gosub ba_dy_sky
*gosub ba_dy_street
*return

*label ba_dy_place
House Durnell's estate yard opens off the broad cart lane behind a sturdy stone wall and a double timber gate. Long loading skids line the front of a stone wine barn built into the hillside, flanked by wagon bays, a stone water trough fed by a hillside pipe, and neat ranks of oak barrels drying in the air. The yard smells of cut oak, axle grease, hay, and tart wine soaking into old wood.
*return

*label ba_dy_sky
*if (weather = "Rain")
  Rain drums across the barn tiles and runs in bright streams between the cobbles toward the lane drain.
*elseif (weather = "Fog")
  Pale fog settles into the yard and softens the stacked barrels at the far wall into grey shapes.
*elseif ((weather = "Snow") or (weather = "Sleet"))
  Wet snow clings to the wagon spokes and melts into slush along the loading skids.
*elseif (weather = "Clear")
  *if (time_period = "Dusk")
    Warm evening light catches the red roof tiles and lays long shadows across the cobbles.
  *else
    Bright daylight warms the pale stone wall and brings out the smell of fresh oak staves.
*else
  Flat grey light fills the yard and dulls the stacked wood under the eaves.

*if ((ground_state = "sodden") and (not(weather_wet)))
  Dark water still stands in the cobble hollows from recent rain.
*elseif ((ground_state = "wet") and (not(weather_wet)))
  The cobbles and wagon ruts stay dark from earlier rain.
*return

*label ba_dy_street
The gate hand recognizes you at once and waves you through without asking for your brass. Near the stone barn doorway, Margot Durnell checks chalk marks along a fresh stack of casks, giving you an easy, welcoming nod as you come across the yard.
*if (ba_sc_ending = "turned_in")
  At the far end of the yard, Giles Stroud hauls empty staves off a wagon bed under a foreman's quiet eye, working down his debt without looking up.
*if (time_period = "Dusk")
  Yard hands unharness the last mule teams beside the water trough and lash canvas over the loaded carts for the night.
*elseif (dy_vignette = 1)
  Two workers roll a full barrel up timber skids onto a Langston freight bed, calling out their count together.
*elseif (dy_vignette = 2)
  A cooper drives an iron hoop tight onto a pale oak barrel with sharp, ringing blows of his hammer.
*elseif (dy_vignette = 3)
  A carter checks the iron pins on a rear axle while his mules drink from the stone trough.
*else
  Hands sweep wood shavings clear of the cellar steps and stack blank oak plugs inside the barn door.
*return

*comment ── MARGOT DURNELL'S TALK MENU (returns straight to menu; no one-option back clicks) ──
*label ba_dy_margot_talk_menu
*if (((ba_dy_asked_cellan) and (ba_dy_asked_houses)) and (ba_dy_asked_yard))
  Margot checks the sun on the yard wall and taps her chalk slate against her palm. "I'd better see that rear wagon weighed before the carters get restless. Stay as long as you like, ${name}."

  *goto ba_dy_menu
*choice
  *if (not(ba_dy_asked_cellan))
    # Ask how Master Cellan is getting on with the Langston contracts.
      *set ba_dy_asked_cellan true
      *set minutes_to_pass 5
      *set time_advance_call_id "ba_dy_talk_cellan"
      *gosub_scene Langston/barolo/barolo ba_walk_time
      "Word from Langston must be better now that your reserve is safe," you say. "How's your father getting on with House Gault's buyers?"

      Margot smiles briefly, leaning one shoulder against the stone doorpost. "Well enough that he sent a rider back asking for ten more casks before the roads turn soft. Cellan grew up sleeping under wagon beds, ${name}. He still thinks getting 'landed gentry' inked beside our name in Hobart's book will make the old families stop looking down their noses at us. Me, I'd rather have full wagons and honest wages paid on the day."

      *goto ba_dy_margot_talk_menu
  *if (not(ba_dy_asked_houses))
    # Ask how House Durnell gets on with the Veyres and Avenels now.
      *set ba_dy_asked_houses true
      *set ba_know_veyre true
      *set ba_know_avenel true
      *set minutes_to_pass 5
      *set time_advance_call_id "ba_dy_talk_houses"
      *gosub_scene Langston/barolo/barolo ba_walk_time
      "You thought one of the other houses was behind those soured barrels at first," you remark. "How do things stand between the three estates now?"

      *if (ba_durnell_leverage)
        Margot lets out a quiet, pleased laugh. "Better than they've stood in five years, thanks to you. When I sent word up to Lady Maelin Veyre and Mistress Tressa Avenel about that Langston broker poaching Barolo wine, even Maelin stopped her carriage in the lane to thank me. First polite nod she's given a Durnell since I was twelve. Doesn't mean Lucan Veyre or Garran Avenel will turn into friends overnight, mind, but they stopped calling us mere carters."
      *else
        Margot shrugs, glancing up the hill toward the terraced walls. "Polite on the surface, same as always. Lady Maelin Veyre guards her old-vine name like a castle wall, and Mistress Tressa Avenel looks out for the small growers down on the lower lane while her nephew Garran tries to act twice his size. Still, I'm glad I didn't accuse any of them over Giles's dice debts. That would've split the hill in two."

      *goto ba_dy_margot_talk_menu
  *if (not(ba_dy_asked_yard))
    # Ask if she expects more work for an outside hand soon.
      *set ba_dy_asked_yard true
      *set minutes_to_pass 5
      *set time_advance_call_id "ba_dy_talk_yard"
      *gosub_scene Langston/barolo/barolo ba_walk_time
      "Your yard looks steady enough today," you say. "Think you'll need an outside hand again anytime soon?"

      Margot taps her chalk slate thoughtfully. "Nothing I'd pin on Hobart's board this week. Once Cellan gets back from Langston, though, we're looking at opening a winter freight run past Broadmead and down toward Hartwell, and there's bound to be trouble on those roads that ordinary carters can't settle. Keep checking in when you pass through Barolo, ${name}. You're first on my list."

      *goto ba_dy_margot_talk_menu
  # Leave Margot to the yard work for now.
    "I'll let you get back to those casks," you say, stepping back from the barn doorway.

    *goto ba_dy_menu
```

---

### 4. `web/mygame/quest-data.js`

Add this object to `window.QUESTLOG`:

```javascript
    {
      id: "barolo_sour_casks",
      title: "The Sour Casks",
      place: "Barolo",
      giver: function (s) {
        return (truthy(s.met_margot_durnell) || truthy(s.ba_know_margot)) ? "Margot Durnell, Durnell Yard" : "House Durnell (Contract Board)";
      },
      goal: function (s) {
        var st = Number(s.ba_sc_stage) || 0;
        if (st === 1) return "Follow the broad cart lane off Barolo's Vineyard Roads to Durnell Yard.";
        if (st === 2) return "Gather leads in Barolo or watch for the night handoff along the broad lane at dusk or night.";
        if (st === 3) return "Report back to Margot Durnell at Durnell Yard.";
        return "Find out why House Durnell's reserve wine casks are turning to vinegar.";
      },
      clues: function (s) {
        var c = [];
        if (Number(s.ba_sc_stage) >= 2) c.push("Four of House Durnell's ten reserve barrels have turned to sharp vinegar before the Langston freight shipment.");
        if (truthy(s.ba_sc_clue_swap)) c.push("The spoiled liquid is thin, watered vinegar. Someone drained the good reserve wine out and topped the barrels up for weight.");
        if (truthy(s.ba_sc_clue_inside)) c.push("Fresh beeswax hides pry marks on the plugs, and chalk dust on the inside bolt shows someone opened the back cellar door from within after dark.");
        if (truthy(s.ba_sc_lead_giles)) c.push("Odalie Hollowell says Durnell's cellar hand, Giles Stroud, paid off heavy Red Stave dice debts three nights ago, while a Langston buyer parked an empty cart behind her yard.");
        if (truthy(s.ba_sc_lead_buyer)) c.push("A Barolo Market seller saw a Durnell yard hand buy two jugs of cheap sour vinegar and four oak plugs, while a Langston buyer's cart waited off the broad lane after dusk.");
        if (truthy(s.ba_sc_clue_handoff)) c.push("Narrow handcart tracks lead from Durnell's back cellar door to a walled stone tool hut fifty paces down the broad vineyard lane.");
        return c;
      },
      active: function (s) {
        var st = Number(s.ba_sc_stage) || 0;
        return st >= 1 && st < 4;
      }
    },
```

---

### 5. `web/mygame/lorebook-langston.js`

#### A. Update `barolo` entry
Add `"Durnell Yard"` to `barolo`'s `aliases` and `link`, add `"margot_durnell"` to `barolo`'s `see`, and insert these gated paragraphs inside `barolo`'s `body` function (right before `return out;`):

```javascript
        if (truthy(s.ba_durnell_yard_seen)) {
          out.push("Durnell Yard sits along the broad cart lane behind a stone wall and double timber gate: a busy courtyard of oak barrels, freight wagons, loading skids, and a stone wine barn built into the hillside, run day to day by [[margot_durnell|Margot Durnell]].");
        }
        if (truthy(s.ba_sc_finished)) {
          if (s.ba_sc_ending === "turned_in") {
            out.push("After you caught [[giles_stroud|Giles Stroud]] skimming House Durnell's reserve barrels to pay his dice debts, Margot Durnell put him on the village roll to work off the spoiled casks and left the yard gate open to you.");
          } else if (s.ba_sc_ending === "quiet_leverage") {
            out.push("By handling House Durnell's cellar theft quietly and naming the Langston wine-broker poaching Barolo's reserve, you gave Margot Durnell standing with the other estates on the hill and kept the yard gate open to you.");
          } else if (s.ba_sc_ending === "bribed") {
            out.push("You accepted silver from the skimmers behind Durnell Yard and blamed the soured barrels on bad oak staves.");
          } else if (s.ba_sc_ending === "bribed_caught" || s.ba_sc_ending === "escaped") {
            out.push("House Durnell's cart-lane gate stands closed to you after the failed cellar job.");
          }
        }
```

#### B. Update `house_durnell` entry (Retcon `Ressa Durnell` → `Margot Durnell`)

```javascript
    {
      id: "house_durnell", category: "factions", title: "House Durnell",
      sub: "A prosperous vineyard and freight estate in Barolo",
      tags: ["Barolo", "Estate", "Western Vale", "Trade"],
      aliases: ["Durnell", "Master Cellan", "Master Cellan Durnell", "Cellan Durnell", "Margot Durnell", "cart lane yard", "Durnell Yard"],
      link: ["House Durnell", "Cellan Durnell", "Master Cellan"],
      unlock: "ba_know_durnell",
      body: function (s) {
        var out = [
          "One of the three big houses of [[barolo|Barolo]], seated at the large yard along the cart lane. It is headed by Master Cellan Durnell, who rose from the wagon and freight trade; he is known for paying wages on the day and remembering every favour."
        ];
        if (truthy(s.ba_know_margot) || truthy(s.met_margot_durnell)) {
          out.push("His daughter, [[margot_durnell|Margot Durnell]], oversees the daily work of the yard and its teams.");
        }
        if (truthy(s.ba_know_house_wants)) {
          out.push("Master Cellan quietly seeks social recognition to match his wealth, hoping to see 'landed gentry' written beside his name in the Hall's posting book.");
        }
        if (truthy(s.ba_durnell_leverage)) {
          out.push("Warning House Veyre and House Avenel about a Langston broker poaching Barolo reserve wine earned the Durnells quiet respect along the hill.");
        }
        return out;
      },
      see: ["barolo", "hobart_thring", "margot_durnell", "house_veyre", "house_avenel"]
    },
```

#### C. Add New People Entries (`margot_durnell` & `giles_stroud`)

```javascript
    {
      id: "margot_durnell", category: "people", title: "Margot Durnell",
      sub: "Heir to House Durnell, running Durnell Yard",
      role: "Yard Manager & Heir, House Durnell (Barolo)",
      tags: ["Barolo", "House Gault", "Trade"],
      aliases: ["Margot", "Durnell", "Durnell Yard"],
      link: ["Margot Durnell", "Margot"],
      unlock: "met_margot_durnell",
      body: function (s) {
        var out = [
          "Master Cellan Durnell's daughter and heir, a compact, capable human woman in her mid-twenties who runs the daily work of [[barolo|Durnell Yard]] along Barolo's broad cart lane. She has sun-browned skin, dark brown hair pinned back with a wooden comb, sharp hazel eyes, and chalk smudges on her rolled linen sleeve beneath a dark russet wool vest."
        ];
        if (s.ba_sc_ending === "turned_in") {
          out.push("When you caught her barrelman [[giles_stroud|Giles Stroud]] siphoning House Durnell's reserve wine and topping the casks up with vinegar, she put Giles on Hobart Thring's roll to work off the loss and opened Durnell Yard's gate to you.");
        } else if (s.ba_sc_ending === "quiet_leverage") {
          out.push("When you settled her cellar theft quietly and brought her the Langston wine-broker's name and routes instead of a public scandal, she opened Durnell Yard's gate to you and promised discreet work once Cellan returns from Langston.");
        } else if (s.ba_sc_ending === "bribed") {
          out.push("She accepted your report blaming the spoiled reserve barrels on bad secondhand oak staves.");
        } else if (s.ba_sc_ending === "bribed_caught") {
          out.push("She spotted the fresh wax and wine rings in her cellar after you lied about bad oak staves, refused your pay, and barred you from Durnell Yard.");
        } else if (s.ba_sc_ending === "escaped") {
          out.push("After two more reserve casks were stolen in the dark and Giles Stroud escaped, she closed Durnell Yard's gate to you.");
        }
        if (truthy(s.ba_dy_asked_cellan)) {
          out.push("While Cellan still hopes for a 'landed gentry' entry in Hobart Thring's book, Margot cares more for sound freight wagons and wages paid on the day.");
        }
        return out;
      },
      see: ["barolo", "house_durnell", "hobart_thring", "giles_stroud"]
    },
    {
      id: "giles_stroud", category: "people", title: "Giles Stroud",
      sub: "Cellar hand at Durnell Yard",
      role: "Cellar hand & barrelman, House Durnell (Barolo)",
      tags: ["Barolo"],
      aliases: ["Giles", "Stroud", "barrelman", "cellar hand"],
      link: ["Giles Stroud", "Giles"],
      unlock: "met_giles_stroud",
      body: function (s) {
        var out = [
          "A broad-shouldered human cellar hand in his early thirties working House Durnell's barrels in [[barolo|Barolo]], with a pale anxious face, thinning light-brown hair under a stained wool cap, wine-darkened knuckles, and a heavy canvas apron."
        ];
        if (truthy(s.ba_sc_lead_giles) || truthy(s.ba_sc_finished)) {
          out.push("Deep in debt from the night dice table at The Red Stave, he agreed to siphon House Durnell's reserve wine for a Langston road-buyer and refill the estate barrels with watered cheap vinegar.");
        }
        if (s.ba_sc_ending === "turned_in") {
          out.push("Entered on Hobart Thring's village roll by [[margot_durnell|Margot Durnell]], he is working off every spoiled barrel hauling staves in the yard.");
        } else if (s.ba_sc_ending === "quiet_leverage") {
          out.push("Spared a public trial in exchange for naming the Langston wine-broker and his routes, he remains under Margot Durnell's close eye.");
        } else if (s.ba_sc_ending === "bribed" || s.ba_sc_ending === "bribed_caught" || s.ba_sc_ending === "escaped") {
          out.push("He slipped out of Barolo in the dark after the night handoff.");
        }
        return out;
      },
      see: ["barolo", "house_durnell", "margot_durnell", "odalie_hollowell"]
    },
```

---

### 6. Scene Wiring Patches

#### A. `web/mygame/scenes/port_valen/radiant/notice_board.txt` (`nb_read`)
Follow the Broadmead stray-mare notice (`nb_mare_open`) exactly: a `*temp` flag, a line in `nb_any_quest`, the card's text, and two buttons split on `cr_can`.

1. **With the other `nb_*_open` temps, near the top of `nb_read`:**
```choicescript
*temp nb_casks_open false
*if ((cr_origin = "nv") and (ba_sc_stage = 0))
  *set nb_casks_open true
```
Then add `(nb_casks_open)` to the `nb_any_quest` line, keeping the doubled brackets ChoiceScript needs for each `or`.

2. **With the other notice cards (after the stray-mare card):**
```choicescript
*if (nb_casks_open)
  A card pinned beneath HOUSE AND VILLAGE carries the village head's mark beside a dark blue wax seal, written in a quick, square hand:

  [i]"CELLAR LOSS. Spoiled casks at Durnell Yard. Three silver marks for proof of the cause, four if the loss is stopped before shipment. Quiet work, outside hand wanted. Apply at the cart-lane gate. M. Durnell, for House Durnell. Countersigned, H. Thring."[/i]
```

3. **Inside `nb_read`'s `*choice` block, after the stray-mare buttons:**
```choicescript
  *if ((nb_casks_open) and (cr_can))
    # Press your insignia to the Durnell Yard cellar notice and take the job.
      *goto_scene Langston/barolo/sour_casks ba_sc_notice_take
  *if ((nb_casks_open) and (not(cr_can)))
    # Take the Durnell Yard cellar notice.
      *goto_scene Langston/barolo/sour_casks ba_sc_notice_need
```

#### B. `web/mygame/scenes/Langston/barolo/vineyard_roads.txt` (`ba_vr_hub`)
Place the hours subroutine and night-tag `*temp` **above** `*choice` (never inside `*choice`), and remove the `*comment back-choice: ok` note once more options exist or keep it when unstarted:

```choicescript
*temp vr_night_tag " (dusk or night)"
*if ((time_period = "Dusk") or (time_period = "Night"))
  *set vr_night_tag " [~45 min]"
*if ((ba_sc_finished) and (ba_durnell_open))
  *gosub_scene Langston/barolo/durnell_yard ba_dy_hours

*set wait_ok_page page_id
*set fresh_water_page page_id
*choice
  *if (ba_sc_stage = 1)
    # Follow the broad cart lane to Durnell Yard. [~10 min]
      *goto_scene Langston/barolo/sour_casks ba_sc_yard
  *if ((ba_sc_stage = 2) and (not(ba_sc_tried_lane)))
    # Trace the cart tracks behind Durnell's back cellar door. [~15 min]
      *goto_scene Langston/barolo/sour_casks ba_sc_lead_lane_scene
  *if (ba_sc_stage = 2)
    # Watch for the night handoff along the broad lane.${vr_night_tag}
      *goto_scene Langston/barolo/sour_casks ba_sc_night_day_check
  *if (((ba_sc_finished) and (ba_durnell_open)) and (ba_ok_durnell))
    # [b]Durnell Yard[/b]: walk along the broad cart lane to Margot Durnell's estate yard. [~10 min]
      *goto_scene Langston/barolo/durnell_yard ba_dy
  *if (((ba_sc_finished) and (ba_durnell_open)) and (not(ba_ok_durnell)))
    # [b]Durnell Yard[/b]: ${ba_durnell_closed_reason}.
      *goto_scene Langston/barolo/durnell_yard ba_dy_closed
  # Walk back down to the village.
    *goto_scene Langston/barolo/barolo ba_return
  *comment GEN:BEGIN place_steps home:barolo -- generated by tools/gen_city_settlements.js from its registry; edit the registry, not this block
  # ⇥ [pvgo:home:barolo]
    *goto_scene Langston/barolo/barolo ba_return
  *comment GEN:END place_steps home:barolo
```

#### C. `web/mygame/scenes/Langston/barolo/red_stave.txt` (`ba_rs_talk_menu`)
Keep the hall's conversation entry available while Odalie has a lead to give, even if the player has asked all three regular questions. In `ba_rs_talk_menu`, check for the lead before closing an exhausted conversation and add it after the regular topics.
```choicescript
  *if ((ba_sc_stage = 2) and (not(ba_sc_tried_odalie)))
    # Ask Odalie quietly about Durnell's cellar hands and night carters. [~15 min]
      *gosub_scene Langston/barolo/sour_casks ba_sc_lead_odalie_scene
      *goto ba_rs_talk_menu
```

#### D. `web/mygame/scenes/Langston/barolo/market.txt` (`ba_market_ground`)
Add inside `*choice` right after `# ⚖ Settle up at the tables.`:
```choicescript
  *if ((ba_sc_stage = 2) and (not(ba_sc_tried_market)))
    # Ask the vinegar and cask sellers about recent buyers. [~15 min]
      *set shop_open ""
      *goto_scene Langston/barolo/sour_casks ba_sc_lead_market_scene
```

#### E. `web/mygame/scenes/Langston/barolo/village_heads_hall.txt`
1. In `ba_hl_head_heirs`, replace `"Ressa Durnell"` with `"Margot Durnell"`:
```choicescript
He goes on without looking up. "Lucan Veyre is Lady Maelin's son and will have the stone house. Margot Durnell, Master Cellan's daughter, runs the Durnell yard, and everyone on the cart lane knows it. Garran Avenel is Mistress Tressa's nephew. He'll have the Avenel land after her, and he would like that said more often."
```
2. Optional reactive greeting in `ba_hl_head` (inside `*else` when returning to Hobart after `ba_sc_finished`):
```choicescript
*else
  Hobart Thring looks up from his page and lays the pen across it.
  *if (ba_sc_ending = "turned_in")
    "Stroud's debt is entered cleanly in the book," he remarks quietly. "House Durnell appreciates tidy work."
  *elseif (ba_sc_ending = "quiet_leverage")
    "Word reached me that Margot Durnell had a quiet talk with both of her neighbours this week," he remarks with a faint crease beside his mouth. "Rare enough to write down."
```

---

### 7. Engine & Registry One-Liners

* **`web/mygame/scenes/character_progression.txt`** (inside `refresh_quests_finished`):
  ```choicescript
  *gosub_scene Langston/barolo/sour_casks count_finished_barolo_sour_casks
  ```
* **`compile.js`** (`verifyFileName`):
  ```javascript
  verifyFileName("Langston/barolo/sour_casks.txt");
  verifyFileName("Langston/barolo/durnell_yard.txt");
  ```
* **`web/mygame/names-data.js`** (`RESERVED`):
  Add `"Margot"`, `"Giles"`, `"Stroud"`.
* **`web/mygame/scenery.js`** (`SCENE_PLACES`):
  ```javascript
  "Langston/barolo/sour_casks": "barolo_durnell_yard",
  "Langston/barolo/durnell_yard": "barolo_durnell_yard",
  ```
  And one rule line beside the other per-scene `scenery_subplace` rules (the Wolves chapters'), or every `scenery_subplace` set in these two scenes is ignored and the whole quest shows the yard:
  ```javascript
  function (s) { return (s.sceneName === "Langston/barolo/sour_casks" || s.sceneName === "Langston/barolo/durnell_yard") && s.scenery_subplace ? s.scenery_subplace : undefined; }, // Sour Casks moves between the Hall, the yard, the cellar, the Red Stave, the market and the vineyard lane; Durnell Yard's closed gate shows the lane
  ```
  Make the two new pictures below (a yard pair and a single cellar picture) before compiling, since `barolo_durnell_yard` and `barolo_wine_cellar` do not exist yet.
* **Rename `ba_know_ressa` to `ba_know_margot`** (the character is Margot now; Ressa Hale is the Split Pine's keeper in Timbermouth). It lives in `startup_parts/23_lorebook_unlock_triggers.txt`, `Langston/barolo/village_heads_hall.txt` (line 284) and `lorebook-langston.js` (line 745, replaced by the `house_durnell` entry in section 5B, which also drops the old `"Ressa Durnell"` link). Search for `ba_know_ressa` afterwards: nothing should remain.
* **`tools/gen_city_settlements.js`** (Barolo's `files` array):
  Add `"Langston/barolo/durnell_yard.txt"` so sidebar travel generates the `GEN:BEGIN place_steps home:barolo` block automatically when you run `node tools/gen_city_data.js`.
* **`Resources & Quest/QUESTS.md`** (add row):
  ```markdown
  | The Sour Casks | `barolo_sour_casks` | `Langston/barolo/sour_casks.txt` | House Durnell posting on Barolo's Contract Board (requires an Insignia registered with House Gault; credits `hall_jobs_gault`) | `turned_in`, `quiet_leverage`, `bribed`, `bribed_caught`, `escaped` | `quests/barolo_sour_casks.md` |
  ```
* **`web/mygame/scenes/dev_hub.txt`**:
  Add a test entry calling `*gosub_scene Langston/barolo/sour_casks dev_reset_barolo_sour_casks`, giving a House Gault Insignia (`*script window.Insignia.issue(stats); window.Insignia.register(stats, "gault");`), setting `current_district "barolo"`, `ow_pos "nv"`, `time_period "Morning"`, and jumping to `Langston/barolo/village_heads_hall ba_hall_board`.

---

### 8. Build & Verification Commands

Run in this order after wiring everything in:

```bash
node tools/build_startup.js
node tools/gen_city_data.js
node tools/check_city_settlements.js --write
node tools/lint_all.js web/mygame/scenes/Langston/barolo/
node tools/quicktest_parallel.js --changed
node tools/render_hub.js "" "" "" Langston/barolo/durnell_yard ba_dy
node tools/play_all.js barolo_sour_casks
node tools/gen_portraits.js --sync
```

(For portraits, after `--sync`, trim the generated prompts for `margot_durnell` and `giles_stroud` in `tools/portrait_prompts.json` to chest-up visual looks only with `"warm low-key amber lighting, dark moody background"` per `CONTENT_WORKFLOW.md` §4.3.)*


### New Backdrops (for `Wallpaper/`)

Checked against `BACKDROP_ART_WORKFLOW.md` and the Barolo pictures already in the game (`Barolo_Day.png`, `Barolo_Vineyard_Roads_Day.png`): pale cream limestone, terracotta roof tiles, drystone walls, cypress and vine rows, warm soft sun. Each prompt follows the 5.1 template, and each detail in it comes from the scene prose. Make one picture per place; the quota is small.

#### 1. Durnell Yard (day and night pair, key `barolo_durnell_yard`)

* **Files:** `Barolo_Durnell_Yard_Day.png` / `Barolo_Durnell_Yard_Night.png`
* **Used in:** `sour_casks.txt` (`ba_sc_yard`, the three `ba_sc_resolve*` labels) and `durnell_yard.txt` (`ba_dy_arrive`, `ba_dy_menu`), plus every later House Durnell quest.
* **Sound:** `ALIAS` in `ambience.js`: `barolo_durnell_yard: "village",` (open air, like `barolo_market`).
* **Prose it must match:** a walled yard entered through a double timber gate; a stone wine barn built into the hillside with red roof tiles and an open doorway; a low oak cellar door set into the slope beside it; loading skids along the barn front; wagon bays; freight wagons and spare wheels leaned against the barn; a stone water trough fed by a pipe from the hillside; ranks of oak barrels drying in the air; cobbles.

**Day prompt:**
```
A wide 16:9 cinematic landscape of a walled wine and freight yard on a vineyard hillside. Realistic, detailed, gritty historical-drama still, photo-real painting, no cartoon outlines, no fantasy glow.
Setting: a pre-industrial countryside wine village of pale cream limestone and terracotta roof tiles. A cobbled yard enclosed by a pale drystone wall, seen from just inside its open double timber gate. Across the yard, a long stone wine barn built straight into a pale chalk hillside, with a red clay tile roof and a wide open timber doorway; beside it a low, heavy oak cellar door set into the slope itself. Timber loading skids slope up to the barn front. Under a tiled lean-to, two open wagon bays hold plain wooden freight wagons with no animals; spare wooden wheels lean against the barn wall. Long ranks of oak wine barrels stand drying in the air along the wall. A carved stone water trough fed by a short iron pipe coming out of the hillside.
Camera: first-person point of view, as if the viewer is standing just inside the gate at standing eye height (about 1.6 m), looking level across the yard with a natural 28 to 35 mm lens. Not an aerial, overlook or bird's-eye view. Near objects within a few paces (the edge of the open timber gate, a stacked barrel, the cobbles underfoot), the barn and cellar door at 15 to 30 paces, and behind the barn roof the hillside rising in vine terraces with a few dark cypress trees under a soft sky. The barn roof is seen from below and the horizon is about mid-frame. The cobbles lead the eye in from the bottom of the frame.
Light and colour: soft warm daylight, muted palette of cream stone, terracotta, oak brown and olive-green vines. Nothing saturated.
Everything is worn and used: moss in the cobble joints, weathered gate timbers, wood shavings, a coiled rope, a mallet on a barrel head. The cobbles are dry, with no mud, no puddles, no wheel ruts, no tyre or tread tracks, no parallel tracks.
No people, no animals. No text, no readable signs, no logo, no watermark, no border.
```

**Night extra** (added to the 5.2 night edit by `-NightExtra`):
```
Canvas covers are lashed over the wagons in the bays for the night. A single lamp burns inside the barn doorway, its warm light falling across the loading skids. The oak cellar door is shut. The rest of the yard lies in cool moonlit shadow.
```

**Commands** (section 3.1 of the workflow; the day picture goes to `candidates` until you accept it):
```powershell
& "C:\Users\Kwesey\Tools\gen-image\gen-image.ps1" -Prompt "<day prompt above>" -Name Barolo_Durnell_Yard_Day -OutDir C:\Users\Kwesey\Tools\gen-image\candidates
```
Accept it, copy it to `Wallpaper\Barolo_Durnell_Yard_Day.png`, then in the same chat:
```powershell
& "C:\Users\Kwesey\Tools\gen-image\gen-image.ps1" -Night -Name Barolo_Durnell_Yard -ChatUrl <the Chat: url it printed> -NightExtra "<night extra above>"
```

#### 2. The Durnell Wine Cellar (single picture, key `barolo_wine_cellar`)

An underground room has no daylight to change, so the workflow's interior rule applies: one picture, which the page darkens at night. That saves an image from the quota. `Generic_Domestic_Cellar.png` was checked and does not fit: it is a timber-beamed house cellar with jars and a wet floor, not a chalk vault of wine barrels.

* **File:** `Barolo_Wine_Cellar.png`
* **Used in:** `sour_casks.txt` `ba_sc_cellar` (and any later Barolo cellar scene).
* **Sound:** `ALIAS` in `ambience.js`: `barolo_wine_cellar: "undercroft",` (the indoor bed `generic_domestic_cellar` uses, so rain is muffled).
* **Prose it must match:** broad stone steps down into a cool vaulted room cut into pale chalk; ten heavy barrels on low timber cradles along the left wall, four with wide white chalk X's; at the far end a stout wooden cart door with a sliding iron bolt; a dry stone shelf near the foot of the stairs; lantern light.
* **Left out on purpose:** the barn cat (no animals as the subject, and it moves), and the wine rings on the floor (a clue the player finds only on a passed check).

**Prompt:**
```
A wide 16:9 cinematic interior of an underground wine cellar. Realistic, detailed, gritty historical-drama still, photo-real painting, no cartoon outlines, no fantasy glow.
Setting: a pre-industrial countryside wine cellar: one long, low barrel-vaulted room cut into pale cream chalk and rough limestone blocks. Along the left wall, a row of ten heavy oak wine barrels lie on their sides on low timber cradles, each with a wooden tap; the four nearest barrel heads carry a wide white chalk X. At the far end of the room, a stout plank cart door, closed and held by a heavy sliding iron bolt. Near the viewer on the right, a dry stone shelf cut into the wall holding a tin cup and a stub of candle. Worn stone flagstones, dry and dusty.
Camera: first-person point of view, as if the viewer has just stepped off the bottom of a broad stone stair, at standing eye height (about 1.6 m), looking level down the length of the vault with a natural 28 to 35 mm lens. The edge of the bottom stone step and the shelf within arm's reach, the barrels running away along the left wall, and the cart door at the far end about 15 paces away. The flagstones lead the eye in from the bottom of the frame.
Light: lit only by a warm tallow lantern held just behind and above the viewer, so the light is strongest near the stair and falls away into soft shadow toward the far door. A thin line of grey light under the cart door. Muted palette of cream chalk, dark oak, iron and amber lantern light. Nothing saturated.
Everything is worn and used: cobwebs in the vault corners, wine stains on the cradle timbers, an old broom against the wall. The floor is dry: no puddles, no wet shine, no stains or rings on the flagstones.
No people, no animals. No text, no readable signs, no logo, no watermark, no border.
```

**Command:**
```powershell
& "C:\Users\Kwesey\Tools\gen-image\gen-image.ps1" -Prompt "<prompt above>" -Name Barolo_Wine_Cellar -OutDir C:\Users\Kwesey\Tools\gen-image\candidates
```

#### 3. Vineyard tool hut (optional; skip it unless you want it)

The lane, night watch and fight already use `barolo_vineyard_roads`, which shows a drystone-walled lane between vines with a gated estate and a barrel shed. That fits a night ambush behind a wine yard, so this pair is not needed. If you make it anyway, follow pair 1's shape (key `barolo_vineyard_tool_hut`, sound `"open_road"`), with no wheel ruts in the prompt, and then switch `ba_sc_night`, `ba_sc_fight`'s `scenery_combat_place` and the fight's aftermath to the new key when `ba_sc_clue_handoff` is true.

#### After the pictures are in `Wallpaper/`

1. Add the two `ALIAS` lines in `ambience.js` above.
2. `node tools/gen_ui_art.js --scenery` (writes `scenery/*.webp` and `scenery-data.js`).
3. Check both keys now appear in `scenery-data.js`: a misspelt key shows nothing.

---

### Existing Backdrops Already Covered (No New Art Needed)

Every key below already exists in `web/mygame/scenery-data.js`.

* **Village Head's Hall (`ba_sc_notice_take`, `ba_sc_notice_need`):** `barolo_village_heads_hall`.
* **The Red Stave (`ba_sc_lead_odalie_scene`):** `barolo_red_stave`, the hall's own picture.
* **Barolo Market (`ba_sc_lead_market_scene`):** `barolo_market`.
* **The lane behind the yard (`ba_sc_lead_lane_scene`, `ba_sc_night`, `ba_sc_fight`, `ba_dy_closed`):** `barolo_vineyard_roads`, until the optional tool hut pair exists.

### 9. Play Scripts to Write

One script per ending in `tools/play_scripts/story/langston/`, each with `"refresh": true`, since every route changes coin or flags. Start each from the dev hub entry in section 7 and read the printed pages as a player would.

| Script | Route | Check at the end |
| --- | --- | --- |
| `sour_casks_turned_in.json` | Taste (pass), Stealth (pass), march Giles back | +4 silver marks, `ba_sc_ending` "turned_in", `ba_durnell_open` true, Durnell Yard on the Vineyard Roads menu |
| `sour_casks_quiet_leverage.json` | Plugs (pass), market bribe (3 copper), Odalie (pass), confront with advantage (pass), name the broker | +3 silver less the 3 copper, `ba_durnell_leverage` true, one Heroic Inspiration |
| `sour_casks_bribed.json` | Taste, Mage Hand or Minor Illusion, take the 3 marks, lie (pass) | +3 then +2 silver marks, `ba_sc_success` true, Durnell Yard remains available from the Vineyard Roads |
| `sour_casks_bribed_caught.json` | As above, lie (fail) | +3 silver marks only, `ba_sc_success` false |
| `sour_casks_escaped.json` | Rush, lose the fight | No coin, HP at least 1, `ba_sc_ending` "escaped" |

Force each roll with the step's `rand` setting ("high" to pass, "low" to fail); see the header of `tools/scripted_play.js`.
