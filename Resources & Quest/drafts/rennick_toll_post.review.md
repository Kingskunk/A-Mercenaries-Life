# Review notes: The Morvath Seal draft

Notes for `node tools/build_planning_bundle.js --review drafts/rennick_toll_post.md`. Update the History section after each round.

## Facts

- Alderford is a river town. Barges cannot pass the weir: they load in the lower basin and float down to Port Valen. Upriver cargo lands below the weir and goes round by road. River passage is sold by a separate berth clerk at the Lower Wharf Market, not by Rennick.
- The barges belong to one of the three great merchant houses. House Morvath is small and modest, owns no barges and ships in hired space.
- Every player is a member of the Iron Carrion mercenary company in the prologue, and meets Osric Rennick at the curing sheds. Outcomes: reported to Factor Morzan (fined, moved to the barge berths), paid off, intimidated, humiliated (beat his guards), hostile (walked away or lost to his guards), or never met. Reporting only happens on the scales path, which sets intimidated, so reported and humiliated never overlap.
- The Drowned Oar is Maura's tavern. `met_maura` is set the moment the player walks in. It sells spiced river cider for 1 copper bit; at Night it is nearly empty, at Dusk the benches fill slowly. Its normal exit is "Return up the slope to Alderford."
- The Ashstone Barrow (built) is a scorched tomb in a rocky hill between the forest and the salt marsh, up a track off the forest road. Severin Morvath, Factor and head of House Morvath, went in recently with an amulet stolen from Marlow's and Sefton Rook's crew of eight (two crowns a week between them). The player finds Severin hanging in a giant spider's web; he begs. He is killed where he hangs, caught after he runs, or found dead after fleeing. His signet ring can be taken. In his office the player reads three papers and folds them back into the case: an unsigned letter closed with black wax pressed with a reverse-twist knot ("The old source is spent"), accounts with "Grell, the spinner matter, settled. 3 crowns.", and Rook's contract.
- Lyra is hunting the man who killed her aunt, a spinner. Angel runs the Open Hand in Port Valen (a fence with runners). Simeon Penn is a former customs clerk and appraiser who examined the aunt's reverse-twisted spool.
- Corisande Morvath is new in this draft: Severin's natural daughter, about thirty, runs the house's books and rented warehouse bays in Port Valen. She wants her father dead as much as Osric does.
- Money: 10 copper = 1 silver, 10 silver = 1 gold crown. Day labour pays 8 to 10 copper; a soldier earns about 6 silver a month.
- The protagonist is always a man. Never assume his job, weapon or gear. No em dashes in player prose. Choice buttons aim for 100 characters, hard limit 109.
- Draft format: "# section" starts a section, "- Text -> section" is a choice button, "? flag: text" is conditional prose, "set"/"unset" change flags, "=== Text..." is a page break button. rn_barrow is a designer stand-in for the built dungeon; skip it.

## Files

- Resources & Quest/quests/THE_NINE_COURT_PLAN.md | the quest line
- web/mygame/scenes/prologue/alderford.txt:1-40 | the prologue's opening: the player's company
- web/mygame/scenes/prologue/alderford.txt:270-640 | the first meeting with Rennick at the curing sheds
- web/mygame/scenes/alderford/alderford.txt | the built Alderford hub and its menu
- web/mygame/scenes/alderford/drowned_oar.txt | the built tavern
- web/mygame/scenes/alderford/factors_hall.txt | the built Factor's Hall, Orlov
- web/mygame/scenes/port_valen/lyra_quests/lyra_quest.txt | Lyra's earlier quest
- web/mygame/scenes/port_valen/lyra_quests/lyra_nine_court.txt | Nine Court part 1, which hands the player this lead
- web/mygame/scenes/ruins/ashstone_barrow.txt | the built barrow, where Severin dies

## History

Round 1 (2026-12-11), applied: Corisande trimmed to what her books show and given a reason to be in Alderford; Osric owns the amulet and the murder request; the barrow-first path fixed (no re-entry, can skip Osric); Angel's sale has its own debrief line; "Seven!" only on the failed roll, a passed roll pays seven; Osric does not wear the ring before paying; Lyra is told of Severin and the barrow; Brannock named only once heard; five crowns = two months' dock wages, Lyra's three crowns = five months of soldier's pay; booth and tavern staging separated; the lost-lean tail follows the player out and Osric says so.
Round 1, rejected: "Iron Carrion assumes a background" (every player is in the Iron Carrion); "reported and humiliated can overlap" (they cannot).

Round 2 (2026-12-11), applied: Osric no longer echoes Rook's rant; the debrief reports the reverse-twist knot and "the old source is spent", the letter stays in the case, Simeon reads Severin as the carrier; the Oar matches the built scene (cider, Dusk/Night crowds, Maura named); booth watchers and Maura listeners each get their own line; a separate house scene (rn_house_seen) when Osric has already seen the ring; haggle lines depend on whether he offered five; spoken player lines on every failed haggle and in rn_cori_how_*; the ring stays under the player's hand until paid; repeat visits get a short arrival; Corisande's tense changes once she knows he is dead; the tail walks in behind the player; Brannock named at the door; "sealed", the repeated "sack"/"sits"/"for a moment" and the negative runs cut.
Round 2, rejected: the hostile greeting ("you left the sheds to me" fits curing_abandoned, where the player walks out while the sheds are wrecked).

Designer edits after round 2: Corisande gives the barrow's name and location in her first answer, and her question button asks what he was after; she says she wants him dead too; the ring-holder gets his own lines with her and she asks "Does Osric know?"; "books" cut to one use per scene; the player no longer echoes Maura's words back to Rennick.

Designer rewrite after that (2026-12-11), with a check pass: the house visit is tracked by one state (`nc_house_state`: never_unseen, never_seen, pitched, walked); Corisande's offer can be raised for the first time at the payment, with its own lines if Osric's man already saw them together; he can only be shown the ring at the first meeting if Angel has named the crest, and Angel does not identify it twice; the Oar at Night has its own reactions; every haggle result says when the player lifts his hand off the ring; Rennick is told only that people were hurt over the manifest (Simeon is in hiding); the debrief no longer says Rook's crew is dead; Lyra wants Grell and leaves the wax to Simeon.

## Task

You are a sharp, honest developmental editor for interactive fiction. Review the current revision of the draft against the house rules, the facts and the built scenes above (use them to check continuity: what the player already knows, how each existing NPC talks, what the built places contain). Look for what is still wrong or newly broken.

Report under these headings, quoting section names and lines and giving rewrites:
1. Continuity with the built scenes: contradictions, voice drift for existing NPCs, facts the player could not know.
2. Dialogue: stiff, expository or cardboard lines; player lines without voice; any line that echoes an earlier line or another character's words back (the house rule against motifs and refrains).
3. Structure and flag logic: dead ends, choices that do not do what they say, flags set but never read or read but never set, paths that contradict each other.
4. Prose: breaches of NARRATIVE_GUIDELINES.md (quote the rule), repetition along one path.
5. The three best improvements left, in order of impact.
Skip praise. Do not repeat points the history says were applied or rejected. Keep it under 1,800 words.
