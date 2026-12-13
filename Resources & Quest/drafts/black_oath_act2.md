# Act II: The Third Vote · Playable Draft

Play this draft from the Story Boards server (`/boards` -> `black_oath` -> **Play draft**, or `/draft?file=drafts/black_oath_act2.md`). Toggle `short_purse_failed`, `arrived_at_dusk`, `thaumaturgy_active`, `known_mage_hand`, or `known_grease` in the side panel to test build and state variations.

**Planned New Backdrops (2):**
- `black_oath_blind_arch` — Barrel-vaulted dry stone hall cut into the seawall off Lamp Stair; scarred oak table, four heavy chairs, hooded coal stove, iron-banded burial fund box on a stone block.
- `smuggler_barque_deck` — Fast two-masted smuggling barque deck at night; stacked weapon crates, rum barrels, hooded lantern amidships, raised back deck and hatches.

```play
let name = Rowan

# start
[b]◈ ACT II: THE THIRD VOTE · PLAY DRAFT[/b]

Pick which Act I state you are continuing from after Korrigan's third enforcer job:

- Clean Act I (Short Purse settled in full) -> setup_clean
- Messy Act I (Short Purse ended in failed_muscle) -> setup_failed_sp

# setup_clean
unset short_purse_failed
-> beat1_loft

# setup_failed_sp
set short_purse_failed
-> beat1_loft

# beat1_loft
[b]◈ THE GANGWAY LOFT[/b]

Korrigan drops the last of your copper onto the workbench and shuts the iron cashbox. He leans back against the timber, folding his thick forearms across his chest, and looks you over without his usual hurry.

"You've done enough work for us, ${name}," he says. "Got your hands bloodied enough to prove you can hold your own."

He jerks his chin toward the ladder and the damp walkways outside. "You're still working as an associate. Whenever you're ready to be Sworn, let me know. I'll walk you down to the First Chair myself."

-> beat1_loft_menu

# beat1_loft_menu
- "I'm ready now. Lead the way." -> beat2_walk
- once: "What actually changes once I'm Sworn?" -> beat1_ask_sworn
- "Give me a bit first. I want to check my gear." -> beat1_wait

# beat1_ask_sworn
"An associate gets paid by the job," you say, resting a shoulder against the roof post. "So what does swearing the Oath change besides heavier work?"

Korrigan lets out a short grunt. "Our street crews stop shaking you down after dark, for one. Your name goes into the burial fund, so if you get killed on a job or hung by the Watch, we pay to put you in proper ground instead of a pauper's pit."

He picks up his iron mace and turns it once in his grip. "More than that, you stop taking small errands off a bench. You hear real business from the Table itself."

-> beat1_loft_menu

# beat1_wait
"I'll take you up on it," you say, pocketing your coin. "Just give me time to square my gear first."

"Fair enough," Korrigan says, reaching for his whetstone. "Come back up whenever you're ready. Today or next week, makes no difference to me."

*(In the live game, this returns to Korrigan's loft menu and stays open even on `enforcer_daily_check`.)*

- Step back into the loft and tell Korrigan you are ready. -> beat2_walk

# beat2_walk
[b]◈ THE UPPER GANGWAYS[/b]

Korrigan hooks his mace through his belt loop, mutters two words to the watchers by the brazier, and leads you out onto the creaking walkways. He sets an unhurried pace down the outside stairs toward Lamp Stair, nodding once to a lookout perched on the corner rail.

The wind off the canal smells of salt mud and peat smoke. As the steps drop toward the granite wall, Korrigan glances over his shoulder.

"Edra already sent her approval ahead to the Table," he says, keeping his voice low enough not to carry off the boards. "With mine, that's two Chairs. You should be sworn in and done before the hour is out."

-> beat2_walk_menu

# beat2_walk_menu
- once: "So who sits at the head of the Table?" -> walk_ask_yara
- once: "You mentioned Edra and yourself. Who holds the third Chair?" -> walk_ask_cade
- once: "How does the Table actually divide things up?" -> walk_ask_oath
- "Let's get down to Lamp Stair." -> beat2_door

# walk_ask_yara
"Edra handles the accounts, and you run the enforcers," you say, matching his stride down the damp steps. "So who sits at the head of the Table?"

"Yara," Korrigan says. "Took over after old Cedric died. Born in Dredge-End, spent twenty years managing the burial fund and neighborhood collections under him. Quiet woman. Doesn't yell, doesn't rush, and doesn't forgive the same mistake twice."

-> beat2_walk_menu

# walk_ask_cade
"You mentioned Edra and yourself," you say, eyeing the granite seawall ahead. "You didn't say who holds the third Chair."

Korrigan gives a dry half-grin. "Cade. Runs our smuggling boats through the Silt-Gates and deals with the suppliers out in the marshes. Him and me stay out of each other's business, call it neutral."

His jaw tightens slightly. "Edra hates him, and he thinks Yara's too soft to run the brotherhood after old Cedric died. Just stay quiet if they're arguing when we walk in."

-> beat2_walk_menu

# walk_ask_oath
"I've only ever dealt with Hask, Edra, and you," you say, ducking under a low laundry line. "How does the Table actually run things down here?"

"Simple enough," Korrigan says. "Three Chairs split the real work: Edra handles the books and neighborhood dues, I run the enforcers and lookouts, and Cade runs the smuggling boats. First Chair holds the burial fund, settles arguments between us, and speaks for the brotherhood."

He glances back as you reach the lower flight of stairs. "When an associate comes up to be Sworn, the First Chair's vote doesn't count. You need two of the three Chairs to sign off, and the third doesn't have to agree. Long as they don't actively object, you're in."

-> beat2_walk_menu

# beat2_door
[b]◈ LAMP STAIR[/b]

You follow Korrigan off the last stair onto the narrow stone terrace under the seawall. He leads you past the blue-painted pawnshop, the green cellar door beneath its smoked-black lamp, and the heavy blue door with twin red lanterns, all the way to the far end where the granite wall bends inward.

Tucked into a narrow recess sits an ordinary heavy timber door under a red-shaded lamp just like half the others on the street. Nothing marks it. Korrigan doesn't touch the latch; he raps three slow knuckles against an iron stud near the hinge, pauses, and raps once more.

A narrow brass slit slides open at eye height. Heavy iron bolts grind back from inside, and the door opens onto a cramped stone entry room held by two heavy guards in boiled leather, a scarred human and a burly half-orc, with short spears propped beside a barred inner gate. The human clocks Korrigan, eyes you top to bottom, and pulls the inner gate wide.

=== Step through the inner gate...
-> beat3_argument

# beat3_argument
[b]◈ THE BLIND ARCH[/b]

The passage opens into a dry, curved stone hall built straight into the ancient seawall. Thick granite blocks block out every sound from the street outside. A hooded coal stove ticks quietly in one corner, and shaded tallow lamps hang on iron chains above a long, scarred oak table with four heavy chairs. Against the far wall sits an iron-banded chest on a low stone block, beside a barred side stair leading down toward the canal.

Two voices cut across the room before the inner gate clicks shut behind you.

"Fifteen gold crowns," a lean tiefling snaps, leaning both palms on the oak table. He is in his late thirties with weathered ash-grey skin, short dark hair swept back around dark horns with one chipped tip, a sharp jaw, and a pale scar curling beneath his left ear. He wears an oiled canvas coat over boiled leather, with a curved short blade belted at his hip. "Three crowns more than last month for the exact same weapons, drugs, and fen rum. They're squeezing us because they think we're weak!"

At the head of the table sits a sturdy dwarf woman in her late sixties, with weathered skin, thick grey hair braided and pinned tight at the nape with a bone pin, a pale scar crossing the bridge of her nose, and steady dark eyes. She wears a heavy dark wool coat over plain linen, with a ring of old iron keys at her belt. She does not raise her voice.

"Edra already sent up the extra three gold from Duckboard," she says evenly. "Pay the fifteen this run, bring the crates in dry, and keep the Watch out of our canal. We deal with the marshes once our own house is in order."

"In order?" The lean man laughs without humor. "We've lost respect out in the Sedge, Yara. Every smuggler on the river knows it. Cedric would never have paid a marsh crew three extra crowns just to buy peace!"

"Cedric is dead, Cade," Yara says flatly. "And starting a fight with our suppliers costs more than three gold."

Cade opens his mouth to fire back, then catches the scrape of boots by the doorway. Both heads turn toward you and Korrigan.

=== Step forward into the lamplight...
-> beat3_vote

# beat3_vote
The tension in the room stays thick, though Cade straightens off the table and folds his arms, his amber-grey eyes narrowing on you immediately.

"Bad timing," Korrigan says easily, stepping up beside the nearest chair. "Or good timing, if you two are done yelling. Yara, this is ${name}. The associate Edra and I put up to be Sworn."

Yara's dark eyes rest on you, steady and unhurried. "I know your name, ${name}," she says.

? short_purse_failed: "Edra says you get her night work done, though she wasn't quick to sign off after Orren's ramp went badly. Korrigan speaking up for the work you've done for him since is what changed her mind."
? not short_purse_failed: "Edra says you get her night work done and you handled the boat-shed trouble without bringing the Watch down on us. Korrigan says you don't fold when someone swings back."

"Edra sent her approval ahead before sunset," Yara adds, tapping a folded slip beside the lamp. "With Korrigan standing here beside you, that's two Chairs."

"Hold on." Cade steps around the corner of the table into the middle of the room, his jaw still tight from the argument. "Two Chairs is enough to bring him in here. It doesn't swear him in if the third Chair objects."

Korrigan's brow drops. "Don't start, Cade. You don't even know him."

"That's my point!" Cade snaps back, pointing two fingers at you. "I don't know him. Edra vouched for him from her desk, and you vouched for him over street work. Neither of you has seen him hold his nerve outside Dredge-End. I'm objecting."

Yara doesn't blink. "You know Oath law as well as I do, Cade. My vote doesn't count toward his two, and your objection keeps him stuck at associate. You're only using that rule because you're angry about the suppliers in the Sedge, not because of ${name}."

"Using Oath law out of spite is cheap, Cade," Korrigan adds, his voice dropping. "You and I stay out of each other's business. Don't make me start getting into yours."

For three long seconds nobody moves. Cade looks from Korrigan's hard stare to Yara's calm face, then back to you.

"Fine," Cade says coldly. "You want me to drop my objection? Then let me see who I'm letting in. One of my boatmen died last week, so I'm down a hand. Ride with me as muscle on my next pickup from the ship coming out of the marshes. Bring the load back whole, and I'll drop the objection myself."

-> beat3_vote_menu

# beat3_vote_menu
- once: "Before I climb into your boat, how did your last man die?" -> veto_ask_dead_hand
- "You're taking your argument with Yara out on me. Fine, I'll ride." -> veto_push_cade
- "Name the night and the spot. I'll be there." -> veto_accept_flat

# veto_ask_dead_hand
"Before I climb into your boat," you say, keeping your eyes steady on Cade, "how did your last man die?"

Cade doesn't flinch. "Slipped off a wet pier near the Silt-Gates in the dark and cracked his skull on a piling. Nothing fancy about it. Clumsy men die fast down here, and I need a fourth hand who can stay upright."

-> beat3_vote_menu

# veto_push_cade
"You're angry about three gold crowns and taking it out on me," you say evenly, meeting Cade's stare. "Fine. If riding one pickup gets you to drop the objection, I'll take the job."

Cade's mouth curls in a sharp, humorless smirk. "At least he talks straight. Better than half the runners Edra sends up from Duckboard."

Korrigan shakes his head, though a faint grin touches his scarred jaw. "Simple enough work, ${name}. Just a night pickup off a smuggling ship out of the marshes. Keep your eyes open and bring it back."

-> beat3_terms

# veto_accept_flat
"Fair enough," you say cleanly. "You don't know my work, so watch it yourself. Tell me when we go."

Yara inclines her head once, pleased you didn't turn it into another shouting match. Korrigan claps a heavy hand briefly on your shoulder. "Simple enough work, ${name}. Just a night pickup off a smuggling ship out of the marshes. Get it done and he's got no excuse left."

-> beat3_terms

# beat3_terms
Cade checks the clasp on his coat collar and heads for the inner gate.

"Tideday, after dark," Cade says over his shoulder. "Foot of Lamp Stair, down at the seawall water-gate steps. Come armed and don't be late. If you're not there when the tide comes in, we leave without you."

He lets the heavy door swing shut behind him.

Yara watches the gate settle, then looks back to you. "The Blind Arch stays closed to you until Cade drops his objection," she says calmly. "Bring his cargo back whole on Tideday night, ${name}. Then we finish what Korrigan brought you here for."

[b][Quest Started: The Third Vote | Meet Cade at Lamp Stair's water-gate on Tideday Dusk or Night][/b]

=== Head down to Lamp Stair on Tideday...
-> beat4_watergate

# beat4_watergate
[b]◈ LAMP STAIR WATER-GATE[/b]

Stone steps drop off the far end of Lamp Stair down beneath a low granite arch where brackish canal water laps against the seawall footings.

Moored in the shadow sits a broad, flat-bottomed smuggling boat built for heavy cargo, its six oars wrapped in greased cloth so they won't creak. Three men sit hunched along the wooden benches in dark wool caps and heavy oiled coats, two lean humans and a stocky dwarf, with heavy clubs resting between their boots. Cade stands at the front bench with one boot braced on the wet stone, watching the stairs.

? arrived_at_dusk: Twilight still hangs grey over the seawall, and the canal sits low against the mossy blocks. "Early," Cade mutters. "Wait twenty minutes under the arch until dark, when the high tide comes in deep enough to float us past the gate."

? not arrived_at_dusk: Full night presses down over the harbor, and high tide fills the seawall cut deep enough to float the heavy hull clear.

Cade looks you over once in the dim red light spilling from Lamp Stair above. "Once we push off, there's no turning back until the load is in this boat. You ready?"

- Step into the smuggling boat and push off. [Point of No Return] -> beat4_rowing
- "Give me a minute. I want to check my kit first." -> beat4_hold

# beat4_hold
"Five minutes," Cade grunts, folding his arms against the chill. "Don't miss the tide."

- Check your gear and step back down to the boat. -> beat4_watergate

# beat4_rowing
You step down onto the damp boards of the cargo boat and take a seat on the front bench across from Cade.

? arrived_at_dusk: You wait twenty quiet minutes under the stone arch as the last grey drains out of the sky and the incoming high tide lifts the flat bottom off the mud.

With a low whistle from Cade, the rear rower pushes off against the stone wall. The broad boat glides silently beneath the lifted water-gate and out into the black water of Port Valen's harbor. The city's quay lanterns shrink behind you into scattered yellow pinpricks through the mist.

For twenty minutes, only the soft dip of wrapped oars and the slap of chop against the planks break the dark. Ahead, riding low at anchor outside the outer reef, a fast two-masted sailing ship shows two shaded green lanterns along its side: a barque with a narrow hull built for speed runs out of the Great Sedge.

- Watch Cade and his crew as the barque looms closer. [Per / Ins DC 12] -> pass: beat4_notice_pass | fail: beat4_notice_fail
- Keep your eyes on the dark water and the ship's deck. -> beat4_notice_skip

# beat4_notice_pass
set saw_cade_prep
You watch Cade's hands instead of the ship. He isn't checking the heavy coin pouch clipped inside his coat. He is easing the curved blade loose in its sheath, sliding a second knife into his boot, and quietly passing weighted iron-headed clubs along the floorboards to his three men.

Near the back bench, the dwarf shifts his grip on the oar and murmurs low, "Boss... did you leave Edra's extra three crowns behind?"

Cade's jaw locks. He doesn't look back. "Shut up and row," he clips out.

You let out a slow breath into the fog. Cade left the extra three gold behind on purpose. This isn't going to be a quiet pickup. [b](Advantage on your opening move aboard the barque)[/b]

=== Pull alongside the barque...
-> beat5_barque

# beat4_notice_fail
The mist lies thick across the benches, and the steady rhythm of the oars hides whatever passes between the crew behind you. Cade stares straight ahead at the barque's green lanterns, unreadable in the dark, one hand resting loose on the side rail.

=== Pull alongside the barque...
-> beat5_barque

# beat4_notice_skip
You keep your eyes locked on the barque's dark hull and the shadows moving behind its rail, measuring the climb up the rope ladder as the boat bumps softly against the tarred timber.

=== Pull alongside the barque...
-> beat5_barque

# beat5_barque
[b]◈ THE BARQUE DECK[/b]

A rope ladder drops over the ship's low side. You climb up behind Cade while his three men tie the smuggling boat close along the hull and follow you onto the damp pine planks.

In the middle of the deck, a single hooded lantern lights a neat stack of cargo under tarred canvas: three long iron-bound crates, four dark barrels smelling of cheap rum, and two tight waxcloth bundles tied with black cord.

Four crewmen wait around the mast and cargo: two lean humans, a wiry half-elf, and a heavy-jawed half-orc in patched leather coats and knee-high greased boots, holding short axes, heavy knives, and iron-tipped boat poles. Back on the raised rear deck stand two more watching from above. The taller one is a thick-chested, grey-bearded human man in his fifties wearing a long dark oiled coat, faded blue tattoos across his throat, and a heavy curved sword at his waist. Beside him stands a gaunt, scarred elf leaning on a long iron hook.

"Fifteen gold crowns," the bearded man calls down in a flat, gravelly voice. "Toss it up, and your boys can lower the crates."

Cade pulls a tied leather pouch from his coat and pitches it onto the raised deck. "Twelve," Cade says coldly. "Same rate Cedric paid for ten years. Take it and sail home."

The captain unties the cord, tips the gold into his palm under the rear lantern, and counts slow. He knots the pouch shut, tucks Cade's twelve crowns straight into his own belt, and looks down with eyes hard as river flint.

"Three gold short," he says softly. "New price is fifteen, and you tried to cheat me in front of my crew. We're keeping your twelve and throwing the five of you overboard. Kill them!"

"Try it," Cade snaps, his hand dropping straight to his blade.

Across the middle deck, the four crewmen in greased boots surge forward with weapons raised. Beside the forward deck hatch, the half-elf puts a brass whistle to his lips to call the rest of the crew up from belowdecks. There is no backing down off this deck.

? saw_cade_prep: You saw this coming from the boat. Your feet are already set before the first blade clears leather.

- Jam the forward deck hatch before their reserves boil up. [Per / Inv / Athl DC 13] -> pass: prep_hatch_pass | fail: prep_fail
- if known_mage_hand: [Mage Hand] Slam the iron bolt across the forward deck hatch. -> prep_hatch_pass
- Cut a cargo lashing and spill lamp oil under their boots. [SoH / Surv DC 13] -> pass: prep_oil_pass | fail: prep_fail
- if known_grease: [Grease] Coat the deck planks under their front line. -> prep_oil_pass
- Step into the lantern light and rattle their nerve. [Intim / Dec DC 13] -> pass: prep_rattle_pass | fail: prep_fail
- Say nothing and step straight in beside Cade. -> prep_direct

# prep_hatch_pass
set prep_edge = hatch
You move before the whistle finishes blowing, driving a loose iron pin straight through the latch ring of the forward deck hatch and dropping low behind the stacked weapon crates. Belowdecks, fists hammer furiously against the jammed wood.

[b][Deck Edge: Wave 1 reinforcements delayed to Round 3 | Cover at Lane 3][/b]

=== Defend the deck (Wave 1)...
-> wave1_fight

# prep_oil_pass
set prep_edge = oil
With one sharp motion you send a heavy crate sliding into the front men's shins and spill a slick sheen of lamp oil across the wet pine right between them and the mast. Two of them curse and hit the planks hard on their knees before their weapons come up.

[b][Deck Edge: Frontliners start at -4 HP | Rain-safe Grease patch at Lane 4][/b]

=== Defend the deck (Wave 1)...
-> wave1_fight

# prep_rattle_pass
set prep_edge = rattle
? thaumaturgy_active: Your voice booms across the dark water like a harbor cannon, rattling the lantern glass and shaking the ropes overhead. "Three crowns isn't worth dying on these planks!" you roar. The nearest men flinch back a half-step, knuckles turning white on their grips.
? not thaumaturgy_active: You step squarely into the yellow lantern ring, utterly still, meeting the nearest crewmen's eyes one by one. "Your captain wants to die over three gold crowns," you say, your voice cutting clean through the chop. "You men sure you want to go down with him?" Two of them glance sideways at each other, their grips tightening too hard on their weapons.

[b][Deck Edge: First-turn Advantage | Frontliners shaken (-1 ATK)][/b]

=== Defend the deck (Wave 1)...
-> wave1_fight

# prep_direct
You plant your boots squarely beside Cade on the wet pine planks and meet the charging crew head-on as the whistle shrills across the dark water.

=== Defend the deck (Wave 1)...
-> wave1_fight

# prep_fail
set prep_edge = failed
The roll of the deck catches your heel at the worst possible second. The whistle shrills sharp across the water, and the nearest man lunges inside your reach before your guard finishes coming up!

[b][Prep Failed: Enemy crew gains opening Enemy Advantage][/b]

=== Defend the deck (Wave 1)...
-> wave1_fight

# wave1_fight
[b]Wave 1 · Middle Deck (Lethal Death Match)[/b]

**5 vs. 6** (`combat_player_can_die = true`, `combat_no_flee = true`, `combat_no_morale = true`, `combat_open_sky = true`)

- **Our Side (5):** You + **Cade** (26 HP, AC 14, +5) + 2 Oath Deckhands (18 & 16 HP) + 1 Oath Slinger (14 HP).
- **Their Side (6):** 4 crew on deck (knifeman, axeman, spearman, rigging slinger) + **2 reinforcements arriving Round 2** *(Round 3 if hatch jammed)*.

- Resolve Wave 1 -> win: mid_deck | die: barque_death

# mid_deck
The last of the middle-deck crew drops heavily onto the blood-slick pine. For three breathless seconds the only sound is ragged breathing and the slap of dark water against the hull.

Up on the raised back deck, the grey-bearded captain steps down the three stairs with his curved sword drawn, the scarred elf with the iron hook right beside him. Behind them, the rear deck hatch flies open and fresh boots hammer up the ladder from below.

"Gut them!" the captain bellows. "Don't let one of them back into that boat!"

You have five seconds before they hit your line.

- Duck behind the stacked weapon crates for cover. -> mid_cover
- Shove a heavy rum barrel toward the rear stairs. [Athl DC 12] -> pass: mid_cask_pass | fail: mid_cask_fail
- if known_mage_hand: [Mage Hand] Tip a heavy rum barrel down the rear hatch. -> mid_cask_pass
- Shout to steady Cade's surviving men. [Pers / Intim DC 12] -> pass: mid_rally_pass | fail: mid_rally_fail
- Press straight into the captain's charge. -> mid_direct

# mid_cover
You drop low behind the iron-bound weapon crates, using the thick oak to block the bowman climbing onto the rear rail.

[b][Wave 2 Edge: Cover at Lane 3][/b]

=== Face the captain (Wave 2)...
-> wave2_fight

# mid_cask_pass
You put your shoulder into a full rum barrel and send it crashing straight down the open rear hatch. Wood splinters and men howl below as the heavy barrel bowls through the climbers.

[b][Wave 2 Edge: Wave 2 Round 2 arrivals start at -4 HP][/b]

=== Face the captain (Wave 2)...
-> wave2_fight

# mid_cask_fail
The wet barrel skids wide across the slanted planks and thuds harmlessly against the side rail as the captain charges down onto the middle deck!

=== Face the captain (Wave 2)...
-> wave2_fight

# mid_rally_pass
"Hold the deck!" you bark over the wind, planting your boots squarely beside Cade's crew. "Keep them off the crates and drop their captain!"

Cade bares his teeth in a bloody grin, and the surviving men tighten their grips, closing ranks beside you.

[b][Wave 2 Edge: Surviving allies gain +1 ATK for Wave 2][/b]

=== Face the captain (Wave 2)...
-> wave2_fight

# mid_rally_fail
Your shout gets swallowed by the wind and the captain's roar as his crew slams into your line before anyone can catch their breath.

=== Face the captain (Wave 2)...
-> wave2_fight

# mid_direct
You don't wait for them to form up. You step forward over the fallen bodies to meet the captain head-on.

=== Face the captain (Wave 2)...
-> wave2_fight

# wave2_fight
[b]Wave 2 · Back Deck (Lethal Death Match)[/b]

**Surviving Crew vs. 4** (`combat_player_can_die = true`, `combat_no_flee = true`, `combat_no_morale = true`, `combat_open_sky = true`, 10 enemies total across both waves)

- **Their Side (4):** Bearded Captain (26 HP, AC 14, +5) + Elf Hookman (17 HP, AC 13, +4) + **2 reinforcements arriving Round 2** (archer + axeman).

- Resolve Wave 2 -> win: wave2_casualty_pick | die: barque_death

# barque_death
A heavy blow drives you down onto the wet pine planks. Above you, the dark sails wheel against a starless sky, and the cold taste of salt fills your mouth as the shouting fades into the rush of the tide.

[b][You Died on the Barque][/b]

- Retry from Beat 5 (barque standoff). -> beat5_barque
- Restart the draft from the beginning. -> start

# wave2_casualty_pick
*(Draft Preview Selector: pick how Cade and his 3 men finished Wave 2 to preview each aftermath branch.)*

- All 4 allies survived (+1 Heroic Inspiration) -> cas_all_lived
- Cade went down (survived) and 1 man died -> cas_cade_down
- Cade stood, 2 men died -> cas_hands_dead

# cas_all_lived
set battle_result = all_lived
unset hands_died
-> beat5_breakaway

# cas_cade_down
set battle_result = cade_downed
set hands_died
-> beat5_breakaway

# cas_hands_dead
set battle_result = hands_dead
set hands_died
-> beat5_breakaway

# beat5_breakaway
The grey-bearded captain hits the pine hard and lies still. Across the deck, the fighting dies away to heavy breathing, creaking ropes, and the dull slap of waves against the hull.

? battle_result = all_lived: You sweep the deck with a quick look. Cade is bleeding from a split brow, and all three of his men are bruised and panting, yet every single one of them is still on his feet. Nobody from Dredge-End is dying on this ship. [b][+1 Heroic Inspiration: All Hands Brought Home][/b]

? battle_result = cade_downed: You kneel beside the mast where Cade went down under a vicious cut to the ribs. He's still breathing, pale and cursing through clenched teeth as you haul him upright with one arm over your shoulder. By the side rail, one of his boatmen lies dead. You step over to the dead captain, slice Cade's leather pouch of twelve gold crowns off the man's belt, and press it into Cade's bloody hand.

? battle_result = hands_dead: Two of Cade's boatmen lie dead near the side rail. You help the survivor haul them clear of the tangled ropes so they won't be left behind on the barque.

? battle_result != cade_downed: Cade kneels beside the dead captain, slices his pouch of twelve gold crowns clean off the man's belt, and weighs the gold back in his palm with a cold, sharp grin. "Fifteen gold of weapons, rum, and poppy," Cade rasps, spitting blood over the rail. "And we kept our twelve. Lower the crates into the boat, move!"

? battle_result = cade_downed: Cade grips the pouch with shaking fingers, glaring down at the dead captain. "Fifteen gold of cargo, and we kept our twelve," he rasps. "Get the crates into the boat before a Watch cutter hears the noise."

Working fast in the dark, you lower the weapon crates, rum barrels, and waxed bundles into the broad smuggling boat. Before climbing down last, one of Cade's men cuts the anchor rope and looses the front sail. Within minutes the dark, silent barque catches the outgoing tide and drifts away into the harbor fog, leaving no fire or smoke to draw the Port Watch.

Thirty minutes of hard rowing brings the heavy hull back under the granite seawall at the foot of Lamp Stair. The moment a man waiting on the wet steps by the iron gate sees the blood on the boat and the full stack of crates, he puts a tin whistle to his lips and blows three sharp notes up into the dark walkways: blood on deck, full load, call the Table.

=== Unload the crates and climb into The Blind Arch...
-> beat6_ceremony

# beat6_ceremony
[b]◈ THE BLIND ARCH[/b]

Half an hour later, the crates are stacked dry in the cellar storeroom and you've washed the worst of the salt and blood off your hands at an iron bucket. Inside the stone hall, the whistle relay has done its work: all four Chairs sit around the scarred oak table under the shaded tallow lamps.

Edra sits to Yara's right in her plain dark coat, a heavy cloth-bound book resting flat before her. Korrigan sits to Yara's left, leaning forward with his forearms on the wood. Cade sits across from Yara, a fresh strip of boiled linen bound tight around his ribs.

? hands_died: Before anyone speaks your name, Yara unlocks the iron-banded chest against the far wall. She counts neat stacks of silver onto the oak beside Edra's open book, her face still, then shuts the iron lid. "For their families," she says quietly. "Before dawn. The fund pays what it owes." Nobody at the table argues.

Yara turns her steady dark gaze straight onto Cade. "You defied my order on the price, Cade," she says softly, "and turned a pickup into a ten-man fight outside the harbor."

"We brought back fifteen gold of goods and kept our twelve," Cade shoots back, though some of his usual sneer is gone. "Word hits the marshes by morning that the Black Oath won't be pushed around. You're welcome."

"We're not done talking about this," Yara says flatly. "Right now there's a vote on this table."

Cade looks across the oak straight at you.

? battle_result = cade_downed: "I went down behind that mast," Cade says bluntly, no pride left in the admission. "He cleared the back deck and dragged me into the boat. I'm dropping my objection."

? battle_result = all_lived: "Five of us against ten on their own deck," Cade says, resting his palms flat on the wood. "He didn't blink once, and every man I took out came back breathing. I'm dropping my objection."

? battle_result = hands_dead: "Ten armed crewmen on their own deck," Cade says evenly. "He held the line and didn't give an inch. I'm dropping my objection."

Cade reaches into his coat and counts eight silver marks onto the oak in front of you. "Your share off the shipment. You earned it."

Edra gives you a single approving nod and turns the heavy cloth-bound book toward the center of the table. Inside, rows of single first names run down the pages in dark ink, with no family names beside any of them. Beside the book rests a small, clean iron knife.

"Two Chairs in favor, none against," Yara says, rising to her feet. "Step up to the table, ${name}."

She nods toward the iron burial-fund box sitting open beside the book. "Take one silver mark off your stack and put it in the box. That pays for your grave if you die working for us, and it binds you to everyone else written in these pages."

You peel one silver mark off the eight Cade paid you and drop it into the iron box. It lands with a dull chime against the silver inside.

"Say the three lines," Yara says.

- Speak the Oath plain and steady. -> oath_say_plain
- Meet Cade's eyes as you speak the Oath. -> oath_eye_cade
- Look straight at Yara as you swear it. -> oath_nod_yara

# oath_say_plain
"I stand by the Table's word and I don't talk outside the brotherhood," you say evenly, your voice carrying clear off the stone vault. "I don't steal from the burial fund or bring the Watch down these stairs. When a sworn hand calls for a fight, I show up."

-> beat6_complete

# oath_eye_cade
You hold Cade's gaze across the oak as you speak. "I stand by the Table's word and I don't talk outside the brotherhood. I don't steal from the burial fund or bring the Watch down these stairs. When a sworn hand calls for a fight, I show up."

Cade holds your look without blinking, then gives a single slow nod.

-> beat6_complete

# oath_nod_yara
You look straight at Yara at the head of the table. "I stand by the Table's word and I don't talk outside the brotherhood. I don't steal from the burial fund or bring the Watch down these stairs. When a sworn hand calls for a fight, I show up."

Yara watches you for one quiet beat, then inclines her head.

-> beat6_complete

# beat6_complete
Edra dips her pen and writes one name on the next clean line: [b]${name}[/b].

You pick up the short iron knife, draw one clean nick across the ball of your left thumb, and press the dark red mark beside your name in the book. Yara locks the iron burial-fund box with a crisp turn of her key.

"It's done," Yara says. "You're Sworn, ${name}. The Blind Arch opens to your knock from tonight on. Get stitched up, get some sleep, and come back when you're steady."

Korrigan grins, knocking two knuckles against the oak. "Good to have you sworn in, ${name}."

[b][The Third Vote Completed | Black Oath Rank: Sworn | +7 Silver Marks (Net after 1s Burial Fund) | The Blind Arch Unlocked][/b]
? battle_result = all_lived: [b][Heroic Inspiration Awarded: All 4 Oath Hands Survived][/b]

- Stay a moment and talk with Yara. -> yara_talk_menu
- Restart the draft from the beginning. -> start

# yara_talk_menu
*(Post-Act II Hub Preview: Yara sits at the head of the scarred oak table under the shaded tallow lamps.)*

- once: "Korrigan mentioned Cedric. What kind of man was he?" -> yara_cedric
- once: "You treat that burial-fund box like it holds the whole brotherhood together." -> yara_purse
- once: "Cade ignored your order on the price and walked in grinning. You're letting that go?" -> yara_table
- Step back and finish the draft. -> start

# yara_cedric
"Everyone down here still talks about Cedric like he's standing behind the door," you say, taking a seat across from her. "What kind of man was he?"

Yara rests her scarred knuckles flat on the oak. "Hard, loud, and right often enough that nobody dared call him out when he was wrong. He built this hall out of an empty drain cellar and pushed the Gilded Scales out of Dredge-End."

Her eyes cool slightly. "He also drank himself into a bad winter lung and left half his captains thinking the only way to settle a three-crown argument is with a knife. I respect what he built. I'm not getting half of Dredge-End killed just to prove I'm as loud as he was."

-> yara_talk_menu

# yara_purse
"Most crews in this city split their coin and forget their dead by morning," you say, glancing toward the iron chest on the stone block. "You treat that burial fund like it's the most important thing in the room."

"It is," Yara says simply. "Take away the smuggling and the gangways, and Dredge-End still has fifty boatmen who know the Watch won't lift a finger when their roof caves in or a hull goes down. As long as that box pays out honest, those fifty men stay loyal and keep their mouths shut when a Watch patrol walks by. The day we cheat that fund is the day they start talking to the Watch."

-> yara_talk_menu

# yara_table
"Cade flat-out ignored your order on the price," you say, leaning back slightly. "Brought back a free load, sure, but he made his point in front of the whole Table. You're letting that slide?"

A faint, dry smile touches the corner of Yara's mouth. "Cade brought back fifteen gold of weapons and rum and drew no Watch patrol doing it. If I slap him down tonight, Korrigan thinks I'm petty and Cade's boatmen stop rowing. Better to let him feel proud for a week and remember who actually kept him alive on that deck."

Her steady dark gaze settles straight onto yours. "Which, as I hear it, was you."

-> yara_talk_menu