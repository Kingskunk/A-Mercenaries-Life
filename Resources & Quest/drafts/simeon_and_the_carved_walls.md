# Simeon and the Carved Walls · Playable Draft (2026-12-14, built the same day in `port_valen/simeon_penn.txt`)

Play this from the Story Boards server (`/draft#file=drafts/simeon_and_the_carved_walls.md`). The player has been in the Carved Hall (`dab_r3`), and he tells Simeon what is on the walls. It stops before the last mural, which is the one that shows what the cult is planning and what Severin was after.

## The four ways it can play

- **Cellar, walls read** (`cw_open`): the player read the walls before he ever showed Simeon the amulet. Simeon never casts Identify. The scene then joins the built one at "I'm going home."
- **Cellar, pictures only** (`cs_open`): Identify plays as it does now, and the pictures come up straight after it.
- **Shop, walls read** (`sr_open`): a new button, "Tell him about the carved walls." [~30 min]
- **Shop, pictures only** (`ss_open`): the same button. Simeon sends him back with the right spell. Once he has read them, a second button, "Tell him what the writing says." (`sa_open`) [~30 min]

No check, no coin, no fight.

## Lines in the built scenes that change

- **The cellar** (`sp_amulet_door`): Simeon no longer says that with whole letters "I can fill in the rest". Nobody can read it, himself included, and he names the spell that could (`cf_line`). Every player sees this one, so he learns early that he needs Comprehend Languages.
- **The first visit to the shop** (`sp_first_bench`): a version for a player who has already told him the name (`bench_line`).

## Choices made here, for the designer to change

- **Simeon has never heard of the Via Secunda**, and can't say when they lived or what became of them. The end of the order and the age of the amulet stay with him for the Ritual scene.
- **The Court may only have half of it.** Simeon thinks they found out how the thread is made and never read the rules. It's a guess, and he says so.
- **Severin didn't need the amulet for bone and gum.** Both are on the near side of the first door. So he wanted something past the last one, and he never got there. Nobody guesses what it is. The line about the gum has a version for a player who never found the mushroom cave.
- **The living person in the robe** is the part that doesn't fit: you don't need somebody alive to raise the dead. That question is left open for the last mural.
- **The six linen robes** in the Gallery chest come up if the player opened it. Simeon points out that the wall says one thing and the chest might say another.
- **The shrine question** (`w_god`) needs the shrine's lettering read (`ab_shrine_read`), since that's where the player learns an emperor had the face cut off.
- **One emperor rewards them, and a later one cuts the face off their god.** Simeon wants to know what happened in between.

## Still to come, not in here

- The last mural, and his answer to it.
- The Ritual scene. It waits for that mural, and it needs a version for a player who already knows the name.

```play
let name = Rowan

# start
[b]SIMEON AND THE CARVED WALLS · PLAY DRAFT[/b]

Pick which way you get there. The side panel switches each thing on its own.

- The cellar, and you've read the walls -> start_cr
- The cellar, and you've only seen the pictures -> start_cs
- The shop, you've read the walls, and you've seen everything else -> start_sr
- The shop, and you've only seen the pictures -> start_ss
- The two lines that change in the built scenes -> start_lines

# start_cr
set cellar
set read
unset card
unset copied
unset scroll
set shrine
set gum
set robes
set door
-> cw_open

# start_cs
set cellar
unset read
unset card
unset copied
unset scroll
unset shrine
unset gum
unset robes
unset door
-> cs_open

# start_sr
unset cellar
set read
set card
set copied
unset scroll
set shrine
set gum
set robes
set door
-> sr_open

# start_ss
unset cellar
unset read
set card
set copied
unset scroll
set shrine
set gum
set robes
unset door
-> ss_open

# start_lines
-> cf_line

# cw_open
// The cellar, straight after Lyra goes upstairs with Angel. Built down to "Somebody cut this when they still spoke the language."
"There's writing all the way round, in rings," says Simeon, with his sleeve wrapped round his fingers. "It's nearly worn flat. Lyra's spool was new work, made an old way. This is the real thing. Somebody cut this when they still spoke the language."

// New from here.
"They called themselves the Via Secunda," you say.

He looks up. "Who did?"

"The people who made that. There's a hall under the barrow with the same writing all over the walls, and I read it."

"Nobody can read this."

"I had a spell for it."

Simeon puts the amulet down. Then he moves the lamp, finds a clean sheet of paper, and sharpens a pencil that didn't need it. "Go on," he says. "Start at the door, and don't leave anything out."
-> w_story

# cs_open
// The cellar. Identify has just played as it does now, and Simeon has made his copy of the amulet.
"This is still mostly holes," says Simeon. "I need to see the same writing somewhere it hasn't been rubbed away. On a wall, or over a door."

// New from here.
"I know a wall," you tell him. "There's a hall down there with this all over it, and you can see every line. I couldn't read it, but there were pictures."

He reaches for another sheet of paper without taking his eyes off you. "What sort of pictures? Start at the door."
-> w_story

# sr_open
// The button: "Tell him about the carved walls." [~30 min]
"I found your writing," you tell Simeon. "Two whole walls of it, as sharp as the day it was cut."

He puts down what he's doing. "Did you copy any?"

? copied: "Two rows." You hand him the sheet. "But I can do better than that. I read it."

? not copied: "I did better than that," you say. "I read it."

Simeon gets up and locks the shop door, both locks. He comes back with a clean sheet of paper and a pencil. "Start at the beginning," he says, "and don't leave anything out."
-> w_story

# ss_open
// The same button.
"I found your writing," you tell Simeon. "Two whole walls of it, as sharp as the day it was cut. I can't read a word, but there are pictures."

He puts down what he's doing, and he gets up and locks the shop door, both locks. "What sort of pictures?" he says. "Start at the beginning."
-> w_story

# w_story
So you go through it one picture at a time: the city with its walls down, the dead soldiers climbing in over the rubble, and the man in the horned crown on his hill with his arms in the air. Then two more cities, and the emperor's army running away. Simeon writes as fast as he can.

"A whole army of them," he says. "What stopped him?"

"More of the same. Some people in hooded robes turned up with dead soldiers of their own, and they dragged him down and killed him."

"Necromancers."

"All of them, as far as I could tell."

He stops writing for a moment. "I'd have thought somebody would mention that. You'd think there'd be a statue."

=== Show him where the amulet comes in…
-> w_badge

# w_badge
? cellar: You tap the amulet.

? not cellar: You get the amulet out and put it on the bench.

"In the last picture, the emperor's thanking them. He hangs one of these on the woman at the front. Nobody else has got one. And it opens their doors. I couldn't have got in there without it."

"So it belonged to whoever was in charge." Simeon turns it over with the end of his pencil. "I suppose you would want the doors to open for her."

? cellar and read: He looks at his satchel, a bit sadly. "I've got a spell in there that tells you what a thing's for. I was going to surprise you with it."

? cellar and read: "You've saved yourself the trouble."

? cellar and read: "I've saved myself a headache," says Simeon, and he cheers up. "It takes me ten minutes, and I always lose my place."

? not cellar: "The spell never told us any of that," you say.

? not cellar: "It told us there was a door." He sighs. "I should have left my pearl in the tin and waited for you to look at the wall."

"What did they do after that?" he asks.

"They hunted people. The whole of the other wall is them breaking in on one necromancer after another, killing them, and putting the dead back in the ground. They used dead soldiers to do it, half the time, and then they buried those as well."

"So they did it themselves, and they killed anybody else who did."

"That's about it. I still don't know if I'd have wanted to meet them."
-> w_split

# w_split
// The two branches: the walls read, or only the pictures.
- if read: Tell him what the writing says. -> w_name
- if not read: Tell him about the writing. -> w_spell

# w_spell
"I think the rest is in the writing," you say. "The pictures only get you so far."

? copied: You give him the rows you copied. He lays them next to his own sheet and goes along both with the pencil. He fills in a gap, and then another one. "That's the same," he says. "So's that. They've put the same words on the amulet as they put on the wall."

? copied: "What does it say?"

? copied: "I've no idea," says Simeon. He looks delighted.

"You need a spell for it. Comprehend Languages," he tells you. "It isn't one of my five. And you'd have to use it down there, standing in front of the wall."

? not scroll: "Where would I get hold of that?"

? not scroll: "Try the Ink & Lamp, up on the Upper Wharves. Saye sells scrolls, when he's got any. And look around while you're down there. If people worked in that place, they had to read it too."

? scroll: "I've got that one with me now," you say.

? scroll: He looks at you over his spectacles. "Then what are you doing here?"

"I'll go back and read it," you tell him.

"Read all of it. I want the dull parts as well."

// Sets: he has been told about the pictures (sp_walls_told "seen").
// In the cellar, the built scene goes on from here: "And then come and show me at the shop. I'm going home."

- if not cellar: Go back down, read it, and come back. -> sa_go
- Play it again. -> start

# sa_go
set read
-> sa_open

# sa_open
// A second button, once the walls have been read: "Tell him what the writing says." [~30 min]
"I went back down," you tell Simeon. "I can read you the wall now."

He already has his notes from last time out on the bench, with a space left under every picture.
-> w_name

# w_name
? not cellar: "They called themselves the Via Secunda," you say. "The Second Road."

? not cellar: Simeon writes it across the top of the page and underlines it. "I've read old papers all my life," he says, "and I've never once seen that name."

"The one in the horned crown took nineteen cities in two years," you tell him. "Everybody who died in them got up again and fought for him. It won't say who he was, though. Nobody's ever supposed to write his name down."

"Well, that's very helpful of them."

"And they had rules. You could only raise somebody who'd agreed to it while they were alive. You couldn't hurt the living to do it. And when you'd finished, they went back in the ground."

He writes those down one under the other, and he numbers them. "What if somebody broke one?"

"Then they came for you. It didn't matter if you were one of their own."

"I've worked for the customs house," says Simeon. "They could have done with that."

=== Watch him read it all back…
-> w_letter

# w_letter
He pulls the letter to Severin over and lays it beside his notes. "'There must be bone and gum for the thread, and thread enough for the rite,'" he reads. "That sounds like their kind of work. Or it's somebody who wants it to be."

"They weren't allowed to hurt anybody. Anneth's dead, and all she did was spin."

"I know." He looks from the letter to the three rules and back again. "I think somebody's found a piece of this. A page out of a book, perhaps, that tells you how to make the thread. I don't think they've ever seen that wall of yours."

"Would it have stopped them?"

"No," says Simeon. "But I'm only guessing. I'd like them to be fools. It would make me feel better."

? card: "And then there's that robe," you say. "If you're raising a dead man, what do you need a live one for?"

? card: "You don't. You'd only need the dead man." He taps the pencil against his teeth. "So it isn't that. It's something else, and somebody has to be alive for it, and I don't know what it is."

? robes: "I found some robes down there," you tell him. "Six of them, folded up in a chest. They were only plain linen. Nobody had ever worn them."

? robes: "What size?"

? robes: "All different sizes."

? robes: He writes that down more slowly than the rest. "The wall says they never hurt the living," you say.

? robes: "That's what they put on the wall," says Simeon.

=== Tell him how the hall ends…
-> w_door

# w_door
"Was there anything about a rite?" he asks you.

"Nothing. There's a piece of wall right at the end that they left bare, and then there's a stone door."

? door: "It wanted the amulet as well," you add. "It's open now. There's a stair behind it."

? not door: "It's got a hollow in it for the amulet, like the first one," you add. "I haven't tried it yet."

"That's two doors with the same lock." Simeon reads the letter again, with his finger under the line. "Bone and gum. That's all they asked him for. Where did you find the bone?"

"All over the place. There are skeletons from one end of that barrow to the other."

"And the gum?"

? gum: "There's mushrooms that weep it, down by a stream." You can see where he's going. "You don't need an amulet to get to either of them."

? not gum: "I haven't come across any yet." You can see where he's going. "But I never needed the amulet to find bones."

"So Severin could have filled a sack and gone home." He puts the pencil down. "He had no use for the amulet. Not for what's in this letter."

"Then there's something else down there, and he wanted it."

"And he never got to it," says Simeon.
-> w_menu

# w_menu
- once: "Do you think they were good people?" -> w_good
- once: "Could there be any of them left?" -> w_left
- once if shrine: "I've seen their god somewhere else." -> w_god
- "So what do you need now?" -> w_end

# w_good
"Do you think they were good people?" you ask him. "I can't make up my mind."

"They stopped a man who was killing whole cities." He thinks about it. "And then they spent the rest of their lives breaking into cellars and killing whoever was there. I expect they'd have told you it was the same job."

"You don't sound so sure."

"I'd like to hear it from somebody in one of the cellars," says Simeon.
-> w_menu

# w_left
"Could there be any of them left?" you ask.

"I don't know. I couldn't even tell you when they lived." He looks at the name at the top of the page. "But there were enough of them to carve out half a hill. They must have bought lamp oil. They must have paid somebody to cut the stone."

"You think there's a bill somewhere."

"There's always a bill somewhere," he says. "I'll start looking."
-> w_menu

# w_god
"I've seen their god somewhere else," you tell him. "He's called Azhmerel. There's a shrine to him nearer the top of the barrow, and somebody's cut his face off. One of the old emperors did that."

"Has he got a face on your wall?"

"He looks like somebody's grandfather. A tired one."

Simeon draws a line between two of his notes. "So one emperor hangs a medal on them, and another one takes a chisel to their god. I'd like to know what happened in between."
-> w_menu

# w_end
"So what do you need now?" you ask him.

"The rest of it." He turns the page round so that you can see how much of it is empty. "They've told you who they were. They haven't said what the thread's for, or what's behind those doors. If I knew that, I'd know what these people are trying to do."

"They left that last bit of wall bare. They might have put the rest somewhere else."

"Then find it. And take that spell down with you again." He hesitates. "If you find whatever it was that Severin wanted, bring it to me. Don't leave it down there."

"You think they'll send somebody else for it?"

"They had Anneth killed over some thread," says Simeon. "I don't think they'll give up because Severin's dead."

- if not cellar: Back to the shop's menu. -> w_after
- if cellar: "Do you want to hang on to the amulet, then?" -> cw_copy

# cw_copy
// This takes the place of the same exchange in the built scene.
"Do you want to hang on to the amulet, then?"

"No. You'll need it more than I do." He picks it up by its cord and holds it out to you. "I only want the writing."

He lays a clean sheet of paper where it was, and turns to the last page of a thin book with a broken spine. He reads a few words out loud, and black marks start to come up on the paper, one ring at a time, until the whole face of the amulet is there. Wherever the metal is worn smooth, there's a gap.

"That's a good trick," you say.

"It's the best one I know. I copied cargo lists by hand for nine years before somebody taught it to me." He blows on the ink, though it's dry already. "Come and see me at the shop when you've been back down. I'm going home."

// The built scene goes on from here, with "Are you sure? They tried to burn that shop down with you in it." One later line changes.
=== Skip to the line that changes…
"What do you need me to do first?" you ask.

"Find the rest of that wall, if there is any. And help Lyra find Grell."
-> w_after

# w_after
// Sets: he has been told what the writing says (sp_walls_told "read").
- Play it again. -> start

# cf_line
// The cellar, sp_amulet_door. Everybody who hasn't seen the walls yet gets this.
"This is still mostly holes," he says. "I need to see the same writing somewhere it hasn't been rubbed away. On a wall, or over a door."

// This is the change.
"And then you could read it?"

"No. I don't know anybody who could. Nobody's spoken it for longer than I can guess." He pushes his spectacles up his nose. "There's a spell for that, Comprehend Languages. It isn't one of my five. But it can't read what isn't there, and most of this isn't there."

"So I find you a wall, and somebody to cast the spell."

"Or a scroll. If you can't manage either, copy it down. It doesn't have to be neat."

=== The other line that changes…
-> bench_line

# bench_line
// The first visit to the shop, sp_first_bench, when he already knows the name.
"I've been through every book in the place," he says. "There's no Via Secunda in any of them."

"Maybe you've got the wrong books."

"I've got eleven boxes in the back that I haven't opened yet." He pushes his spectacles up his nose. "And I still need the rest of that wall."

"I'll find it for you. Get some sleep in the meantime."

- Play it again. -> start
```
