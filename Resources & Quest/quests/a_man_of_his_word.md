# A Man of His Word: outline

Step 2 of [quest_design_prompt.md](../prompts/quest_design_prompt.md), built from your pitch in [Random Quest Ideas.md](../Random%20Quest%20Ideas.md#a-man-of-his-word). The quest is in the game: `web/mygame/scenes/dunmow/a_man_of_his_word.txt`, with its variables in `startup_parts/98_a_man_of_his_word.txt`. The story steps are written the way you'd run them at the table. Code names and numbers are in the **Build notes** under each step, so you can skip them on a first read.

## At a glance

- **Where:** the Plum & Boar on Larkridge, start to finish. The dining room, a private room upstairs, and the cobbled yard behind the kitchen.
- **When:** one evening on a return visit. Either ending takes 90 minutes from the moment you overhear Lionel, or 1 hour 45 minutes to 2 hours including your drink or meal.
- **Flow:** contained. Once you say yes you stay with it to the end, because it's one evening in one building.
- **Level:** 3 and up. *A suggestion of mine; it was 2 and up. The duel's odds are why, in "How the duel works in the game".*
- **Fight:** one duel, one against one, and it's a boss fight. Nobody can die in it. You can talk your way past it, or refuse it.
- **Endings:** An Apology, or First Blood.
- **Size:** 14 to 16 pages on one playthrough, about 26 pages written.

## Changes to your pitch

These are the only changes. Everything else in the pitch stands as you wrote it.

| Your pitch | This outline | Why |
| --- | --- | --- |
| You go with him to the house where the duel is being arranged | You go up the stairs. The brother has taken the room above the dining room | No new house to create. The insult happened in this dining room, so the apology and the people who heard it are already here |
| "Yes, well, I had rather hoped someone would stop me." | "Yes, well. I was hoping somebody would stop me." | Section 4 cuts period phrasing like "had rather hoped". Your first line stays word for word |
| Negotiate your payment | He offers six silver. Ask for ten and he says yes before you've finished | Both of your figures get used, and how fast he agrees tells you something |
| You fight until one of you draws blood | You fight until Linnea calls it, and she calls it at the first bad wound | The game's hit lines are already bloody ("laying a forearm open to the bone"), so the first scratch can't be what ends it |

## The people

**Lionel Wraxall** (new). Human, twenty-two. Light brown skin, dark curls, hazel eyes, a soft round face and a heavy signet ring that's too big for his finger.
- *Purpose:* he hires you, and he's the one in the wrong.
- *Wants:* for tonight to be over without his father hearing that he backed down.
- *Voice:* starts sentences and gives up on them. Polite when he's frightened. He isn't trying to be funny.
- *What makes him hard:* he's ashamed, and it comes out as stubbornness.

**Fabian** (new). Half-elf, looks about the same age. Pale and freckled, copper hair tied back, grey eyes, and a long neck that goes red when he's embarrassed. Lionel's friend.
- *Purpose:* he was there, he laughed, and he can help you end it.
- *Wants:* to get Lionel out of this in one piece.
- *Voice:* quiet and quick. He tells you things Lionel wishes he wouldn't.

**Everard Marchmont** (new). Human, thirty-one. Dark brown skin, black hair cropped short, brown eyes, straight heavy brows. The top of his left ear is gone.
- *Purpose:* the man you've been hired to fight.
- *Wants:* the lie taken back. He'd rather have that than a fight.
- *Voice:* short, flat sentences. He never raises his voice.
- *What makes him hard:* he answers for his sister without noticing he's doing it. He also fights with a sword and with spells, and he's trained to use them together.

**Juliana Marchmont** (new). Human, twenty-four. The same dark skin and straight brows as her brother, dark brown eyes, and one thick black braid over her shoulder.
- *Purpose:* she's the one it happened to, and she's the only person who knows what would settle it.
- *Wants:* for the people who heard the lie to hear that it was a lie.
- *Voice:* direct. She finishes her sentences, and she's tired of waiting for other people to finish theirs.

**Linnea Arden** (already in the game). It's her house and her yard. She heard every word that night, and she decides when the duel stops.

**Ten guests** at four tables, unnamed. They heard the insult, and Everard has asked them back to see how it ends.

## What really happened

You don't know any of this when you start.

Lionel had asked Juliana to go riding with him three times, and three times she'd said no and been kind about it. The last time was here, in a full dining room, with Lionel several glasses in. He stood up and told the room that the Marchmonts had been trying to marry her off for years, that she'd been offered to every man at those tables, and that nobody would have her. People laughed. Fabian was one of them.

None of it was true. Everard asked him to take it back. Lionel challenged him to a duel instead, in front of everybody.

---

# The story, step by step

## Step 1. The table beside the screen

*The Plum & Boar, evening. You've come in for supper.*

The room's full tonight. Linnea looks over at the corner behind the folding screen, sees that it's taken, and gives you the table right beside it.

> "You've given me the best table," you tell her. "I knew you liked me."
>
> "It's the only one left," Linnea says. She nearly smiles. Then she looks up at the ceiling, and it's gone.

Your food comes, and it's as good as it always looks on other people's plates. It takes you a few mouthfuls to work out what's wrong with the room. Nobody's talking. Ten people at four tables, and they're all being very careful with their forks. Every so often one of them looks at the folding screen. Then they look up at the ceiling.

Behind the screen, somebody's whispering, and he isn't good at it.

> "You told half the room you'd run him through."
>
> "Yes, well. I was hoping somebody would stop me."
>
> "Then get out of Dunmow. Go stay with my aunt for a month. It'll blow over."
>
> "My father would never forgive me."
>
> "He's been up there an hour, Lionel."

So that's what's on the ceiling.

**What you can do**

- **Lean round the screen.** "The whole room can hear you," you say. "I thought you'd want to know before you got to the good part."
- **Keep listening.** You cut another piece of meat, slowly. "There must be somebody who'd do it for money," Lionel says. His friend tells him to lower his voice. Now you know what he's after, and you can still lean round the screen or leave them to it.
- **Finish your supper and leave them to it.** It isn't your evening. You eat, you pay, and you walk out past ten people who don't look up. *This closes the quest.*

> **Build notes**
> - Fires once on a return visit. Check `clock_hour` after a paid plate or glass advances the clock. Hours 18 through 21 qualify. Require `met_linnea`, exclude `pb_first`, and check for level 3 and at least half your hit points. Otherwise it waits. No notice board, no random roll.
> - Step 1 takes place during the purchase. Listening or leaning round the screen adds no extra time.
> - The hook goes in one place, in front of `dm_pb_menu`, so any dish added to the menu later sets it off too.
> - "As good as it always looks on other people's plates" is for a plate. A glass of wine or brandy needs its own line.
> - Linnea's screened corner is where she already seats dusty travelers. With `hygiene_stage` not Clean, add half a line: she'd have put you behind it.
> - The quest is listed in the sidebar from the moment you lean round the screen.

## Step 2. Ten silver marks

There are two of them, squeezed in behind a table made for a private supper. The one with the dark curls has two empty glasses in front of him and a third he hasn't touched. He looks like he was drunk an hour ago and would give anything to be drunk now. His friend has copper hair, a long freckled neck, and his cloak already on.

> "Sorry," the dark one says. "We didn't mean to... Sorry." Then he looks at you properly. "Can you fight?"
>
> "Depends who's upstairs," you say. "And what it pays."

He tells you, in pieces. There was an argument. He'd been drinking. He challenged a man to a duel, and the man said yes. The man's upstairs right now, waiting to agree on the terms, and he's asked everybody who was here that night to come back and watch.

> "I'm allowed to send somebody in my place," Lionel says. "My grandfather's brother did it, when he was old."

Then you get to the money.

> "Six silver," Lionel says.
>
> "To get cut up on your behalf? I was thinking t..."
>
> "Ten. If you win." He's nodding before you are. "If you lose, then I've lost, and I'll have to explain that at home. I won't be paying anybody."
>
> "And if I can settle it and nobody has to bleed?"
>
> He hasn't thought about that. You can see him thinking about it now. "Six, then. You'd still have come up there with me."

Nobody agrees to ten that quickly unless there's something he hasn't told you.

**What you can do** (ask what you like, then decide)

- **"What was the argument about?"** "His family," Lionel says. "I said something about his family." His friend puts his glass down and looks at him. Lionel doesn't look back.
- **Watch the friend's face.** [Insight DC 11]
  - *You catch it.* "His family," you say to the friend. "Anybody in particular?" His neck goes red. "His sister," he says, and Lionel shuts his eyes. You'll walk in knowing whose story this is.
  - *You don't.* "Are you interested or not?" Lionel says. That's the end of the questions.
- **"How good is he?"** The friend answers that one. "Six years on the wall at Carrowmark," he says. "I've watched him practice up in the castle yard. Hang back and he'll come at you, throwing frost the whole way. Up close it's mostly the sword. But listen to it. Sometimes it hums, and if that one hits you, stay where you are until the humming stops. I saw a man take one step too soon, and it went off like thunder."
  - He isn't finished. "And he's got a ward. I saw a man's blade stop dead in the air in front of him. Another one turned up in full plate, and Everard didn't bother with the sword. He just put his hand on the man's chest, and there was this flash, like lightning." He looks at Lionel. "He was fine. He sat down for a while."
- **"I'll stand in for you."** You're in, for the evening.
- **"Find somebody else."** Lionel nods as if he'd expected it. *This closes the quest.*

> **Build notes**
> - `dm_mw_fore` set by the Insight success. It pays off in Step 4.
> - Lionel's name is known on every route (his friend says it in Step 1). Fabian's name isn't. Lionel says it as they stand up: "Fabian, stay here. Please."
> - Lionel sees no gear and guesses no job. He asks because you came to him, so nobody singles you out.
> - From the yes to the end, the evening is contained: no leaving, waiting, resting or shopping.
> - Time: 15 minutes.

## Step 3. The room upstairs

The stairs come up behind the sideboard. Linnea's at the bottom of them with a lamp.

> "You're over an hour late, Lionel," she says. She holds the lamp out to him, and he takes it, because people take what Linnea hands them.

Upstairs there's a fire, a round table, two good chairs, and nobody sitting in them. A tall man stands with his back to the hearth. The top of his left ear is missing. Over by the window, a woman with a long black braid is looking out at the dark. She doesn't turn round.

> "This man's standing in for me," Lionel says.
>
> The tall man looks at you, then at Lionel, and he goes on looking at Lionel. "You're paying him."
>
> "It's allowed."
>
> "I know it's allowed." He turns back to you. "Everard Marchmont. What did he tell you this was about?"

You notice that Lionel has found something very interesting in the rug.

> "Something he said about your family," you say. "He got a bit vague after that."
>
> "My sister," Everard says. "He asked her to go riding with him. She said no. She'd said no before, and she'd been kind about it every time. So he stood up, in that room downstairs, with every table full. He said we'd been trying to marry her off for years. He said she'd been offered to every man there, and nobody would have her."
>
> The fire pops. By the window, the woman hasn't moved.
>
> "Not a word of it was true," Everard says. "And they laughed. I asked him to take it back. He challenged me instead."

There it is.

**What you can do** (pick your reaction; each gets its own short answer)

- **"You left that part out," you say to Lionel.** "I was going to tell you." He says it to the rug.
- **"What does she say about it?"** Everard starts to tell you. "She can hear you," says the woman at the window. It's the first thing she's said.
- **"So why aren't you asking for an apology?"** "I did," Everard says. "Twice. I'd still take one."

**What happens next, whatever you picked**

> "Here's what I'm asking for," Everard says. "If he stands up in that room and says it was a lie, I go home. If he won't, we use the yard. If I win, he never says her name again, here or anywhere. If you win, I drop it, and he never hears about it from me again."

Lionel says he'll wait downstairs. He's through the door before anybody can tell him not to.

> **Build notes**
> - Every route gets all three facts here, outside the choice: what was said, that it was a lie, and what Everard wants.
> - If `dm_mw_fore` is set, your first line changes: "His sister," you say. "That's as far as we got."
> - Juliana isn't named until Step 4. Until then she's the woman at the window.
> - No jokes from you once Everard starts talking about her. The "vague" line comes before you know.
> - Time: 15 minutes.

## Step 4. What she wants

She turns round when the door closes. She has her brother's straight, heavy brows, and she looks about as tired as he does.

> "I'm Juliana. Since nobody's going to introduce me."
>
> "He didn't tell me what he'd done," you say. "I'm sorry. What do you want to happen tonight?"
>
> "She wants him to..." Everard says.

She stops. She'd just opened her mouth. You get the feeling she's been stopping like that all evening.

**What you can do** (one try)

- **Ask Everard to give you a minute.** [Persuasion DC 12] "You've told me what he said to her. I'd like to hear the rest from her."
- **Ask something he can't answer.** [Insight DC 12] You wait until he takes a breath. "What did you say to Lionel, that night? Your words."
- **Get him out of the room.** [Deception DC 12] "Linnea wants to talk to you about the yard. I think she meant now."
- **Leave, then slip back up.** [Stealth DC 12] You remember which stairs creaked on the way up. You wait until Everard goes down to look at the ground, and you go past the kitchen door while his back's turned.
- **Whisper to her.** [*Message*] You barely move your lips. *Do you want him out of here?* She looks straight at you. "Everard," she says out loud, "go look at the yard."

**If it works**, Everard ends up on the other side of the door, whichever way you did it. She sits down for the first time.

> "It's two sentences," Juliana says. "He says he made it up, and he says it to the same people. That's all I need. He doesn't have to kneel. I don't want flowers."
>
> "And if I win that fight for him?"
>
> "Then everybody down there thinks he was right." She pulls the end of her braid tight. "If Everard wins, they'll talk about the fight. Nobody's going to stand up afterward and say it wasn't true."

You came up here to earn ten silver. Winning it isn't going to do a thing for her.

**If it doesn't**, Everard stays where he is. (If he caught you on the stairs, he walks you back up himself.) She looks at the two of you as if she's heard enough from both.

> "I want him to say it was a lie," she says. "Everard's already told you that. I'm not going to go through it again so you can decide whether to believe me."

Fair enough. You still know what she wants. You don't know how little it would take.

Either way, Everard gives you a quarter of an hour. Then it's the yard.

> **Build notes**
> - `dm_mw_fore` gives advantage on this roll, whichever skill you use. You came up asking about her instead of him.
> - Success sets `dm_mw_terms` (worth 2 off the roll in Step 5). Failure costs you that for good. There's no second try.
> - The Stealth route needs its own two lines on the way back into the room, since you left it.
> - *Message* goes through `dungeon dg_spell_source "message"`, as in Room Four's Baggage. No roll. It does something no skill here does.
> - No flirting with Juliana, on any route. He has tact, and tonight isn't the night.
> - Time: 15 minutes.

## Step 5. A quarter of an hour

The dining room goes quiet when you come down. Then everybody remembers they're eating. Fabian's sitting on the bottom stair, and through the back window you can see somebody hanging a lantern in the yard.

You've got time for one thing before you talk to Lionel.

**What you can do first** (one, or none)

- **Sit down next to Fabian.**

  > "I laughed," he says, before you've got settled. "Did they tell you that? I laughed at it."
  >
  > "Then when he stands up, stand up with him."
  >
  > He thinks about it for so long that you've nearly got up again. "All right," he says.

- **Watch Everard get ready.** [Perception DC 12] He's out by the horse trough, running through the same four cuts, and after the last one he flicks his free hand at the hitching post. There's frost all down one side of it. Look long enough and you'll see that he drops his guard every time he casts. If you miss it, all you've learned is that he's fast.
- **Ask Linnea what she heard that night.**

  > "They're telling me he said nobody would have her," you say.
  >
  > "He did. I heard every word." Linnea looks over at the screen. "I told them they could use my yard. They were going to do it on the lake steps, in the dark, with nobody there to stop them."

- **Go straight to Lionel.**

**Then there's Lionel.** He's back behind the screen. He's lined up the three glasses in a row, and he's sober enough to be frightened.

> "Is it time?" he says.
>
> "Nearly. You could still go and say it wasn't true."
>
> "I can't. My father says a Wraxall doesn't go back on his word."
>
> "It wasn't your word. You made it up."

He doesn't have an answer for that, so you push.

**What you can do** (one try; this is the roll that decides the ending)

- **Show him how small it is.** [Persuasion DC 15] "You stand up, you say you made it up, you sit down. It's over before your chair gets cold."
- **Tell him who'll be in the yard if you're not.** [Intimidation DC 15] "Nobody's making me go out there. If I leave, it's you and him and ten people watching. Think about that for a second."
- **Say what he's really afraid of.** [Insight DC 15] "It isn't Everard, is it? It's going home." He looks up. "Your father hears about tonight either way. You get to pick which story he hears."
- **"Get my ten silver ready."** You'll fight for him. *Go to First Blood.*
- **"I'm not doing this for you."** You're out. *Go to First Blood, without you in it.*

**If it works**, he takes the signet ring off, looks at it, and puts it back on. "Will you come out there with me?" he says. *Go to An Apology.*

**If it doesn't**, he goes stiff, and he moves the middle glass until it's straight.

> "I'm paying you. Go do what I'm paying you for."

You've had your one try at him. You can fight for him, or you can walk away.

> **Build notes**
> - The DC is 15. Knowing her terms (`dm_mw_terms`) takes 2 off, and so does Fabian standing up too (`dm_mw_fabian`). At best it's 11.
> - With `dm_mw_terms`, "It's two sentences" replaces the first half of the Persuasion line.
> - Watching Everard: success sets `dm_mw_read` and takes 1 off his AC in the duel, from 14 to 13. Failure costs only the time. Nothing gets worse for skipping any of this.
> - Linnea gives no bonus. She's there for players who don't trust the Marchmonts yet, and she's the witness who isn't on anybody's side.
> - This roll is outside a fight, so Heroic Inspiration, Guidance and Thaumaturgy all work on it.
> - No charm or suggestion option. An apology made under a spell isn't one, and two noble families would know a spell when they saw it.
> - Time: 15 minutes.

---

# Ending A: An Apology

*The dining room.*

Lionel comes out from behind the screen. That's all it takes. Every fork in the room goes down.

Juliana's standing in the kitchen doorway with Everard behind her. Lionel looks at her, then at you, then at a spot on the wall about a foot above everybody's head.

> "I said something. In here. About..."
>
> "They can't hear you," Juliana says.
>
> He goes dark red. He says it again, and this time it reaches the back wall. "I said something about Juliana Marchmont, and it was a lie. She turned me down. I was drunk, and I made it up. All of it."

Nobody laughs this time. *If you talked to Fabian,* his chair scrapes back. "I laughed. I'm sorry. I shouldn't have."

> "Thank you." Juliana isn't looking at Lionel. She's looking at the tables, one after another. "You all heard him. Tell people that part, too."

Everard comes past her and holds out his hand. It takes Lionel a moment to understand what it's for. Then he shakes it.

> "We're finished," Everard tells him, and you can see his shoulders come down.

Lionel catches you by the front door and counts six silver marks into your hand. His fingers aren't very steady.

> "My father's going to hear about this by breakfast."
>
> "Then go home and tell him first."

He goes. Fabian goes after him with both their hats.

When you look back, Juliana has sat down at your table, in the middle of all of them. She's asking Linnea if there's any pike left.

*What you can do:* say good night to her, nod to Everard, or just go. She remembers which side of this you came down on. "You were supposed to fight for him," she says, if you stop. "I'm glad you didn't."

> **What becomes of everybody**
> - **Juliana** gets the lie taken back by the man who told it, in front of the people who heard it. She stays for supper.
> - **Everard** withdraws. No duel, no grudge.
> - **Lionel** goes home embarrassed, to tell his father himself.
> - **Fabian** goes with him, whether he stood up or not.
>
> **Build notes**
> - `dm_mw_ending "apology"`. 6 silver, and Heroic Inspiration through `heroic_award`. Counts toward leveling up.
> - Time: 30 minutes.

# Ending B: First Blood

*The yard behind the Plum & Boar. Three ways in: Lionel turned you down and you'll fight for him anyway, you never tried to change his mind, or you've walked away and he has to go out there himself.*

The guests file out through the kitchen and stand along the wall with their cloaks pulled round them. There's a lantern on the hitching rail and another by the horse trough. (If it's raining or snowing, everybody's under the long stable roof, and so is the duel.) It smells of straw and roasting meat. Somebody's brought his wine.

Juliana comes out last. Everard looks at her. "It's about me," she tells him. "I'm going to watch it."

Linnea walks out to the middle of the cobbles.

> "It's my yard, so it's my rule," she says. "When I say stop, you stop. A scratch isn't enough. I'll call it when one of you is hurt badly enough that the next one could kill him. Swords, bows, spells, it's all the same to me. Nothing goes near my guests."

## If you fight

Everard's already standing where he wants to stand. He gives you a small, serious nod.

> "You can still go home."
>
> "So can you."

He draws with his right hand and leaves the left one empty. Frost creeps along the blade from the hilt. So this is what six years on the wall looks like.

**The duel.** You use what you came with. Everard doesn't wait for you. He crosses the yard with his left hand up, throwing cold at you as he comes, and covers the last few steps at a run. Then you're inside the reach of a very good sword. Some of his swings hum, and when one of those lands, the hum stays on you. Stand still and it fades. Take a step, any step, and it goes off like thunder. If you're in full metal armor, he'll reach for it with his open hand, and there's lightning in it. He doesn't get angry. The first time you're sure you've got him, there may be a flash in the air, and your blow stops short.

It lasts until one of you takes that one bad wound. You can't run, and neither of you can die.

**If you win:** "Stop," Linnea says, and you both do. A minute later Everard's sitting on the edge of the trough with a cloth pressed to the wound, and it's going red.

> "That's it, then. I said I'd drop it. I'm dropping it."

Lionel's grinning. He can't help it. He's pressing ten silver marks into your hand before you've got your breath back.

**If you lose:** "Stop," Linnea says, and her palm's flat on your chest, holding you up. Everard has already stepped back and lowered his sword. There's blood running down inside your clothes. It isn't going to kill you. It's just going to hurt for a while.

> "You're good," Everard tells you, and he means it. "You picked the wrong man to stand up for."

You look round for Lionel. There's a gap by the wall where he was.

> "He's gone." Fabian's neck is bright red. "He said you lost. I'm sorry. He's not going to pay you."

## If you walked away

You could leave, but you find a place by the wall instead. Lionel comes out holding his sword as if somebody's asked him to look after it.

It takes about as long as you'd expect. Everard knocks the blade aside, cuts him once across the arm, and steps back before Linnea can say a word. Lionel sits down on the cobbles and stares at his sleeve.

> "You don't say her name again." Everard waits for an answer.
>
> "No," Lionel says. "I won't."

He doesn't owe you anything, and he doesn't offer.

## However it went

People start doing up their cloaks. Somebody says it was a decent fight. That's when Juliana walks out into the lantern light.

> "Is that it?"
>
> Nobody seems to know who she's asking.
>
> "I've stood here and watched all of this. And not one person has said it wasn't true." Juliana turns to face the wall and the people standing along it. "It wasn't true. He asked me to go riding, I said no, and he made up the rest. That's all anybody had to say. I could've said it myself the same night. I was waiting for one of you."

Nobody's looking at the fight anymore. Nobody's looking at anything but their own shoes.

> "Juliana," Everard says.
>
> "I asked you to get him to say it," she tells him. "I never asked you to fight."

Then it's your turn.

- *You won:* "Was it worth what he paid you?" You can tell her no, tell her ten silver is ten silver, or tell her you're sorry. She listens to whichever it is, and wishes you good night.
- *You lost:* "He didn't even pay you, did he?" She isn't being cruel about it. She hands you the clean cloth she'd brought for her brother.
- *You walked away:* "You found out what it was about, and you stopped. He could have done that."

She goes out by the alley gate, on her own. Everard goes after her. She doesn't slow down for him.

> **What becomes of everybody**
> - **Juliana** tells the room herself. The lie is dead either way. She's furious with every man in the yard, her brother included.
> - **Everard** abides by the result. If he won, he's got Lionel's promise. If he lost, he drops it. He heals.
> - **Lionel** keeps his word, never takes back the lie, and everybody on Larkridge now knows it was one.
> - **Fabian** goes home alone.
>
> **Build notes**
> - `dm_mw_ending "first_blood"`, with `dm_mw_duel` as `won`, `lost` or `walked`.
> - *Won:* 10 silver, counts toward leveling up. *Lost* or *walked:* no pay, doesn't count.
> - The game's finishing lines sometimes knock a man out cold, so the page after the win only ever shows him sitting up with a cloth. That's true after all of them.
> - It's a boss fight: `combat_boss_slot 1`. See "How the duel works in the game".
> - The three ways in need their own first line: turned down ("You did try"), never tried, or walked.
> - Time: 30 minutes.

## Afterward

One line each, the next time you're in the Plum & Boar at least three days later. After that the room goes back to normal.

- **An Apology:** Juliana's at the window table with two friends. She lifts her glass to you, then goes back to what she was saying.
- **First Blood:** The seat behind the screen is empty. Linnea says Lionel hasn't been in, and that she isn't holding it for him.

---

# How the duel works in the game

**Nobody dies, and a loss leaves you at half.** The settings are the ones Harwick's arena uses: Everard yields instead of dying (`combat_is_nonlethal true`), you can't die (`combat_player_can_die false`), and nobody can run (`combat_no_flee true`). The fight comes back as `victory` or `rescued`, and never as a death or an escape.

Until now, a fight like that only ended for the player at 1 hit point. That's too much for a duel to first blood, because a night's sleep gives back 1 to 3. So there's a new setting, `combat_player_floor`: the hit points at which you've lost. It's built. It's 1 unless a fight changes it, so every other fight still ends where it did, and `fight_cleanup` puts it back to 1. The duel sets it to half of what you walked in with, rounded down.

**Yes, it's a boss fight.** It sets `combat_boss_slot 1`. That flag does one thing today: when you use a Heroic Surge and cast a spell that takes control of an enemy (*Hold Person*, for example), an ordinary enemy fails the save automatically, and a boss still gets to roll, with disadvantage. It doesn't change his hit points, his damage or his pay. It works the same in a fight nobody dies in, and there's a play script that proves it. Without the flag, one Heroic Inspiration point and one *Hold Person* could decide the duel.

`combat_leader_slot` is the other boss flag. It's for a boss whose fall ends the fight while his men are still standing, so it isn't needed here.

**Everard is a Spell Knight.** He's the first use of the new `spell_knight` enemy type, which blends cantrips and sword work. The type is built, and its fights were simulated in the real game with all eight of the starting class builds.

| | |
| --- | --- |
| Type | `spell_knight`, slot 1, name "Everard Marchmont", epithet "Everard" |
| Hit points | 30, the type's own, at every level. It stands for how much he can take before Linnea calls it |
| AC | 14 (`combat_enemy_ac_override 14`), or 13 if you watched him practice. The type's own is 15 |
| Attack and damage | The type's own. Sword +4 for 1d10+2, spells +5 for 1d8 |
| Spells and moves | The type's own. *Ray of Frost* as he comes at you, and four times in five he charges once two steps reach you, which leaves him no swing that turn. Up close, the sword, *Booming Blade* (a hit leaves 1d8 thunder on you that goes off if you choose to step away before his next turn) or *Shocking Grasp*, which has advantage against full metal armor. One *Shield*. He goes without the type's *Expeditious Retreat* (`combat_enemy_cast_spell_2_override "none"`), which would let him charge and swing in the same turn |
| Boss | `combat_boss_slot 1` |
| Where you lose | `combat_player_floor`, half of `hp_current` rounded down |
| Start | You at 3, him at 6 (`combat_enemy_range 3`). You see his frost in about three duels in four from there. Any closer and he usually charges at once |
| Terrain | `combat_terrain_layout "fixed"`, no terrain in any slot |
| Other settings | `combat_no_morale true`, `combat_open_sky false`, no allies |

**Why the sky is off.** Rain makes everybody Wet, and Wet doubles cold and lightning damage. Everard throws frost, so rain would make him far more dangerous than his numbers say. In bad weather Linnea moves the duel under the stable roof, and it's the same fight every time.

**The odds.** Simulated wins with nobody helping, everything spent, and the duel lost at half your hit points. AC 14, 224 fights at each level, run again on December 30 after Spell Knights learned to charge.

| Level | You win |
| --- | --- |
| 2 | 42% |
| 3 | 80% |
| 4 | 92% |

With *Expeditious Retreat* those would be 31%, 76% and 87%, so he goes without it.

I went with AC 14 over the type's own 15, because it's a little fairer at level 3. A level 2 character still loses about six times in ten, which is why I suggest level 3 and up. If you'd rather keep it at 2, only the level at the top and in Step 1's build notes changes.

**Four things to watch.**
- The warlock has the hardest time, winning about six in ten at level 3 and a little over half at level 4. The barbarian wins about seven in ten at level 3 and hardly ever loses at 4.
- His hit points are fixed, so he gets easier after level 4. That's what you asked for, and he's still worth ten silver.
- Magic Missile never misses, and an enemy's Shield doesn't stop it in our engine, so a caster can shorten this fight a lot.
- Any of Linnea's three plates gives temporary hit points, which is a nice reward for eating first.

# What it touches

- **Dice:** Insight, Persuasion, Deception, Stealth, Intimidation and Perception. Most evenings take two to four rolls.
- **Spells:** *Message*. Guidance, Thaumaturgy and Heroic Inspiration work on the rolls as usual.
- **Combat:** one non-lethal boss duel with no allies.
- **Weather:** the yard is outdoors, and in rain or snow everybody moves under the stable roof. Everything else is inside.
- **Clock:** the hook fires from 18:00 through 21:59. Steps 2 through 5 take 15 minutes each. Either ending takes 30 minutes, including the duel if it happens. A full run ends between 19:30 and 23:29, well before the Plum & Boar closes at 04:00.
- **Food and drink:** the purchase already takes 15 minutes for wine or brandy, 25 for pike, or 30 for boar or venison. Count it once. From ordering to either ending, that's 105, 115 or 120 minutes respectively.
- **Reused places and people:** the Plum & Boar, its yard and alley gate (both already mentioned in the live scene), Linnea Arden.

# What's new

- **Scene file:** `dunmow/a_man_of_his_word.txt`, with its variables in a new `startup_parts` file. The prefix is `dm_mw_`, which nothing uses.
- **People:** Lionel Wraxall, Fabian, Everard Marchmont and Juliana Marchmont. I checked every name against the RESERVED list, the name generator, the lorebooks and the scenes. All are free, and need reserving when you build.
- **Noble houses:** Wraxall and Marchmont, both minor. Each has a town house on Larkridge and governs nothing, like Amory and Harcourt.
- **Rooms:** an upstairs room at the Plum & Boar, only ever seen in this quest.
- **Items:** none.
- **Pictures:** none to make. `generic_supper_house` for the dining room, `generic_parlour` upstairs, `generic_town_stable` for the yard. All three have day and night versions.
- **Engine:** `combat_player_floor`, already built.
- **Enemy type:** `spell_knight`, already built.

# Reward

| How it ends | Coin | Everything else |
| --- | --- | --- |
| An Apology | 6 silver | Heroic Inspiration. Counts toward leveling up |
| First Blood, you won | 10 silver | Counts toward leveling up |
| First Blood, you lost | Nothing | A wound |
| First Blood, you walked away | Nothing | Nothing |

These are your numbers. A soldier earns about 6 silver a month, so ten for one fight is a lot, and it should feel like it. Doing the decent thing costs you 4 silver, and you get a point of Heroic Inspiration for it.

---

# Self-audit

## Sources: how each person knows what they say

| Who | What they say | How they know |
| --- | --- | --- |
| Fabian | "You told half the room you'd run him through" | He was there |
| Fabian | Everard's been upstairs an hour | He and Lionel have been sitting under him the whole time |
| Lionel | You can send somebody in your place | His grandfather's brother did it |
| Fabian | Six years at Carrowmark, the frost, the thunder, the ward and the lightning | He's watched Everard practice in the castle yard |
| Lionel | Everard asked the same people back | Everard's message told him, and he can see them |
| Everard | What was said, that she'd refused before, that they laughed | He was at the table, and she's his sister |
| Juliana | It wasn't true, and what would settle it | It's her life |
| Linnea | She heard every word | It's her dining room. She only confirms it, since she told you when you met that what's said at her tables stays there |
| Linnea | They'd thought of using the lake steps | Everard asked for her upstairs room and told her why |
| Fabian | Lionel isn't going to pay | Lionel told him on the way out |

## Time

- No day names, no "last week", no count of days. It's always "that night".
- "He's been up there an hour" is true whenever the hook fires.
- "By breakfast" holds, because it's always evening.
- Nothing depends on the season. Pike is on Linnea's menu all year.

## Weather

- Hook, upstairs and apology are indoors: one muffled line of rain or wind at most.
- The yard needs lines for dry, rain, snow, fog and storm. In rain or snow the guests and the duel are under the stable roof, and Linnea asks both men if they're sure. Weather never blocks the duel.
- Nobody gets Wet, because the duel sets `combat_open_sky false`.

## Continuity

- **The insult** is told in full on every route in Step 3, before anybody needs to refer to it.
- **"Two sentences"** is only said back to Lionel if you got Juliana to say it.
- **Fabian standing up** in Ending A only happens if you talked to him.
- **Linnea's "every word"** is optional, and nothing later depends on it.
- **Everard's magic:** if you never asked how good he is, the frost on his sword is your first warning, just before the fight starts. Every route sees that.

## Who knows what

| Fact | Where you learn it | On every route? |
| --- | --- | --- |
| Lionel's first name | Fabian says it, Step 1 | Yes |
| Fabian's name | Lionel says it, end of Step 2 | Yes |
| Everard's full name | He gives it, Step 3 | Yes |
| Wraxall | Lionel says it, Step 5 | Only if you talk to him. No page uses it otherwise |
| It's about a sister | Fabian, Step 2 | No. Step 3 has a line for each |
| What Lionel really said, and that it was a lie | Everard, Step 3 | Yes |
| Juliana's name | She gives it, Step 4 | Yes |
| She'd settle for two sentences | Step 4, if it works | No (`dm_mw_terms`) |
| Fabian laughed | Step 5 | No (`dm_mw_fabian`). Ending A has him say it himself |
| What each side gives up by losing | Everard, Step 3 | Yes |
| Everard fights with spells as well | Fabian in Step 2, the practice in Step 5, or the frost on his blade | Yes, by the time you fight him |

## Shared pages

| Page | Ways in | What differs |
| --- | --- | --- |
| Step 2, the offer | You leaned round straight away, or listened first | If you listened, you already know he wants to pay somebody |
| Step 3, upstairs | You know about the sister, or you don't | Your first answer to Everard |
| Step 5, the quarter hour | You got Juliana's terms, or you didn't. You may have sneaked back up | Your line to Lionel, and the DC |
| Ending B, the yard | Turned down, never tried, or walked away | The first line, and who's holding the sword |
| Ending B, Juliana's speech | Won, lost, walked | What she says to you. Everard's cut only if he lost, Lionel's only if you walked |

## Rooms and head counts

- **Dining room:** four tables with ten guests, plus yours, plus the seat behind the screen. Linnea and one serving girl. Exits: the street door, the stairs behind the sideboard, the kitchen.
- **Upstairs:** Everard at the hearth, Juliana at the window, you and Lionel. One door, one window over the yard. Everard's sword is on the table.
- **Yard:** the ten guests along the wall, Linnea, Fabian, Lionel, Juliana, Everard and you. Two lanterns, a horse trough, a hitching rail. Exits: the kitchen door and the alley gate.

## Offers

- The job ends on a choice with a no in it, and there's a second no in Step 5 once you know the truth.
- "Finish your supper and leave them to it" says what it does, and it closes the quest.
- Nobody pays you before the result.

## Sequel

None. It reads no flag from another quest, and it doesn't set one up.

---

# Settled on 29 December 2026

- **Sending a stand-in to a duel** is a custom on Larkridge, and both sides stand by the result. Nobody in the quest claims it's the law.
- **It all happens at the Plum & Boar.** No separate house.
- **Walking away isn't a third ending.** Lionel has to go out there himself, he gets cut once, and it's First Blood without you. It pays nothing and doesn't count toward leveling up.
- **Lionel's hook line** is "I was hoping somebody would stop me." The guidelines now leave room for a funny line from somebody other than the player, so it doesn't bend a rule anymore.
- **The middle has no Strength option.** The duel is where a fighter gets to shine.
- **A lost duel ends at half your hit points.** Built, as `combat_player_floor`.
- **Everard is a Spell Knight** with the standard 30 hit points, and the duel is a boss fight. You found 20 too easy, since most players will be level 3 or 4 by then.
- **You can't flirt with Juliana.** The new Flirting line says he has tact and knows when it's okay. The whole quest is about a man who wouldn't take no for an answer, so he leaves her alone. He gets one line with Linnea in Step 1 instead.

# Smaller choices of mine

You haven't said anything about these, and they stand unless you do.

1. **Linnea is the judge.** It's her property, she's seen it from the start, and everyone does what she says.
2. **You only get one try at Lionel,** and it's a hard roll if you did nothing first. A failed roll sends you to the duel.
3. **Juliana clears her own name in First Blood.** You asked for her opinion to be abundantly clear. This way the lie still gets answered, even when nobody apologizes.
4. **The hook only plays once.** If you leave them to it, it's gone, as with The Empty Chair.
5. **Level 3 and up,** because of the odds at level 2.

I found nothing left that breaks one of your rules.
