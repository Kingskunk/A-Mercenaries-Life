# Anneth's Card · Playable Draft (2026-12-14, built the same day in `three_crowns.txt` `tc_home_window` and `simeon_penn.txt` `sp_card_scene`)

Play this from the Story Boards server (`/draft#file=drafts/anneths_card.md`). It answers Simeon's question in `simeon_and_the_amulet.md`: what did Grell take out of Anneth's workbox? It takes the place of the storage ticket for bin 31.

## Where it goes

- **The window** (`card_window`): the same spot in Three Crowns where the ticket was, in `tc_home_window`. Every ending reaches it. The Watch finds Grell's bundle and gives it back to Nell, and the card is in with the needles.
- **The shop** (`card_shop`): a new button at Simeon's, once the player has the card. It takes about 30 minutes. No check, no coin, no fight.
- The card is a flag, with no pack item and no icon.

## What it tells the player

- The thread is for a robe that somebody wears for the rite (the designer, 2026-12-14: garments people wear before they are sacrificed). Simeon cuts the sizes out of paper and lays them on the floor.
- The card is in the same handwriting as the broker's letter to Severin.
- Simeon doesn't think the person in the robe goes home afterwards. Nobody says "sacrifice". Souls, rebirth and the Via Secunda are left for the Ritual scene.

## Choices made here, for the designer to change

- **The collar was never delivered.** Anneth ticked off every piece but that one. Its thread is the spool she hid under the floorboards, and Simeon has it. The letter says the old supply of bone and gum is spent, so the Court can't easily make another.
- **So the Court has a reason to come after the spool.** Nothing here says they will.
- **There's more than one robe.** The card ends "Then the same again", and the two pieces of cloth Angel saw on the Avenue could be two people already.

## What changed with it

- `three_crowns.txt` `tc_home_window`: one line of the player's becomes the card exchange.
- `simeon_penn.txt`: the button and the scene.
- Quest log: Three Crowns stays open until the card is delivered.
- Lorebook (Simeon), and Lyra's roleplay knowledge: she gave the card away and doesn't know what it means.

```play
let name = Rowan

# start
[b]ANNETH'S CARD · PLAY DRAFT[/b]

Pick where to start.

- Lyra's window where you get the card -> card_window
- Simeon's shop once you have the card -> card_shop

# card_window
// The first paragraph is already in the game. The new part starts with the card.
"I told Simeon I'm done," she says. "Anneth was making thread for some cult, and she never even knew it. He can go looking for them if he likes. I only ever wanted the man who did it."

She takes a narrow strip of card out of her pocket. "Nell found this, though. It was in with the needles."

It's a list, in small, neat handwriting. [i]Thread for two at 50 inches by 24. Two at 22 by 16. One at 17 by 3. Mix nothing else in. Then the same again.[/i] There's a tick next to every size but the last one. Underneath, somebody else has written [i]curtains?[/i]

"That bit's Anneth," says Lyra. "I don't know who wrote the rest. I think it's what the thread was for."

"That last one's for a very small window," you say.

"That's what I thought." She holds it out to you. "Will you take it to Simeon? If I do it, he'll start explaining things, and then I'll start asking."

"I'll give it to him," you tell her. "You've earned a rest from it. What are you going to do now?"

// The scene carries on as it is now: "I'm leaving the company. I've already told Vane."
- Take the card to Simeon. -> card_shop

# card_shop
// A button on the shop's menu: "Show him the card from Anneth's workbox." [~30 min]
You put the card down on the bench. "You wanted to know what Grell took," you say. "Nell found this in with her mother's needles. I don't think he ever looked at it."

Simeon reads it twice. Then he opens a drawer, takes out his copy of the letter to Severin, and lays the two side by side under the glass. The spell copied the handwriting along with the words.

"Come and look at this," he says. "Look at the way the letters lean. It's the same hand."

"So whoever wrote to Severin was writing to Anneth too."

"And I still don't know who it is. But that's two bits of their writing I've got now." He taps the card. "What did Lyra say it was?"

"What the thread was for. Anneth thought it might be curtains."

"Curtains," says Simeon. He finds a roll of brown paper, a ruler and a pair of scissors, and he cuts out every size on the card. Then he kneels down and lays the pieces on the floor. The two long ones go next to each other. He puts the shorter ones on either side, near the top. He's still holding the last strip when he stops.

"It isn't curtains," you say.

=== Put the last piece down for him…
-> card_fit

# card_fit
It goes at the top, in the middle. Then anybody could see what it is: a front, a back, two sleeves and a collar.

Simeon picks up the front and holds it against his chest. It reaches down to his shins. "It would fit me," he says, and he puts it down again quickly.

"Who'd make a robe with bone in it?"

"Nobody who wanted to be warm." He sits back on his heels. "That letter says the thread's for a rite. So somebody puts this on, and then they do whatever it is they do."

"And then what happens to the person in it?"

He takes a while to answer. "Anneth only made the thread, and they had her killed," he says. "I don't think they'd let the one who wore it go home."

You both look at the paper on the floor.

"She sat there at night making that," you say. "With the children asleep in the next room."

"She can't have known. She'd never have finished it." He pulls the spectacles off and rubs his eyes. "I told you the first day that it was binding work. I thought I was talking about rope."

=== Look at the ticks on the card…
-> card_ticks

# card_ticks
"She didn't tick the last one," you say.

Simeon gets up. He unlocks the bottom drawer, takes out the grey spool that Lyra found under the floorboards, and holds it next to the strip of paper. "That's the collar," he says. "There's about enough here. She spun it, and she never handed it over."

"She hid it under the floor instead. She must have been frightened of them by then."

"So that's what Grell was after, when he emptied her workbox." He puts the spool down next to the card. "They've got the thread for everything else. They haven't got this. And that letter says they've run out of what it's made from."

You read the bottom of the card again. "'Then the same again,'" you say. "They want more than one."

"Yes," says Simeon. "I saw that."
-> card_menu

# card_menu
- once: "Then burn it." -> card_burn
- once: "What if they come here looking for it?" -> card_friend
- once: "Have they done this before?" -> card_before
- "So what do we do now?" -> card_end

# card_burn
"Then burn it," you say. "Put it in the stove, right now, and they can't have it."

"I thought about that." He looks at the spool. "It's the only thing of theirs I've got that isn't paper. If I'm ever going to prove what they were doing, I'll need it."

"You won't prove much if it gets you killed."

"If they get through that door, it goes in the fire," says Simeon. "I promise."
-> card_menu

# card_friend
"What if they come here looking for it?" you ask him. "They've been here once already."

"Somebody's watching the shop for me. I promised I wouldn't say who." He thinks about it. "I'll tell them about this tonight. They ought to know what they're guarding."
-> card_menu

# card_before
"Have they done this before?" you ask.

"Angel's seen cloth made out of this. Twice in five years, she told me, and both times it was going to some old family up on the Avenue." He looks down at the paper sleeves. "She never asked what it was for. She thought it was ugly."

"So that could be two people already."

"It could. Don't tell her yet. Let me be sure first."
-> card_menu

# card_end
"So what do we do now?" you say. "You've got a letter, a card, a spool of thread, and a robe made of paper."

"And I don't know who it's for, or where they'd do it." He nods at his copy of the amulet. "Anneth's thread is a copy of something old. The amulet isn't a copy. If anybody ever wrote down what this was for, I think it's behind that door of yours."

"Then I'll go and look."

"Be careful down there." He picks the paper up off the floor, one piece at a time, and folds it small. Then he locks it in the drawer with the spool. "What are you going to tell Lyra?"

"She said she didn't want to know."

"Then it was for curtains," says Simeon.

// Sets: the card is delivered. Three Crowns closes in the quest log.
- Play it again. -> start

```
