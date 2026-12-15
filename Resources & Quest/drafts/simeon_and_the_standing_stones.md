# Simeon and the Standing Stones · Playable Draft (2026-12-15, built the same day in `port_valen/simeon_penn.txt`, `sp_stones`)

Play this from the Story Boards server (`/draft#file=drafts/simeon_and_the_standing_stones.md`). The player has been through Room 5 of the Deep Ashstone Barrow (`dab_r5`), has taken Capture Soul from the standing stones, and tells Simeon. He's the only person who ever hears about the spell or the gems.

## Where it plays

- **His shop**, one new button once the stones are done (`dab_r5_stones`): "Tell him about the standing stones, and what they did to you." [~30 min]
- No check, no coin, no fight, and no item changes hands.

## The switches

- **walls:** he's already heard about the Carved Hall (`sp_walls_told = "read"`). Without it he hasn't, so he has no notes to go back to, and the talk about the robe is shorter.
- **gem:** the player took the filled gem off the stand (`dab_r5_gem`).
- **chest:** the player opened the chest and has the empty gems (`dab_r5_chest`).
- **card:** he's seen Anneth's card (`sp_card_shown`), so he knows about the robe already.
- **robes:** the player found the six linen robes (`dab_r7_chest`).

## Choices made here, for the designer to change

- **Simeon won't take the gems.** He said "bring it to me", but once he hears what they are, he won't have them in a shop that's already been broken into once. He says the player is the only one who can fill them, so they're safest with him.
- **The robe is answered.** The walls scene left open why a ritual would need somebody alive. The stones answer it: the robe was for the person whose soul was being taken as they died. Simeon works this out, and he says the Court has only the old, clumsy way, the thread and the bone, which is why they needed Anneth.
- **What the souls are for stays open.** Simeon says the gems hold power, and a ritual could be fed with it, but he doesn't know which ritual. That's left for the Ritual scene.
- **He asks the player to tell nobody**, Lyra included. That's what keeps it to Simeon.
- **Nobody says whose soul is in the filled gem**, and Simeon only says it's old.
- **No line hints at anything to do with Ulrich.**

```play
let name = Rowan

# start
[b]SIMEON AND THE STANDING STONES · PLAY DRAFT[/b]

Pick what the player has done before this. The side panel switches each thing on its own.

- Everything: the walls told, the gem and the chest taken, the card shown, the robes found -> start_all
- The walls told, but the gem left on its stand and the chest never opened -> start_bare
- Straight from the barrow: he's never heard about the walls, and hasn't seen the card -> start_new

# start_all
set walls
set gem
set chest
set card
set robes
-> s_open

# start_bare
set walls
unset gem
unset chest
unset card
unset robes
-> s_open

# start_new
unset walls
set gem
set chest
unset card
unset robes
-> s_open

# s_open
// The button: "Tell him about the standing stones, and what they did to you." [~30 min]
? walls: "I went back down," you tell Simeon. "Past that second door, all the way to the bottom. I think I found what Severin wanted."

? walls: He's on his feet before you've finished. He locks the shop door, both locks, and then he gets his notes out of the drawer and finds the empty page at the back.

? not walls: "There's a barrow out past the city wall, the Ashstone," you tell Simeon. "I went all the way to the bottom of it. Something happened to me down there, and I don't know who else I could tell."

? not walls: He looks at you for a moment. Then he gets up and locks the shop door, both locks, and pulls a chair out for you. "Sit down," he says. "Start at the top."

You start with the cave at the bottom, with the two waterfalls and the bridge up to the island. Then the slab, and the dead man in rusted mail who climbed out of it, and the two skeletons he called up out of the air.

"Out of the air," says Simeon.

"Through holes in it. Grey at the edges and purple in the middle."

He writes that down and draws a box round it.
-> s_stones

# s_stones
"Then there were the stones," you say. "There's a half circle of them behind the slab, with writing all over them. When I walked up to them, they started whispering."

"What did they say?"

"I couldn't make out a word. There were too many voices. Then the writing lit up, and all the light came off it and into me."

Simeon has stopped writing. "Into you."

"I remembered things. Not like reading. Like they'd happened to me." You try to find a way to put it. "I remember learning a spell, and getting it wrong, and doing it again for hundreds of years. And now I can do it. I don't need a book or the words or anything in my hands. It's just there, like making a fist."

"What spell?"

"It takes hold of somebody's soul. If they die while I've got hold of it, it goes into a stone."
-> s_extreme

# s_extreme
For a long moment Simeon doesn't say anything at all. He takes his spectacles off and cleans them on his shirt, and he puts them back on.

"Do you know how rare that is?" he says. "People spend their whole lives on one spell. They study for it, and they practise, and most of them never get it right. Nobody gets one handed to them whole."

"I'd worked that out."

"There are old stories about the imperial families. A child who could do something nobody had taught them." He shakes his head. "Outside those families, I could count the people I believe on one hand, and I'd have fingers left over. And you got it from a wall."

"From some stones. And I didn't ask for it."

"No. I don't suppose anybody asks for that." He looks at you as if he's checking you're still the same person. "How do you feel?"

"The same. That's the strange part."
-> s_gems

# s_gems
? gem: "There's more," you say, and you put the glowing stone on the bench between you. The blue light turns slowly inside it.

? gem: Simeon leans in until his nose is nearly on it, but he doesn't touch it. "There's somebody in there."

? gem: "It was on a stand by the stones. Whoever it is, they've been in there a long time. Nobody's been down there for a thousand years."

? not gem: "There was a stone on a stand by the slab," you say. "Clear, the size of an egg, with a blue light turning inside it. I didn't take it. I wasn't sure I wanted to carry it."

? not gem: "That was the right thing to be unsure about," says Simeon.

? chest: You set the two empty ones down next to it. "And these were in a chest by the slab. They're the same, only there's nothing in them yet."

? chest: "Yet," says Simeon.

? not chest: "There was a chest by the slab as well. I never opened it."
-> s_severin

# s_severin
He looks at the @{gem gem|bench} for a long time, and then at his notes.

"So that's it," he says. "That's what Severin wanted. The stones, so he could learn it, and the gems, to put the souls in. Not bone. Not gum. He wanted to know how to do it properly."

"Properly?"

? walls: "Your wall said they never hurt the living. But you've just told me how the spell started." He turns back through his notes to the letter. "Bone ground to powder, and a man dying in a robe sewn with that thread. That's the old way, the clumsy way. That's what the thread's for."

? not walls: "You said it started with ground bone, and somebody dying in a robe sewn with thread." He finds his copy of the letter to Severin and lays it out. 'There must be bone and gum for the thread, and thread enough for the rite.' That's the old way, the clumsy way. That's what the thread's for."

? card: "The robe on Anneth's card," you say.

? card: "Yes." Simeon's voice has gone quiet. "Somebody has to be alive in it, because somebody has to die in it. That's the part that didn't fit."

? robes: "Six of them, folded in a chest," you say. "All different sizes."

? robes: "Six people," says Simeon, and he doesn't write it down.

"So they've got the old way already," you say. "Why go down there?"

"Because the old way's no good. You need a robe for every soul, and you need somebody to spin the thread, and they had Anneth killed over that." He looks up at you. "What you've got, you don't need any of it. You only have to want it."
-> s_menu

# s_menu
// The questions, each asked once.
- if not asked_for: "What do they want the souls for?" -> q_for
- if not asked_wrong: "Is it wrong, me having this?" -> q_wrong
- if not asked_lyra: "Should we tell Lyra?" -> q_lyra
- "What should I do with the gems?" -> s_end

# q_for
set asked_for
"What do they want the souls for?" you ask him.

"I don't know." He picks his pencil up and puts it down again. "There's power in them. There must be, or nobody would go to this much trouble. If you wanted to do something very big, and you needed more than you had, I think you'd fill a lot of those stones."

"Something big, like what?"

"I don't know that either. But they're doing it here, in this city. And there are a lot of people in this city."
-> s_menu

# q_wrong
set asked_wrong
"Is it wrong, me having this?" you ask. "I keep thinking it ought to feel worse than it does."

Simeon thinks about it properly before he answers. "A knife isn't wrong. It depends who you put it in." He looks at you over his spectacles. "But I'd want to be very sure about who, before I did it with this one. You can't give somebody their soul back."

"I hadn't thought of it like that."

"I'll worry about it for you," says Simeon. "I'm better at worrying."
-> s_menu

# q_lyra
set asked_lyra
"Should we tell Lyra?"

"No." He says it straight away, and then he looks a bit embarrassed by how fast. "I like her. But she's got her own people, and they've got their own people. Every person who knows about this is somebody who can be asked about it." He closes his notes. "Don't tell anybody else, Lyra included. Leave it with me."

"All right."

"And I'll be very careful who I talk to," says Simeon. "Which is nobody."
-> s_menu

# s_end
? gem and walls or chest and walls: "What should I do with the gems?" you ask. "You told me to bring you whatever he was after."

? gem and walls or chest and walls: "I did, didn't I." Simeon looks at them and doesn't move his hands from the bench. "I've changed my mind. Somebody broke into this shop once already. I'm not having those under the counter."

? gem and not walls or chest and not walls: "What should I do with the gems?" you ask. "I don't want to carry them about."

? gem and not walls or chest and not walls: Simeon looks at them and doesn't move his hands from the bench. "Well, I'm not having them. Somebody broke into this shop once already. I'm not putting those under the counter."

? gem and walls or chest and walls: "So I carry them about?"

? gem or chest: "You're the only one who can fill them. They're safest with you." He hesitates. "If you have to use them, use them. Just don't let anybody see you do it."

? not gem and not chest: "Should I go back for the stones in that chest? And the one on the stand?"

? not gem and not chest: Simeon thinks about it. "Better you have them than whoever they send next," he says. "Leave them down there, and they'll only send another man to fetch them."

"And you?"

"I'm going to find out what you do with a great many souls." He turns to a clean page. "It's written down somewhere. It always is."
-> done

# done
[b]END OF DRAFT[/b]

- Start again -> start
```
