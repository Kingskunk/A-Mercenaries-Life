# The Gathering Hall · Playable Draft (Reedmere)

Play this from the Story Boards server (`/draft#file=drafts/flax_hall.md`). The settlement plan is `REEDMERE_SETTLEMENT_PLAN.md`.

The long brick barn by the pump, where Reedmere beats its flax. Ysanne Rushby, the village head, works at a bench in the middle of it. On the first visit, Emeric Maddern and Tobiah Loomis are arguing over her head about a cart. No quest starts here. This is the last place Reedmere needs.

## The argument, in short

Emeric lends his cart to anybody who asks. Tobiah's two boys, six and four, kicked the block out from under its wheel at the top of the hill and rode it down the street into the reeds. Nobody was hurt. A wheel is broken. Emeric sounds angry about the cart, and it turns out that he isn't.

**Nobody in this scene talks about clay, the war or how the village was rebuilt** (the designer, 2026-12-25: the landing and the inn have covered them). People here talk about their own lives.

## Stand-ins for things the game tracks

- `season` and `sky` stand for `current_season` and the weather. The start pages set them.
- `met_tobiah`: the player has already talked to Tobiah at the Clay Landing.
- `met_ysanne`, `seen_board` and the `talked_` and `asked_` flags would become `rm_fh_` variables.

## The three of them

Full profiles are in the settlement plan. In this scene:

- **Ysanne** gives short, plain orders and doesn't soften anything. She means every word literally. She forgets how fast humans get old.
- **Emeric** speaks in full, formal sentences and uses titles. The angrier he is, the more polite he gets.
- **Tobiah** runs on, breaks off and starts again, as he does at the landing.
- **None of them is joking.** The jokes are the player's, and he drops them when the subject is serious.

## Notes for the build

- Open Morning through Afternoon. Shut from dusk, on the rest day and in dangerous weather.
- Waiting works here. No fresh water and no cooking.
- The player's opinion about the cart, and about Ysanne's bread, isn't remembered.
- The hall brings the notice board (`rm`), the Town card and a map shortcut.
- **If the player meets Tobiah here first,** the landing needs one new line, because its first meeting is also where his two boys are pointed out.
- The return line about Ysanne follows the season in this draft. The build would rotate the four by the hour.
- Tobiah has no talk menu here. His three questions are at the landing.
- The lorebook gets entries for Ysanne and Emeric, and a paragraph on the hall.
- **New here, not in the plan:** the argument is about a cart instead of a field. Ysanne sleeps four hours a night, and bakes bad bread for the rest of it. Emeric is a widower with a grandchild on the way. The plan's topics about the street, the war, the fields and the first house are dropped.

```play
let name = Rowan

# start
[b]THE GATHERING HALL · PLAY DRAFT[/b]

Pick a season first.

- Autumn. This is when most players first arrive. -> s_autumn
- Winter. The barn is at its loudest. -> s_winter
- Spring. -> s_spring
- Summer. -> s_summer

# s_autumn
set season = autumn
-> pick_sky

# s_winter
set season = winter
-> pick_sky

# s_spring
set season = spring
-> pick_sky

# s_summer
set season = summer
-> pick_sky

# pick_sky
And the weather?

- Clear. -> w_clear
- Rain. -> w_rain
- Fog. -> w_fog
- Snow. -> w_snow
- See the hall when it's shut. -> shut

# w_clear
set sky = clear
-> pick_past

# w_rain
set sky = rain
-> pick_past

# w_fog
set sky = fog
-> pick_past

# w_snow
set sky = snow
-> pick_past

# pick_past
What has happened before you walk in?

- Nothing. You've come straight here. -> hall
- You've met Tobiah at the landing. -> past_tobiah

# past_tobiah
set met_tobiah
-> hall



# shut
Rest day: The big barn doors are barred for the rest day, and for once there isn't a sound behind them.

Evening or night: The barn doors are barred. Through the gap between them there's only the dark, and a smell of dust and straw.

Storm: The barn doors are barred, and a cart has been pushed up against them to stop them blowing in. Nobody answers your knock.

Closing while you're inside: Ysanne puts down her blade, and the other benches stop one after another. Everybody walks out together, and she bars the doors.

- Go back to the start. -> start

# hall
[b]◈ THE GATHERING HALL[/b]

? !met_ysanne: The barn is one enormous room. Workbenches run down both sides of it, and the loft overhead is stuffed with flax, right up to the tiles. The air is so thick with dust that you can taste it. There's a notice board on the wall just inside the doors.
? met_ysanne: The benches run down both sides of the barn, under a loft full of flax. The notice board is on the wall just inside the doors.

? sky = rain: Rain drums on the whole long roof.
? sky = fog: Fog comes in through the slats of the loft and mixes with the dust.
? sky = snow: A little snow blows in through the slats of the loft and melts before it reaches the floor.

? season = winter: Every bench is taken. There must be a hundred people in here, all beating flax with wooden blades. You can feel it through the floor.
? season = spring: Most of the benches are empty now. About twenty people are beating the last of the flax with wooden blades, and hurrying to be finished with it.
? season = summer: Half the benches have been turned upside down to be mended, and people are hammering from one end of the barn to the other.
? season = autumn: The first flax out of the ponds has dried, and about twenty people are beating it with wooden blades. The smell has come in with it.

? met_ysanne: [i]One of these, by the hour:[/i]
? met_ysanne and season = autumn: Tobiah and Emeric are on either side of Ysanne's bench again, with a bundle of flax each. They're still arguing, but they're nearly keeping time.
? met_ysanne and season = winter: Ysanne is at her bench in the middle, and four people are standing around it to talk to her. She has given all of them something to hold.
? met_ysanne and season = spring: Ysanne has stopped beside a boy at one of the benches. She moves his hand an inch along the blade and walks on.
? met_ysanne and season = summer: Ysanne is at her bench, working through the last of the old flax. A man asks her something, and she answers him in one word.

? met_ysanne and (!asked_cart or !asked_coat or !asked_horse): Emeric is at a table by the doors, where the light is best.

? !met_ysanne: An elf is working at a bench in the middle of it all. She's tall and lean, with weathered brown skin, and there's silver in her cropped black hair. You'd call her forty-five, if she were human. Her boots come all the way up to her thighs. Two men are standing on either side of her, shouting at each other over her head.

? !met_ysanne and !met_tobiah: One is somewhere in his late twenties, thickset, with dark brown skin, a shaved head and a short black beard. The other must be nearly seventy. He's tall and thin and stands very straight, with a trimmed white beard and a good blue coat buttoned up to his neck.
? !met_ysanne and met_tobiah: One of them is Tobiah. The other must be nearly seventy. He's tall and thin and stands very straight, with a trimmed white beard and a good blue coat buttoned up to his neck.

? !met_ysanne and !met_tobiah: "It's one wheel, Emeric!" shouts the younger one. "I'll fix it! I'll have it done tomorrow!"
? !met_ysanne and met_tobiah: "It's one wheel, Emeric!" shouts Tobiah. "I'll fix it! I'll have it done tomorrow!"

? !met_ysanne: "That is what you said about the gate, Master Loomis," says the older man, barely raising his voice over the noise.

? !met_ysanne and !met_tobiah: "What?" the younger one shouts, leaning across the bench.
? !met_ysanne and met_tobiah: "What?" Tobiah shouts, leaning across the bench.

? !met_ysanne: The elf goes on working. She could be waiting for the rain to stop.
-> hall_menu

# hall_menu
- if !met_ysanne: "Is this a bad time?" -> first_bad
- if !met_ysanne: Read the notice board until they've finished. -> first_board
- if !met_ysanne: Go closer. You want to hear how this ends. -> first_near
- if met_ysanne: Look over the notice board. [~5 min] -> board
- if met_ysanne and (!asked_night or !asked_desk or !asked_long): Talk with Ysanne. [~5 min] -> ysanne
- if met_ysanne and (!asked_cart or !asked_coat or !asked_horse): Talk with Emeric. [~5 min] -> emeric
- if met_ysanne: Go back out to the street. -> out

# first_bad
"Is this a bad time?" you ask.

"It's the usual time," says the elf.
-> hold

# first_board
You get as far as the first notice. It's furry with dust, and you have to blow on it before you can read a word.

"You," says somebody behind you. "By the board."
-> hold

# first_near
You go and stand at the end of the bench, where you can see both of their faces. The elf looks round to find out who's in her light.
-> hold

# hold
"You've got hands," she tells you. "Hold this."

It's one end of a bundle of flax. She brings a flat wooden blade down on the middle of it, and a cloud of dust and broken straw goes up your nose. Then she takes two more blades off the bench and holds them out, one to each side.

"You two, grab one," she says. "Talk while you work."

? !met_tobiah: The younger man starts on his bundle at once. The man called Emeric looks down at his good coat. Then he takes a blade too.
? met_tobiah: Tobiah gives you a nod and starts on his bundle at once. The man called Emeric looks down at his good coat. Then he takes a blade too.

It turns out that nobody can shout and do this at the same time. After a dozen strokes they're both too short of breath.

- "What's this about, anyway? A wheel?" -> why_wheel
- "You've done this to them before, haven't you?" -> why_before
- Hold on tight and mind your fingers. -> why_quiet

# why_wheel
"What's this about, anyway?" you ask. "A wheel?"

"There was a cart attached to it," says Emeric, between strokes.
-> argue

# why_before
"You've done this to them before, haven't you?" you ask the elf.

"Every time," she says. "Hold it tighter."
-> argue

# why_quiet
You hold on tight. The blade comes down a hand's width from your thumb, over and over, in exactly the same place.
-> argue

# argue
? !met_tobiah: "It was my boys," the younger one tells you. "They're six and four. He lends us his cart, and he'd left it up by the inn with a block under the wheel. And they, well... they kicked the block out."
? met_tobiah: "It was my boys," Tobiah tells you. "He lends us his cart, and he'd left it up by the inn with a block under the wheel. And they, well... they kicked the block out."

You think of the street outside. It's a long hill, and there isn't one bend in it. "How far did it get?"

"The reeds," says Emeric.

"All the way? With nobody hurt?"

"They were sitting in it, sir."

The blades stop. "I know they were," says the father. "I saw it go past the house. I ran after it, and I couldn't..." He wipes his face with the back of his arm. "I'll mend the wheel, Emeric. I said I would."

"I do not care about the wheel!" It's the first thing Emeric has said without being polite. He looks more surprised by it than anyone. "I set that block myself," he says. "I should have used two."

The elf looks at you across the bundle. "You don't know any of us," she says. "What would you do?"

- "Make the boys work it off. They'll remember that." -> say_work
- "Nothing. Looks to me like everybody's been scared enough." -> say_enough
- "I'd ask the boys if it was worth it." -> say_worth

# say_work
"Make the boys work it off," you say. "They'll remember that longer than any shouting."

"The little one's four," says their father.

"Then he can carry small things."
-> first_end

# say_enough
"Nothing," you say. "Looks to me like everybody's been scared enough."

"The boys haven't," says their father. "They asked me if they could do it again."
-> first_end

# say_worth
"I'd ask the boys if it was worth it," you say. "I'd have done the same at six."

"I believe I would have as well," says Emeric, very quietly.

Their father stares at him.
-> first_end

# first_end
"They can sweep in here every morning until the wheel's mended," says the elf. "I'll be watching them, so nobody else has to. Emeric will buy a chain. That's all."

It seems to be. The two men look at each other, and then at what they've got in their hands. The straw has dropped off in splinters, and the flax that's left is long, pale and soft.

? !met_tobiah: The younger man wipes his palm on his jerkin and claps you on the shoulder. "Tobiah," he says. "Tobiah Loomis. You'll find me down at the landing. If two boys tell you they're allowed on something, they aren't."
? met_tobiah: Tobiah claps you on the shoulder. Then he shakes Emeric's hand, and holds on to it a bit longer than he needs to.

? !met_tobiah: The older man gives you a small bow. "Emeric Maddern. I am sorry you had to hear me shout. If you have time to talk, I am usually at the table by the doors."
? met_tobiah: "Emeric Maddern," the older man tells you, with a small bow. "I am sorry you had to hear me shout. If you have time to talk, I am usually at the table by the doors."

"Ysanne Rushby," says the elf. "I'm the village head. You can let go now."

You look down. You're still holding on to the bundle. "${name}," you say. "I'd shake your hand, but both of mine are full."

"What can you do, ${name}?"

"Most things, if somebody's paying."

"Then read the board," says Ysanne.
set met_ysanne
set met_tobiah
-> hall_menu

# board
[b]◈ THE GATHERING HALL: NOTICE BOARD[/b]

The dust gets on everything here, but the middle of the board has been wiped clean by people's sleeves. Village business is pinned along the top, and paid work along the bottom.

(The game's shared notice board opens here.)

- Step away from the board. -> hall_menu

# ysanne
? !talked_ysanne: You walk over to Ysanne's bench. She pushes one end of a bundle across to you before you can open your mouth.

? !talked_ysanne: "I only came to talk," you say.

? !talked_ysanne: "You can do both," says Ysanne.

? talked_ysanne: You go over to Ysanne's bench and pick up the other end of her bundle without being asked. She looks at your hands and moves one of them along a bit.
set talked_ysanne
-> ysanne_menu

# ysanne_menu
- once if !asked_night: "You look like you've been up all night." -> y_night
- once if !asked_desk: "I was expecting a desk." -> y_desk
- once if !asked_long: "How long have you been village head?" -> y_long
- if !asked_night or !asked_desk or !asked_long: Put down your end of the bundle. -> ysanne_end
- if asked_night and asked_desk and asked_long: The bundle is finished. Give it back to her. -> ysanne_done

# y_night
set asked_night
"You look like you've been up all night," you say.

"I have. I only need four hours." Ysanne brings the blade down. "Everybody else is in bed until dawn, so I bake."

"For the inn?"

"For whoever's got a doorstep. I leave the loaves outside before it gets light. Never told anyone it's me."

"What do they say about it?"

"Nothing. Not one word." She reaches under the bench, takes half a loaf out of a cloth, and breaks a piece off for you. It takes her two tries. "Is it any good?"

It's like biting a roof tile. There's a lot of salt in it.

- "No. It's terrible. I'm sorry." -> bread_true
- "It's very filling." -> bread_kind

# bread_true
"No," you say, when you've got it down. "It's terrible. I'm sorry."

Ysanne looks at the loaf. "How long do you think they've known it was me?"

"Since the first one, probably."

"That was twenty years ago." She wraps the rest of it up again. You'd expected her to be angry, but she looks more like somebody who's just been let off something. "Dorrit can bake," she says. "I'll ask her what I'm doing wrong."
-> ysanne_menu

# bread_kind
"It's very filling," you say, when you can say anything.

"Good. It's meant to be," says Ysanne, and gives you the rest of the loaf. You thank her, and she waves it away as if you'd said something rude.
-> ysanne_menu

# y_desk
set asked_desk
"I was expecting a desk," you say. "And somebody in front of it, telling me to wait."

"Got one at home. If I sat at it, people would bring me paper. Here, they pick something up."

"I noticed that. I've got straw down my neck."

"You were quicker than most. Last man who came to see me from Dunmow held his bundle like a baby."

"What did he want?"

"To know how many chickens we have." Ysanne turns the flax over. "Told him to go and count them. It took him three days, because he kept stopping to talk to the same woman. They live at the bottom of the street now."

"So how many chickens have you got?"

"He never finished," says Ysanne.
-> ysanne_menu

# y_long
set asked_long
"How long have you been village head?" you ask.

"Since before Emeric was born."

You look over at the white beard and the straight back. "He must be nearly seventy."

"Is he?" She looks at him too, for longer than you expected. "He was a careful little boy. He used to fold his coat before he'd climb a tree."

"Do they all still look like little boys to you?"

"Most of them. Told a man off last week for running in here. He's a grandfather." The blade comes down, and she moves the bundle along. "I went to see Loomis last spring, about a ladder I'd lent him. Not Tobiah. His father. I'd already knocked before I remembered. He'd been dead three years. I was at the funeral."

"What did you say to them?"

"That I'd come about the ladder. Tobiah's wife gave me some soup."

You pull your end of the bundle tight, so that she can go on.
-> ysanne_menu

# ysanne_end
You put your end down. Ysanne nods, and calls over a girl who was only walking past to come and hold it.
-> hall_menu

# ysanne_done
Ysanne holds the bundle up to the light and looks along it. "That's good," she says. "You can come back."
-> hall_menu

# emeric
? !talked_emeric: Emeric is sorting finished flax into three piles, and holding every handful up to the light first. He stands up when he sees you coming.

? !talked_emeric: "Good day, Master ${name}," he says. "Please, sit down."

? !talked_emeric: He waits until you've done it before he sits down himself. Master ${name} has a nice sound to it, you decide.

? talked_emeric: Emeric stands up for you, asks after your health, and waits for you to sit down first.
set talked_emeric
-> emeric_menu

# emeric_menu
- once if !asked_cart: "Do you lend that cart to everybody?" -> e_cart
- once if !asked_coat: "That's a nice coat to be wearing in a barn." -> e_coat
- once if !asked_horse: "What have you got under the table?" -> e_horse
- if !asked_cart or !asked_coat or !asked_horse: Leave him to his sorting. -> emeric_end
- if asked_cart and asked_coat and asked_horse: Somebody is waiting to speak to him. Get up. -> emeric_done

# e_cart
set asked_cart
"Do you lend that cart to everybody?" you ask.

"To anybody who needs it. I only have one pair of hands, and it would just stand in the yard all day." Emeric lays a handful of flax on the middle pile. "They bring it back in the evening."

"And do they stop for a drink, when they do?"

"They are tired. They want their own suppers." He picks up the next handful. "My wife used to ask them in. She could get anybody to sit down. Since she died, I still cook for two. I have never learned how to make less."

"What do you do with the rest?"

"I have it for breakfast."

You think of him in a clean collar, eating cold supper by himself. "Then ask them in," you say. "They probably think you're too grand for them."

"I?" says Emeric. He's so surprised that he forgets to put the flax down. "I thought that they did not care for me."
-> emeric_menu

# e_coat
set asked_coat
"That's a nice coat to be wearing in a barn," you say.

"My daughter chose it." He brushes some dust off one cuff. "She told me I had started to dress like a scarecrow. I am afraid she was right."

"So she bought you a coat. It's a good one, too."

"I was told to wear it every day, and not to save it for best. So I do as I am told." Emeric does the other cuff. "I was saving a good many things for best. There was a bottle of wine from our wedding. When my wife was ill, I went to open it for her, and it had turned to vinegar."

"I'm sorry," you say. "What did she say?"

"She laughed until she coughed. She made me promise to drink the next one while it was good."

"And have you?"

"Not yet," says Emeric. He thinks about it. "I have the wine. I have only been waiting for a reason."

"You're wearing the coat," you say. "That'll do."
-> emeric_menu

# e_horse
set asked_horse
"What have you got under the table?" you ask. There's a cloth down there, by his feet, with a small knife lying on it.

Emeric looks both ways down the barn, and then he puts something on the table between you. It's made of wood. It has four legs, and a head at one end. "My daughter is expecting a child," he says. "What would you say it is?"

You take your time. "A dog?"

"It is a horse."

"It's a good, solid horse," you say. "I was holding it wrong."

"This is the fourth. The first three were worse." He turns it around to look at its face. "Her husband could make a better one in an evening, and he knows about it, because he found the shavings. He has not said a word. He just left me a sharper knife."

"I like the sound of him."

"So do I," says Emeric. "I was very cold to him at first. I thought she could have done better." He wraps the horse up in its cloth, legs first. "I have been wrong about that for three years, and I have never found the right moment to tell him."

"Tell him when you give the baby that horse. He'll be too busy not laughing to make a fuss."

It takes Emeric a moment, but he does smile.
-> emeric_menu

# emeric_end
"I'll leave you to it," you say.

Emeric gets up when you do, and stays on his feet until you've gone.
-> hall_menu

# emeric_done
A digger in muddy boots is standing behind you. He wants to know if he can borrow the long saw. Emeric tells him where to find it before he's finished asking, and the man is already on his way out.

"There will be soup this evening," Emeric calls after him. "If you are hungry. When you bring it back."

The man stops in the doorway and turns around. "What kind of soup?" he asks.
-> hall_menu

# out
You step out of the dust and into the street, and spend a while sneezing.

That's the end of the draft.

- Go back in. -> hall
- Change the season or the weather. Everything you've done is kept. -> start
- Start again from the first visit. -> start_again

# start_again
unset met_ysanne
unset met_tobiah
unset talked_ysanne
unset talked_emeric
unset asked_night
unset asked_desk
unset asked_long
unset asked_cart
unset asked_coat
unset asked_horse
-> start
```
