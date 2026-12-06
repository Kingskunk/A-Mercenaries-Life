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

## 4. Alderford: Rennick (Part 2, planned 2026-12-06, not built)

### Where Part 1 leaves the player
* Part 1 ends at `nine_court_stage = "alderford_lead"`. Simeon's manifest scrap says the black myrrh-gum and bone ash were logged at the Port Valen customs tower under **House Morvath** and cleared out of Alderford under the seal of a wharf tollreeve named **Rennick**, then sent down on the river barges. Lyra sends the player upriver "to see what Rennick is actually clearing onto those boats."
* Angel and Lyra dig into House Morvath from the Port Valen end, and Simeon hides in Angel's cellar.
* Nothing in Alderford reacts to `alderford_lead` yet.

### What the player must learn from Rennick
1. **What** goes onto the barges under his seal, and whether the myrrh-gum and bone ash are all of it.
2. **Who** he clears it for: who stands behind the Morvath name.
3. **Where** it comes from before it reaches the wharf. This is the thread to the Ashstone Barrow and "the Factor."

### Rennick himself (the user's decisions)
* **Name:** Rennick is his family name. His given name is **Osric** (checked unused 2026-12-06). Hold it for a natural reveal: his seal, a signature on a toll slip, or a relative using it.
* **As the prologue shows him:** a Gilded Scales tollreeve in his late thirties. He has greasy hair, a water-stained fur-collared coat, a pewter balance-scale badge and a brass-tipped cane. He runs a shelter-tax racket on the curing-shed workers and never goes anywhere without two dock-guards carrying iron-banded maces.
* **The Rennick family:** sleazy merchants deep in the criminal underworld: drugs, trafficking, theft, murder. They rank as nobles on the rung of the heads of merchant houses.
* **His uncle** is the merchant lord behind the cargo, a close relation who leads a minor house. Osric's clerk's post serving under Factor Morzan is probably the best thing that has ever happened to him.
* **The coup:** Osric hates his uncle and wants to take over the family's criminal business. He is too much of a coward to fight for it and hides behind the thugs he pays.

### How the encounter runs (the user's decisions)
* There are several ways to reach him (the toll booth, catching him off the post, the paper trail), and **every route ends at Rennick's house**.
* **At the toll booth,** the intimidation check has the same result whether it passes or fails: Rennick says "not here" and tells the player to meet him at his house.
* **At his house,** Rennick tries to convince the player to kill his uncle for him.

### Ties already in the game
* **The barrow's "Factor":** the Ashstone Barrow brigands work for someone they call "the Factor." He had the gilded amulet stolen from Marlow's storeroom, opened the pathway with it, went through and left Rook shut out. Rook curses "merchant lords." The barrow's sacks carry "a merchant's mark, half cut away with a knife."
* **Prologue state** is read by the Part 1 debrief and can colour Rennick's tone at the house: `met_rennick`, `rennick_reported` (to Factor Morzan), and `rennick_disposition` (`paid_off`, `intimidated`, `humiliated`, `hostile`).
* **His prologue racket was illegal.** The Toll Register shows the curing lofts are free wharves.
* **Alderford's Factor's Hall** (Orlov) settles "tolls, storage bonds," so it is where a paper trail would sit.
* Talia and Maren, from the curing sheds, have reason to hate him.

### Open questions
* **Morvath vs Rennick:** the manifest names House Morvath. Suggested fit (not yet agreed): the uncle is Osric's mother's brother and head of House Morvath, which keeps the Morvath name on the paper and lets Osric sell him out without giving up his own name.
* **Factor naming clash:** the prologue's "Factor Morzan" and Alderford's Factor's Hall share the title with the barrow's "Factor." Decide whether that is a red herring or the same man, and whether the barrow's Factor is the uncle.
* **Is he still at his post?** If the player exposed or reported him in the prologue, decide how he kept his seat or where he was moved.
* What the toll-post looks like (never described so far), and where his house is.
* How many approach routes to build.

---

## 5. Narrative & Design Guardrails

1. **No Black Oath Connection:** Lyra's aunt's death and the Nine Court are completely separate from the Black Oath syndicate. The Black Oath are transactional street crooks; the Nine Court are an elite, esoteric bloodline cult.
2. **Lyra's Agency:** Lyra remains an archer and a survivor driven by protecting her family and discovering the truth behind her aunt's death.
