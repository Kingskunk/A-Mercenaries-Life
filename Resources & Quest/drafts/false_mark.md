# The False Mark · Playable Draft

Play this draft from the Story Boards server (`/draft?file=drafts/false_mark.md`). Toggle `known_speak_with_animals`, `swa_active` (stand-in for `speak_with_animals_minutes_left > 0`), `known_disguise_self`, `known_minor_illusion`, `known_prestidigitation`, `has_iron_crowbar`, `has_lockpick_set`, `boon_thaumaturgy` (stand-in for `roll_boon_used = "thaumaturgy"` after the roll), `ba_sc_bribe_face` (stand-in for `ba_sc_ending = "bribed" and ba_sc_buyer_present`: Pym made the Part 1 offer in person), `weather_wet`, `late_afternoon` (stand-in for a `clock_hour` check), or `past_dusk` (stand-in for coming back once `clock_hour` has reached dusk: the job is gone), or `crew_down` (stand-in for the barn fight's results, `combat_resultN_outcome = "down"` for the tough, the lookout and the bridge guard; set by the fight-outcome test buttons) in the side panel to test different builds, spells, and weather states.

```play
let name = Rowan
let weapon_prose = longsword
let known_names = Margot, Giles, Stroud, Durnell
let stand_ins = late_afternoon, swa_active, boon_thaumaturgy, past_dusk, crew_down
let ending_ignores = enemy_adv, crew_down, ba_fm_alarm, ba_fm_bribe_refused, ba_fm_disguised, ba_fm_declined

# start
[b]◈ THE FALSE MARK · PLAY DRAFT[/b]

Level 2 to 3 continuation of *The Sour Casks* in Barolo. Pick a starting state from Part 1:

- Market Tell (Path A: quiet_leverage, dry day) -> start_quiet
- Market Tell (Path A: turned_in, Giles in yard) -> start_turned
- Market Tell (Path A: bribed, rainy day) -> start_bribed_wet
- Market Tell (Path B: caught lying) -> start_barred
- Market Tell (Path B: thieves escaped) -> start_escaped
- Skip Market and enter Durnell Yard directly (Path A) -> start_yard_direct

# start_quiet
set ba_sc_quiet_leverage
set ba_sc_buyer_present
set ba_durnell_leverage
-> ba_fm_market_tell

# start_turned
set ba_sc_turned_in
-> ba_fm_market_tell

# start_bribed_wet
set ba_sc_bribed
set ba_sc_bribe_face
set ba_sc_buyer_present
set weather_wet
-> ba_fm_market_tell

# start_escaped
set ba_sc_barred
set ba_sc_escaped
-> ba_fm_market_tell

# start_barred
set ba_sc_barred
-> ba_fm_market_tell

# start_yard_direct
set ba_sc_quiet_leverage
set ba_durnell_leverage
-> ba_fm_durnell_start

# ba_fm_market_tell
[b]◈ BAROLO MARKET[/b]
set ba_fm_saw_barrel
set ba_fm_pym_named

? weather_wet: Rain taps against the tiled canopies over Barolo Market and runs in thin streams down the sloped paving.
? not weather_wet: Daylight sits over the paved yard of Barolo Market where the street meets the road from the arch.

Beside the lower drain, a thick-armed human in a plain wool coat has rolled a half-empty oak barrel off his cart and knocked the wooden plug clean out. Thin purple wine pours over the stones in a sour tide while half a dozen locals crowd round the wagon wheels.

"Smell that!" the man shouts, slapping the barrel head so hard the wood rings. Burned deep into the oak is **House Durnell's** wheel-and-vine mark. "How am I supposed to pour this at my taproom in Langston? Paid full reserve price for four barrels out of a barn three miles up the road, and Lester Pym swore on his mother's name they came straight out of Barolo! Tastes like boiled bark and cheap berries!"

"That never left Cellan's cellar," a grey-haired woman mutters from the crowd, though nobody steps forward to argue with the sour puddle at their boots.

- if not ba_sc_barred: Head down the cart road to Durnell Yard. -> ba_fm_durnell_start
- if ba_sc_barred: Walk down to Durnell Yard and try the gate. -> ba_fm_yard_shut
- if ba_sc_barred: Take word straight to the Village Head's Hall. -> ba_fm_hobart_start
- Step back and leave the crowd to its argument. -> ba_fm_walk_away

# ba_fm_walk_away
You leave the shouting man beside the drain and turn back to the market tables.

- Return to draft start. -> start

# ba_fm_yard_shut
[b]◈ DURNELL YARD[/b]
set met_cellan_durnell

The double timber gate of Durnell Yard stands bolted shut. Through the side wicket, you spot a sweating draught horse shivering by the loading skids with both leather traces sliced clean through. A thick-shouldered human in his late fifties with iron-grey hair combed back and a short grey beard steps up to the wicket in a charcoal riding coat.

"If you're selling staves, come back tomorrow," he snaps.

"Father, it's ${name}," Margot Durnell says from behind him.

? not ba_sc_escaped: "So you're the one who lied to my daughter about those barrels. You can turn around and go."
? ba_sc_escaped: "My daughter hired you to stop a thief and he got away. I'm taking my chances with someone else."

The wooden hatch slams shut and the iron latch drops.

- Walk back up the lane to the Village Head's Hall. -> ba_fm_hobart_start
- Leave Barolo's wine troubles alone. -> ba_fm_walk_away

# ba_fm_durnell_start
[b]◈ DURNELL YARD[/b]
set met_cellan_durnell
set ba_fm_patron = durnell
set ba_fm_pym_named

Inside the stone walls of Durnell Yard, two men in work aprons are unbuckling a lathered draught horse from a wine cart. Both of its heavy leather traces hang sliced clean through near the collar. On an upturned barrel beside the wine barn sits a bruised young human man pressing a wet rag to his ribs.

Across the cobbles stands Margot Durnell beside a thick-shouldered human in his late fifties with iron-grey hair combed straight back, a short grey beard, and a well-cut charcoal riding coat. He breaks off shouting orders across the yard when Margot touches his elbow and nods your way.

"There he is," Margot says, stepping forward with visible relief. "Father, this is ${name}, the one who sorted out our cellar trouble. ${name}, my father, Cellan Durnell."

? ba_sc_bribed: Cellan offers you his hand. "Margot tells me you found out what spoiled our wine. I wish I'd never bought those barrels. Now I've got trouble on the road."
? not ba_sc_bribed: Cellan sizes you up from boots to shoulders, then offers a hard hand. "Heard you kept your head when Giles made a mess of my cellar. Good. Because the bastard who paid him is not finished with us."

? ba_fm_saw_barrel: "I just saw a taproom keeper from Langston dumping a barrel with your mark down the drain by the scale," you say, shaking his hand. "He named a buyer called Lester Pym."
? not ba_fm_saw_barrel: "Your horse looks like it bolted halfway from Langston," you say, glancing at the sliced leather traces. "Who hit your cart?"

? ba_sc_quiet_leverage: "Lester Pym," Cellan growls. "Giles wrote it down for Margot himself, and every stall-holder caught a Langston taproom keeper bawling it this morning. He can't have my wine, so now he's trying to steal my mark."
? ba_sc_bribed: "I sent a man down to the market. He heard a fellow from Langston say Lester Pym sold him four barrels of sour wine with our mark on them. I've never sold Pym a drop."
? not ba_sc_quiet_leverage and not ba_sc_bribed: "Lester Pym," Cellan growls. "Every stall in the square caught a Langston taproom keeper bawling it this morning, and I'd wager he's the same buyer who paid Giles to skim my reserve. He can't have my wine, so now he's trying to steal my mark."

He jerks his chin at the bruised young man on the barrel. "Tell him what you told me, lad."

The young man lowers the rag from his ribs. "Four men stopped our two carts at the stone bridge three miles east. Cut my traces and put a boot in me when I argued, then sent me home to tell you. They kept the other cart and the lad driving it." He winces. "While I was down, I heard the big half-orc tell the others nothing from Barolo crosses till Pym's Dunmow lady has bought her twelve casks tonight. The old barn past the bridge had its doors open, and the whole road stank of burning oak."

"And the whole village has already smelled what's in those casks," Margot adds quietly. "If our real reserve wagons miss the morning delivery, Pym's fake barrels are the only Barolo wine on the Langston tables."

Cellan reaches inside his wool coat and pulls out a heavy leather purse, resting his thumb on the drawcord. "Seven silver marks, paid in your palm at dawn. Go out to that barn tonight, break his forged branding iron, stop that sale, bring my driver home, and clear the road so my wagons roll at first light."

-> ba_fm_durnell_menu

# ba_fm_durnell_menu
- once: Read Cellan's rush. There is more riding on this delivery. [Insight DC 12] -> pass: ba_fm_loan_pass | fail: ba_fm_loan_fail
- once: Ask why he does not send for Langston's watch. -> ba_fm_durnell_ask_hall
- Take the job and start preparing for tonight. [7 Silver Marks] -> ba_fm_durnell_accept
- Ask for time to sort your pack and gear first. -> ba_fm_delay
- Turn the offer down and leave the yard. -> ba_fm_decline

# ba_fm_loan_pass
set ba_fm_knows_loan
You watch the tight line around Cellan's eyes and the way his fingers tap twice against a folded slip inside his breast pocket. "One late shipment shouldn't make you panic like this, Master Durnell," you say evenly. "What aren't you telling me?"

Margot's head snaps round toward her father as though she just connected the dots. "Father? Please tell me you didn't."

Cellan lets out a sharp breath through his teeth and drops his voice. "I borrowed twenty silver to bid on the south strip beside House Veyre's wall. Comes due in two days. If those fake barrels sour our Langston buyers and my wagons miss the morning delivery, I don't just lose a sale, ${name}. I sell two wagon teams to cover the loan."

Margot's jaw sets hard, and she waits until the men at the horse turn away. "Then we cannot afford a mess tonight," she tells you quietly. "Stop Pym cleanly if you can."
-> ba_fm_durnell_menu

# ba_fm_loan_fail
"Sounds like more than pride is riding on this shipment," you say, studying Cellan's face.

Cellan meets your eyes without blinking. "I've spent twenty years building this business. When someone orders Durnell wine, I want them to know what they're getting. You worry about Lester Pym, ${name}. I'll worry about my accounts."
-> ba_fm_durnell_menu

# ba_fm_durnell_ask_hall
"Four armed men blocking the Langston road sounds like a job for Mayor Anathram's watch," you say. "Why pay me instead of sending a rider to Langston Hall?"

"Because they didn't rob a copper off my driver," Cellan says grimly. "They cut his harness traces, knocked him in the ribs, and told him the bridge was shut till sunrise. By the time Langston's bailiffs read a complaint and ride out with a warrant, Pym will have the Dunmow buyer's gold and be halfway across the Vale."

"And every buyer in Langston would hear House Durnell can't protect itself from a few thugs," Margot adds dryly. "We need proof in our hands before dawn, not a petition waiting on a Langston Hall shelf."
-> ba_fm_durnell_menu

# ba_fm_hobart_start
[b]◈ THE VILLAGE HEAD'S HALL[/b]
set ba_fm_patron = hobart
set ba_fm_pym_named
set ba_know_head

The clerk waves you straight through the inner door. In his small study, Hobart Thring sits by the window with his spectacles low on his nose and two fresh pages of tight handwriting spread before him. He looks up as you step in, sets his pen carefully on the blotter, and lets out a slow sigh.

? ba_fm_saw_barrel and met_cellan_durnell: "Durnell Yard just slammed its gate in my face," you say from the doorway. "And down at the market, a taproom keeper from Langston poured a barrel with House Durnell's mark down the drain, shouting for Lester Pym the whole time."
? ba_fm_saw_barrel and not met_cellan_durnell: "I've just come from the market," you say, pulling up a stool. "A taproom keeper from Langston poured a barrel with House Durnell's mark down the drain, shouting Lester Pym's name the whole time."
? not ba_fm_saw_barrel: "Half the village is talking outside," you say, crossing to his desk. "Something happened on the Langston road."

"Lester Pym, a wine buyer out of Langston," Hobart says, tapping the fresh page. "I took this down from the man who drove Mistress Tressa Avenel's cart at first light. Four men stopped him at the stone bridge three miles east, along with two of Cellan Durnell's carts. They sent our man home and kept one Durnell cart and its driver there. While they cut his traces, he heard them laugh that nothing from Barolo crosses until Pym's Dunmow buyer has bought her twelve casks tonight. There's an old wine barn just past that bridge, and he says the road stank of burning oak." He lifts his spectacles. "Put that beside a barrel with Durnell's mark pouring down our drain, and it isn't hard to guess what Pym is burning in there. Mistress Avenel and half the lower lane have been at my door since."

He folds his fingers together. "Cellan Durnell refuses to speak your name after the cellar business, ${name}. I am not asking you to mend his pride. I am telling you that if Pym sells twelve sour forged barrels to a Dunmow merchant tonight, every grower on this hill loses half their Langston price before week's end. I have five silver marks from the village chest. Bring me that forged branding iron and Pym's buying book before dawn, and clear the stone bridge."

-> ba_fm_hobart_menu

# ba_fm_hobart_menu
- once: Ask why Hobart trusts you after Durnell Yard barred you. -> ba_fm_hobart_ask_why
- once: Ask what else the driver saw out on the road. -> ba_fm_hobart_ask_bridge
- Take the job and start preparing for tonight. [5 Silver Marks] -> ba_fm_hobart_accept
- Ask for time to sort your pack and gear first. -> ba_fm_delay
- Turn the offer down and step back out. -> ba_fm_decline

# ba_fm_hobart_ask_why
? met_cellan_durnell: "Cellan just shut his wicket in my face," you say plainly. "You sure you want me carrying Barolo's silver out to that bridge?"
? not met_cellan_durnell: "Durnell Yard has been shut to me since the cellar business," you say plainly. "You sure you want me carrying Barolo's silver out to that bridge?"

Hobart adjusts his spectacles and gives you a level look. "I write down what happens, ${name}, not what men wish had happened. The small growers have no hired guards, Langston Hall will not ride out before tomorrow noon, and you know how to handle yourself in the dark. Bring back proof by dawn and the village chest pays. Fail or pocket another man's coin, and you get nothing from this table."
-> ba_fm_hobart_menu

# ba_fm_hobart_ask_bridge
"Did your driver see anything else out there?" you ask, nodding at the fresh page.

Hobart runs a finger down his notes. "Four men. A big half-orc with a mace and a thin one up on the bridge wall with a sling. The other two he only heard. He never got past the bridge, so the barn is just smoke and open doors to him." He sets the page down. "His horse and wagon are still beside the market if you want to see the cut straps for yourself."
-> ba_fm_hobart_menu

# ba_fm_delay
"Give me an hour to check my gear and pack before I commit to a night out there," you say.

? ba_fm_patron = durnell: Cellan grunts and nods toward the gate. "Don't take till dark, ${name}. We'll be in the yard."
? ba_fm_patron = hobart: Hobart nods slowly. "The offer stands while daylight holds, ${name}."

*(In the live game this returns you to open Barolo to shop, eat, or rest before committing.)*

- Come back and take the job when ready. -> ba_fm_revisit
- Return to draft start. -> start

# ba_fm_decline
set ba_fm_declined
"Chasing wine cheats out past that bridge isn't how I'm spending tonight," you say, stepping back.

? ba_fm_patron = durnell: Cellan scowls and turns back to his men. "Suit yourself. Margot, fetch the spare traces."
? ba_fm_patron = hobart: Hobart dips his pen with a quiet sigh. "I cannot order anyone onto that bridge after nightfall. Good day, ${name}."

- Change your mind and return while daylight holds. -> ba_fm_revisit
- Return to draft start. -> start

# ba_fm_revisit
*(Live game: open only while the clock is before dusk. Coming back at dusk or later goes to `ba_fm_too_late`.)*
- if past_dusk: Make your way back. -> ba_fm_too_late

? ba_fm_patron = durnell and not past_dusk: Cellan and Margot are still by the loading skids sorting spare harness leather. "Changed your mind, ${name}?" Cellan asks. "Seven silver marks still stands."
? ba_fm_patron = hobart and not past_dusk: Hobart looks up from his desk as you step back into the hall. "Ready to take the village's job, ${name}? Five silver marks at dawn."

- if ba_fm_patron = durnell and not past_dusk: Take the job for tonight. [7 Silver Marks] -> ba_fm_durnell_accept
- if ba_fm_patron = hobart and not past_dusk: Take the job for tonight. [5 Silver Marks] -> ba_fm_hobart_accept
- if not past_dusk: Leave them to it. -> start

# ba_fm_too_late
? ba_fm_patron = durnell: [b]◈ DURNELL YARD[/b]
? ba_fm_patron = hobart: [b]◈ THE VILLAGE HEAD'S HALL[/b]
? ba_fm_patron = durnell: Durnell Yard's gate is bolted for the night. Margot answers your knock through the side wicket and doesn't open it. "Father waited until the sun was down, ${name}. Then he took two of his men and rode out to the bridge himself." The hatch shuts.
? ba_fm_patron = hobart: The Village Head's Hall stands unlit and locked for the night. Whatever Hobart meant to do about the Langston road, he isn't waiting on you any longer.

=== Morning...
-> ba_fm_end_late


# ba_fm_durnell_accept
set ba_fm_stage = 1
"Seven silver marks at dawn, and I handle it my way once I reach that barn," you tell Cellan.

"Just bring me that forged iron and keep my wagons rolling," Cellan says, slapping your shoulder once.
? ba_sc_quiet_leverage: Margot steps close as you turn toward the gate. "Remember the back roads Giles told us about. Pym always runs his carts down the creek track behind that stone bridge when he wants to stay unseen."
? late_afternoon: "Sun is already dropping behind the hill," Margot adds quickly. "You have time for one quick check in the village before you have to ride out."

=== Step out onto Barolo's street...
-> ba_fm_prep_hub

# ba_fm_hobart_accept
set ba_fm_stage = 1
"Five silver marks from the village chest, payable when I lay the iron and his buying book on your desk," you say.

Hobart writes your name neatly at the foot of the page and blots it dry. "Agreed, ${name}. Do not leave it past dusk. The grower's cart is still down at the market if you want to look at it first."
? late_afternoon: "The shadows are already stretching across the street," he notes, glancing out the window. "You have time for one quick stop before you head east."

=== Step out onto Barolo's street...
-> ba_fm_prep_hub

# ba_fm_prep_hub
[b]◈ BAROLO[/b]

? weather_wet: Steady rain darkens Barolo's whitewashed walls and sends thin streams down the stepped lanes toward the arch.
? not weather_wet: The last light lies low across Barolo's stone cottages and terraced vines toward the eastern hills.

You have time to gather leads in Barolo before setting out east at dusk. *(Live game caps this to 2 prep stops, or 1 if late afternoon; all three are open here to test. The set-out button advances the clock to dusk if it is earlier, so the bridge is always at dusk and the barn always after dark.)*

-> ba_fm_prep_menu

# ba_fm_prep_menu
- once: Inspect the slashed harness and spooked horse. [~10 min walk] -> ba_fm_prep_harness
- once: Ask around about Lester Pym and his hired crew. -> ba_fm_prep_word
- once: Go see what's pouring down the market drain. [~5 min walk] -> ba_fm_prep_barrel
- Set out east along the Langston road at dusk. -> ba_fm_bridge

# ba_fm_prep_harness
? ba_fm_patron = durnell: [b]◈ DURNELL YARD[/b]
? ba_fm_patron = hobart: [b]◈ BAROLO MARKET[/b]

? ba_fm_patron = durnell: Beside Durnell's loading skids, the lathered bay draught horse still rolls its eyes at every rattling wheel while the sliced leather traces lie coiled on a bench.
? ba_fm_patron = hobart: Parked beside Barolo Market's lower stalls, the small grower's heavy draught horse shifts nervously in its halter beside a wine cart whose leather traces hang cut clean through.

- Check the harness cuts and hoofprints. [~20 min, Inv / Surv DC 12] -> pass: ba_fm_harness_pass | fail: ba_fm_harness_fail
- if known_speak_with_animals: [Speak with Animals] Ask the horse what stopped the cart. -> ba_fm_harness_swa
- Leave the cart and head back to the street. -> ba_fm_prep_hub

# ba_fm_harness_pass
set ba_fm_prep_tracks
You run a thumb along the clean angled bevel of the sliced leather: cut by someone who knows draught tackle, aiming to disable the wagon without maiming the animal. Packed into the horse's iron shoes and brushed across the cart axle is gritty red clay, nothing like the pale chalk of Barolo's lanes. Wherever those straps were cut, the ground was red.

=== Return to Barolo's street...
-> ba_fm_prep_hub

# ba_fm_harness_fail
You turn the cut leather over in your hands and check the horse's hooves, yet Barolo's own mud and gravel have already packed over anything left from the Langston road. Twenty minutes slip by with nothing useful to show for it.

=== Return to Barolo's street...
-> ba_fm_prep_hub

# ba_fm_harness_swa
set ba_fm_prep_tracks
? swa_active: The spell is still holding on you from earlier.
? not swa_active: You speak the quiet words of the spell.

You step to the horse's shoulder and lay a flat palm against its warm neck.

The horse's nervous snorts resolve into quick, startled phrases. [i]Four loud two-legs at the narrow stone water-crossing. Big one smelled of pine pitch and iron. Cut my straps, shouted at the little driver, shoved a broken cart across the stones. Sour crushed berries stinking down the wind from the stone barn right up the hill.[/i]

You give it a last pat and move back with a clean picture of both the bridge picket and the barn just beyond it.

=== Return to Barolo's street...
-> ba_fm_prep_hub

# ba_fm_prep_word
Who do you want to sound out about Lester Pym and the men he hired?

- if ba_sc_turned_in: Question Giles Stroud by Durnell's stave stack. [~10 min walk] -> ba_fm_word_giles_turned
- if ba_sc_quiet_leverage: Question Giles Stroud by Durnell's stave stack. [~10 min walk] -> ba_fm_word_giles_quiet
- Buy a drink and ask @{met_odalie_hollowell Odalie|whoever runs the counter} at The Red Stave. [2 Copper Bits] -> ba_fm_word_odalie
- Step back to Barolo's street. -> ba_fm_prep_hub

# ba_fm_word_giles_quiet
[b]◈ DURNELL YARD[/b]
set ba_fm_knows_kestner_debt

Behind the wine barn, Giles Stroud is stacking seasoned oak staves while a man by the gate watches him work. When Giles sees you walk up, his shoulders hunch inside his canvas apron.

"Your friend Lester Pym is still making trouble, Giles," you say, stopping beside the stack. "Cut harness on the Langston road and four hired men holding the stone bridge. Tell me how he pays muscle."

Giles glances toward Margot's door and drops his voice at once. "You kept my name out of Hobart's book, ${name}, so I'll give it to you straight. Pym is tighter with coin than a miser's fist. He never pays road hands in full up front. Gives them two silver to start and writes paper debt slips for the rest until his buyer pays. Show those men his strongbox is light and they won't bleed for him."

=== Head back to Barolo's street...
-> ba_fm_prep_hub

# ba_fm_word_giles_turned
[b]◈ DURNELL YARD[/b]

Behind the wine barn, Giles Stroud is stacking seasoned oak staves while a man by the gate watches him work. When Giles sees you walk up, his shoulders hunch inside his canvas apron.

"Your friend Lester Pym is still making trouble for this hill, Giles," you say, stopping beside the stack. "Cut harness on the Langston road and four hired men holding the stone bridge. Tell me how he pays muscle."

Giles tightens his grip on an oak stave and looks away. "I'm working off my debt here, ${name}. I don't want Pym's hired men waiting for me in a ditch if word gets out I talked."

- Lean on him for what he knows. [~15 min, Pers / Intim DC 12] -> pass: ba_fm_giles_pass | fail: ba_fm_giles_fail
- Leave him to his staves and head back to the street. -> ba_fm_prep_hub

# ba_fm_giles_pass
set ba_fm_knows_kestner_debt
"If Pym ruins House Durnell tonight, Cellan won't have a yard left for you to work off your debt in," you say evenly. "You know where that leaves you with Hobart Thring."

Giles swallows hard and lowers his voice. "Fine. Listen close. Pym hates parting with silver up front. He pays road hands a couple of marks to show up and hands them paper debt slips payable after the sale. His strongbox won't hold half what he owes them until that Dunmow buyer opens her purse."

=== Head back to Barolo's street...
-> ba_fm_prep_hub

# ba_fm_giles_fail
"Tell me what you know, Giles, before Margot hears you're still covering for him," you press.

Giles shakes his head stubbornly and slams another stave onto the pile. "I told you everything I knew before. I never knew more than his face and his coin. Ask someone else."

=== Head back to Barolo's street...
-> ba_fm_prep_hub

# ba_fm_word_odalie
[b]◈ THE RED STAVE[/b]
set ba_fm_knows_kestner_debt
set ba_fm_kestner_named

? not met_odalie_hollowell: A halfling woman in her early forties stands on a sturdy wooden step behind the counter to see over the heavy oak rim. She has a plump, energetic frame, a rosy round face with dimpled cheeks, and sharp hazel eyes. A silver-grey streak runs through her thick auburn braid, coiled neatly atop her head, and her forearms are stained deep purple to the elbow from grape pressings.

? not met_odalie_hollowell: "Odalie Hollowell," she says, sliding a cold mug of apple cider across for two copper bits. "Welcome to the Stave."
? met_odalie_hollowell: Inside The Red Stave, Odalie Hollowell slides a cold mug of apple cider across the counter for two copper bits.
set met_odalie_hollowell

You lean an elbow on the worn plank out of earshot of the hearth benches.

"Has a Langston wine buyer named Lester Pym been drinking in here?" you ask, turning your mug once. "And who sits across from him when he does?"

Odalie glances toward the empty back booth and lowers her voice. "A heavy-shouldered bruiser out of Langston's wagon lanes named Derrick Kestner. Broken nose, scarred knuckles, warhammer on his hip. They weren't drinking like friends. Kestner slapped a folded paper onto my table and told Pym flat out he wasn't holding any bridge past dawn without hard silver in his hand."

She wipes a wine glass briskly. "And the buyer Pym was bragging about? Some rich elf merchant down from Dunmow. Folks who haul wine for Dunmow houses walk right out the door the second they smell sloppy work."

=== Step back out to Barolo's street...
-> ba_fm_prep_hub

# ba_fm_prep_barrel
[b]◈ BAROLO MARKET[/b]

A dumped barrel rests on its side beside the lower stone drain, staining the paving stones red. Whatever crowd gathered here has thinned back to the stalls, leaving the spilled dregs and the burned wheel-and-vine brand open for a closer look.

- Check the spilled wine and burned brand. [~15 min, Nat / Inv / Med DC 12] -> pass: ba_fm_barrel_pass | fail: ba_fm_barrel_fail
- Leave the barrel and return to the street. -> ba_fm_prep_hub

# ba_fm_barrel_pass
set ba_fm_knows_flaw
You dip a fingertip into the spilled sediment and sniff it carefully: raw elderberry pulp and toasted oak shavings, tossed into thin sour valley wine to fake the dark colour and tannin bite of Barolo reserve. Then you crouch beside the burned wheel-and-vine mark on the barrel head. Whoever cut the iron slipped once on the upper vine leaf, leaving a crisp triangular nick that no genuine House Durnell barrel carries.

=== Head back to Barolo's street...
-> ba_fm_prep_hub

# ba_fm_barrel_fail
You sniff the wet puddle and squint at the charred wheel-and-vine mark, yet the wine has already watered down in the gutter and the black scorch lines look plain enough to an untrained eye. Nothing jumps out that you can prove to a buyer tonight.

=== Head back to Barolo's street...
-> ba_fm_prep_hub

# ba_fm_bridge
[b]◈ THE LANGSTON ROAD[/b]
set ba_fm_stage = 2

Dusk settles heavy over the chalk hills three miles east of Barolo. Just ahead, the wagon road narrows to a low stone bridge spanning a dry creek bed choked with brush; beyond the far rise, warm yellow light leaks through the timber shutters of a squat old wine barn set back off the road.

? weather_wet: Cold rain drives across the ridge, slicking the cobbles and muddying the creek banks below the arch.
? not weather_wet: Crisp evening air carries the faint bite of woodsmoke and crushed berries down from the barn above.

Across the narrow arch sits an overturned handcart wedged between the parapets. Leaning beside it is a broad-shouldered half-orc gripping a flanged iron mace, while a wiry human perches on the low stone wall swinging a braided leather sling. Down in the roadside ditch, a bruised young man sits with his wrists bound beside a ditched wine cart.

"Turn round, friend," the half-orc calls lazily as your outline shows on the crest. "Bridge is shut till morning."

- Slip back and cross through the creek bed. [Stl / Athl DC 13] -> pass: ba_fm_bridge_creek | fail: ba_fm_bridge_creek_fail
- Walk up to the arch and talk or buy your way past. -> ba_fm_bridge_bluff
- Draw them off with a ruse or muscle. -> ba_fm_bridge_ruse
- Step onto the stones and clear the bridge now. [Fight] -> ba_fm_bridge_fight

# ba_fm_bridge_creek
You fade back below the crest before they can get a clean look at your face, drop into the creek bed, and pick your footing quietly along the chalk bank beneath the stone arch. Above you, the half-orc mutters about the cold while the man on the wall kicks loose pebbles into the ditch. Minutes later you climb back onto the far lane unseen, the bridge picket behind you and the wine barn straight ahead.

=== Move up toward the barn...
-> ba_fm_barn_approach

# ba_fm_bridge_creek_fail
set ba_fm_alarm
You drop into the creek bed to circle below the arch, but a shelf of loose chalk gives way under your heel and sends a clatter of stones rattling down the dry gully.

"Someone's down in the cut!" the man with the sling barks from the parapet, whirling with a stone seated in his leather pouch. You scramble hard up the far bank and clear the ridge before his shot finds you, yet heavy boots pound up the cart track behind you toward the barn.

=== Reach the lane above the bridge...
-> ba_fm_barn_approach

# ba_fm_bridge_bluff
You step out into the fading light with your hands visible and walk straight toward the tipped handcart. The half-orc shifts his weight, resting the iron mace across one shoulder.

? ba_sc_bribed: "Tell your boss the one who took his silver behind Durnell's vines is here," you call smoothly. "I've got word from Langston he needs to hear before the buyer drinks."
? not ba_sc_bribed: "Easy with the iron," you call out. "I'm riding ahead for the buyer's house out of Langston. If I'm late to the barn, you can explain it to the boss."

- Talk your way past the bridge pair. [Dec / Pers DC 13] -> pass: ba_fm_bluff_pass | fail: ba_fm_bluff_fail
- Toss them silver to look the other way. [2 Silver Marks] -> ba_fm_bluff_pay
- if known_disguise_self: [Disguise Self] Approach as one of the Dunmow buyer's riders. -> ba_fm_bluff_disguise

# ba_fm_bluff_pass
set ba_fm_carter_freed
The half-orc exchanges a bored glance with the man on the parapet. "Nobody told us about a runner," he grunts, then shrugs and drags one wheel of the handcart clear of the gap. "Go on up, then. Don't waste his time."

As the two turn back toward the Barolo side of the road, you drop a quick pace behind the ditched wine cart and slice the young driver's wrist cord free without a sound. "I was driving Durnell wine out of Barolo when they stopped me," he breathes, and slips after you into the brush above the bridge.

=== Move up toward the barn...
-> ba_fm_barn_approach

# ba_fm_bluff_pay
You flick two bright silver marks onto the flat coping stone of the bridge wall. "No need to make a cold night harder," you say evenly. "I have business with Lester Pym, not with you two."

The half-orc scoops the coins into his palm, bites one once, and jerks his chin toward the lighted barn. "Keep your hands where the boss can see them. Go on."

=== Walk up the lane toward the barn...
-> ba_fm_barn_approach

# ba_fm_bluff_disguise
set ba_fm_disguised
Your clothes and features blur into the clipped beard and dark blue riding cloak of an outrider for a Dunmow merchant, and you stride up to the tipped handcart as if you own the road.

The man on the parapet straightens at once. "Move the cart, you idiot, that's one of the Dunmow buyer's men!" The half-orc mutters a curse and hauls the wheel aside, waving you straight up toward the barn without another question.

=== Stride up toward the barn...
-> ba_fm_barn_approach

# ba_fm_bluff_fail
The half-orc narrows his eyes and steps forward off the cart wheel, raising the flanged mace. "Boss said nobody comes over this bridge till dawn, runner or no runner. Turn around or drop."

- Stand your ground and fight them on the bridge. -> ba_fm_bridge_fight
- Break past the arch and run for the barn. -> ba_fm_break_past

# ba_fm_bridge_ruse
You crouch just below the crest, eyeing the overturned cart and the black bend of the way behind the two guards.

- if known_minor_illusion: [Minor Illusion] Fake patrol wheels and a horn call. [DC 11] -> pass: ba_fm_ruse_mi_pass | fail: ba_fm_ruse_fail
- Rush the low side and shove the handcart down the bank. [STR DC 13] -> pass: ba_fm_ruse_str_pass | fail: ba_fm_ruse_fail

# ba_fm_ruse_mi_pass
set ba_fm_carter_freed
You flick your fingers toward the dark bend up the Langston road. Instantly the rattle of wagon wheels and two sharp blasts of a watch horn ring out from the shadows.

"Langston patrol!" the man with the sling hisses, leaping off the wall. Both road hands scramble down into the far trees to stay out of sight. You cross the open bridge in ten quiet strides, cut the young driver loose from the ditch, and pull him up onto the lane behind you. "Thanks. I was only driving wine out of Barolo," he gasps.

=== Head up toward the barn...
-> ba_fm_barn_approach

# ba_fm_ruse_str_pass
set ba_fm_carter_freed
? has_iron_crowbar: You wedge your iron prybar cleanly under the jammed axle of the tipped handcart and heave with all your weight.
? not has_iron_crowbar: You drop low behind the tipped handcart, hook both hands under the heavy oak axle, and heave with every ounce of weight in your legs.

The cart breaks free with a thunderous crash and tumbles straight down the steep creek bank, forcing both surprised guards to leap clear of the tumbling timber. While they scramble back up the muddy slope cursing, you slice the young driver's wrist rope loose and haul him over the far parapet ahead of them. "They've had me in that ditch since first light," he pants.

=== Move up toward the barn...
-> ba_fm_barn_approach

# ba_fm_ruse_fail
Your timing misses by two heartbeats. The man on the wall spots your shadow moving beside the stone wall and whistles sharp through his teeth; the half-orc swings his iron mace off his shoulder and charges straight toward you.

- Stand your ground and fight them on the bridge. -> ba_fm_bridge_fight
- Break past the arch and run for the barn. -> ba_fm_break_past

# ba_fm_break_past
set ba_fm_alarm
You duck a whistling sling stone, vault the broken cart tongue, and sprint up the road toward the barn while the half-orc shouts a warning after you into the night.

=== Reach the lane above the bridge...
-> ba_fm_barn_approach

# ba_fm_bridge_fight
[b]◈ BRIDGE FIGHT · LANGSTON ROAD[/b]

*(Live combat runs via `fight_library`, `combat_player_can_die true`, `combat_open_sky true`. Enemies: Half-Orc Maceman 16 HP AC 12 r1, Human Slinger 11 HP AC 11 r2.)*
? weather_wet: **Weather:** Open sky in rain (combatants start Wet).
? not weather_wet: **Weather:** Open sky, clear dusk.

Pick the fight outcome to test:

- Victory: clear the bridge and free the driver -> ba_fm_bridge_won
- Break off and push past up the lane (alarmed) -> ba_fm_break_past

# ba_fm_bridge_won
set ba_fm_bridge_cleared
set ba_fm_carter_freed
The half-orc drops hard across the broken cart wheel and the man with the sling throws it down and bolts into the scrub. Down in the ditch, the young driver blinks up at you as you slice the rope off his wrists.

"Thought they were keeping me and my Barolo wine there till noon," he breathes, rubbing feeling back into his hands. "Thank the gods you came down the road."

=== Move up the lane toward the barn...
-> ba_fm_barn_approach

# ba_fm_barn_approach
[b]◈ THE LANGSTON ROAD[/b]

Fifty paces up the lane stands the old wine barn, yellow lantern light spilling through its half-open cart doors and high loft shutters. The yard in front of it is churned to red clay under the cart ruts. Inside, voices rise and fall over the clink of wine cups.
? ba_fm_bridge_cleared: Down the slope, the stone bridge lies quiet. Nobody is left on it to run ahead and warn them.
? ba_fm_alarm: Somewhere down the lane, boots pound on the cart track. Whoever ran from the bridge is still coming, and the men inside will know you're coming soon.

*(Breather page in live game: `combat_engaged` is false here, so you can drink potions, apply bandages, or cast sidebar spells before stepping in.)*

? ba_fm_carter_freed: Beside you in the long grass, the young driver catches his breath and points toward a low timber hatch tucked into the stone side wall. "I know this old barn from two seasons back," he whispers. "There's a cellar barrel chute there that comes right up under the press floor. And if you need a second pair of hands at the door, I can grab something heavy and stand with you."

- if ba_fm_carter_freed: Ask the driver to back you up if steel comes out. -> ba_fm_carter_join
- if ba_fm_carter_freed: Send the driver back to Barolo and approach the barn. -> ba_fm_barn
- if not ba_fm_carter_freed: Move up to the barn. -> ba_fm_barn

# ba_fm_carter_join
set ba_fm_carter_ally
"Find something heavy and stay by the side door until you hear trouble," you tell him quietly. "Don't rush in ahead of me."

He pulls a heavy ash stake from a pile of fence rails by the ditch, tests its balance, and gives a tight nod. "I owe them for my ribs. I'm right behind you."

=== Approach the barn...
-> ba_fm_barn

# ba_fm_barn
[b]◈ THE OLD WINE BARN[/b]
set ba_fm_stage = 3
set met_lester_pym
set met_derrick_kestner

Inside the wide stone barn, twelve fresh oak barrels stand racked beneath a timber loft, each head burned with **House Durnell's** wheel-and-vine mark. Near the center, a squat iron brazier glows dull red, holding a long iron branding tool hot in the coals beside an open leather buying book and a small wooden strongbox.

Standing beside a tasting barrel is a lean human in his mid-forties with pale narrow features, thinning sandy hair parted flat, restless hazel eyes, and two silver rings on his fingers. He pours wine from an earthenware pitcher into a polished pewter cup for a composed middle-aged elf woman wearing a tailored dark blue riding coat.
? ba_sc_buyer_present: You know that lean face. It's the buyer from the mule cart behind Durnell's vines.

Watching from the cart door is a heavy-shouldered human in his late thirties with cropped dark hair, a twice-broken nose, scarred knuckles, and a warhammer hanging at his hip over battered studded leather. A scarred human with a handaxe in his belt stands near the stairs, and a third, holding a leather sling, crouches in the loft above.
? ba_fm_carter_ally: Out of sight by the side door, the young driver waits with his ash stake.

"You'll taste the chalk of the Barolo hills in that first cup, my lady," the lean dealer says smoothly. "Straight out of Cellan Durnell's own vault, twelve casks ready to load for Dunmow at first light."

The elf woman turns the cup slowly in her fingers. "We'll see, Master Pym."

? ba_fm_alarm: At the doorway, the broken-nosed man snaps his head up toward the sound of boots on gravel. "We've got company, Lester!" Pym whips around. "Hold that door, Kestner, don't let anyone spoil this!"
? not ba_fm_alarm and ba_fm_kestner_named: Broken nose, scarred knuckles, a warhammer at his hip: Odalie's Derrick Kestner. He leans against the doorpost with one hand near his warhammer, eyeing Lester Pym's strongbox with obvious impatience.
? not ba_fm_alarm and not ba_fm_kestner_named: "Keep your eyes on the yard, Kestner," Lester Pym murmurs sideways to the doorman. "The lady is about to sign."
? ba_sc_bribed and not ba_fm_alarm: Three silver marks out of Pym's purse already bought your silence behind Durnell's vines. A man who pays for quiet once will likely pay for it again, if you catch his eye before the elf woman drinks.

- Sabotage the tasting or slip the proof to the Dunmow buyer. -> ba_fm_climax_con
- Step into the lamplight and call Pym out. [Pers / Intim DC 14] -> pass: ba_fm_climax_turn | fail: ba_fm_climax_turn_fail
- Go straight in and take the barn by force. [Fight] -> ba_fm_barn_fight
- if not ba_fm_alarm: Catch Pym's eye and ask what your silence is worth. -> ba_fm_climax_bribe

# ba_fm_climax_con
? ba_fm_carter_freed: [b]◈ BARREL CELLAR[/b]
? ba_fm_carter_freed: You slip round to the low timber barrel chute the young driver showed you, ducking into the cool dark vault directly beneath the tasting floor where the mash vats sit.
? ba_fm_alarm: Every eye in the barn is on the front doors now, which leaves the racks along the wall unwatched.
? not ba_fm_carter_freed: You keep low behind the stacked barrels along the shadowed wall, gauging the reach to the tasting table, the hot brazier, and Pym's open buying book.

- Sour the pitcher or plant the iron and book. [Sl. of Hand / Stl DC 14] -> pass: ba_fm_con_pass | fail: ba_fm_con_fail
- if known_prestidigitation: [Prestidigitation] Turn the tasting pitcher sour unseen. -> ba_fm_con_presti

# ba_fm_con_presti
set ba_fm_used_presti
? ba_fm_carter_freed: From the dark beneath the press floor, you trace the silent snap of Prestidigitation up through a gap in the boards toward the open earthenware pitcher on the tasting barrel.
? not ba_fm_carter_freed: From ten paces back in the shadow of the barrels, you trace the silent snap of Prestidigitation toward the open earthenware pitcher on the tasting barrel.

No flame flickers and no hand moves near the table, yet a sharp, foul tang of boiled vinegar and rotten skins settles straight through the wine.

The Dunmow merchant lifts her pewter cup, takes one measured sip, and stops cold. Her eyes narrow as she spits cleanly onto the straw. "What in the name of the gods is this, Pym? Did you pour this out of a dirty stable jug?"

Pym's face goes white. "My lady, a bad cork, a dirty pitcher! Let me tap a fresh barrel..."

- if ba_fm_knows_flaw: Step out and point to the chipped leaf on the casks' brand. -> ba_fm_con_pass
- if not ba_fm_knows_flaw: Step out and press her to check the buying book now. [Pers / Ins DC 12] -> pass: ba_fm_con_pass | fail: ba_fm_con_fail

# ba_fm_con_pass
? ba_fm_carter_freed: You ease the chute hatch up behind the racks and climb out onto the press floor.
? ba_fm_knows_flaw: You step cleanly into the lantern light, tap the top leaf of the brand on the nearest cask, and lift Pym's open buying book onto the table before the Dunmow buyer.
? ba_fm_knows_flaw and ba_fm_used_presti: "Skip the fresh cask. That leaf is chipped, and so is the tool glowing by the tasting barrel. Read what he wrote: valley wine darkened with elderberry mash."
? ba_fm_knows_flaw and not ba_fm_used_presti: "Before you drink, my lady, see the nick in that leaf? It matches the iron he's heating. The rest is in his own hand: thin valley stock darkened with elderberry mash."
? not ba_fm_knows_flaw and not ba_fm_used_presti: You slip a fistful of raw sour mash into the tasting pitcher and lay his open accounts by the hot iron before the Dunmow buyer drinks.
? not ba_fm_knows_flaw and not ba_fm_used_presti: "Before you sign anything, see what's glowing in his brazier, and what he wrote on that page about where this wine came from."
? not ba_fm_knows_flaw and ba_fm_used_presti: You step out of the shadows and set Pym's open accounts beside the coals while the Dunmow buyer is still wiping her mouth.
? not ba_fm_knows_flaw and ba_fm_used_presti: "Don't wait for another cask. Check what he's heating over there, then read what he paid for this vintage."

? not ba_fm_used_presti: The elf woman takes one sip anyway, spits it onto the straw, holds her lantern to the glowing iron, and reads.
? ba_fm_used_presti: The elf woman sets her cup down hard on the barrel head, lifts her lantern to the smoking brand, and turns a leaf of the book.

Her voice drops ice-cold. "Forged Barolo marks, cheap mash, and a stolen house brand. Keep your twelve barrels of swill, Pym. By noon tomorrow every wine house between Langston and Dunmow will know your name."

She turns on her heel and strides out to her waiting carriage without a backward glance.

Lester Pym lunges after her, stammering excuses, until Kestner steps squarely into his path. Kestner kicks open Pym's wooden strongbox with a heavy boot, glances at the two lone silver marks inside, and pulls a crumpled paper debt slip from his coat.

"No Dunmow gold," Kestner says flatly, tearing the slip in two and tossing it into the brazier. "Boys, grab your gear. We're not bleeding in a ditch for a broke cheat."

Within a minute Kestner and his crew are gone into the night, leaving Pym pale and empty-handed while you quench the forged branding iron in a water bucket and tuck his buying book under your arm.

=== Head back to Barolo before dawn...
-> ba_fm_end_public

# ba_fm_con_fail
set enemy_adv
Your hand brushes the edge of the barrel head a heartbeat too slow. Beside the doorpost, Kestner's eyes lock straight onto your sleeve.

"Behind the racks!" Kestner barks, drawing his warhammer in one practiced swing. "Drop him before the buyer bolts!"

The Dunmow merchant cries out and rushes for the open cart door as Kestner's men close in from the stairs and the loft.

=== Defend yourself...
-> ba_fm_barn_fight

# ba_fm_climax_turn
? ba_fm_bribe_refused: You push Pym's pouch back against his chest hard enough to make the coins clink, and walk past him into the lamplight.
? not ba_fm_bribe_refused: You step straight into the ring of lantern light, planting your feet between the brazier and the cart door.

? boon_thaumaturgy: Your voice rolls off the stone rafters twice as deep as natural, rattling the pewter cups on the barrel head.
? ba_fm_knows_kestner_debt: "Before you pour another drop, Lester, tell Kestner how much real silver is sitting in that strongbox," you call out clearly. "He's holding paper slips while you try to pass off watered valley wine under a forged House Durnell brand."
? not ba_fm_knows_kestner_debt: "Before you sign anything, lady, check the hot branding iron sitting in his coals," you call out clearly. "Then ask him why a man selling Durnell's own wine needs Durnell's brand."

The elf merchant freezes with the pewter cup an inch from her lips, glancing straight at the glowing iron in the charcoal brazier, then at the frantic sweat breaking across Pym's brow.

"Shut him up, Kestner!" Pym snaps shrilly. "I'm paying you to hold this door!"

Kestner does not draw his hammer. Instead, he walks two slow paces past Pym, flips the latch on the wooden strongbox with the spike of his warhammer, and stares down at two lonely silver marks and a stack of blank debt slips.

"You told me the buyer had already paid half down," Kestner says in a dead, quiet voice.

"She is about to!" Pym pleads, grabbing Kestner's sleeve.

Kestner shrugs his hand off like wet mud and looks at the Dunmow buyer, who is already buttoning her dark blue coat. "Looks like your sale just died, Lester. Boys, pack up. I don't fight for paper."

The Dunmow merchant gives Pym one contemptuous look and walks out to her carriage, leaving Pym white-faced and alone as Kestner's men file out the cart door. You cool the forged branding iron in a water tub and lift the buying book off the barrel head.

=== Walk back to Barolo before dawn...
-> ba_fm_end_public

# ba_fm_climax_turn_fail
? ba_fm_bribe_refused: You push Pym's pouch back against his chest hard enough to make the coins clink, and walk past him into the lamplight. You point from the glowing brazier to his strongbox and call him out across the barn floor.
? not ba_fm_bribe_refused: You step into the lamplight and call Pym out across the barn floor, pointing toward the glowing brazier and his strongbox.

Pym barely flinches before barking back, "A drunken road thief trying to rob the buyer! Kill him, Kestner, and I'll add a crown on top!"

Kestner's jaw hardens. With his crew watching from the loft and the stairs, he cannot back down now. He swings his heavy warhammer off his hip and steps forward. "Wrong room to make a speech, friend. Take him!"

The Dunmow buyer gasps and flees out the cart door into the dark as steel clears leather.

=== Fight Kestner's crew...
-> ba_fm_barn_fight

# ba_fm_barn_fight
[b]◈ THE OLD WINE BARN[/b]

*(Live combat runs via `fight_library`, `combat_player_can_die true`, `combat_open_sky false`, `combat_leader_slot 1`, `combat_nonlethal_slot 1` (Kestner is knocked out, never killed). Enemies: Derrick Kestner `maceman` 26 HP AC 14 +5 atk r1 leader, Road Tough `axeman` 15 HP AC 12 +4 atk r1, Loft Lookout `slinger` 11 HP AC 11 +4 atk r2. Fixed terrain: barrel racks cover pos 4, loft high ground pos 5, brazier fire pos 3. Death: "Derrick Kestner's crew", The Old Wine Barn.)*
? ba_fm_alarm: *(Reinforcement: Bridge Guard `maceman` 14 HP AC 12 arrives Round 2: "The half-orc from the bridge shoulders through the cart door, breathing hard, mace already swinging.")*
? ba_fm_carter_ally: *(Ally: Young Driver `guard` 16 HP AC 12 +4 atk r1.)*
? enemy_adv: *(Initiative: Enemy Advantage.)*

Pick the fight outcome to test:

- Victory: Derrick Kestner falls and the rest of the crew runs -> ba_fm_barn_after
- Victory: Derrick Kestner falls with every one of his crew down -> ba_fm_barn_win_all
- if ba_fm_carter_ally: Victory, but the young driver was knocked down -> ba_fm_barn_win_driver_down
- Break off and flee into the dark -> ba_fm_fled_barn

# ba_fm_barn_win_all
set crew_down
-> ba_fm_barn_after

# ba_fm_barn_win_driver_down
set ba_fm_driver_down
-> ba_fm_barn_after

# ba_fm_fled_barn
You duck beneath a heavy swing, kick over a stack of empty staves to buy two heartbeats, and bolt out the open cart door into the dark hills. Behind you, Kestner shouts orders to bar the yard and hold the bridge until morning. You have neither the branding iron nor the buying book.

=== Walk back to Barolo empty-handed...
-> ba_fm_end_failed

# ba_fm_barn_after
set ba_fm_kestner_beaten
Kestner crashes heavily across the floorboards beside the charcoal brazier, his warhammer sliding out of reach.
? crew_down: Up in the loft, the lookout lies sprawled across the boards beside his sling.
? not crew_down: Up in the loft, the man with the sling drops it and scrambles out the loft shutter into the night.
? crew_down: The scarred man lies where he fell at the foot of the stairs.
? not crew_down: The scarred man by the stairs backs out into the yard with both palms raised.

Behind the tasting rack, Lester Pym drops to his knees beside his overturned strongbox, trembling and holding up both ringed hands. "Don't kill me! Take the brand, take the book, take whatever's in the box! Just let me walk out of here!"

Outside, the sound of carriage wheels fades rapidly into the night as the Dunmow merchant makes her escape.
? ba_fm_alarm and crew_down: The half-orc from the bridge lies still across the threshold.
? ba_fm_alarm and not crew_down: The half-orc from the bridge limps out into the night, clutching his arm.
? ba_fm_driver_down: Against the side wall, the young driver groans and pushes himself up onto one elbow, bloodied but breathing.
? ba_fm_carter_ally and not ba_fm_driver_down: Against the side wall, the young driver lowers his ash stake, breathing hard.

You cool the forged House Durnell branding iron in a water bucket, pocket Pym's buying book, and knock the plugs out of the fake barrels so nothing sells at dawn.

- Tie Pym up and leave him at the gate for Langston's patrol. -> ba_fm_pym_patrol
- Smash the forged iron flat and drive Pym off the road broke. -> ba_fm_pym_broke

# ba_fm_pym_patrol
set ba_fm_pym_fate = patrol
You bind Lester Pym's wrists tight with a length of cart cord and sit him down by the barn gate where the first riders of the morning will find him, a torn page of his own buying book tucked inside his collar so whoever takes him in has the whole case in hand.

=== Head back to Barolo at first light...
-> ba_fm_end_force

# ba_fm_pym_broke
set ba_fm_pym_fate = broke
You hammer the cooled brand flat against a stone block until the forged leaf is unrecognizable, then jerk your chin toward the lane. "Run, Lester. If you show your face in Barolo or Langston again, nobody will bother talking."

Pym scrambles to his feet without looking back and stumbles away into the night, broke and finished on the Vale wine roads.

=== Head back to Barolo at first light...
-> ba_fm_end_force

# ba_fm_climax_bribe
? ba_sc_bribe_face: Lester Pym knows your face the instant you step into the lamplight, and his smooth smile returns at once. He lays two fingers on Kestner's arm before the hammer can come up, breathes a word in his ear that the elf woman cannot hear, then tips his head toward the shadowed corner by the wagon rack.
? not ba_sc_bribe_face: You step into the lamplight just long enough to catch Pym's eye, then tip your head toward the shadowed corner by the wagon rack. His smile stays fixed for the elf woman, but his eyes flick to his strongbox, to the elf woman's cup, to Kestner's hammer, and back to you. You can see him work out what blood on this floor would cost him. "Keep the lady's cup full, Kestner," he murmurs, and follows you over.

You keep your ${weapon_prose} still. Out of the Dunmow buyer's hearing, Pym glances once over his shoulder at Kestner and dips into an inner coat pocket, nowhere near the strongbox.

"Eight bright silver marks," Pym says under his breath, pressing a heavy leather pouch straight into your palm.
? ba_sc_bribe_face: "Whatever Durnell or the village is paying you this time, this is more."
? not ba_sc_bribe_face: "Whoever sent you, Durnell or the village, this is more than they'll pay."

"Walk up the hill, tell them the barn was empty and the road crew cleared off before you got there. Tomorrow I'm on the road west and everyone keeps their skin."

- Pocket the pouch and walk away. [8 Silver Marks] -> ba_fm_bribe_take
- Refuse the money and call him out in front of the buyer. [Pers / Intim DC 14, Advantage] -> pass: ba_fm_climax_turn_refused | fail: ba_fm_climax_turn_fail_refused
- Shove the purse away and draw steel. [Fight] -> ba_fm_bribe_fight

# ba_fm_climax_turn_refused
set ba_fm_bribe_refused
-> ba_fm_climax_turn

# ba_fm_climax_turn_fail_refused
set ba_fm_bribe_refused
-> ba_fm_climax_turn_fail

# ba_fm_bribe_take
You weigh the pouch once in your palm, tuck it away, and step back out into the dark while Pym returns smoothly to his pouring.

=== Walk back to Barolo before dawn...
-> ba_fm_end_bribe

# ba_fm_bribe_fight
set enemy_adv
You shove the purse against Pym's chest and square up to him.

Pym stumbles back between the barrels. "Kestner! This one won't be bought!" Kestner already has his warhammer off his hip, and his men come down from the stairs and the loft. Behind them, the elf woman drops her cup and hurries for the cart door.

=== Defend yourself...
-> ba_fm_barn_fight

# ba_fm_end_public
*(Every ending runs the clock on to 07:00 the next morning. Pay and the bonus are given once: `ba_fm_reward_claimed`, `ba_fm_bonus_taken`.)*
? ba_fm_patron = durnell: [b]◈ DURNELL YARD[/b]
? ba_fm_patron = hobart: [b]◈ THE VILLAGE HEAD'S HALL[/b]
set ba_fm_ending = ruined_public
set ba_durnell_open
set ba_fm_stage = 5
set ba_fm_finished
set ba_fm_success

? ba_fm_patron = durnell: Morning light breaks over Durnell Yard as you lay the cooled forged branding iron and Lester Pym's buying book onto Cellan's workbench. When you finish telling how the Dunmow merchant walked out on Pym and how Kestner's crew left the barn without a fight, Cellan lets out a booming laugh that rattles the barn rafters.
? ba_fm_patron = durnell: "My real wagons rolled past that stone bridge an hour ago, and Margot has a runner on the road to the Dunmow merchant's inn in Langston," Cellan says, clapping your arm hard. "Once she hears what Pym tried, she'll want to taste the real thing. You didn't just save our shipment, ${name}, you may have handed House Durnell her contract."
? ba_fm_patron = durnell and ba_fm_knows_loan: Margot catches your eye from beside the barrels and gives a quiet, grateful nod. With the morning delivery safe, her father's Langston loan is covered without anyone on the hill ever learning how close the yard came to the edge.
? ba_fm_patron = durnell: Cellan counts seven bright silver marks into your palm. "And take a bonus for keeping it clean. Either roll a full cask of our good reserve wine onto your shoulder, or take one extra silver mark if your pack is already heavy."
? ba_fm_patron = hobart: Morning light filters through the study window as you lay the cooled forged branding iron and Pym's buying book across Hobart Thring's desk. Hobart reads the open page through his spectacles, then looks up with rare warmth.
? ba_fm_patron = hobart: "The bridge is clear, Barolo's wine carts rolled through before sunrise, and once the Dunmow buyer hears what Pym tried, she'll want honest Barolo casks," Hobart says, counting five silver marks out of the village chest into your hand. "Even Cellan Durnell stopped by my door ten minutes ago and grumbled that he owed you an open gate after all."
? ba_fm_patron = hobart: [b][🔓 Durnell Yard is open to you again][/b]

? ba_fm_bridge_cleared: Word of the fight at the stone bridge has reached Barolo ahead of you.
? ba_fm_carter_ally: The young driver tells anyone who will listen that he stood at the barn's side door with an ash stake, and never had to use it.
? ba_fm_carter_freed and not ba_fm_carter_ally: The driver you cut loose at the bridge is already back in Barolo, rubbing rope marks off his wrists.
? not ba_fm_carter_freed: When the crew scattered, they left the held driver in the ditch. He walks into Barolo an hour after you, cold and furious but whole.

? ba_fm_patron = durnell: [b][💰 Received: 7 Silver Marks][/b]
? ba_fm_patron = hobart: [b][💰 Received: 5 Silver Marks][/b]
? ba_fm_patron = hobart: [b][🔓 Durnell Yard is open to you again][/b]
[b][🌟 Heroic Inspiration +1][/b]

- if ba_fm_patron = durnell: Take the wine cask as your bonus. [20 lb] -> ba_fm_bonus_cask
- if ba_fm_patron = durnell: Take one extra silver mark instead. -> ba_fm_bonus_silver
- if ba_fm_patron = hobart: Replay draft from start. -> start

# ba_fm_bonus_cask
"I'll take the wine," you say, hoisting the hooped oak cask onto your shoulder. "Good Barolo reserve is always worth carrying."

Cellan grins and taps the bung tight. "Drink it or sell it in Port Valen, ${name}. Our gate is open to you anytime."

[b][🍷 Received: Wine Cask][/b]

- Replay draft from start. -> start

# ba_fm_bonus_silver
"My pack's heavy enough on these hills," you tell him. "I'll take the extra silver mark."

Cellan chuckles and flicks one more bright silver mark into your palm. "Smart. Our gate is open to you anytime, ${name}."

[b][💰 Received: 1 Silver Mark][/b]

- Replay draft from start. -> start

# ba_fm_end_force
? ba_fm_patron = durnell: [b]◈ DURNELL YARD[/b]
? ba_fm_patron = hobart: [b]◈ THE VILLAGE HEAD'S HALL[/b]
set ba_fm_ending = cleared_force
set ba_durnell_open
set ba_fm_stage = 5
set ba_fm_finished
set ba_fm_success

? ba_fm_patron = durnell: Morning finds Cellan and Margot waiting by the loading skids as you set the forged branding iron and Pym's buying book on a barrel head. Cellan turns the brand over in his hands and lets out a rough breath as you give him the plain account of the fight.
? ba_fm_patron = durnell: "Road's clear and my wagons just passed the bridge," Cellan says, counting seven silver marks into your palm. "My Langston order is safe, and you earned every copper. Shame the Dunmow buyer bolted when steel came out, though."
? ba_fm_patron = durnell: Beside him, Margot wraps the false brand in sacking, her brow creased. "Langston's watch will ask hard questions about bloodshed three miles outside town," she says quietly. "The Veyres and Hobart Thring won't warm to House Durnell faster over blood on the Langston road. Still, you kept your word, ${name}."
? ba_fm_patron = hobart: Morning breaks grey over the hall as you lay the forged branding iron and Pym's buying book on Hobart Thring's blotter. He listens carefully to the account of the barn fight, dipping his pen twice to write down Kestner's name.
? ba_fm_patron = hobart: "The bridge is open and our growers' carts got through," Hobart says, counting five silver marks out of the village chest. "The Dunmow buyer fled, and Langston's bailiffs will come asking questions before week's end, yet you did what the village paid you to do."

? ba_fm_patron = hobart: Margot Durnell is waiting just outside the study. "I heard what you told Hobart about the barn. Thank you for getting our wagons through."

? ba_fm_patron = hobart and not ba_sc_escaped: "I still wish you'd told me the truth about those barrels, ${name}. I'll tell the men at the gate to let you through. We'll see how things go."
? ba_fm_patron = hobart and ba_sc_escaped: "I was hard on you when you lost those casks, ${name}. I'm sorry. You're welcome back at the yard."

? ba_fm_pym_fate = patrol: A Langston patrol rider passes through the arch at mid-morning with Lester Pym roped behind his saddle.
? ba_fm_pym_fate = broke: Nobody on the Langston road has seen Lester Pym since he ran from the barn.
? ba_fm_bridge_cleared: Word of the fight at the stone bridge has reached Barolo ahead of you.
? ba_fm_driver_down: The young carter walks back with you, his ribs bound with your spare cloth, and swears he's had worse falls off a hay cart.
? ba_fm_carter_ally and not ba_fm_driver_down: The lad's ash stake came back from the barn split down the middle, and he tells the story to anyone who will stand still.
? ba_fm_carter_freed and not ba_fm_carter_ally: The driver you cut loose at the bridge is already back in Barolo, rubbing rope marks off his wrists.
? not ba_fm_carter_freed: When the crew scattered, they left the held driver in the ditch. He walks into Barolo an hour after you, cold and furious but whole.

? ba_fm_patron = durnell: [b][💰 Received: 7 Silver Marks][/b]
? ba_fm_patron = hobart: [b][💰 Received: 5 Silver Marks][/b]
? ba_fm_patron = hobart: [b][🔓 Durnell Yard is open to you again][/b]

- Replay draft from start. -> start

# ba_fm_end_bribe
[b]◈ BAROLO[/b]
set ba_fm_ending = sold_out
set ba_fm_stage = 5
set ba_fm_finished

You reach Barolo's arch as grey morning lifts over the terraces and report smoothly that the old barn stood empty and the road crew had already vanished before you arrived.

By mid-afternoon, the truth rides back from Langston faster than any wagon. Twelve casks of sour valley wine, dyed with berries and bearing House Durnell's burned mark, were sold and poured before Barolo's delayed carts reached the town square. Three Langston inns reject Cellan's genuine load on the spot. By dusk, word runs up the hill that Cellan Durnell had to sell two wagon teams to cover his Langston loan, Durnell Yard's heavy timber gate slams shut against you for good, and growers at Barolo Market curse falling prices for weeks.

? ba_fm_bridge_cleared: Nobody asks yet how a barn could stand empty while its bridge crew lay beaten on the road.
? ba_fm_carter_ally: The young driver waited at the side door the whole time. He saw you walk out with Pym's pouch, and now he won't meet your eye.
? not ba_fm_carter_freed: Around noon, the Durnell driver the crew held at the bridge limps home with rope marks on his wrists.

[b][💰 Kept: Pym's 8 Silver Marks][/b]
[b][🔒 Durnell Yard is shut to you][/b]

- Replay draft from start. -> start

# ba_fm_end_failed
[b]◈ BAROLO[/b]
set ba_fm_ending = failed
set ba_fm_stage = 5
set ba_fm_finished

You reach Barolo as morning breaks over the terraced hills, empty-handed and bruised. By noon the news comes up the Langston road: Kestner's crew held the stone bridge until sunrise, Pym sold his twelve fake barrels before Barolo's genuine wagons reached town, and nobody has seen him since.

? ba_fm_patron = durnell: Cellan Durnell hears you out in cold silence, snaps his leather purse shut without paying a copper, and orders his men to bar the timber gate behind you.
? ba_fm_patron = hobart: Hobart Thring closes his day book without opening the village chest. "Not a copper for an empty hand, ${name}," he says flatly. "Barolo will have to send a slow petition to Langston Hall and swallow the loss."

? ba_fm_bridge_cleared: Clearing the crossing bought nothing. With the barn still in Pym's hands, his crew was back on it within the hour.
? ba_fm_carter_ally: The young driver ran from the barn beside you, and limps the last mile with an arm over your shoulder.
? ba_fm_carter_freed and not ba_fm_carter_ally: The lad you cut loose on the road made it home ahead of you, at least.
? not ba_fm_carter_freed: Around noon, the Durnell driver the crew held at the bridge limps home with rope marks on his wrists.

[b][🔒 Durnell Yard is shut to you][/b]

- Replay draft from start. -> start

# ba_fm_end_late
[b]◈ BAROLO[/b]
set ba_fm_ending = failed
set ba_fm_stage = 5
set ba_fm_finished

? past_dusk: By the next morning the news comes up the Langston road: Kestner's crew held the stone bridge until sunrise, and Pym sold his twelve fake barrels before Barolo's genuine wagons reached town.
? not past_dusk: The news has already come up the Langston road: Kestner's crew held the stone bridge until sunrise, and Pym sold his twelve fake barrels before Barolo's genuine wagons reached town.

? ba_fm_patron = durnell: Cellan Durnell rode back through the arch with a split lip and no wine. He doesn't look at you, and Durnell Yard's gate stays shut to you after that.
? ba_fm_patron = hobart: Hobart Thring passes you in the lane and keeps his eyes on the cobbles. Barolo sends a slow petition to Langston Hall and swallows the loss.

The Durnell lad they held at the stone crossing limped home at noon with rope marks on his wrists.

[b][🔒 Durnell Yard is shut to you][/b]

- Replay draft from start. -> start
