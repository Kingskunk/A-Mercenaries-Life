# Quest Design Prompt

The prompt I give an outside AI along with the planning bundle. This file is not part of the bundle. Fill in the two lines marked `<…>` each time, then paste Step 1 first and each later step when it is reached.

---

I'm designing a side quest for my ChoiceScript game. The planning bundle holds my world, mechanics, and rules. Before answering, read:
- QUEST_DESIGN_RULES.md and NARRATIVE_GUIDELINES.md (design, POV, prose, and choice rules; follow the narrative guidelines as closely as you can)
- GAMEPLAY_MECHANICS_RULES.md, CONTENT_WORKFLOW.md, and STORY_BOARD_FORMAT.md (engine, combat, spell gates, board coverage, build checklists, and the playable draft pitfalls)
- QUESTS.md (every existing quest, so do not pitch duplicates)
- inventory-data.js and the scenery backdrop key list (real item ids and picture keys only)
- WESTERN_VALE_NOBILITY_PLAN.md, the lorebook files, and names-data.js (factions, economy, RESERVED names, and local tone)
- For a sequel, read the preceding scene itself and its recorded outcomes. If it is still in development, use the latest approved draft. Identify the shared facts, who met whom, who heard the player's name and which existing differences this quest actually needs to read. Preserve established history.

INSPIRATION: Any quest from popular games, books, web novels, movies or TV series that doesn't overlap significantly with your suggested quest.

GOAL: <what this quest is for, e.g. design and continue the Sour Casks quest chain in Barolo>

**One canon ending at every step.** Follow [Quest Design](../QUEST_DESIGN_RULES.md) §§2 and 4. Assume another writer may continue any quest, including a standalone or finale. Never decide on their behalf that a permanent split is worth maintaining. If I haven't explicitly requested one, keep one lasting outcome. A second version of the closing scene is allowed only when the same future story works unchanged. When uncertain, write one.

## STEP 1: PITCHES

 Mix the types or not:
- **Fetch / Gather:** retrieve an item, clue, or person and bring it back (often wrapped in heists, recoveries, or revenge hooks).
- **Delivery:** reverse a fetch quest by carrying goods, messages, or sealed packages to a specific person or settlement; good for introducing new places, people and intrigue.
- **Kill / Assassinate / Destroy:** clear out a set number of threats or take down a named target, for a lawful quest giver or for a criminal one.
- **Escort:** guide someone safely from A to B while managing ambushes, pacing, or faction tension.
- **Defend / Protect:** hold a place, a person, or an event against attacks for a period of time.
- **Survival:** start in the middle of a crisis (a disaster, or plain bad luck the player gets roped into) where the goal is getting out alive or ending the cause.
- **Investigation & Fixer:** solve crimes, track missing people, fix problems people can't or won't take to official channels.
- **Kingdom Building:** events that lead toward buying a business, a partnership stake or a house, or earning goodwill with a shopkeeper or innkeeper that grants perks.
- **Social, Negotiation & Reputation:** working local politics by persuading, intimidating or deceiving people, usually on someone else's behalf.
- **Exploration & Mapping:** charting ruins, caves or wild areas, usually for someone else, to retrieve something or survey a place.
- **Heist, Skullduggery & Espionage:** breaking into a vault, spying, smuggling, swapping an object, theft, running goods across borders, usually for criminals.
-**Damnsel in Distress** helping a woman who is typically in some form of distress, or danger, physical, economical or social. A great way to set up a one night stand encounters or a new roleplay companion. 

For each pitch:

**Premise** Lay Out the Premise. Determine the situation or conflict that underscores the Quest / adventure. Also think about the Quest setting and what is unique or fun about it.
**Draw In the Player** How the quest draws me In. Think about how I the player would get drawn into the situation you've established.
**Hook:** how the player triggers into it and where does he trigger it? A notice board contract, coincidence being at the right place in the wrong time or vice versa, triggered by the events at the end of another quest, a person met in an inn or shop.
**Objectives** In second person, as though you are speaking to me, and in order, list the current objectives, what I have to do, from the moment I accept the quest, where I have to go etc to the end of it to acheve said objective for the best outcome.
**Bring It to an End** State what every completed route establishes in one sentence. Show how the player's approach changes the experience, costs or immediate payoff. Close the conflict. Don't add a sequel hook to a standalone, a refusal that creates another history, or an extra ending for a finale. If you propose a second version of the ending, explain how the same next scene works for both.
**Rewards** Rewards for the player. Not all rewards are gold or silver or copper, but it is the easiest and simpliest. Rewards can be items, new ones we create or ones already created etc. Rewards can be social, a discount, access to something / someone or somewhere. Rewards can be reaccuring Boons or Services.


Write hooks in plain modern wording: no jargon, no confusing job titles (the generic "clerk" trap), no archaic medieval terms, no made-up hyphenated nouns.

Then stop and wait for me to pick.

## STEP 2: OUTLINE & SELF-AUDIT (for the one I pick)

Write a complete outline covering:
- **Trigger & level:** recommended player level, organic entry, job board contract or a delayed-visit trigger if it fits. No save-safety triggers or fallback flags: there are no old saves. If there are no guard at all, we have to consider if launching the player into a quest on the first visit on the same day to a pre built open world location and how we want to introduce this location to the player before they can experience anything else about it. 
- **Start:** the hook, who asks, what they want, and what they are hiding.
- **Dramatis Personae:** the named characters, their purpose in the story, their goals, and the challenges they present to the player. Briefly describe the NPC's physical features. skin, hair, and eye colors, as well as the NPC's species and any distinctive physical features. For a woman he'd flirt with, also give her figure (height, bust, waist, hips, legs), her mouth, how she moves, how her clothes sit on her, and the one thing he notices first. Have an idea of this character's speech, is it a appalachian or blue-collar american speech for a more folksy tone, or is it Old-money New England / Ivy-league cadence, or Plain modern-casual for your every day person? Worth considering.
- **Flow choice:** a contained loop once committed OR open-world free roam, and why.
- **Middle:** 2–3 beats. At each major obstacle, offer distinct approaches across builds according to Quest Design §2. Give each a visible result and show where they rejoin. Name what a failed roll costs. Never gamble a fact the ending requires or penalize skipped preparation.
- **End:** Write the shared resolution first. List what is settled, who remains available, who owns what and which obligations and opportunities continue. Show the consequence of any failed climax without a retry. Apply Quest Design §4 to combat where defeat would leave the threat free. A player death ends play.
- **What it touches:** exact systems used (combat/allies/terrain, calendar/weather, food clock, Heroic Inspiration, level-up pool, market/harvesting) and existing places and people reused.
- **What's new:** new characters (checked against RESERVED), items (if any), and exact backdrop keys (existing keys from scenery-data.js or new Day/Night pairs to generate).
- **Reward:** With reasoning.
- **Size:** approximate page count.

Follow the outline with a brief self-audit:
- **Sources:** for the quest giver's opening on each path, list every fact they state and who on the page saw or told them. Nobody knows a plan, a place, a number or a name without a witness, a document, or evidence they reason from out loud.
- **Time:** season and time-of-day traps. No "last week", "tomorrow's bell", day names or calendar events the game doesn't track. Time words must hold whenever the player arrives.
- **Weather:** weather vs. combat conflicts.
- **Continuity:** gaps between paths, and anything one path refers to that only another path showed.
- **Who knows what:** every name and fact used after the opening, and the page where the player (or the NPC saying it) learns it on EVERY route that reaches the page using it. A name heard on one route is unknown on another.
- **Shared pages:** check each incoming route for location, actions, knowledge and people present. Resolve differences before the join where possible. Gate only the lines that would otherwise be false.
- **Off-page people and things:** everyone held, sent away or left behind, and how each ending accounts for them. Head counts, exits and props in each set-piece room stay the same on every page.
- **Offers:** distinguish postponement from a final refusal. If a purchase is required, show the terms and let the player return when ready. Identify the point of commitment. Preserve consent and never charge on deferral.
- **Future continuity:** could the next writer start from completion alone? Try one opening for every completed route. If a missing ally, different owner, lost contract or other change would require a different premise or access check, revise the ending. Keep a lasting flag only for a named use. Honour existing knowledge and relationship choices.

Flag anything that breaks a rule in my rule files instead of quietly bending it. Then stop for my review.

## STEP 3: STORY BOARD JSON

Output `Resources & Quest/boards/<name>.json` matching STORY_BOARD_FORMAT.md:
- Link `"type": "scene"` ONLY to the quest's own new scene file (never to existing hub files, so `/api/coverage` stays clean); note hub hooks and aftermath in card text and flag links instead.
- Use single plain values on `"type": "flag"` links (or omit `value` for computed counters).
- No migration code, save-safety triggers or fallback flags. There are no previous saves.
- A dedicated frame for the Dramatis Personae, any new Day/Night scenery sets, lorebook entry updates, and the spoiler-free quest-data entry.
- Card text describes people the way the prose will (by appearance, not by a role the player hasn't learned). Backticks hold code names only.
- Give cards adequate spacing; frames don't have to share one size or shape.
- A "Who knows what" card, a stage card for each set-piece room, and the incoming routes on every card more than one route reaches (see STORY_BOARD_FORMAT.md, "Planning cards").
- Show where the approaches meet. Put the shared outcome on the resolution card. If there are two closing versions, lead both to that result and distinguish local costs from facts the next quest needs. Link only flags with an identified use.
- For every fight, specify the complete combat & battlefield spec right on the fight cards / `Fight slots` card (zero guesswork at build time): every enemy and ally's library type, exact RAW-scale HP and AC overrides (no HP sponges; balance enemy headcount against ally count), abilities/morale/wave round, exact starting lane positions (`pos 0–6`, player at `pos 3`), lethality/flee flags (`combat_player_can_die`, `combat_no_flee`, `combat_open_sky`), and fixed terrain slots (`cover`, `high_ground`, `difficult_terrain`, `chokepoint`, `fire`) with position and capacity per approach.
- On the same fight cards, give every enemy and ally slot its own tag line (see STORY_BOARD_FORMAT.md, "Fight & battlefield spec"): slot, display name, library type, `gender: m` or `gender: f`, and `boss` or `not a boss`. For example: `Enemy 1 · Everard Marchmont · spell_knight · gender: m · boss (combat_boss_slot 1)`. Tag unnamed fighters, reinforcements and allies too, and write `gender: none` for creatures. The tag must match the Dramatis Personae and every he, she, man or woman in the card text and the draft. If a fight has no boss, say "No boss" on the card.
- Ensure creatures / allies have sound if it does not exist, On the same fight cards, add a `Fight sound` line for each kind of creature (see STORY_BOARD_FORMAT.md, "Fight & battlefield spec"): its background sound, main attack, special move, pain and death. Mark each part `reuse:` or `new:`, or `check` if you cannot see the list of existing sounds, and describe the sound you want. List only the creatures fighting.

Wait for my nod before drafting.

## STEP 4: PLAYABLE DRAFT

Output `Resources & Quest/drafts/<name>.md` in ` ```play ` format for /draft.

Syntax (see STORY_BOARD_FORMAT.md, "Playable drafts: pitfalls"):
- No em dashes, no buttons over 109 characters, no nested `? a: ? b:` conditions (use `and`), no unreached or missing sections.
- `?` lines are prose only: never `? flag: set x`. Give a branch its own section to set a flag.
- Any line starting with `- ` is a button. Enemy lists, terrain and stat lines go in a one-line `*( … )*` note.
- Every flag the draft reads is set in the draft or exists in startup. Name the real check for any stand-in (time of day, a spell still running, a boon).

Prose (NARRATIVE_GUIDELINES.md):
- Strict subjective POV and organic name discovery (`met_*`).
- Every fact an NPC states has a source the player sees or hears on that path.
- People are described by appearance until their role is shown or said, with one consistent descriptor per person across pages. No floating job titles (innkeeper, carter, clerk, guard).
- Weapon- and gear-neutral prose: no assumed coat, belt or cloak.
- No made-up hyphenated nouns or stacked compound adjectives (rule 74). Plain modern wording.
- No motif refrains, no false callbacks to clues the player hasn't found on that path, no relative dates or calendar events.
- Review all dialogue against the guidelines.

Before handing over:
- Read each route start to finish as a player. Where two branches meet, check that no beat repeats (the same reaction twice) and no one reacts before the player acts.
- Compare the final pages with the approved outcome. Check that local choices change what the player experiences, every roll keeps its stakes and the same next scene still works. Remove unnecessary conditions and unused flags. Keep checks for actual differences in knowledge, consent and gameplay state.
- On every page, check each name and fact against the board's "Who knows what" card for the route you are on, and each shared page against its card's incoming routes.
- Clear every /draft warning, or say why it stays.

Wait for me to playtest in /draft and send notes. After each round, deliver the cleaned draft and sync the board to it: card text, thread labels and frame titles use the draft's wording, and cards carry `"draft"` links.
