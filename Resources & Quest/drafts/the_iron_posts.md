# The Iron Posts · Playable draft

[Play from the beginning](/draft#file=drafts/the_iron_posts.md) · [Outline](../quests/the_iron_posts.md) · [Weald plan](../VERMILION_WEALD_PLAN.md)

## Playing it

Pick the result of each roll and fight. For another run, use **Start again**. Nothing here is in the live game.

- Tick `has_cure` for a healing spell and `has_healing_potion` for a potion. Each gives a way to treat the wounded man with no roll.
- Tick `seen_armor` if the player has already found the Armored Trees on his own. He brings the idea to Sigrun himself.
- The notice needs an Insignia registered with House Karr, like the other jobs on that board. Asta is in the yard from Morning to Dusk.
- Everything from the Stump Line to the camp happens inside the Vermilion Weald dungeon, so the player can leave and come back at any step. The pages use the forest picture until the rooms have their own. Weather and light lines come from the dungeon, so none are written here.
- Following the tracks needs daylight. Waiting for dark can be picked at any hour.
- After a lost trail, the live game rolls one of the forest's own random encounters. The draft shows two dire wolves.
- Heroic Inspiration is still undecided, so nothing pays it here.

**What lasts:** the stakes are in, the camp is a safe place, and the job is paid. How he won Sigrun over and what he told Asta only change the pages they're on.

```play
let name = Rowan
let stand_ins = has_cure, has_healing_potion, seen_armor
let ending_ignores = ip_camp_seen, ip_asked_why, ip_asked_work, ip_looked, ip_stakes, ip_sled, ip_night, ip_cured, ip_leg_failed, ip_talk_failed, ip_found, ip_rested

# start
bg harrock day
[b]◈ HARROCK[/b]

[b]The Iron Posts[/b]

One of the notices on the board is newer than the rest. The writing gets smaller towards the bottom, where somebody was running out of room.

[i]Wanted: someone to put six iron stakes back in the ground at the edge of the Weald, and find out what's taking them. Six silver marks. Ask for Corporal Asta Berg in the yard.[/i]

- Ask for Corporal Berg. -> asta
- Leave the notice where it is. -> leave_notice
- Preview: find the camp in the forest before taking the job. -> early_camp

# leave_notice
bg harrock day
You leave it on the board. Nobody else seems to be in a hurry to take it.

# early_camp
bg vermilion_weald day
[b]◈ THE RUNAWAYS' CAMP[/b]

The trail ends at a fence of sharpened logs, taller than you are. There's wood smoke on the other side of it, and people talking. They stop when you get close.

A woman with a shaved head looks over the top of the gate, and then the point of her spear does.

"We don't want any," she says.

"You don't know what I'm selling."

"I know we don't want it. Go back the way you came."

She stays there, watching, until you do.

# asta
bg harrock day
set met_asta_berg
A Warden points you towards the wagon shed. A human woman is kneeling on the ground beside it, tying a rope around a bundle of iron stakes. She has short red-blond hair and freckles, and there's mud halfway up her boots. She's in her late twenties, if you had to guess.

"Corporal Berg?"

"Asta. Are you here about the notice? Please say you're here about the notice."

"I am. So what happened to the last ones you put in?"

"Gone. I've put them back twice, all six of them, and they've gone again both times. That's eighteen now, and the smith wants to know what I'm doing with them all."

"And what are you telling him?"

"That it's fey. They can't touch iron, it burns them, so they won't cross the line. That's why it's there. And that's why they'd want to get rid of it. That's what Lieutenant Varg says, anyway."

"If it burns them, how are they pulling it out of the ground?"

She stops with the knot half tied.

"I asked him that," she says. "He told me to find out."

-> asta_menu

# asta_menu
bg harrock day
- if !ip_asked_why: Ask why she doesn't go after them herself. -> asta_why
- if !ip_asked_work: Ask if the stakes really stop anything. -> asta_work
- Take the job. [6 Silver Marks] -> take_job
- Tell her you'll think about it. -> think

# asta_why
bg harrock day
set ip_asked_why
"You've been out there twice already," you say. "You must've wanted to go in after them."

"I did want to. I'm not allowed. Our patrols stop at the stumps. Whenever somebody goes in there looking for something, we end up looking for them as well." She pulls the rope tight. "And everything in there knows what a Warden looks like. Nobody in there knows you."

"So I'm a nice surprise."

"I hope so," she says. She means it.

-> asta_menu

# asta_work
bg harrock day
set ip_asked_work
"Does it work? It's a row of stakes. I could step over it."

"You could. They can't. Not fey, and not the things they make, either. A bear would walk straight through." She holds one of the stakes up. It's as long as her arm, and the top end has been flattened by a hammer. "When the line's whole, we have quiet nights. When there's a gap in it, things come through. Little ones, so far, all sticks and thorns. I'd rather not find out what comes after the little ones."

"No. I'd want that gap closed too."

-> asta_menu

# think
bg harrock day
"Let me think about it," you tell her.

"All right. I'll be here. So will they." She pats the stakes, and goes back to her knot.

# take_job
bg harrock day
set ip_job
"Six stakes in the ground, and I find out who's been pulling them up," you say. "I can do that."

"Oh, thank the gods." She gets up and hands you the bundle. It's heavier than it looks, and it already looked heavy. Then she puts a big wooden mallet on top of it. "Go straight down the path to the stumps and you'll see the gaps. Get them in deep. If you can pull one out with your hands, so can they."

"And if I meet whoever it is?"

"Then come and tell me. I'd really like to know."

*(Quest item: a bundle of six iron stakes and a mallet.)*

=== Carry the stakes out to the edge of the forest… -> stumps

# stumps
bg vermilion_weald day
[b]◈ THE STUMP LINE[/b]

Every tree along the edge of the Weald has been cut down, and the stumps are as wide as dining tables. A row of iron stakes runs between them, about as high as your knee. Thirty paces behind it, the forest starts all at once.

You find the gaps where Asta said they'd be, six of them in a row. You put the bundle down and look into the first hole.

Nothing pulled this stake out. Somebody dug it out, with a spade, and piled the dirt neatly to one side. There are boot prints all around it. So much for the fey.

-> stump_menu

# stump_menu
bg vermilion_weald day
- if !ip_stakes: Hammer in the new stakes. [Athletics DC 12] [30 min] -> pass: hammer_good | fail: hammer_bad
- if !ip_looked: Look closer at the prints. [Investigation DC 12] [~5 min] -> pass: prints_good | fail: prints_bad
- Follow the boot prints into the forest. [Survival DC 12] [~1 hr] -> pass: tracks_good | fail: tracks_bad
- Hide among the stumps until dark, and see who comes. -> watch

# hammer_good
bg vermilion_weald day
set ip_stakes
You stand the first stake in its hole, kick the dirt back in around it, and bring the mallet down. It goes in straight. So do the other five. By the end your arms are buzzing, and the line has no gaps in it.

You try to pull one out with your hands. It doesn't even wobble.

-> stump_menu

# hammer_bad
bg vermilion_weald day
set ip_stakes
The first stake goes in crooked. You hit it again to straighten it, and it goes in crooked the other way. After that you find out how hard it is to get one of these things back out, which at least is good news for Asta.

It takes you an hour to do all six. They're in deep, though, and the line has no gaps in it.

*(One hour instead of thirty minutes.)*

-> stump_menu

# prints_good
bg vermilion_weald day
set ip_looked
set ip_sled
You crouch down and take your time over it. There were two of them. One has small feet and a long stride. The other has short, wide boots, and drags the right one a little with every step.

Two long grooves run between the prints, as far apart as the runners of a sled. They're shallow coming out of the trees, and a lot deeper going back in.

*(Advantage on following the tracks.)*

-> stump_menu

# prints_bad
bg vermilion_weald day
set ip_looked
You crouch down and take your time over it. It doesn't help. Asta and her patrols have walked up and down here as well, and there are so many boots on top of other boots that you can't tell who was carrying what.

-> stump_menu

# tracks_good
bg vermilion_weald day
set ip_found
? ip_sled: You know what you're looking for now. Wherever the boot prints fade out on the dry needles, the two grooves carry on without them.
? !ip_sled: The prints fade out as soon as you're under the trees, where the ground is nothing but dry needles. Then you spot two long grooves, side by side. Somebody's been pulling a sled.

The trail takes you past a hollow tree that's big enough to sleep in, and then downhill, through ferns as high as your chest. After an hour you can smell wood smoke.

=== Follow the smell of smoke… -> gate

# tracks_bad
bg vermilion_weald day
set ip_found
The prints fade out as soon as you're under the trees, where the ground is nothing but dry needles. You find them again next to a fallen log. Then you lose them, walk in a wide circle, and find some more next to a fallen log.

It's the same log, and those are your own boots.

You've lost an hour. You've also been making plenty of noise, and somewhere on your left, something growls.

*(The forest's own random encounter. Here: two dire wolves, 22 HP each, gender: none, no boss. Player at 3, wolves at 5 and 6. The player can die, and can run. Cover at 2.)*

=== Turn and face the wolves… -> Win: wolves_won | Lose: dead

# wolves_won
bg vermilion_weald day
The second wolf falls across a pair of long grooves in the dirt, side by side and as straight as cart tracks. Somebody has been pulling a sled through here, and they've been doing it often.

You could have done with seeing that an hour ago. You follow it downhill, through ferns as high as your chest, until you can smell wood smoke.

=== Follow the smell of smoke… -> gate

# dead
You don't get up again.

*(The normal death screen. Start again to try another way.)*

# watch
bg vermilion_weald night
set ip_night
You find a dip in the ground behind one of the stumps, lie down in it, and wait. The light goes. The forest gets louder, and then, all at once, it gets quiet.

Something's moving between the trees, and it isn't wearing boots. Three little shapes come out into the open. They're about as tall as children, and they're made of sticks and thorns.

? ip_stakes: They walk up to the line of stakes and stop. Then they start feeling their way along it, one after the other, looking for the end.
? !ip_stakes: They walk along the line of stakes until they get to the first gap. Then they come through it, one after the other.

Whatever they're looking for, it's on your side of the line.

- Lie still until they're right next to you. [Stealth DC 12] -> pass: blights_surprise | fail: blights_seen
- Climb onto the stump, and make them come up to you. -> blights_stump
- Stand up and meet them in the open. -> blights_open

# blights_surprise
bg vermilion_weald night
You press yourself flat and breathe through your nose. Dry twigs click past on the other side of the stump, close enough to touch.

*(Three twig blights, 7 HP each, AC 14, gender: none, no boss. Player at 3, blights at 4, 4 and 5. Difficult ground at 2. The player acts first, with surprise. At the start of round 2 a thrown spear hits one of them for 1d6+2. The player can die.)*

=== Jump up in the middle of them… -> Win: after_blights | Lose: dead

# blights_seen
bg vermilion_weald night
You press yourself flat, and a dead branch snaps under your elbow. All three of them turn round.

*(Three twig blights, 7 HP each, AC 14, gender: none, no boss. Player at 3, blights at 4, 4 and 5. Difficult ground at 2. The blights act first. At the start of round 2 a thrown spear hits one of them for 1d6+2. The player can die.)*

=== Get up and fight… -> Win: after_blights | Lose: dead

# blights_stump
bg vermilion_weald night
You climb up on the stump. There's enough room up here for a dinner party, and all three guests have just noticed you.

*(Three twig blights, 7 HP each, AC 14, gender: none, no boss. Player at 3 on high ground, blights at 5, 5 and 6. Normal initiative. At the start of round 2 a thrown spear hits one of them for 1d6+2. The player can die.)*

=== Hold the stump… -> Win: after_blights | Lose: dead

# blights_open
bg vermilion_weald night
You get up, and brush the dirt off your knees. They all come at you at once.

*(Three twig blights, 7 HP each, AC 14, gender: none, no boss. Player at 3, blights at 5, 5 and 6. Difficult ground at 2. Normal initiative. At the start of round 2 a thrown spear hits one of them for 1d6+2. The player can die.)*

=== Meet them head on… -> Win: after_blights | Lose: dead

# after_blights
bg vermilion_weald night
The last one comes apart into a pile of kindling. There's a spear sticking out of the ground beside it, and it isn't yours.

Two people are standing at the edge of the trees with a lantern. One is a skinny human woman with a shaved head, and her throwing arm is still stretched out in front of her. The other is a dwarf with a grey beard, leaning on a spade. There's an empty sled behind them.

It's a bad moment to be holding a spade, and he seems to know it.

- Thank the woman for the spear. -> thanks_spear
- Ask the dwarf what the spade's for. -> ask_spade
- Pull the spear out and look at the point. -> look_spear

# thanks_spear
bg vermilion_weald night
"That was a good throw," you call over to her. "Thank you."

"They'd have come for us next," she says. Then she looks at the dwarf. "What? I wasn't going to just stand here."

-> sled_talk

# ask_spade
bg vermilion_weald night
"Nice night for gardening," you call over to him. "What are you planting?"

The dwarf looks down at the spade. He thinks about it for a while.

"Nothing," he says.

-> sled_talk

# look_spear
bg vermilion_weald night
You pull the spear out of the ground and hold it up to the light. The point is a piece of square iron, hammered flat on one end and ground to an edge.

"I've seen iron like this before," you say. "There used to be more of it along here."

The woman holds out her hand for the spear. You give it back to her.

-> sled_talk

# sled_talk
bg vermilion_weald night
"Did the fort send you?" the dwarf asks.

"They're paying me to find out who's been digging up their stakes."

"Well," the woman says, "you've found out."

"I could run for it," the dwarf says, "but I've got a bad leg, and I'm not leaving the sled." He sighs and turns it around. "You'd better come and talk to Sigrun. If I have to explain this to her, I'd rather have you standing there."

"Who's Sigrun?"

"She's in charge," the woman says. "For now."

? !ip_stakes: You pick up your bundle of stakes. The dwarf looks at them, and then at his empty sled.

set sigrun_named

=== Walk into the forest behind the sled… -> gate_night

# gate
bg vermilion_weald day
set sigrun_named
[b]◈ THE RUNAWAYS' CAMP[/b]

The sled tracks go up to a gate and under it. On both sides there's a fence of sharpened logs, taller than you are.

A woman with a shaved head looks over the top, and then the point of her spear does.

"What do you want?"

"I followed a sled here," you say. "I'd like to talk to whoever it belongs to."

"Are you from the fort?"

"They're paying me. I came on my own, and nobody knows I'm here."

You hear how that sounds as soon as you've said it. She looks past you, into the trees, for a good long time. Then she shouts over her shoulder.

"Sigrun! There's a man here about the stakes!"

The gate opens. A dwarf with a grey beard is holding it, and behind him there's a sled with a spade on it. He limps out of your way.

-> camp

# gate_night
bg vermilion_weald night
[b]◈ THE RUNAWAYS' CAMP[/b]

It takes about an hour, and they don't say much on the way. The sled scrapes along between them. At last there's firelight ahead, and a fence of sharpened logs, taller than you are.

"It's us," the woman calls. "We've brought somebody."

Somebody on the other side says a word you wouldn't use in front of your mother, and the gate opens.

-> camp

# camp
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
Inside there's a big fire with a pot hanging over it, and a dozen huts made of bark and old canvas. You count about thirty people, and every one of them has stopped what they were doing to look at you. Next to the gate there's a rack of spears.

A tall human woman gets up from beside the fire. She's somewhere in her forties, with heavy shoulders and short fair hair going grey, and there's an old burn all the way up her left forearm.

"I'm Sigrun," she says. "What do you want?"

"The fort's missing some iron stakes." You nod at the rack. Every spear on it has the same square iron point. "I think I've found them."

"You have. We dig them up, and I hammer them into points."

- Point out that she could've denied it. -> say_deny
- Tell her it's good work. -> say_work
- Tell her how many the fort has lost. -> say_count

# say_deny
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
"You could've told me you didn't know what I was talking about," you say.

"You're standing right next to them."

-> camp_2

# say_work
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
You take one down and run your thumb along the edge. "You've done this before," you say. "That's good work."

"I was a smith. It's bad iron, but it's the only iron there is."

-> camp_2

# say_count
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
"That's eighteen stakes you've had off them," you say. "They've started to notice."

"It took them long enough," she says.

-> camp_2

# camp_2
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
"They're in the ground for a reason," you say. "They stop the fey getting out of the forest."

"They stop them getting to the fort. Nobody put any around us." She isn't angry about it. She sounds like somebody at the end of a long day. "There's a warren full of trolls about an hour from here. They come when they're hungry. What would you use?"

"Do the spears kill them?"

"No. But if there's enough of us on the other end, they go away again."

? !ip_stakes: She looks at the bundle you're carrying. "Are those for us?"

? !ip_stakes: "I'm afraid not."

? !ip_stakes: "I thought I'd ask."

"And the Wardens can't help you," you say.

"Most of us used to be Wardens. I was sentenced to ten years, for owing the Baron money. I did three of them, and then I ran." She shrugs. "They hang people for that. So no, we don't ask the Wardens."

"I see why you need them. I still have to ask you to stop."

"I know you do. I don't know you, and I've got thirty people to look after. The answer's no."

"Fight her for it!" somebody shouts from the other side of the fire. A few people laugh. Sigrun doesn't.

"That's how we pick who's in charge here," she tells you. "They think it's how we should do everything."

-> camp_menu

# camp_menu
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
? !ip_camp_seen: In front of the biggest hut there's a circle of bare earth with stones around it. By the fire, a man is lying on a blanket with one leg wrapped in rags, and you can smell the leg from here.

set ip_camp_seen

- Offer to fight Sigrun, if it'll make her listen. -> fight_offer
- if !ip_leg_failed: Offer to look at the man's leg. -> leg
- if !ip_talk_failed: Argue that the fey will come here first. [Persuasion / Intimidation DC 14] -> pass: talk_good | fail: talk_bad
- Leave, and come back another time. -> leave_camp

# leave_camp
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
"I'll come back," you tell her.

"We'll be here," Sigrun says. The dwarf lets you out, and you hear the bar drop behind you.

=== Preview coming back to the camp later… -> back_camp

# back_camp
bg vermilion_weald day
unset ip_night
The woman with the shaved head lets you in through the gate. Sigrun's beside the fire, and she doesn't get up.

-> camp_menu

# leg
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
"What happened to him?" you ask.

"Troll," Sigrun says. "It bit him. We've washed it, and we've run out of other ideas."

You kneel down next to the man. He's sweating, and his teeth are chattering. Under the rags, his calf is swollen and hot, with two rows of deep holes in it.

"Is it bad?" he asks.

"You've still got two of them," you tell him. "That's a good start."

- if has_cure: Cast a healing spell on the leg. -> leg_spell
- if has_healing_potion: Give him a healing potion. -> leg_potion
- Open the wound and clean it out. [Medicine DC 12] [30 min] -> pass: leg_good | fail: leg_bad
- Tell Sigrun there's nothing you can do. -> leg_no

# leg_no
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
"I can't help him," you say. "I'm sorry."

"Neither can we," Sigrun says. "At least you looked."

-> camp_menu

# leg_spell
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
set ip_cured
You put both hands on his leg and say the words. The swelling goes down under your fingers, and the holes close up one after another, until there are only two rows of small pink scars.

He bends his knee, and then he bends it again. "It doesn't hurt," he says to everybody. "It doesn't hurt!"

-> leg_thanks

# leg_potion
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
set ip_cured
You lift his head and help him drink it. He pulls a face at the taste. Then the swelling starts to go down, and the holes in his leg close up one after another.

He bends his knee, and then he bends it again. "It doesn't hurt," he says to everybody. "It doesn't hurt!"

*(One healing potion used.)*

-> leg_thanks

# leg_good
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
set ip_cured
You ask for hot water, a clean cloth and the sharpest knife they've got. The dwarf holds the man's shoulders down. It isn't pretty, and it's loud, but in the deepest hole you find what you were looking for. You drop it in the bowl, and it clinks. It's a piece of a tooth as long as your thumb.

"That's why it wouldn't heal," you say, and you wrap the leg up again in something clean.

He's stopped shaking. He asks if he can have the tooth.

-> leg_thanks

# leg_bad
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
set ip_leg_failed
You ask for hot water and a clean cloth, and you do what you can. You're sure there's something still in there. But every time you get close to it, he screams and kicks, and in the end Sigrun puts her hand on your arm.

"That's enough," she says. "Let him rest."

He isn't any worse. He isn't any better, either.

-> camp_menu

# leg_thanks
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
Sigrun crouches down and looks at the leg for herself. Then she looks at you.

"You didn't ask for anything first," she says.

"I was going to. Then I saw the leg."

"All right." She sits down on a log, and points you to the one across from it. "Sit down. I'm listening."

-> hearing

# talk_good
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
"Every time you dig those stakes up, you leave gaps," you say. "Things come out through them. The fort's got a wall, and a lot of soldiers. You've got a fence. If you were a hungry fey, which one would you try first?"

Nobody's laughing now. The woman with the shaved head looks at the fence.

"He's right about the gaps," the dwarf says quietly. "I saw them coming through myself."

Sigrun rubs her eyes with the back of her hand. Then she sits down on a log, and points you to the one across from it.

"All right," she says. "I'm listening."

-> hearing

# talk_bad
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
set ip_talk_failed
"Every stake you pull up makes a gap," you say. "Things come out through those gaps. Sooner or later, one of them will come here."

"Things come here every night," Sigrun says. "That's why we've got spears."

It's hard to argue with that. You try anyway, and she holds up her hand.

"No more talking," she says. "I've heard it."

-> camp_menu

# fight_offer
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
"If that's how it's done, I'll fight you," you say. "If I win, you hear me out."

There's a cheer from around the fire. Sigrun waits for it to stop.

"This one's just so I'll listen," she says. "If you want my job, you have to live here first."

"I don't want your job."

"Nobody does, once they've had it." She takes a spear shaft with no point on it, and steps over the stones into the circle. "Use what you like. First one to go down loses, and nobody gets killed."

*(Sigrun · library type spearman · gender: f · boss (combat_boss_slot 1). 32 HP, AC 12, spear shaft +5 to hit, 1d6+3 bludgeoning, one attack a turn. Player at 3, Sigrun at 5. No allies, terrain or escape. Nobody can die. A loss leaves the player at half the HP he started with, like the duel in A Man of His Word.)*

- Step into the circle. -> Win: fight_won | Lose: fight_lost
- Think better of it. -> fight_no

# fight_no
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
"On second thought," you say, looking at the size of her arms, "let's try something else first."

She steps back out of the circle. The people around the fire are very disappointed in you.

-> camp_menu

# fight_won
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
Sigrun goes down on her back in the dirt, and the spear shaft rolls away from her. For a moment there's no sound but the fire.

You hold out a hand. She takes it, and nearly pulls you over getting up.

"I haven't been knocked down like that since I got this job," she says. She's breathing hard, and she's almost smiling. "All right. You've earned it. Sit down and talk."

-> hearing

# fight_lost
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
You don't see the last one coming. Then you're lying on your back, looking up at the trees, and Sigrun's face comes into view.

"Are you all right?"

"Give me a minute," you say. "I'm thinking about my next move."

She laughs and pulls you to your feet. Every part of you hurts.

"You got in there with me, and you didn't complain when you lost," she says. "I've got people here who can't do that. Sit down. I'll listen."

-> hearing

# hearing
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
You sit down across from her. Everybody else finds a reason to come and stand nearby.

"You need iron," you say. "It doesn't have to be the fort's iron."

? seen_armor: "I don't know where else we'd get it," Sigrun says.

? seen_armor: "I do. There's a row of trees north of here, with old soldiers' armor in them. I walked right past it. That's good iron, and there's a lot of it."

? seen_armor: She lets out a long breath. "I know the place. I can't get anybody to go near it."

? !seen_armor: "There is some more," Sigrun says. "North of here there's a row of trees with old soldiers' armor in them. The trees have grown right up through it. It's good iron, and there's more than we'd ever use. I can't get anybody to go near it."

"Why not?"

"They weren't always trees," the dwarf says behind you. "They were soldiers. If you touch the armor, you end up in the row with them. There used to be seven, and now there are eight."

"Who counted them?"

He scratches his beard. "Somebody told me," he says.

- Tell the dwarf it's only a story. -> story_no
- Ask Sigrun if she believes it. -> story_sigrun
- Ask what happened to the eighth man. -> story_eighth

# story_no
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
"Somebody told you," you say. "Trees grow. They grow through fences, and they'd grow through armor too, if you left it lying around for long enough."

"Then you go and touch it," he says.

-> bargain

# story_sigrun
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
"Do you believe that?" you ask Sigrun.

"No. Not in the daytime," she says. "But I can't order people to do something they're that scared of. And if I go myself and I'm wrong, they've got nobody."

"Then it'd better be somebody they wouldn't miss," the woman with the shaved head says. She's looking at you.

-> bargain

# story_eighth
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
"The eighth one. What was his name?"

The dwarf opens his mouth, and then he looks around at the others. Nobody knows.

"He's a tree now," he says at last. "It doesn't matter what his name was."

-> bargain

# bargain
? ip_night: bg vermilion_weald night
? !ip_night: bg vermilion_weald day
"Let's say I go," you tell Sigrun. "I bring back a breastplate, and I'm still a man when I get here. What happens then?"

She looks around at the faces. "Then I think they'd go and get the rest," she says. "One breastplate would make more points than all the stakes we've ever taken."

"And you'd leave the fort's stakes alone?"

"I wouldn't need them. Bring it here, and put it down where everybody can see it. Then you've got my word."

? ip_night: "I'll go now, then."

? ip_night: "You'll go when it's light," she says. "I don't want to have to send somebody to look for you." She finds you a blanket, and a place beside the fire.

? !ip_night: The dwarf tells you the way. You go back uphill to the big hollow tree, and then north until you see them. He tells you twice, and then he shakes your hand as if he isn't expecting to do it again.

- if !ip_night: Set out for the trees. [~1 hr] -> trees
- if !ip_night: Sleep beside the fire first. [8 hr] -> sleep
=== if ip_night: Sleep beside the fire until it gets light… -> sleep

# sleep
bg vermilion_weald day
unset ip_night
set ip_rested
Nobody robs you, and nothing eats you. Somebody has put a second blanket over you while you were asleep.

The dwarf walks with you as far as the gate. You go back uphill to the big hollow tree, he says, and then north until you see them. He tells you twice, and then he shakes your hand as if he isn't expecting to do it again.

*(A long rest.)*

=== Walk north to the trees… [~1 hr] -> trees

# trees
bg vermilion_weald day
[b]◈ THE ARMORED TREES[/b]

They stand in a straight line, like soldiers waiting for somebody to come and inspect them. Every trunk has a rusty breastplate around it at chest height, split open by the wood, and a helmet held in the bark above that. They all face the same way.

You count them. There are eight.

You can see how the story got started. You can also see that the breastplate on the nearest one is loose at the bottom.

- Look it over before you touch it. [Perception DC 12] [~5 min] -> pass: look_good | fail: look_bad
- Get both hands under it and pull. [Athletics DC 13] -> pass: pull_good | fail: pull_bad
- Knock it loose slowly with the mallet. [1 hr] -> mallet

# look_good
bg vermilion_weald day
You walk all the way around the tree, and then you bend down and look up inside the breastplate.

Something looks back. There's a whole nest of them in there, packed in between the iron and the bark, each as long as your arm and with far too many legs.

So that's what happens to people who touch the armor. You take a few steps back and pick up a good heavy stone.

*(Three giant centipedes, 12 HP each, AC 13, poisonous bite, gender: none, no boss. Player at 3, centipedes at 4, 4 and 5. The player acts first, with surprise. Cover at 2. The player can die.)*

=== Throw the stone at the breastplate… -> Win: nest_cleared | Lose: dead

# look_bad
bg vermilion_weald day
You walk all the way around the tree. There's rust, moss, and a bird's nest in the helmet. You can't see anything wrong with it.

- Get both hands under it and pull. [Athletics DC 13] -> pass: pull_good | fail: pull_bad
- Knock it loose slowly with the mallet. [1 hr] -> mallet

# pull_good
bg vermilion_weald day
You get your fingers under the edge, put one foot against the trunk, and pull. The iron groans. Then it comes away all at once, and you're standing there with a breastplate in your hands.

Something falls out of it and lands on your foot. It's as long as your arm, it has far too many legs, and it isn't alone.

*(Three giant centipedes, 12 HP each, AC 13, poisonous bite, gender: none, no boss. Player at 3, centipedes at 4, 4 and 5. Normal initiative. Cover at 2. The player can die.)*

=== Drop the breastplate and fight… -> Win: trees_done | Lose: dead

# pull_bad
bg vermilion_weald day
You get your fingers under the edge, put one foot against the trunk, and pull. Nothing happens. You pull harder, and then everything happens at once. You end up flat on your back with a breastplate on top of you.

Something's moving inside it. It's as long as your arm, it has far too many legs, and it isn't alone.

*(Three giant centipedes, 12 HP each, AC 13, poisonous bite, gender: none, no boss. Player at 3, centipedes at 4, 4 and 5. The centipedes act first. Cover at 2. The player can die.)*

=== Push it off and get up… -> Win: trees_done | Lose: dead

# mallet
bg vermilion_weald day
You work your way around the edge with the mallet, a little at a time. It's slow, and it's very loud. Near the end of the hour, the breastplate drops an inch, and something runs out from underneath it.

It's as long as your arm, and it has far too many legs. Two more come out after it. They've been listening to you hammer on their roof for an hour, and they've had enough.

*(Three giant centipedes, 12 HP each, AC 13, poisonous bite, gender: none, no boss. Player at 3, centipedes at 4, 5 and 5. Normal initiative. Cover at 2. The player can die.)*

=== Swing at the first one… -> Win: trees_done | Lose: dead

# nest_cleared
bg vermilion_weald day
When nothing's moving anymore, you knock the breastplate loose with the mallet and lift it off the tree.

-> trees_done

# trees_done
bg vermilion_weald day
set ip_armor
You stand there for a moment, holding the breastplate, just in case. You look down at your feet. They're still feet.

There are seven more of these, and eight helmets. Under the rust, the iron's still solid.

*(Quest item: an old breastplate. The centipedes can be harvested for their glands.)*

=== Carry the breastplate back to the camp… [~1 hr] -> return_camp

# return_camp
bg vermilion_weald day
[b]◈ THE RUNAWAYS' CAMP[/b]

The woman with the shaved head sees you first. She looks at the breastplate, and then she looks at your legs.

"He's back!" she shouts. "He's still a man!"

You walk in through the gate and drop the breastplate next to the fire, where everybody can see it. It rings like a bell. Thirty people look at it, and then they look at you.

"There were eight trees when I got there," you say, "and there were eight trees when I left. There were centipedes in the armor, and they bite. I think that's what your story's about."

The dwarf comes over. He puts out one finger, touches the iron, and pulls his hand back. Then he waits. So does everybody else.

"Huh," he says.

- Tell the dwarf he looks the same as before. -> huh_dwarf
- Put both hands on the breastplate, so they can all see. -> huh_hands
- Ask who wants to come and help you carry the rest. -> huh_who

# huh_dwarf
bg vermilion_weald day
"You look the same to me," you tell him. "Same beard. No leaves."

He feels his beard, to make sure.

-> return_camp_2

# huh_hands
bg vermilion_weald day
You crouch down and put both hands flat on the iron. Somebody at the back takes a step away from you. Then a boy pushes through to the front, and puts his hand down next to yours.

-> return_camp_2

# huh_who
bg vermilion_weald day
"There are seven more out there," you say. "Who's coming?"

For a moment it's only the woman with the shaved head. Then two more hands go up, and then there are too many to count.

-> return_camp_2

# return_camp_2
bg vermilion_weald day
? ip_cured: The man with the bitten leg limps over and sits down on it.
? !ip_cured: Even the man with the bitten leg has lifted his head off the blanket to see.

Sigrun kneels down and scrapes some of the rust off with her thumb.

"This is good," she says. "This is better than anything they ever gave me at the fort." She looks up. "Get the sled, and bring every rope we've got. Hit the armor with a stick before you put your hands in it. I want every piece of it."

People are already moving. She gets up and holds out her hand to you.

"We won't touch the stakes again. You've got my word, and you can come in through that gate whenever you like. There's always something in the pot."

"What should I tell them at the fort?"

"Whatever you want to. They know we're out here somewhere. They just don't look very hard." She lets go of your hand. "I'd like it to stay that way."

"So would I. I've only just got you to stop digging."

*(The camp is now a safe place: a fire, food, somewhere to sleep, and a few things to buy.)*

=== if !ip_stakes: Walk back to the stump line with your bundle… -> last_stakes
=== if ip_stakes: Walk back to the stump line… -> last_look

# last_stakes
bg vermilion_weald day
set ip_stakes
[b]◈ THE STUMP LINE[/b]

The six holes are still there, with the dirt piled neatly next to them. You put a stake into each one, kick the dirt back in, and go down the row with the mallet.

When you've finished, you try to pull one out with your hands. It doesn't even wobble. Nobody's going to come and dig it up, either.

*(30 min, no roll.)*

=== Walk back to Harrock… -> report

# last_look
bg vermilion_weald day
[b]◈ THE STUMP LINE[/b]

All six of your stakes are still there. You give the nearest one a kick on the way past. It doesn't even wobble.

=== Walk back to Harrock… -> report

# report
bg harrock day
[b]◈ HARROCK[/b]

Asta's beside the wagon shed. When she sees you, she puts down what she's carrying and comes over, fast.

"You're back. Are they in? Did you see what it was? Was it fey?"

"They're in, all six, and they're going to stay in," you say. "It wasn't fey."

"I knew it. I knew it! So what was it?"

- Tell her it was people, and that they've stopped. -> tell_people
- Tell her it was animals. -> tell_animals
- Tell her only that it won't happen again. -> tell_nothing

# tell_people
bg harrock day
"It was people," you say. "They needed the iron. They've found some somewhere else, and they've stopped."

Asta looks over her shoulder at the gate to the ramp. Then she turns back to you.

"I didn't hear that," she says. "If I heard that, I'd have to report it. Then somebody would send forty soldiers in there to look for them, and I don't think forty would come back." She thinks for a moment. "So you never saw who it was."

"It was very dark."

"That's what I'll write, then."

-> paid

# tell_animals
bg harrock day
"Badgers," you say.

"Badgers."

"Big ones."

She looks at you for a while. You can see her trying to picture it.

"Badgers dug up eighteen iron stakes and took them home," she says. "All right. I'll write that down. Lieutenant Varg's going to ask me about it, and I'm going to tell him that's what you said."

-> paid

# tell_nothing
bg harrock day
"I found out who it was, and it won't happen again," you say.

She waits for the rest of it.

"That's all?" she says.

"That's all. You wanted it to stop, and it's stopped. If I tell you any more, you'll have to do something about it."

She thinks about that for a moment. "Then I don't want to know," she says. "I really do, but I don't."

-> paid

# paid
bg harrock day
set ip_done
She counts six silver marks into your hand, and then she counts them again, because she lost her place.

"We'll walk the line on the next patrol," she says. "If they're still there, I'm never asking that smith for anything again. Thank you. I mean it."

*(Six silver marks. The Iron Posts is finished, and Harrock takes the notice down.)*
```
