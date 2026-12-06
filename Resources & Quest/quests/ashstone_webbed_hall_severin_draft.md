# Webbed Hall: Severin's dialogue (draft for review, 2026-12-06)

Every line Severin speaks in the Webbed Hall (`asb_r4`), with what gates it. Sections 1 to 6 are built (pieces 1 to 3, 2026-12-06). The chase is a contest (his Acrobatics roll is the Athletics check's DC); the fight is a hedge-mage body (15 HP, AC 11, Fire Bolt at will, Ray of Frost) whose nerve can break, and he runs but never surrenders (`combat_no_surrender`). Two changes from this draft when built: the Rook line ends "You shut him out." (the draft repeated "left him there"), and a journal-only player asks after "the piece from Marlow's storeroom". Notes in *italics* are for the designer, not the page.

## Ground rules this draft follows

* **His name never reaches the page.** The player has no way to learn "Severin" yet (Osric's thread is unbuilt), so narration and buttons say "the man in the web". Once he admits it, a player who knew of "the Factor" can call him that.
* **He never speaks of the Court.** Pushed on the broker or the buyers, he shuts the subject down.
* **His voice:** a man used to being obeyed, now thirsty, sore and frightened. He gives orders first, bargains second, and sneers when bargaining fails. Smooth, short sentences, contractions, money as his answer to everything.
* **No echoes of Rook or the brigands:** no "eleven years", "trust", "letters", "merchant lords", "old gold", "rich" or "the key to the whole thing".
* **Knowledge gates** (all flags that exist today):
  * **Knows of "the Factor"** (`ab_kf`, worked out once on arrival): `ab_overheard` (the Coffin Hall pair name him) or `ab_office_papers` (Rook's contract names him). Overhearing Rook does not count: he only ever says "him".
  * **Knows Grell's name:** `ab_office_papers`. **Knows it was Lyra's aunt:** that plus `nine_court_stage != "unstarted"`.
  * **Knows of the amulet:** `ab_overheard` or `ab_office_journal`.
  * **Knows Rook is dead:** `ab_rook = "dead"` (every route to this room passes him).

---

## 1. First sight (on entering, before the spider drops)

> The far side of the hall narrows to a doorway in the east wall, and something hangs across it: a long grey bundle of silk, slung from the lintel and turning slowly. A man's head sticks out of the top of it. His eyes are open.

*The spider drops on the next line (piece 1). If the player wins:*

## 2. After the fight (first time)

> The bundle in the doorway jerks. "Is it dead?" The voice is hoarse, cracked dry. "Tell me it's dead."

**Description on first sight up close** (§7: two or three details):

> Up close he is a heavy man past fifty, grey beard cropped short, his face blotched red where the silk has rubbed it raw. He hangs a foot off the floor, wrapped to the chin, with one hand worked free at his chest. A gold ring sits on that hand, too tight to slide off the swollen finger.

Player line, then his first push:

> "It's dead," you say, still catching your breath. "Which is more than it had planned for you, by the look of it."
>
> "Then cut me down." He twists in the silk, and the bundle sways. "Quickly. I can't feel my legs."

*Then the talk menu (§4). Every question is one-time and drops off once asked.*

## 3. Returning to the room (later visits, while he still hangs)

*Described, not quoted (§3 repeating dialogue):*

> The man in the web lifts his head as you come in and starts calling to you before you reach him, the same promises, louder each time.

---

## 4. The talk menu

Buttons:

* **Who he is:** `"Who are you, and what are you doing in a spider's larder?"`
* **(knows of the Factor)** `"You're the Factor, aren't you? The man who hired Rook's crew."`
* **(Rook dead)** `Tell him what became of Rook.`
* **(knows Grell)** `Ask about the line in his accounts: "Grell, the spinner matter."`
* **(knows of the amulet)** `Ask where the amulet from Marlow's storeroom is.`
* **His offer:** `"You keep saying I'll be paid. Paid with what?"`
* **The decisions** (always there): `Cut him down.` / `Kill him where he hangs.` / the room's exits (he stays).

### 4a. Who he is

> "Who are you, and what are you doing in a spider's larder?"
>
> "A man of business who took a wrong turn." He licks cracked lips. "My name's worth nothing to you down here. My purse is. Cut me loose and you'll see what I mean."
>
> "That's a lot of trust to ask from inside a cocoon."
>
> "It's a lot of gold to walk away from."

### 4b. "You're the Factor" (knows of the Factor)

> "You're the Factor, aren't you? The man who hired Rook and his crew. They were sitting on your gold upstairs, waiting for you to come back."
>
> His eyes narrow. "Some call me that." The ring hand flexes against the silk. "Then you know I can pay. Better than any of them."

*Sets `ab_sev_factor` true: buttons may now say "the Factor".*

### 4c. Rook (ab_rook = "dead")

> "Your man Rook is dead," you tell him. @{ab_rook_overheard "He was still in the hall with the statues, cursing whoever left him there."|"I found him in the hall with the statues, and it came to a fight."} "You shut him out and left him there."
>
> For a moment he only breathes. Then his mouth twists. "Rook was paid to wait. He wanted more than he was paid for."

### 4d. Grell (ab_office_papers)

> "I read your accounts," you say. "'Grell, the spinner matter, settled. Three crowns.' What does three crowns buy, exactly?"
>
> "Whatever I need it to." His voice goes flat and careful. "I pay a great many people for a great many things."

*If Lyra's quest has started (`nine_court_stage != "unstarted"`):*

> "It bought a woman's death. She spun thread in Port Valen, and somebody wanted her gone. Who asked you for that?"
>
> He holds your eye, and his jaw sets. "Cut me down first. Then we'll see what I remember." When you wait, he turns his face to the wall. "I'm not talking about that. Ask me something else."

*Otherwise:*

> "That's a cheap price for whatever it was."
>
> "Cheap work is the best kind." He turns his face to the wall. "Ask me something else."

### 4e. The amulet (ab_overheard or ab_office_journal)

> "Your crew stole an amulet from Marlow's storeroom and brought it to you. Where is it now?"
>
> "Somewhere safe." His free hand drifts up toward his throat, and stops. Under the silk at his collar you can see a cord pulled tight. "Get me out of this and I'll show you what it opens. It's worth more than you'd earn in ten years."

*(The cord is what the player sees; the amulet is on him, and he lies. It drops if he dies here, piece 4.)*

### 4f. His offer

> "You keep saying I'll be paid. Paid with what?"
>
> "Gold, for a start. A purse in Port Valen that would keep you a year." He wets his lips again. "And after that, friends. I know men who sit on councils, men who own the barges on the river. One word from me and doors open for you that you didn't know were there."
>
> "And all that from a man hanging in a doorway."
>
> "From a man who'll remember who cut him down."

---

## 5. Cutting him down

Button: `Cut him down.` *(Weapon-neutral: the silk is torn and cut away, which a mage, archer or brawler can all do.)*

> You find the edge of the silk and start working it apart, tearing where you can and cutting where you must. It comes away in long, sticky ropes. When the last loop at his ankles gives, he drops to the floor on his hands and knees and stays there, gasping.
>
> "Thank you," he says, and stands, wincing. He's steadier than he was a moment ago.
>
> Then he laughs, a short ugly bark, and shoves past you into the dark of the east passage. "You should've asked for the gold first!" he shouts back.

Then the chase button: `Go after him. [Athletics vs. his Acrobatics]`, and beside it `Let him go.`

### 5a. Caught (Athletics wins)

> You catch him a dozen strides into the passage and drag him round by the collar. He tears free, backs off a pace, and lifts his ringed hand. Sparks crawl over his fingers.
>
> "You should have taken the money."

*The fight starts: a weak mage, Fire Bolt and Ray of Frost, no surrender; he runs at low HP (piece 3).*

### 5b. He gets away (Athletics loses, `Let him go`, or he flees mid-fight)

> His footsteps slap away down the passage, then fade. A moment later his laughter comes back to you off the stone, and then that fades too.

*Sets the flag that he dies in the Gilded Reliquary (`asb_r6`); his body is found there, no dialogue.*

### 5c. Defeated in the fight

> He folds against the wall and slides down it, and his hand falls open. The sparks go out.

*(No last words: he dies without telling anything, as the plan says.)*

---

## 6. Killing him where he hangs

*He is one of the Court's nine leaders (the designer, 2026-12-06), so his death gets its own line for what the player kills him with. The weapon in hand picks the line (`weapon_type`, `weapon_damage_type`, `equipped_weapon_id`), named through `${weapon_prose}` as an object, never the subject of a verb. Each attack cantrip the player holds adds its own button (`combat_has_cantrip` or `known_<id>`).*

Buttons: `Kill him where he hangs.` (the weapon in hand), and one per cantrip held: `Kill him with Fire Bolt.` and so on.

Every version opens the same way:

> He sees it in your face before you move. "Wait. Wait! Name a price, any price, I'll..."

**Slashing weapon:**
> You draw your ${weapon_prose} across his throat, through silk and all. He makes a wet, choking sound, and the bundle shudders in the doorway, then hangs still.

**Piercing weapon:**
> You drive your ${weapon_prose} through the silk over his heart. He stiffens against the point, the breath rattling out of him, and his weight sags into the web.

**Bludgeoning weapon:**
> You bring your ${weapon_prose} down on the side of his head. The blow snaps it round, and the bundle swings once, twice, and stops.

**Bare hands** (`equipped_weapon_id = "none"`):
> You take his head in both hands and wrench it hard to the side. Something cracks, and he goes slack in the silk.

**Ranged weapon:**
> You step back and take aim. At this distance the shot takes him square in the chest. He jerks once in the silk, and his head drops forward.

**Fire Bolt:**
> A mote of fire leaps from your hand and bursts against his chest. The silk catches at once. He screams, short and high, and you watch the flames burn out on a bundle that has stopped moving.

**Ray of Frost:**
> A pale beam of cold strikes him full in the chest. Frost races over the silk and across his face, his breath comes out as white smoke, and then the smoke stops.

**Chill Touch:**
> A ghostly hand of grey light closes over his heart. His eyes go wide, and the colour drains from his face until it's the same grey as the silk.

**Eldritch Blast:**
> A crackling beam of violet force slams into him. The bundle jerks against its anchors, and when it settles, he hangs limp inside it.

**Shocking Grasp:**
> You lay your hand flat on his chest, and lightning leaps from your palm. He arches and shakes inside the silk, then sags, smoke curling from his collar.

**Poison Spray:**
> You thrust out a hand, and a puff of green, stinking vapour bursts in his face. He gags and chokes against the silk until the choking stops.

*(Fire Bolt also burns the silk off the doorway; every other version has the player cut it away as part of the loot page.)*

*Then the body's loot (piece 4), and the east doorway is clear once the silk is cut away.*

---

## Read-through of the player's lines only (§5 check)

1. "It's dead. Which is more than it had planned for you, by the look of it."
2. "Who are you, and what are you doing in a spider's larder?" / "That's a lot of trust to ask from inside a cocoon."
3. "You're the Factor, aren't you? The man who hired Rook and his crew. They were sitting on your gold upstairs, waiting for you to come back."
4. "Your man Rook is dead. (He was still in the hall with the statues, cursing whoever left him there. / I found him in the hall with the statues, and it came to a fight.) You shut him out and left him there."
5. "I read your accounts. ...What does three crowns buy, exactly?" / "It bought a woman's death. ...Who asked you for that?" or "That's a cheap price for whatever it was."
6. "Your crew stole an amulet from Marlow's storeroom and brought it to you. Where is it now?"
7. "You keep saying I'll be paid. Paid with what?" / "And all that from a man hanging in a doorway."

Each line reacts or takes a view before it asks; none is a bare cue card.

## Open points for the designer

1. **"Sitting on your gold upstairs" (4b):** the Coffin Hall pair said "there's gold in this hill" and were waiting on the Factor. A player who only read the contract never heard that, so for them the second sentence becomes "I read his contract. Two crowns a week, and a bonus when the way was open."
2. **The thank-you before he bolts (5):** keeps the "laughs in your face" beat. Too cartoonish?
3. **Killing him (6):** each weapon kind and attack cantrip now has its own line (the designer, 2026-12-06).
