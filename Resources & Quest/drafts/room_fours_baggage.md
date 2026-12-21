# Room Four's Baggage · Playable Draft

Play this draft from the Story Boards server (`/draft?file=drafts/room_fours_baggage.md`). Toggle `has_lockpick_set`, `has_iron_crowbar`, `known_detect_magic`, `known_minor_illusion`, `known_message`, `known_grease`, `known_web`, `known_alarm`, `roll_boon_used` (type thaumaturgy), `weather_wet`, `weather_storm`, or `ht_gp_asked_self` in the side panel to test builds, tools, and weather.

```play
let name = Rowan
let weapon_prose = longsword
let known_names = Renata, Dray, Gault
let ending_ignores = ht_rb_ambush_ok, ht_rb_cart_ambush, ht_rb_chest_open, ht_rb_chest_pried, ht_rb_crake_alerted, ht_rb_crake_done, ht_rb_crake_scratches_seen, ht_rb_deal_open, ht_rb_declined, ht_rb_dm_checked, ht_rb_feigned_deal, ht_rb_found_slip, ht_rb_found_stamps, ht_rb_greta_done, ht_rb_greta_safe, ht_rb_heard_plan, ht_rb_holding_stamps, ht_rb_ladder_pulled, ht_rb_offered_buyout, ht_rb_read_letter, ht_rb_yard_scouted

# start
[b]◈ ROOM FOUR'S BAGGAGE · PLAY DRAFT[/b]

Level 3+ evening quest at The Golden Press in Hartwell (fires at Dusk or Night once `ht_rb_ready` is true). Pick how you want to start:

- The Golden Press, dry evening -> ht_rb_hall_entry
- The Golden Press, rainy night -> start_wet
- The Golden Press, stormy night (yard shutters barred) -> start_storm
- Start with Renata's bookkeeping background already known -> start_renata_known

# start_wet
set weather_wet
-> ht_rb_hall_entry

# start_storm
set weather_wet
set weather_storm
-> ht_rb_hall_entry

# start_renata_known
set ht_gp_asked_self
-> ht_rb_hall_entry

# ht_rb_hall_entry
[b]◈ THE GOLDEN PRESS[/b]

? weather_storm: The arched yard shutters are barred tight, and wind hammers across the tiled roof while the hanging lanterns sway on their chains.
? weather_wet and not weather_storm: Rain patters against the leaded windows and slicks the cobbles outside the stable arch.
? not weather_wet: Hanging iron lanterns lay warm amber pools across the flagstones and the red stair runner.

Renata Dray stands behind the oak counter with her brass cashbox locked and a single iron room key set out on the wood. Her pale-grey eyes move from a woman by the hearth to three men sitting near the stable arch.

The woman is in her late twenties, wearing a dusty brown wool cloak, both hands wrapped around a cold mug of tea she has barely touched. Across the room, a lean half-elf in a dark wool coat with brass buttons talks low with two heavy-shouldered men whose knuckles rest flat on the table.

- Ask Renata why she's watching those people. -> ht_rb_briefing
- Leave her to her guests and step away. -> ht_rb_leave_hook

# ht_rb_leave_hook
You leave Renata to watch the room and step back toward the street door. The woman and the three men stay put while the evening wears on.

- Return to draft start. -> start

# ht_rb_briefing
You step up to the oak counter and glance from the woman by the hearth to the three men by the arch. "Quiet crowd tonight, Renata," you say, keeping your voice low. "Looks like you're waiting for trouble."

Renata keeps her eyes on the half-elf. "Three nights ago a quiet man signed my book as Lukas," she says evenly. "No family name, didn't say his trade. Paid a week's silver up front and hauled a heavy wooden tool chest banded with iron up to Room Four."

"Let me guess. He isn't upstairs anymore."

"They pulled him out of the ditch outside the north gate two mornings ago," Renata says, tapping the loose iron key on the counter. "Broken neck, empty pockets. The watch called it a drunk's fall. Tomorrow at noon, the steward's man comes down from Hartwell Hall to claim whatever he left behind."

She tips her chin at the woman, then at the half-elf. "Since dusk, both of them have walked in describing Lukas and that exact tool chest. By the hearth is Greta Brent, claiming to be his sister from Dunmow. Says the chest holds their late father's engraving chisels. Over there is Martin Crake, waving a debt paper for forty silver marks."

"Forty silver is steep for a dead traveler," you say. "And collectors don't usually bring two heavies along after sundown."

? ht_gp_asked_self: "Ten years keeping books taught me what honest paper looks like, ${name}," Renata replies dryly. "His note has no witness signature and no mark from a steward's desk. And honest collectors go to Hartwell Hall in daylight."
? not ht_gp_asked_self: "I've read enough debt notes to spot a bogus one, ${name}," Renata replies dryly. "No witness signature, no mark from a steward's desk. And honest collectors go to Hartwell Hall in daylight."

"So why not lock the door and wait for the steward's man?" you ask.

"Because if I hand that chest to the wrong stranger tonight, the steward holds me liable for it tomorrow," Renata says, her jaw tight. "And if Crake's friends draw knives in my taproom, my regular guests leave and the watch padlocks my doors for a week taking statements. I'll pay you eight silver marks to go up to Room Four quietly, see what is actually inside that chest, and get all of them out of my inn before dawn."

-> ht_rb_briefing_menu

# ht_rb_briefing_menu
- once: Ask what Lukas did before he ended up in the ditch. -> ht_rb_ask_lukas
- once: Ask what Martin Crake said when he showed up. -> ht_rb_ask_crake
- once: Ask how Greta Brent found out her brother was here. -> ht_rb_ask_greta
- Take Room Four's key and handle it tonight. [8 Silver Marks] -> ht_rb_accept
- Take a little time to sort your gear first. -> ht_rb_delay
- Turn the offer down and step back. -> ht_rb_decline

# ht_rb_ask_lukas
"Did Lukas talk to anyone while he stayed here?" you ask. "Or leave anything else at the desk?"

"Hardly said ten words," Renata answers. "Paid in clean silver, asked when the next eastbound wagons rolled out past Langston, and stayed locked in his room. Two nights ago he dropped Room Four's key on my peg when he stepped out toward the cart gate, and never came back for it. His travel pack is still sitting beside the chest."
-> ht_rb_briefing_menu

# ht_rb_ask_crake
"And Crake? Did he make a scene when you told him no?" you ask.

"Hardly raised his voice," Renata says. "That's what worries me. He smiled, showed me that bogus debt note, and sat right by the arch where he can watch the stairs. His two men haven't finished a cup of ale in an hour."
-> ht_rb_briefing_menu

# ht_rb_ask_greta
"What about the woman by the hearth?" you ask. "If Lukas died two mornings ago, she got down from Dunmow awfully fast."

"She looked half-sick when I told her he was dead," Renata says, her voice dropping a little. "She didn't come here for a funeral, ${name}. She walked in asking if Lukas Brent was still in Room Four, and went white when I told her about the ditch. Either she's a fine actor or she rode down to warn him too late."
-> ht_rb_briefing_menu

# ht_rb_delay
set ht_rb_declined
"Give me a bit to check my pack first," you tell her, stepping back from the counter. "If Crake and his men mean trouble, I want to be ready."

Renata nods once and slips Room Four's iron key back into her waistcoat pocket. "Don't take till sunrise, ${name}. Once the hall empties out, I don't think Crake plans to stay polite."

*(Returns you to open Hartwell until you come back at Dusk or Night.)*

- Return to Renata's counter when ready. -> ht_rb_revisit
- Return to draft start. -> start

# ht_rb_decline
set ht_rb_declined
"Sounds like someone else's trouble," you say, stepping clear of the counter. "Call the gate watch if they start breaking chairs."

Renata's mouth flattens into a thin line, though she only dips her head. "Fair enough. Nobody's forcing you upstairs."

- Return to Renata's counter later that evening. -> ht_rb_revisit
- Return to draft start. -> start

# ht_rb_revisit
Renata still stands behind the oak counter with her cashbox locked, watching Greta and Crake's men. When you walk over, she lays Room Four's iron key back on the wood.

"Changed your mind, ${name}? Eight silver marks still stands if you sort Room Four out before dawn."

- Take Room Four's key and handle it tonight. [8 Silver Marks] -> ht_rb_accept
- Step away and leave it alone. -> start

# ht_rb_accept
set ht_rb_stage = 1
"Eight silver marks, and I want a head start upstairs before any of them notice," you say.

Renata slides the iron key across the oak under her palm. "Fourth door on the left, right above the stable arch. None of them have gone upstairs. Once you take that key, ${name}, we see this through till morning. Don't leave me holding half a mess."

You palm the key, wait until Crake's men glance toward the kitchen door, and head upstairs.

=== Go up to Room Four...
-> ht_rb_room4

# ht_rb_room4
[b]◈ ROOM FOUR: THE GOLDEN PRESS[/b]

Room Four is quiet and cool behind its oak bolt, a narrow shuttered window overlooking the cobbled stable yard below. The bed stands neatly made, untouched since two nights ago. Beside the foot rests a heavy wooden tool chest banded with iron, its brass hasp locked tight, with a worn canvas travel pack leaned beside it.

-> ht_rb_room4_menu

# ht_rb_room4_menu
- once: Search Lukas's canvas travel pack. [Inv / Per DC 13] -> pass: ht_rb_pack_pass | fail: ht_rb_pack_fail
- once if known_detect_magic and not ht_rb_chest_open: [Detect Magic] Check the tool chest for magical traps. -> ht_rb_chest_dm
- once if not ht_rb_chest_open and has_lockpick_set: [Lockpick Set] Pick the chest lock. [SoH DC 14, adv.] -> pass: ht_rb_pick_pass | fail: ht_rb_pick_fail
- once if not ht_rb_chest_open and not has_lockpick_set: Pick the chest lock. [Sleight of Hand DC 14] -> pass: ht_rb_pick_pass | fail: ht_rb_pick_fail
- once if not ht_rb_chest_open and has_iron_crowbar: [Iron Prybar] Pry the hasp open. [Athl DC 14, adv.] -> pass: ht_rb_pry_pass | fail: ht_rb_pry_fail
- once if not ht_rb_chest_open and not has_iron_crowbar: Force the brass hasp open. [Athletics DC 14] -> pass: ht_rb_pry_pass | fail: ht_rb_pry_fail
- once if ht_rb_chest_open and not ht_rb_found_stamps: Search under the tool tray. [Investigation DC 13] -> pass: ht_rb_search_pass | fail: ht_rb_search_fail
- if ht_rb_found_stamps: Decide what to do with the stamps and head downstairs. -> ht_rb_leave_room4
- if not ht_rb_found_stamps: Lock Room Four and head back downstairs. -> ht_rb_leave_empty

# ht_rb_pack_pass
set ht_rb_found_slip
You unbuckle the canvas pack and go through it carefully. Under a spare shirt and half a hard loaf sits an oily sharpening rag wrapped around a folded slip of paper, written in sharp, neat ink:

[i]Two steel stamps, horse on both sides. Fifty silver on delivery, ten paid up front. M.C.[/i]

Martin Crake didn't lend Lukas forty silver. He hired him to carve fake coin-stamps, and now he's calling the unpaid balance a debt. [b](Work slip found: signed "M.C.", proving Crake's debt note is a lie)[/b]
-> ht_rb_room4_menu

# ht_rb_pack_fail
You go through the canvas pack quickly, turning over a spare shirt, dry bread, and a dented tin mug. Everything looks like ordinary road kit, with nothing left behind to explain why three armed men want the chest beside it.
-> ht_rb_room4_menu

# ht_rb_chest_dm
set ht_rb_dm_checked
You hold your focus over the wooden chest and let the spell settle over the brass hasp and oak planks. No shimmer, no ward, and no hidden enchantment answers you. Whatever Lukas hid in this box is plain metal and wood. [b](No magical ward on the chest)[/b]
-> ht_rb_room4_menu

# ht_rb_pick_pass
set ht_rb_chest_open
You work the lock patiently until the brass pin clicks back without scratching the hasp. Inside rests a removable wooden tray packed with worn steel engraving chisels, a small leather sharpening strop, and a cloth pouch holding three silver marks.
-> ht_rb_room4_menu

# ht_rb_pick_fail
The brass pin sticks halfway and snaps back with a sharp click, jamming the narrow keyhole. No picking it clean now. If you want inside before heading downstairs, you will have to force the iron hasp.
-> ht_rb_room4_menu

# ht_rb_pry_pass
set ht_rb_chest_open
set ht_rb_chest_pried
You brace your weight against the brass hasp and lever the staple free with a dull wooden creak, keeping the noise low. The pry marks show clearly along the oak edge. Inside sits a removable wooden tray holding worn steel engraving chisels, a sharpening strop, and a small pouch of three silver marks. [b](Chest open; visible pry marks left on the hasp)[/b]
-> ht_rb_room4_menu

# ht_rb_pry_fail
set ht_rb_chest_open
set ht_rb_chest_pried
set ht_rb_crake_alerted
The iron staple resists, then gives way all at once with a sharp crack that rings loud through the floorboards. Outside the door, someone's boot scrapes on the landing, then footsteps hurry back downstairs. One of Crake's men heard that.

Inside the cracked lid sits a removable wooden tray holding worn steel engraving chisels, a sharpening strop, and a small pouch of three silver marks. [b](Chest open; Crake alerted to tampering)[/b]
-> ht_rb_room4_menu

# ht_rb_search_pass
set ht_rb_found_stamps
You lift the wooden chisel tray out and set it on the bed. The chest still feels far too heavy for empty planks. Running a thumb along the inner rim, you catch fresh pry-scratches on the lip of the bottom board and work a thin chisel edge under the seam.

The loose board lifts clean. Tucked inside lies a tight oilcloth bundle. You fold the cloth back to find two heavy steel coin-stamps, their flat faces carved backward with House Gault's running horse, resting beside six thin copper discs washed pale with silver.

Fake Silver Marks. No wonder nobody went to Hartwell Hall. [b](Contraband uncovered: carved steel coin-stamps and silver-washed blanks)[/b]
-> ht_rb_room4_menu

# ht_rb_search_fail
You lift the chisel tray out and tap along the dark wood beneath it. The chest feels strangely heavy for empty oak, and the bottom board sits a finger's width higher than the outer trim, yet the wood won't budge under your fingers. Something is tucked under there, though you haven't found how it opens.
-> ht_rb_room4_menu

# ht_rb_leave_room4
Before locking Room Four behind you, you look down at the wrapped oilcloth bundle of steel coin-stamps on the bed.

- Wrap the oilcloth bundle into your pack and head downstairs. -> ht_rb_carry_stamps
- Hide the bundle back under the loose board and lock the chest. -> ht_rb_leave_stamps

# ht_rb_leave_empty
You close the chest lid, step out onto the landing, and turn Room Four's iron key in the lock.

=== Head back down to the common hall...
-> ht_rb_beat2_arrive

# ht_rb_carry_stamps
set ht_rb_holding_stamps
You roll the steel coin-stamps tight inside the oilcloth, tuck the heavy bundle out of sight in your pack, and settle the empty tray back in place before locking Room Four behind you.

=== Head back down to the common hall...
-> ht_rb_beat2_arrive

# ht_rb_leave_stamps
You slip the oilcloth bundle back beneath the loose board, fit the wooden chisel tray cleanly on top, and lock Room Four behind you.

=== Head back down to the common hall...
-> ht_rb_beat2_arrive

# ht_rb_beat2_arrive
[b]◈ THE GOLDEN PRESS[/b]
-> ht_rb_beat2_hub

# ht_rb_beat2_hub
Downstairs, the common hall has thinned out for the night. Only Greta and Crake's men are left.
? not ht_rb_greta_safe: By the low fire, Greta Brent sits stiffly over her cold mug of tea.
? ht_rb_greta_safe: The bench by the fire stands empty; Greta Brent is locked safely inside Renata's kitchen pantry.
? not ht_rb_crake_done: Across the room by the stable arch, Martin Crake watches the staircase while his two companions nurse untouched cups.
? ht_rb_crake_done: Across the room by the stable arch, Martin Crake leans back and watches the room settle toward closing time.

- if not ht_rb_greta_done: Walk over to the fire and talk with Greta Brent. [~15 min] -> ht_rb_greta
- once if not ht_rb_crake_done: Sound out Martin Crake and his men by the arch. [~15 min] -> ht_rb_crake
- once if ht_rb_read_letter and ht_rb_chest_open and not ht_rb_found_stamps: Slip back upstairs and lift the loose board. [~10 min] -> ht_rb_recheck_board
- once if ht_rb_read_letter and not ht_rb_chest_open and not ht_rb_found_stamps: Slip back upstairs and force the chest for the bundle. [~10 min] -> ht_rb_recheck_force
- Wait for closing time and see Crake's men out. -> ht_rb_closing
- if ht_rb_heard_plan: Slip out and pull the hay-loft ladder before closing. -> ht_rb_ladder
- if not ht_rb_heard_plan: Walk the stable yard while there's still lamplight. [Perception DC 13] -> pass: ht_rb_walk_pass | fail: ht_rb_walk_fail

# ht_rb_greta
set met_greta_brent
Up close, Greta Brent is a spare human woman in her late twenties with tired brown eyes, dark hair braided tight under a plain wool kerchief, and hands chapped red from the road. She pulls her mug closer as you sit across from her.

"Renata tells me you came all the way down from Dunmow for your brother's tool chest," you say quietly. "Sorry about Lukas. That's rough news to walk into after a day on a cart."

Her fingers tighten around the stoneware. "He wasn't a drunk," she says, voice low and clipped. "Lukas didn't even drink. All I want is our father's chisels out of Room Four so I can take them home before the steward auctions them off."

? ht_rb_found_stamps: "I've been up in Room Four, Greta," you tell her softly. "Your father's chisels are on the top tray. It's what Lukas hid under the bottom board that probably got him killed."
? ht_rb_found_slip and not ht_rb_found_stamps: "Your brother didn't owe Crake money, Greta," you say quietly, showing her the folded work slip. "Someone signed 'M.C.' paid him ten silver up front for two steel coin-stamps. Tell me what brought you down here tonight."
? not ht_rb_found_stamps and not ht_rb_found_slip: "Three men across the room are ready to break doors for that chest," you say evenly. "Nobody rides down from Dunmow with two hired toughs over a tray of old chisels. Tell me the whole of it."

- Appeal to her gently to trust you so she gets home safe. [Pers DC 13] -> pass: ht_rb_greta_pers_pass | fail: ht_rb_greta_fail
- Watch her hands and call out what she's hiding in her cuff. [Ins DC 13] -> pass: ht_rb_greta_ins_pass | fail: ht_rb_greta_fail
- Tell her bluntly Crake's men will kill her next if she stays stubborn. [Intim DC 14] -> pass: ht_rb_greta_intim_pass | fail: ht_rb_greta_fail
- Leave her to her tea for now. -> ht_rb_greta_leave

# ht_rb_greta_leave
"Take a minute to think it over," you say, standing up from the bench. "I'll be right across the room."
-> ht_rb_beat2_hub

# ht_rb_greta_pers_pass
set ht_rb_greta_done
set ht_rb_read_letter
set ht_rb_greta_safe
"I'm not here to steal your father's tools," you tell her quietly. "Renata hired me to keep Crake's men from tearing this place apart. If you tell me what you know, I'll get you and that chest out of Hartwell whole."

Greta looks at you for a long moment, then lets out a shaky breath and draws a folded, creased slip of paper from inside her cuff.
-> ht_rb_greta_letter

# ht_rb_greta_ins_pass
set ht_rb_greta_done
set ht_rb_read_letter
set ht_rb_greta_safe
You don't argue. You watch her left thumb brush the inside of her wool cuff twice, checking the stiff edge of folded paper tucked against her wrist.

"You've got a letter in your sleeve," you say softly. "From Lukas, isn't it? Show me before Crake notices your hands shaking."

Greta freezes, her breath catching, then slowly draws the creased slip of paper from her cuff and lays it between you.
-> ht_rb_greta_letter

# ht_rb_greta_intim_pass
set ht_rb_greta_done
set ht_rb_read_letter
set ht_rb_greta_safe
You lean forward, keeping your voice low and flat. "Look over your shoulder, Greta. Those three men left your brother in a ditch outside the gate. If you keep playing deaf, they won't stop at taking the chest. Tell me what brought you here before midnight gets us both killed."

Color drains from her cheeks. After a sharp breath, she pulls a folded, creased slip of paper out of her cuff and pushes it across the oak.
-> ht_rb_greta_letter

# ht_rb_greta_letter
"A northbound grain carter slipped this under my door yesterday morning," she whispers. "Two hours earlier, Crake's men had come banging on my street asking where Lukas went. I didn't wait a week. I rode the next supply cart south to warn him, and walked in two days too late."

You smooth the hasty handwriting open:

[i]Greta, I took bad work from dangerous men in Dunmow. I'm lying low at The Golden Press in Hartwell till an eastbound wagon rolls past, then I'm heading to Port Valen to board a ship to the Southlands. Don't come after me. Wait a week till I'm clear, then go to Hartwell and claim Father's chest from Room Four. Keep his chisels, lift the loose board under the tray, and hide or throw away the oilcloth bundle before those men or the bailiffs ever see it.[/i]

"I don't even know what's wrapped in that cloth," Greta says, blinking back tears. "Only that it got him killed."

"Then stay out of sight tonight," you tell her. "Renata has a pantry behind the kitchen with a bolt on the door. Lock yourself in until I knock."

Greta folds the note away and nods once. Minutes later she slips behind Renata's counter and out of sight. [b](Lukas's letter read; Greta safely locked out of harm's way)[/b]
-> ht_rb_beat2_hub

# ht_rb_greta_fail
set ht_rb_greta_done
Greta's jaw sets hard, fear turning straight into stubbornness. "I don't know you at all," she says coldly, pulling her cloak tighter round her shoulders. "You're just another stranger asking after my brother's things. I'll wait right here until morning."

She turns her face back toward the embers and refuses to say another word. [b](Greta stays out in the open hall during Beat 3)[/b]
-> ht_rb_beat2_hub

# ht_rb_recheck_board
set ht_rb_found_stamps
set ht_rb_holding_stamps
Knowing where to look from Lukas's note, you slip back upstairs for ten minutes, lift the chisel tray out of the open chest, and work the thin bottom board clear. Inside lies the heavy oilcloth bundle: two thick steel coin-stamps carved backward with House Gault's horse, wrapped beside six silver-washed copper blanks. You tuck the bundle into your pack and go back downstairs. [b](Contraband uncovered and in your pack)[/b]
-> ht_rb_beat2_hub

# ht_rb_recheck_force
set ht_rb_chest_open
set ht_rb_chest_pried
set ht_rb_crake_alerted
set ht_rb_found_stamps
set ht_rb_holding_stamps
Knowing what Lukas hid from Greta's note, you slip back upstairs and heave the jammed brass hasp clean off the chest with a sharp crack that carries through the floor. Footsteps pause out on the landing before retreating downstairs. Quickly, you lift the chisel tray, pry up the loose bottom board, and tuck the oilcloth bundle of carved steel coin-stamps and copper blanks into your pack before locking the room behind you. [b](Contraband in your pack; Crake alerted to tampering)[/b]
-> ht_rb_beat2_hub

# ht_rb_crake
set met_martin_crake
set ht_rb_crake_done
Near the stable arch sits Martin Crake: a lean half-elf in his late thirties with pale skin, a thin white scar running down his jaw, and straight dark hair tied at the collar. He wears a dark wool coat with brass buttons. Beside him sit two broad-shouldered human toughs in scarred leather coats, one eyeing the front door and the other watching the stairs.

How do you play him?

- Sit down, ask to see his debt paper, and study him. [Inv / Ins DC 13] -> pass: ht_rb_crake_read_pass | fail: ht_rb_crake_read_fail
- Slip up the landing and eavesdrop. [Stealth DC 14] -> pass: ht_rb_crake_stealth_pass | fail: ht_rb_crake_stealth_fail
- if known_minor_illusion: [Minor Illusion] Toss a noise upstairs to make them talk. [DC 12] -> pass: ht_rb_crake_mi_pass | fail: ht_rb_crake_stealth_fail
- if known_message: [Message] Rattle the guard with a whisper to make them talk. [DC 12] -> pass: ht_rb_crake_msg_pass | fail: ht_rb_crake_stealth_fail
- if ht_rb_found_stamps or ht_rb_found_slip: Confront him straight out with what you found upstairs. -> ht_rb_crake_threat

# ht_rb_crake_read_pass
set ht_rb_crake_scratches_seen
You pull out a stool near the arch. "Renata says you've got a forty-silver claim on Room Four," you say easily. "Mind if I look at the paper?"

Crake gives a tight smile and slides a folded sheet across the wood. One glance confirms Renata's doubt: no steward's mark, no witness signature, just forty silver marks written in fresh ink.
? ht_rb_found_slip: The sharp, slanted handwriting matches the "M.C." work slip from Lukas's pack letter for letter.

As Crake reaches back for his cup, his dark wool cuff rides up an inch, showing three raw, scabbing fingernail scratches across the back of his wrist, about two days old.

? ht_rb_found_slip: "Same hand as the work slip in Lukas's pack," you say evenly, sliding the note back. "Fifty silver on delivery, ten up front. And those look like fresh nail marks on your wrist."
? not ht_rb_found_slip: "Bogus paper for forty silver," you remark, sliding it back. "And those look like two-day-old fingernail scratches on your wrist."

The smile drops off Crake's face. He glances once at his two men, then leans in close.
-> ht_rb_crake_threat

# ht_rb_crake_read_fail
set ht_rb_crake_alerted
You pull out a stool and ask to see his debt paper. Crake folds the sheet before your eyes can settle on a single line and tucks it smoothly back inside his coat, his sleeves drawn neat over both wrists.

"My business is with the innkeeper, friend," he says smoothly, taking a slow measure of your face and hands. "Unless you've got forty silver marks to settle Lukas's debt yourself, go back to your supper."

He gives you nothing, and his two men don't take their eyes off you as you stand up. [b](Crake stays in cover and is now watching you closely)[/b]
-> ht_rb_beat2_hub

# ht_rb_crake_stealth_pass
set ht_rb_knows_myriad
set codex_myriad
set ht_rb_heard_plan
You slip into the shadow at the top of the stairs above the arch, holding your breath while the lanterns hiss below. Crake's voice carries clean up the stairwell.

"The Myriad paid fifty silver for those stamps," Crake mutters sharply to his two men. "I'm not riding back to Dunmow empty-handed because some terrified carver left his key at the desk. Soon as Renata puts us out at midnight, we slip back through the stable yard, put the bowman up on the hay-loft ledge, and break Room Four's bolt."

You slip back downstairs unseen before any of them glances up.
? not ht_rb_crake_alerted: [b](The Myriad uncovered; exact yard plan overheard, Adv. on yard ambush)[/b]
? ht_rb_crake_alerted: [b](The Myriad uncovered; exact yard plan overheard, but Crake is on guard)[/b]
-> ht_rb_beat2_hub

# ht_rb_crake_mi_pass
set ht_rb_knows_myriad
set codex_myriad
set ht_rb_heard_plan
From the dark upper landing you flick a silent finger, conjuring the sharp scrape of a heavy chest dragging across the floorboards inside Room Four.

All three heads snap up at once. "Easy, you idiot," Crake hisses, catching his man's arm before he can stand. "The Myriad paid fifty silver for those stamps, and I'm not riding back to Dunmow with watchmen on my tail. Wait till Renata locks up. Put the bowman on the hay-loft ledge in the yard, then we come in the back door and break Room Four's bolt."

You drift back clear of the landing, having caught every word.
? not ht_rb_crake_alerted: [b](The Myriad uncovered; exact yard plan overheard, Adv. on yard ambush)[/b]
? ht_rb_crake_alerted: [b](The Myriad uncovered; exact yard plan overheard, but Crake is on guard)[/b]
-> ht_rb_beat2_hub

# ht_rb_crake_msg_pass
set ht_rb_knows_myriad
set codex_myriad
set ht_rb_heard_plan
From the shadow of the stair you murmur a low, urgent whisper straight into the bigger thug's ear with Message, warning him someone is at the door upstairs.

The thug jerks around toward the steps, knocking his stool loud on the flags. "Sit down, you idiot," Crake hisses under his breath. "The Myriad paid fifty silver for those stamps, and I'm not drawing watchmen before closing. Wait till Renata puts us out. Put the bowman on the hay-loft ledge in the yard, then we come in the back door and break Room Four's bolt."

You slip clear of the stairs, having heard every word.
? not ht_rb_crake_alerted: [b](The Myriad uncovered; exact yard plan overheard, Adv. on yard ambush)[/b]
? ht_rb_crake_alerted: [b](The Myriad uncovered; exact yard plan overheard, but Crake is on guard)[/b]
-> ht_rb_beat2_hub

# ht_rb_crake_stealth_fail
set ht_rb_knows_myriad
set codex_myriad
A floorboard groans sharply underfoot on the landing. Crake's head snaps up at once, pale eyes locking straight onto you in the shadow. He rises unhurriedly and meets you at the foot of the stairs while his two men shift to block the arch.

"Listening on stairs is a quick way to break a rib," Crake says softly, his polite act gone. "I work for The Myriad out of Dunmow, friend. Stay out of our business in Hartwell tonight, and we'll pretend we never saw your face." [b](Crake spotted you on the stairs; The Myriad uncovered)[/b]

- if ht_rb_found_stamps or ht_rb_found_slip: Push back with what you found in Room Four. -> ht_rb_crake_stealth_push
- Play dumb and claim you were heading to your own room. [Dec DC 13] -> pass: ht_rb_crake_bluff_pass | fail: ht_rb_crake_bluff_fail
- Step back without giving anything away. -> ht_rb_crake_stealth_step

# ht_rb_crake_stealth_push
set ht_rb_crake_alerted
-> ht_rb_crake_threat

# ht_rb_crake_stealth_step
set ht_rb_crake_alerted
You hold his stare for a beat, then turn back toward the hall without another word. Crake's eyes stay on your back until you sit down. [b](Crake is now on guard)[/b]
-> ht_rb_beat2_hub

# ht_rb_crake_bluff_pass
"Easy," you say, showing him two empty hands. "My room's down the hall and I left my oil flask upstairs. Keep your Dunmow business to yourself."

Crake holds your gaze for a moment, then lets his shoulders drop a fraction and steps aside from the stairs. "See that you keep walking, then." [b](Bluff worked: Crake takes you for a passing guest)[/b]
-> ht_rb_beat2_hub

# ht_rb_crake_bluff_fail
set ht_rb_crake_alerted
"Just checking on my room," you say smoothly, keeping your voice light.

Crake doesn't buy a word of it. "Sure you were," he murmurs, nodding once to his two men before stepping back toward the arch. All three keep their eyes on you for the rest of the evening. [b](Crake is now on guard)[/b]
-> ht_rb_beat2_hub

# ht_rb_crake_threat
set ht_rb_knows_myriad
set codex_myriad
set ht_rb_offered_buyout
Crake drops every trace of his debt-collector act. His voice stays low so the rest of the room hears nothing, and he isn't pretending anymore.

"Let's stop wasting each other's evening," Crake says flatly. "You're standing between The Myriad and property we paid for in Dunmow. Lukas took our advance, tried to run off with two steel coin-stamps belonging to my employers, and found out what happens when you cheat the guild."
? ht_rb_chest_pried: He tilts his head slightly toward the ceiling. "And my man on the landing already heard someone working that chest upstairs."

He meets your eyes levelly. "You've got two choices, friend. Walk away fifteen silver marks richer when you hand me that oilcloth bundle in the stable yard after midnight. Nobody gets hurt, and Renata stays out of it. Or make yourself The Myriad's problem, and see how long you stay healthy in the Vale." [b](The Myriad uncovered; Crake offers 15 Silver Marks for the coin-stamps)[/b]

-> ht_rb_buyout_choice

# ht_rb_buyout_choice
- Pretend to agree so you can spring a trap in the yard. -> ht_rb_buyout_feign
- Tell him you'll bring the bundle out to the yard for 15 marks. -> ht_rb_buyout_real
- Tell him to take his guild threats back to Dunmow. -> ht_rb_buyout_refuse

# ht_rb_buyout_feign
set ht_rb_feigned_deal
"Fifteen silver beats bleeding for an innkeeper," you say evenly, keeping your face calm. "Meet me by the water trough in the yard after midnight. I'll bring the oilcloth bundle down."

Crake studies you, then gives a short nod. "Smart man. Don't try anything cute in the dark."
? not ht_rb_crake_alerted: [b](Crake expects a handover in the yard; Adv. on Beat 3 ambush)[/b]
? ht_rb_crake_alerted: [b](Crake expects a handover in the yard, but he is on guard)[/b]
-> ht_rb_beat2_hub

# ht_rb_buyout_real
set ht_rb_deal_open
"Fifteen silver marks in clean coin," you tell him flatly. "After midnight, I'll meet you beside the water trough in the yard with the bundle."

Crake gives a thin smile. "Good. You'll walk out richer and whole."
-> ht_rb_beat2_hub

# ht_rb_buyout_refuse
"Your guild paid for fake coin and left a man dead in a ditch," you say, looking him straight in the eye. "You aren't getting that chest."

Crake's mouth tightens along his white scar. "Suit yourself," he murmurs, stepping back toward his two men. "Long night ahead."
-> ht_rb_beat2_hub

# ht_rb_ladder
set ht_rb_ladder_pulled
You slip out through the kitchen while Crake's men are busy with their mugs. The hay-loft ladder is heavier than it looks, but you lift it off its hooks and lay it flat behind the straw bales at the far end of the stalls. Anyone who wants that ledge tonight will have to find it first. [b](Ladder pulled: Crake's bowman starts on the cobbles)[/b]
-> ht_rb_closing

# ht_rb_walk_pass
set ht_rb_yard_scouted
You step out through the kitchen and pace the court by lamplight. One cobble rocks loose beside the water trough, and the unhitched travel cart by the wagon bay throws a shadow deep enough to hide a crouching fighter. You mark both and go back inside.
? not ht_rb_crake_alerted: [b](Yard scouted: Adv. on yard ambush)[/b]
? ht_rb_crake_alerted: [b](Yard scouted, but Crake is on guard: no Adv. on an ambush)[/b]
-> ht_rb_closing

# ht_rb_walk_fail
You step out through the kitchen and take a turn round the court. A bay gelding snorts at you from the nearest stall, and the shadows past the lamp all look much alike. You go back inside knowing little more than before.
-> ht_rb_closing

# ht_rb_closing
Past midnight, the taproom fire burns down to ash and Renata calls closing time. Crake and his two men finish their mugs without argument and file out onto Hartwell's quiet cobbles. Renata drops the heavy oak bar across the street door and turns to you, pale-grey eyes sharp.

"Front door's barred and the shutters are latched," she says low. "The only way into my house tonight is through the stable yard and the kitchen entry behind the arch. If Crake is coming for Room Four, that's where he'll come."
? not ht_rb_greta_safe: Behind you by the dead hearth, Greta Brent refuses to move, watching every step you take toward the yard door.

=== Step out into the stable yard...
-> ht_rb_yard

# ht_rb_yard
[b]◈ THE GOLDEN PRESS: STABLE YARD[/b]
set ht_rb_stage = 2

The cobbled stable court lies quiet and empty for the moment. Horses shift inside the covered timber stalls beside the long stone water trough and the roofed wagon bay, with the hay-loft ledge running above the stalls.
? not ht_rb_ladder_pulled: A narrow ladder climbs up to the ledge.
? ht_rb_ladder_pulled: The ladder lies hidden behind the straw bales, leaving the ledge out of easy reach.

? weather_storm: Gale wind hammers over the limestone walls. The heavy yard shutters stand barred tight, leaving only the narrow postern door in the side wall as a way in from the alley.
? weather_wet and not weather_storm: Steady rain drums across the cobbles and ripples the stone water trough while dark alley shadows press right up to the outer yard arch.
? not weather_wet: Cold starlight lays crisp shadows across the cobbled court, the stone water trough, and the dark outer arch opening on the side lane.

? ht_rb_found_stamps or ht_rb_found_slip: Calling the north gate watch would keep you out of a three-on-one fight, though once the sergeant sees what came out of Room Four, he will take Lukas's chest as evidence and haul Greta into Hartwell Hall for questioning.
? not ht_rb_found_stamps and not ht_rb_found_slip: Calling the north gate watch would keep you out of a three-on-one fight, though once watchmen enter the yard, they will search Room Four, take Lukas's chest as evidence, and haul Greta into Hartwell Hall for questioning.

You have a few quiet minutes before Crake and his two men make their move. How do you meet them?

- if not ht_rb_yard_scouted and not ht_rb_heard_plan and not ht_rb_feigned_deal or ht_rb_crake_alerted: Hide behind the cart and ambush them as they enter. [Stl / Surv DC 14] -> pass: ht_rb_ambush_pass | fail: ht_rb_ambush_fail
- if ht_rb_yard_scouted and not ht_rb_crake_alerted or ht_rb_heard_plan and not ht_rb_crake_alerted or ht_rb_feigned_deal and not ht_rb_crake_alerted: Hide behind the cart and ambush them as they enter. [Stl / Surv DC 14, adv.] -> pass: ht_rb_ambush_pass | fail: ht_rb_ambush_fail
- if known_grease: [Grease] Coat the narrow entry in slick grease before they arrive. -> ht_rb_ambush_grease
- if known_web: [Web] Fill the narrow entry with sticky strands when they step in. -> ht_rb_ambush_web
- if known_alarm: [Alarm] Lay an alarm ward across the entry to catch them off guard. -> ht_rb_ambush_alarm
- if ht_rb_found_stamps or ht_rb_found_slip: Fetch the north gate watch with your proof. [Pers DC 12] -> pass: ht_rb_watch_pass | fail: ht_rb_watch_fail
- if not ht_rb_found_stamps and not ht_rb_found_slip: Fetch the north gate watch on your word alone. [Pers DC 15] -> pass: ht_rb_watch_pass | fail: ht_rb_watch_fail
- Wait openly under the stone arch and block the back door. -> ht_rb_app_direct
- if ht_rb_found_stamps and ht_rb_offered_buyout: Wait by the trough with the bundle for 15 marks. [No Fight] -> ht_rb_end_sold

# ht_rb_ambush_pass
set ht_rb_ambush_ok
set ht_rb_cart_ambush
You settle quiet behind an unhitched travel cart beside the wagon bay. Ten minutes later,
? weather_storm: iron scrapes softly on the narrow postern door and Crake slips through with his two men hunched against the storm.
? not weather_storm: three dark figures file quietly through the outer yard arch onto the cobbles.
? not ht_rb_greta_safe: Behind you, the inn's back door cracks open an inch as Greta peers out into the court.

? not ht_rb_ladder_pulled: You hold still until the bowman sets one boot on the hay-loft ladder. Before he can climb, you strike cleanly out of the shadow.
? ht_rb_ladder_pulled: You hold still while the bowman casts about for the missing ladder. With his back turned, you strike cleanly out of the shadow.
You catch Crake across the shoulder and send the bowman sprawling onto the cobbles. Crake curses fiercely and brings his twin knives up as his bruiser charges in. [b](Ambush succeeded: Crake starts down 6 HP, bowman kept off High Ground, you act first)[/b]

=== Fight Crake and his men...
-> ht_rb_fight

# ht_rb_ambush_grease
set ht_rb_ambush_ok
Minutes later,
? weather_storm: the narrow postern door eases inward and Crake steps into the court with his two men right behind him.
? not weather_storm: Crake and his two men step quietly under the outer stone arch onto the cobbles.
The moment their boots clear the threshold, you speak a sharp word and flick your fingers across the ground. Slick grease spreads instantly under their heels, sending the bowman skidding flat on the cobbles while Crake staggers back cursing. [b](Grease ambush succeeded: bowman kept off High Ground, you act first)[/b]

=== Press your advantage...
-> ht_rb_fight

# ht_rb_ambush_web
set ht_rb_ambush_ok
Minutes later,
? weather_storm: the narrow postern door eases inward and Crake steps into the court with his two men right behind him.
? not weather_storm: Crake and his two men step quietly under the outer stone arch onto the cobbles.
The instant they crowd the entry, you cast Web across the narrow gap. Thick sticky strands erupt across the passage, tangling the bowman where he stands and breaking their formation wide open. [b](Web ambush succeeded: bowman kept off High Ground, you act first)[/b]

=== Press your advantage...
-> ht_rb_fight

# ht_rb_ambush_alarm
set ht_rb_ambush_ok
You trace the quiet ward of Alarm across the entry stones and step back into the shadow of the wagon bay. Minutes later,
? weather_storm: the postern latch lifts and Crake slips inside with his two men.
? not weather_storm: Crake and his two men step softly through the outer arch.
Your ward snaps awake with a sharp chime in your mind while you knock an iron bucket off the cart rail at the exact same instant. Horses stamp loud in the stalls, the bowman stumbles back in surprise, and you move before Crake can set his feet. [b](Alarm ambush succeeded: bowman kept off High Ground, you act first)[/b]

=== Press your advantage...
-> ht_rb_fight

# ht_rb_ambush_fail
set enemy_adv
You crouch beside the stone water trough waiting for them. Ten minutes later,
? weather_storm: the postern door eases open and Crake's crew slips in against the wind.
? not weather_storm: Crake and his two men slip through the outer arch onto the cobbles.
A loose cobble shifts beneath your heel, and a bay gelding in the nearest stall stamps loud against its planks. Crake snaps round without hesitating. "On the trough! Drop him!" Crake and the mace-man charge straight across the court. [b](Combat begins with Enemy Advantage)[/b]
? not ht_rb_ladder_pulled: Behind them, the bowman vaults smoothly onto the hay-loft ledge.
? ht_rb_ladder_pulled: Behind them, the bowman looks for the ladder, curses, and draws from the open cobbles.

=== Defend yourself...
-> ht_rb_fight

# ht_rb_watch_pass
set ht_rb_crake_alive
You slip quickly down the back lane to the north cart gate.
? ht_rb_found_stamps: One look at the carved steel coin-stamps in your oilcloth bundle brings the watch sergeant straight off his stool.
? ht_rb_found_slip and not ht_rb_found_stamps: One look at the "M.C." work slip for counterfeit coin-stamps brings the watch sergeant straight off his stool.
? not ht_rb_found_stamps and not ht_rb_found_slip: You lay out the dead guest from the north gate ditch and three armed out-of-town men prowling The Golden Press, talking hard until the watch sergeant grunts and waves four halberdiers into line.

You lead the patrol quietly back around the alley wall just as Crake's crew slips into the yard. Stepping into the lamplight under the arch, you keep Crake talking long enough for iron boots to close off the lane behind him.
? roll_boon_used = thaumaturgy: Your voice rolls booming off the limestone yard walls, pinning all three men in their tracks as hooded lanterns flare from both ends of the court.

"Drop the steel, Crake," the watch sergeant barks, four halberd points leveling across the cobbles. "Now."

Crake glances from the hay-loft ledge to the halberds sealing the arch. Slowly, jaw clenched tight along his scar, he opens his fingers and lets his knives clatter onto the stone. His two men follow a moment later. Nobody draws a blade, and the yard stays quiet.

=== Settle matters at dawn...
-> ht_rb_end_watch

# ht_rb_watch_fail
set enemy_adv
You hurry down the back lane to the north gate and talk two skeptical watchmen into walking back with you, arriving just as Crake's crew enters the stable court. You step under the arch to stall them, but a watch lantern glints too early through the alley slats. Crake catches the light at once. "Watch! Cut him down and break for the gate!" His bowman draws and Crake lunges straight at you before the halberdiers can reach the postern. [b](Combat begins with Enemy Advantage)[/b]

=== Hold the arch...
-> ht_rb_fight

# ht_rb_app_direct
You plant yourself squarely under the stone arch in front of the inn's back door, your ${weapon_prose} ready. Minutes later,
? weather_storm: iron scrapes on the narrow postern door and Crake slips through with his two men hunched against the storm.
? not weather_storm: Crake and his two men step through the outer arch onto the cobbles and stop short when they see you waiting.
? not ht_rb_greta_safe: Behind you, the back door cracks open as Greta peers out with wide eyes.

"Room Four stays shut," you tell Crake evenly. "Turn around and walk out the gate while you still can."

Crake's pale eyes go cold. He draws a second narrow blade from his sleeve and nods once to his men. "Take him."

=== Face Crake and his men...
-> ht_rb_fight

# ht_rb_fight
[b]◈ LETHAL YARD SHOWDOWN · STABLE YARD[/b]

*(Live fight: `fight_library`, player can die, open sky, backdrop `generic_town_stable`.)*

? weather_wet: **Weather:** Open cobbled yard in rain/storm (everyone starts Wet; fire patches quenched).
? not weather_wet: **Weather:** Open cobbled yard, dry night air.
? ht_rb_cart_ambush: **Enemies:** Martin Crake (28/34 HP, AC 15, +6 atk, offhand knife, r1), Crake's Bruiser (12 HP, AC 13, +5 atk, r3), Crake's Bowman (10 HP, AC 13, +5 atk, r2 on cobbles).
? ht_rb_ambush_ok and not ht_rb_cart_ambush: **Enemies:** Martin Crake (34 HP, AC 15, +6 atk, offhand knife, r1), Crake's Bruiser (12 HP, AC 13, +5 atk, r3), Crake's Bowman (10 HP, AC 13, +5 atk, r2 on cobbles).
? not ht_rb_ambush_ok and not ht_rb_ladder_pulled: **Enemies:** Martin Crake (34 HP, AC 15, +6 atk, offhand knife, r1), Crake's Bruiser (12 HP, AC 13, +5 atk, r2), Crake's Bowman (10 HP, AC 13, +5 atk, r3 on High Ground).
? not ht_rb_ambush_ok and ht_rb_ladder_pulled: **Enemies:** Martin Crake (34 HP, AC 15, +6 atk, offhand knife, r1), Crake's Bruiser (12 HP, AC 13, +5 atk, r2), Crake's Bowman (10 HP, AC 13, +5 atk, r3 on cobbles).
? not ht_rb_ladder_pulled: **Terrain (weather-safe):** Chokepoint stone arch, Cover stone trough and wagon, High Ground hay-loft ledge.
? ht_rb_ladder_pulled: **Terrain (weather-safe):** Chokepoint stone arch, Cover stone trough and wagon (ladder pulled: no High Ground).
? enemy_adv: **Initiative:** Crake's crew strikes first (Enemy Advantage).
? not ht_rb_greta_safe: **Bystander tension:** Greta Brent is exposed near the back inn doorway.

Pick the fight outcome to test:

- Victory: Crake and his men fall in the yard -> ht_rb_after_fight
- Break off and flee out the alley -> ht_rb_fled_fight

# ht_rb_fled_fight
You vault past the stone trough and break hard down the dark alley toward Hartwell's main street as boots hammer through the back door behind you and a sharp wooden crack echoes from Room Four.

=== Return to The Golden Press at dawn...
-> ht_rb_end_loss

# ht_rb_after_fight
Stillness settles back over the cobbled yard save for the nervous stamping of the horses in their stalls. Martin Crake lies motionless beside the stone water trough, his dark wool coat torn open, both of his hired toughs down beside the arch.

? ht_rb_holding_stamps: You draw the wrapped oilcloth bundle of coin-stamps out of your pack.
? ht_rb_found_stamps and not ht_rb_holding_stamps: You go up to Room Four and bring the oilcloth bundle down from beneath the loose bottom board.
? not ht_rb_found_stamps: You go up to Room Four, open the heavy wooden chest, and test why the empty oak box weighs so much until the loose bottom board lifts free under a chisel edge, revealing an oilcloth bundle holding two heavy steel coin-stamps carved backward with House Gault's horse and six silver-washed copper blanks.

Gray first light begins to touch the limestone wall above the stable roof. Beside the timber stalls sits a small shoeing anvil and a heavy farrier's hammer.

If you ruin the carved faces right here, nobody can ever strike fake silver with them or trace Lukas's work to Greta. If you turn them in intact to Hartwell's morning watch, the watch pays a counterfeiting bonus, though they will take the entire tool chest as evidence and summon Greta for questioning.

- Hammer the carved steel flat on the shoeing anvil. -> ht_rb_end_smashed
- Keep the stamps intact and hand them to the morning watch. -> ht_rb_end_watch

# ht_rb_end_smashed
[b]◈ THE GOLDEN PRESS[/b]
set ht_rb_ending = smashed
set ht_rb_stage = 5
set ht_rb_success

Five heavy blows with the farrier's hammer mash House Gault's carved horse into unreadable bent steel. You drop the ruined metal and copper blanks deep into the yard scrap bin before sunrise.

At first light, the watch hauls Crake's crew out of the yard as armed intruders cut down during a midnight break-in, with nothing left to tie them to Room Four or Lukas.

Once the yard clears, you carry the wooden tool chest down from Room Four and set it on the oak counter for Greta Brent, the honest chisels and three silver marks still safe in the tray. She looks worn out, though the panic has gone out of her face.

"The watch has it down as a night break-in, and your brother's name stays out of Hartwell Hall's books," you tell her quietly. "Get back to Dunmow and keep your head down."

Greta presses two silver marks from her own purse into your palm. "Thank you, ${name}. For bringing my father's tools home, and for letting Lukas rest clean."

Once the street door shuts behind her, Renata Dray unlocks her brass cashbox and counts eight bright silver marks across the oak counter. "My hall stays open, my guests slept through it, and nobody is pounding on my door at noon," she says with a wry, genuine nod. "And whenever you need a bed upstairs, ${name}, take a copper off my usual rate. You've earned it."

[b][Reward: 10 Silver Marks (8 Renata + 2 Greta) | +1 Heroic Inspiration | -1c Golden Press Room Rate | Quest Completed][/b]

- Replay draft from start. -> start

# ht_rb_end_watch
[b]◈ THE GOLDEN PRESS[/b]
set ht_rb_ending = watch
set ht_rb_stage = 5
set ht_rb_success

? not ht_rb_found_stamps: At sunrise, you take the watch sergeant up to Room Four, where he lifts the loose bottom board beneath the chisel tray and pulls out the oilcloth bundle of carved steel coin-stamps and copper blanks. By sunrise, he and two halberdiers have packed the bundle into a canvas sack.
? ht_rb_found_stamps: By sunrise, the watch sergeant and two halberdiers have packed the steel coin-stamps and copper blanks into a canvas sack.
? ht_rb_crake_alive: Martin Crake goes out the yard arch in iron cuffs, jaw locked and eyes straight ahead.
? not ht_rb_crake_alive: Watchmen haul Crake's body away on a handcart.

A halberdier lifts Lukas's entire wooden tool chest off the counter, chisels and all. Greta Brent steps forward, face flushed with anger and dismay. "Those chisels were my father's! They've got nothing to do with fake coin!"

"Evidence until the steward closes the matter, mistress," the sergeant says flatly, handing her a folded summons slip. "Report to Hartwell Hall at midday." Greta turns one bitter, silent look toward you before following the cart out into the street.

A watchman counts four silver marks into your palm for recovering counterfeit coin-stamps. Behind the counter, Renata Dray exhales slowly and slides eight silver marks across the oak. "Clean work, ${name}," she says quietly, watching the empty doorway. "Hard on the girl, though my taproom opens on time this morning. Here's your eight."

[b][Reward: 12 Silver Marks (8 Renata + 4 Watch Bonus) | +1 Heroic Inspiration | Quest Completed][/b]

- Replay draft from start. -> start

# ht_rb_end_sold
[b]◈ THE GOLDEN PRESS[/b]
set ht_rb_ending = sold
set ht_rb_stage = 5

? not ht_rb_holding_stamps: Before stepping into the dark court, you slip back up to Room Four and fetch the wrapped oilcloth bundle out from beneath the loose board.
Minutes past midnight,
? weather_storm: the postern door eases open and Crake steps inside with his two men hunched against the wind.
? not weather_storm: Crake and his two men step quietly under the outer arch onto the cobbles.
You set the heavy oilcloth bundle on the lip of the stone water trough. Martin Crake unfolds one corner, runs a thumb over the carved steel horse, and nods once. He drops a heavy leather pouch of fifteen silver marks into your palm.

"Pleasure dealing with a practical man," Crake murmurs. Seconds later he and his two toughs slip out through the yard gate into the dark, leaving the cobbles silent.

By morning, Renata unlocks Room Four so Greta Brent can collect her brother's things. Greta walks downstairs hugging her father's wooden chest, glancing back at you with hollow, suspicious eyes. "They left," she whispers, looking straight at your face. "Why did they just leave?"

Behind the oak counter, Renata Dray watches the front door swing shut behind Greta, then puts her brass cashbox back under the wood without opening it. Her cool pale-grey eyes stay flat on yours. "Crake walked out smiling, ${name}, and there wasn't even a shout from the yard. Keep whatever he paid you. Don't expect silver from my till, and pay upfront when you drink in my hall."

*(World memory: days later, merchants in Hartwell Market begin biting Silver Marks at the beam-scale as rumors of fake coin spread.)*

[b][Reward: 15 Silver Marks (from Crake) | Renata Turns Cold | Not Counted Toward Level-Up][/b]

- Replay draft from start. -> start

# ht_rb_end_loss
[b]◈ THE GOLDEN PRESS[/b]
set ht_rb_ending = blood
set ht_rb_stage = 5

When you return to The Golden Press after sunrise, two watchmen are standing on the street steps taking notes while a carpenter carries fresh pine planks upstairs. Room Four's oak door lies splintered beside the landing, and the tool chest is gone.

Greta Brent sits on the curb outside with her face in her hands, empty-handed and weeping quietly as a watchman waves her toward Hartwell Hall.

Inside, Renata Dray stands behind her counter with her arms folded over her plum waistcoat. "Crake's men broke my upstairs door, tore up the landing, and walked clean out with the chest," she says coldly. "My paying guests packed before breakfast. There's no coin for you here, ${name}, and my upstairs rooms are closed to you for three days while I pay a carpenter to put my inn back together."

[b][Outcome: Room Four Ransacked | 0 Coin | Golden Press Rooms Closed 3 Days][/b]

- Replay draft from start. -> start