# Hold the Fold · Playable Draft (Final)

Play this draft from the Story Boards server (`/draft?file=drafts/hold_the_fold.md`). Toggle `known_mending`, `known_speak_with_animals`, `swa_active`, `known_control_flames`, `known_minor_illusion`, `boon_thaumaturgy`, `weather_wet`, `met_cb_head`, `hall_closed`, or `cb_bw_asked_bell` in the side panel to test builds, knowledge states, and weather.

```play
let name = Rowan
let weapon_prose = longsword
let stand_ins = hall_closed, swa_active, boon_thaumaturgy
let ending_ignores = cb_hf_alpha_wounded, cb_hf_boys_steady, cb_hf_declined, cb_hf_lyle_alive, cb_hf_nolan_alive, enemy_adv

# start
[b]◈ HOLD THE FOLD · PLAY DRAFT[/b]

Level 2+ quest in Caldby (fires on a later return day once `cb_hf_ready` is true). Pick how you want to start:

- Start at The Bellwether (Dry day, haven't met village head) -> cb_hf_bellwether_entry
- Start at The Bellwether (Rainy day) -> start_wet
- Start at The Bellwether (Already met Colm Wetherby) -> start_met_colm
- Hear Colm Wetherby's breadcrumb at The Gathering Hall first -> cb_hf_colm_crumb

# start_wet
set weather_wet
-> cb_hf_bellwether_entry

# start_met_colm
set met_cb_head
-> cb_hf_bellwether_entry

# cb_hf_colm_crumb
[b]◈ THE GATHERING HALL[/b]
set met_cb_head

Colm Wetherby looks up from the charcoal pasture chart pinned to the post behind his table and taps a corner mark on the west slope.

"Before you head back out, ${name}," he says, resting a thick hand on his open record book. "Grey wolves out of the Azure Lake woods hit Ewan Hurst's west fold twice this week. Four ewes gone already. Ewan took a mule kick to the knee last month and cannot climb the hill, and his two boys are too stubborn to sit indoors. If you've got spare time before dusk, they're sitting in the back of The Bellwether arguing over it right now."

=== Walk over to The Bellwether...
-> cb_hf_bellwether_entry

# cb_hf_bellwether_entry
[b]◈ THE BELLWETHER[/b]

? weather_wet: Rain ticks steadily against the leaded panes, and damp wool steams along the benches near the hearth.
? not weather_wet: Crisp daylight pours through the leaded casements over the worn flagstones and hanging mutton cauldron.

At the back plank table farthest from the hearth, an older shepherd sits stiffly with a splinted left leg stretched into the aisle. Across from him sit two flushed young men: the broader one works a whetstone down the iron point of an ash spear, while the younger knots a fresh leather pouch onto a braided sling.

"I told you both no," the older man says low, knuckles white on his oak stick. "Not after what they took on Tideday."

"And I told you we're not letting them bleed the fold dry while we sit here drinking," the elder boy snaps back, barely lowering his voice.

- Walk over to the back table. -> cb_hf_meet_hursts
- Leave them to their argument. -> cb_hf_leave_hook

# cb_hf_leave_hook
You step back toward the sideboard and leave the three of them to their quarrel. They stay hunched over the back table while daylight holds.

- Return to draft start. -> start

# cb_hf_meet_hursts
set met_ewan_hurst
set met_nolan_hurst
set met_lyle_hurst
You stop beside the plank bench. Up close, the older shepherd is a weathered man in his late fifties wearing a thick grey wool coat, his jaw set tight against the ache in his braced knee. The spearman is twenty or so, stocky with heavy dark brows and a stubbled chin; the slinger beside him looks barely seventeen, lean and freckled, eyeing your gear before he looks at your face.

"Sounds like you've got wolf trouble on the ridge," you say, resting a hand on the bench back. "If you're short on hands, I'm listening."

The stocky boy sets his whetstone down hard. "We don't need a hired nursemaid, Da."

"Shut your mouth, Nolan," the older man says without looking away from you. He blows out a slow breath and offers a calloused hand. "Ewan Hurst. That loud one is Nolan, and the quiet one is Lyle. What do folk call you?"

"${name}," you tell him, taking his hand.

"Well, ${name}, I won't dress it up," Ewan says bluntly. "Grey wolves out of the trees hit my west fold twice in four nights. Took four ewes. With my knee splinted like this I can't climb up there, and Harwick's levy pulled half the young shepherds off the ridge last month. These two mean to go up at sundown and hold the fence themselves."

Lyle shifts on the bench, glancing sideways at his brother. "Somebody has to, Da."

"I've got five silver marks pooled between myself and three neighbors," Ewan says, tapping a worn leather pouch inside his coat. "Go up to the west fold with them before dark. Hold the ewes through the night, and bring both my boys back alive. Five marks in your palm when you walk back through that door."

-> cb_hf_meet_menu

# cb_hf_meet_menu
- once: Ask why they don't drive the ewes into the village pens. -> cb_hf_ask_pens
- once: Ask how big a pack hit the fold. -> cb_hf_ask_wolves
- Take the job and head out tonight. [5 Silver Marks] -> cb_hf_accept
- Ask for a little time to get your gear together first. -> cb_hf_delay
- Turn it down and step away from the table. -> cb_hf_decline

# cb_hf_ask_pens
"There's a walled paddock right on the square," you say, thumbing toward the door. "Why leave the flock up against the trees at all?"

"Because there's sixty breeding ewes in that fold, ${name}, not six," Ewan says grimly. "Half of them belong to three neighbors whose own lads got called up by Harwick's levy to drive supply carts. Cram them into the muddy mule paddock and they'll break the rails or take hoof rot in three days. They have to hold the slope."

"And we can hold it," Nolan mutters, thumbing the edge of his spearhead.
-> cb_hf_meet_menu

# cb_hf_ask_wolves
"Four ewes in two nights is bold for ordinary hill wolves," you say, watching their faces. "How many came over the wall?"

"Two or three," Ewan says, frowning. "Hungry ones, testing a broken hurdle along the west side."

At the end of the bench, Nolan's jaw tightens a fraction and his eyes drop to the grain of the table. Lyle kicks his brother's boot once under the plank, quick and quiet, before either of them looks back up.
-> cb_hf_meet_menu

# cb_hf_delay
set cb_hf_declined
"Give me a little time to sort my gear first," you say, stepping back from the bench. "If I'm standing in the cold all night, I want a hot bowl in me and my pack ready."

Ewan nods once, practical as ever. "Fair enough, ${name}. We'll be right at this table while the light holds."

*(Returns you to open Caldby to shop, eat stew, or rest before committing.)*

- Come back to Ewan's table when ready. -> cb_hf_revisit
- Return to draft start. -> start

# cb_hf_decline
set cb_hf_declined
"Chasing wolves in the dark with two stubborn boys isn't my kind of night," you say, stepping back from the bench.

Ewan's shoulders sink half an inch, though he only gives a curt nod. "Fair enough. Nobody owes us a night in the cold."

"Told you we didn't need him," Nolan says tightly, picking his whetstone back up.

- Come back to their table later. -> cb_hf_revisit
- Return to draft start. -> start

# cb_hf_revisit
Ewan is still at the back table with his splinted leg propped out, watching the door while Nolan and Lyle pack dry bread and spare sling stones into an old canvas bag. When you walk over, Ewan lifts his chin.

"Ready to take the job, ${name}? Five silver marks still stands if you'll go up with them before dark."

- Take the job and head out tonight. [5 Silver Marks] -> cb_hf_accept
- Leave them to it. -> start

# cb_hf_accept
set cb_hf_stage = 1
"Five silver marks, payable when we get back," you say. "Tell your boys to listen when the sun goes down and I'll stand the wall with them."

Ewan lets out a breath he looks like he has been holding since morning. "Done. Nolan, Lyle, get up to the west fold and check the hurdles. ${name} will meet you up there before dusk."

Nolan shoulders his ash spear without a word and heads for the door, Lyle hurrying at his heels with his sling coiled around one fist. Ewan settles back onto the bench with a grimace, rubbing his splinted knee. "I'll be right here by Dagna's hearth till morning. Don't let Nolan charge out on his own."

=== Step out onto Caldby's square...
-> cb_hf_caldby_prep_hub

# cb_hf_caldby_prep_hub
[b]◈ CALDBY[/b]

? weather_wet: Rain streaks down off the mountain flanks over the sloped gravel square and darkens the stone walls climbing the west ridge.
? not weather_wet: Daylight sits clean over Caldby's gravel square. Up the western track, stone sheepfolds step toward the dark evergreen edge of the Azure Lake woods.

Nolan and Lyle have already started up toward the West Slope Fold. You have a few minutes to ask around Caldby before following them up the track, or you can head straight up now.
? hall_closed: Across the square, the heavy plank doors of The Gathering Hall stand shut.

- once if not hall_closed and met_cb_head: Speak with Colm Wetherby at The Gathering Hall. [~10 min] -> cb_hf_lead_colm
- once if not hall_closed and not met_cb_head: Speak with the village head at The Gathering Hall. [~10 min] -> cb_hf_lead_colm
- once if met_dagna: Ask Dagna Copperpot about the wolves at The Bellwether. [~5 min] -> cb_hf_lead_dagna
- once if not met_dagna: Ask Dagna about the wolves at The Bellwether. [~5 min] -> cb_hf_lead_dagna
- Follow the boys up to the West Slope Fold before dusk. [~10 min] -> cb_hf_fold_day
- Wait until dusk and climb straight up to the fold. -> cb_hf_dusk_pack

# cb_hf_lead_colm
[b]◈ THE GATHERING HALL[/b]
set cb_hf_prep_colm

? not met_cb_head: A stocky, broad man in his late fifties sits behind the front trestle table in a sheepskin waistcoat, a carved horn whistle hanging at his collar. "Colm Wetherby, village head," he says with a curt nod as you step up and give your name. "What brings you in?"
? met_cb_head: Colm Wetherby is behind the front trestle table checking flock marks against a notched stick. He sets his charcoal down and looks up as you approach.
set met_cb_head

"Ewan Hurst hired me to stand the west fold tonight," you tell him. "He left a few things out. What's really riding on that flock?"

Colm lets out a short breath through his nose. "More than Ewan's pride, ${name}. Three neighbor families folded their breeding ewes in with his when Harwick's levy called their sons up for cart duty. Worse, Ewan pledged this season's whole clip to a Harwick wool buyer to cover winter feed. If the wolves break that pen tonight, four families go short."

He taps a folded slip of paper tucked under a stone on his table. "And here's why Nolan is spoiling for a fight. Harwick's quartermaster put Nolan's name on the next levy roll because Ewan refused to hand over his best mule. The boy thinks if he kills the pack leader and proves the ridge falls apart without him, I can argue an exemption for him at Harwick. He's half right, and wholly stupid about how to stay alive long enough to see it."

"Anything up on that slope I can put to use?" you ask.

"Charcoal burners stacked dry pine brush just inside the trees west of the fold," Colm says. "Good resin in it. Burns hot and smokes thick." [b](Advantage on steadying Nolan & Lyle)[/b]

=== Head back to Caldby's square...
-> cb_hf_caldby_prep_hub

# cb_hf_lead_dagna
[b]◈ THE BELLWETHER[/b]
set cb_hf_prep_dagna

? not met_dagna: A stout, broad-shouldered dwarf woman with silver-and-charcoal braided hair is wiping pewter mugs behind the sideboard while Ewan sits quietly by the far bench nursing cold tea. "Dagna Copperpot," she says when you step up and give your name. You lean on the plank out of Ewan's earshot. "You've watched these hills long enough, Dagna. What actually turns Caldby's wolves?"
? met_dagna: Dagna Copperpot is wiping pewter mugs behind the sideboard while Ewan sits quietly by the far bench nursing cold tea. You lean on the plank out of Ewan's earshot. "You've watched these hills long enough, Dagna. What actually turns Caldby's wolves?"
set met_dagna

Dagna glances once toward Ewan's hunched back and lowers her voice. "No sheep of mine up there, ${name}, so take it for plain tavern talk. Ordinary hill wolves hate two things: stinging pine smoke in their noses and loud iron clatter echoing off stone. You don't always have to bleed them to break their nerve, long as they don't smell fresh carrion waiting for them."

She sets a mug down with a flat clink. "And watch young Lyle. The lad can knock a crow off a post with that sling when his feet are behind a stone wall. Out in open grass, he forgets to shoot and runs right after his brother."

=== Step back out onto the square...
-> cb_hf_caldby_prep_hub

# cb_hf_fold_day
[b]◈ THE WEST SLOPE FOLD[/b]

A narrow pasture track climbs ten minutes west of Caldby's square to a broad drystone sheepfold perched thirty paces from the black pine treeline of the Azure Lake woods. Inside, sixty speckled ewes crop short turf nervously, ears twitching toward the trees. Along the western perimeter, a section of woven hazel hurdles has been shoved inward, leaving a ragged gap wide enough for three wolves abreast. Behind the near stonework rises a low grassy bank overlooking the whole pen, and a gaunt grey herd dog strains quietly at a short chain beside the gate.

Nolan paces outside the broken hurdle, testing the grip of his ash spear, while Lyle sits perched on the near coping stones turning smooth river stones in his fingers.

"Came up early, did you?" Nolan calls over his shoulder, chin lifted. "Nothing's moving till the light drops."

*(Live scene cap: up to 2 daylight prep actions, or 1 hasty action if you committed at Dusk. All four are open here for draft testing.)*
-> cb_hf_fold_day_menu

# cb_hf_fold_day_menu
- once: Mend the broken west hurdle. [~20 min, Athl / Inv DC 12] -> pass: cb_hf_wall_pass | fail: cb_hf_wall_fail
- once if known_mending: [Mending] Knit the split hurdle rails back together. [~10 min] -> cb_hf_wall_mending
- once: Read the tracks around the west gap. [~20 min, Surv / Nat DC 12] -> pass: cb_hf_tracks_pass | fail: cb_hf_tracks_fail
- once if known_speak_with_animals: [Speak with Animals] Ask the herd dog what came out of the trees. -> cb_hf_tracks_swa
- once: Stack pine brush along the trees. [~20 min, Surv DC 13] -> pass: cb_hf_fire_pass | fail: cb_hf_fire_fail
- once: Talk sense into Nolan and Lyle. [~20 min, Pers / Intim DC 13] -> pass: cb_hf_boys_pass | fail: cb_hf_boys_fail
- Hold the wall and wait for dusk. -> cb_hf_dusk_pack

# cb_hf_wall_pass
set cb_hf_prep_wall
You haul two spare ash rails off the dry stack, wedge the loose fieldstones firm, and lash the sagging hazel hurdle tight until the wide breach narrows to a single choked gap one man can hold. Even Nolan stops pacing long enough to test the crossbar with his heel and give a grudging nod. [b](Beat 3 Chokepoint unlocked, aids Beat 2 deterrent)[/b]
-> cb_hf_fold_day_menu

# cb_hf_wall_mending
set cb_hf_prep_wall
You lay your palms over the splintered ash rails and trace the slow working of Mending along each crack. Split wood pulls shut grain by grain without a sound, leaving the hurdle tighter than the day it was cut, narrowed to one clean gap at the center. Lyle stares with wide eyes and mutters under his breath, while Nolan steps back half a pace and crosses his arms. [b](Beat 3 Chokepoint unlocked, aids Beat 2 deterrent)[/b]
-> cb_hf_fold_day_menu

# cb_hf_wall_fail
You brace your weight against the sagging hurdle to force a spare rail into place, and the dry ash snaps clean across with a loud crack. The ewes bolt to the far corner in a wave of bleating wool. Twenty minutes are gone, and the west gap stands just as wide as you found it.
-> cb_hf_fold_day_menu

# cb_hf_tracks_pass
set cb_hf_knows_bait
set cb_hf_prep_tracks
You crouch outside the broken hurdle and trace the muddy turf ten paces toward the pines. Half-buried under a kicked pile of ferns lie the chewed ribs and stained fleece of a stillborn lamb, dragged there with a hemp cord still knotted around one hock. Around the bones, deep pawprints twice the width of the others cut clean through the smaller tracks of three lean hill wolves.

You stand up holding the knotted hemp cord. "Four wolves, Nolan. One of them is huge, and it's not here by accident. You baited the gap."

Nolan's face goes dull red. He glances quickly toward the village below and drops his voice to a hiss. "Keep your voice down. Two nights ago I thought if I drew the big one close in the moonlight, I could put a spear through it and end it. It didn't come alone. Don't tell Da." [b](Bait secret uncovered: Adv on steadying Nolan, Adv on Ambush, lowers deterrent DC)[/b]
-> cb_hf_fold_day_menu

# cb_hf_tracks_swa
set cb_hf_knows_bait
set cb_hf_prep_tracks
? swa_active: The spell is still on you from earlier. You crouch beside the gaunt grey herd dog at the gate and meet its amber eyes.
? not swa_active: You murmur the quiet words of Speak with Animals and crouch beside the gaunt grey herd dog at the gate.

Its low whine resolves into sharp, anxious barks. *Loud boy dragged dead little sheep outside the wall two darks ago. Stupid smell. Brought the big grey leader with the torn ear and three lean shadows straight to our fence. They come back when the sun drops. Big one is not afraid of sticks.*

You stand up and look straight at Nolan by the gap. "Your dog tells a fuller story than you did. A dead lamb two nights ago, and a big scarred grey alpha with three lean wolves behind it."

Nolan's jaw drops, his face flushing dark red. "Bloody hell. Keep your voice down. I thought I could spear the leader myself and end it. Don't tell Da." [b](Bait secret uncovered: Adv on steadying Nolan, Adv on Ambush, lowers deterrent DC)[/b]
-> cb_hf_fold_day_menu

# cb_hf_tracks_fail
You sweep the turf outside the gap for twenty minutes, but sixty hooves have churned the wet grass into a soup of prints. You spot wolf tracks heading back into the pines, yet you cannot tell how many came over the wall or what drew them to this exact corner.
-> cb_hf_fold_day_menu

# cb_hf_fire_pass
set cb_hf_prep_fire
? weather_wet: The pine needles outside the wall are soaked through in this rain. An open ground fire won't live five minutes once the fight starts, so you drag resinous knots from the trees and pack two tight smudge bundles soaked in lamp oil under the dry lee of the wall, ready to belch blinding pine smoke across the gap at dusk. [b](Rain-adjusted: Beat 2 smoke deterrent edge, no open combat fire tile)[/b]
? not weather_wet: You haul armfuls of resinous pine brush from the charcoal edge and stack two tight fire piles flanking the west gap, tucked with dry kindling and ready to flare at a spark. [b](Beat 3 Fire terrain patch unlocked + Beat 2 deterrent edge)[/b]
-> cb_hf_fold_day_menu

# cb_hf_fire_fail
You gather brush from the timberline and try to bed down a pair of fire piles, but the green needles refuse to catch and collapse into a wet heap. Twenty minutes slip away with nothing left ready to burn.
-> cb_hf_fold_day_menu

# cb_hf_boys_pass
set cb_hf_boys_steady
? cb_hf_prep_colm: "Colm told me Harwick put your name on the next levy roll," you say quietly, stepping in beside Nolan. "Getting your throat torn open outside this wall won't keep you off a supply cart, and it leaves Lyle to carry you home."
? cb_hf_knows_bait: "You already brought a scarred alpha to your own doorstep with that lamb," you tell Nolan, keeping your voice low enough that Lyle barely catches it. "If you charge out there alone, you hand it two more meals."
? not cb_hf_prep_colm and not cb_hf_knows_bait: "Standing out in the open grass doesn't make you brave, Nolan," you say evenly. "It just puts a wolf at your back while your little brother jumps off the wall to save you."

Nolan's grip tightens on the ash shaft for three slow heartbeats. Beside him, Lyle quietly clears his throat. "He's right, Nolan. I can hit anything that crosses the gap from up on the bank."

Nolan exhales through his teeth and steps back behind the wall. "Fine. We hold the line beside you. Stay up on the bank, Lyle, and don't come down." [b](Nolan holds range 1 behind wall; Lyle starts at range 2 on High Ground)[/b]
-> cb_hf_fold_day_menu

# cb_hf_boys_fail
"Listen to me," you say, stepping toward the gap. "Stay behind the wall when they come and let me take the first rush."

Nolan's chin comes up hard, his pride stung raw. "My father pays you to stand beside us, not boss us off our own ground. I know where they broke through, and I'm meeting them right here."

Lyle hesitates, then hops down off the wall to stand two paces behind his brother's shoulder. Neither of them is listening to any more lectures tonight. [b](Default positions: Nolan exposed at range 0, Lyle forward at range 1)[/b]
-> cb_hf_fold_day_menu

# cb_hf_dusk_pack
[b]◈ THE WEST SLOPE FOLD[/b]
set cb_hf_stage = 2

Twilight drains off the bare ridges, leaving the Azure Lake timberline a solid wall of black. The tethered herd dog at the gate stops pacing, lowers its head, and lets out one deep, rumbling growl. Behind you, the sixty ewes crowd tight into the eastern corner in a nervous shuffle of hooves.

? weather_wet: Cold rain drives across the slope, plastering wool and hair flat and turning the grass outside the gap slick.
? not weather_wet: Cold hill air drops off the peaks, carrying the sharp tang of pine resin and wet fleece.

Out of the shadow of the pines slip four low shapes. Three lean hill wolves fan out silently along the grass. Between them stalks a massive, scarred grey alpha with a torn ear and broad chest, muzzle low, tracking straight toward the broken west corner.

? cb_hf_boys_steady: Beside you behind the stone wall, Nolan plants his boots and levels his ash spear without a word, while Lyle settles one knee onto the raised turf bank behind cover with a stone seated in his sling.
? not cb_hf_boys_steady: Ahead of the wall, Nolan steps straight out into the open grass with his spear couched, muttering a curse under his breath as Lyle scrambles close behind him with his sling swinging.

The scarred alpha halts twenty paces out, yellow eyes locked on the gap, muscles coiling for the rush.

- Drive the pack back with smoke and clatter. [Anim Hand / Intim DC 14] -> pass: cb_hf_deter_pass | fail: cb_hf_deter_fail
- if known_control_flames and cb_hf_prep_fire: [Control Flames] Roar the brushfires up across the gap. [DC 11] -> pass: cb_hf_deter_cf_pass | fail: cb_hf_deter_fail
- if known_minor_illusion: [Minor Illusion] Raise baying hounds and shouts from the trees. [DC 12] -> pass: cb_hf_deter_mi_pass | fail: cb_hf_deter_fail
- if known_speak_with_animals: [Speak with Animals] Step forward and challenge the scarred alpha. [DC 13] -> pass: cb_hf_deter_swa_pass | fail: cb_hf_deter_fail
- Hold quiet behind the wall and ambush the alpha. [Stl / Per DC 13] -> pass: cb_hf_ambush_pass | fail: cb_hf_ambush_fail
- Step into the gap ahead of the boys and meet them. -> cb_hf_app_direct
- Pull Nolan and Lyle back to Caldby before the pack hits. [Pers / Intim DC 11] -> pass: cb_hf_retreat_pass | fail: cb_hf_retreat_fail

# cb_hf_deter_pass
? cb_hf_prep_fire and cb_hf_knows_bait: You kick a live brand straight into the stacked pine brush and right over the lamb bones Nolan dragged outside the gap. Thick, stinging smoke roars up into the wind while you hammer iron against the wall in a sharp, ringing clatter.
? cb_hf_prep_fire and not cb_hf_knows_bait: You kick a live brand straight into the stacked pine brush flanking the gap. Thick, stinging pine smoke roars up into the wind while you hammer iron against the wall in a sharp, ringing clatter.
? not cb_hf_prep_fire: You swing a flaring brand wide across the gap and hammer iron against the stone wall in a sharp, ringing clatter that carries up the whole hillside.
? boon_thaumaturgy: Your voice booms three times natural volume off the bare rock ridges above, rolling through the pines like a horn blast.

The three lean hill wolves flatten their ears, whirl on the wet grass, and bolt headlong back into the timberline. The scarred grey alpha holds its ground for two long heartbeats, lips peeled back over yellow fangs as the stinging pine smoke rolls straight into its muzzle and buries the scent of the flock. Then it drops its tail, turns, and lopes away up the dark slope toward the wild deer trails.

For three seconds Nolan stares after the vanishing shadows, knuckles white on his spear. "You let it run," he breathes, half angry.

"And every single ewe is still breathing," Lyle says quietly, letting his sling drop. "So are we."

Nolan looks back at the quiet fold, lets out a long breath, and lowers his spearhead.
-> cb_hf_deter_secret_gate

# cb_hf_deter_cf_pass
? cb_hf_knows_bait: You snap a hand forward and seize the glowing pine brush beside the gap with Control Flames. Orange fire leaps six feet high in an instant, rolling a blistering wall of thick smoke straight over Nolan's bait pit and into the advancing pack.
? not cb_hf_knows_bait: You snap a hand forward and seize the glowing pine brush beside the gap with Control Flames. Orange fire leaps six feet high in an instant, rolling a blistering wall of thick smoke straight across the opening and into the advancing pack.

The three younger wolves yelp and scatter into the woods; the scarred alpha recoils from the sudden blaze, sneezing through the smoke, and breaks away up the ridge for good.

Nolan shields his eyes from the glare, staring as the last grey tail disappears into the pines. "Bloody hell," he mutters, letting his spear point drop. "Guess that settles it."
-> cb_hf_deter_secret_gate

# cb_hf_deter_mi_pass
You flick a silent hand toward the dark trees behind the pack. Instantly the black timberline erupts with the baying of six hunting hounds, cracking branches, and rough shouting voices closing straight on the wolves' rear. Every head in the pack snaps round at once. Thinking themselves boxed between the stone wall and a full hunting party, the three hill wolves break first, and the scarred alpha cuts uphill after them, vanishing over the ridge without a backward glance.

Lyle blinks into the silent woods and looks at you with quiet awe. "Didn't even spill a drop of blood."
-> cb_hf_deter_secret_gate

# cb_hf_deter_swa_pass
? swa_active: With the spell still holding on you, you step to the edge of the stone wall and meet the scarred alpha's yellow gaze.
? not swa_active: You speak the low words of Speak with Animals, step to the edge of the stone wall, and meet the scarred alpha's yellow gaze.

? cb_hf_knows_bait: You growl back in its own harsh cadence: the dead lamb is gone, the wall holds fire and iron, and three lean hunters will die in the mud tonight if it crosses that wall.
? not cb_hf_knows_bait: You growl back in its own harsh cadence: this fold holds fire, iron, and no easy meat, and three lean hunters will die in the mud tonight if it crosses that wall.

The big grey wolf bares its teeth, weighing the bristling posture in the gap against the empty belly under its ribs. At last it huffs once, low in its chest, turns its scarred shoulder, and trots back into the pines with the three younger wolves slinking at its heels.

Nolan lowers his spear slowly, staring at you. "What in the name of the Sun did you just say to it?"
-> cb_hf_deter_secret_gate

# cb_hf_deter_secret_gate
- if cb_hf_knows_bait: Keep Nolan's bait secret between the two of you. -> cb_hf_deter_keep
- if cb_hf_knows_bait: Tell Ewan the truth about the bait down at the inn. -> cb_hf_end_deterred
- if not cb_hf_knows_bait: Walk back down to The Bellwether with both boys. -> cb_hf_end_deterred

# cb_hf_deter_keep
set cb_hf_nolan_secret_kept
As Lyle checks the gate latch behind you, you stop beside Nolan at the turn of the track. "No sense telling Ewan about the lamb," you say quietly. "The pack's broken and you've still got both legs under you. Just don't try a stunt like that again."

Nolan stares at his boots for a beat, then meets your eyes with real respect. "Won't happen again, ${name}. And when we get down to the shed, I'm putting two sacks of my own clipped wool onto your shoulder on top of Da's silver."
-> cb_hf_end_deterred

# cb_hf_deter_fail
set enemy_adv
Your shout and clatter carry too high. Instead of turning the wolves, the sudden racket panics the flock behind you; sixty ewes slam straight into the timber hurdle with a deafening crash. The scarred grey alpha seizes the chaos without a pause, bounding low across the grass with its pack surging right on its flanks.

=== Hold the gap...
-> cb_hf_fight

# cb_hf_ambush_pass
set cb_hf_alpha_wounded
You hold utterly still behind the stone wall, motioning Nolan down with one flat hand until the scarred alpha commits its weight to the narrow opening. The moment its forepaws clear the gap, you loose your opening strike right alongside Lyle's whistling sling stone. The big wolf yelps as the blow tears across its shoulder, stumbling sideways before the pack can even close. [b](Scarred Grey Alpha starts wounded: 22 / 28 HP, clean initiative)[/b]

=== Fight the pack...
-> cb_hf_fight

# cb_hf_ambush_fail
set enemy_adv
? cb_hf_boys_steady: A loose coping stone slips beneath your elbow and clatters loud down the outer face of the wall.
? not cb_hf_boys_steady: Before the pack even reaches the gap, Nolan lets out a tight shout and lunges early off his heels.

The scarred alpha snaps its head up at once and veers sideways, sending two lean wolves fanning wide around the flanks while it charges straight at the opening before you can set your feet. [b](Combat begins with Enemy Advantage)[/b]

=== Defend yourself...
-> cb_hf_fight

# cb_hf_app_direct
You step straight into the mouth of the gap ahead of Nolan and Lyle, your ${weapon_prose} ready and your stance planted wide on the turf. If the pack wants the ewes or the boys behind you, they have to come through you first. The scarred grey alpha drops its head, bares its fangs, and charges.

=== Face the pack...
-> cb_hf_fight

# cb_hf_retreat_pass
"Look at the size of that lead wolf, Nolan," you snap, catching his coat sleeve hard. "Four of them in the dark and your brother's seventeen. Leave the ewes and get down the lane while you still can."

Nolan starts to pull away, catches sight of Lyle's pale face beside him, and curses fiercely under his breath. Together you haul both boys back over the near wall and run for the lower cottages as the pack pours through the gap behind you into a storm of panicked bleating.

=== Walk down to Caldby...
-> cb_hf_end_fold_lost

# cb_hf_retreat_fail
"We're pulling back!" you call, grabbing at Nolan's arm. "Leave the fold!"

"Not on my life!" Nolan tears his wool sleeve out of your fingers and charges straight into the dark opening with his ash spear lowered, Lyle scrambling after him with a frightened shout. The pack closes in a blur of grey fur and bared teeth.

- Charge in after them before the pack drags Nolan down. -> cb_hf_retreat_jump_in
- Leave him to his pride and head back to Caldby. -> cb_hf_retreat_abandon

# cb_hf_retreat_jump_in
set enemy_adv
You swear under your breath and sprint straight into the gap behind Nolan as the scarred alpha lunges out of the dark. [b](Combat begins with Enemy Advantage)[/b]

=== Fight the pack...
-> cb_hf_fight

# cb_hf_retreat_abandon
set nolan_abandoned
You halt at the turn of the track as a spear cracks against stone and snarls tear open the dark behind the fold wall. You turn your back and walk down toward Caldby's lighted shutters.

=== Reach Caldby...
-> cb_hf_end_fold_lost

# cb_hf_fight
[b]◈ LETHAL NIGHT FIGHT · WEST SLOPE FOLD[/b]

*(Live combat runs via `fight_library`, `combat_player_can_die true`, `combat_open_sky true`.)*

? weather_wet: **Weather:** Open sky in rain (everyone starts Wet; ground fire patches quenched).
? not weather_wet: **Weather:** Open sky, dry night air.
? cb_hf_alpha_wounded: **Enemies:** Scarred Grey Alpha (22/28 HP, AC 13, +5 atk, r1), 2 Hill Wolves (13 HP, AC 12, +4 atk, r1 & r2), 3rd Hill Wolf arrives Round 2 (r2).
? not cb_hf_alpha_wounded: **Enemies:** Scarred Grey Alpha (28 HP, AC 13, +5 atk, r1), 2 Hill Wolves (13 HP, AC 12, +4 atk, r1 & r2), 3rd Hill Wolf arrives Round 2 (r2).
? cb_hf_boys_steady: **Allies:** Nolan Hurst (guard, 18 HP, AC 12, starts r1 behind wall) and Lyle Hurst (slinger, 12 HP, AC 11, starts r2 on High Ground).
? not cb_hf_boys_steady: **Allies:** Nolan Hurst (guard, 18 HP, AC 12, starts r0 exposed) and Lyle Hurst (slinger, 12 HP, AC 11, starts r1 forward).
? cb_hf_prep_wall: **Terrain:** Chokepoint stone wall + High Ground turf bank.
? not cb_hf_prep_wall: **Terrain:** Cover stone wall + High Ground turf bank.
? cb_hf_prep_fire and not weather_wet: **Bonus Terrain:** Live Fire patch at the gap.
? enemy_adv: **Initiative:** Pack strikes first (Enemy Advantage).

Pick the fight outcome to test:

- Victory: both Nolan and Lyle survive -> cb_hf_post_both
- Victory: Nolan falls, Lyle lives -> cb_hf_post_nolan_dead
- Victory: Lyle falls, Nolan lives -> cb_hf_post_lyle_dead
- Victory: both Nolan and Lyle fall -> cb_hf_post_none
- Break off and flee down to Caldby -> cb_hf_fled_fight

# cb_hf_fled_fight
set fled_fight
You vault the low stone wall and break down the dark hillside track toward Caldby's lanterns. Behind you, panicked ewes scatter across the turf and sharp cries fade under the snarls of the pack.

=== Reach Caldby...
-> cb_hf_end_fold_lost

# cb_hf_post_both
set cb_hf_nolan_alive
set cb_hf_lyle_alive
The last wolf collapses in the trampled grass beside the stone wall, and stillness settles back over the slope save for your ragged breathing and the soft bleating of the ewes. Nolan leans heavily on his ash spear with a tear down one sleeve, staring down at the broad, scarred carcass of the grey alpha. Lyle slides down off the turf bank, trembling slightly as he checks his brother's ribs.

"We held it," Nolan breathes, wiping sweat off his brow. "Every ewe still alive."

- once: Skin the Scarred Grey Alpha before heading down. [~15 min, Surv DC 12] -> pass: cb_hf_skin_pass | fail: cb_hf_skin_fail
- if cb_hf_knows_bait: Keep Nolan's bait secret between the two of you. -> cb_hf_fight_keep
- if cb_hf_knows_bait: Tell Ewan the truth about the bait down at the inn. -> cb_hf_end_both_saved
- if not cb_hf_knows_bait: Walk back down to The Bellwether with both boys. -> cb_hf_end_both_saved

# cb_hf_skin_pass
set alpha_skinned
You kneel in the grass and work cleanly along the scarred alpha's heavy flanks before the cold stiffens it, rolling up the thick grey pelt and sound hide for Caldby's market. [b][Harvested: 2 Furs, 1 Raw Hide][/b]
-> cb_hf_post_both_after_skin

# cb_hf_skin_fail
Your fingers are stiff from the night air and the cut slips twice through the tangled, scarred pelt, ruining the hide for any buyer. You wipe your hands on the grass and stand up.
-> cb_hf_post_both_after_skin

# cb_hf_post_both_after_skin
- if cb_hf_knows_bait: Keep Nolan's bait secret between the two of you. -> cb_hf_fight_keep
- if cb_hf_knows_bait: Tell Ewan the truth about the bait down at the inn. -> cb_hf_end_both_saved
- if not cb_hf_knows_bait: Walk back down to The Bellwether with both boys. -> cb_hf_end_both_saved

# cb_hf_fight_keep
set cb_hf_nolan_secret_kept
While Lyle checks the herd dog's chain by the gate, you step up beside Nolan. "The alpha is dead and the fold held," you tell him quietly. "No need to tell your father about the lamb you dragged out here. Just use your head next time."

Nolan swallows hard, his jaw working once before he meets your gaze. "I owe you more than silver for that, ${name}. Soon as we hit the square, I'm giving you two sacks of my own clipped wool out of the shed."
-> cb_hf_end_both_saved

# cb_hf_post_nolan_dead
set cb_hf_lyle_alive
set nolan_fell
The last grey wolf drops in the wet grass, and the slope falls terribly quiet. Beside the broken hurdle, Nolan lies motionless across his snapped spear haft, blood pooling dark under his wool coat. Lyle drops his leather sling and falls to his knees beside his brother, shaking his shoulder twice before going utterly still.

After a long minute, the boy stands up pale and dry-eyed, reaches down, and lifts the unbroken iron spearhead out of the mud. "Help me carry him," Lyle says, his voice flat and far older than seventeen.

=== Carry Nolan down to Caldby...
-> cb_hf_end_one_lost

# cb_hf_post_lyle_dead
set cb_hf_nolan_alive
set lyle_fell
The last wolf goes limp in the trampled turf, leaving only the frightened shuffle of ewes behind the wall. Ten paces back by the wall, Lyle lies crumpled beside his scattered sling stones, his throat torn open where a flanking wolf broke past the gap.

Nolan stumbles over, drops his ash spear into the dirt, and stares down at his little brother without making a sound. Every ounce of loud pride drains out of his face. When he finally bends to lift Lyle in his arms, his hands shake so hard you have to steady his elbow.

=== Carry Lyle down to Caldby...
-> cb_hf_end_one_lost

# cb_hf_post_none
When the scarred alpha finally hits the dirt, nobody answers when you call out across the pen. Nolan lies sprawled outside the gap beside his spear; ten paces back along the wall, Lyle lies quiet in the wet grass with his sling still knotted round his wrist. Inside the pen, sixty speckled ewes blink calmly back at you in the dark.

You catch your breath, steady your ${weapon_prose}, and turn down the track alone.

=== Walk down to Caldby alone...
-> cb_hf_end_both_lost

# cb_hf_end_deterred
[b]◈ THE BELLWETHER[/b]
set cb_hf_ending = deterred
set cb_hf_stage = 5
set cb_hf_finished

When you push open the heavy door of The Bellwether with both Hurst boys at your heels, Ewan struggles upright on his oak stick so fast his stool scrapes loud over the flagstones. He looks Nolan up and down, then Lyle, and his eyes close for one long second.

"Both of them," he whispers, sitting back down hard. "Not a scratch."

? cb_hf_nolan_secret_kept: Nolan gives you a quiet nod and steps out to the shearing shed, returning minutes later with two tight sacks of washed Caldby wool that he sets beside your pack.
? not cb_hf_nolan_secret_kept and cb_hf_knows_bait: When you lay out what Nolan dragged to the west gap two nights ago, Ewan's jaw turns to granite. Nolan takes the dressing-down in silence with his eyes on the floor.

Ewan unties his worn pouch and counts five bright silver marks into your palm. "Four families' ewes safe, and nobody hurt. The village head will have something real to put in front of Harwick's clerk now." Behind the sideboard, @{met_dagna Dagna Copperpot|Dagna} sets a steaming wooden bowl of mutton stew on the plank in front of you without asking for copper. "Eat while it's hot, ${name}. Good work up there."

[b][Reward: 5 Silver Marks | +1 Heroic Inspiration | Quest Completed][/b]
? cb_hf_nolan_secret_kept: [b][Bonus: 2 Sacks of Caldby Wool][/b]

- Replay draft from start. -> start

# cb_hf_end_both_saved
[b]◈ THE BELLWETHER[/b]
set cb_hf_ending = both_saved
set cb_hf_stage = 5
set cb_hf_finished

When the plank door swings inward and both Nolan and Lyle follow you into the hearth light, Ewan hauls himself up on his oak stick and grips Lyle's shoulder with a trembling hand before looking Nolan over from head to boot.

"You brought them both back," Ewan says hoarsely, sinking back onto the bench. "And the pack's dead?"

"Four of them, including a scarred alpha twice the size of a hound," you tell him. "The ewes are untouched."

? cb_hf_nolan_secret_kept: Nolan catches your eye, nods once, and slips out to the yard shed, coming back with two tight sacks of washed wool he sets beside your pack.
? not cb_hf_nolan_secret_kept and cb_hf_knows_bait: When you tell Ewan about the baited lamb Nolan dragged outside the gap two nights ago, the relief in Ewan's face hardens into quiet fury while Nolan stares grimly at the flagstones.

Ewan counts five silver marks out of his pooled leather pouch into your hand. "Every copper earned, ${name}. Four families owe you their season." From behind the sideboard, Dagna slides a free bowl of hot mutton stew across the wood with a dry nod. "Sit down and get the chill out of your shoulders, ${name}. On the house tonight."

[b][Reward: 5 Silver Marks | +1 Heroic Inspiration | Quest Completed][/b]
? cb_hf_nolan_secret_kept: [b][Bonus: 2 Sacks of Caldby Wool][/b]
? alpha_skinned: [b][Salvage Kept: 2 Furs, 1 Raw Hide][/b]

- Replay draft from start. -> start

# cb_hf_end_one_lost
[b]◈ CALDBY[/b]
set cb_hf_ending = one_lost
set cb_hf_stage = 5
set cb_hf_finished

By the time you carry the body down onto Caldby's gravel square, shutters are cracking open along the stepped lanes. @{met_dagna Dagna Copperpot|Dagna} steps out beneath her eaves, takes one look at what you are carrying, and reaches up to pull the tarnished brass sheep-bell over her lintel three slow, heavy strokes.
? cb_bw_asked_bell: The same old ram-bell she rings to guide lost folk home in the snow tolls flat and mournful over the dark square.

Ewan hobbles out into the doorway on his oak stick and goes dead white. When the crowd clears and the door shuts behind the neighbors, Ewan counts three silver marks onto the sideboard without lifting his eyes.

"You held the fold," he says in a hollow voice. "The rest has to pay for the grave and the neighbors' share. Take it, ${name}."

? nolan_fell: Over by the embers, Lyle sits dry-eyed with Nolan's iron spearhead laid on his knees, staring at nothing.
? lyle_fell: Over by the hearth, Nolan sits hunched over his hands, the loud pride gone out of him for good.

[b][Reward: 3 Silver Marks | Quest Completed (One Son Lost)][/b]

- Replay draft from start. -> start

# cb_hf_end_both_lost
[b]◈ THE BELLWETHER[/b]
set cb_hf_ending = both_lost
set cb_hf_stage = 5
set cb_hf_finished

When you push open the inn door alone, streaked with blood and quiet, Ewan does not even ask. He stares past your shoulder at the empty dark outside, and every bit of color drains out of his weathered face.

"The sheep?" he asks at last, his voice barely a whisper.

"The pack is dead," you tell him quietly. "The ewes are safe in the pen. I couldn't save your boys, Ewan."

He sits without moving for a long minute, then pulls two silver marks from his pouch and slides them across the scarred plank without looking up. "For the ewes," he says flatly. "Leave me be now."

*(Aftermath note for Gathering Hall 3+ days later: Colm mentions Ewan sold his flock to neighbors and left Caldby for a cousin's cottage down the Harwick road.)*

[b][Reward: 2 Silver Marks | Both Sons Lost][/b]

- Replay draft from start. -> start

# cb_hf_end_fold_lost
[b]◈ CALDBY[/b]
set cb_hf_ending = fold_lost
set cb_hf_stage = 5
set cb_hf_finished

? nolan_abandoned: By first light, two shepherds drag Lyle down off the slope, pale and shivering with cold, with word that Nolan died in the gap and half the breeding ewes lie torn along the west fence.
? not nolan_abandoned and fled_fight: By first light, neighbors haul Nolan down the lane with his shoulder mauled open and Lyle limping beside him; half the breeding ewes lie slaughtered inside the broken wall.
? not nolan_abandoned and not fled_fight: By first light, half the breeding ewes lie slaughtered inside the torn west wall. Both brothers are alive, though Nolan will not look at anyone on the square.

Word runs fast around the granite trough: once the Harwick wool buyer hears the flock is broken, Ewan has no silver left to pay anyone, and the village head will have to strike the Hurst grazing share off the village roll.

[b][Outcome: The Fold Fell | 0 Coin][/b]

- Replay draft from start. -> start