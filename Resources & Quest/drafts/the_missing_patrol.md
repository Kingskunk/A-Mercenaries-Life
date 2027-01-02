# The Missing Patrol · Playable draft

[Play from the beginning](/draft#file=drafts/the_missing_patrol.md) · [Outline](../quests/the_missing_patrol.md) · [Weald plan](../VERMILION_WEALD_PLAN.md)

## Playing it

Pick the result of each roll and fight. For another run, use **Start again**. Nothing here is in the live game.

- The notice needs an Insignia registered with House Karr, like the other jobs on that board. Asta is in the yard from Morning to Dusk. It can be done before or after Harrock's other jobs, until the Troll King is dead. Then the two soldiers walk home by themselves and the notice comes down.
- Tick `ip_done` if the player has finished The Iron Posts, so he knows Asta already.
- Tick `met_beast` if he's met the beast at the Bone Heap, which copies voices.
- Tick `knows_trolls` if he already knows how to kill a troll. If he doesn't, he rolls for it at his first one.
- The back way is behind the Hanging House. In the live game he has to have crossed the Webbed Gully first. The draft skips the crossing.
- The forest picture stands in for the cave and the warren until those rooms have their own. Weather and light lines come from the dungeon.

**What lasts:** Jorunn and Nils are both home, and the job is paid. If he traded, the trolls' larder stays open to him as a place to trade. How he got in only changes the pages it's on.

```play
let name = Rowan
let known_names = Harrock, Asta, Jorunn, Nils, Grutha, Hodd
let stand_ins = ip_done, met_beast, knows_trolls
let ending_ignores = mp_asked_voice, mp_asked_law, mp_tk, mp_cave, mp_deal, mp_boar, mp_killed, mp_slow, mp_tk_roll, mp_trail, mp_way, met_beast, knows_trolls

# start
bg harrock day
[b]◈ HARROCK[/b]

[b]The Missing Patrol[/b]

One of the notices has been taken down and put back up so many times that the top of it is mostly holes.

[i]Missing in the Weald: two soldiers of this fort. Jorunn, a woman, late thirties, brown hair, crooked nose. Nils, nineteen, tall, very fair. Eight silver marks to anyone who brings them home. Ask for Corporal Asta Berg.[/i]

- Ask for Corporal Berg. -> asta
- Leave the notice where it is. -> leave_notice

# leave_notice
bg harrock day
You leave it on the board. Somebody's written [i]please[/i] at the bottom, in very small letters.

# asta
bg harrock day
? ip_done: Asta's beside the wagon shed, folding up a letter. When she sees you, she pushes it into her coat.

? !ip_done: A Warden points you towards the wagon shed. A human woman in her late twenties is standing beside it, folding up a letter. She has short red-blond hair and freckles, and there's mud halfway up her boots. When she sees you coming, she pushes the letter into her coat.

? ip_done: "You read the notice," she says. "You did, didn't you? Please say you'll do it."

? !ip_done: "Are you here about the notice?" she says. "I'm Asta. Please say you're here about the notice."

"Tell me what happened first."

"It was my patrol. We were walking along the stumps, and somebody started shouting for help from inside the trees. Nils ran. He didn't even stop to think, he just ran. Jorunn went in after him, to fetch him back." She's talking faster and faster. "And I stopped at the line. Because that's the order. I stood there and shouted until it got dark, and nobody came out."

set met_asta_berg

-> asta_menu

# asta_menu
bg harrock day
- if !mp_asked_voice: Ask who was shouting for help. -> asta_voice
- if !mp_asked_law: Tell her that she did the right thing. -> asta_right
- Take the job. -> take_job
- Tell her you'll think about it. -> think

# asta_voice
bg harrock day
set mp_asked_voice
"Who was it?" you ask. "The one who was shouting."

"I don't know. Nobody else is missing. I've counted everybody, twice." She frowns. "It was a man. He said, 'Help, over here.' And then he said it again, just the same. I've thought about that a lot."

? met_beast: You know that voice. You've seen what it comes out of.

? met_beast: "I don't think it was a man," you tell her. "There's a beast out there that copies people."

? met_beast: She goes white under her freckles. "So there was never anybody to help," she says.

? !met_beast: "Just the same how?"

? !met_beast: "As if he was reading it," she says.

-> asta_menu

# asta_right
bg harrock day
set mp_asked_law
"You did the right thing," you say. "If you'd gone in, I'd be looking for three people."

"That's what the captain said."

"Did it help?"

"No," Asta says. She touches the front of her coat, where the letter is. "I've written to their families. Both of them. I've written it four times now. I haven't sent it."

"Don't send it yet."

-> asta_menu

# think
bg harrock day
"Let me think about it," you tell her.

"All right," she says. She's trying to sound as if it is.

# take_job
bg harrock day
set mp_job
"I'll go and get them," you say. "Where did they go in?"

"Straight across from the tallest stump. There'll still be tracks, nobody else walks there." She stops to breathe. "And if you lose them, there's a cave in there somewhere, with white stuff growing on the floor. Nobody's allowed to fight in it. The camp people told one of ours about it. They said that you can talk to anything in there, and it'll talk back."

"Anything?"

"That's what they said. I thought they'd been eating the white stuff."

=== Go out to the stumps… -> stumps

# stumps
bg vermilion_weald day
[b]◈ THE STUMP LINE[/b]

You find the tallest stump, and then you find where they went in. Two people ran between the same two trees, one a long way in front of the other.

- Follow their tracks into the forest. [Survival DC 13] -> pass: trail_good | fail: trail_bad
- Look for the cave, and ask somebody in there. -> cave

# trail_good
bg vermilion_weald day
set mp_trail
The first pair of boots is running. The second pair is running after it. Then they meet, next to a fallen branch, and after that they both turn around and run the other way, much faster.

There's a third set of tracks behind them. Hooves, and deep ones.

After that you come to the place where the big footprints start. They're bare, and as long as your arm. A few steps further on, there aren't any boots anymore. There's only the big feet, walking home.

You follow them.

=== Follow them to wherever home is… -> root

# trail_bad
bg vermilion_weald day
set mp_trail
You follow the boots for a good half an hour before you notice that they're yours.

*(One hour passes, and the forest rolls one of its random encounters.)*

It's nearly another half an hour before you find the right ones again. Two people running, and something with hooves behind them. And then, all at once, there aren't any boots. There are only bare footprints as long as your arm, walking off into the trees.

=== Follow them to wherever they go… -> root

# root
bg vermilion_weald day
[b]◈ THE GREAT ROOT[/b]

It's the biggest tree you've ever seen. Its roots stand up off the ground like the legs of a table, and somebody's dug out the earth under them until you could drive a wagon in. There are heaps of bones on both sides of the hole. On top of one of them there's a soldier's shield from Harrock.

You lie down behind a bush and have a good look at it. Two very loud voices are coming from just inside.

-> ways

# ways
bg vermilion_weald day
- Walk up to the front door. -> front
- Look for another way in, around the back. -> back
- if !mp_cave: Look for the cave where nobody fights, and ask in there. -> cave
- if mp_cave and !mp_deal: Go back to the cave and talk about a trade. -> cave_deal
- if mp_deal: Get hold of the meat for Hodd. -> meat

# cave
bg vermilion_weald day
set mp_cave
[b]◈ THE TRUCE CAVE[/b]

An axe, a spear and a club as long as you are have been left outside, leaning against the rock. You lean your own weapon next to them, and go in.

The floor's soft. It's covered from wall to wall with thick, pale fungus, and it gives off a little light. There's a circle of flat stones to sit on. The only person here is on the biggest one. She's a troll, and she's very old: stooped, with skin like a mossy rock, and one cloudy eye. She looks at you with the other one.

She says something that sounds like gravel in a bucket. You take another step, onto the fungus, and the end of it turns into words.

"...or stand there in the draft, if you like," she says.

- Sit down, and tell her your name. -> cave_sit
- Ask her if she's really a troll. -> cave_ask

# cave_sit
bg vermilion_weald day
You sit down on a stone that's far too big for you. Your feet don't reach the floor.

"${name}," you tell her.

"Grutha. You're very polite, for a small one." She moves over to make room for you, though there's plenty already. "Most of them scream first."

"I was saving it for later."

-> cave_larder

# cave_ask
bg vermilion_weald day
"Are you a troll?" you ask.

"Are you a human?" she says, in exactly the same voice.

"Sorry. I've never talked to one before."

"No," she says. "It's usually more running." She pats the stone beside her. "Grutha. Sit down. Nobody hits anybody in here. It's why I come."

-> cave_larder

# cave_larder
bg vermilion_weald day
"I'm looking for two people," you say. "A woman with a crooked nose, and a tall lad with white hair. Soldiers."

"Oh, those. They're in the larder."

You need a moment for that one.

- Ask if they're still alive. -> lar_alive
- Ask how you'd get somebody out of a larder. -> lar_out

# lar_alive
bg vermilion_weald day
"Are they still alive?" you ask.

"Of course they are. They wouldn't stay fresh." She says it kindly. "You eat the oldest first. Everybody knows that. There's half a cow in front of them, and something in a barrel. Nobody's going to start on those two until that's gone."

"I'd like them back."

-> cave_hodd

# lar_out
bg vermilion_weald day
"How would I get somebody out of a larder?" you ask. "Before dinner."

"Oh, they've got ages yet. You eat the oldest first." She waves one huge hand. "There's half a cow in front of them, and something in a barrel. Those two are only just hung."

You decide to be happy about that.

-> cave_hodd

# cave_hodd
bg vermilion_weald day
"You'll want Hodd. He's in charge of the larder." She turns her head towards the mouth of the cave, and shouts. Something falls off the ceiling. "He's my sister's boy. He worries."

-> cave_deal

# cave_deal
bg vermilion_weald day
set mp_deal
? mp_trail: Hodd has to bend over to get into the cave. He's thin for a troll, with long arms and a long, sad nose, and he looks at you as though you've come to count his shelves.

? !mp_trail: Hodd has to bend over to get into the cave. He's thin for a troll, with long arms and a long, sad nose. He's in a hurry, and he smells of old beef.

"The two in the sacks?" he says. "No. I've hung them up already. I've got it all worked out."

"I'll swap you something for them."

"They'll ask me where they went." He chews on one of his claws. "It would have to be something bigger. Much bigger. They're mostly bone, those two. If I had a boar, now, one of the really big ones, nobody would ask me anything."

"A boar for two people?"

"A [i]whole[/i] boar," Hodd says, and his eyes go a bit dreamy. "Or an elk. Or just a lot of meat. I'm not fussy. I'm never fussy."

"He's very fussy," Grutha says.

- Tell him that he's got a deal, and go and get the meat. -> meat
- Say that you'll think about it, and look for another way. -> deal_later

# deal_later
bg vermilion_weald day
"Let me think about it," you say.

"Don't think too long," Hodd says. Then he looks worried. "No, take as long as you like. There's the cow first. I've got it all worked out."

=== Go and have a look at the warren… -> root_again

# root_again
bg vermilion_weald day
? mp_trail: You go back to your bush across from the Great Root. The two loud voices are still at it.

? !mp_trail: It's easy enough to find. You follow the bare footprints to the biggest tree you've ever seen, and lie down behind a bush. There's a hole under its roots that you could drive a wagon into. Two very loud voices are coming from just inside.

set mp_trail

-> ways

# meat
bg vermilion_weald day
- Hunt one of the giant boars at the edge of the forest. -> boar_hunt
- Give Hodd the meat out of your pack. [12 Raw Meat] -> pack_meat
- Leave it for now, and look for another way in. -> root_again

# boar_hunt
bg vermilion_weald night
You wait at the edge of the forest until it's dark. You don't have to wait very long after that. It comes out from between the trees with its nose down, digging up the ground as it goes, and its back is as high as your chest.

Then it lifts its head, and it smells you.

*(Enemy 1 · the giant boar · beast, the giant boar from the Weald's wildlife table · gender: none · not a boss. 42 HP. It charges, and it gets up once after it should be dead. Player at 3, the boar at 7. Normal initiative. Stumps for cover at 2 and 5. The player can die. If he's already killed a giant boar or elk in the forest and left it lying there, he can skip this.)*

=== Get out of the way, and then fight it… -> Win: boar_dead | Lose: dead

# boar_dead
bg vermilion_weald night
set mp_boar
It takes a long time to fall over. When it does, you can feel it in your teeth.

You try to lift one of its legs, and that's enough to tell you that you won't be carrying it anywhere. So you go back to the cave in the morning and bring Hodd to it. He walks around it twice. Then he picks it up and puts it under one arm.

"Oh," he says. "Oh, that's [i]lovely[/i]."

=== Follow him to the warren… -> guest

# pack_meat
bg vermilion_weald day
You put the meat down on a flat stone, one piece after another. Hodd smells every one of them. He puts the best piece behind his back, where he thinks you can't see it.

"That's fair," he says. "That's more than fair. Come on, before somebody asks me what I'm smiling about."

=== Follow him to the warren… -> guest

# guest
bg vermilion_weald day
set mp_way = trade
[b]◈ THE WARREN[/b]

It's different without the fungus under your feet. Hodd only has a few words that you know, and most of them are the kind that soldiers shout.

"No run," he tells you, at the hole under the tree. "No smile. Is teeth."

He takes you in past the two trolls who are supposed to be on watch. They see the meat, and they get up and come along behind you. So do the next three. By the time you get down to the larder there's a whole crowd of them, and not one of them is looking at you. Hodd puts the meat down in the passage, steps over it very quickly, and pulls you in after him.

There's a lot of noise out there after that. You don't look.

-> larder

# front
bg vermilion_weald day
set mp_trail
You stand up, brush the needles off your knees and walk in under the roots.

There are two trolls sitting on boulders, with a heap of bones between them. Even sitting down, they're taller than you are. They have green-black skin, long arms and long noses, and they're shouting at each other in your language. You've heard that they learn it from soldiers. It's mostly swearing.

"Is your turn!"

"I do it last time!"

"Because last time is [i]your turn![/i]"

Neither of them has seen you yet.

-> front_menu

# front_know
bg vermilion_weald day
set mp_tk_roll
set mp_tk
There was an old soldier at an inn once who wouldn't stop talking about trolls. They get back up, he said. You kill them, and they get back up. You have to finish them with fire, or with acid, or with one really good hit, the kind you only get now and then.

Everybody at the table laughed at him. You bought him a beer. That's starting to look like money well spent.

-> front_menu

# front_guess
bg vermilion_weald day
set mp_tk_roll
You've heard that they're big, and that they're stupid, and that there's something else about them that's important. You can't remember what it was.

It'll probably come back to you.

-> front_menu

# front_menu
bg vermilion_weald day
- if !knows_trolls and !mp_tk_roll: Try to remember what you've heard about trolls. [Survival DC 12] -> pass: front_know | fail: front_guess
- Tell them that it's nobody's turn, and that they can both go to bed. [Deception DC 14] -> pass: front_good | fail: front_bad
- Draw your weapon, and go for the nearest one. -> front_fight
- Back out again before they turn around. -> front_back_out

# front_back_out
bg vermilion_weald day
You walk out backwards, one step at a time, until you're behind your bush again.

-> ways

# front_good
bg vermilion_weald day
set mp_way = front
"It's nobody's turn," you say loudly. "Didn't anybody tell you?"

They both stop shouting.

"I'm the new one," you tell them. "I'm on watch now. You two can go to bed."

It goes in slowly. You can see it happening. They stare at you, and then at each other.

"Is very small," the first one says.

"Is on [i]watch[/i]," says the second one. "Only has to look."

They're both gone before you can wish them a good night. You sit down on one of the boulders for a moment, until your legs feel like yours again. Then you follow the cold air and the smell of meat.

-> larder

# front_bad
bg vermilion_weald day
"It's nobody's turn," you say loudly. "I'm on watch now. You two can go to bed."

They both stop, and look down.

"Is food," says the first one.

"Is food, and it [i]talks[/i]," says the second one.

"I not get up. Is your turn."

=== Get ready… -> front_fight

# front_fight
bg vermilion_weald day
One of them gets up. He goes on getting up for quite a while. The other one doesn't move at all. He puts his hands behind his head, and makes himself comfortable.

"His turn," he tells you.

? knows_trolls or mp_tk: There's a torch burning on the wall beside you. You take it with you.

? !knows_trolls and !mp_tk: There's a torch burning on the wall beside you, and not much else in here that's any use.

*(Enemy 1 · the troll on watch · troll, in the enemy library · gender: m · boss (combat_boss_slot 1). 70 HP, AC 15, one attack a turn. It gets back up with 10 HP on its next turn, unless the blow that drops it is fire, acid or a critical hit. The torch off the wall is a weapon he can swing for one attack, for 1 fire damage, and that finishes a troll that's down (the fight sets combat_fire_at_hand). The other troll stays out of it. Player at 2, the troll at 4. Normal initiative. A boulder for cover at 3, loose bones underfoot at 4. The player can die. The first time it gets up, if he doesn't know about trolls: "It's dead. You're sure it's dead. Then the wound closes up like a mouth, and it gets to its feet." After that, he knows.)*

=== Fight him… -> Win: front_won | Lose: dead

# front_won
bg vermilion_weald day
set mp_way = front
set mp_killed
set mp_tk
This time, he stays down.

The other one has a look. He pokes him with one foot, and waits. Nothing happens.

"Huh," he says. He thinks about it, and you can see the thought arrive. "Is my turn now."

You hold up the torch.

"Not [i]yet[/i]," he says quickly. "Is my turn [i]later[/i]." Then he shuts his eyes, very tightly, and starts to snore.

You walk past him, and follow the cold air and the smell of meat.

-> larder

# back
bg vermilion_weald day
set mp_trail
[b]◈ THE HANGING HOUSE[/b]

You go around behind the house in the webs. There's a crack in the bank here, between two roots, and cold air is coming out of it. It smells like a butcher's shop.

You have to breathe out to get through the first part. Nothing the size of those footprints ever came in this way.

- Go in slowly, and feel for every step. [Stealth DC 13] -> pass: back_good | fail: back_bad
- Leave it, and go back to the front. -> root_again

# back_good
bg vermilion_weald day
set mp_way = back
It's pitch dark, and then it isn't quite. There's a bit of torchlight up ahead. Somewhere close by, something enormous is snoring. You put each foot down as though the floor's made of eggs.

Then the walls move away from your shoulders, and you're in.

-> larder

# back_bad
bg vermilion_weald day
set mp_way = back
It's pitch dark, and then it isn't quite. There's a bit of torchlight up ahead. You're so pleased to see it that you walk straight into a stack of barrels.

You can hear every one of them fall over.

"Who is in [i]larder?[/i]" somebody roars, and the ground starts to shake. Then there's a troll in the doorway. He's green-black and long-armed, and so tall that he has to bend his neck. There's a cow's leg in his hand, and he's eaten most of it.

He looks at the barrels, and he looks at you. Then he drops the leg, because you're fresher.

- if !knows_trolls and !mp_tk_roll: Try to remember what you've heard about trolls. [Survival DC 12] -> pass: back_know | fail: back_guess
- if !knows_trolls and !mp_tk_roll: Don't stop to think, and grab the torch off the wall. -> back_fight

-> back_fight

# back_know
bg vermilion_weald day
set mp_tk_roll
set mp_tk
They get back up. That's what people say about trolls. You kill them, and they get back up, unless you finish them with fire, or with acid, or with one really good hit.

There's the torch, on the wall. You've never been so happy to see one.

-> back_fight

# back_guess
bg vermilion_weald day
set mp_tk_roll
There's something important about trolls. Somebody told you once. You remember the inn, and the man, and what you were drinking. You don't remember what he said.

-> back_fight

# back_fight
bg vermilion_weald day
"Is somebody there?" a voice shouts, from inside one of the sacks on the ceiling. "Hit it! Whoever you are, hit it!"

*(Enemy 1 · the troll in the larder · troll, in the enemy library · gender: m · boss (combat_boss_slot 1). The same numbers and the same rule for the killing blow as the troll at the front door. There's a torch on the wall here too. Player at 3, the troll at 5. It acts first. A stone slab for cover at 2, fallen barrels at 4 are difficult ground. The player can die. If he doesn't know about trolls, the first time it gets up: "It's dead. You're sure it's dead. Then the wound closes up like a mouth, and it gets to its feet." After that, he knows.)*

=== Fight it… -> Win: back_won | Lose: dead

# back_won
bg vermilion_weald day
set mp_killed
set mp_tk
This time, it stays down. You stand there and watch it for a bit, to make sure.

"Did you win?" the sack asks.

"I think so," you say.

-> larder

# dead
You don't get up again.

*(The normal death screen. Start again to try another way.)*

# larder
bg vermilion_weald day
[b]◈ THE LARDER[/b]

It's a cold, wet cave with iron hooks in the ceiling. There are legs of beef, and things in cloth that you don't look into. At the back, there are two long sacks hanging side by side. One of them is swinging.

? !mp_killed or mp_way != back: "If that's a troll, you don't want the other one," the sack on the left says. It's a woman's voice, and it's very calm. "He's ill."

? !mp_killed or mp_way != back: "I am," the sack on the right says quickly. "It's catching. I'm covered in it."

? !mp_killed or mp_way != back: "I'm not a troll," you say.

? mp_way = back and mp_killed: "Then get us down," the one on the left says. It's a woman's voice, and it's very calm. "Him first, please. He's been sick in his."

? !mp_killed or mp_way != back: Nobody says anything for a moment.

? !mp_killed or mp_way != back: "Then get us down," the woman says. "Him first, please. He's been sick in his."

- Cut them both down. -> cut_down
- Tell them that Asta sent you. -> tell_asta

# tell_asta
bg vermilion_weald day
"Asta sent me," you say, and you start on the first rope.

"Did she get out?" the lad asks from inside the sack. "Is she all right?"

"She never came in. She's been standing at the stumps ever since."

"Good," the woman says. "That's the first thing anybody on this patrol has done right."

-> cut_down

# cut_down
bg vermilion_weald day
set met_jorunn
set met_nils
The first one's a tall, thin lad with white-blond hair, and it's sticking up on one side. He falls out onto the floor, gets up, falls over again, and says thank you from there. That must be Nils.

The second one's a stocky woman with short brown hair and a crooked nose. Jorunn. She holds on to your shoulder, puts one foot on the ground, and lets out a long breath.

"It's broken," she says. "The ankle. It was the running. I'm thirty-eight, and I've told him that I don't run."

"I'm sorry," Nils says. It sounds as if he's said it a lot. "There was a man shouting for help. I really thought there was a man."

- Tell him that anybody would have gone. -> nils_kind
- Tell him to help people who are easier to find next time. -> nils_joke

# nils_kind
bg vermilion_weald day
"You heard somebody who needed help, and you ran towards him," you say. "There are worse things to get wrong."

Nils looks at the floor. "It had hooves," he says.

"I know it did," Jorunn says. She sounds less angry than she'd like to. "Next time, look at the feet first."

-> way_out

# nils_joke
bg vermilion_weald day
"Next time, help somebody who's easier to find," you say. "There's always an old woman who can't reach something."

Nils laughs, and then he looks surprised that he did.

"Don't encourage him," Jorunn says. "He'll bring the old woman home with him."

-> way_out

# way_out
bg vermilion_weald day
=== if mp_way = trade: Follow Hodd out again… -> out_trade

? mp_way = front: There's only one way out that you know, and that's back past the front door. She can't walk that far. She can't really walk at all.

? mp_way = back: The crack in the wall is behind the barrels. She can hop that far. After that it's a long way home, and some of it's uphill.

- Carry Jorunn on your back, and go fast. [Athletics DC 12] -> pass: out_fast | fail: out_heard
- Put her between you and Nils, and go slowly. [1 hr] -> out_slow

# out_trade
bg vermilion_weald day
Hodd picks Jorunn up with one hand, and tucks her under his arm like a loaf of bread. She doesn't say a word. She looks at you from under there, all the way up through the tunnels, and you can see that there are going to be questions.

The crowd in the passage is still eating. One of them looks up, sees a troll with a soldier under his arm, and goes back to his bone. There's nothing strange about that.

Outside, Hodd puts her down on a root, very carefully, and pats her on the head.

"Come again," he tells you. "Bring elk."

Then he goes back in, before all of it's gone.

"Nobody is ever going to believe this," Jorunn says.

*(The trolls' larder will trade with the player at the Truce Cave from now on.)*

=== Walk back to the stumps… -> line

# out_fast
bg vermilion_weald day
She's heavier than she looks, and she's made entirely of elbows. You don't stop, and you don't look behind you.

? mp_way = front and !mp_killed: There's nobody at the front door. They've both gone to bed, just like you told them to.

? mp_way = front and mp_killed: The troll by the front door has one eye open. He sees you, and he shuts it again.

? mp_way = back: You have to push her through the crack in front of you, and Nils pulls. She tells you both exactly how it feels, in a whisper, the whole way.

Then there's daylight, and trees, and air that doesn't smell of beef.

=== Walk back to the stumps… -> line

# out_heard
bg vermilion_weald day
You get her up on your back, take three steps, and put your foot in a bucket.

It's a very loud bucket. Behind you, the snoring stops.

"Run," Jorunn says in your ear.

? mp_way = front: You run. Something's coming up the tunnel after you, and it's faster than you are. You're out under the roots and nearly into the trees when a bone as long as a fence post comes flying out of the hole and hits you in the back. But that's all that comes out. "Is not my turn to go [i]outside![/i]" somebody roars.

? mp_way = back: You push her into the crack in front of you, and Nils pulls. You're almost through when a hand as big as a shovel comes in after you and gets you by the leg. You kick it until it lets go. The rest of him can't follow. You can hear him trying.

*(The player loses 1d10 health. This can't kill him.)*

Nobody says anything until you can't hear it anymore.

"I told you," Jorunn says to Nils. "I [i]don't run.[/i]"

=== Walk back to the stumps… -> line

# out_slow
bg vermilion_weald day
set mp_slow
It's ten steps, and then a rest. Then it's ten more. Jorunn counts them out loud, in a whisper. Every time something snores, you all stand still and wait for it to do it again.

? mp_way = front and !mp_killed: There's nobody at the front door. They've both gone to bed, just like you told them to.

? mp_way = front and mp_killed: The troll by the front door has one eye open. He watches you go past at the speed of a snail, and he shuts it again.

? mp_way = back: It takes all three of you to get her through the crack. One of you is her, and she's the best at it.

When you finally come out between the trees, Nils sits down on the ground and puts his hand flat on the grass.

*(The forest rolls one of its random encounters on the way home.)*

=== Walk back to the stumps… -> line

# line
bg vermilion_weald day
[b]◈ THE STUMP LINE[/b]

Asta's at the line of stakes, right up against it, with the toes of her boots touching the iron. That's as far as she's allowed to go.

She sees you. Then she counts. You can see her lips moving, and it only goes up to three, but she does it twice.

She steps over the stakes.

"Corporal," Jorunn calls out, "you're on the wrong side of the line."

"I know where I am," Asta says. She puts Jorunn's other arm around her own neck, and she doesn't say anything else for a while. For her, that's a long time.

- Tell her how you got them out. -> line_how
- Give her a minute. -> line_wait

# line_how
bg vermilion_weald day
? mp_way = trade: "I bought them," you tell her. "From the troll who's in charge of the larder. He's called Hodd. He worries."

? mp_way = trade: She looks at Jorunn.

? mp_way = trade: "He patted me on the head," Jorunn says.

? mp_way = front and mp_killed: "I went in at the front door," you tell her. "There were two trolls on watch. One of them's still there. It wasn't his turn."

? mp_way = front and mp_killed: She opens her mouth, and shuts it again. "I don't know how to write that down," she says.

? mp_way = front and !mp_killed: "I went in at the front door," you tell her, "and I sent the trolls to bed."

? mp_way = front and !mp_killed: "You sent them to bed," Asta says. "I can't even get Nils to go to bed."

? mp_way = back: "There's a crack around the back," you tell her. "It comes out behind the barrels. They were hanging up between a cow and something I didn't ask about."

? mp_way = back: "Don't tell me what was in it," Asta says. "Actually, do. No. Don't."

-> letters

# line_wait
bg vermilion_weald day
You let her have it. Nils has sat down on a stump, with his face turned up to the sky. Jorunn's standing on one leg, and she's looking hard at a tree, so that she won't have to look at anybody else.

"Right," Asta says at last, and wipes her nose on her sleeve. "Right. Good."

-> letters

# letters
bg vermilion_weald day
set mp_paid
She reaches into her coat for the money, and the letters come out with it. They fall on the ground, and Nils picks them up before she can stop him.

"This one's to my mother," he says. He reads some of it. His ears go red. "It says I was brave."

"Give me that."

"And always cheerful."

"What does mine say?" Jorunn asks.

Nils turns over the page. "That you were never late."

Jorunn thinks about that. "Well," she says, "that's true."

Asta takes both the letters back, and tears them into small pieces. Then she gives you your eight silver marks, and holds on to your hand for longer than she needs to.

"I've got four more of those in my room," she says. "I'm going to burn them. I'm going to enjoy it. Thank you."

*(Eight silver marks. The Missing Patrol is finished. Jorunn and Nils are back at Harrock, and the notice comes down.)*
```
