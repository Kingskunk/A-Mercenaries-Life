# The Nine Court & Lyra's Investigation Plan

## 1. Lore & Faction Identity: The Nine Court

* **Who They Are:** A secretive, insular cabal composed of ancient imperial patrician bloodlines entrenched within the Valen Reach. While newer nobility and common folk think of the "Meridian Empire" as the bureaucratic power that collapsed thirty years ago in the Broken Crown War, the Nine Court traces its lineage and rituals back thousands of years to the *First Imperial Dynasty*.
* **The Archaic Disconnect (The "Cleopatra vs. The Pyramids" Principle):** Just as Cleopatra lived closer in time to the modern era than to the building of the Great Pyramids, the late Meridian Empire was millennia removed from its primal origins. The late Empire that fought the Grey Marches was structured, civilized, and viewed the ancient dawn-era gods and rites as bloodthirsty barbarism. The Nine Court rejects late-imperial "softness," covertly practicing archaic purifications, ancestral blood-preservation rites, and devotion to forgotten gods that civilized society would find abhorrent.
* **The Production Line (Compartmentalized Secrecy):** 
  * The Nine Court requires complex, handcrafted components for their archaic ceremonies (e.g., ritual binding vestments, tallow-soaked burial cords, bone-inlaid spindles, or specific astrological tapestries).
  * To ensure total operational security, the Court never allows a single workshop or artisan to see a completed ritual object. They operate a strictly compartmentalized assembly chain.
  * Anonymous brokers distribute small, seemingly mundane tasks to isolated artisans in the poorer quarters (Dredge-End and lower Middle Ward): one spins a specific mineral-treated cord; another dyes flax in a specific noxious mordant; a third braids it into bands. None of the workers know what they are assembling or who commissioned it.

---

## 2. Lyra's Aunt & The Murder

* **The Aunt's Role:** An expert spinner living in the leaning timber tenements of Dredge-End. To keep food on the table for her two young children while Lyra was away, she accepted well-paying piecework from an anonymous middleman: spinning rare, treated fibers.
* **The Fatal Mistake:** Her aunt was too observant for her own good. She noticed that the thread carried an archaic knot-pattern or emitted a distinct resinous scent, and made an off-hand remark or asked a courier a question.
* **The Liquidation:** To the Nine Court, a Dredge-End spinner is expendable vermin. Within days, she was quietly murdered in her bed. Her workbox and remaining spools were stripped, and artificial rent arrears were levied to make her death look like an ordinary, uninvestigated slum tragedy—starvation, fever, and eviction.

---

## 3. Quest Hook & Initial Foundation

### **The Barracks Hook (`nine_court_hook`)**
* **Requirement:** Lyra's *Five Silver* debt repaid (`lyra_repaid = true`).
* **Setup:** When the player visits Lyra in the Vanguard barracks, she admits she has been digging into her aunt's death and turned up troubling leads that point to something far bigger than ordinary street trouble. She says she cannot handle it alone and asks for the player's help.
* **Meetup Point:** If the player agrees, Lyra tells them to meet her at **the Pawn Shop in Dredge-End** (The Open Hand, off Lamp Stair).

---

## 4. Alderford: Rennick (Part 2, planned 2026-12-06, built 2026-12-11 in `alderford/rennick.txt`; the paper trail and the better late price for the ring are not built)

### Where Part 1 leaves the player
* Part 1 ends at `nine_court_stage = "alderford_lead"`. Simeon's manifest scrap says the black myrrh-gum and bone shard were logged at the Port Valen customs tower under **House Morvath** and cleared out of Alderford under the seal of a wharf tollreeve named **Rennick**, then sent down on the river barges. Lyra sends the player upriver "to see what Rennick is actually clearing onto those boats."
* Angel and Lyra dig into House Morvath from the Port Valen end, and Simeon hides in Angel's cellar.
* Nothing in Alderford reacts to `alderford_lead` yet.

### What the player must learn from Rennick
1. **What** goes onto the barges under his seal, and whether the myrrh-gum and bone shard are all of it.
2. **Who** he clears it for: who stands behind the Morvath name (his uncle, Severin).
3. **Where** it comes from before it reaches the wharf. This is the thread to the Ashstone Barrow and "the Factor."

### Rennick himself (the user's decisions)
* **Name:** Rennick is his family name. His given name is **Osric** (checked unused 2026-12-06). Hold it for a natural reveal: his seal, a signature on a toll slip, or a relative using it.
* **As the prologue shows him:** a Gilded Scales tollreeve in his late thirties. He has greasy hair, a water-stained fur-collared coat, a pewter balance-scale badge and a brass-tipped cane. He runs a shelter-tax racket on the curing-shed workers and never goes anywhere without two dock-guards carrying iron-banded maces.
* **The Rennick family:** sleazy merchants deep in the criminal underworld: drugs, trafficking, theft, murder. They rank as nobles on the rung of the heads of merchant houses.
* **His uncle** is the merchant lord behind the cargo, a close relation who leads a minor house. Osric's clerk's post serving under Factor Morzan is probably the best thing that has ever happened to him.
* **The coup:** Osric hates his uncle and wants to take over the family's criminal business. He is too much of a coward to fight for it and hides behind the thugs he pays.
* **Why he hates him: Rook.** Severin made a hired brigand his right hand and gives him the real work while his own nephew stamps barrels on a clerk's wage. Personal, petty and humiliating. Osric voices it in his own words; he never quotes or echoes Rook's rant.
* **He knows nothing about the Nine Court.** He clears Morvath cargo and takes his cut; who buys it and why is beyond him. No question, check or flag gets Court lore out of him.
* **Still at his post, moved off the curing lofts to the barge berths** in every playthrough, clearing cargo before it is loaded (which is why his seal is on the manifest). No boat passes the weir (Orlov, `factors_hall.txt`): barges load in the lower basin and float down to Port Valen, and upriver cargo goes round the weir by road. (Corrected 2026-12-11: an earlier note put him at a "weir lock", which cannot exist.) If the player reported him to Morzan in the prologue (`rennick_reported`), the move was a demotion and a fine that Severin's influence kept from being worse, and he blames the player. If not, it was a quiet promotion.

### How the encounter runs (the user's decisions)
* **Two routes to build now, and every route ends at Rennick's house:**
  * **The toll-post.** Lean on him at his booth at the barge berths. An evening at the Drowned Oar is a second way to start this same route (it absorbs "catch him off the post").
  * **The paper trail.** Orlov's toll books at the Factor's Hall show which barges he clears; Talia and Maren help here rather than being a route of their own. A way in for quieter players, with no violence.
* **At the toll booth,** the intimidation check has the same result whether it passes or fails: Rennick says "not here" and tells the player to meet him at his house.
* **At his house,** Rennick tries to convince the player to kill his uncle for him.
* **The toll-post:** a squat stone hut at the head of the barge berths in the lower basin, a permanent spot in the Lower Wharf Market (the same berths the player sails from on the river transport). Cargo waits on the wharf until he clears it; only then does it go aboard. A Scales placard, a shuttered window with a shelf of account books behind it, a weighing beam, a smoking brazier, and his two dock-guards on a bench. Open by day; at Dusk and Night the booth is shut and he is at the Drowned Oar, which faces the wharves. Passenger fares are separate: the berth clerk sells passage, Rennick clears cargo.
* **His house:** up on the mill bank, a narrow townhouse he can't really afford, crammed with too much good furniture, no servants, one strongbox.
* **The handover.** He promises **5 gold crowns** (about two months of a labourer's pay, fair for a deadly barrow). Being a cheat, he puts **3** on the table; a Persuasion or Intimidation check gets the full 5. His two dock-guards stand in the room, but he won't risk a fight.
* **Keeping the ring instead (the user's decision, 2026-12-06).** Whoever holds the ring holds Osric, so no path loses House Morvath as a giver of criminal work. Nothing is built for this now; it shapes later jobs.
  * **Held as leverage.** The player keeps the ring. Osric is furious but can't take the house without the seal, so he swallows it and keeps the offer open, and his criminal work goes to the player. Handing the ring over later pays more than the first offer (coin or a favour).
  * **Sold to Angel.** Angel pays more for a house seal than Osric would, and she sells it on to **Corisande Morvath** (below), who takes the house. Osric is finished and blames the player. Corisande owes the player for the seal and takes Osric's place as the giver of House Morvath's criminal work.
    * **Built (2026-12-12):** Angel knows the ring on sight, asks where the player got it and won't buy until Lyra has heard. She makes her offer in the cellar in front of Lyra, who objects and leaves it to the player; afterwards she buys at the counter. Lyra also reacts to the ring going to Osric or Corisande.
  * **Given to Corisande.** The player brings the ring to her in Port Valen instead (below). Same result as the Angel sale, with no middleman.
  * **One role for later jobs:** "the head of House Morvath", filled by Osric (ring handed over or still held) or Corisande (ring sold or given to her). Future jobs hang on that role, not on either of them by name.
* **Barrow cleared first:** the house visit plays the same. Osric starts his nervous pitch; the player puts the ring on the table; shock, then greed, then delight; then the handover.

### The uncle: head of House Morvath, and the barrow's Factor (the user's decisions, 2026-12-06)
* **The uncle is Osric's mother's brother and head of House Morvath,** more a crime family than merchants. This is why the manifest names Morvath, not Rennick.
* **He is the man the brigands call "the Factor." His name is Severin Morvath** (checked unused 2026-12-06). He gives it to almost no one: Rook knows it and would not blurt it, so the brigands only ever say "the Factor." Factor is a rank, used like Lord before a name; the Reach has dozens of factors (Factor Morzan is another), so it is no clash.
* **His signet ring** is on his body wherever he dies (cut down in the web, caught and fought, or found dead in the Gilded Reliquary). Brought to Osric, it proves the death and is the Morvath seal Osric needs to take the house (the handover is above). Needs its own icon.
* **A ring found before meeting Osric:** only Angel will take it. She names the House Morvath crest and says it is worth more to the right relative, which points the player to Alderford even without Lyra's quest.
* **Morvath is a small family.** Osric is next in line, so killing the uncle would make Osric heir of House Morvath and whatever modest wealth it has. That is what he stands to gain. (Severin's natural daughter Corisande is not in line by blood; see below.)
* **Morvath owns no barges.** The river barges belong to the great merchant house that holds them; Morvath cargo travels in hired space on them like anyone else's.
* **Where the uncle is (from the plotter notes on the barrow, 2026-12-06):** he went into the barrow with the amulet and is now cocooned in the giant spider's web in the **Webbed Hall** (`asb_r4`), across the way on. He begs to be cut free and promises gold and power. Freed, he laughs and runs. An Athletics check catches him and starts a fight; he is a weak mage with cantrips only and never surrenders. If he gets away (before or during the fight), he is found dead in the **Gilded Reliquary** (`asb_r6`), killed by skeleton warriors. He carries the amulet if killed in the Webbed Hall. The player must free him, or kill him where he hangs, to go deeper.
* **The barrow stands alone:** a player can stumble into it without meeting Rennick or doing Lyra's quest, so what the player can ask him changes a lot with what they know.
* **He is one of the Court's nine leaders** (the user, 2026-12-06). Killing him makes two of the nine the player has killed so far. His death in the Webbed Hall gets its own line for each weapon kind and attack cantrip (`ashstone_webbed_hall_severin_draft.md` §6).
* **Severin never gives up the Nine Court.** He either dies before he can, or flatly refuses, even when the player holds every flag that makes asking about the Court a real option. He may talk about Osric, Rook, money or the barrow, never the Court.

### The rival claimant: Corisande Morvath (the user's decisions, 2026-12-11)
* **Who she is:** **Corisande Morvath** (checked unused 2026-12-11), about thirty, Severin's **natural daughter**. Not in line by blood, so Osric is still the heir, but the family follows the seal: whoever holds Severin's ring speaks for the house. That is why both of them want it.
* **What she does:** she keeps House Morvath's books and its few rented warehouse bays in Port Valen. Cold, exact, better dressed than Osric will ever be. Rook's wages and the barrow's supplies went through her accounts, so she knows where her father went and that he has not come back.
* **She knows nothing about the Nine Court.** Her books show cargo and payments, never what they are for (guardrail 3).
* **How she puts herself in:** Lyra and Angel's digging on the city side ("we'll dig into Morvath from this end") reaches her: Angel's runners asking about Morvath warehouse slips. She knows Osric hates her father and guesses he means to hire someone, so she comes up the High Grey Road to Alderford to watch him, and takes a room at the Drowned Oar.
* **The approach:** she catches the player on the way to Osric's house, outdoors, never at a table. If the player leaned on Osric at the Drowned Oar, she is waiting outside its door and falls into step as he leaves. If he leaned on him at the berths by day, she is waiting on the lane below Osric's house when he goes up after dark. "Before you knock on that door, hear what I'm offering." Every way the talk ends, she presses a brass warehouse token with her bay number into his hand.
* **Her offer, unlike Osric's:** she does not ask for a killing. "Bring me his ring, whatever state he's in." She pays more than Osric (**7 crowns**, counted out, no haggling), but on delivery at her warehouse bay on the Port Valen customs quay, not coin on the table tonight. She would rather have the house than her father back, and says so plainly.
* **The end of the quest becomes a three-way choice:** the ring to Osric (Osric heads the house), the ring to Corisande (Osric is finished and blames the player), or keep it (both wait on the player, and neither likes it). The Angel sale ends the same as giving it to Corisande.

### The supply, and why Severin went into the barrow (the user's decisions, 2026-12-06)
* **The ingredients come from leyline temples.** The Ashstone Barrow sits on a strong mana leyline (see the Gilded Reliquary note), and First Dynasty builders put their tombs on leylines. Leylines make both of the Court's ingredients:
  * **Bone shard** (retconned from "bone ash", the designer, 2026-12-07): what is left when an awakened skeleton is destroyed, splinters of bone veined with violet by the leyline. It is the skeletons' drop and an alchemy ingredient (answers the open question in the barrow's map notes). The Court grinds it into the core of its binding thread. The item: `EQUIPMENT_AND_ITEMS_REFERENCE.md`, `bone_shard`.
  * **Black myrrh-gum:** the black gum that weeps from the **Myrrhcap** (the designer, 2026-12-07), a pale mushroom glowing faint blue that grows in the **Emerald Artery** (`asb_r8`) and only where the leyline runs close. The player harvests the mushroom (`myrrhcap`); the Court renders the gum from it. Built 2026-12-07.
* **The old supply is running out.** The aunt was already spinning treated thread and Morvath cargo was already clearing through Alderford, so for years Morvath supplied the Court from somewhere else. That source is nearly spent. **Where it was stays a mystery**, a thread to connect later (Severin's letters can hint at it without naming it).
* **So Severin went after a new source:** the Ashstone Barrow. He never got past the spider in the Webbed Hall, so he never reached the gum or the deep dead.
* **The shortage explains the Court's violence:** killing the aunt and sending a mage to burn Simeon's papers fit a nervous Court with a fragile supply chain.
* **The amulet is not simply a key.** It opens the pathway, but what it really is stays an open question, not to be answered now.
* **The player holds on to the amulet; Simeon works from a magical copy** (the designer, 2026-12-14). Built: see "Simeon and the amulet" below.

### Lyra leaves the Nine Court plot (the user's decision, 2026-12-06)
* **Lyra only wants to even the score with whoever murdered her aunt.** The wider Court plot is not hers to chase.
* **She can't get that answer until the player reaches the Factor's Office** (`asb_r3`) in the barrow: Severin's papers there name the hired assassin who killed the aunt.
* **The Factor's Office letter case** holds three papers. The player takes the case and gives it to Simeon in Angel's cellar:
  * **A letter from the Court's broker,** unsigned, sealed with a knot pattern that matches the spool's reverse twist. It pushes Severin for the new supply and says the old source "is spent" without naming it. Since 2026-12-13 it also says there must be "bone and gum for the thread, and thread enough for the rite", so Lyra learns that Anneth spun for some cult without knowing it, and is at peace with leaving it there. The Court is still never named. Simeon has the letter.
  * **Severin's tally of payments,** with a line like "the spinner matter, settled", the assassin's name and his fee. This is Lyra's answer.
  * **His contract with Rook:** mostly flavour, confirming Rook was paid to lead the crew; it rewards a player who met him.
* **That spins off into its own small quest in Port Valen,** in three steps: **find him** (Angel knows a name like his), **corner him** (a freelance blade for hire, not Black Oath), **settle it** (Lyra decides whether she kills him herself). While the player hunts him, he uses the same "ordinary slum death" method on someone else, and they catch him at it. (Planned 2026-12-12 as **Three Crowns**, board `boards/three_crowns.json`: Joss Grell clears dead tenants' rooms for the rent office, and the other target is Ede Marrick, the neighbour who saw him. Not built; it needs its own row in QUESTS.md when it is.)

### Ties already in the game
* **The barrow's "Factor":** the Ashstone Barrow brigands work for someone they call "the Factor." He had the amulet stolen from Marlow's storeroom, opened the pathway with it, went through and left Rook shut out. Rook curses "merchant lords." The barrow's sacks carry "a merchant's mark, half cut away with a knife."
* **Prologue state** is read by the Part 1 debrief and can colour Rennick's tone at the house: `met_rennick`, `rennick_reported` (to Factor Morzan), and `rennick_disposition` (`paid_off`, `intimidated`, `humiliated`, `hostile`).
* **His prologue racket was illegal.** The Toll Register shows the curing lofts are free wharves.
* **Alderford's Factor's Hall** (Orlov) settles "tolls, storage bonds," so it is where a paper trail would sit.
* Talia and Maren, from the curing sheds, have reason to hate him.

### Open questions
* **The amulet:** closed (the designer, 2026-12-21). It goes home to the Marlows of Timbermouth and isn't needed again. See `drafts/marlows_amulet.md`.
* **The old supply:** where it was (a mystery to connect later).
* **The assassin:** where in Port Valen he works. His name is **Grell** (built 2026-12-06: Severin's accounts in the Factor's Office read "Grell, the spinner matter, settled. 3 crowns."; the flag is `ab_office_papers`). A first name is still open.

### Simeon and the amulet (built 2026-12-14, `port_valen/simeon_penn.txt`)
* **When:** straight after Severin's papers (`rn_lyra_grell`), before Three Crowns. Simeon casts **Identify** from a book (a player who knows it can cast it himself), then copies the writing with **Amanuensis**, the D&D 3.5 copying cantrip. The page never names the second spell.
* **What he learns:** the amulet opens one door, and something else in it is fading. He can't read the writing, because too much is worn away. He needs the same letters whole, which is what the mural room in the Deep Ashstone Barrow is for.
* **The shrine is supporting evidence** (the designer, 2026-12-14). A player who read it tells Simeon about Azhmerel, and that the shrine's square letters are nothing like the amulet's. How the two fit together waits for the Deep Ashstone Barrow.
* **The player holds on to the amulet** for the way down. It opens the arched doors at the end of the Twin Crypt (`ab_x3_open`, built 2026-12-14), whether or not Simeon has seen it, and they stay open. They lead to the Deep Ashstone Barrow (`ruins/deep_ashstone_barrow.txt`, once plotted as River Vault): its X1 and first room are built, and the rest waits for the designer's notes.
* **The amulet goes home (built 2026-12-21, `sp_marlow` and `timbermouth/marlows_amulet.txt`).** Once The Second Road is complete, Simeon finds Marlow's name in Severin's accounts and the player takes it back. It had been in the family for generations. The Longshade trapper was Jonas's lie to Clara.
* **Simeon goes home** the next day (`sp_home_day`). His shop is a place off Lantern Lane, open by day, with three jobs to help with and a daily pot of tea. A friend he won't name looks after it: **who that is belongs to the designer.**
* **The mural room is built** (2026-12-14, the Carved Hall, `dab_r3` in `ruins/deep_ashstone_barrow.txt`). The pictures are carved into the stone itself, with no paint (the designer, 2026-12-14), and they tell the story of the Via Secunda to anyone who studies them (`dab_murals` "seen"): necromancers who served Azhmerel, neither good nor evil, founded after a necromancer almost destroyed the empire, who then hunted every rogue of his kind (the designer's story). Their name and rules come only from reading the hieroglyphs with Comprehend Languages (`dab_murals` "read"). The writing is the amulet's own, whole, and the player can copy it for Simeon (`dab_murals_copied`). Simeon's answers are built in `port_valen/simeon_penn.txt` (`sp_walls_`, draft `drafts/simeon_and_the_carved_walls.md`); one last mural deeper down, in Room 5 (below), holds what he still needs. A player who cleared the barrow before Lyra's quest gets two extra beats in part 1 (`drafts/simeon_barrow_came_first.md`).
* **Held back for the Ritual scene:** that the order was later wiped out, the age of the amulet, and the Circle of Rebirth (board `getting_the_amlet_to_unlock_the_door_in_the_deep_ashstone_barrow.json`).
* **Anneth's card (built 2026-12-14, `sp_card_scene`).** Lyra hands it over at her window at the end of Three Crowns, and the player takes it to Simeon's shop. It lists the pieces of a robe in the same handwriting as the letter to Severin: **the thread is for garments people wear before they are sacrificed** (the designer, 2026-12-14). Simeon works out that the wearer isn't meant to go home. He doesn't know what the robe binds.
* **The collar's thread is still on Simeon's spool.** Anneth spun it and hid it, so the first robe can't be finished, and the Court has run out of bone and gum. That gives them a reason to come for it, and nothing uses it yet. The card ends "Then the same again", so more robes were planned, and the cloth Angel saw twice on the Avenue may be two earlier ones.
* **The last mural: Room 5 of the Deep Ashstone Barrow, and Capture Soul (the designer, 2026-12-15).** There are no murals after this one.
  * **The room:** the raised island in the waterfall cave (Hallway 4 looks across at it). A **draugr** climbs out of the stone slab, and partway through the fight it summons **two skeleton warriors** through grey and purple portals. They are weaker skeletons, never above 13 HP; the draugr is roughly 30-45 HP, and the fight is meant for level 3-4. Its stats (built 2026-12-15, the `draugr` type in `tools/enemy_catalog.json`): 40 HP, AC 15, a notched sword at +5 for 1d8+3 slashing plus 1d4 cold, Undead Fortitude, resistant to cold. The designer tested it at level 3 with the default kit and no items: every class can win, but it takes choosing targets, and bad choices die fast. Balanced as is, skeletons included. A copy of the fight is in the dev fights menu (`fight_dev_draugr_test`). Nothing in the room comes back at a refill.
  * **What's in it:** the draugr's **Grave-Mantle**, taken off his body once he falls (a magic cloak that gives the wearer his Undead Fortitude once a day; built 2026-12-15, `grave_mantle`, `dab_r5_take_mantle`, draft `drafts/draugr_grave_mantle.md`; it replaced the magic item first planned for the chest), a chest with coin and **two empty Soul Gems**, and on a stand a **Soul Gem** with a deep blue glow that already holds a soul. Who it was doesn't matter and is never said: nobody has been down here in at least a thousand years.
  * **The curved stones:** once the draugr is dead, whispers come from the half circle of carved stones, louder as the player gets closer, until the letters glow and streams of blue and purple light pour off them into him. He doesn't read the spell, he takes in the practice of it, centuries of it, and comes away able to cast it **innately**. The writing itself no longer matters next to that. The first casters needed components: ground Bone Shards, and the person being killed had to be wearing garments made of the gum thread. Learning a spell innately like this, outside the imperial bloodlines, has only a handful of confirmed accounts. The player can make a History check on what happened to him, and Simeon remarks how extreme it is when he hears about it.
  * **What Severin was after:** the knowledge of the spell **and** the Soul Gems.
  * **What it tells the player:** the cult wants lost knowledge, and a way to take the souls of the dying to power a ritual. Whatever they mean to do, it is bad for the city.
  * **Capture Soul** (innate cantrip, bonus action): a living humanoid (not undead) makes a Wisdom save, DC from the player's best mental score; on a fail it is **Soul Captured** for a minute. If it dies while captured, by anyone's hand, its soul fills an empty Soul Gem; with no empty gem the soul is lost. It uses the humanoid marker that Hold Person reads.
  * **Soul Gems:** a filled gem used from the inventory gives an instant short rest with no time passing and doesn't count against the daily limit; the gem goes back to empty. In the story, the gems can power rituals.
  * **Who knows:** only Simeon learns about the soul gems and the spell.
  * **To build, in pieces:** (1) Room 5 with the fight, the chest, the gem and the stones (built 2026-12-15, `dab_r5`); (2) the Capture Soul spell (built 2026-12-15: `capture_soul` in `tools/spell_book.json`, `resolve_cast_capture_soul` in `combat_spells.txt`, the condition `soul_captured` and `soul_capture_check` in `combat.txt`; its icon is the library's `ICONS/Spell/Soul_Offering_Icon.webp`, the soul gems have their own art); (3) the gems' use from the inventory (built 2026-12-15: effect `soul_rest`, `use_consumable` in `equipment.txt`); (4) Simeon's reaction (built 2026-12-15: `sp_stones` in `port_valen/simeon_penn.txt`, draft `drafts/simeon_and_the_standing_stones.md`; he won't take the gems, and asks the player to tell nobody else). The draugr's own stats (built 2026-12-15, the `draugr` type in `tools/enemy_catalog.json`; the designer tested it at level 3 and found it balanced) and the room's pictures are done. No other magic item comes here: the Grave-Mantle is the only one (the designer, 2026-12-15).
  * **The way out (built 2026-12-15, draft `drafts/deep_ashstone_barrow_last_rooms.md`):** Hallway 5 north of the stones, the lever in Hallway 6 that raises a slab for good (`dab_slab_up`), the climb down from Hallway 7 into the Horned Shrine (`dab_r6`: a locked chest with 120c, an Opal and a Misty Step scroll; Pale Crackroot by the fires), and the back door (`dab_x2`) out to the Brackwater Marshes tile `bx`, which is a way in once found (`dab_x2_found`). The deep barrow gives one level-up point, for the draugr. Every place on the map has its page, picture and sound; only the Ritual scene is still to come.

---

## 5. Ulrich and the Fourth Column (the user's idea, 2026-12-13)

This is the truth behind Varren's Errand (`varren_errand.md`). The player is never told it there.

* **The Fourth Column** is the secret intelligence service of the Gilded Scales. Nothing in the game names it yet.
* **Ulrich of Avir belongs to it.** Timber and stone are a real business and his cover. He would never admit it. His three weeks at Alderford were spent watching the cargo that clears there for House Morvath.
* **The Court wanted him gone, and disgraced.** A murdered agent would be investigated by his own people. One hanged as the Slasher would be disowned. They also wanted the papers in his desk.
* **Captain Trent was the tool.** He was already killing, for his own pleasure. Someone found out and used it. He knows only that a nameless person wanted Ulrich gone, never who, so he has nothing to give the Watch but a refusal.
* **The break-ins served both aims:** the hired men either came back with the papers, or died in the house and made Ulrich look guilty.
* **The player stepped between them without knowing it.**
* **The quarrel over money** (the journal, and Ulrich in the parlor) is Ulrich's cover story.
* **No clue in play.** Nothing in Varren's Errand points at the Court, and Trent is not used again (the user, 2026-12-13).
* **Open:** how Ulrich comes back through Simeon. The user has a plan for this. Do not write or hint at it until they say.

---

## 6. Narrative & Design Guardrails

1. **No Black Oath Connection:** Lyra's aunt's death and the Nine Court are completely separate from the Black Oath syndicate. The Black Oath are transactional street crooks; the Nine Court are an elite, esoteric bloodline cult.
2. **Lyra's Agency:** Lyra remains an archer and a survivor driven by protecting her family and discovering the truth behind her aunt's death.
3. **Keep people out of the Court plot (2026-12-06):** the Court stays hidden by keeping everyone the player meets disconnected from it. **Osric Rennick knows nothing about the Nine Court.** **Severin Morvath never reveals it**: he dies first or refuses, even when every flag makes the question a real option. Lyra steps out once she has her aunt's killer. Only papers (the broker's letter) carry the thread on.
