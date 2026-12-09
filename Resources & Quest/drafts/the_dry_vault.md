# The Dry Vault · Playable Draft

Play this draft from the Story Boards server (`/draft?file=drafts/the_dry_vault.md`). Toggle prior ward flags, tools, or spells in the side panel (`mw_rumor_daughters`, `silt_gate_quest_stage = resolved`, `has_lockpick_set`, `has_padlock`, `has_iron_manacles`, `known_disguise_self`, `known_minor_illusion`, `known_mage_hand`, `known_charm_person`, `roll_boon_used = thaumaturgy`) to test different builds and prior knowledge.

```play
let name = Rowan
let feet_prose = boots

# start
[b]◈ THE DRY VAULT · PLAY DRAFT[/b]

Pick which ending of [i]A Key for Every Door[/i] you are continuing from:
- Strategic (pattern book safe, buyer lead, Vael & Kess favor) -> route_sting
- Lawful (pattern book safe, thief & boy arrested, Vael & Kess favor) -> route_watch
- Pragmatic (took 4 silver, heard passphrase, Kess cold, Vael wary) -> route_cold
- Compromised: Copied (thief arrested, torn sheets passed to accomplice) -> route_copied
- Compromised: Stolen (thief escaped with the whole pattern book) -> route_stolen

# route_sting
set dv_entry_mode = sting
set a_key_resolution = strategic
set a_key_pattern_book = recovered
set has_passphrase
set dv_dummy_book
set a_key_runner_trust
set a_key_runner_done
set met_errand_boy_ned
-> dv_hook_close

# route_watch
set dv_entry_mode = watch_tip
set a_key_resolution = lawful
set a_key_pattern_book = recovered
set dv_watch_ready
-> dv_hook_close

# route_cold
set dv_entry_mode = cold_lead
set a_key_resolution = pragmatic
set a_key_pattern_book = recovered
set has_passphrase
set a_key_runner_trust
-> dv_hook_lantern

# route_copied
set dv_entry_mode = copied_race
set a_key_resolution = compromised
set a_key_pattern_book = copied
-> dv_hook_close

# route_stolen
set dv_entry_mode = stolen_race
set a_key_resolution = compromised
set a_key_pattern_book = stolen
-> dv_hook_close

# dv_hook_close
[b]◈ VAEL & SON, LOCKSMITHS[/b]

Charcoal heat and cold brass dust hang over Vael's front counter. Three people stand crowded around it. Master Vael has a ring of blank keys laid out beside a broken brass hasp, his jaw tight. Across from him stands a stocky woman in her thirties, short dark hair tucked under a plain wool cap, and a heavy canvas coat. Beside the doorway, Hesta Rook wraps her fingers around the cord at her throat. Mistress Kess leans against the frame with her arms folded.

Vael looks up as you step across the sill. "Good. ${name}, this is Ruth Hollis. Her father runs the general store up on Lantern Lane."

set met_ruth_hollis
Ruth gives you one sharp nod. "Vael already changed our vault bolt the night that boy came through your yard, so don't think the old man left his door open. Didn't stop whoever hired him from coming after us another way."

? dv_entry_mode = sting: Vael slides a thick brown book across the oak toward you. Its leather cover looks worn at the spine, though the pages inside are blank mill scrap. "I promised my shop was open when you were ready to hunt the buyer," he says. "That looks enough like my pattern book in dusk light to fool a greedy man by the fountain. And Ned, the boy Kess kept off the Watch sheet, gave us the wharf house names for that brass cord."

? dv_entry_mode = watch_tip: Kess unfolds a narrow paper slip from her pocket. "The Watch sergeant stopped by after morning bell," she says. "The thief you caught hasn't said a word in the cells, but the boy talked. He was hired by someone at one of the wharf shipping houses that tie brass cord around their errand boys' wrists. Sergeant Lund said his quay patrol will answer a whistle if you pin the buyer down with proof."

? dv_entry_mode = copied_race: Vael taps the broken brass hasp on the bench with two fingers. "I changed Kess's bolts and Hollis's vault the very next day. Half my other customers told me they weren't paying for new iron over a rumor." His voice goes flat. "Last night someone opened a customs cash-box down on the quay without leaving a scratch on the teeth. One of the pages that thief tore out and passed to that pail-carrier is already working."

? dv_entry_mode = stolen_race: Vael taps the broken brass hasp on the bench with two fingers. "I changed Kess's bolts first and Hollis's vault second, just like I said I would. Half my other customers refused to pay for new locks." His mouth twists. "Last night someone opened a customs cash-box on the quay and a chandler's strongbox off the trunk road. Not a mark on either bolt. Half the ward is whispering my locks are junk."

Ruth sets a splintered wedge of pine on the wood. "Someone tried the wooden rear shutter behind our store after dark. Didn't touch Vael's vault bolt, just pried at the alley window until a Watch lantern turned up the lane. On top of that, I returned from the quay with an empty cart again this morning."

Hesta speaks up from the doorway, her voice quiet and tight. "And I saw a stranger watching the tunnel arch from Conduit Square at dusk. Whoever paid for those copied keys isn't finished, ${name}. They still have my sister's little seal."

-> dv_briefing_menu

# dv_hook_lantern
[b]◈ HOLLIS & DAUGHTERS: GOODS[/b]

The smell of hemp rope, lamp oil, and cold tin fills the deep shop on Lantern Lane. Behind the long counter stands Hollis, broad in his pocketed canvas apron with a stub of chalk hanging from his string. Beside the stacked rope coils stands a stocky woman in her thirties, short dark hair tucked under a plain wool cap, and a heavy canvas coat. Hesta Rook waits near the bay window, her knuckles white around the cord at her throat.

Hollis raps his chalk against the plank when you step in. "There you are," he grunts. "Vael tells me you took silver off that thief in Locksmiths' Close and let him walk. Kess won't speak your name. Good. I don't pay in speeches anyway. I pay in coin, and you're the one who heard that errand boy shout my name."

set met_ruth_hollis
The stocky woman steps forward with a splintered wedge of pine in her hand. "Ruth Hollis," she says bluntly. "Vael already changed our iron vault bolt right after your mess in the close, so whoever wanted my father's coin couldn't walk through the bolt. Last night someone pried at our wooden rear shutter instead, and this morning I climbed up from the quay with an empty cart again."

Hesta glances at you from the window. "Nobody down at Locksmiths' Close wants to send for you after what happened, ${name}, so I came up here with Ruth. Whoever hired that boy still has my sister's seal, and you're the only one who heard the boy yell about the lion fountain."

Hollis folds his thick arms. "Five silver marks split between me and Vael if you find the bastard behind this and shut him down for good. Not a copper before it's done."

-> dv_briefing_menu

# dv_briefing_menu
- once: Ask Ruth about the empty carts on the quay. -> dv_ask_ruth
- once: Ask Hesta why her work slips and seal still matter. -> dv_ask_hesta
- once: Ask which wharf houses use that brass wrist cord. -> dv_ask_vael
- "I'll run the buyer down and end this." -> dv_accept
- "Give me a little time before I take this on." -> dv_decline

# dv_ask_ruth
? mw_rumor_daughters: "I heard talk in the Conduit Baths that you've come up the hill with an empty cart three times this season," you say, eyeing the splintered wood. "That's not bad luck, Ruth. Someone knows when you buy."
? not mw_rumor_daughters: "An empty cart doesn't happen by chance," you say, eyeing the splintered pine. "Someone at the docks is stepping in front of you."

Ruth's jaw sets. "Three times in four weeks. I reach the quay at first light for surplus rope and sailcloth, and every decent lot has been bought out ten minutes before I arrive. Whoever's doing it knows my buying hours, and now they're probing our alley."
-> dv_briefing_menu

# dv_ask_hesta
"Taking a silver purse makes sense," you say, looking over at Hesta. "Reading every work slip on a mint engraver's table and stealing a keepsake doesn't. What were they actually looking for?"

Hesta presses her lips together. "That's what keeps me awake. Vael makes the strongroom bolts for the mint, and the cash-boxes for the customs wharf. The three rooms they entered in Kess's house were Vael's senior apprentice, a customs man, and me." She lifts a hand to her collar. "I only engrave plates. I don't carry strongroom keys. Maybe whoever went through my room thought my sister's little engraved seal was a mint mark."
-> dv_briefing_menu

# dv_ask_vael
? a_key_runner_done: "Kess already mentioned three shipping houses down at the wharf use that knotted brass wrist cord," you say. "Which three?"
? not a_key_runner_done: "That boy wore brass cord knotted twice around his wrist," you say. "If that's a wharf mark, who uses it?"

? dv_entry_mode != cold_lead: Kess answers before Vael can. "Three shipping houses along the quayside lane just landward of the customs gate: Bell & Quay, Mallow Freight, and Rudge & Sons. Every one of them ties brass thread on their errand boys' wrists so warehouse porters let them through."
? dv_entry_mode = cold_lead: Ruth answers before Hollis grunts. "Vael told my father three houses down on the quayside lane use that double knot: Bell & Quay, Mallow Freight, and Rudge & Sons. They all sit just outside the customs gate where the switchback meets the docks."
-> dv_briefing_menu

# dv_decline
? dv_entry_mode != cold_lead: Vael sets his file down with a short clink. "Don't wait until half my trade is ruined."
? dv_entry_mode = cold_lead: Hollis rubs a figure off his slate with the heel of his hand. "Suit yourself. The offer holds while the lane holds."
- Return to route picker. -> start

# dv_accept
set dv_quest_stage = active
? dv_entry_mode = sting: You tuck Vael's dummy pattern book under your arm. "Three wharf houses by day, and the lion fountain after dusk. We've got both ends of the string."
? dv_entry_mode = watch_tip: "Three wharf houses by day, and a quiet watch on Conduit Square after dusk," you say. "Have Ruth watch their rear alley until I have a name."
? dv_entry_mode = cold_lead: "Five marks when it's done, and Hesta gets her seal back," you say. "I'll start with the wharf houses and the fountain drop."
? dv_entry_mode = copied_race: "If those torn pages are already turning locks, I won't waste daylight," you say. "I'll trace the brass cord on the quay and watch the square at dusk."
? dv_entry_mode = stolen_race: "If the whole book is out, the buyer is moving fast," you say. "I'll trace the brass cord on the quay and watch the square at dusk."
=== Begin tracking the buyer...
-> dv_trail_hub

# dv_trail_hub
[b]◈ THE LOCKSMITHS' CLOSE[/b]

The courtyard stays quiet behind its vaulted arch. Vael works behind his open grille with one eye on the passage, while Ruth Hollis checks in from Lantern Lane between deliveries.

? dv_creel_named: [b]Lead:[/b] Doran Creel, chief buyer at Rudge & Sons, has been buying ahead of Ruth and is short on his accounts before Master Rudge's audit.
? dv_rudge_found and not dv_creel_named: [b]Lead:[/b] The brass wrist cord traced back to Rudge & Sons on the quayside lane, though their gate man spotted you asking questions.
? dv_fountain_traced: [b]Lead:[/b] You traced the man in the grey coat from the lion fountain down to Rudge & Sons' side yard.
? dv_vault_prepped: [b]Prep:[/b] You read the chalk sighting marks behind Hollis & Daughters and know how the crew sets its watch.
? dv_alley_secured: [b]Prep:[/b] You fitted extra iron onto Hollis's rear shutter, narrowing the crew's options.
? dv_watch_ready: [b]Prep:[/b] A Port Watch patrol near the customs gate knows to move on a whistle.
? dv_creel_alerted: [b]Caution:[/b] Word reached the buyer that someone is poking around his yard.

- once: Trace the brass wrist cord at the Cargo Quay. [Day, ~30 min] -> dv_lead_wharf
- once if has_passphrase: Run the fountain signal after dusk. [Dusk/Night, ~45 min] -> dv_lead_fountain_sting
- once if not has_passphrase: Stake out the lion fountain after dusk. [Dusk/Night, ~45 min] -> dv_lead_fountain_stakeout
- once: Inspect Hollis's rear alley on Lantern Lane. [Optional, ~20 min] -> dv_lead_vault
- if dv_rudge_found or dv_fountain_traced: Move on Rudge & Sons' yard after dark. -> dv_approach
- Step back to the draft route picker. -> start

# dv_lead_wharf
[b]◈ CARGO QUAY[/b]

Below the switchbacks, the air sharpens with salt spray, wet hemp, and coal smoke. Just landward of the customs tower gate, three narrow stone and timber shipping houses face the dray road: Bell & Quay, Mallow Freight, and Rudge & Sons. Freight carts creak past the Weigh House while boys with canvas satchels dart between loading doors, brass thread knotted twice around their wrists.

Down by the customs arch, Dockmaster Harl Voss stands atop his crate calling hull numbers to a runner.

- Ask Voss and check the quay clearance sheets. [Invest DC 12] -> pass: dv_wharf_voss_pass | fail: dv_wharf_voss_fail
- Talk to the errand boys by the loading doors. [Pers / Ins DC 12] -> pass: dv_wharf_boys_pass | fail: dv_wharf_boys_fail
- Watch the loading yards from across the road. [Per / Stl DC 12] -> pass: dv_wharf_watch_pass | fail: dv_wharf_watch_fail

# dv_wharf_voss_pass
set dv_rudge_found
set dv_creel_named
set dv_books_found
set met_doran_creel
? silt_gate_quest_stage = resolved: Voss lowers his quill when he recognizes your face from the Silt-Gate business. "Quickly, then," he grunts, flipping his morning clearance roll open.
? silt_gate_quest_stage != resolved: You wait your turn behind two draymen and lay out the exact mornings Hollis's cart came up empty. Voss's sharp eyes flick down his morning clearance roll.

Every single small lot of surplus rope and sailcloth bought ahead of Ruth Hollis was cleared under one name: [b]Doran Creel[/b], chief buyer for [b]Rudge & Sons[/b]. Better yet, Voss points a stained thumb at two crossed-out cash lines in the margin. "Master Rudge's quarterly check comes up next week," Voss mutters. "Creel's been shuffling small lots through side slips to cover a hole in his accounts."
=== Head back up the switchbacks...
-> dv_trail_hub

# dv_wharf_voss_fail
set dv_rudge_found
set dv_creel_alerted
Voss barely spares you a glance before waving the next drayman forward. Trying to cross-check the loading doors yourself, you step right into the yard porter outside Rudge & Sons, who eyes your face hard and sends a boy running indoors before telling you the yard is closed to strangers. You know which house tied that brass cord, and now they know someone is asking.
=== Head back up the switchbacks...
-> dv_trail_hub

# dv_wharf_boys_pass
set dv_rudge_found
set dv_creel_named
set dv_books_found
set met_doran_creel
You catch two boys trading apple cores beside a stack of salt barrels, keeping your voice low and easy. Once you mention the brass cord and a skinny runner who took a job up in the Middle Ward, the smaller boy glances at Rudge & Sons' side door.

"That's Mister Creel's side work," he mutters. "Doran Creel, buys the rope and canvas for Master Rudge. Pays extra coppers if you run notes uphill and don't tell the front desk. Heard old Rudge's book man shouting at him yesterday about missing silver before the audit."
=== Head back up the switchbacks...
-> dv_trail_hub

# dv_wharf_boys_fail
set dv_rudge_found
set dv_creel_alerted
The older boy clams up the moment you mention the Middle Ward and bolts straight through the side wicket of Rudge & Sons. A moment later a thin man in a grey coat looks out through an upper shutter, catches sight of you standing by the barrels, and pulls the wood shut. You have the right house, and you lost your surprise.
=== Head back up the switchbacks...
-> dv_trail_hub

# dv_wharf_watch_pass
set dv_rudge_found
set dv_creel_named
set dv_books_found
set met_doran_creel
You lean against a mooring post across the dray road and watch all three doorways without hurrying. Bell & Quay and Mallow Freight run ordinary loads. At Rudge & Sons, a thin man in a grey wool coat with horn buttons steps out the side door, slips a folded note to two big men carrying oak clubs, and snaps at an older man with a slate who calls him "Creel" and warns him Master Rudge wants both buying books balanced by the week's end.
=== Head back up the switchbacks...
-> dv_trail_hub

# dv_wharf_watch_fail
set dv_rudge_found
set dv_creel_alerted
You linger across from Rudge & Sons a few minutes too long. One of the big men leaning by the side gate notices you watching, spits into the gutter, and walks straight indoors to tell whoever sits in the back office. You have the house, though the yard will be on edge tonight.
=== Head back up the switchbacks...
-> dv_trail_hub

# dv_lead_fountain_sting
[b]◈ CONDUIT SQUARE[/b]

Dusk settles over the Second Terrace. Drop-shutters bang down along the craft lanes, and the night Watch pair splits at the octagonal fountain before walking up Lantern Lane and the trunk road. Water splashes steady from the four bronze lion heads into the dark basins.

? dv_dummy_book: Under your arm sits Vael's dummy leather book, heavy enough to pass for the real pattern sheaf in lantern light.
? not dv_dummy_book: You carry a plain tied sheaf of folded paper under one arm, hoping the dim light around the basin does the rest.

You wait by the south spout, knock three times on the leather cover, and speak low across the running water: "Hollis keeps his coin dry."

- Sell the act and wait for the buyer to step out. [Dec / Perf DC 12] -> pass: dv_sting_pass | fail: dv_sting_fail
- if known_disguise_self: [Spell: Disguise Self] Blur your face and coat into a hired runner. -> dv_sting_pass

# dv_sting_pass
set dv_fountain_traced
set dv_creel_seen
A soft scrape of ${feet_prose} sounds from the shadow of the wash-house arch. A thin man in a grey wool coat with horn buttons steps half into the amber lantern glow, fingers tapping against a silver coin in his palm.

"You're late," he says, voice sharp and tight, eyes dropping straight to the leather cover. "And you're not the one I hired. Did he send you, or did the Watch get him?"

Before he can get close enough to open the pages, you feed him half a line about a close Watch patrol and step back toward the alley light. He hesitates one heartbeat, sees the square patrol turning back along the trunk road, and curses under his breath. "Not here. Side yard at Rudge & Sons, past midnight. Bring it there or get nothing." He pulls his collar up and hurries down the switchbacks, never noticing you match his pace twenty yards behind until he slips through Rudge & Sons' side gate.
=== Return to Locksmiths' Close...
-> dv_trail_hub

# dv_sting_fail
set dv_fountain_traced
set dv_creel_alerted
A thin man in a grey wool coat steps out of the wash-house arch, takes one look at the tied cover in your hands, and stops dead three paces short of the basin. His eyes flick to your face and drop to your ${feet_prose}.

"That's not Vael's binding," he snaps. He blows a short breath through his teeth, and two big men step out from beside the bakehouse wall just long enough to block the lane while the thin man turns briskly down the harbor switchbacks. You catch sight of him turning into the dray road beside Rudge & Sons before the dark takes him, and now he knows someone is running his own signal against him.
=== Return to Locksmiths' Close...
-> dv_trail_hub

# dv_lead_fountain_stakeout
[b]◈ CONDUIT SQUARE[/b]

Dusk drains off the slate roofs. Shutters drop along the square, horn lanterns come on along Lantern Lane, and the night Watch pair walks away from the octagonal fountain toward the trunk road. You settle deep under the overhang beside Mother Marda's banked bakehouse where the shadow runs thick, watching the four bronze lion spouts across the flags.

- Hold still in the eaves and watch the south basin. [Stl / Per DC 12] -> pass: dv_stakeout_pass | fail: dv_stakeout_fail
- if known_minor_illusion: [Cantrip: Minor Illusion] Tap three hollow knocks by the basin. -> dv_stakeout_pass

# dv_stakeout_pass
set dv_fountain_traced
set dv_creel_seen
Half an hour past the evening bell, a thin figure in a grey coat steps out of the wash-house passage and pauses by the south spout. From across the square you cannot make out his face, only the pale gleam of brass as someone steps up to meet him.
? dv_entry_mode = copied_race: The second figure carries two empty wooden water pails on a yoke: the same pail-carrier from Locksmiths' Close.
? dv_entry_mode = stolen_race: The second figure has the exact build and stride of the thief from Locksmiths' Close.
? dv_entry_mode = watch_tip: The second figure is a broad stranger who pockets something small and turns up Lantern Lane.

A coin purse changes hands without a raised voice. When the thin man turns down the switchbacks toward the docks, you stay in the dark and trail him all the way to the side gate of Rudge & Sons, just landward of the customs tower.
=== Return to Locksmiths' Close...
-> dv_trail_hub

# dv_stakeout_fail
set dv_fountain_traced
set dv_creel_alerted
A passing Watchman swings his lantern under the bakehouse awning to check the shutter chains, lighting you up for two seconds. Across the basin, a figure in a grey coat checks his stride beside the south spout, turns sharply on his heel without meeting anyone, and walks fast down the harbor switchbacks. You follow far enough to see him slip into Rudge & Sons' yard by the docks, though he glanced back twice before the gate shut.
=== Return to Locksmiths' Close...
-> dv_trail_hub

# dv_lead_vault
[b]◈ LANTERN LANE[/b]

Horn lanterns glow amber over every shopfront along the curving street. Ruth leads you into the narrow flagged alley behind Hollis & Daughters, where the wooden storeroom shutter sits bolted above a stack of empty twine barrels.

- Check the pry marks and alley walls closely. [Inv / Slgt DC 11] -> pass: dv_vault_inspect_pass | fail: dv_vault_inspect_fail
- if has_padlock: Fit your brass padlock onto the rear shutter hasp. [No roll] -> dv_vault_lock
- if not dv_watch_ready: Speak to the Watch patrol turning up the lane. [Pers DC 12] -> pass: dv_vault_watch_pass | fail: dv_vault_watch_fail

# dv_vault_inspect_pass
set dv_vault_prepped
? has_lockpick_set: Using your picks to probe the loose iron hinge pin, you spot what Ruth missed.
? not has_lockpick_set: Crouching beside the twine barrels, you spot what Ruth missed.
Three small white chalk dashes sit low on the alley corner wall, marking where a lookout stands to watch the square patrol, plus a loose cobble wedged under the side gate. You know how the buyer's hired men place their watch and how they move when cornered.
=== Head back toward the close...
-> dv_trail_hub

# dv_vault_inspect_fail
The alley stone is scarred from years of handcarts and iron wheel rims. Beyond the fresh pine splinters on the shutter edge, you find nothing useful to hold against whoever tried it.
=== Head back toward the close...
-> dv_trail_hub

# dv_vault_lock
set dv_alley_secured
You snap your heavy brass padlock straight through the iron shutter hasp and test the bar with both hands. It does not budge a hair. Ruth lets out a short breath. "That forces them to think twice about coming back here tonight," she says.
=== Head back toward the close...
-> dv_trail_hub

# dv_vault_watch_pass
set dv_watch_ready
You catch the two Watchmen as their lanterns round Lantern Lane and give them the plain facts: forged locksmith notices, pried shutters, and a wharf shipping house off the dray road. The older watchman nods once. "We'll pass word to the pair holding the customs gate," he says. "If a whistle blows by Rudge's yard tonight, they'll be inside the gate in thirty seconds."
=== Head back toward the close...
-> dv_trail_hub

# dv_vault_watch_fail
The watchman hears you out with his hand resting on his spear shaft and shakes his head. "Without a fresh break-in or a warrant from Sergeant Lund, the gate watch doesn't leave its post," he says. You will have to handle Rudge's yard on your own.
=== Head back toward the close...
-> dv_trail_hub

# dv_approach
[b]◈ RUDGE & SONS: YARD[/b]

Night hangs damp and quiet along the quayside lane. Fifty paces seaward, the customs gate stands barred under a single Watch lantern, a sentry in a thick wool greatcoat leaning beside the stone arch. Just landward of it sits Rudge & Sons: a narrow stone and timber shipping house with a plank side yard stacked high with rope coils and salt casks.

A thin ribbon of yellow lamplight leaks around the closed shutter of the back office on the yard's far side. By the side entrance, two big, broad men lean against a stack of timber, one turning an oak club slowly in his palms.
? dv_entry_mode = stolen_race: When the nearer man shifts under the hanging lamp, you recognize the plain wool coat from Locksmiths' Close. The thief who ran off with Vael's pattern book is still on the buyer's payroll.
? dv_creel_alerted: Neither man looks relaxed. Both keep scanning the mouth of the alley, and the office boards are hooked tight from inside.

- Slip across the timber stack and pry the rear window. [Stl / Slgt] -> pass: dv_app_stealth_pass | fail: dv_app_stealth_fail
- if known_mage_hand: [Cantrip: Mage Hand] Lift the rear window hook from outside. -> dv_app_magic_pass
- if known_minor_illusion: [Cantrip: Minor Illusion] Throw a Watch patrol's steps up the street. -> dv_app_magic_pass
- Bluff the gate men with Rudge's audit or the signal. [Dec / Pers] -> pass: dv_app_bluff_pass | fail: dv_app_bluff_fail
- if known_charm_person: [Spell: Charm Person] Talk the nearer man into opening the gate. -> dv_app_bluff_pass
- Step into the lamp and warn the hired men off. [Intimidation] -> pass: dv_app_intim_pass | fail: dv_app_intim_fail
- Kick the plank gate open and take them on your terms. [Fight] -> dv_app_force

# dv_app_stealth_pass
set dv_yard_toughs_up
? has_lockpick_set: You keep low behind the stacked rope coils, slip two slim steel picks under the iron window latch, and ease the frame open without a creak.
? not has_lockpick_set: You keep low behind the stacked rope coils, work a thin wedge under the loose window pin, and ease the frame open without a scrape.
Both hired men stay out by the street gate, unaware as you drop quietly onto the floorboards of the back office.
=== Confront the man at the desk...
-> dv_reckoning

# dv_app_stealth_fail
set enemy_adv
A dry barrel stave snaps loud under your ${feet_prose} halfway across the yard. Both men spin from the gate at once. "Hoy! In the yard!" The closer man lunges out of the shadow before you can square your footing.
=== Defend yourself...
-> dv_yard_fight

# dv_app_magic_pass
set dv_yard_toughs_up
Your spell works cleanly in the damp dark, pulling the two men's eyes down the empty street or lifting the wooden window hook from inside without a sound. You cross the yard unseen and slip straight through the back office frame while the hired men stay posted by the gate.
=== Confront the man at the desk...
-> dv_reckoning

# dv_app_bluff_pass
You walk straight up to the yard gate without hurrying, voice flat and crisp.
? dv_books_found: "Master Rudge's audit man sent me down from the Heights," you tell them evenly. "Your employer's two buying books don't match by fifty marks, and the Watch is already checking the customs gate. If you're waiting on Creel's silver tonight, you're standing in the wrong yard."
? not dv_books_found: "Three knocks and Hollis keeps his coin dry," you say quietly under the lamp. "Your boss's name is already on the Watch's sheet at the gate. Clear off while you can still walk out clean."

The man with the oak club looks from your face to the Watch lantern glowing fifty paces seaward at the customs arch, then spits onto the stones. "He told us it was quiet cargo work," he mutters to his partner. "Keep your silver, Creel." Both men shoulder past you and vanish up the switchbacks, leaving the back office door unguarded.
=== Open the back office door...
-> dv_reckoning

# dv_app_bluff_fail
The man with the oak club listens for three seconds, then laughs short and ugly. "Creel told us nobody comes through this gate after the evening bell unless they're carrying a key." He steps forward with his partner flanking wide.
=== Defend yourself...
-> dv_yard_fight

# dv_app_intim_pass
You step squarely into the yellow pool of the yard lamp and stop two paces off, shoulders level, meeting the nearer man's eyes without blinking.
? roll_boon_used = thaumaturgy: As you speak, the iron lantern above the gate flares bright white and your voice carries off the brick walls with an unnatural rumble that makes both men flinch back a step.
"The customs gate Watch is fifty paces behind me," you say quietly. "Walk out now, or bleed in this yard for a man who won't even pay your bail."

? dv_watch_ready: The two men trade one tight glance toward the Watch lantern down the lane, drop their grips, and back out onto the cobbles. The yard clears without a blow struck.
? not dv_watch_ready: The smaller man backs away fast and bolts up the street, leaving only the heavy man with the oak club between you and the office door.

- if dv_watch_ready: Open the back office door. -> dv_reckoning
- if not dv_watch_ready: Face the last guard in the yard. -> dv_intim_one_foe

# dv_intim_one_foe
set one_foe
-> dv_yard_fight

# dv_app_intim_fail
The man with the oak club does not blink. "Watch stays at its gate till dawn, friend, and there's two of us." Both men step forward to shut you down.
=== Defend yourself...
-> dv_yard_fight

# dv_app_force
You drive your shoulder into the plank side gate, slamming it back against the rope coils before either man can raise a shout. You have the opening step as they scramble off the timber stack.
=== Fight the yard crew...
-> dv_yard_fight

# dv_yard_fight
[b]◈ RUDGE & SONS: YARD[/b]

? one_foe: One broad, heavy man squares up across the wet cobbles with a weighted oak club.
? not one_foe and dv_entry_mode = stolen_race: The stranger in the plain wool coat from Locksmiths' Close draws a long knife while a heavy man beside him raises an oak club.
? not one_foe and dv_entry_mode != stolen_race: Two big men close in across the wet cobbles, one with a dock knife and the other with a weighted oak club.
? enemy_adv: [i](Enemy Advantage)[/i]
? dv_vault_prepped: [i](Your alley prep caught the second man out of position at Mid-Range)[/i]

- [Combat: Rudge's Yard Crew] -> won: dv_yard_win | fled: dv_end_failed | lost: dv_end_failed

# dv_yard_win
The yard falls quiet except for the slap of harbor water beyond the seawall. Both men lie groaning beside the stacked rope coils, done for the night. Behind the bolted timber door ahead, a chair scrapes hurriedly against floorboards.
=== Push into the back office...
-> dv_reckoning

# dv_reckoning
[b]◈ RUDGE & SONS: BACK OFFICE[/b]

set met_doran_creel
The narrow back office smells of damp ink, tallow, and cold salt air. A single oil lamp burns on a scarred oak desk beside an open iron strongbox. Behind it stands a thin man in his late thirties, clean-shaven, pale brown hair combed flat, wearing a grey wool coat with horn buttons. His fingers freeze over a stack of papers when you step inside.

On the oak blotter between you sits the whole story in plain view: Hesta Rook's sister's little engraved metal seal next to a dish of blackened wax, a square carved printing block bearing a crude copy of Vael & Son's shop mark, and two mismatched Rudge & Sons buying books lying open side by side with their margin columns crossed out and rewritten in fresh ink.
? a_key_pattern_book = copied: At the desk corner lie a fistful of torn pages covered in Vael's precise lock drawings and two freshly filed blank keys.
? a_key_pattern_book = stolen: At the desk corner lies Master Vael's thick leather pattern book, propped open with three freshly filed blank keys.

"Creel," you say, stopping a pace clear of the desk. "Doran Creel. Buying ahead of Ruth Hollis on the quay wasn't enough to plug Master Rudge's books before next week's audit."

Creel's jaw tightens. His eyes dart once to the shuttered window, then back to you. "That idiot I hired in Locksmiths' Close," he says, voice low and bitter. "I paid for lock patterns, not a woman's worthless trinket. Saw a little metal seal on a mint engraver's table, thought it was a mint coin stamp, and woke the whole close."

He breathes out slowly, reaching into his inside coat pocket with two fingers visible. He sets a heavy leather pouch down on the blotter. It lands with a dull, dense clink.

"Eight silver marks," Creel says quietly, tapping the edge of the pouch. "Every coin I scraped together to get upriver before Rudge checks the shelves. Take the silver. Take the girl's seal, the carved block, and the locksmith's pages. Leave me my two buying books to burn and let me reach the midnight barge. Nobody in the Middle Ward loses another copper."

- if dv_yard_toughs_up and not has_iron_manacles and not dv_watch_ready: Pin him to the desk before he bolts for his yard men. [Athl / Intim DC 12] -> pass: dv_end_watch | fail: dv_end_failed
- if not dv_yard_toughs_up or has_iron_manacles or dv_watch_ready: Hold him here and blow for the Watch at the customs gate. -> dv_end_watch
- if dv_books_found: Take his two buying books and hand them to Master Rudge at dawn. -> dv_end_rudge
- Take the eight silver marks and let him run for the barge. [8 SM] -> dv_end_hush

# dv_end_watch
set dv_resolution = watch
set dv_success
? has_iron_manacles: You snap your iron manacles over Creel's wrists before he can reach the lamp, keeping him seated by the desk while you step to the doorway and blow two sharp blasts toward the customs gate.
? not has_iron_manacles: You kick the office door shut, drop the iron latch, and hold Creel pinned behind his desk while you lean out the side shutter and shout down the lane to the Watch sentry at the customs arch.

Within half a minute, heavy boots pound up the cobbles. Two Port Watch officers step into the office with lanterns raised. One takes in the carved Vael & Son printing block, the mismatched buying books, and Creel's grey coat, and reaches for his own chain. "We'll take him from here," the older officer says flatly. "Leave the lock drawings and the woman's seal on the counter at first light if you're claiming them, or walk up to the close with us now."

=== Return to Locksmiths' Close at first light...
[b]◈ THE LOCKSMITHS' CLOSE[/b]

Morning light breaks sharp over the river cobbles. Inside Vael's open workshop, Hesta Rook holds her sister's little engraved seal in both palms for a long moment before sliding the cord back over her neck, her fingers steady at last.

Vael lays the carved printing block on his bench anvil and splits it cleanly in two with one flat strike of his hammer.
? a_key_pattern_book = copied: He checks every torn sheet you brought back, then locks them inside his iron chest. "Every customer on these pages can sleep easy," he says quietly.
? a_key_pattern_book = stolen: He runs his thumb down the leather spine of his returned pattern book, then walks outside and wipes the chalked question mark clean off his slate.

Down at the lodging door, Mistress Kess folds her hands over her register.
? dv_entry_mode = cold_lead: She meets your eyes squarely without looking away. "You left a loose end before," she says dryly. "You tied it off properly tonight. My door stays open to you."
? dv_entry_mode = sting: "With Creel in the cells, Ned can run honest wash-house bundles without looking over his shoulder," Kess says.
? dv_entry_mode = watch_tip: "The Watch sergeant sent word that the boy gets off with a magistrate's warning now that the buyer is caught," Kess says.

Ruth Hollis sets three silver marks onto Vael's counter from her father's purse. "Quay carts ran clean with a full load this morning," she says with a brief grin.
? dv_entry_mode = sting: Vael adds three silver coins of his own. "You took no pay before when you chased the lead instead of a purse," he says plainly. "Take six now. You earned every bit."
? dv_entry_mode = sting: [b][Reward: 6 Silver Marks | Buyer Arrested | Middle Ward Restored][/b]
? dv_entry_mode != sting: Vael lays two silver coins beside Ruth's share. "My locks held, my trade's clean, and the bastard's answering to a magistrate. Five marks, as agreed."
? dv_entry_mode != sting: [b][Reward: 5 Silver Marks | Buyer Arrested | Middle Ward Restored][/b]

- Play another route from the start. -> start

# dv_end_rudge
set dv_resolution = rudge_ruined
set dv_success
You sweep Hesta's seal, the forged printing block, and Vael's papers into your satchel, then pick up both mismatched buying books off the desk. Creel lunges half out of his chair. "Give those back! Rudge will have me on a debtor barge before noon!"

"You've got until first bell," you tell him coldly, backing out through the yard door with the books tucked tight under your arm. "After that, Master Rudge reads every page."

At seventh bell, when a heavy, older man with cropped grey whiskers and a thick brass key ring unlocks the front door of Rudge & Sons, you lay both books open on his counter step. Master Rudge checks two columns, his face draining pale under his whiskers. "Fifty-four marks skimmed off my own freight purse," he whispers, slamming the cover shut. "Get my yard men. Strip Creel's name off every quay roll in Port Valen, and send word to Hollis and that locksmith that Rudge & Sons settles its own messes."

=== Return to Locksmiths' Close...
[b]◈ THE LOCKSMITHS' CLOSE[/b]

By mid-morning, word from the quay has already climbed the switchbacks. Hesta Rook slips her sister's seal back onto its cord with a shaky laugh of relief. Vael splits the carved printing block on his anvil and burns the splinters in his charcoal hearth.
? a_key_pattern_book = copied: With the torn sheets back in his iron chest, he wipes the worry off his slate.
? a_key_pattern_book = stolen: With his leather pattern book back under his counter, he wipes the chalked question mark off his slate.

Mistress Kess gives a single crisp nod from the lodging step. "No Watch patrols on my porch, no court summons for the boy, and the man who paid for those keys is finished in Port Valen. Clean work, ${name}."

Ruth Hollis counts three silver marks from her father's purse onto Vael's counter. "Master Rudge sent an apology note and cleared our quay buying slots before third bell," she says.
? dv_entry_mode = sting: Vael sets three silver coins beside them. "You took no silver before when you chased the trail. Six marks, and my door's always open to you."
? dv_entry_mode = sting: [b][Reward: 6 Silver Marks | Creel Ruined by Master Rudge | Middle Ward Restored][/b]
? dv_entry_mode != sting: Vael adds two silver coins of his own. "Five marks, clean and settled."
? dv_entry_mode != sting: [b][Reward: 5 Silver Marks | Creel Ruined by Master Rudge | Middle Ward Restored][/b]

- Play another route from the start. -> start

# dv_end_hush
set dv_resolution = hush_silver
set dv_success
You lift the leather pouch off the blotter, weigh the eight silver marks in your palm, and stow it out of sight. With your other hand you sweep Hesta's little seal, the carved Vael & Son printing block, and any stolen lock drawings into your satchel, leaving only the two buying books on the desk.

Creel does not wait for you to change your mind. He drops the two books straight into his cold stove, strikes a spill to the pages, and slips out the back door by the canal toward the midnight barges without looking back.

=== Return to Locksmiths' Close at first light...
[b]◈ THE LOCKSMITHS' CLOSE[/b]

Hesta Rook cries out softly when you lay her sister's little seal on Kess's desk, catching it in both hands. Vael takes the carved printing block and smashes it flat on his anvil.
? a_key_pattern_book = copied: He checks every torn page you brought back before locking them away.
? a_key_pattern_book = stolen: He runs a hard thumb over his returned pattern book and wipes the question mark off his slate.

"And the man who paid for all of this?" Vael asks, eyes steady on yours.

"Gone onto a downriver barge before dawn," you answer plainly. "He won't be back in Port Valen."

Vael studies your face for two slow seconds, then shuts his iron chest with a sharp clack. "My locks are safe and the girl has her seal. That'll have to do, since I'm not paying full bounty for a buyer who walked away." Up on Lantern Lane, Ruth Hollis nods that the quay squeeze stopped overnight, though Hollis holds his silver box shut. Inside Terrace Lodgings, Mistress Kess drops her spare keys back into her iron tin and snaps the lid down without looking up.

[b][Reward: 8 Silver Marks | Stolen Property Returned | Buyer Escaped Justice][/b]

- Play another route from the start. -> start

# dv_end_failed
set dv_resolution = failed
set dv_ward_hit
You stumble clear of Rudge & Sons' yard into the dark quayside lane, breath sawing in your ribs. Behind the timber fence, orange smoke curls up through the office chimney as papers and carved wood catch fire in the stove. By the time a Watch lantern turns up from the customs gate, the back office stands empty, the stove full of black ash, and the back door swinging loose in the tide wind.

=== Face the morning in the Middle Ward...
[b]◈ THE LOCKSMITHS' CLOSE[/b]

Bad news climbs the switchbacks faster than you do. Before seventh bell, two men jumped Ruth Hollis's morning buying cart on the harbor road and took the store's silver box before she reached the quay. Up on Lantern Lane, Hollis bolts a second iron bar across his rear shutter in stony silence.

? a_key_pattern_book = copied: Worse, Vael's missing pattern sheets never turned up. Word spreads before noon that the buyer fenced them in Dredge-End on his way out of the city.
? a_key_pattern_book = stolen: Worse, Vael's leather pattern book never turned up. Word spreads before noon that the buyer fenced it in Dredge-End on his way out of the city, and two more Middle Ward shops cancel their orders before midday.

Inside Terrace Lodgings, Hesta Rook sets her room key neatly on Mistress Kess's register. Her sister's seal is gone for good, and she is packing her trunk before nightfall. Neither Kess nor Vael asks you to stay.

[b][Outcome: Creel Escaped | Hollis's Cart Hit | Hesta's Seal Lost | 0 Coin][/b]

- Play another route from the start. -> start