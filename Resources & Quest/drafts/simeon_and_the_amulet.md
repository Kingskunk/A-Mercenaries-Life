# Simeon and the Amulet · Playable Draft (2026-12-14, built the same day in `port_valen/simeon_penn.txt`)

Play this from the Story Boards server (`/draft#file=drafts/simeon_and_the_amulet.md`). It is the first two cards of the designer's board "Getting the Amlet to unlock the door in the deep Ashstone barrow": the amulet comes back with Severin's papers, and Simeon decides to go home. It stops when the player leaves the cellar.

## Where it goes

- It follows straight on from the papers scene (`alderford/rennick.txt`, `rn_lyra_grell`), after Lyra's last line. It plays before Three Crowns.
- The player always has the amulet by then: it comes off Severin's body in the same search as the ring (`ab_sev_loot`), and Lyra's report needs the ring.
- The player leaves with the amulet. Nothing is handed over but the letter case, as now.
- Time: about 30 minutes. No check, no coin, no fight.

## Choices made here, for the designer to change

- **Simeon knows five small spells** and reads each one out of a book. Nothing built says he can or can't cast.
- **Identify** (D&D) tells him it opens a door, and that something else in it is too faint to make out.
- **Amanuensis** (D&D 3.5 cantrip, never named on the page) copies the writing, gaps and all.
- **A player who knows Identify** can cast it himself, with the same result (`known_identify`).
- **The friend who looks after the shop** has no name and no description.
- **The age and the Via Secunda are held back** for the Ritual scene. Here he only says the amulet is the real old work, where the spool was new work done an old way.
- **Why Simeon cares about Grell:** Grell emptied her workbox, and Simeon wants to know what was in it. That sets up the card of lengths, if it replaces the storage ticket.

## What changed with it

- `three_crowns.txt`: Simeon is no longer in the cellar afterwards. `tc_others_simeon` (the ticket, the walk home) goes, and its cobbler and repair pages become the first visit to his shop.
- `three_crowns.txt`, court ending: Simeon swears to Severin's accounts. He takes them home in the case, and the letter stays in Angel's drawer. Still fits.
- Lantern Lane: a button for the shop, by day, from the day after this scene.
- The amulet's item text: "nearly worn flat", so it matches.
- Quest log, Simeon's lorebook entry, Lyra's roleplay knowledge.

```play
let name = Rowan

# start
[b]SIMEON AND THE AMULET · PLAY DRAFT[/b]

Pick how much of the barrow you have seen. The side panel switches each thing on its own.

- You only got as far as Severin -> start_plain
- You read the shrine, saw the shut doors, and know Identify -> start_full

# start_plain
unset stolen
unset shrine
unset crypt
unset identify
-> am_open

# start_full
set stolen
set shrine
set crypt
set identify
-> am_open

# am_open
// The first two paragraphs are already in the game.
"Take the whole case," you tell him. "You'll get more out of it than I will."

Lyra stands up, eyes on Angel. "Find Grell. That's what I care about." She turns to you. "Thank you. I mean that. Let Simeon chase his cult. When Angel has Grell's address, I'm going after him."

// New from here.
She goes up to the shop with Angel, and you can hear them through the ceiling, arguing about who to ask first. You sit down across from Simeon and put the amulet next to the lamp.

"There's this, too," you say. "Severin was wearing it when he died."

? stolen: "He had his crew steal it from a storeroom in Timbermouth," you add. "He wanted it badly."

Simeon picks it up, and puts it down again quickly. "That's cold."

"It never warms up. I've tried."

He wraps his sleeve round his fingers and has another go. He turns it under the lamp for a long time, tilting it one way and then the other.

"There's writing all the way round, in rings," he says. "It's nearly worn flat. Lyra's spool was new work, made an old way. This is the real thing. Somebody cut this when they still spoke the language."

"Can you read it?"

"Not a word. There isn't enough left." He reaches under the table for his satchel. "But I might be able to find out what it's for."

=== See what he's got in the satchel…
-> am_book

# am_book
He takes out a thin book with a broken spine, and a tin. Inside the tin there's a brown feather and a pearl about the size of a pea.

"You can do magic?" you ask him.

"I know five spells, and I have to read every one of them out of this." He licks his thumb and turns the pages. "When that mage came for me, I'd have burnt to death looking for the right page."

"You never tried this on the thread."

"There's no spell on the thread. It would have told me it was string." He sets the pearl in the middle of the amulet. "Don't mention the pearl to Angel. She'll ask me what I paid for it."

- "I won't say a word. Go on." -> am_cast_simeon
- if identify: "I know that one. Let me do it." [Spell: Identify] -> am_cast_you

# am_cast_simeon
It takes him ten minutes. He reads out loud with one finger under the line, loses his place, swears, and goes back to the top of the page. The second time through, the pearl starts to glow, very faintly, and he shuts his eyes.

"It opens something," he says. "A door. Just the one, and it won't open for anybody who hasn't got this."

"That's what Severin was after, then."

"That's the easy part, though. There's something else in here, and I can't make it out. It's too weak." He opens his eyes, and the glow goes out of the pearl. "Whatever it is, it's been fading for a very long time. I think that's why it's cold."

"Is it dangerous?"

"I don't know," says Simeon. "I wouldn't sleep in it."
-> am_door

# am_cast_you
Simeon slides the tin across to you, and the book after it. You leave the book shut. You lay your hand over the pearl and say the words slowly, the long way, and ten minutes go by before it starts to glow under your fingers.

Then you know what the amulet does. It opens a door, one door, and that door won't open for anybody who hasn't got it. There's something else in there too, and it's so faint that it slips away every time you reach for it.

You tell Simeon. He writes it all down.

"Fading," he says. "That might be why it's cold." He looks at the book, and then at you. "You did that from memory?"

"You should see me when I've had some sleep."

"I'd lose my place," says Simeon.
-> am_door

# am_door
? crypt: "I think I've seen the door," you tell him. "There's a crypt at the bottom of that place with a big pair of doors at the far end. They were shut."

? not crypt: "If there's a door like that down there, I haven't found it yet," you tell him.

"Then you'll need this more than I do." He picks the amulet up by its cord and holds it out to you.

"Don't you want to study it?"

"I only want the writing." He finds a clean sheet of paper, lays it flat beside the amulet, and turns to the last page of the book. This one is short. He's hardly finished saying it when black marks start to come up on the paper, one ring at a time, until the whole face of the amulet is there. Wherever the metal is worn smooth, there's a gap.

"That's a good trick," you say.

"It's the best one I know. I copied cargo lists by hand for nine years before somebody taught it to me."

You hang on to the amulet, and Simeon pulls the lamp closer to his copy.

=== Look at the copy with him…
-> am_ask

# am_ask
"This is still mostly holes," he says. "I need to see the same writing somewhere it hasn't been rubbed away. On a wall, or over a door. If I've got the whole letters, I can fill in the rest."

? shrine: "There's a shrine down there to a god called Azhmerel," you tell him. "The Keeper of the Unrotted. One of the old emperors had his face cut off the wall."

? shrine: He gets you to say it twice, and writes it along the top of the sheet. "I've never heard of him. But an emperor doesn't go round cutting the face off a god unless he's afraid of the people praying to it."

? shrine: "There's writing all round him, and I could read that," you say. "But the letters are square. They're nothing like these."

? shrine: Simeon looks down at his copy. "Two kinds of writing in one hill," he says, and he writes that down too. "I don't know if it's the same people. But somebody was praying down there, and somebody made this, and I'd like to know if they ever met."

? not shrine: "I'll look out for it when I go back down," you tell him.

"Copy down anything you find. It doesn't have to be neat." He blows on the ink, though it's dry already. "And then come and show me at the shop. I'm going home."
-> am_menu

# am_menu
- once: "Are you sure? They tried to burn that shop down with you in it." -> am_safe
- once: "Whoever wrote that letter isn't dead." -> am_letter
- once: "What does Angel say about it?" -> am_angel
- "All right. What do you need me to do first?" -> am_leave

# am_safe
"Are you sure?" you ask. "They tried to burn that shop down with you in it."

"Severin sent them, and now he's dead. I was only waiting to hear that." He rubs his arm where they cut him. "And I've asked somebody for a favor. The shop's going to be looked after."

"Who by?"

"A friend. I promised I wouldn't say who."

"That isn't much of an answer, Simeon."

"I know," he says. "I'd trust them with my life, though. I am doing."
-> am_menu

# am_letter
"Whoever wrote that letter isn't dead," you remind him. "They might still want to know what you've found out."

"They might. So the letter's staying here." He taps the book. "I'll make a copy of that too, and Angel can have the real one. She's got a drawer full of bills that nobody ever opens."

"And if somebody breaks in anyway?"

"Then they can have the spoons."
-> am_menu

# am_angel
"What does Angel say about it?" you ask. "She's got used to having you down here."

"She said it was about time, because I snore." He lowers his voice. "Then she sent somebody to mend my window, and she won't tell me what it cost."

"I'd leave that alone, if I were you."

"I'm going to," says Simeon.
-> am_menu

# am_leave
"All right," you say. "What do you need me to do first?"

"Get through that door, if you can. And help Lyra find Grell."

"She'd do that without me. She doesn't care about your cult."

"She doesn't have to. Grell emptied Anneth's workbox the night he killed her." He glances up at the ceiling and drops his voice. "I'd like to know what was in it. They went to a lot of trouble over some thread."

"I'll look for it," you tell him. "I'll see you at the shop."

"Any time from tomorrow. Mind the floor when you come in. I don't suppose anybody's scrubbed it."

// Sets: the amulet has been identified and copied. Simeon is home from the next day.
- Go back upstairs to The Open Hand. -> am_after

# am_after
// Not part of the scene. What opens from here:
The barrow's way down, with the amulet. Three Crowns, three days later. Simeon's shop off Lantern Lane, from the next day.

- Play it again. -> start
```
