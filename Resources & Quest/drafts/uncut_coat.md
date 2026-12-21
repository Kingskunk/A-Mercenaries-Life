# The Uncut Coat · Playable Draft

Play this draft from the Story Boards server (`/draft?file=drafts/uncut_coat.md`). Toggle `weather_wet`, `heard_toby`, `met_marion`, `met_mabel`, `hall_closed`, `late_return`, `known_charm_person`, `known_speak_with_animals`, `swa_active`, `known_minor_illusion`, `known_mage_hand`, `known_disguise_self`, or `boon_thaumaturgy` in the side panel to test builds, prior knowledge, hours, and weather.

```play
let name = Rowan
let weapon_prose = longsword
let known_names = Rafe, Sutton, Gault
let stand_ins = boon_thaumaturgy, swa_active
let ending_ignores = adc_uc_ambush_edge, adc_uc_bowman_lured, adc_uc_corbin_charmed, adc_uc_declined, adc_uc_horse_tip, adc_uc_pryce_alert, adc_uc_scouted, enemy_adv

# start
[b]◈ THE UNCUT COAT · PLAY DRAFT[/b]

Level 2+ quest in Addercombe (fires on a return day once `adc_uc_ready` and `met_rafe` are true). Pick how you want to start:

- Start at The Old Levy Store (Dry day, new to Addercombe) -> adc_uc_levy_entry
- Start at The Old Levy Store (Rainy day) -> start_wet
- Start at The Old Levy Store (Already know Marion, Mabel, and Toby) -> start_known
- Start late in the afternoon (Reeve's Hall closed, Night turn-in) -> start_late

# start_wet
set weather_wet
-> adc_uc_levy_entry

# start_known
set heard_toby
set met_marion
set met_mabel
-> adc_uc_levy_entry

# start_late
set hall_closed
set late_return
-> adc_uc_levy_entry

# adc_uc_levy_entry
[b]◈ THE OLD LEVY STORE[/b]

? weather_wet: Rain patters across the stone tiles overhead and drips past the open doors onto the muster yard cobbles.
? not weather_wet: Clear daylight spills through the wide double doors across the plank counter and the racks of mended arms.

Rafe Sutton is not working his stitching awl today. He stands leaned over the counter with his stiff knee braced against his stool, turning a worn studded gambeson slowly under the light. A rawhide string hangs loose from one sleeve, and his scarred thumb rubs back and forth over the cuff lining.

- Ask Rafe what is wrong with the gambeson on his counter. -> adc_uc_hook
- Leave him to it and step back to the racks. -> adc_uc_ignore

# adc_uc_ignore
You step back toward the racks of iron skullcaps and leave Rafe hunched over his coat. He stays quiet behind the counter while you browse.

- Return to draft start. -> start

# adc_uc_hook
You step up to the planks and glance down at the gambeson spread between his forearms. "You're looking at that coat like it bit you, Rafe. Bad iron inside the quilting?"

Rafe does not smile. He hooks two fingers under the left sleeve and turns the armpit out toward the daylight. A neat triangle of dark calfskin sits double-stitched into the seam with pale waxed thread.

"Know that stitch?" he asks quietly. "I sewed that patch in myself last season, and took two inches off the wrists for a lad from the lower cottages. Toby Barker."

? heard_toby: "Toby Barker," you repeat, the name clicking at once. "The Thorne man-at-arms who never came back from Carrowmark."
? not heard_toby: "Toby Barker?" you ask, studying the neat patch. "One of the village boys who marched out of here?"
? not heard_toby: Rafe nods once, his mouth tight. "One of Sir Gervase's men-at-arms. Sent up on Harwick's last levy, pulled into Carrowmark's garrison. Two months back they sent his mother his belt-knife and a three-line note saying he died on watch."

Rafe flattens the front of the gambeson with one broad palm. "Now look at the cloth, ${name}. Not a blade tear on it. Not a drop of blood. Somebody picked Thorne Hall's white-thorn badge cleanly off the black shoulder with a knife tip. And look at both cuffs."

He turns the inside of the wrists up. A band of pale orange rust stains the thick wool around each cuff.

"Shackle iron," Rafe says low. "Some soldier off the Harwick levy sold me this ten minutes ago, then went over to The Old Stirrup for a hot bowl before heading south. My knee won't let me chase him, and I won't stir up the reeve or Edith Barker over a guess."

He lifts the gambeson, rolls it tight in a strip of coarse sacking, and taps his dented tin coin box beneath the counter. "Four silver marks out of my own tin, ${name}. Go over to the Stirrup, find out where he got Toby's coat, and bring me the truth before he leaves."

-> adc_uc_hook_menu

# adc_uc_hook_menu
- once: Ask why Rafe doesn't take the coat straight to the reeve. -> adc_uc_ask_toby
- once: Ask what the soldier who sold the coat looked like. -> adc_uc_ask_cuffs
- Take the job and cross over to The Old Stirrup now. [4 Silver Marks] -> adc_uc_accept
- Ask for a little time to sort your gear first. -> adc_uc_delay
- Turn it down and step away from the counter. -> adc_uc_decline

# adc_uc_ask_toby
"Why send me instead of walking this up to the Hall?" you ask, nodding toward the lane. "If Carrowmark lied about one of Addercombe's men, the reeve has a right to see it."

? met_marion: "Marion Cole puts Toby's name at the top of every muster argument she carries up to Sir Gervase," Rafe says grimly. "If Carrowmark cheated the boy, she needs proof that holds up in Harwick, not a guess off an old coat. And if Toby disgraced himself up there, I want to know before his mother hears it shouted across the yard."
? not met_marion: "Our reeve puts Toby's name at the top of every muster argument she carries up to Thorne Hall," Rafe says grimly. "If Carrowmark cheated the boy, she needs proof that holds up in Harwick, not a guess off an old coat. And if Toby disgraced himself up there, I want to know before his mother hears it shouted across the yard."
-> adc_uc_hook_menu

# adc_uc_ask_cuffs
"Give me a look at who I'm walking up to," you say. "What does the seller look like?"

"Young man, late twenties, short brown hair, a nick across his right jaw," Rafe says. "Grey coat, heavy boots. Didn't look guilty. Just tired and short of coin. Said he was walking down to Dennholt for guard work."
-> adc_uc_hook_menu

# adc_uc_delay
set adc_uc_declined
"Give me a moment to check my pack first," you say, stepping back from the planks. "Hold the coat behind the counter."

Rafe sets the sack-wrapped bundle out of sight beneath the shelf. "Don't take till dark, ${name}. He won't linger past a bowl of stew."

*(Returns you to open Addercombe before committing.)*

- Come back to Rafe's counter when ready. -> adc_uc_revisit
- Return to draft start. -> start

# adc_uc_decline
set adc_uc_declined
"Poking into dead garrison business sounds like a fast way to make enemies in Harwick," you say, shaking your head. "Not my trouble, Rafe."

Rafe lets out a slow breath through his nose and slides the rolled coat behind the counter. "Fair enough, ${name}. Nobody owes this village a favor."

- Come back to Rafe's counter later. -> adc_uc_revisit
- Return to draft start. -> start

# adc_uc_revisit
Rafe still has the sack-wrapped gambeson tucked behind the plank counter. He glances up as you step back inside. "Changed your mind about the Stirrup, ${name}? Four silver marks still stands."

- Take the job and cross over to The Old Stirrup now. [4 Silver Marks] -> adc_uc_accept
- Leave it alone. -> start

# adc_uc_accept
set adc_uc_stage = 1
set adc_uc_has_coat
"Four silver marks when I bring you the truth," you say, tucking the sack-wrapped gambeson under one arm. "Stay behind the counter and let me talk to him before he gets spooked."

Rafe gives one stiff nod. "Don't wave that coat in front of half the taproom. Show him the wrists quietly and watch his face."

=== Go over to The Old Stirrup...
-> adc_uc_corbin

# adc_uc_corbin
[b]◈ THE OLD STIRRUP[/b]

? weather_wet: Rain ticks against the leaded panes while hearth smoke and stew steam warm the flagstones.
? not weather_wet: Daylight slants through the leaded windows across the worn flagstones and plank benches.

Near the doorway sits the man Rafe described: a lean, tired human in his late twenties with cropped brown hair, a pale scar across his right jaw, and heavy marching boots muddied to the ankle. A canvas travel pack sits buckled beside his shin while he spoons up the last of a bowl of pork and apple stew.

You pull out a stool opposite him and set the sack-wrapped bundle lightly on the plank between you. He stops mid-bite, brown eyes flicking from the bundle to your face.

"Something I can help you with?" he asks carefully, setting his wooden spoon down.

"You just sold a studded gambeson," you say quietly. "The man who bought it stitched that left sleeve himself, for a boy from here who never came back from Carrowmark."

The color drains a shade from the soldier's cheeks. He looks down at the sacking, then back at your eyes, one hand shifting slowly toward his pack strap.

-> adc_uc_corbin_menu

# adc_uc_corbin_menu
- Talk to him soldier-to-soldier and ask where he got it. [Pers DC 12] -> pass: adc_uc_corbin_persuade_pass | fail: adc_uc_corbin_fail
- Buy him a mug of cider and ease his nerves first. [1c, Pers DC 12 Adv] -> pass: adc_uc_corbin_cider_pass | fail: adc_uc_corbin_fail
- Press him hard over the shackle rust on the cuffs. [Intim DC 13] -> pass: adc_uc_corbin_intim_pass | fail: adc_uc_corbin_fail
- Check his pack strap and read his reaction closely. [Ins / Inv DC 12] -> pass: adc_uc_corbin_insight_pass | fail: adc_uc_corbin_fail
- if known_charm_person: [Charm Person] Soften his guard and ask for the whole truth. -> adc_uc_corbin_charm

# adc_uc_corbin_persuade_pass
set met_corbin_moss
"I'm not here to pin a dead man's coat on you," you say evenly, resting both palms on the plank. "Tell me your name, and tell me where you got it."

His shoulders drop half an inch. He exhales through his teeth and glances once toward the sideboard. "Corbin Moss. Out of Harwick's west lanes. Gods keep us, I didn't know the man who bought it was the one who sewed it. I drew it from the store at Carrowmark when mine ripped on border stone."
-> adc_uc_corbin_truth

# adc_uc_corbin_cider_pass
set met_corbin_moss
You catch the innkeeper's eye, slide a copper bit across the plank, and set a fresh mug of hard orchard cider in front of him. "Drink up. Nobody's blaming you for a dead man's coat. Just give me your name and tell me where you got it."

He takes a long swallow, wipes his mouth with the back of his sleeve, and lets out a ragged breath. "Corbin Moss. Served out of Harwick. If I'd known the man at that store sewed it himself, I'd have walked straight past the yard."
-> adc_uc_corbin_truth

# adc_uc_corbin_intim_pass
set met_corbin_moss
You peel back one corner of the sacking so the pale orange rust ring on the inside cuff shows plainly, then go utterly still, holding his gaze without blinking. "No blood, badge picked off, shackle rust on both wrists. Give me your name and the truth, or I take this straight to the reeve."
? boon_thaumaturgy: Your voice drops into a heavy, resonant rumble that makes the pewter mug between you vibrate against the wood.

The man flinches back against the bench rail and lifts both hands. "Easy. Keep it down. Corbin Moss, Harwick levy. I didn't touch your boy, I swear it. I only drew the coat from Carrowmark's surplus bin after."
-> adc_uc_corbin_truth

# adc_uc_corbin_insight_pass
set met_corbin_moss
Your eyes drop past the sacking to the Carrowmark quartermaster's iron stamp burned into his own pack strap, and you catch the tight flinch at the corner of his mouth the instant you mentioned border watch.

"You were in his rotation," you say quietly. "You knew what those rust marks were, and you keep watching the door like someone on this road scares you more than I do."

He stares at the table for two long seconds, then gives a bitter, tired laugh. "Sharp eyes. Corbin Moss. And you're right about who scares me."
-> adc_uc_corbin_truth

# adc_uc_corbin_charm
set met_corbin_moss
set adc_uc_corbin_charmed
You murmur the quiet cadence of Charm Person beneath the taproom noise and lean in with an easy, steady gaze. "Relax, friend. You've marched a long way and nobody here wants your hide. Tell me your name and what happened to the boy who wore this coat."

The tightness leaves his jaw almost at once. He nods, blinking as though talking to an old messmate. "Corbin Moss, out of Harwick. I shouldn't talk about Carrowmark business on the road, not with the sergeant riding south today. Still, you've got an honest face."
-> adc_uc_corbin_truth

# adc_uc_corbin_truth
set adc_uc_knows_hanging
set knows_pryce_name
Corbin leans forward over his empty bowl, voice barely above a whisper.

"Toby Barker didn't die fighting Baron Karr's riders. Sergeant Halden Pryce ran our duty rotations up at Iron Gap. All through the cold weather, Pryce kept Carrowmark's own garrison behind the gate and threw us Harwick levy lads onto double night shifts out in the fog. Two boys took bolts in the dark. By the third week, Toby broke."

He swallows hard. "One freezing night he stripped his Thorne coat off so nobody would spot his colors, dropped his spear, and tried to run south for home. Pryce's patrol caught him two miles down the pass before dawn. Under Crown law, desertion on border watch gets the rope. They hanged him in the yard before noon."

"And the three-line note Carrowmark sent his mother?" you ask.

"Pryce wrote it himself," Corbin says grimly. "Sent Toby's knife home and marked him 'lost on border watch, kit unrecovered.' Told us it spared the boy's mother the shame of a deserter's rope and saved Thorne Hall a scandal. Really, it saved Pryce's own neck. If Harwick saw why a Thorne soldier snapped, people would ask why Harwick boys pulled three ridge shifts for every one Carrowmark's own men pulled."

Corbin glances uneasily toward the front window. "Pryce dropped my squad off at Harwick yesterday. Now he's riding down to Dennholt with two men to turn in the garrison roll. They'll stop a mile south of here before dark. Every double watch he threw us on is in that book, right next to a scratched-out line for Toby."

Corbin hoists his pack, eyes darting to the door. "That's every word I know. I'm taking the orchard path around the bend before Pryce spots me talking to anybody here."
? adc_uc_corbin_charmed: [b](Charm Person will wear off in an hour, and Corbin will leave the village fast once he realizes what he told you.)[/b]

=== Step back out onto Addercombe's lane...
-> adc_uc_prep_hub

# adc_uc_corbin_fail
set adc_uc_pryce_alert
You push too hard, too loud. Nearby benches go quiet for half a beat, and the soldier's eyes snap sharp and frightened.

"I bought that coat fair, and I don't owe you a damn thing," he snaps, shoving his stool back so hard it scrapes loud over the flagstones.

Before you can catch his sleeve without starting a brawl in the taproom, he swings his pack over one shoulder, pushes straight through the front door, and breaks into a brisk trot south down the Dennholt road. Through the window you hear him mutter to himself about finding his sergeant's camp before dark.

*(You know his sergeant is camped south along the Dennholt road, but the soldier is heading straight there to warn him.)* [b][Sergeant Forewarned: Camp on High Alert][/b]

=== Step out onto Addercombe's lane...
-> adc_uc_prep_hub

# adc_uc_prep_hub
[b]◈ ADDERCOMBE[/b]

? weather_wet: Steady rain darkens the lane ruts and slides off the eaves along the muster yard wall.
? not weather_wet: Daylight holds along Addercombe's lower lane. South of the bend, the narrow road climbs away toward Dennholt.

? adc_uc_knows_hanging: Sergeant Halden Pryce is camped a mile south on the Dennholt track with Carrowmark's rotation roll. You have a few minutes to check in around Addercombe before heading south, or you can walk straight down the track now.
? not adc_uc_knows_hanging: The soldier who sold Toby's coat bolted south down the Dennholt track toward his sergeant's camp. You can ask a quick question in the village before following, or head straight south now.
? hall_closed: Uphill from the bend, the heavy timber doors of The Reeve's Hall stand closed.

- once if not hall_closed and met_marion: Check Carrowmark's note with Marion Cole. [~10 min] -> adc_uc_lead_marion
- once if not hall_closed and not met_marion: Check Carrowmark's note with the reeve. [~10 min] -> adc_uc_lead_marion
- once if met_mabel: Ask Mabel Pryor about riders on the Dennholt road. [~5 min] -> adc_uc_lead_mabel
- once if not met_mabel: Ask the innkeeper about riders on the road. [~5 min] -> adc_uc_lead_mabel
- Follow the Dennholt road a mile south to the camp. [~20 min] -> adc_uc_camp

# adc_uc_lead_marion
[b]◈ THE REEVE'S HALL[/b]
set adc_uc_prep_marion
set knows_pryce_name

? not met_marion: A composed human woman in her late forties sits behind the nearer trestle table, silver-threaded dark hair pinned in a knot. "Marion Cole, reeve of Addercombe," she says calmly as you give your name. "What brings you in?"
? met_marion: Marion Cole sets her quill beside her inkpot as you step up to the trestle table.
set met_marion

"Rafe asked me to look into a piece of Toby Barker's old gear that turned up today," you tell her quietly. "Can I see the copy of the note Carrowmark sent back?"

Marion's grey eyes narrow a fraction, though she does not waste words. She unlocks the iron-bound oak chest beside her chair and lays a creased slip of paper across the planks.

Three clipped lines in stiff iron ink: *Toby Barker, Harwick levy, fell on border watch at Iron Gap. Kit unrecovered. Signed, Sgt. H. Pryce.*

"Not a copper of his four months' owed garrison pay came with it," Marion says evenly. "If you find Sergeant Pryce on this road, ${name}, ask him why Carrowmark kept a dead boy's wages." [b](Advantage on pressing Sergeant Pryce about his paperwork)[/b]

=== Head back to Addercombe's lane...
-> adc_uc_prep_hub

# adc_uc_lead_mabel
[b]◈ THE OLD STIRRUP[/b]
set adc_uc_prep_mabel

? not met_mabel: A wiry woman in her early fifties with silver-streaked brown hair under a linen cap looks up from behind the sideboard. "Mabel Pryor," she says briskly as you give your name. "What can I pour you?"
? met_mabel: Mabel Pryor pauses from wiping a pewter mug behind the sideboard as you lean on the wood.
set met_mabel

"Did any riders in Gault blue come past the bend earlier?" you ask quietly.

Mabel lowers her voice a notch. "Three of them, an hour back, leading a grey mule. Carrowmark mud on their boots. Heard one say they'd stop by the split pine a mile down the Dennholt road to rest the horses before the climb." [b](Advantage on scouting and slipping into the roadside camp)[/b]

=== Step back out onto the lane...
-> adc_uc_prep_hub

# adc_uc_camp
[b]◈ DENNHOLT ROAD: SPLIT PINE CAMP[/b]
set adc_uc_stage = 2

A mile south of Addercombe, the Dennholt road bends around a tall lightning-split pine perched above a dry gully. Twenty paces off the wheel ruts, three saddle horses and a grey pack mule stand tied to a low picket rope beneath the trees.

? weather_wet: Cold rain drums off a pitched oilcloth tarp stretched between two tree trunks, sheltering saddlebags and a sputtering low fire.
? not weather_wet: A small woodfire crackles beside a fallen log, sending thin grey smoke up through the branches.

Beside the log sits a thick-shouldered human man in his early forties wearing a weathered blue-and-gold House Gault surcoat over chainmail, his square jaw stubbled grey and a plain iron-hilted sword resting across his knees. A younger spearman sits opposite him chewing salt pork, while a bowman leans against the split trunk overlooking the road.

? adc_uc_pryce_alert: At the edge of the camp, the bowman stands upright with an arrow already laid across his bowstring, eyes sweeping the bend toward Addercombe. The sergeant's own hand rests near his belt. The runaway soldier reached them first.
? not adc_uc_pryce_alert: The bowman lounges against the bark with his bow slung loose over one shoulder, half watching the empty road.
? knows_pryce_name: Between the sergeant's saddle-roll and the tree trunk sits a thick leather dispatch satchel, its brass buckle unfastened. That is Sergeant Pryce.
? not knows_pryce_name: Between the sergeant's saddle-roll and the tree trunk sits a thick leather dispatch satchel, its brass buckle unfastened.

-> adc_uc_camp_menu

# adc_uc_camp_menu
- if not adc_uc_scouted: Scout the picket line and watch the bowman first. [~15 min] -> adc_uc_camp_scout
- Slip into the camp and lift the rotation roll. [No Fight] -> adc_uc_app_steal
- Walk into the clearing openly and speak with the sergeant. -> adc_uc_app_parley
- Move in to ambush them or force the issue with steel. -> adc_uc_app_force

# adc_uc_camp_scout
You stay low behind the pine bank above the bend, watching the picket line and the bowman's footing.

- if known_speak_with_animals: [Speak with Animals] Quietly question the picketed bay horse. -> adc_uc_scout_horse
- if known_minor_illusion: [Minor Illusion] Raise rustling steps uphill to draw the bowman. [DC 12] -> pass: adc_uc_scout_illusion_pass | fail: adc_uc_scout_fail
- Toss a loose stone down the gully to pull the bowman off post. [Stl / Surv DC 13] -> pass: adc_uc_scout_lure_pass | fail: adc_uc_scout_fail
- Pull back and pick your approach now. -> adc_uc_camp_menu

# adc_uc_scout_horse
set adc_uc_scouted
set adc_uc_horse_tip
? swa_active: The spell is still on you from earlier. You slip along the edge of the trees until you stand two paces downwind of the sergeant's picketed bay gelding.
? not swa_active: You murmur the quiet words of Speak with Animals and slip along the treeline until you stand downwind of the sergeant's picketed bay gelding.

The bay flicks one ear toward you and huffs softly. *Heavy saddle man put his thick black-ink book inside the left leather bag under the oilcloth. Smells like cold tallow and iron. The bow-carrier walks behind the big tree to piss every time the kettle boils.*

You pat the bay's neck once and fade back behind the pine bank. [b](Horse Tip: Advantage on Stealth / Mage Hand to lift the roll)[/b]
-> adc_uc_camp_menu

# adc_uc_scout_illusion_pass
set adc_uc_scouted
set adc_uc_bowman_lured
You flick two fingers toward the brush thirty paces uphill behind the camp. Crisp twigs snap under heavy, unseen boots, followed by a muffled swear. The bowman pushes off the split pine, signals the sergeant with two fingers, and slips uphill into the pines to check the ridge, leaving only the sergeant and the spearman by the fire. [b](Bowman Drawn Off: 2 Enemies Only if Combat Starts)[/b]
-> adc_uc_camp_menu

# adc_uc_scout_lure_pass
set adc_uc_scouted
set adc_uc_bowman_lured
You wait for a gust off the ridge and send a flat shale stone skittering cleanly down the far gully, just like a deer or a clumsy scout slipping on wet rock. The bowman frowns, shoulders his bow, and climbs down into the brush to check the slope, leaving the sergeant and the spearman alone beside the log. [b](Bowman Drawn Off: 2 Enemies Only if Combat Starts)[/b]
-> adc_uc_camp_menu

# adc_uc_scout_fail
set adc_uc_scouted
set adc_uc_pryce_alert
Your foot shifts on loose ridge shale, sending a sharp clatter rolling right toward the picket line. The horses jerk against their rope, and the bowman swings round at once with an arrow nocked.

"Somebody's up in the pines, Sergeant!" he calls sharply. [b](Camp Alerted: Disadvantage on Stealth and Bluff)[/b]
-> adc_uc_camp_menu

# adc_uc_app_steal
From the shadow of the uphill pines, the unbuckled leather satchel sits barely twelve paces from the brush line beside the sergeant's saddle-roll.

- Creep past the horses and pull the rotation roll free. [Stl / SoH DC 13] -> pass: adc_uc_steal_pass | fail: adc_uc_steal_fail
- if known_mage_hand: [Mage Hand] Lift the roll out of the bag from behind the pines. -> adc_uc_steal_mage_hand
- if known_disguise_self: [Disguise Self] Walk in as a Harwick courier and swap the bag. [Dec DC 12] -> pass: adc_uc_steal_disguise_pass | fail: adc_uc_steal_fail
- Pull back and choose another approach. -> adc_uc_camp_menu

# adc_uc_steal_pass
set adc_uc_has_roster
You time your steps to the clink of the kettle and the restless stomp of the picketed bay, sliding behind the tree trunk like a shadow. One careful tug lifts the leather-bound rotation book clear of the oilcloth satchel. You slip two loose pages from the rear fold, tuck the roll under your arm, and melt back uphill into the pines without a single head turning.
-> adc_uc_read_roll

# adc_uc_steal_mage_hand
set adc_uc_has_roster
Staying crouched behind the dark pine trunk, you trace a quiet gesture and send a translucent hand gliding low across the needles. Spectral fingers slip under the unbuckled leather flap, ease the bound rotation roll clear of the oilcloth without scraping a single buckle, and float it straight back into your waiting palm. Neither soldier by the fire looks up.
-> adc_uc_read_roll

# adc_uc_steal_disguise_pass
set adc_uc_has_roster
With a murmured verse, your face and clothes blur into the dusty red-and-silver wool of a Harwick Castle rider. You stride casually down into the clearing waving a folded scrap of paper. "Harwick Castle sent me down for the levy sheet before you reach Dennholt," you call smoothly.

The sergeant frowns, checking the road behind you, then grunts and waves a hand toward the saddlebag while telling the spearman to pour tea. Ten seconds later you walk back around the pine bend with the rotation roll tucked cleanly under your arm before anyone thinks to ask for a counter-slip.
-> adc_uc_read_roll

# adc_uc_read_roll
set met_halden_pryce
set knows_pryce_name
set adc_uc_knows_hanging
A hundred paces back up the ridge track, out of sight of the camp, you open the leather rotation roll.

Every page is signed in the same blunt hand: *Sgt. Halden Pryce, Carrowmark.* The winter and early-spring shift counts leap straight off the paper: Harwick levy soldiers stood three freezing border watches for every one shift pulled by Carrowmark's own garrison. Halfway down the back sheet sits a line scored through twice in darker ink, still legible in the slant of light:

*Barker, T. (Thorne levy) - deserted post, Iron Gap. Hanged in yard. Pay forfeit. Logged border casualty per S.H.P.*

You fold the shift pages and the scratched sheet cleanly inside the wrapped gambeson and head back toward Addercombe.

=== Walk back to Addercombe...
-> adc_uc_return

# adc_uc_steal_fail
set met_halden_pryce
set knows_pryce_name
A dry pine branch snaps clean underfoot two paces from the saddlebag. The picketed bay throws its head up with a sharp snort, and the sergeant pivots off the log at once, iron clearing leather with practiced speed.

"Hands where I can see them!" he barks, stepping between you and his pack while his escort closes in. "Sergeant Halden Pryce, Carrowmark watch. That's a Thorne coat under your arm, and you're sniffing round Crown dispatches. Drop that bundle and start walking back to Addercombe, or we finish this on the gravel."

- Draw your ${weapon_prose} and fight your way to the roll. [Enemy Advantage] -> adc_uc_steal_fight
- Drop the wrapped coat, raise your hands, and back off the road. -> adc_uc_end_lost

# adc_uc_steal_fight
set enemy_adv
-> adc_uc_fight

# adc_uc_app_parley
set met_halden_pryce
set knows_pryce_name
set adc_uc_knows_hanging
You step down out of the pines in plain sight with your hands clear of your ${weapon_prose}. The spearman half rises, and the sergeant holds up two fingers to keep him seated while studying you with steady, weathered eyes.

"Far from the road for a stroll," the sergeant says evenly. "Sergeant Halden Pryce, Carrowmark garrison. State your business."

You unwrap the coarse sacking enough to show the studded gambeson's uncut chest, the unpicked white-thorn threads, and the orange shackle rust lining both cuffs.

? adc_uc_prep_marion: "Toby Barker's coat," you say plainly. "No blade tear, no blood, iron-cuff marks on both wrists. And Marion Cole's copy of your three-line note says he fell on border watch with his kit unrecovered and four months' pay missing."
? not adc_uc_prep_marion: "Toby Barker's coat," you say plainly. "Addercombe's quartermaster stitched that left armpit himself. No blade tear, no blood, iron-cuff marks on both wrists. That doesn't match a three-line border-watch death note."

? adc_uc_pryce_alert: Pryce's mouth tightens by a fraction. "Corbin told me somebody in Addercombe had sharp eyes. Sit down before my men get nervous."
? not adc_uc_pryce_alert: Pryce looks at the cuffs for three quiet heartbeats. He does not flinch or lie.

"Sit down, then," Pryce says flatly, gesturing his spearman back a pace toward the horses. "I'll give you the truth once, because you've already got half of it in your hands. Toby Barker broke on ridge watch, stripped his colors, and ran. My patrol dragged him back in chains. Under Crown law, a deserter gets the yard rope and his family gets nothing."

"And the three-line note saying he died on watch?" you ask.

"My signature, my call," Pryce answers without apology. "Send a hanging notice to Addercombe and his mother loses what little comfort she has, Sir Gervase loses face in Harwick, and the levy stops trusting us. Nobody wins if you drag a dead boy's shame through the village. Least of all me, if Harwick reads my watch sheets."

He reaches inside his belt pouch and sets six bright silver marks on the fallen log between you.

"Six silver marks out of my own pay," Pryce says calmly. "Toss that coat into my fire right now, tell whoever sent you it was a Harwick mix-up, and walk away clean. Everybody sleeps better tonight."

-> adc_uc_parley_menu

# adc_uc_parley_menu
- Demand the watch-shift pages and leave Toby's hanging out of it. [Pers / Ins / Intim DC 14] -> pass: adc_uc_parley_press_pass | fail: adc_uc_parley_press_fail
- Take Pryce's six silver marks and toss the coat into his fire. [6 Silver Marks] -> adc_uc_end_hush
- Tell him his hush silver isn't enough and ready your ${weapon_prose}. -> adc_uc_parley_draw

# adc_uc_parley_press_pass
set adc_uc_has_roster
? adc_uc_prep_marion: "Your name is on that note, Sergeant," you say evenly. "You left a dead boy's pay off the books and ran Harwick's men ragged until one broke. Give me the watch-shift pages for Addercombe. Leave Toby's hanging out of it, and nobody bleeds on this road."
? not adc_uc_prep_marion: "You hid the rope to save your own stripes as much as his mother," you say evenly. "Give me the watch-shift pages so Addercombe can push Harwick for fair rotations. Leave Toby buried, and you ride on to Dennholt in one piece."
? boon_thaumaturgy: Your voice carries a hard, iron ring that stills the horses on the picket line.

Pryce stares at you across the smoke for five slow seconds, weighing a noisy brawl on the Dennholt road against a formal complaint over harsh watch duty. At last he swears softly, reaches into the leather satchel, slices two shift-count sheets cleanly from the binding with his knife, and holds them out.

"Harsh watches get me a dressing-down at Carrowmark, not a noose," Pryce says coldly. "Take them. Burn that coat when you get back, and keep the lad's name off the tongue of every gossip in Addercombe."

=== Walk back to Addercombe...
-> adc_uc_return

# adc_uc_parley_press_fail
Pryce sweeps the six silver marks into his palm and stands up slowly, resting one hand on his belt. "I made you a fair offer. You don't walk out of my camp with Crown papers. Take the six marks and burn the coat, or walk back to Addercombe empty-handed. Touch my satchel and you'll regret it."

- Accept the six silver marks and toss the coat into his fire. [6 Silver Marks] -> adc_uc_end_hush
- Stand your ground and ready your ${weapon_prose}. -> adc_uc_parley_draw
- Leave the camp empty-handed and return to Addercombe. -> adc_uc_end_lost

# adc_uc_parley_draw
You stand up clear of the fallen log, your ${weapon_prose} ready. Pryce's jaw hardens and he signals his escort forward. "Suit yourself. Take him down."

=== Face Pryce and his men...
-> adc_uc_fight

# adc_uc_app_force
From the uphill pine bank, the camp lies open twenty paces below you.

- Wait for an opening and strike the sergeant first. [Stl / Per DC 13] -> pass: adc_uc_ambush_pass | fail: adc_uc_ambush_fail
- Step straight into the clearing and confront them with steel. -> adc_uc_direct_fight
- Decide this isn't worth fighting Gault soldiers and head back. -> adc_uc_end_lost
- Pull back and choose another approach. -> adc_uc_camp_menu

# adc_uc_ambush_pass
set adc_uc_ambush_edge
set met_halden_pryce
set knows_pryce_name
You hold motionless behind the split pine until the sergeant bends over his open satchel, then loose your opening strike before either escort soldier can turn. Your blow catches him hard across the shoulder, knocking him stumbling back against the log as he yells for his men. [b](Sergeant Halden Pryce starts wounded: 18 / 24 HP, clean initiative)[/b]

=== Fight Pryce's camp...
-> adc_uc_fight

# adc_uc_ambush_fail
set enemy_adv
set met_halden_pryce
set knows_pryce_name
Loose gravel rolls under your foot as you break cover. The sergeant snaps his head up at once and barks an order, his escort closing ranks before you can set your feet. [b](Combat begins with Enemy Advantage)[/b]

=== Defend yourself...
-> adc_uc_fight

# adc_uc_direct_fight
set met_halden_pryce
set knows_pryce_name
You step straight down the bank into the clearing with your ${weapon_prose} ready. The sergeant rises from the log, eyes cold as flint, and signals his escort forward.

=== Fight Pryce's camp...
-> adc_uc_fight

# adc_uc_fight
[b]◈ ROADSIDE FIGHT · SPLIT PINE CAMP[/b]

*(Live combat runs via `fight_library`, `combat_player_can_die true`, `combat_open_sky true`, `combat_leader_slot 1`, `combat_nonlethal_slot 1`.)*

? weather_wet: **Weather:** Open sky in rain (everyone starts Wet; no campfire hazard tile).
? not weather_wet: **Weather:** Open sky, dry air (live Fire tile at pos 5, Cover pine log at pos 4).
? adc_uc_ambush_edge: **Slot 1 (Leader, Yields at 0 HP):** Sergeant Halden Pryce (18/24 HP, AC 14, +4 atk, r1).
? not adc_uc_ambush_edge: **Slot 1 (Leader, Yields at 0 HP):** Sergeant Halden Pryce (24 HP, AC 14, +4 atk, r1).
? adc_uc_bowman_lured: **Escort:** 1 Carrowmark Spearman (15 HP, AC 13, +3 atk, r1). Bowman was lured away.
? not adc_uc_bowman_lured: **Escort:** 1 Carrowmark Spearman (15 HP, AC 13, r1) + 1 Carrowmark Bowman (12 HP, AC 12, r2).
? enemy_adv: **Initiative:** Camp strikes first (Enemy Advantage).

Pick the fight outcome to test:

- Victory: Sergeant Pryce yields, escort soldiers survive -> adc_uc_fight_clean
- Victory: Sergeant Pryce yields, an escort soldier died -> adc_uc_fight_blood
- Break off and flee back up the Addercombe track -> adc_uc_fight_fled

# adc_uc_fight_clean
set adc_uc_has_roster
set adc_uc_knows_hanging
Sergeant Halden Pryce drops onto one knee beside the pine log, gasping with blood split across his lip, and throws one palm open. "Enough! Hold your iron! Both of you, stand down!"

His escort lowers their weapons fast, eyeing you warily while backing toward the horses. Pryce reaches into his unbuckled satchel with a bruised hand and tosses the leather-bound rotation roll onto the needles at your feet.

"Take the damn book," Pryce rasps. "Toby ran from watch and took the rope. I hid it for his mother's sake and my own. Neither of us is running to Dennholt over a roadside fight."

You pick up the rotation roll, confirm the lopsided shift counts and the scratched-out hanging entry inside, and back smoothly up the pine track.

=== Walk back to Addercombe...
-> adc_uc_return

# adc_uc_fight_blood
set adc_uc_has_roster
set adc_uc_knows_hanging
set adc_uc_blood_spilled
Sergeant Halden Pryce hits the gravel on one knee, clutching his ribs and spitting blood, while one of his uniformed escort lies motionless beside the pine log in torn Gault blue.

"Gods damn you," Pryce wheezes, tossing his weapon aside as his pale eyes flick to his fallen soldier. "You killed a Crown man on the Countess's road over a deserter's coat. Take the bloody book and get out of my sight before I bleed out here."

You pull the leather rotation roll from his satchel and confirm the shift counts and the scratched-over hanging line inside: *Barker, T. - deserted post, Iron Gap. Hanged in yard.* Carrying that paper back into Addercombe with Gault blood on the track changes what anyone in the village can safely do with it.

=== Walk back to Addercombe...
-> adc_uc_return

# adc_uc_fight_fled
You break back into the uphill pines and run north along the Dennholt road as arrows clip the branches behind you. By the time you catch your breath above Addercombe's orchard fence, hooves drum south down the lane. Pryce has broken camp and ridden on toward Dennholt with the rotation roll intact.

=== Return to Addercombe...
-> adc_uc_end_lost

# adc_uc_return
set adc_uc_stage = 3
? late_return: [b]◈ THE OLD STIRRUP[/b]
? not late_return: [b]◈ THE OLD LEVY STORE[/b]

? late_return: Dusk has settled into night by the time you reach the village, and the levy store doors stand bolted. Inside The Old Stirrup, Rafe Sutton sits waiting at the quietest corner table with his stiff knee stretched out and a cold mug of cider untouched in front of him.
? not late_return: Daylight still holds over the muster yard when you step back through the open doors of The Old Levy Store. Rafe Sutton sets his awl down at once and looks straight at the papers tucked under your arm.

You set the wrapped gambeson and Sergeant Pryce's watch-shift pages across the wood and lay out what you found: the lopsided Harwick border shifts, the night Toby Barker snapped and tried to run home, the yard rope at Carrowmark, and the three-line note Pryce signed to bury both the hanging and his own shift sheets.

Rafe sits utterly still for a long minute, staring down at the double-stitched armpit patch he sewed with his own hands.

? adc_uc_blood_spilled and met_marion: His jaw tightens when you tell him a uniformed Gault soldier died at the split pine. "Bloody hell, ${name}," he mutters low. "Marion can't wave that book in Harwick's face if Dennholt's riders start asking who killed a Carrowmark man a mile off our lane. Still, you brought me the truth."
? adc_uc_blood_spilled and not met_marion: His jaw tightens when you tell him a uniformed Gault soldier died at the split pine. "Bloody hell, ${name}," he mutters low. "The reeve can't wave that book in Harwick's face if Dennholt's riders start asking who killed a Carrowmark man a mile off our lane. Still, you brought me the truth."

? met_marion: "Your call, ${name}," Rafe says quietly, resting a hand on the pages. "We burn this coat in my stove and give Marion only the watch sheets so Edith keeps her peace. Or we lay the whole mess out in The Reeve's Hall, rope and all."
? not met_marion: "Your call, ${name}," Rafe says quietly, resting a hand on the pages. "We burn this coat in my stove and give the reeve only the watch sheets so Edith keeps her peace. Or we lay the whole mess out in The Reeve's Hall, rope and all."

- Burn the coat, keep Toby's shame buried, and give the reeve the watch sheets. -> adc_uc_end_quiet
- Lay the whole truth out publicly, hanging and all. -> adc_uc_end_exposed

# adc_uc_end_quiet
set adc_uc_ending = quiet_roster
set adc_uc_has_coat = false
set adc_uc_stage = 5
set adc_uc_finished

"Edith Barker already lost her son," you say quietly, pushing the watch sheets toward Rafe. "Telling her he died on a rope won't bring him back, and it hands Thorne Hall an easy excuse to ignore how Harwick's boys are treated up at Iron Gap. Give the reeve the rosters and burn the coat."

Rafe lets out a slow breath and nods once, real respect warming his gruff eyes. "A soldier's answer, ${name}. Right by the living, and right by the dead."

? met_marion: He tucks the pages cleanly into his leather apron pocket for Marion Cole's oak chest, rolls Toby's uncut gambeson tight for the iron stove, and counts four bright silver marks out of his dented tin box into your palm.
? not met_marion: He tucks the pages cleanly into his leather apron pocket for the reeve's oak chest, rolls Toby's uncut gambeson tight for the iron stove, and counts four bright silver marks out of his dented tin box into your palm.
? adc_uc_blood_spilled and met_marion: "Marion will have to use those counts quietly with the road blood on them," he adds softly, "but it'll still keep the next Addercombe boy off double winter watch."
? adc_uc_blood_spilled and not met_marion: "The reeve will have to use those counts quietly with the road blood on them," he adds softly, "but it'll still keep the next Addercombe boy off double winter watch."

[b][Reward: 4 Silver Marks | +1 Heroic Inspiration | Quest Completed][/b]

- Replay draft from start. -> start

# adc_uc_end_exposed
set adc_uc_ending = exposed_all
set adc_uc_has_coat = false
set adc_uc_stage = 5
set adc_uc_finished

"Lies got Toby hanged in a closed yard," you say flatly. "If this village is going to fight Harwick over what a muster costs, people ought to know the whole price, not the tidy version Sergeant Pryce wrote for them."

Rafe's face goes hard as weathered oak, though he does not argue. "Your call, ${name}. You earned the silver, so you get the say."

? met_marion: By morning, the truth has run down the lower lane from The Reeve's Hall. Edith Barker hooks her cottage shutters tight from the inside and stops coming to the stone well. Up on the ridge, Thorne Hall's pride takes a quiet, stinging blow, and Marion Cole draws a clean ink line through Toby Barker's name at the top of her muster sheet before locking Pryce's shift pages inside her oak chest.
? not met_marion: By morning, the truth has run down the lower lane from The Reeve's Hall. Edith Barker hooks her cottage shutters tight from the inside and stops coming to the stone well. Up on the ridge, Thorne Hall's pride takes a quiet, stinging blow, and the reeve draws a clean ink line through Toby Barker's name at the top of her muster sheet before locking Pryce's shift pages inside her oak chest.
? adc_uc_blood_spilled and met_marion: With Gault blood spilled on the Dennholt track, Marion can only hold the watch rolls in reserve rather than sending them straight to Harwick Castle.
? adc_uc_blood_spilled and not met_marion: With Gault blood spilled on the Dennholt track, the reeve can only hold the watch rolls in reserve rather than sending them straight to Harwick Castle.

Rafe counts four silver marks onto the wood without smiling. "Done and paid, ${name}."

[b][Reward: 4 Silver Marks | Quest Completed][/b]

- Replay draft from start. -> start

# adc_uc_end_hush
set adc_uc_ending = hush_silver
set adc_uc_has_coat = false
set adc_uc_stage = 5
set adc_uc_finished

You weigh the six bright silver marks on the pine log against what dragging a dead deserter's name through Addercombe would buy anyone, then step forward and drop the wrapped gambeson straight onto the heart of Pryce's coals. Thick wool smolders, then catches with a sharp hiss of tallow grease.

Sergeant Halden Pryce watches until the stitched armpit patch blackens to ash, then pushes the six silver marks cleanly across the log. "Smart man. Ride easy."

? late_return: Back in Addercombe after dark, you find Rafe Sutton waiting at a back corner table in The Old Stirrup. You tell him smoothly that the coat turned out to be a Harwick mix-up from another village, and the soldier had already walked on toward Dennholt.
? not late_return: Back at The Old Levy Store, you lay your empty hands on the plank counter and tell Rafe smoothly that the coat turned out to be a Harwick mix-up from another village, and the soldier had already walked on toward Dennholt.

Rafe studies your eyes for two quiet seconds, then wipes his chalk slate clean with his sleeve. "A mix-up," he repeats flatly. "Thanks for the walk, ${name}." He turns straight back to his stitching racks without offering a copper.

[b][Reward: 6 Silver Marks (from Pryce) | Quest Completed][/b]

- Replay draft from start. -> start

# adc_uc_end_lost
set adc_uc_ending = lost
set adc_uc_has_coat = false
set adc_uc_stage = 5
set adc_uc_finished

? late_return: Back in Addercombe after dark, you find Rafe Sutton sitting alone at a corner table in The Old Stirrup. You tell him plainly that the Carrowmark sergeant broke camp and rode south toward Dennholt before you could pull anything solid out of his pack.
? not late_return: Back at The Old Levy Store, you return to the plank counter empty-handed and tell Rafe plainly that the Carrowmark sergeant rode south toward Dennholt before you could pull anything solid out of his pack.

Rafe lets out a heavy grunt, shoves his awl back into its leather loop, and stares out at the empty cobbles. "Then all we've got is a bad guess and a coat nobody else would swear to. Forget I asked, ${name}. I'll burn the wool myself and leave the Barker house in peace."

[b][Outcome: Trail Lost | 0 Coin][/b]

- Replay draft from start. -> start