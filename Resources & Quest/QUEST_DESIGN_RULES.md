# Quest Design & Creation Rules — A Mercenary's Path

Design guidelines for quests, side contracts, investigations, hubs and settlements across *A Mercenary's Path*. Use the [quest design prompt](prompts/quest_design_prompt.md) for the stages of quest planning and review. For anything larger than a street task, get the planned prose and choices approved before implementation. See [Gameplay Mechanics](GAMEPLAY_MECHANICS_RULES.md) for code and state and [Content Workflow](CONTENT_WORKFLOW.md) for build checklists.

---

## 1. Organic Discovery & Table-Facing Delivery

* **No Faction-Scanning or Badge Recognition:** Never write NPCs who magically recognize a player's faction, gear, or background to dump a quest on them. Quests originate through:
  1. **Environmental Tells:** Visible tension, a nervous barkeep watching an alley, crates being unloaded off-schedule, dockworkers arguing over a seized chain.
  2. **Player-Initiated Dialogue.** The player observes the environment, probes an NPC's behavior, or asks about work. Unless an immediate physical emergency surrounds the protagonist (an ambush, a collapsing scaffold, a fire), quest givers never single the protagonist out unprompted. Where timing is flexible, let the player pass by or come back later. An unavoidable event can demand immediate action. See §2 for commitments.
* **Discovery applies to every route.** Check names, clues, hidden motives and allegiances against what the player can learn on each incoming route. Apply the same conditions to choice labels, hints, rumors and quest goals. See [Narrative Guidelines](NARRATIVE_GUIDELINES.md) §§1–4 for viewpoint, continuity, plain language and voice.
* **Questions Need a Cue:** Do not add a free-floating prompt solely to deliver lore. Ground a question in something the player can see or has just heard—a stair, a notice, a locked door, an unfinished remark—and write the protagonist's actual question in the branch. If the conversation has no natural reason to continue, let the menu stay smaller rather than inventing a topic.
* **Visible dress and credentials.** A reaction to dress requires a check or cost. Establish how a speaker knows the player’s service. A paid bounty could involve a beast. Require evidence of a live hand-in for claims about taking prisoners alive. If a credential controls access to the encounter, apply it before any rumor or hint. See [Contractor service](CONTRACTOR_SERVICE.md) for the checks.
* **Wider World Compatibility:** Content spans multiple continents, cultures, and climates—arid deserts, freezing mountain passes, river valleys, and untamed borderlands. Keep regional laws, customs, and descriptions grounded in the local area without assuming the whole world works like one province.
* **Magic in the World:** Magic exists—mages, wizards, sorcerers, and magical items are real, and larger cities have magic shops and bazaars. However, magic is uncommon in small towns and villages, where ordinary people often distrust what they don't understand. You are most likely to find practitioners among the nobility, wealthy merchants, cult leaders, gang leadership, or specialized military units.

---

## 2. Choice Architecture: Branch-and-Bottleneck

### One canon ending

**Give the player freedom in how the story unfolds. Plan one lasting outcome.** Assume any quest, even a standalone or a finale, might lead to another story. Write one sentence stating what will be true on completion. Who is present, what was settled, who owns what, which promises stand and what can the player do next?

* **Work backwards from that sentence.** Build three to five shared beats. At major obstacles offer three distinct approaches suited to different builds. Let the method change who speaks, what it costs, the evidence found, the help earned or the advantage at the next beat. Give each choice a visible response. Rejoin as soon as everyone has a credible reason to take the same next step.
* **Be honest about fixed events.** If the partners will sign, let the player decide how to win support or who presents the terms. Offer a real choice about timing when appropriate. Don't offer to tear up the agreement and then sign it anyway.
* **Let the player commit when ready.** A required purchase can wait. Show the price and terms, get agreement before charging, and resume at that offer when the player returns. Until then the purchase and its dependent story remain unfinished. A permanent refusal, substitute owner or alternate sequel would create another history. Avoid inventing those routes. Keep consent and optional intimacy separate from required progress.
* **Before paths rejoin**, establish the facts, preparations and immediate goal needed on every route. Keep optional discoveries conditional. Finish a local reaction in its own branch when possible. Only carry information forward when a specific later scene or system needs it.

### Could every route lead into the same next scene?

Assume a future writer knows only that this quest is complete. Can they open the next one with the same people, goals, access and obligations? Can the story continue without a special route for a decision made here? If the answer is uncertain, use one ending. A short personal callback can still acknowledge what happened. Keep knowledge and consent checks wherever they matter.

* Allow a **second version of the same ending** only when both leave the same canon intact. For example, a clean delivery earns a bonus and a damaged crate costs the bonus. Both versions settle the claim, sign the same contract and leave the same people on the next run.
* A lost contract, missing ally or different owner would require another history. Fix that before the ending. Pointing both routes at the same label is insufficient. Never infer permission for a permanent split from the absence of a planned sequel. Only introduce one at the designer's explicit request. Respect any differences already established in the game.

### Approaches and consequences

* **The Rule of Three Applies to Obstacles, Not Transitions:**
  Offering three options means giving three tactical ways through a major challenge beat. Simple navigation, room transitions, or binary gates (e.g., *"Climb the ladder"* vs. *"Step back to the lane"*) only need two options or a clean transition—never invent filler choices just to hit three.
* **Archetype Parity:** Balance major challenge beats across character builds:
  * **Brute Force / Combat:** Strength checks (charging, prying, disarming).
  * **Finesse / Stealth:** Dexterity checks (acrobatics, silent movement, lockpicking).
  * **Social / Streetwise:** Charisma checks (intimidation, deception, persuasion).
  * **Tactical / Cunning:** Intelligence or Wisdom checks (spotting structural flaws, reading physical tells, using local rules).
  * **Arcane / Occult.** Give a spell its own option when it does something a skill cannot, such as making a false whistle with Minor Illusion or lifting a box with Mage Hand. Consider all casting classes and origins. Bonuses from Guidance or Thaumaturgy apply to the relevant check through the sidebar.
* **Fail-Forward Design (Failure Must Cost Something):** A failed check keeps the story moving, but never hands over the prize the roll was gambling for. Ask: *would a table DM allow this after that roll?*
  * **Failed credentials.** Once a quest is underway, leave a credible way forward if the player cannot prove their credentials. Apply the normal cost of failure.
  * **Failure closes a door and costs something real.** Lose time, evidence, leverage, health, a bonus or a particular approach. An alarm can make the next check harder. Show the cost where it happens.
  * **Failure never converts into the same success or reward:** Never award consolation coin or gear after a failed roll, and never offer a failure menu containing the exact free route the player could have taken without rolling.
  * **No stronger repeat of the failed act:** A failed attempt to intimidate, persuade, or overpower an NPC cannot be followed by an even bigger version of the same act on the same person. The NPC now has the upper hand.
  * **Give the roll honest stakes.** If the deal must go through, roll for a better fee, an earlier delivery or the chance to spare someone a difficult conversation. If there's nothing credible to lose, let the scene play out without a roll.
  * **A climactic miss settles the stake.** Show the loss immediately. No rescue menu, stronger retry or automatic award of the prize. The shared resolution must still follow from what the player actually accomplished.
* **Fights Are a Consequence of a Failed Roll, Not a Given:**
  * **Build an approach beat before combat:** Never jump straight from accepting a contract into a fight. Offer a careful approach that wins an edge on success, a clever approach that can solve or bypass the threat without fighting, and a direct "go straight in" option for players who want the fight.
  * **Non-combat solutions must still fulfill the contract:** If the patron paid to eliminate a threat, a clever bypass still has to neutralize it (such as an environmental trap or collapse) rather than leaving the danger behind.
  * **Failed bypasses carry distinct costs:** A failed stealth approach might simply forfeit the opening edge, while a failed sabotage attempt alerts the enemy and gives *them* the opening edge.
* **Downtime Prep Pays Off as an Edge, Never a Penalty for Skipping:**
  * Preparing ahead of time (gathering intel, sharpening weapons, buying salves, clearing an obstacle early) rewards the player with advantage on a specific later roll or a helpful edge. Skipping prep simply means rolling at normal odds, never taking an artificial penalty.
  * On multi-step journeys or hazards, a failed roll on the first beat can rattle or soak the protagonist and impose disadvantage on the next beat instead of dealing direct health damage.

---

## 3. Choice Design & Hub Presentation

* **Three Options Is the Standard for Active Decision Hubs:** Meaningful decision points, active exploration hubs, and open conversations should offer at least three genuine options. For a conversation with fewer genuine topics or a brief reaction, use the smaller menu described below.
* **Never Force Three Choices on Shut Doors or Barriers:** When a shop, gate, or road is closed for the night or shut by severe weather, do not invent filler options (*"Inspect the shutter"*, *"Listen at the door"*). Keep the location listed on the hub menu with a label showing why it is shut, and have it play a brief atmospheric description of the closed entrance before returning to the hub at no time cost.
* **Every Option Needs Its Own Substance:** Never pad a menu by cloning an existing option's check and reward with slightly different text.
* **Earned Affordances (No Magic Buttons):** Every choice must grow out of physical details, items, or conversational openings already established in the prose above it.
* **Background & Trait Justification:** When an option is unlocked by a background, class, or high attribute, ground *why* the character sees that angle in the prose.
* **Surface Interior Reasoning on Major Choices:** When the player makes a high-stakes call—spending scarce coin, trusting a suspect, or picking a risky plan—include the character's practical reasoning in the prose so they feel like a thinking person rather than a plot device.
* **Action Economy (Combat vs. Exploration):** In combat, casting a spell or using a tactical ability takes its turn in order—never combine a weapon swing and an action spell in one button unless a class feature allows it. Outside combat, cantrips are at-will.
* **Mechanics Stay in Brackets, Never in Prose:** Keep mechanical values, DCs, costs and mechanic labels inside `[bracketed hints]` or UI banners. Prose never says "you take 4 damage"—describe the physical impact instead. Brackets on choices are strictly for mechanical information (`[STR DC 12]`, `[5 Silver Marks]`), never narrative summaries. Characters can still name an in-world price, debt or reward (§4).

### Conversation and consequences

* **Give the player a choice when he decides** what to ask, whether to agree or how to act. An NPC question alone can flow straight into a written reply.
* **Initial talk topics.** For store, inn, hall and village NPCs, a useful starting set is one question about the place and two about the person. Base each on something the player has seen or heard. Leave out any topic that would just fill a slot.
* **One-Time Answers vs. Repeatable Conversation:** A question that exhausts a fixed subject—who lives here, what this place is for, how a rule works—must disappear once answered. Do not leave an unchanging lore answer on a repeating menu just to populate it. A repeatable conversation needs a genuine changing context: a relationship stage, a quest state, a time-sensitive concern, a rotating observation, or a meaningful player decision.
* **Return directly to the menu.** Follow an answer with the remaining topics or, when the conversation ends, the location menu. Skip one-option returns such as “Step back from the platform.” See Gameplay Mechanics §1 for state and routing.
* **Blasphemy has consequences.** Only offer a deliberate insult to the faith when the scene shows a consequence. See Narrative Guidelines §10 for register and examples.

### Drafting pages and choices

* **Title the arrival once.** Use the place name on arrival. A hook on a titled hub page shares that heading. If the player enters two places on one page, title only the first. Omit headings on follow-up pages in the same place. See Gameplay Mechanics §9 for examples.
* **Fit each button on one line.** Aim for 100 visible characters and never exceed 109, including the longest alternative and all hints. See Narrative Guidelines §9 for wording and Gameplay Mechanics §9 for measurement.
* **The hints count.** ` [~15 min]` and a stat hint such as ` [Perception / Sleight of Hand DC 12]` take about 50 characters together, so a button carrying both has about 55 left for its words. Write the action short ("Check the plugs and the floor around the racks.") and let the hint carry the rest.

### Page breaks and reactions

A `*page_break` makes the player click once to read on. That click has to buy something. The following rules reflect the December 29, 2026 revision.

**Break when:**

* **Time or place jumps.** The walk out to the hedge, a night passing, the road to the next town. The new page opens where the player has arrived, with a title only if the place changes.
* **A fight or a dice check is next.** Let the build-up finish on its own page, then the button opens the fight or the roll: `*page_break Defend yourself…`.
* **Required state changes.** Follow the replay safeguards in Gameplay Mechanics §§1 and 13.

**Give two or three choices instead of a break when the scene stays where it is:**

* **A reveal needs its own beat,** or **the page runs long** (about 250 to 300 words, or more than four paragraphs). End the page on the line that lands, or where the scene pauses, and let the player react: `Call him out on knowing the boy didn't understand.`, `Threaten to pull his stakes out.`, `Look at Wenna.`
* **Each choice has its own short result,** then they all lead on to the same page. They need no roll and no reward. Anything the player must know goes before the choices or after they rejoin, never in just one of them.
* **A plain move gets one button.** Never offer three ways to say "go back to the village".

**Don't break for:**

* **An exit, dismissal or shut place.** Let the message lead directly into the hub or menu on the same page.
* **An NPC's answer.** The talk menu follows it on the same page.
* **A short result.** A sentence or two of outcome sits above the next choices.
* **A small scene that folds back into a hub or a menu.** A view, a talk or a visit ends with the line that brings the player back, and the hub's choices follow on the same page, even if they've walked back from somewhere (climbing down from Hawkrigg's Beacon Tower). Sitting down, getting up and somebody else leaving the room are never a move. Keep the break when the page moves coin or items, or when an hour or more goes by.
* **Two breaks with nothing between them.** Merge the pages, or give the player a real choice at the second.

---

## 4. Economy, Rewards & Quest Endings

* **Currency Scale (10:1 System):**
  * `10 Copper Bits = 1 Silver Mark`
  * `10 Silver Marks = 1 Gold Crown` (100 Copper Bits)
* **Real-World Living Costs & Labor Benchmarks:**
  Measure every quest payout against what ordinary people actually earn and spend:
  * **Daily Food & Drink (Copper):** A hot bowl of stew, cider, or travel bread costs `2–5 copper bits`.
  * **Manual Day Labor (Copper, by the Hour):** Unskilled dock or hauling work pays about `1 copper bit per hour` (`8–10 copper` for a full backbreaking day), sometimes with a hot meal included. Silver is reserved for skilled or dangerous work.
  * **Soldier / Mercenary Monthly Pay:** A low tier or unskilled private soldier or enlisted mercenary earns a base wage of `~6 silver marks per month` (with barracks bunk and company bread provided).
  * **Working Lodgings:** A modest private room in a working district costs `1 silver mark per week` (`4 silver per month`).
  * **Major Capital (Gold Crowns):** Gold crowns buy ships, warehouses, masterwork plate armor, trade caravans, or armed retainers.
* **Proportional Reward Scaling:**
  Scale payouts to **danger, risk, time, and the patron's purse** rather than arbitrary brackets. A quick street job should feel meaningful against a laborer's daily copper; a dangerous bust or recovery should stack up against months of soldier pay; large faction operations deal in gold crowns.
* **Check every sum.** List wages, prices, bribes, debts and rewards across all routes. Compare the offer, dialogue and actual payment. Explain unusual amounts on the page, such as a bribe worth more than the goods or a reward smaller than the theft it prevents. See Gameplay Mechanics §1 for payment checks.
* **Carried Tools Unlock Extra Options; They Never Gate the Path:**
  Catalog tools (rope, lanterns, repair kits, lockpicks, manacles, chalk) give a prepared player an extra or easier approach, and single-use supplies are spent when used. A player without the tool must always still have a viable route—a harder check, a cost, or a detour. Likewise, worn clothing affects comfort, exposure, or social difficulty, never whether a path is possible at all.
* **One canon ending for every quest.** Apply §2 even to standalones and finales. Default to one closing sequence. At most two versions can describe the same resolution. Both must leave the same facts for future stories. A finale earns no extra endings.
  * **Close the conflict.** Resolve a standalone fully without adding a sequel hook. A chapter may lead into the next one through the common result. A reader should understand the outcome without a recap of every optional action.
  * **Keep the cost.** Pay the agreed wage for completed work and award only bonuses actually earned. Show losses in the relevant scene or settlement. A line about a missed bonus rarely needs a separate ending or a permanent flag.
  * **Combat.** For a straight fight, bounty or assault where defeat would leave the threat free, use a lethal fight (`combat_player_can_die` true, `combat_no_flee` true). Death ends play. Every surviving completion resolves the threat.

---

## 5. Living World: Time, Weather, Healing & Settlements

* **Action-Grounded, Tiered Time Progression:**
  Time advances only when an action takes real physical duration—never for conversation choices, shop browsing, or menu navigation.
  * **Overworld & Inter-District Travel:** Follows distance and pace.
  * **Entering a Local Activity or Place:** Costs 15–25 minutes on entry; browsing or talking inside is free.
  * **Major Quest Beats & Set-Pieces:** Cost 30–45 minutes per beat, or hours for prolonged labor and stakeouts.
  * **Atmospheric Alignment:** Light and activity must match the hour and season (dawn, working day, dusk, night). Resting across midnight advances the calendar into early morning.
* **Wounds Persist and Heal Slowly:**
  After the prologue, wounds from a fight stay until treated. A night's sleep only mends 1–3 HP (depending on a private bed, bedroll, and bandages), and food never restores real health. Fast healing comes only from magic, potions, or a doctor, and mundane treatment is limited to once a day. Weigh combat consequences carefully when a failed roll can start a fight.
* **Four-Layer Place Descriptions:**
  To keep weather, time, and crowds from contradicting each other, location intros are built in four distinct layers:
  1. **Place:** Fixed geography, architecture, and smell—no weather, time, or people.
  2. **Sky:** Current weather and natural light matching the time of day (no people), ending with the ground's memory of recent weather (wet stone, mud, or high water lingering after rain). Indoor and sheltered places skip the sky layer and use at most one muffled weather detail.
  3. **Street:** Who is out and about, scaled by the hour, the day's schedule, and how harsh the weather is. Never write a weekday's name in prose (*"It is Hallowday"*); show what the day does to the street (shuttered stalls on a rest day, crowded lanes on a market day).
  4. **Tell:** Optional extra observations noticed by a perceptive or streetwise character, added onto the street layer.
* **Plan return visits.** Vary arrivals, lighting, views, sound and activity with the hour, weather, recent rain and operating schedule. Apply this to lodgings, camps and indoor hubs as well as streets, using only cues someone there could perceive. See Narrative Guidelines §8 and Gameplay Mechanics §13.
* **Recurring activity.** Use continuous activity or plan four to six short incidents that rotate hourly. Keep each incident plausible for the current conditions.
* **Location-Derived Downtime Variety:** Resting and residential hubs must not collapse into a single monolithic rest option. Offer a structured suite of distinct physical actions derived organically from the specific privacy level, fixtures, and affordances of that unique setting, allowing different time commitments and interactions with the immediate environment.
* **Weather May Close an Outdoor Place, Never a Quest:**
  Severe weather or late hours can empty streets and close open-air stalls or boat landings for the day (leaving their button visible with the reason it is shut), while indoor halls, inns, and offices stay open. However, weather never locks out a quest option—foul weather is prime cover for thieves and smugglers, and any weather effect on a check's difficulty is a deliberate design choice for that specific obstacle (such as slick footing or poor visibility).
* **Proportional World Memory:**
  Match a quest's aftermath to its scope. A minor street task only needs a changed greeting or small local perk from the NPC involved; a major settlement or faction contract shifts faction standing, unlocks contacts, and adds rumors or lorebook updates.
* **Settlements Outside Port Valen: Scale, Template & Shelter:**
  * **Scale Sets the Services:** A city has everything; a town has a handful of places and small staff (a factor's hall with two unnamed clerks rather than a grand bank); a village has about three places of interest including a gathering hall, a village head who introduces themselves once, and a shared bunk or hayloft, with no bank, factor, or insurance.
  * **Severe Weather Shelter:** When dangerous weather shuts a settlement's exposed outdoor places, the gathering hall, the inn, or the place holding the village's beds always stays open and reflects the storm inside (barred door, crowded benches, built-up fire) so a traveler is never stranded.
  * **The Trading System Is Discovered, Never Explained:** Prose, map cards, lore entries, and shop text never lecture the player on supply chains or trade routes. Show stacked timber, grain wagons, or weighing scales and let the player connect the dots. A hub button never advertises what a shop sells.
  * **Unnamed by Default:** Guards, clerks, and passers-by who aren't part of a story stay unnamed. A shopkeeper or village head gives their name once on the first visit, and return visits describe their greeting rather than quoting the same line in a loop.
