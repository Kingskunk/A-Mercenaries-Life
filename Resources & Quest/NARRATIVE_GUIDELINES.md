# Narrative Guidelines

Use this guide for what the player reads. See [Quest Design](QUEST_DESIGN_RULES.md) for decisions, discovery and pacing, and [Gameplay Mechanics](GAMEPLAY_MECHANICS_RULES.md) for state, rendering and validation.

## 1. Perspective & Player Knowledge

* **Second-Person Subjective Anchor:** Narration is limited to what the protagonist directly sees, hears, smells, feels, or recalls.
* **No Authorial Knowledge:** Never name a distant location, enemy plan, faction title, or officer's secret past unless an NPC speaks it, a scout reports it, or the protagonist observes it or deduces it in-universe.
* **Recognizable social stations.** Name a broad role when the protagonist can recognize it from visible dress, insignia or duties. In the Western Vale, gilded spurs and personal heraldry distinguish knights. Mail under household livery can mark a man-at-arms. Keep ordinary guards and town watch in their own roles. A fine horse alone tells you little. Names, offices and landholdings still need an in-world source.
* **Leave the player’s history open.** He might be a trader, a warlord, a baker or a drifter. Let him establish his occupation. NPCs can react to his race and permanent appearance. Clothing and weapons can change and cannot establish his identity or occupation on their own.
* **The Protagonist Is Always a Man:** Write narration, NPC dialogue, and RP prompts with the player as a man (natural masculine references like "man", "lad", "handsome", or "he/him" when NPCs refer to him). Do not hedge with gender-neutral phrasing for the protagonist.
* **Describe what he wears now.** Name a starting item only while it is the only possible piece. Later, use the current description or neutral wording. See Gameplay Mechanics §2 for equipment variables and Narrative Guidelines §7 for shared combat prose.
* **Let names emerge in play.** Until the protagonist learns a stranger’s name by hearing or reading it, use appearance, role or rank in narration and choice labels. See Quest Design §1 for discovery conditions.
* **No Telepathic NPC Insight:** Never state what an NPC thinks or feels omnisciently — only physical tells (voice pitch, posture, clenched jaws, avoided eye contact).
* **Match Sensory Detail to the Scene's Established Vantage:** Once prose fixes the protagonist's physical distance from a place ("close enough to see, far enough to stay out of reach"), later beats in that same scene must stay within what that distance can actually reveal — sound carrying, a silhouette on a wall-walk, a lit window — not close-up dialogue or fine handwork happening behind a gate the protagonist isn't standing inside.
* **Visible Evidence for Crowd & NPC Roles:** The protagonist does not see an NPC's job title or role floating over their head — only physical posture, visible clothing, worn tools, and what the person's hands are actively doing. Unless backed by clear visual or auditory cues that make a person's trade obvious, labeling generic crowd members as "off-duty lightermen, carters, and dredgers" makes an unearned assumption.

## 2. Narrative Continuity

* **Never Reference an Event, Item, or Secret the Player Never Actually Saw:** Lines like "just as X promised" must trace to real prior text; a choice must never assume the player leveraged information or an item they never unlocked. If no such moment exists, write a generic beat ("as the plan called for") instead of inventing a false callback.
* **Never Assert an Absolute About the Player's Wider History:** The mirror-image bug — a claim like "the first thing you've eaten that someone else paid for" or "for the first time since X, the quiet is yours" asserts something *didn't* happen anywhere else across an open world the engine doesn't track, and open-world sequencing means it can go false the moment other content lets the same thing happen somewhere else first. Ground the beat in what's true of *this specific moment* (what this meal costs, what this room lacks) instead of ranking it against everything that came before. (Historical example: caught in the Rusty Anchor's stew and loft beats, since removed along with that quest — the fix was to describe the meal being free and the room being empty, not the player's whole eating/lodging history in the district.)
* **Bridge Shared Merge Labels (No Off-Screen Plan Jumps):** When multiple branches converge on one shared label, check the transition from *every* incoming beat — especially when shifting out of an argument or reveal into a physical task. Show the pivot and any preparation on the page (strapping on a harness, gathering bait, stating the immediate goal) before dialogue or actions rely on it.
* **Cross-Squad/Cross-NPC & Rename Sweeps:** A character absent from a given squad's path shouldn't be name-dropped as if they'd interacted there. When renaming or cutting a character, search and reconcile every scene file before calling the change complete.

## 3. Prose Craft & Vocabulary

* **Factor is a title.** Use it for an established merchant lord or holder of a Factor's office, as described in the Gilded Scales Lorebook entry. For everyday trade, use merchant, buyer, carter, or another word for the person's actual work. Use merchant wagons for the vehicles.
* **Vary Vocabulary Across Adjacent Text:** Check descriptive vocabulary (verbs, adjectives, sensory words) against the current scene and the last one or two — AI writing reflexively repeats words nearby; if one was just used, pick another.
* **Substance Over Spice:** Avoid purple prose. Ground scenes in physical sensation — weather, terrain, gear weight, exhaustion, cold — so the player inhabits the moment.
* **Trust What's Shown:** Don't restate in narration what an action or line of dialogue already made clear. If a beat needs a gloss to land, fix the setup, not a tacked-on explanation.
* **Simplify Language:** Try to simplify the prose to where your average modern 20-25 year old would understand and can conceptualize.
* **Table-Facing DM Voice:** Write as though you are describing the scene aloud to one player at the table. Keep the protagonist's immediate senses and choices in the foreground, use present-tense delivery where practical, and prefer short connective beats over long authorial summaries. Let NPC dialogue, visible behavior, and discovered details carry the world's interpretation; do not explain the moral or thematic meaning of a place after the description has already shown it.
* **Jargon & Table-Facing DM Standard:** Avoid jargon. If a word requires a dictionary, a footnote, working in a specialized trade, or a parenthetical gloss to understand to the average modern day person (e.g. *herse, lunellum, municipal, berms, firkin, jetties*), it pulls the player out of the fiction. Replace these specialized terms with vivid, tactile, sensory descriptions that any player immediately pictures or can conceptualize.
* **Plain Word First (Setting Lists Are Reference, Not Vocabulary):** Period and trade word lists say what exists in the world, not which words to write. Use the everyday word (barrel, gate, stone) unless no plain word is accurate, and use any trade term no more than once per scene. Do not reach for a word because it is period-flavored or appears on a list. Words that start to recur across scenes (flume, ledger, tally, sealed, stamped, vellum) go into `RESTRICTED_WORDS` in `tools/lint_vocab_overuse.js` — any use of `tally` / `tallies` / `tallied` must be explicitly justified to the user if no everyday modern word (*count*, *total*, *mark*, *list*, *record*) can replace it. The same applies to the Lorebook (`web/mygame/lorebook-*.js`).
* **Reserve "Seal" for Wax-and-Signet Authority:** Do not use `seal` / `seals` / `sealed` / `sealing` as a catch-all for every mark, closure, deal, or ward. Keep it for actual wax-and-signet authority (a lord's, mayor's, or city's wax seal on a writ or official letter, or an already-named fixture such as Port Valen's Seals Window). Everywhere else, use the plain, concrete word for what the thing actually is (tracked in `tools/lint_vocab_overuse.js`):
  * **Marks, stamps & emblems:** *stamp*, *signet*, *mark*, *crest*, *emblem*, *tag* (*"Gault's signet"*, *"the three-masted crest"*, *"checked the merchant's mark"*, *"customs lead tags"*).
  * **Closed or official papers:** *wax-closed*, *folded*, *tied*, *stamped*, *signed*, *witnessed*, *registered* (*"a tied packet"*, *"a witnessed writ"*, *"a stamped slip"*).
  * **Casks, crates, doors, tunnels & cracks:** *plugged*, *tarred*, *pitched*, *stoppered*, *strapped*, *bolted*, *barred*, *walled up*, *spiked shut*, *patched*, *mended*, *closed* (*"pitched casks"*, *"stoppered vials"*, *"iron spikes pinning the planks"*, *"mend the split"*).
  * **Agreements & deals:** *bind*, *strike*, *close*, *settle*, *shake on* (*"offers her hand to close the deal"*, *"struck the bargain"*).
  * **Clerk counters & windows (new places):** *registry*, *stamp*, *clearance*, *records* (keep already-established place names consistent).
  * **Magical or sacred locks:** *ward*, *binding*, *sigil*, *glyph*, *lock* (*"a broken grave ward"*, *"Veyra's sigil"*).
* **Don't Default to "Clerk" for Every Desk Worker:** Do not use `clerk` / `clerks` / `clerical` as a catch-all for every person behind a counter, scale, barge plank, or door. Keep `clerk` for established named titles (*Chief Clerk Orlov*, *Clerk of the Hall*) or an actual junior office clerk on first mention. Everywhere else, use the specific role for what they do—or cut the word altogether (tracked in `tools/lint_vocab_overuse.js`):
  * **Deeds, titles, contracts & records:** *registrar*, *recorder*, *scrivener*, *scribe*, *notary*.
  * **Coin, deposits, Factors' Hall & counting rooms:** *teller*, *cashier*, *bookkeeper*, *assayer*, *sub-factor* / *factor's man*.
  * **Doors, queues & steward's office:** *usher*, *doorward*, *bailiff*, *beadle*, *attendant*, *steward's secretary*.
  * **Markets & weighing:** *weighman* / *weighmaster*, *scaler*, *runner*, *apprentice*, *counting-house hand*.
  * **Barges, wharves & tolls:** *purser*, *wharfinger*, *berth-master*, *supercargo*, *toll-keeper* / *tollman*.
  * **Mercenary / military muster & pay:** *paymaster*, *roll-keeper*, *muster-scribe*, *quartermaster's scribe*.
  * **Village halls:** *reeve's man*, *village scribe*, *hall hand*.
  * **Cut it when unneeded:** After first mention, use pronouns, a physical tag (*"the grey-haired man"*), or a name instead of repeating *"the clerk"*. Name the place or institution instead of the staff (*"Go to the public counter"*, *"Ask at the desk"*, *"BY ORDER OF THE HALL"*), and let shutters, bolts, or notices carry ambient lines without inventing a generic clerk.
* **Cut Hyphenated Modifiers & Unnecessary Adjectives:** Don't stack hyphenated compound adjectives or filler modifiers onto nouns (*soot-seasoned skillet*, *iron-strapped planks*, *stone-and-timber cottage*, *mud-splashed riding coat*, *ash-choked grate*, *cloth-wrapped bundle*). Use the plain noun (*the skillet*, *the planks*, *the cottage*, *a muddy coat*, *the cold grate*) and only keep an adjective when it is doing real work the noun alone cannot.
  * **No made-up hyphenated nouns either.** Don't join two plain words into a new name for a thing (*press-barn*, *road-chest*, *cart-stave*, *wheel-block*, *belt-tool*, *wine-house outrider*). The reader has to stop and work out what it is. Use the real word if there is one (*press house*), the plain noun (*the barn*, *the loft*, *a stake*), or say what it is (*the village chest*, *an outrider for a Langston wine house*). Ordinary two-word nouns stay two words with no hyphen (*wine buyer*, *barrel chute*, *back road*).
  * **Don't stack them.** Two compounds on one noun (*a squat red-clay press-barn*) is always wrong. Pick the one detail that matters and drop the rest.
  * **What stays:** hyphenated words a dictionary already has (*half-orc*, *middle-aged*, *empty-handed*, *grey-haired*, *ice-cold*), physique in a first description of a person (*broad-shouldered*, *broken-nosed*), a name the game gives something (*the wheel-and-vine mark*), and an animal's speech through *Speak with Animals*, which is meant to sound strange (*two-legs*).
* **Name Places by What They Are.** A new town's places and its odd objects follow Plain Word First too: "the meeting hall", not "the green"; say what a thing looks like and is used for (a mound of earth that burns wood slowly into charcoal) rather than its trade name. A borrowed or technical word needs a first use that teaches it, and still no more than once per scene.
* **Plain Parts Over Mechanical & Workshop Names:** Treat mechanical, nautical, and workshop nouns (*winch, capstan, windlass, davit, pawl, sluice*) as jargon. Describe the device by its familiar parts and motion (*hand crank, winding drum, rope and pulley, sliding gate*). If a later line or choice refers to a working part (a handle, crank, lever, pin, or catch), establish that part in the first description of the object so the player already has it pictured.
* **No Em Dashes in Player-Facing Text.** Prose, dialogue, choice buttons, lorebook entries and quest-log lines never use an em dash (—). Use a comma, a full stop, or rephrase: "Here, two silver marks for your time." `tools/lint_no_em_dash.js` flags them (it runs in `tools/lint_all.js`). Dashes inside these design documents are notes for the writer, not a style to copy.
* **Keep sums consistent.** A promised wage, price or bribe must agree with the amount paid. See Quest Design §4 for the economic review.
* **Responsive Description Over Set Dressing:** A location should answer the player's arrival and recent action. Mention the person calling for help, the cart blocking the road, the guard watching the gate, or the rain soaking the character's sleeve before adding broad city description. When a scene pauses for a choice, end on a concrete opening the player can act on.

## 4. Natural Dialogue & Character Voice

* **Imperfect, Not Clinical:** Dialogue should sound like a person talking — fragments, contractions, implication — not two characters explaining things they'd both already know for the player's benefit. Use contractions by default in ordinary speech; reserve expanded forms for deliberate emphasis, ritual language, legal speech, or a clearly formal character voice.
* **Keep Short Instructions Self-Contained:** Natural fragments are fine, but telegraphic trade shorthand that drops the action verb (*"Big handle for the gate. Little one for the sling."*) is easy to misread. Keep the verb in (*"The big crank raises the gate. The little one hauls the sling."*) and make clear who is being addressed.
* **Each NPC Has a Register:** Recurring NPCs read as distinct people — word choice, sentence length, what they say vs. imply. Before writing a line, ask if it sounds like *them* based on who they are, background, social standing, rank, job or could be swapped into anyone else's mouth.
* **Clear Agency:** When someone speaks, decides, objects, authorizes, pays, or gives something up, name the person responsible or a group the reader already knows. In ordinary dialogue and narration, do not make a place or institution act like a person ("the yard wants," "the Common decided"), or use an unexplained role label ("the seats") in place of the people it means. Address the person directly when the conversation is with them: ask Hessa "What would you have to give up?" Introduce representatives by whom they speak for, and name the accountable leader when a group makes a decision. Place names still identify locations, and formal documents may use official institutional names.
* **Player Presence in Conversation:** A social choice must let the protagonist speak, act, or deliberately withhold both. Do not reduce the player to a succession of labels such as "Ask about the river" followed only by an NPC's answer. The choice label may stay short and functional; it is not a substitute for narration. Inside the selected branch, write the protagonist's actual words or a concrete, intentional action before the NPC's reply. Purchases, rest, and other self-explanatory physical actions may stay concise, but an information or relationship beat needs a player-side voice on the page.
* **Let Dialogue Run, and Keep the Player in It:** A conversation can go back and forth for as many beats as the scene needs, with the player's lines and actions written into the prose and no `*choice` between them. An NPC speaking, or asking a question, does not force a button: the player's reply can be written in the prose, deflected, or left hanging. See Quest Design §3 for decision points. A long NPC speech should still be broken up by the player's words or actions so it never reads as a monologue with buttons attached. Keep the player's lines short and compatible with every possible player identity; never make the player claim a fixed profession, history, outlook, or equipment unless the player selected that claim.
* **The Player Talks Like a Person, Not a Prompt (No Interrogation, No Lore Dump):** The player's written lines must carry their half of the conversation: react to what was just seen or said, offer an opinion, sympathize or tease, and only then ask. A run of short neutral prompts that exist only to cue the NPC's next block of information reads as a one-sided interrogation feeding a lore dump. Put statements and reactions between questions, and let the NPC answer the reaction as well as the question. The lines still stay compatible with every player identity (no assumed job, gear or history).
  * **Wrong** (each line is a cue card): *"You're selling up?" you ask.* / *"And him?"* / *"And then?"*
  * **Right** (the player reacts and has a view): *"Looks like you've got someone interested in the place," you say, watching him go. "I saw the notice on the post. So you're really selling up?"* / *"And your friend with the knotted string? He walked your field like he'd already bought it."* / *"Thirty for a house and a field? That's robbery with a smile on it."* / *"So where does that leave you and the girl, once it's gone?"*
  * **Check before finishing a conversation:** read only the player's lines in order. If they read like a questionnaire, rewrite them. (Worked example: Merel Pellam's first visit, `timbermouth/barleycross/pellam_farm_deal.txt` `pfd_first`; the designer's ruling, 2026-11-30.)
* **The Player's Voice: Dry, Witty, a Bit Cheeky, Slightly Full of Himself and can be flirty when around young, attractive women, or wealthy women no older than 45 years:** Write the protagonist's lines in this voice. He teases, boasts lightly, and says what he thinks. 
  * **He is True Neutral.** He puts self-interest, friends, personal contracts and alliances ahead of order(good) or chaos(evil). His advice is practical, and he doesn't preach or take up a cause unless the player picks that choice.
  * **Self-interest doesn't mean money.** Deepending on the situation, and any prior connections, friendships, romantic entanglements, helping somebody is often the better deal in the long run compared to coin: he gains friends, connections, favors he can call in, and people he can trust. So our character is capable of an extreme amount of good to rival any angel, though it may not be for the right reasons. 
  * **This sets how he talks, not who he is.** His job, history and gear still can't be assumed, and a choice can still take him in any direction.
  * **Wrong** (polite and flat): *"I don't mind," you say.*
  * **Right:** *"I've got plenty of opinions," you say. "Some of them are even right."*
* **Only the Player Is the Wit:** Dry humor is the protagonist's voice, so don't hand it to everyone he meets. Give each NPC a personality of their own (anxious, blunt, formal, proud, tired) and let it show in what they say and how long they take to say it. An NPC can laugh at a joke, miss it or be annoyed by it.
* **A Scene Is Not a Comedy Sketch:** One or two jokes in a conversation is plenty, and most of the player's lines are plain talk with an opinion in it. Cut slapstick, NPCs rambling for laughs, and narration that ends on a punchline. When the subject is serious (a death, a debt, a lost living), the player answers it seriously.
  * **Wrong:** *"Mind your head," he says, just after you've hit it on the beam. "Oh, no. I always say it too late. My wife told me to paint the beam white, and I did, but it's dark in here, so then it was a white beam that nobody could see. Are you all right?"*
  * **Right:** *"Mind your head!" he shouts, just as you've hit it on the beam. "Oh, no! I always say it too late. Are you all right?"*

* **Cut the Clause That Adds Nothing:** Small talk and character rhythm belong in dialogue, but an extra clause that only restates the line weakens it. When a shorter sentence lands the point, end it there, unless the rambling is the character's voice (a chatty innkeeper may run on; a rattled soldier should not).
  * **Wrong:** *"You just sold a studded gambeson," you say, keeping your voice low enough that the benches near the hearth stay on their own talk. "The man who bought it stitched that left sleeve himself. For a boy from this village who never came back from Carrowmark."*
  * **Right:** *"You just sold a studded gambeson," you say quietly. "The man who bought it stitched that left sleeve himself, for a boy from here who never came back from Carrowmark."*
* **Name the Place, or Leave It Out:** Don't point with vague directional stand-ins (*"across the lane"*, *"three doors up"*) when a real speaker would name the shop or not mention the location at all. Landmark directions that give real information (*"a mile down the Dennholt road"*) are fine.
  * **Wrong:** *"Cross the lane, find out where he got Toby's coat."*
  * **Right:** *"Go over to the Stirrup, find out where he got Toby's coat."*

## 5. Avoid AI Prose Tics

* **Earn Silence, Don't Default to It:** Before writing that a character "says nothing," write what they actually do or say — described silence is a cop-out unless deliberate and rare.
* **Frame Actions Positively:** Avoid defining behavior by what a character *doesn't* do ("he doesn't ask why") or "Not X. Just Y." fragments — write the affirmative action instead.
* **Skip Standalone One-Word Replies:** "Yeah," "Right," "Good" as a complete response is filler dressed as an emotional beat — write what the character actually wants to say.
* **Avoid Borrowed-Comparison Shorthand:** "The way he always does" or "the kind of quiet that..." outsources specificity to a vague category — state the concrete detail directly.
* **Say Ownership and Duty Outright (the "keep" habit).** Never use keep, keeps, kept or keeping to say who owns, runs, staffs or guards something: "I keep this grove", "Nessa keeps the counter", "keeps the Postings window", "kept the peace" read like a character speaking of themselves in the third person (as bad as "this grove belongs to Flùràlainn"). State it: "This is my grove", "works the counter", "sits at the window", "holds the gate", "I stood between them". Ordinary uses are fine ("keep your voice low", "keep to the edge", "keep going", "keeps the doorway clear", a promise kept, innkeeper). `tools/lint_keep_ownership.js` flags the pattern (it runs in `tools/lint_all.js`).
* **Say It Once (No Symbolic Echo):** When a character's line has made its point, end it there. Don't add a clause that repeats the point through an image or object. That clause is the narrator's voice in the character's mouth: it lands a beat for the reader, and no person talks that way. A person names the real thing they mean (the room, the bed, themselves), not a stand-in for it. Test: if cutting the last clause loses no fact, cut it. If the clause makes an object stand in for a person or an act, it's a writer's device, not speech.
  * **Wrong:** *"One big-talking log rider years back, and nobody else has ever climbed those stairs."*
  * **Right:** *"One big-talking log rider years back."* / *"Nobody else has been in this bed."* / *"I haven't been with anyone since."*
* **No Motif Refrains:** Don't repeat a place or image across a scene so it comes to stand for something (death, loss, a fate). Name a place only where someone needs it as a place: directions, travel, a fact about cargo. When a character means gone, dead or missing, they say gone, dead or missing.
**Cut all cinematic motifs & vague stand-ins**: Avoid vague stand-ins to pad dialogue or prose "holding the Purse", "run the iron", "runs the water", "the ditch's silence", "when iron is called", "the canal takes its toll", "this wall stops holding", "ghosts away", "tipped her ink"etc just to give an example, use plain plain, direct speech
  * **Wrong:** *"Then whatever he knew went up that road with him."* / *"...and never came down."*
  * **Right:** *"Then whatever he knew went with him."* / *"...and hasn't come back."*
  * **Wrong** (a place picked up from an earlier line and reused as a symbol, and a topic treated like a door): *"Ask me about money. Ask me about this hill. That one's closed."* / *"That's worth more than anything else in this hill."* / *"You left him on the wrong side of a wall."*
  * **Right:** *"I'm not talking about that. Ask me something else."* / *"It's worth more than you'd earn in ten years."* / *"You shut him out and left him there."*
  * **Test:** would a frightened, practical person actually say it? If the line needs an image or a callback to land, it's the narrator talking.
* **Cut Filler Processing Gestures:** "He files it away" or "let that settle" marks information landing without showing what happens next. Cut it, or write the actual decision/shift that follows.

## 6. Character Introductions & Recognition

* **Sensory Anchor on First Encounter:** First appearance needs a concrete physical description anchored in what the protagonist observes. Pick two or three details that tell the player who this is (race, build, face, one piece of clothing or gear, a scar, bearing). Do not list a full outfit or every material; a catalog of garments and trims reads as set dressing and pushes trade vocabulary into the prose.
* **No Wash-Off Marks on Introduction:** Ink, flour, chalk, soot, sawdust and other marks that wash off are not part of who someone is, so leave them out of a first description. Mention one only when the player sees the work that put it there: flour on a baker's hands while he kneads, ink on someone's fingers after the player watches them write. (The designer's ruling, 2026-12-11.)
  * **Wrong:** *There's an ink stain along the side of her right hand that looks like it never quite washes out.* (She is sitting in a taphouse, not writing.)
  * **Right:** *She comes down the ladder with a pen behind her ear and ink still wet on two fingers.* (She was writing in the loft.)
* **A Place Name Is Not a Race or a Look:** Never put a region or settlement name in front of a person (*Sedge sailors*, *Vale riders*, *Highland bandits*) to avoid describing them. A place is not an ethnicity, and in a multi-race world it tells the reader nothing about who is standing there. State race (human, elf, half-elf, dwarf, half-orc, halfling, tiefling) and concrete physical or clothing details; use a place name only for where someone came from or works.
  * **Wrong:** *Four rough Sedge sailors wait around the mast while a Sedge captain watches from the rear deck.*
  * **Right:** *Four crewmen wait around the mast, two lean humans, a half-elf, and a heavy-jawed half-orc in patched leather coats and greased boots, while a grey-bearded human watches from the rear deck.*
* **Identity Follows Interaction:** Establish presence and appearance before declaring names; let identity emerge through dialogue, rank insignia, or direct introduction.
* **Give trust a source.** Before someone cites work on the Contractor’s Insignia, let the player offer the disc, have the speaker consult a record they can access, or establish who vouched for the player. A guard who has only seen the brass knows the player carries a disc. Give the guard a chance to read it before naming the authority, rank or work.
  * Match the evidence to the claim. If one authority accepts another’s record, establish why. A concealed bribe needs a witness, confession or other discovery before anyone can confront the player.
  * Write the consequence in the speaker’s own words. For a live capture, a guard might turn the brass over and say, *“You’ve brought a prisoner in alive for us. Show me how you tied his hands.”* Use a date only when the story establishes it. For a count of three or more, avoid implying exactly three.
  * See [Contractor service](CONTRACTOR_SERVICE.md) for the public checks, private events and rules for adding work.
* **Refer to People by Familiarity, Not Invented or Vague Job Titles (Narration & Dialogue):** Never staple a place word onto a broad occupation (*wharf clerk*, *yard factor*, *dock scribe*) or force a vague job title (*a clerk*, *an official*, *a laborer*) where a person wouldn't naturally use one. In both narration and dialogue, match how the person is named to how the protagonist (or speaker) actually knows them:
  * **Known:** by name, relationship, or prior sight (*"Tomas"*, *"my cousin"*, *"the man from the tavern"*).
  * **Recognizable role (only when it matters and is clear):** a plain modern role the reader immediately pictures (*"a knight"*, *"one of the guards"*, *"the blacksmith"*).
  * **Stranger:** a plain human reference (*"someone"*, *"a man"*, *"a woman"*) plus one concrete detail if needed.
  * **Wrong:** *A wharf clerk in a grey coat steps out by the basin after dusk.* / *"A wharf clerk in a grey coat shows up after dusk."*
  * **Right:** *Someone in a grey coat steps out by the basin after dusk.* / *"Old Tomas shows up after dusk."*
* **Skip the Default Kit on Recognizable Roles (Narration & Dialogue):** When a role already gives the reader a clear picture (*a knight*, *a guard*, *a priest*), do not pad it with the gear that role is assumed to wear (*a knight in armor*, *a knight with a helmet*). Add a visual detail only when it distinguishes this person from any other (*a knight with a split visor*, *a knight out of armor*).

## 7. Combat & Ability Prose

### Give each ability its own description

* **Name the Thing, Not the Category:** A resolving cantrip, spell, weapon attack, or class feature needs its own distinct visual/auditory/physical description — never a generic stand-in like "you use your magic."
* **Every Option Gets Its Own Text:** Multiple abilities offered in one `*choice` each need their own success/failure prose tied to that ability's flavor, not a shared template with the name swapped in.

### Shared combat lines

* **Keep the setting open.** Shared hits and misses can occur anywhere. Leave out weather, light, location and optional garments. A sleeve, collar or satchel strap can anchor the action.
* **Name the foe by the current epithet.** The same fighter can be a knight or a bandit. Use the epithet in banners and choices too. Avoid “guard” for defense when “the left guard” can be the opponent. Keep the player’s weapon as an object because “twin daggers” and “bare fists” are plural. For a finishing blow, describe the edge, point, swing or fighter’s movement without assuming a hilt, blade, crossguard, pommel or haft.
* **Creatures and beasts.** Write lines that fit a wolf, a ghoul or a giant spider. Use head, neck, shoulder, flank, side, ribs, legs or a reaching limb. Avoid “it”, “its”, hide, blood, claws, teeth, tail, fur and scales.
* **Spells.** Use the epithet and refer back with singular “they” and a plural verb. Hits, misses and kills can assume only a head, shoulder, chest, flank, legs and a reaching limb. Reserve hands, weapons and knees for surrender. Leave scenery out.
* **Intransitive foe verbs:** Do not have the named foe handle "the body", "the head", "the weight", or "the limb" as a direct object ("the left guard throws the body aside" reads as if it were someone else's body): use an intransitive verb ("dodges", "lurches aside", "recoils", "rocks back", "flinches back"), let the blow or spell be the subject ("the blow snaps the head round"), or refer back with singular "they" ("and they slow, breath smoking", "and they fold around the blow"). "The body", "the whole body", and "the frame" are never a stand-in for the foe.

See Gameplay Mechanics §6 for combat labels, epithet syntax and required variations.

### Weapon accuracy and intimidation

* **Never assume a bladed weapon in shared prose not gated on class/weapon.** "Hand drops to your pommel," "bare steel from your scabbard," "grip the hilt," "blade half-drawn" are meaningless for a longbow, quarterstaff, crossbow, or arcane focus — including inside class-gated branches, since a Fighter can still have picked a spear or bow.
* **A threatening/intimidation beat should read from posture and presence, not from a hand-on-weapon gesture at all — even a correctly weapon-neutral one.** Swapping the bladed phrase for `${weapon}` ("hand resting on your ${weapon}") only fixes the physical-accuracy bug; it's still narratively off for a mage or archer, whose actual first line of defense isn't the mundane backup dagger at their belt, and for whom "resting a hand on it" doesn't read as a threat the way gripping a blade does. Write the menace as stillness, voice, or bearing instead ("you go utterly still, meeting his gaze," "radiating quiet menace," "your gaze level and unflinching") — this reads correctly for every archetype with zero weapon reference needed, and is usually the better line anyway (a real instance of this exact substitution got caught and rewritten across `alderford.txt`'s bailiff-confrontation scene).
* **The `${weapon}` variable is still the right tool for carry/proximity beats** ("your ${weapon} within arm's reach," "settling your ${weapon} across your knees") — those aren't claiming anything about how the character *uses* the weapon, just that they're carrying it. The distinction is whether the beat is about the object's presence (fine) or about it being the source of a threat (write posture instead).
* **Scan trigger:** before finalizing any passage containing *pommel*, *hilt*, *scabbard*, *bare steel*, *iron grip*, *half-drawn*, *clutching your weapon*, or a hand/grip resting "on your ${weapon}" as a threat gesture, confirm the surrounding `*if` actually gates the specific weapon (for the bladed-phrase case) and, separately, whether a posture-based rewrite serves the beat better regardless of gating.

## 8. Environmental & Repeatable Prose

### Writing for return visits

* **Timeless Variation Writing in Repeating Hubs:** In an open-world campaign where days, hours, and years advance dynamically—and where quests resolve, NPCs relocate, and weather shifts—every repeating hub, rest beat, and daily downtime action must feel grounded and permanently valid on Campaign Day 4 or Campaign Day 3673.
  * **The Baseline:** Ground repeatable prose in immediate physical sensation rather than fragile narrative callbacks to unfinished quests or distant NPC states.
  * **Auditory & Activity Synchronicity:** Ambient soundscapes must obey in-world operational hours. Never describe commercial bustle, artisan labor, or market sounds during periods when nearby trades and gates are shuttered.
  * **Never Write a Day's Name in Prose.** "It is Hallowday" and "Marketday, but the stalls are shut" announce the calendar instead of showing it. Write what the day does to the place, and do not announce that a date has changed.
  * **Repeating Dialogue Is Described, Not Quoted.** An NPC's lines are spoken once, on the first meeting. A return visit says what they are doing or what they would say ("Marlow nods you toward the counter"), because the same quoted sentence on every visit reads as a loop.
  * **Time references.** Use time-specific language only when the scene establishes the hour or day. Otherwise keep the wording neutral.
  * **Avoid repeating a single gesture.** A teamster dropping a crate on every visit looks scripted. Describe continuous work or rotate short incidents as described in Quest Design §5.
  * **The Timelessness Litmus Test:** Before calling any repeatable choice or downtime beat complete, verify:
    1. *If the player completes every major quest in the region and returns to this cot or counter on Day 100, is any sentence in this beat false, contradictory, or awkward?*
    2. *Does this text rely on someone still being trapped, missing, or waiting downriver?*
    3. *Does this text claim an environmental condition or sound that contradicts the current time period or weather?*
    4. *Does this beat depict an individual NPC performing a specific one-off micro-action or gesture that will look like a broken animatronic loop on subsequent visits?*

### Weather, light and street life

Follow the four layers in Quest Design §5. See Gameplay Mechanics §13 for weather conditions and ground state.

* **No people in the sky layer.** Rain, fog and wind sentences describe water, light, sound and smell. Vendors, ferrymen, laundry and crowds belong to the street layer, where they can be removed when the weather clears the street.
* **Show what the rain left behind.** Close the sky passage with wet stone, runoff, slick paving, mud or high water when the rain stops and the ground is still wet.
* **Match the light to the hour.** No "daylight", "sun" or "the whole district lies bright" at Night or Pre-Dawn, and no sun under Overcast or Fog.
* **When weather empties the street, say so, and let the calendar show as absence.** A storm on a market day is "the stalls are lashed shut", not a crowd. Never describe a full market, a packed plaza or laborers crowding the lanes in severe weather.
* **Never assert weather in a calendar or activity line.** A rest-day paragraph must not say "grey light", and a market-day line must not hedge ("if it has rained this morning"). Weather lives in the sky layer only.
* **Don't print the weather variable mid-sentence.** `${weather}` prints a capitalized type name ("the Storm"); write "the weather" or branch on a flag.
* **Sheltered and indoor places skip the sky layer** and get at most one muffled weather line (rain on the roof, fog against the porthole glass).

## 9. Exposition & Choice Wording

* **Trust the player.** Once a trait/feature/mechanic is established, later uses shouldn't re-explain it — show the action and trust the player. Reserve explicit explanation for: first establishment, a moment it fails or meets friction, or a beat that specifically changes what the player learns.
* **Cut, don't abbreviate.** Drop the second clause, the adjective, or a detail the page already showed. Never shorten a word to "w/" or similar.
* **A page-break button** names what the player does next. Start with a verb and end with "…": `Approach the hawthorn hedge…`, `Walk back to Durnell Yard…`. Never a bare `Continue…` or `Back…`.
* **Place titles.** Name where the player stands. Save the event and mood for the scene itself. See Quest Design §3 for pacing and button length, and Gameplay Mechanics §9 for title placement.

## 10. Profanity & Oaths

The world swears in its own words. Real profanity (*fuck, shit, piss, bitch, arse, dick, cunt, bastard, whoreson, bugger, bloody*) is allowed and sits beside the invented oaths below, in the register of a hard fantasy drama. Invented oaths do most of the everyday work. Real words are saved for tension, brutality and anger. This section names no gods, regions or factions. Use only the generic "the gods" unless the designer supplies names.

### Tiers
| Tier | Use | Examples |
| --- | --- | --- |
| **Mild** (earnest oaths, dismay) | Anyone, including priests, children and nobles. Fear, surprise, relief. | *Gods forbid. By the gods. Gods' teeth. Gods keep us. Cinders!* |
| **Medium** (anger, contempt) | Soldiers, laborers, merchants, travelers, tavern talk. Not in front of clergy or in formal settings. | *Gods-damned. Ruin take it. Rot and ruin. Bleed that. Piss on that. Bugger all. Piss-poor. Bastard-born. Whoreson. Arse-licker. Boot-lick. Shit. Bastard. Bugger. Bloody.* |
| **Hard** (rage, brutality, desperation) | Fights, executions, grief, sailors, thieves, mercenaries, the dying. One per beat. | *Fuck. Cunt. Cockless. Shitwight. Shit-eater. Whore's get. Coin-whore. Go fuck a thornbush.* |
| **Blasphemy** (a deliberate insult to the faith) | Only when the speaker means to offend or is past caring. Always has a consequence. | *Piss on the gods.* Within earshot of the faithful it draws a reaction: silence, a hand on a weapon, a priest's rebuke. |

### Setting-specific words
- **Money:** *Penniless* (worthless, poor), *clipped* (a cheat), *coin-licker* (a groveler), *boot-lick* (a flatterer), *Ashes and rot!* and *Bleed it!* (mild exclamations).
- **Word and honor:** *Turncoat!* (a grave insult), *Rot take him* (medium), *Coin-whore* (hard, a person who betrays for pay), *hollow-worded* (worthless word).
- **Fighting:** *Blunt-wit, rust-brain, cold-iron fool, sheathed coward, spineless as wet rope.*
- **Trade and class snobbery:** *Hedge-hack* (a bad healer or mage), *spellrot* (an over-reliant mage), *dirt-kneeler* (a peasant, said by snobs).
- **Other stand-ins:** *Hells and hearthfire, bone and blood* (fight scenes), *wightspit, ghoul-dung, troll-piss* (bad drink or bad luck), *gutterwight, mudsucker, dungwallow* (low insults).

### When to use (rules)
1. **Match the speaker.** Soldiers, sailors, thieves and drunks swear freely. Nobles insult each other with cold, exact words, and rarely use hard profanity. Priests use only mild oaths.
2. **Match the moment.** Escalate with the scene: mild when startled, medium when angry, hard only at a peak. A curse at a quiet moment reads as a character tic, so avoid it.
3. **One strong curse per beat.** Do not stack tiers in one line.
4. **Invented words first.** Reach for a world curse before a real one. Real profanity is a deliberate choice, not a default.
5. **No tics.** Rotate phrases. No NPC gets a catchphrase oath unless it is part of their introduction (see section 6), and then it appears at most once per scene. Do not repeat the same curse on one page.
6. **Blasphemy has a cost.** Show the reaction called for by Quest Design §3.
7. **Don't explain the curses.** Players learn them by context. No glossary lines or "he swore, using the old oath."
