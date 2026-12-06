# The Silvered Thread (Nine Court, Part 1): prose transcript

A reading copy of `web/mygame/scenes/port_valen/lyra_quests/lyra_nine_court.txt` for a tone review, made 2026-12-06. The scene file is the source; edit that, not this.

How to read it: quoted (indented) blocks are branches. *Italic notes* say when a branch shows. ▸ is a choice button. **[Next: ...]** is a page-turn button. [Name] is the player's name.

## Barracks: Lyra before the quest opens

*(If: lyra_refused)*
> Lyra sits on her bunk wiping down her bow limbs with a scrap of oiled flannel. She gives you a brief, level nod when you stop nearby, polite enough for someone sharing a company roof, and goes right back to her work.
*(Else if: (lyra_paid) and (not(lyra_repaid)))*
> Lyra is seated by the aisle mending a frayed quiver strap. She glances up and taps her belt pouch lightly. "Still waiting on the paymaster to open Vane's chest," she murmurs. "I haven't forgotten the five marks."
*(Else if: (lyra_repaid) and (not(vane_debrief_done)))*
> Lyra sits with her cloak folded beside her knee, looking tired from a long walk. "Still turning over stones down on the lower terraces," she tells you quietly. "Nothing solid enough to bring you yet. Keep your head down until Vane finishes sorting the company's accounts."
*(Otherwise)*
> Lyra is checking the serving on her bowstring at the back of the barracks. She looks up as you pass down the aisle. "Quiet watch so far," she remarks with a faint shrug. "Better than mud and cold rain, at least."

**[Next: Back to the compound...]**

## The hook: Lyra asks for help (Vanguard barracks)

Lyra sits on the edge of her end cot in the Vanguard barracks, her dark wool cloak folded over her knee and a leather satchel resting beside her. Her recurve bow is cased and strapped tight against the wall pegs.

She looks up as you approach down the aisle, her expression tighter than usual. "[Name]," she says quietly, glancing toward the empty bunks nearby before dropping her voice. "Got a minute?"

You pull up an empty crate beside her cot. "What happened?"

"I've been digging into my aunt's death since I squared up with you," she says, resting her forearms on her knees. "Asking around the lower terraces, checking what was left of her things, following up on who was bringing her work before she died." She pauses, her jaw setting. "I found some troubling stuff, [Name]. Whatever she got tangled up in, it isn't ordinary slum trouble, and it's bigger than one street crew."

She meets your eyes squarely. "I can't do this alone. Not without getting myself cornered before I know who I'm dealing with. I need someone beside me who won't fold if this turns ugly."

> ▸ **"I'm in. Tell me where we're starting."**
>
> > "You've got my help," you tell her. "Where do we start?"
> >
> > Some of the tension leaves her shoulders. "Dredge-End," she says, reaching down to buckle her satchel. "The Open Hand, the pawn shop just off Lamp Stair. Meet me there while it's open. Don't tell anyone in the company where we're going."
> >
> > She stands and slings the satchel over her shoulder. "I'll wait for you there."
> >
> > **[Next: Back to the compound...]**
>
> *(If: not(nine_court_asked_details))*
> > ▸ **"What kind of troubling stuff did you find?"**
> >
> > > "What did you turn up?" you ask, keeping your voice low.
> > >
> > > Lyra glances toward the barracks door before answering. "Her workbox was cleared out before the sun came up the morning she died. What little I did trace leads straight to things my aunt shouldn't have had. I'll show you when we're out of earshot of the bunks."
>
> ▸ **"I'm tied up right now. Give me some time."**
> > "I can't drop everything this instant," you say. "Give me some time to clear my plate first."
> >
> > Lyra nods once, keeping her face level. "Fair enough. You've already done more than most here would. Find me when you're free."
> >
> > **[Next: Back to the compound...]**

## The Open Hand (Dredge-End pawn shop)

The brass bell over the blue door gives a dry click as you step off Lamp Stair into the Open Hand. Inside, clean woven mats cover the floorboards and cedar shelves stand stacked with tagged tools, wrapped bundles, and a small pair of child's boots hung by their laces.

Lyra is leaning one elbow on the felted counter beside the balance and black touchstone, speaking in a low voice with the woman behind it. The shopkeeper wears a tailored plum velvet waistcoat over cream silk, her glossy raven curls pinned up with a pierced brass comb. Both of them look toward the door as you step inside.

"There you are," Lyra says, straightening up.

*(If: hale_ring_stage = "sold")*
> Angel's eyes flick over you, and a slow, knowing smile touches her lips. "Well. Look who brought a shadow into my shop." She rests one hand lightly near the brass handbell. "I remember someone who brings real gold and doesn't waste my time with speeches. Good to see you again, [Name]."
*(Else if: cut_pawn_angel_met)*
> *(If: cut_pawn_stock_seen)*
> > Angel looks you over with a faint grin. "Back again? Last time you were curious about what people leave on my shelves. Today, I gather you're looking for what someone took off them."
> *(Otherwise)*
> > Angel inclines her head with practiced warmth. "A familiar face," she remarks, her amber-hazel eyes keen. "Lyra told me she was bringing someone reliable. I didn't realize it was one of my own customers."
*(Otherwise)*

> The woman at the counter studies you from head to toe with keen amber-hazel eyes before offering a quick, dimpled smile. "You can call me Angel," she says smoothly. "Lyra tells me you're the steady sort who doesn't panic when things turn ugly. I hope she's right."

Lyra looks toward the street, then turns to Angel. "Anyone watching?"

"Not since the carts rolled past," Angel says, stepping out from her station. She walks past you, drops the brass latch across the door, and turns the wooden sign in the window. "Still, no sense holding court where any dockhand with a broken chisel can wander in."

She lifts a wool curtain past the shelves, revealing a steep flight of wood steps leading down beneath the floorboards. "Come on down, both of you. We can talk where it's safe."

**[Next: Follow Angel into the backroom...]**

## The Open Hand cellar

The stairs drop into a dry, stone-walled cellar room beneath the shop. Unlike the clutter upstairs, this room is spare and orderly: a broad oak sorting table sits under a shaded oil lamp, flanked by locked iron chests and racks of sealed wooden cases. The air smells of cedar oil, lamp smoke, and old paper.

Angel takes a seat on the edge of the table and folds her arms, while Lyra unbuckles her leather satchel and lays a small, oilcloth wrapped bundle onto the wood between you.

Lyra peels back the cloth. Inside lies a half-wound wooden spool of coarse, grey-dyed cord that smells faintly of bitter resin and cold ash.

"I pulled this out of a loose floorboard beneath my aunt's loom," Lyra says quietly. "I brought it to Angel because if anyone in this city knows what strange goods are worth, it's her."

Angel picks up the spool, rolling a length of the stiff thread between her thumb and forefinger before sniffing it lightly. "This isn't dock hemp or wool," Angel says, her usual warmth cooling into crisp business. "It's flax treated with imported resin and bone ash, spun in an odd reverse twist. I've seen finished work made from this kind of weave pass through private hands up on the Avenue twice in the last five years. Old families. Never thought twice about it."

> *(If: not(nine_court_backroom_asked_item))*
> > ▸ **"What was Lyra's aunt doing with something from the upper city?"**
> >
> > > "Why would a spinner in Dredge-End have treated thread from the Avenue under her floorboards?" you ask.
> > >
> > > "That's the troubling part," Angel replies, setting the spool onto the oak table. "She wasn't selling to them. Someone was paying her to spin that yarn in tiny batches, isolated from whatever else they're putting together. No names, no context, just piecework."
> > >
> > > Lyra stares at the grey spool, her jaw tight. "She worked that loom past midnight just to keep two little mouths fed," she says in a flat voice, her fingers curling against the oak edge. "If she noticed the ash or asked one wrong question about what it was for, whoever was running that line wouldn't blink at putting her in the ground."
>
> *(If: not(nine_court_backroom_asked_angel))*
> > ▸ **"How do you two know each other?"**
> >
> > > You glance between Lyra and the pawnbroker. "You two seem well acquainted."
> > >
> > > Angel lets out a quiet, amused breath. "A thief who doesn't break things needs a fence who doesn't ask questions. Lyra brought me clean goods for years before she took the Carrion's silver." She waves a hand lightly. "Whatever trouble she left behind with the Oath is her business, not mine. Coin and good sense are all I care about."
> > >
> > > "And she's the only person in Dredge-End who won't sell me out for a copper," Lyra adds flatly.
>
> ▸ **"So where does that leave us? Who do we trace next?"** *(clickable once: (nine_court_backroom_asked_item) and (nine_court_backroom_asked_angel))*
> > "Old blood like that in the Patrician Quarter don't walk into Dredge-End themselves," you say. "They must have used someone in between."
> >
> > Angel nods once. "Someone, or ten different people. You'll need more information first, and you have to figure out what you're dealing with here before you go kicking doors. Luckily, I know just the person to talk to."
> >
> > She reaches under the sorting table, tears off a strip of scrap parchment, and scratches an address beside Lantern Lane in Middle Ward. "Simeon Penn. He runs a cramped appraisal room two doors down from the tinker's alley. Used to be a customs clerk down on the Cargo Quay until a dispute over cooked shipping manifests got him blackballed. Now he appraises old-empire silver and odd heirlooms for me without asking where they came from."
> >
> > She slides the paper across to Lyra, then nods toward the cellar stairs. "One more thing, Lyra. The barracks are packed to the rafters, and half of Vane's recruits gossip like fishwives. I have a spare room above the shop. Move your pack in here while you're poking at this. Nobody watches my roof."
> >
> > Lyra hesitates only a heartbeat before nodding. "Done. Better than dodging Varren's morning roll-calls while we're running down leads."
> >
> > **[Next: Head to Simeon Penn's shop in Middle Ward...]**

## Simeon Penn's appraisal room (Middle Ward)

The address leads you and Lyra off Lantern Lane into a narrow flagstone cut squeezed between a cobbler's loft and a shed. A faded wooden sign bearing a brass magnifying glass hangs crooked above a heavy oak door.

Inside, the shop smells of dry paper, lamp oil, and old wool. Cabinets crowd the walls, filled with tarnished silver plate, clay seals, and stacks of old estate inventories. At a scarred workbench sits a stooped man in his late fifties with ink-stained knuckles and thick brass-rimmed spectacles perched on a crooked nose. A heavy ring of iron keys hangs at his waist.

He looks up as the latch clicks, his eyes squinting behind the thick lenses. "I'm closed to casual trade," he says curtly. "Try the market square."

"Angel sent us," Lyra says, stepping up to the bench and laying the folded address slip beside his scale.

Simeon Penn looks down at Angel's handwriting, then lifts his head to both of you with a quiet sigh. "Of course she did. Lock the door, then, and show me what she couldn't price herself."

Lyra unwraps the oilcloth bundle and sets the spool of grey cord on the scarred wood.

Simeon picks up a pair of brass tweezers, clips an inch of the stiff thread, and slides it beneath a heavy magnifying loupe on a swing-arm stand. He uncorks a small brown phial, touches a single drop of clear solvent to the cut end, and leans in close.

His bored clerk's posture stiffens. For a long moment, the only sound in the room is the tick of a wall clock and the faint hiss of the solvent eating into the resin.

"Where did you pull this?" Simeon asks quietly, without looking up from the lens.

"A dead woman's floorboards in Dredge-End," Lyra replies. "What is it?"

Simeon straightens slowly, pushing his spectacles up his nose. "The flax is reverse-twisted around a core of cured bone ash and bitter myrrh-gum. That's not guild work, and it isn't from the Meridian Empire either, not the one we fought thirty years ago." He taps the bench lightly with one ink-stained finger. "This is First Dynasty technique. Dawn-era binding work."

"People in the city are still making it," you say.

"Someone is paying to have it made," Simeon corrects grimly. "And I can't tell you who from a single spool. I'll need a little time to boil down the resin residue and discreetly cross-check import manifests with an old contact at the customs tower. If anyone is importing something like this, it'll leave a paper trail."

> *(If: not(simeon_checked_lore))*
> > ▸ **Lean over the loupe to examine the treated thread yourself. [Arcana or Religion DC 12]**
> >
> > > *(If: check_success)*
> > > > You lean close beside the brass arm, catching the sharp, acrid bite of the resin beneath the solvent. In old dawn-era funerary and oath-binding texts, cured bone ash and dark myrrh were never mixed for trade goods or battlefield wards. They were burned and braided into ancestral binding cords, meant to seal a bloodline pact or consecrate a private house altar.
> > > >
> > > > Simeon notices your expression and gives a slow, grim nod. "You know the old texts, then. That should tell you how far from ordinary smuggling this is."
> > >
> > > *(Otherwise)*
> > > > You lean in over the glass, but the solvent fumes sting your eyes. Beyond the acrid resin and coarse grey ash, the weave tells you nothing you didn't already hear.
>
> *(If: not(simeon_asked_risk))*
> > ▸ **"If it's that dangerous, why stick your neck out for Angel's errand?"**
> >
> > > Simeon sets his tweezers down with a dry, wry half-smile. "Twenty years ago, the high houses blackballed me out of the customs tower for refusing to cook a shipping manifest. Angel kept my stove lit when nobody else in this city would look my way." He taps the tin box on his desk. "Besides, if old families are importing banned First Dynasty gum under my nose, I'd like to know which bastard is signing the paper."
>
> ▸ **"Tell us when you have a name."**
> > "Do what you need to," you tell him. "Just let us know the moment you have a name."

He slips the clipped sample into a tin box and locks it inside a desk drawer. "Leave the spool with me. Keep out of sight, and wait at Angel's until I send a runner. When my contact pulls the manifest, I'll have word slipped under her door."

*(If: weather_wet)*
> Outside in the flagstone cut, Lyra flips her oiled hood up against the rain.
*(Else if: weather_cold)*
> Outside in the flagstone cut, Lyra pulls her wool cloak closer against the biting chill.
*(Otherwise)*
> Outside in the flagstone cut, Lyra pulls her cloak closer against the harbour wind.
"I'll move my gear into Angel's upstairs room tonight so I'm off the compound roster," she mutters. "Come check on me at The Open Hand when you can. Once his runner shows, we come straight back here."

**[Next: Back to Middle Ward...]**

## Angel's upstairs room: waiting for Simeon's word

You climb the steep wooden steps behind Angel's wool curtain into a small loft room above The Open Hand. Low cedar rafters slant over a straw pallet beside the brick chimney, Lyra's cased recurve hangs on two wall pegs, and a shuttered window overlooks Lamp Stair.
*(If: weather_wet)*
> Rain taps steadily against the slate roof above your head, and damp air seeps around the shutter latch.
*(Else if: weather_cold)*
> A thin draft slips around the shuttered window, though the chimney wall holds a trace of warmth from the shop below.
*(Otherwise)*
> Thin bars of outside light slant through the shutter slats across the floorboards.

*(If: campaign_day < (nine_court_drop_day + 2))*
> Lyra is perched on a pine crate beside the window with a small whetstone and an oilcloth, drawing broadhead tips across the stone. She looks up as the latch clicks and sets the steel aside.
>
> "Wasn't expecting company," she says, a flicker of relief softening her face. "Thought it might be Angel sending up tea."
>
> > *(If: not(upstairs_asked_room))*
> > > ▸ **"How are you holding up out of the barracks?"**
> > >
> > > > "Quiet," Lyra admits, glancing toward the wall pegs where her pack hangs. "No forty recruits snoring beside my ear, and no Varren barking before dawn. Still feels strange, though, sitting still above a shop while whoever killed my aunt walks free."
> >
> > *(If: not(upstairs_asked_word))*
> > > ▸ **"Any word from Simeon yet?"**
> > >
> > > > She shakes her head. "Not yet. No runner has come up Lamp Stair, and I haven't risked showing my face near Lantern Lane in daylight. Give him another day or two."
> >
> > ▸ **"Keep your head down. I'll check back soon."**
> > > "Stay off the street," you tell her. "I'll come back once he's had time to dig."
> > >
> > > Lyra nods once and picks up her whetstone again as you head back down the stairs.
> > >
> > > **[Next: Back downstairs to the shop...]**

*(Otherwise)*
> Lyra is already on her feet when you push the door open, buckling her leather quiver over a dark wool tunic and testing the string of her recurve.
>
> She holds out a folded, grease-spotted scrap of paper. "A boy slipped this under Angel's door earlier," she says, her voice taut. "Found the manifest. Come straightaway."
>
> She checks the shutter, slings her cloak over her shoulders, and nods toward the stairs. "We shouldn't keep him waiting. Let's get up to Middle Ward."
>
> **[Next: Head to Simeon Penn's shop in Middle Ward...]**

## The attack on Simeon's shop

You and Lyra turn off Lantern Lane into the flagstone alley toward Simeon's door.
*(If: weather_wet)*
> Slick rain runs off the eaves and pools between the stones, muting the street bustle.
*(Else if: weather_visibility = "poor")*
> Thick sea mist hangs between the overhanging gables, softening the noise along the lane.
*(Else if: weather_cold)*
> Crisp winter air carries the rattle of iron-rimmed carts and voices down the street.
*(Otherwise)*
> The street carries the steady clatter of the ward.

Before you reach the crooked sign, glass shatters within Simeon's shop. The crash of an overturned cabinet follows, then the harsh scrape of wood across stone and Simeon's ragged shout for help.

Lyra's hand drops immediately to her unslung recurve, nocking a black-fletched bodkin arrow in one practiced motion. "Someone found out he was asking," she hisses, pressing flat against the brick corner. "Watch'll take ten minutes to climb these stairs, and he doesn't have two. How do we hit them?"

> ▸ **Slip down the side alley to the rear shutter. [Stealth or Acrobatics DC 11]**
>
> > *(If: check_success)*
> >
> > > You dart silently down the cramped service passage past the cobbler's wall, vaulting a stacked barrel to pry open Simeon's unlatched rear window. Within the room, two armed men in black travel cloaks have Simeon pinned against his overturned workbench, while a third figure in a high-collared grey coat stands by the ransacked table holding a lit tinder-stick over his papers.
> > >
> > > Just as you drop into the shop at their backs, Lyra looses an arrow straight through the shattered street pane, splintering the wood beside the mage's sleeve and catching all three off guard.
> > *(Otherwise)*
> >
> > > You sprint down the side passage toward the rear window, but your boots clip a stacked timber crate in the gloom, sending it crashing against the brick. By the time you force the wood panel open, the two cloaked killers have already spun around with drawn steel while the slate-coated mage by the table raises a staff, ready for you as Lyra rushes the main door.
>
> *(If: nc_can_disguise)*
> > ▸ **[Cast: Disguise Self] Bluff them as a Watch patrol. [Deception or Intimidation DC 10]**
> >
> > > You step back behind the brick corner, flick your fingers, and let an illusion wash over your shoulders: a Port Watchman's grey-trimmed tabard, brass badge, and peaked iron cap. You stride straight into the broken doorway, barking a sharp patrol challenge.
> > >
> > > *(If: check_success)*
> > >
> > > > The younger killer by the workbench freezes, takes one look at the Watch tabard, and bolts straight out the rear window into the alley before his partner can stop him. The mage and the remaining enforcer catch the glint of Lyra's bow behind you an instant too late to run, spinning to face you with drawn blades and raised staff.
> > > *(Otherwise)*
> > >
> > > > The grey-coated mage takes one sharp look at your boots beneath the illusory cloak and snaps, "Fake!" All three turn toward the doorway at once, blades and staff already rising as Lyra rushes in beside you.
>
> *(If: nc_can_lure)*
> > ▸ **[Cast: Minor Illusion or Thaumaturgy] Lure them to the door, then flank. [Stealth/Acrobatics DC 9]**
> >
> > > *(If: nc_lure_id = "minor_illusion")*
> > > > You weave a sharp phantom sound just outside the broken shopfront: heavy Watchman boots ringing on the flagstones and the shrill double-blast of a brass whistle.
> > > *(Otherwise)*
> > > > You murmur a quick incantation, sending the heavy thud of Watchman boots and a rattling door-knock echoing off the cobbles outside the shopfront.
> > >
> > > *(If: check_success)*
> > >
> > > > The enforcer curses and steps toward the street threshold with his blade up while the leaner cleaner hangs back by the counter. While their eyes are fixed on the empty doorway, you slip silently down the service passage, pry open the rear window, and drop in behind them just as Lyra looses an arrow through the shattered pane.
> > > *(Otherwise)*
> > >
> > > > They hesitate at the sound, giving you a clean start down the alley, but your boots clip a stacked timber crate near the rear shutter. By the time you force the window, all three have spun back with steel and staff ready as Lyra rushes the front door.
>
> *(If: nc_can_flames)*
> > ▸ **[Cast: Control Flames] Flare the mage's tinder-stick. [Stealth or Arcana DC 9]**
> >
> > > Peering past the brick corner through the shattered front pane, you catch sight of the grey-coated mage standing over Simeon's table with a lit pine taper, and you snap your fingers to wrench the flame outward and snuff the shop's oil lamp in the same breath.
> > >
> > > *(If: check_success)*
> > >
> > > > The brand erupts in a blinding tongue of fire across the mage's sleeve as the lamp dies into gloom. He yelps and stumbles back from the desk, beating at his scorched cuff while the two cloaked killers spin blindly in the dark, caught flat-footed as you and Lyra burst through the doorway.
> > > *(Otherwise)*
> > >
> > > > The lamp gutters and the flame flares, but the mage jerks his wrist clear in time and shouts a warning. You and Lyra charge straight through the oak doorway into three ready blades.
>
> *(If: nc_can_jump)*
> > ▸ **[Cast: Jump] Bound up to the rear window. [Stealth DC 8]**
> >
> > > You whisper the spell as you dart into the service alley, clearing the stacked barrel in one effortless spring straight up to Simeon's high rear window without brushing a single crate.
> > >
> > > *(If: check_success)*
> > >
> > > > You unlatch the wooden panel without a sound and drop lightly inside behind the table. Just as your boots touch the floor, Lyra looses an arrow through the shattered street pane, catching all three off guard.
> > > *(Otherwise)*
> > >
> > > > You clear the alley silently, but the dry window latch snaps loud as iron when you force it open. All three spin around with drawn steel and raised staff as Lyra charges the front door.
>
> ▸ **Kick the front door in immediately to draw their blades off Simeon. [Direct Breach]**
>
> > You don't waste a second creeping around the alley. You put your shoulder hard into the oak door, snapping the cheap brass latch and bursting straight into the dusty shop with Lyra at your heels.
> >
> > Two men in black travel cloaks spin away from Simeon's overturned workbench, one gripping a wicked curved knife and the other leveling a short steel blade, while a tall mage in a high-collared coat drops his tinder-stick and lifts an ash staff.

## After the fight

*(If: nc_cleaner_fled)*
> The enforcer crashes backward across a shattered display case and lies still. Against the wall, the grey-coated mage slumps down with a black-fletched arrow buried to the feathers in his shoulder.
*(Otherwise)*
> The enforcer crashes backward across a shattered display case and lies still, while the cleaner crumples beside the counter. Against the wall, the grey-coated mage slumps down with a black-fletched arrow buried to the feathers in his shoulder.

Lyra lowers her bow slowly, breathing hard in the quiet that follows, watching the doorway for any sign of reinforcements before stepping over the broken glass.

From behind his overturned oak workbench, Simeon Penn hauls himself up, clutching a bleeding cut along his forearm with one ink-stained hand. His spectacles are cracked down one lens, and his coat is torn at the collar. For a long moment he simply stares at the bodies on his floorboards, his chest heaving as the truth catches up to him. Someone sent armed killers, with a mage, just to keep him from reading a shipping manifest.

"We can't stay here," Lyra says, stepping back from the shattered pane. "Someone on Lantern Lane heard that crash, or they'll see the smashed window soon enough. Watch patrols will be turning into this cut before long, and whoever sent these three might have another pair waiting down the street."

Simeon's jaw tightens as he looks around the wrecked cabinets, the tarnished silver scattered across the planks, and the table he has worked at for twenty years. "Leave?" he mutters, his voice shaking between shock and stubborn pride. "I built this room out of nothing after they threw me off the quay. Where am I supposed to go at my age?"

> ▸ **"Your shop's still standing, Simeon, and you're alive to come back to it. Grab what matters."**
> > You step over a fallen stool and catch his good shoulder. "If we bolt now, the Watch only finds an empty room and a broken window. You can come back when we've dealt with them. Take what you can't lose."
> ▸ **"They brought a mage to burn your desk with you under it. Stay here and you're dead."**
> > "Look at the floor," you tell him flatly. "They didn't come to rob you. Stay another five minutes and either the Watch hauls you away or their second crew finishes the job."
> ▸ **"Worry about the shop later. Right now, we move."**
> > "Every second we stand here talking brings the Watch closer," you tell him, catching his good arm. "Move now, or none of us walk out of this alley."

Simeon looks down at the scorched edge of his table, then nods once. "Give me two minutes," he says, reaching behind the bench for a battered leather satchel. "Just let me gather what I can't replace."

> ▸ **Search the mage and his crew while Simeon packs.**
>
> > You kneel beside the slumped mage and pat down his high-collared coat. There are no papers on him, only a small leather pouch tucked inside the lining holding three silver marks.
> >
> > The enforcer carries a purse of 1 silver mark and 2 copper bits, and his shortsword lies by his hand, well kept and sharp.
> > *(If: not(nc_cleaner_fled))*
> > > The cleaner's pockets give up 8 copper bits more.
> >
> > You pocket the coins and take the sword before rising.
> >
> > *(If: nc_cleaner_fled)*
> > > **[💰 Found: 4 Silver Marks and 2 Copper Bits]**
> > *(Otherwise)*
> > > **[💰 Found: 5 Silver Marks]**
> >
> > **[🗡️ Found: a shortsword]**
> ▸ **Help Simeon bind his bleeding forearm and sweep his papers into the bag.**
> > You tear a clean strip from a bolt of packing linen and tie off the gash along Simeon's arm while he sweeps his tin sample box, brass loupe, and private notebooks into the leather satchel.
> ▸ **Keep watch at the broken window and hurry them along.**
> > You post yourself beside the shattered frame, watching the flagstone alley and the mouth of Lantern Lane until Simeon buckles his satchel and nods that he is ready.

You guide Simeon out through the narrow alley and down the long stone stairs toward Dredge-End.
*(If: weather_wet)*
> Steady rain helps wash the worst of the street's attention away, letting the three of you slip down to Lamp Stair with hoods drawn low.
*(Else if: weather_visibility = "poor")*
> Thick sea mist wraps the lower terraces, swallowing the three of you before any Watch patrol reaches Lantern Lane.
*(Otherwise)*
> You keep Simeon between you and Lyra with his torn coat pulled over his bloodied sleeve, moving briskly until the crowded roofs of Lamp Stair close overhead.

**[Next: Slip inside The Open Hand...]**

## Back at the Open Hand

The brass bell over the blue door gives a sharp click as the three of you step off Lamp Stair into The Open Hand.

Angel looks up from behind the felted counter with her usual composed, dimpled smile, which vanishes the instant she sees Simeon's cracked spectacles, torn collar, and bloodied sleeve in plain view.

"Who did that to him?" she asks sharply, stepping clear of the scale.

"A crew jumped him in his shop," Lyra says shortly, glancing back through the street glass. "Three of them, including a mage."

Simeon leans one hand on the counter to steady himself. "They knew I was digging, Angel. If these two hadn't turned up when they did, I'd be ash."

Angel's gaze flicks once toward the street, then back to you. "Not up here," she decides, wasting no breath on questions that can wait behind locked oak. "Downstairs, all of you."

She bolts the street door behind you, draws the curtain across the shopfront glass, and waves you toward the cellar stairs.

**[Next: Follow Angel into the cellar...]**

## Cellar debrief: the manifest

The steep wooden stairs drop back into the dry, stone-walled cellar beneath the shop. Simeon sinks heavily onto a wooden stool beside the broad oak sorting table, setting his battered satchel on the planks with a dull thud.

Angel lights the shaded oil lamp and folds her arms, waiting in silence while Simeon catches his breath. After a moment, he reaches under his frayed wool coat and pulls out a crumpled, wax-smudged manifest scrap.

"I wasn't foolish enough to leave the actual evidence sitting in a desk drawer back at the shop. I kept it on me," Simeon says, flattening the paper under the lamp. "The black myrrh-gum and bone ash were logged at the customs tower under House Morvath, cleared out of Alderford under the seal of a wharf tollreeve named Rennick. The shipments come straight down from there on the river barges."

*(If: met_rennick)*
> The name catches in your ear at once: Rennick, the Gilded Scales tollreeve from Alderford's curing sheds.
> *(If: rennick_reported)*
> > You even reported his light scales to Factor Morzan before the company marched south.
> *(If: rennick_disposition = "paid_off")*
> > At Talia's shed he pocketed your ten silver marks and walked away thinking you were easy coin.
> *(Else if: rennick_disposition = "intimidated")*
> > At Talia's shed he folded when you stood your ground and retreated into the rain.
> *(Else if: (rennick_disposition = "humiliated") or (rennick_disposition = "hostile"))*
> > You left him nursing a bruised pride on that wharf, and he is not the kind to forget a face.
*(Otherwise)*
> You never crossed paths with this Rennick yourself during your time in Alderford, though you know the wharf and the Gilded Scales' toll-posts well enough from the campaign.

Lyra leans over the table, her jaw tight as she studies the two names on the scrap.

Angel keeps her voice level. "House Morvath is here in Port Valen, and Simeon needs to stay off the street until we know who is looking for him. Lyra and I have ties in the city we can pull without tipping our hand. We'll dig into Morvath from this end."

Lyra glances up at you. "I know Alderford well enough from the march, same as you, but I've got obligations here I can't walk away from, and Simeon can't set foot on a river barge looking like that. That leaves you to head upriver and see what Rennick is actually clearing onto those boats."

> *(If: not(cellar_asked_leak))*
> > ▸ **"How did they find out you were digging so fast?"**
> >
> > > Simeon rubs his sore forearm with a grimace. "Either my contact at the customs tower panicked when he saw Morvath's name on the slip and sold me out, or Morvath pays someone at the quay to flag anyone pulling their river manifests. Either way, that clerk isn't safe to lean on again."
>
> ▸ **"Simeon, stay under Angel's roof. I'll head upriver to Alderford and pull Rennick's thread."**
>
> > "You can't go back to Lantern Lane," you tell Simeon. "Stay out of sight here until we know how deep this goes."
> >
> > Angel gives a crisp nod. "He stays downstairs. Nobody on Lamp Stair knows he's here."
> >
> > Lyra folds the manifest scrap carefully and tucks it into her belt pouch. "Watch yourself on that wharf, [Name]. If Rennick is clearing cargo for Morvath, he won't be doing it out of kindness. We'll keep digging on the city side while you're upriver."
> >
> > **[Next: Back upstairs to The Open Hand...]**

## Open Hand check-in (while on the Alderford lead)

Angel gives a small nod as you slip past the wool curtain and down the steep wooden stairs. Below, Simeon sits at the oak table with a stoneware mug between his hands, his bruised arm resting in a clean sling. Lyra stands across from him, sorting through a thin stack of dockside tallies.

> *(If: not(oh_asked_simeon))*
> > ▸ **"How are you holding up down here, Simeon?"**
> >
> > > Simeon flexes his fingers cautiously inside the sling. "Sore, not broken. Angel's kept me fed and out of sight, and nobody on Lantern Lane knows I'm breathing. Just get what you need from Alderford before my luck runs thin."
>
> *(If: not(oh_asked_lyra))*
> > ▸ **"Anything new on House Morvath from the city side?"**
> >
> > > Lyra taps the stack of tallies with one knuckle. "Only scraps so far. Their town clerks don't talk to strangers, and Angel's runners are still probing who owns which warehouse slip. Whatever moves their cargo downriver starts with Rennick in Alderford."
>
> ▸ **"Keep out of sight. I'll head back up."**
> > "Stay put," you tell them. "I'll see what Rennick's been stamping on that wharf."
> >
> > Lyra gives a quiet nod and turns her attention to the tallies as you climb the stairs into the shop.
