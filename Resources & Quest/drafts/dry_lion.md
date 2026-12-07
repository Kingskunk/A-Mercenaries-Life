# When the Water Runs · Playable Draft

Play this draft from the Story Boards server (`/boards` -> `dry_lion` -> **Play draft**, or `/draft?file=drafts/dry_lion.md`). Toggle spells (`known_thaumaturgy`, `known_minor_illusion`, `known_charm_person`) or flags in the side panel to test different builds.

```play
let name = Rowan

# start
[b]◈ WHEN THE WATER RUNS · PLAY DRAFT[/b]

Pick which ending of [i]The Dry Lion[/i] you are continuing from:
- Capped (city_sealed, clerk favor, day +1) -> route_capped
- Quiet repair (hidden_repaired, yard favor, day +1) -> route_quiet
- Failed repair (failed, after 2-day outage) -> route_failed
- Registered (line_registered, Tideday+ / +1 Leverage) -> route_registered

# route_capped
set dry_lion_resolution = city_sealed
set dry_lion_clerk_favor
-> wwr_hook

# route_quiet
set dry_lion_resolution = hidden_repaired
set dry_lion_yard_favor
-> wwr_hook

# route_failed
set dry_lion_resolution = failed
-> wwr_hook

# route_registered
set dry_lion_resolution = line_registered
set dry_lion_clerk_favor
set dry_lion_yard_favor
set has_leverage
-> wwr_hook

# wwr_hook
[b]◈ CONDUIT SQUARE[/b]

A fresh notice sealed in red wax has been nailed to the corner post by the alley off Locksmiths' Close. Half a dozen people from the tenement court stand crowded in front of it, shoulders hunched and voices sharp.

? dry_lion_resolution = city_sealed: The notice says the yard's water is shut off for good, and the monthly rent stays the same. A few paces back by the fountain, Tomas Saye holds a folded city bill under his arm. Nadi Venn catches sight of you and looks straight through you.
? dry_lion_resolution = city_sealed: "The landlord's collector is setting up a table down the alley," Tomas says quietly as you walk over. "I checked the old books after we capped that pipe. The landlord stopped paying the city years ago, even while he kept charging every room for water. I'm a water clerk, not a Watchman. I can't walk into a rent collection and stop them signing his paper, and Nadi won't listen to me."

? dry_lion_resolution = hidden_repaired: The notice adds a new repair bill to every room in the court, blaming the tenants for the trench that was opened in the square. Nadi Venn slips out of the alley shadow and catches your sleeve.
? dry_lion_resolution = hidden_repaired: "The landlord's collector is setting up a table down the alley right now," she murmurs. "He heard the square was dug up over our pipe and brought two hard men with him. If we bring the city clerk into the yard, he'll see the patch you made and cut us off. If we sign this man's paper, he bleeds forty families for a bill the landlord should have paid."

? dry_lion_resolution = failed: The bronze lions pour clear water into the square again after the city crew rebuilt the street, though the side pipe into the alley sits bolted shut with iron. The notice on the post bills every room in the court for the collapsed trench. Across the flags, Mother Marda sets down a flour sack and jerks her chin toward the alley.
? dry_lion_resolution = failed: "The landlord's collector came down from the hill ten minutes ago with two hired men," Marda calls quietly. "Setting up down the alley to squeeze fines and signatures out of folk who haven't had water since the trench went. Nadi's in there with the rest of them."

? dry_lion_resolution = line_registered: Nadi Venn stands near the post with a folded slip from Tomas's inspection gripped in her hand. "Tomas put it in writing that the landlord owes the city, not us," she says quietly. "So his collector showed up early with two hard men. He's setting up a table down the alley to scare everyone into signing away our water before our ten days run out."

- Step into the dispute before the collector opens his book. -> wwr_prep
- Leave the court to settle with its landlord. -> wwr_leave

# wwr_leave
You step back from the notice and leave the tenants arguing under the eaves. The sheet stays nailed to the post on later mornings.
- Return to route picker. -> start

# wwr_prep
Down the mouth of the alley, two thick-shouldered hired guards in boiled leather are setting a folding oak table beneath the stone arch of the porch. A neat man in a slate wool coat is unbuckling a dispatch case beside an iron strongbox.
? dry_lion_resolution != city_sealed: Across the square by the fountain basin, Tomas Saye is kneeling with his leather map case, checking the flow after the trench work.

You have roughly twenty minutes before he opens the rent book. Enough time for one move, not two.

- Pull the city water debt with Tomas. [~20 min, Invest / Pers DC 12] -> pass: wwr_prep_city_pass | fail: wwr_prep_city_fail
- Gather old rent receipts and neighbors. [~20 min, Pers DC 12 / 14] -> pass: wwr_prep_yard_pass | fail: wwr_prep_yard_fail
- Slip onto the stair landing and listen in. [~20 min, Stl / Per / Ins DC 12] -> pass: wwr_prep_collector_pass | fail: wwr_prep_collector_fail

# wwr_prep_city_pass
set has_leverage
set prep_city_pass
set prep_city_tried
Tomas flips through his Second Terrace rolls and pulls a stamped sheet from the back: twenty years of unpaid water fees on the building, coming to two gold crowns plus Magistrates' Court fines. He copies the lot entry and signs the bottom edge with his grease pencil. [b](+1 Leverage, Advantage on Force City Roll)[/b]
? dry_lion_resolution = hidden_repaired: As he hands you the sheet, his eyes narrow on the wet stones trailing out of the alley. "Someone patched that pipe under my nose," Tomas says quietly. "Put this on the table and my office will have to list it properly, one way or the other." [b](Quiet Settlement locked)[/b]
=== Walk down the alley...
-> wwr_porch

# wwr_prep_city_fail
set prep_city_tried
Tomas digs through his case before realizing the older water roll is still locked up at Civic Heights. Twenty minutes are gone and you have nothing stamped to put on the collector's table.
? dry_lion_resolution = hidden_repaired: Worse, your questions catch Tomas's eye. He follows the wet trail of bucket water back toward the alley, his face hardening. "That yard is still drawing off the main," he mutters. [b](Quiet Settlement locked)[/b]
=== Walk down the alley...
-> wwr_porch

# wwr_prep_yard_pass
set has_leverage
set prep_yard_pass
One by one, tin boxes and folded kerchiefs come down from high shelves. Within fifteen minutes Nadi holds a tied bundle of browned monthly receipts going back twelve years, every single one listing the water fee inside the rent. Out at the alley mouth, Mother Marda plants herself square in the arch, with Merrin beside her. [b](+1 Leverage, Advantage on Audit Ledger)[/b]
=== Walk down the alley...
-> wwr_porch

# wwr_prep_yard_fail
set crowd_cold
A few doors crack open an inch and shut again. A weaver's wife shakes her head from the landing. "Last time a tenant waved old paper at the landlord's collector, his hired men threw the man's loom into the cobbles," she says flatly. The court hangs back in the shadows of the stairs.
=== Walk down the alley...
-> wwr_porch

# wwr_prep_collector_pass
set has_leverage
set prep_collector_pass
You catch every word through the stair slats. The collector taps a separate dark-paper pouch inside the strongbox: ten silver marks, one full gold crown, held back on his employer's strict order to buy quiet signatures or fix the pipe quietly if anyone threatens Magistrates' Court. "Not a copper more," he tells his senior guard. [b](+1 Leverage, Adv on Quiet Settlement, Bribe squeeze to 8 SM)[/b]
=== Walk down the alley...
-> wwr_porch

# wwr_prep_collector_fail
set keldmer_alert
A dry stair tread creaks underfoot. One of the hired guards spots your boots through the railing slats. "You on the stairs, down in the square where I can see you," he barks. Below him, the collector snaps the strongbox shut and watches you descend with cool, narrow attention. [b](Keldmer on alert)[/b]
=== Walk down the alley...
-> wwr_porch

# wwr_porch
[b]◈ COVERED PORCH: LOCKSMITHS' CLOSE[/b]

Behind the folding oak table sits a neat, grey-templed man in his mid-forties wearing a slate wool coat with polished brass buttons, ink-stained cuffs, and an iron-bound rent book beside a latched strongbox. Two heavy-shouldered hired guards in boiled leather flank the table, ash cudgels at their belts.

He rings a small brass handbell once and looks up over his spectacles. "Esmond Keldmer, rent-collector for the landlord," he says in a clipped, unhurried voice. "Tenants of the north court will step forward by room number, sign the water waiver, and settle the repair bill."

? keldmer_alert: His gaze flicks straight to you at the edge of the crowd, cool and measuring, and one of the hired guards shifts a half-step closer to the table corner.

He taps the top line of a fresh sheet. "Room four. Venn. Step up and make your mark."

Nadi Venn steps forward with her child clinging to her skirt. Before her fingers touch the pen, you have one opening to break Keldmer's footing at the table.

- Audit Room Four's line beside Nadi's receipts. [~20 min, Invest DC 12] -> pass: wwr_table_audit_pass | fail: wwr_table_audit_fail
- Catch the wording trap in Keldmer's paper. [~20 min, Insight DC 12] -> pass: wwr_table_waiver_pass | fail: wwr_table_waiver_fail
- Stand down the hired guards crowding Nadi back. [~20 min, Athl / Intim DC 12] -> pass: wwr_table_block_pass | fail: wwr_table_block_fail
- if known_thaumaturgy: [Thaumaturgy] Carry the rent figures across the court. [Arcana DC 11] -> pass: wwr_table_arcane_pass | fail: wwr_table_arcane_fail
- if known_minor_illusion: [Minor Illusion] Project the water-fee column above the table. [Arcana DC 11] -> pass: wwr_table_arcane_pass | fail: wwr_table_arcane_fail
- if known_charm_person: [Charm Person] Soften Keldmer into naming his limit. [Slot, Arcana DC 10] -> pass: wwr_table_arcane_pass | fail: wwr_table_arcane_fail

# wwr_table_audit_pass
set has_leverage
set high_leverage
You step up beside Nadi as her witness while Keldmer turns the open rent book toward her. Your finger tracks straight down the water-fee column running through every room on the page, matching Nadi's browned monthly receipts. A murmur ripples through the crowd packed under the arch as Keldmer stares at you in flat silence. [b](+1 Leverage)[/b]
-> wwr_climax

# wwr_table_audit_fail
set keldmer_alert
Keldmer turns the thick page with a crisp snap before you can match the room lines, laying his brass ruler across a dense block of yearly upkeep clauses. "General building upkeep, written into every lease," he says smoothly. A few tenants glance down at their boots. [b](Keldmer on alert)[/b]
-> wwr_climax

# wwr_table_waiver_pass
set has_leverage
set high_leverage
You catch the trap buried in one plain line at the foot of the sheet: [i]"settled in full, waiving all prior claims and admitting to an illegal pipe."[/i] You read it aloud so every person under the arch hears it. Nadi pulls her hand back from the pen as an angry rumble rolls across the landing. [b](+1 Leverage)[/b]
-> wwr_climax

# wwr_table_waiver_fail
Keldmer slides his thumb neatly over the small print and recites a bland summary of standard lease terms, talking smoothly over your half-caught phrases until the crowd looks unsure whether you spotted a trap or are only guessing.
-> wwr_climax

# wwr_table_block_pass
set has_leverage
set high_leverage
You step straight into the gap between the taller hired guard and Nadi, planting your feet on the dry flags. "She signs nothing with a club at her ribs." You hold your ground until the guard's hand eases off the ash grip and the tenants press forward shoulder to shoulder. [b](+1 Leverage)[/b]
-> wwr_climax

# wwr_table_block_fail
set keldmer_alert
The guard drops his shoulder and drives you hard back into the brick jamb of the archway. Stone cracks against your ribs, knocking the wind out of your lungs. "Keep your hands clear of my men," Keldmer says coldly. [b][-3 HP][/b]
- Throw hands with Keldmer's hired guards under the arch. [Nonlethal Brawl] -> won: wwr_porch_brawl_win | lost: wwr_porch_brawl_loss
- Catch your breath and stay out of their reach. -> wwr_climax

# wwr_porch_brawl_win
set has_leverage
set high_leverage
set guards_beaten
The first guard hits the dry flags hard beside the folding table, dropping his ash cudgel; the second staggers back against the alley wall with a split lip and raises both hands. Keldmer's pen freezes over his inkwell, the cool composure gone from his eyes. [b](+1 Leverage)[/b]
-> wwr_climax

# wwr_porch_brawl_loss
The two guards pin your arms and shove you hard across the flagstones before a Watch whistle shrills two streets over and makes them step back. You haul yourself upright, bruised and breathless, while Keldmer straightens his cuffs.
-> wwr_climax

# wwr_table_arcane_pass
set has_leverage
set high_leverage
Your magic lands cleanly under the stone vault, exposing the unpaid water fees (or Keldmer's one-gold-crown limit) in front of Nadi and the packed porch. Keldmer's knuckles whiten on his brass ruler. [b](+1 Leverage)[/b]
-> wwr_climax

# wwr_table_arcane_fail
set keldmer_alert
The casting falters under the low stone arch. Keldmer does not blink as he taps his inkpot. "Street tricks do not settle an account," he says flatly.
-> wwr_climax

# wwr_climax
The murmuring under the stone arch drops to a taut hush. Nadi stands with her pen untouched, the crowd watching your face and Keldmer's in turn.

? has_leverage: Esmond Keldmer closes his spectacles slowly and lays them across the open rent book. "Step to the corner of the table," he says softly, unlatching the iron box a thumb's width to show bright silver wrapped in dark paper. "Six silver marks, paid right now. You sign the witness line saying the court ran an illegal pipe without the owner's knowledge, and you walk back to Conduit Square."
? not has_leverage: Esmond Keldmer does not offer a coin or a concession. He taps the pen twice beside Nadi's name. "Either you have something that will stand up before a Magistrate, or Room Four signs the waiver and pays the bill."

- Force Keldmer to put the yard onto the city roll. [Pers / Invest / Intim] -> pass: wwr_end_roll | fail: wwr_end_failed
- if dry_lion_resolution != hidden_repaired or not prep_city_tried: Broker a quiet repair and permanent rent credit. [Pers / Insight / Intim] -> pass: wwr_end_truce | fail: wwr_end_failed
- if has_leverage and prep_collector_pass: Squeeze Keldmer for eight silver marks and sign his paper. [8 SM] -> wwr_end_bribe_squeeze
- if has_leverage: Take Keldmer's six silver marks and sign his paper. [6 SM] -> wwr_end_bribe
- if not has_leverage: Back out and let the court settle on Keldmer's terms. -> wwr_end_failed

# wwr_end_roll
set wwr_resolution = city_roll
set wwr_ward_perk
Keldmer's jaw sets for a long moment before he unlocks the iron strongbox, counts out the back-debt bond onto the table, and registers the court's standpipe on the Second Terrace city roll beneath Tomas Saye's wax. Tomas presses the square brass city tag into Nadi's hand.

"Listed and bonded," Tomas tells the crowd cleanly. "No private landlord can shut off their water again without an order from the Water Commissioners." While Keldmer marches out with his hired guards, Tomas counts four silver marks from the district maintenance purse into your palm.

[b][Reward: 4 Silver Marks | Yard Standpipe Registered | +1 Heroic Inspiration | Middle Ward Perks (Free Greyday Pasty & 1c Bath Soaks)][/b]
=== Return to Conduit Square...
-> start

# wwr_end_truce
set wwr_resolution = quiet_settlement
set wwr_ward_perk
Keldmer does the math faster than anyone else under the arch: a Magistrates' fine costs two gold crowns, while a quiet settlement stays well under his one-gold-crown limit. He agrees to pay for a proper bronze collar (and reconnection fee if capped) out of his box and writes a permanent water-credit into the rent book for every room in the court.

Nadi reads every word aloud with Mother Marda at her shoulder. After Keldmer leaves, Nadi catches up at the alley mouth and presses three worn silver marks into your palm alongside a nod from Marda and Merrin. "From the court, the bakehouse, and the baths," she says quietly. "Our water runs, our rent drops back where it belongs, and nobody has to watch the stairs for hired muscle. Thank you, ${name}."

[b][Reward: 3 Silver Marks | Quiet Settlement | Middle Ward Perks (Free Greyday Pasty & 1c Bath Soaks)][/b]
=== Return to Conduit Square...
-> start

# wwr_end_bribe_squeeze
set wwr_resolution = bribe_taken
"I heard you counting ten silver marks into that reserve pouch on the stair," you murmur across the strongbox lid. "Eight silver marks, or I tell the whole court what your employer gave you to spend." Keldmer slides eight silver marks across the dark wood without a word. You sign the witness line while Nadi steps back into the stairs in silence.

Across Conduit Square, Mother Marda turns back to her oven hearth without meeting your eyes, and Merrin pulls her bathhouse curtain shut.

[b][Reward: 8 Silver Marks | Middle Ward Cools Toward You][/b]
=== Return to Conduit Square...
-> start

# wwr_end_bribe
set wwr_resolution = bribe_taken
You take the pen and sign your name neatly on the witness line. Keldmer slides the roll of six silver marks across the wood. "Sensible," he murmurs. Nadi stares at the wet signature, pulls her child close, and steps back into the shadows of the stairs.

Across Conduit Square, Mother Marda turns back to her oven hearth without meeting your eyes, and Merrin pulls her bathhouse curtain shut.

[b][Reward: 6 Silver Marks | Middle Ward Cools Toward You][/b]
=== Return to Conduit Square...
-> start

# wwr_end_failed
set wwr_resolution = failed
Esmond Keldmer snaps the iron-bound rent book shut, locks the brass clasp on his strongbox, and nods once to his hired guards. "Nothing here will hold before a Magistrate," he says coolly. "The yard stays shut off for good, and monthly rents stand unchanged."

The guards clear the arch ahead of him. Behind them, the porch empties in heavy silence, leaving the red-wax notice still nailed to the corner post.

[b][Outcome: Keldmer Walks Out | Court Loses Its Water][/b]
=== Return to Conduit Square...
-> start
```
