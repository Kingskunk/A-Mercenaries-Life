# The Runaways · Playable draft

[Play from the beginning](/draft#file=drafts/the_runaways.md) · [Outline](../quests/the_runaways.md) · [Weald plan](../VERMILION_WEALD_PLAN.md)

## Playing it

Pick the result of each roll and fight. For another run, use **Start again**. Nothing here is in the live game.

- The notice goes up at Harrock after The Iron Posts, so the player already knows Sigrun, the camp and the woman with the shaved head. It needs an Insignia registered with House Karr, like the other jobs on that board. Hakon is in the yard from Morning to Dusk.
- Tick `ip_cured` if the player healed the man with the bitten leg in The Iron Posts. If he didn't, Inga has done it since.
- The player can leave at any time up to the reward hunters. They show up as soon as he's settled on a plan with Sigrun. After that he can still take as long as he likes with the coats.
- The camp pages are written for daylight. The Bone Heap is always at night. The forest picture stands in for both until the rooms have their own. Weather and light lines come from the dungeon.
- There's no way to hand the three over, as agreed in the outline.

**What lasts:** the three are dead on paper, they live in the camp, and the job is paid. How the coats were done, and how the hunters were sent off, only change the pages they're on.

```play
let name = Rowan
let known_names = Harrock, Sigrun, Hakon, Gudmund, Inga, Mikkel
let stand_ins = ip_cured
let ending_ignores = ru_asked_law, ru_asked_ten, ru_met_gudmund, ru_met_inga, ru_met_mikkel, ru_scare_tried, ru_hunt_fight, ru_bones

# start
bg harrock day
[b]◈ HARROCK[/b]

[b]The Runaways[/b]

There's a notice on the board with three names on it.

[i]Deserted from the Red Wardens: Gudmund, a carpenter, past fifty. Inga, small, black hair. Mikkel, eighteen, fair. Last seen going into the Weald. Two silver marks for each, dead or alive. Ask for Sergeant Hakon.[/i]

You can think of a place in the Weald where three people like that might go.

- Ask for Hakon. -> hakon
- Leave the notice where it is. -> leave_notice

# leave_notice
bg harrock day
You leave it on the board. If they're where you think they are, they're better off than they were here.

# hakon
bg harrock day
set met_hakon
You find him behind the wagon shed, sitting on an upturned bucket with a pile of grey coats beside him. He's a half-orc, somewhere in his late forties, bald, with grey-green skin and a broken left tusk. He's sewing up a sleeve. The needle looks tiny in his hand, but the stitches are small and very straight.

"I've come about the notice," you tell him. "The three who ran."

"Gudmund, Inga and Mikkel." He doesn't have to look at a list. "They went over the stumps one night, all together. I'd like to know where they are."

"It's the same money dead or alive. That's unusual."

"Alive is more work for everybody," Hakon says, and bites through the thread.

-> hakon_menu

# hakon_menu
bg harrock day
- if !ru_asked_law: Ask what happens to them if you bring them back. -> ask_law
- if !ru_asked_ten: Ask where he learned to sew like that. -> ask_ten
- Take the job. -> take_job
- Tell him you'll think about it. -> think

# ask_law
bg harrock day
set ru_asked_law
"Let's say I find them, and I walk them back in here," you say. "What happens then?"

"They hang. That's the law for deserters."

"All three? One of them's eighteen."

"I know how old he is." He picks up the next coat and looks for the hole. "The captain signs it. I'm the one who does it."

You look at his hands, and then you wish you hadn't.

"I don't think I'd sleep after that," you say.

"No," he says.

-> hakon_menu

# ask_ten
bg harrock day
set ru_asked_ten
"You've done that before," you say, nodding at the sleeve.

"I wore one of these for ten years. I stole a horse. If you didn't mend your own coat, you were cold." He holds the sleeve up and pulls on it. It doesn't give. "When my time was up, they gave me a better coat, and told me I could go home."

"And you stayed?"

"I didn't know anybody at home anymore." He starts on the next hole. "I did my ten years. I thought if I could do it, they could."

"Maybe they're not as stubborn as you are."

"Nobody is," he says.

-> hakon_menu

# think
bg harrock day
"Let me think about it," you tell him.

"Think as long as you want. I've got eleven more of these to do."

# take_job
bg harrock day
set ru_job
"I'll look for them," you say. "If they're dead, what do you need from me? I'm not carrying three people back here over my shoulder."

"Bring me the coats. I sewed their names into the collars myself." He looks up at you for the first time. He has brown eyes, and he looks tired. "That's all I need. Three coats with three names in them. I'm not going to ask for more than that."

It sounds as though he's picked those words carefully.

=== Walk out to Sigrun's camp… -> camp

# camp
bg vermilion_weald day
[b]◈ THE RUNAWAYS' CAMP[/b]

The woman with the shaved head opens the gate before you've knocked. Inside, there's a heap of rusty breastplates as high as your waist, and Sigrun's beside the fire, beating one of them flat.

"I need to talk to you about three people," you say.

"Which three?"

"Gudmund, Inga and Mikkel."

She puts the hammer down.

"They got here after you left," she says. "They're staying. If that's what you came about, you can turn around."

"It's what I came about. I haven't decided what I'm going to do about it yet. I'd like to meet them first."

Sigrun looks at you for a while, and then she picks the hammer up again. "Go on, then," she says. "You'll like them. That's the trouble."

-> camp_menu

# camp_menu
bg vermilion_weald day
- if !ru_met_gudmund: Talk to the old man who's working on the fence. -> gudmund
- if !ru_met_inga: Talk to the woman who's boiling rags by the fire. -> inga
- if !ru_met_mikkel: Talk to the lad who's digging behind the huts. -> mikkel
- if !ru_met_gudmund or !ru_met_inga or !ru_met_mikkel: Sit down with Sigrun and work out what to do. -> plan
=== if ru_met_gudmund and ru_met_inga and ru_met_mikkel: Sit down with Sigrun… -> plan

# gudmund
bg vermilion_weald day
set ru_met_gudmund
He's a round-shouldered man with a grey beard, and the tips of two of his fingers are missing. He's put his ear against one of the logs in the fence, and he's knocking on it.

"Gudmund?"

"Rotten," he says. "Not me. The log. Whoever put this up just stuck them in the ground. They didn't burn the ends first. In two years it'll all fall over."

"Did you tell them that?"

"I told them I'd do it again properly, and they gave me an axe." He seems very pleased about the axe. "I built a barn for a man once. A big one. He never paid me, so I couldn't pay what I owed, and that was ten years in the Wardens. I'm fifty-six. I did the sum."

"You'd have been an old man when you got out."

"I'd have been dead, son. They had me carrying a spear." He knocks on the next log, and listens. "This one's all right."

-> camp_menu

# inga
bg vermilion_weald day
set ru_met_inga
She's small, with black hair and brown skin, and she's pulling rags out of a pot with a stick. She has dark eyes, and they go straight to your hands, and then to your face.

"You're not hurt," Inga says. "Everybody who's come to talk to me so far has wanted something looked at."

"I'm only here to talk. Were you a healer before all this?"

"I worked for one. He was very good, and very expensive." She drops a rag over the line. "So I used to take medicine off his shelves for people who couldn't pay. I did it for three years before he counted the bottles."

? ip_cured: She nods at a man who's walking past with an armful of wood. "He showed me his leg as soon as I got here. He's prouder of that scar than most people are of their children. Was that you?"

? ip_cured: "It was. He screamed a lot less than I expected."

? !ip_cured: She nods at a man who's sitting by the fire with his leg up. "That was the first thing they showed me. There was a piece of a troll's tooth in there as long as my thumb. He'll walk on it again."

? !ip_cured: "I'm glad somebody got to him. He was in a bad way when I saw him."

"Would you do it again? The medicine?"

"Yes," she says. "I'd take more."

-> camp_menu

# mikkel
bg vermilion_weald day
set ru_met_mikkel
Behind the huts, a tall lad with straw-colored hair is turning over a strip of ground with a spade. He's sunburned all the way down the back of his neck. When he sees you, he holds the spade a bit tighter.

"Mikkel? I'm not here to take you anywhere."

"Oh," he says. "Good." He looks down at the dirt. "It's for beans. There's nowhere flat, and the trees take all the light, but if we cut down those two there, it'd be all right. My dad's field was worse than this."

"What did they give you ten years for?"

"I hit the tax collector. He was taking our cow." He goes red under the sunburn. "I only hit him once."

"It must've been a good one."

"He fell in the trough." He starts to smile, and then he stops. "Did you come from Harrock? Is Hakon angry with us?"

You think about the man on the bucket, with his needle and his pile of coats.

"I don't think he's angry," you say.

"He gave me his gloves. My first winter there. He said they were too small for him." Mikkel looks at his hands. "They were far too big for me. They can't have been too small for him."

-> camp_menu

# plan
bg vermilion_weald day
You sit down on the log across from Sigrun. She's stopped hammering.

"Well?" she says.

"They went looking for a fence to live behind, and they found one. I'd leave it at that. But Harrock won't. There'll be another notice, and the next man who reads it might not stop to talk."

"So what do we do?"

"They have to be dead."

It gets very quiet around the fire.

"On paper," you say quickly. "Hakon sewed their names into their coats. He told me that's all he needs. Three coats, and he can stop looking for them."

Sigrun thinks about it. "Would he believe it?"

"I think he'd like to."

The woman with the shaved head comes over from the gate, walking fast. "There are three men outside," she says to you. "They've got a rope with them. They say they're friends of yours."

"I haven't got three friends."

"No," she says. "I didn't think so."

=== Go out and talk to them… -> hunters

# hunters
bg vermilion_weald day
set ru_hunters
There are three of them, standing in a half circle around the gate. In the middle there's a big human with a yellow beard and an axe. The half-elf on his left has the rope over one shoulder, and a sword. The one on the right is a thin human with a bow, and he's stayed well back.

"You walk fast," the man with the beard says. "We nearly lost you twice."

"I'd have slowed down if you'd said hello."

"We can read too. Three names, two marks each." He grins. "We've been sitting out here for a while. Somebody in there keeps shouting for a Mikkel. So we'll take the three of them off your hands, and you can have two marks for showing us the way."

Behind you, the woman with the shaved head has come out as well. She shuts the gate, and leans on her spear.

"There are thirty people in there," she says to you under her breath. "And there's me."

- Tell them what thirty people with spears will do to them. [Intimidation DC 13] -> pass: scare_good | fail: scare_bad
- Tell them they've got the wrong Mikkel. [Deception DC 13] -> pass: lie_good | fail: lie_bad
- Tell them they aren't getting anybody, and get ready. -> hunters_fight

# scare_good
bg vermilion_weald day
"Three of you," you say. "That's a brave number. There are thirty people behind this fence, and every one of them hangs if you get home. Have you thought about what they'd do to stop that? I have. I'd start running."

Right on time, somebody on the other side starts beating on a breastplate with a hammer. Somebody else joins in. The man with the bow is already walking backwards.

"It's six marks," the half-elf says to the man with the beard. "It's only six marks."

-> hunters_gone_talk

# scare_bad
bg vermilion_weald day
"There are thirty people behind this fence," you say, "and every one of them hangs if you get home. Have you thought about what they'd do to stop that?"

"I've thought about it," the man with the beard says. "I thought that if they were any good at fighting, they wouldn't have run away."

He swings the axe down off his shoulder.

=== Defend the gate… -> hunters_fight

# lie_good
bg vermilion_weald day
"You heard somebody shouting for Mikkel," you say. "Half the men in Stenmark are called Mikkel. This one's forty, and he burns the soup."

"So where are the ones on the notice?"

"They were here. Nobody would let them in, so they went south, down the Spear Road. They had a day's start on me, and I've just wasted an hour on soup." You sigh. "I suppose you'll get there first. You look quicker than I am."

You can see him trying not to look pleased.

"Bad luck, friend," he says.

They leave at a run. The woman with the shaved head watches them until they're out of sight.

"Our Mikkel can't cook at all," she says.

-> hunters_gone

# lie_bad
bg vermilion_weald day
"You heard somebody shouting for Mikkel," you say. "Half the men in Stenmark are called Mikkel. This one's forty, and he burns the soup."

On the other side of the fence, a woman's voice shouts, "Mikkel! Put that spade down and come inside! They're after you!"

Nobody says anything for a moment.

"He's digging for onions," you try.

The man with the beard swings the axe down off his shoulder.

=== Defend the gate… -> hunters_fight

# hunters_fight
bg vermilion_weald day
set ru_hunt_fight
"You're not getting anybody," you tell him.

"I told them it'd be like this," the woman with the shaved head says, and she lowers her spear. "I'm Embla, by the way. I thought you should know, in case one of us dies."

*(Enemy 1 · the man with the yellow beard · axeman · gender: m · not a boss. Enemy 2 · the half-elf with the rope · swordsman · gender: m · not a boss. Enemy 3 · the thin man with the bow · archer · gender: m · not a boss. Ally 1 · Embla · spearman · gender: f. Player at 3, Embla at 3, axeman and swordsman at 4, archer at 6. Cover at 2, the gate behind them. The player can die. When two of the three are down, the last one gives up.)*

=== Fight them… -> Win: hunters_beaten | Lose: dead

# dead
You don't get up again.

*(The normal death screen. Start again to try another way.)*

# hunters_beaten
bg vermilion_weald day
set met_embla
The last one throws his weapon down and holds up both hands. He's breathing so hard that he can't talk.

"Pick up your friends," you tell him. "There's nothing here for you to sell. By the time you get to Harrock, those three will be dead, and the notice will be gone. Nobody pays for dead people twice."

He thinks about it, and he nods. Then he goes to see which of his friends can walk.

-> hunters_gone

# hunters_gone_talk
bg vermilion_weald day
"And there won't be six marks for long," you tell them. "By the time you get to Harrock, those three will be dead, and the notice will be gone. Nobody pays for dead people twice."

The man with the beard looks at the fence, and at the spear, and at you. Then he turns around, and the other two have to hurry to catch up with him.

"I'd have liked to see if you could really do all that," the woman with the shaved head says.

-> hunters_gone

# hunters_gone
bg vermilion_weald day
? !met_embla: She holds out her hand. "I'm Embla. I should probably stop pointing spears at you."

? !met_embla: "I was starting to take it personally," you say.

? met_embla: Embla wipes her spear on the grass, and holds the gate open for you.

set met_embla

Inside, everybody's standing around the fire, and nobody's sitting down. There are three grey coats folded up on the log where you were sitting before. Gudmund, Inga and Mikkel are beside them, in their shirts.

"Sigrun told us," Inga says. "How do we want to die?"

- Say that something has to have eaten them. -> die_eaten
- Tell her she's taking it very well. -> die_well
- Ask what usually kills people out here. -> die_ask

# die_eaten
bg vermilion_weald day
"Something has to have eaten you," you say. "He'd expect that out here."

"All three of us?" Mikkel says.

"It was very hungry."

-> coats_menu

# die_well
bg vermilion_weald day
"You're taking this very well," you tell her.

"I've been sentenced to ten years of it," Inga says. "At least this way I only have to do it once."

-> coats_menu

# die_ask
bg vermilion_weald day
"What usually kills people out here?" you ask.

Half the camp answers at the same time. It's a long list. You only catch the trolls, the spiders and something about a goose.

-> coats_menu

# coats_menu
bg vermilion_weald day
"There's a big heap of bones near the warren, where the trolls throw them," Sigrun says. "Something comes at night and chews on them. It'd chew on a coat, if it smelled right."

"Or I could do it here," Inga says. "I've sewn up enough bites. I know what they look like."

Gudmund's turning his coat over in his hands. "He sewed these himself, you know," he says. "He isn't a stupid man."

- Leave the coats at the heap of bones tonight, and let the beast do it. -> bones
- Let Inga show you how to tear them. [Medicine DC 12] [1 hr] -> pass: tear_good | fail: tear_bad
- Take the coats as they are, and tell Hakon the truth. -> coats_whole

# tear_good
bg vermilion_weald day
set ru_coats = torn
Inga finds a pair of pliers and two old spear points. She shows you where the teeth would go in, and which way the cloth would rip if somebody was trying to get away. You do the pulling. She stops you twice, because you're being too neat.

Somebody's been saving a bowl of pig's blood for sausages. They don't get their sausages.

When you've finished, Mikkel looks at his coat, and then he goes and stands a bit further away from it.

-> gloves

# tear_bad
bg vermilion_weald day
set ru_coats = cut
Inga shows you where the teeth would go in, and which way the cloth would rip. It sounds easy when she says it. But it's good thick wool, and it doesn't want to tear. In the end you have to start every hole with a knife.

She holds up the last one, and the light comes through a row of tidy little slits.

"It's been eaten by something with very good manners," she says.

-> gloves

# coats_whole
bg vermilion_weald day
set ru_coats = whole
"I think I'll just tell him," you say.

Everybody starts talking at once. Sigrun holds up her hand until they stop.

"If you're wrong about him," she says, "he'll come here with forty soldiers."

"He told me he wanted three coats with three names in them, and that he wouldn't ask for more than that. I don't think he wants to know. I think he wants to stop."

"He's right," Mikkel says quietly, from the back. "Hakon wouldn't do that."

Sigrun doesn't look happy about it, but she folds up the coats and gives them to you.

-> gloves

# bones
bg vermilion_weald day
set ru_bones
"Let's give them to the beast, then," you say. "It knows what it's doing."

"I'm coming with you," Embla says. "I've always wanted to see that thing."

"Nobody wants to see that thing," Sigrun says. But she cuts up half a goat for you, and you spend the rest of the day rubbing it into the coats.

=== Carry the coats out to the heap of bones after dark… -> bone_heap

# bone_heap
bg vermilion_weald night
[b]◈ THE BONE HEAP[/b]

You smell it before you see it. The heap is higher than a house, and it's all bones: sheep, deer, cows, and some that you don't look at for very long. You throw the three coats down at the bottom of it and hide behind a fallen tree with Embla.

For an hour, nothing happens.

"Help!" a man shouts, out in the dark. "Over here! Help!"

Embla starts to get up. You grab her arm.

"Help!" he shouts again. "Over here! Help!" It's the same voice, and the same words, in exactly the same way. Then he does it a third time, and something the size of a horse walks out from behind the bones with its mouth open. It has the legs of a stag, and the head of an enormous badger.

"That's not a man," Embla whispers.

It puts its nose down, and finds the coats.

- Lie still and let it chew. [Stealth DC 13] -> pass: beast_good | fail: beast_bad
- Drive it off once it's made enough holes. -> beast_fight

# beast_good
bg vermilion_weald night
You don't move, and you don't breathe much either. It doesn't have teeth, only two long ridges of bone, and they go through the wool like shears. It shakes the biggest coat from side to side. Then it finds out that there's nobody in there.

It spits the coat out. "Over here," it says sadly, in the man's voice, and it walks away into the trees.

You count to a hundred before you go and pick up the pieces. All three collars are still there.

"I'm never telling anybody I saw that," Embla says. "They wouldn't believe me."

set ru_coats = torn

=== Go back to the camp, and sleep there until morning… -> gloves_morning

# beast_bad
bg vermilion_weald night
You shift your weight, and a rib snaps under your knee.

It lifts its head. Half of Gudmund's coat is hanging out of its mouth.

"Over here!" it shouts happily, in the man's voice, and then it comes straight at you.

*(Enemy 1 · the beast · leucrotta · gender: none · boss (combat_boss_slot 1). 67 HP and one attack a turn, as in Double Watch. Ally 1 · Embla · spearman · gender: f. Player at 3, Embla at 3, the beast at 5. It acts first. Cover at 2, difficult ground at 4. The player can die.)*

=== Get up and fight… -> Win: beast_beaten | Lose: dead

# beast_fight
bg vermilion_weald night
You let it chew until all three coats are in rags. Then you stand up, before there's nothing left to take home.

"That's enough!" you shout.

"That's enough!" it shouts back. It sounds exactly like you.

*(Enemy 1 · the beast · leucrotta · gender: none · boss (combat_boss_slot 1). 67 HP and one attack a turn, as in Double Watch. Ally 1 · Embla · spearman · gender: f. Player at 3, Embla at 3, the beast at 6. Normal initiative. Cover at 2, difficult ground at 4. The player can die.)*

=== Fight it for the coats… -> Win: beast_beaten | Lose: dead

# beast_beaten
bg vermilion_weald night
set ru_coats = torn
It falls down in front of the heap, with all the others.

Embla sits down on the fallen tree. Her hands are shaking, and she's laughing. "I said I wanted to see it," she says. "I've seen it now."

You go and pick up what's left of the coats. They look terrible, which is just what you wanted. All three collars are still there.

*(The beast can be harvested for its hide.)*

=== Go back to the camp, and sleep there until morning… -> gloves_morning

# gloves_morning
bg vermilion_weald day
[b]◈ THE RUNAWAYS' CAMP[/b]

In the morning you put the coats down next to the fire. Gudmund picks his up and puts his whole arm through the back of it.

"Well," he says. "I wouldn't have liked that at all."

-> gloves

# gloves
bg vermilion_weald day
You roll up the coats and tie them. You're nearly at the gate when Mikkel comes running after you. He's holding a pair of thick leather gloves. They've been mended, with small straight stitches, and somebody's cleaned them.

"Can you give these back to Hakon?" he says.

? !ru_met_mikkel: "Are they his?"

? !ru_met_mikkel: "He gave me them, my first winter there. He said they were too small for him." Mikkel looks down at them. "They weren't. They were far too big for me."

"Mikkel, if I give him those, he'll know."

"Yes," he says.

You look at him, and he looks back at you. He's gone red, but he doesn't take them back.

You put the gloves inside the coats.

=== Walk back to Harrock… -> report

# report
bg harrock day
[b]◈ HARROCK[/b]

Hakon isn't sewing. He's sitting at the table in the back of the wagon shed with a book in front of him, and he closes it when you come in.

"Did you find them?"

You put the bundle on the table. He unties it and lays the coats out next to each other, very straight, the way you'd lay out people. He turns over each of the collars and reads the names.

? ru_coats = torn: There isn't much left apart from the collars. He puts his finger through one of the holes.

? ru_coats = cut: He holds one of them up to the light, and looks at you through a row of tidy little slits.

? ru_coats = whole: There isn't a mark on any of them.

- if ru_coats = torn: Tell him that a beast got them, and that it was quick. -> say_torn
- if ru_coats = torn: Tell him that you're sorry. -> say_sorry
- if ru_coats = cut: Tell him that it was trolls. -> say_cut
- if ru_coats = cut: Wait and see what he says. -> wait_cut
- if ru_coats = whole: Tell him that they're alive. -> say_alive
- if ru_coats = whole: Tell him that they won't be needing these anymore. -> say_whole

# say_torn
bg harrock day
"There's a beast near the trolls' warren," you say. "It copies people's voices. They'd have gone to help somebody. It would've been quick."

"They would have," Hakon says. "Gone to help."

-> find_gloves

# say_sorry
bg harrock day
"I'm sorry," you say. "I met a few people who knew them. They all said they were good company."

"They were," Hakon says.

-> find_gloves

# say_cut
bg harrock day
"Trolls," you say.

"Trolls," he says. He puts the coat down again. "I've never met a troll who used a knife."

You can't think of a good answer to that, so you leave it alone.

-> find_gloves

# wait_cut
bg harrock day
You wait. He looks at the slits for a long time.

"I've been sewing up these coats for twenty years," he says at last. "I know what a knife does to one."

"I'm sure you do," you say.

-> find_gloves

# say_alive
bg harrock day
"Hakon," you say, "they're all still..."

"It's very loud in here," he says. It isn't. There's nobody else in the shed. "I didn't hear any of that. You were telling me that you found three coats."

"I found three coats," you say.

"That's what I thought you said."

-> find_gloves

# say_whole
bg harrock day
"They won't be needing these anymore," you tell him.

He looks up at you. You look right back at him.

"No," he says slowly. "I don't suppose they will."

-> find_gloves

# find_gloves
bg harrock day
Then he lifts up the last coat, and the gloves fall out.

He picks them up and turns them over. He looks at the stitches, and he runs his thumb along the leather. Somebody's rubbed fat into it, to keep it soft.

? ru_coats = torn: "There aren't any holes in these," he says.

? ru_coats = torn: "No," you say. "There aren't."

? ru_coats = cut: "Did the trolls clean these?" he asks.

? ru_coats = cut: "They must have," you say.

? ru_coats = whole: "He's looked after them," he says.

? ru_coats = whole: "He has," you say.

Hakon puts them on. They fit him perfectly. Then he takes them off again, because he can't hold a pen in them, and he opens the book.

-> write_names

# write_names
bg harrock day
He writes slowly. Gudmund. Inga. Mikkel. After each name he writes the same word, and he blows on the ink to dry it.

"That's that," he says. "I'll take the notice down."

"Have they got families? Somebody will have to tell them."

"I'll go and see them myself."

"What are you going to say?"

"I'm going to tell them not to spend any money on a funeral." He counts out six silver marks, and pushes them across the table.

? ru_coats = whole: You push them back. "I didn't do anything for that," you say.

? ru_coats = whole: "Take it," he says. "If a notice comes down and nobody's been paid, somebody asks why."

? ru_coats != whole: "That's a lot of money for three old coats," you say.

? ru_coats != whole: "It's the cheapest thing I've bought all year," he says.

-> done

# done
bg harrock day
set ru_done
When you get to the door, you look back. He's put the gloves on again. He's picked up the smallest of the coats, and he's looking for the needle.

*(Six silver marks. The Runaways is finished. Harrock has stopped looking for Gudmund, Inga and Mikkel, and the camp has a carpenter, a healer's helper and a farmer.)*
```
