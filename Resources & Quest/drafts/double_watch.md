# Double Watch · Playable Draft, piece 1

Play this from the Story Boards server: `/draft#file=drafts/double_watch.md`. It covers cards 01 to 04 of the board: the Reeve's Hall in Addercombe, and Thorne Hall. The road and the first night come next, as piece 2.

**What came before:** in *The Uncut Coat*, the player found out that Toby Barker, a young man from Addercombe, was hanged at Carrowmark castle for running away from his post. He also brought home Sergeant Pryce's watch book, which shows that Harwick's men stand guard three nights for every one stood by the castle's own men.

**What to switch in the side panel:**

| Flag | What it means |
| --- | --- |
| `adc_uc_ending` | `quiet_roster`: only the player and Rafe know that Toby was hanged. `exposed_all`: everyone knows |
| `adc_uc_roster_pages` | On: Pryce cut two sheets out of the book and handed them over. Off: the player took the whole book, by stealth or in a fight |
| `adc_lv_asked_service` | On: Rafe has told him about the three men who died for Sir Gervase's banner. This opens a third button at Thorne Hall |
| `sky` | `clear`, `grey`, `rain`, `fog` or `snow` |

**In the game:** this starts at level 3, seven days or more after *The Uncut Coat*, on any visit to the Reeve's Hall while it's open, once the player has met Marion. It never expires.

```play
let name = Rowan
let known_names = Rafe, Sutton, Marion, Cole, Toby, Barker, Edith, Pryce
let ending_ignores = adc_dw_letter, dw_second, dw_asked_who, dw_asked_place, dw_met_bennet, adc_lv_asked_service, adc_uc_roster_pages

# start
[b]◈ DOUBLE WATCH · PLAY DRAFT[/b]

Piece 1: Addercombe and Thorne Hall. Pick how *The Uncut Coat* ended:

- Only you and Rafe know that Toby was hanged. You took the whole book. Clear day. -> start_quiet_book
- Only you and Rafe know. Pryce gave you two sheets. Rafe never told you about the banner. Rain. -> start_quiet_pages
- Everyone knows that Toby was hanged. You took the whole book. Snow. -> start_open_book
- Everyone knows. Pryce gave you two sheets. Rafe never told you about the banner. Fog. -> start_open_pages

# start_quiet_book
set adc_uc_ending = quiet_roster
set adc_lv_asked_service
set sky = clear
-> dw_hook

# start_quiet_pages
set adc_uc_ending = quiet_roster
set adc_uc_roster_pages
set sky = rain
-> dw_hook

# start_open_book
set adc_uc_ending = exposed_all
set adc_lv_asked_service
set sky = snow
-> dw_hook

# start_open_pages
set adc_uc_ending = exposed_all
set adc_uc_roster_pages
set sky = fog
-> dw_hook

# dw_hook
[b]◈ THE REEVE'S HALL[/b]

? sky = clear: Sunlight comes in through the row of windows on the left and falls across both tables.
? sky = grey: Flat grey daylight fills the windows on the left.
? sky = rain: Rain ticks on the roof and runs down the windows.
? sky = fog: Mist is pressed up against the windows, and the lamps are lit.
? sky = snow: Snow is falling past the windows, and there's a trail of slush just inside the door.

Marion Cole is on her feet behind the nearer table. Rafe Sutton is leaning on the other side of it, with his stiff leg stuck out to one side. Between them lie @{adc_uc_roster_pages the two sheets from Sergeant Pryce's watch book|Sergeant Pryce's watch book} and a letter with a broken seal.

A tall young woman has picked the letter up, and by the look on her face it isn't for the first time. She's human, about twenty, wiry and fair-skinned, with short copper hair and pale blue eyes. There's a wooden practice blade tucked under her arm.

"He can't just say that," she says.

"He has said it, Elinor," Marion says.

"Then somebody has to go up there." Rafe scratches his jaw. "And it can't be one of ours. It'd have to be somebody who..."

He sees you in the doorway, and the rest of the sentence doesn't come. He goes back to looking at the table.

- "Don't stop on my account, Rafe. Somebody who what?" -> dw_in_rafe
- Walk over and ask who the letter's from. -> dw_in_letter
- Leave them to it, and go back outside. -> dw_leave_it

# dw_leave_it
You back out of the door and pull it shut behind you. Whatever it is, it can be somebody else's trouble for today.

*(In the game he's back on Addercombe's street, and this scene plays again the next time he comes to the hall.)*

- Come back to the Reeve's Hall another day. -> dw_hook
- Go back to the start of the draft. -> start

# dw_in_rafe
"Don't stop on my account, Rafe," you say, walking over. "Somebody who what?"

Rafe rubs the back of his neck. "I wasn't going to ask you," he says. "You did enough the last time."

? adc_uc_ending = quiet_roster: Marion looks at him, and then she looks at you.

-> dw_letter

# dw_in_letter
You walk over to the table. "That's a lot of long faces for one sheet of paper," you say. "Who's it from?"

"Carrowmark," Rafe says. He makes it sound like something he's trodden in.

-> dw_letter

# dw_letter
? adc_uc_ending = quiet_roster: "Elinor, this is ${name}," Marion says. "Rafe thinks well of him. ${name}, this is Elinor Thorne, Sir Gervase's daughter."
? adc_uc_ending = exposed_all: "Elinor, this is ${name}," Marion says. "He's the one who found out what happened to Toby. ${name}, this is Elinor Thorne, Sir Gervase's daughter."

Elinor gives you a quick nod and holds out the letter. "Read it," she says. "He's very polite."

It's from Lord Ashdown, who commands the castle at Carrowmark, to Viscount Reyner in Harwick. Lord Ashdown is sorry to trouble him. He has sent the Viscount the true watch book, which shows that every man at Carrowmark stands guard the same number of nights. @{adc_uc_roster_pages The two sheets from Addercombe were|The book from Addercombe was} stolen from his sergeant on the road, and somebody has changed the numbers since. He would be grateful for the thief's name.

The Viscount has sent the letter on to Sir Gervase, with a line of his own at the bottom in much bigger writing. *Gervase. I've got @{adc_uc_roster_pages two sets of numbers|two watch books} here, and they can't both be true. Which one do I believe? Reyner.*

? adc_uc_roster_pages: Nobody stole those sheets. Pryce cut them out with his own knife and handed them to you. Either he hasn't told Lord Ashdown that, or Lord Ashdown left it out.
? not adc_uc_roster_pages: You can't really argue with the part about the thief. But nobody changed those numbers.

- "He sounds dangerous, this thief. I hope they never catch him." -> dw_thief
- "So it's his book against yours." -> dw_against

# dw_thief
"He sounds dangerous, this thief," you say. "I hope they never catch him."

? adc_uc_ending = quiet_roster: Rafe gets something in his throat, and has to cough. Marion takes the letter back from you. "I've never asked who it was," she says. "I'd like to go on not knowing, so that I can say so if anybody asks me."
? adc_uc_ending = exposed_all: Marion takes the letter back from you, and there's nearly a smile. "I haven't answered that part," she says. "I don't mean to."

"And the rest of it?" you ask. "It's his book against yours."

"He's a lord with a castle," she says, "and we've got @{adc_uc_roster_pages two loose sheets of paper|a book we shouldn't have}."

-> dw_problem

# dw_against
"So it's his book against yours," you say. "And he's a lord with a castle."

"And we've got @{adc_uc_roster_pages two loose sheets of paper|a book we shouldn't have}," Marion says.

-> dw_problem

# dw_problem
"And my father's word," Elinor says. "Marion took @{adc_uc_roster_pages those sheets|that book} up to him, and he sent @{adc_uc_roster_pages them|it} to the Viscount under his own name. Now @{adc_uc_roster_pages they've|it's} come back. He thinks his word ought to be enough, and he won't do anything more about it. So I brought it all down here."

"The men get their pay at Dennholt, for every night they stand," you say. "The paymaster must know how many that was."

? adc_uc_roster_pages: "He only knows what's in the book," Marion says. "It got to him with two sheets missing."
? not adc_uc_roster_pages: "He only knows what's in the book," Marion says. "It never got to him."

"So somebody has to go up there, stand the watches and count them," Elinor says, "and then go to Harwick and swear to it. I said I'd do it. My father said no, because I'm the only child he's got."

"And it can't be anybody from the levy," Rafe says.

Marion folds the letter. "You should hear the rest of it before you say anything, ${name}," she tells you. "It would be five to seven days. Two on the road up, three nights on watch, and then the road home. It's dangerous, and I can't pay what it's worth. The next supply wagon goes up in the morning."

None of them asks you to go. They're all being very careful about it.

-> dw_ask

# dw_ask
- once: "What does it pay?" -> dw_ask_pay
- once: "Who would I be standing next to up there?" -> dw_ask_who
- once: "Why can't it be anybody from the levy?" -> dw_ask_levy
- once: "And Lord Ashdown would just let me in?" -> dw_ask_place
- "I'll go." -> dw_yes
- "Not this time." -> dw_not_yet

# dw_ask_pay
"I don't do everything for money," you say, "but I like to know when I'm not. What does it pay?"

"Five silver, out of the village chest," Marion says. "Carrowmark pays you a levy man's wage as well. That's two coppers a night." She looks you in the eye. "It isn't enough. I know that. It's what we have."

-> dw_ask

# dw_ask_who
set dw_asked_who
"Who would I be standing next to up there?" you ask. "I'm particular about who's beside me in the dark."

Marion straightens the letter on the table. It was already straight. "My son," she says. "Bennet. His turn comes at the next muster, and when he heard about this, he asked to go up now instead. He grew up on the same lane as Toby Barker."

"She wants you to look after him," Elinor says. "She won't tell you that."

"Elinor."

"Well, you do."

Marion is still looking at the letter. "If I go, he won't be up there on his own," you tell her.

"Thank you," she says quietly.

-> dw_ask

# dw_ask_levy
"Why can't it be anybody from the levy?" you ask. "They're the ones who aren't getting any sleep. I'd have thought they'd be glad to swear to it."

"Once they're at Carrowmark, Lord Ashdown is their captain," Marion says. "A levy man who speaks against his captain is flogged for it. I won't ask that of anybody's son."

"And if it's a man you've hired?"

"Then he can throw you out," Elinor says. "That's all he can do."

? adc_uc_ending = quiet_roster: "Rafe says that you can be trusted," Marion adds. "He didn't say why, but I trust him."
? adc_uc_ending = exposed_all: "And you've told us the truth about Carrowmark once already," Marion adds. "It can't have been easy to bring home."

-> dw_ask

# dw_ask_place
set dw_asked_place
"And Lord Ashdown would just let me in?" you ask. "He doesn't sound like a man who's fond of visitors."

"You wouldn't be a visitor," Elinor says. "He's short of men, and we owe him one. My father has to send two every time the levy is called, and Toby was one of them. We haven't sent up anyone as a replacement."

"So I'd be taking it."

"Under your own name," Marion says. "Lords hire men to fill a place all the time, and nobody up there will think twice about it."

"My father has to agree to it first," Elinor says. "He's going to hate it."

-> dw_ask

# dw_not_yet
"Not this time," you say. "I can't be gone for a week."

Marion nods. She looks tired more than anything. "The supply wagons go up all year," she says. "If you change your mind, come and tell me, and I'll get you onto the next one."

Elinor opens her mouth. Marion looks at her, and she shuts it again.

*(In the game he's back in the hall's menu, and the offer stays on Marion's talk menu for good.)*

- Come back to the Reeve's Hall another day. -> dw_return
- Go back to the start of the draft. -> start

# dw_return
set dw_second
[b]◈ THE REEVE'S HALL[/b]

Marion is alone at the nearer table. Lord Ashdown's letter is still there, with the inkpot on top of it.

"That wagon to Carrowmark," you say. "Is there still one going?"

"There's one in the morning." She's up before she has finished saying it. She opens the door, calls to a boy in the street, and sends him running up the hill to the manor.

He must be quick. It isn't long before Elinor Thorne comes in, out of breath, with her practice blade still under her arm.

"You're going?" she asks.

"I'm thinking about it," you say.

-> dw_ask

# dw_yes
"I'll go," you say. "It's three nights of standing still and counting. I can manage that."

? not dw_second: Rafe lets out a long breath, and claps you on the shoulder hard enough to hurt.

Marion comes around the table and takes your hand in both of hers. "Thank you, ${name}," she says. "You'll have five silver from the village when you come home."

? not dw_asked_who: She doesn't let go straight away. "My son will be up there with you. Bennet. It's his turn next, and he asked to go now instead." She seems to be about to add something, and then she lets go of your hand.

Elinor is already at the door. "Come on. We've got to talk to my father, and I want him to hear it from me."

? dw_asked_place: "What if he says no?" you ask.
? dw_asked_place: "He will," she says. "Then we talk to him some more."
? not dw_asked_place: "What's it got to do with your father?" you ask.
? not dw_asked_place: "We owe Carrowmark a man," she says. "Toby was one of ours, and nobody has gone up to take his place. If my father gives it to you, you go up there as a man of House Thorne. He's going to hate it."

=== Go out after her...

? not dw_second: Rafe limps out behind you and catches your sleeve. He waits until Elinor is well up the hill.
? dw_second: Rafe Sutton is limping up from the levy store as you come out, so the news has got around. He catches your sleeve, and waits until Elinor is well up the hill.

? adc_uc_ending = quiet_roster: "They don't know that he was hanged," he says, very low. "Not Marion, not Elinor, and not Bennet. They think he was killed on watch. Don't let it slip up there."
? adc_uc_ending = quiet_roster: "I haven't so far," you say.

? adc_uc_ending = quiet_roster: He nods, but he doesn't let go of your sleeve. "I knew that boy," he says. "He was tired. They were all tired. I still can't see him leaving his post and running home. Something made him do it."
? adc_uc_ending = exposed_all: "I knew that boy," he says. "He was tired. They were all tired. I still can't see him leaving his post and running home. Something made him do it."

- "If I find out what it was, you'll hear it first." -> dw_rafe_first
- "You might not like the answer." -> dw_rafe_answer

# dw_rafe_first
"If I find out what it was, you'll hear it first," you say.

"Good," Rafe says. He lets go of your sleeve at last. "And watch yourself with Sir Gervase. He's a decent man, but he can't stand being told so."

=== Walk up to Thorne Hall with Elinor...
-> dw_hall

# dw_rafe_answer
"You might not like the answer," you say.

"I don't expect to," Rafe says. "I want it anyway." He lets go of your sleeve and starts back down toward the yard.

=== Walk up to Thorne Hall with Elinor...
-> dw_hall

# dw_hall
[b]◈ THORNE HALL[/b]

Elinor goes up the hill at something close to a run.

"If you're trying to lose me, it won't work," you say. "I'm enjoying the view."

? sky != fog: She looks back at you, and then down at the roofs of the village. "It's only Addercombe," she says, but she's smiling, and she slows down a little.
? sky = fog: She looks back at you, and then at the fog. "What view?" she asks. Then she goes a little pink, and slows down.

Close up, the manor is shabbier than it looks from the street. One end of the roof has been patched with planks. Two men with the white thorn on their coats are splitting firewood under the eaves.

Inside is one long, high room, and most of it is empty. Old armor stands along the wall, polished bright. Over it hangs a huge torn banner, faded almost to grey.
? adc_lv_asked_service: That has to be the one Rafe told you about.
? not adc_lv_asked_service: "It's imperial," Elinor says, when she sees you looking. "My father took it in the Grey Rising."
? sky = rain: Rain is coming in at the patched end, and dripping into a bucket.
? sky = snow: It's so cold in here that the bucket under the patched end of the roof has ice in it.

A tall man is standing by the fireplace, reading. He's human and somewhere in his fifties, very straight in the back, with cropped grey hair, a fair face gone red from the weather, and Elinor's pale blue eyes. The fireplace is big enough to stand up in, and the fire in it is about right for a cottage. It's going out. He waves a hand at it without looking up from his page, and the wood catches again.

"Father, this is ${name}," Elinor says. "He's going up to Carrowmark in Toby's place."

It doesn't sound much like a question.

- "Good to meet you, Sir Gervase. I've heard a lot about you." -> dw_greet_polite
- "I think there was meant to be some asking in there somewhere." -> dw_greet_dry

# dw_greet_polite
"Good to meet you, Sir Gervase," you say. "I've heard a lot about you."

"Have you," he says. He puts his page down. "Whose man are you?"

-> dw_argue

# dw_greet_dry
"I think there was meant to be some asking in there somewhere," you say.

"There generally is," Sir Gervase says. He puts his page down. "Whose man are you?"

-> dw_argue

# dw_argue
"My own, the last time I looked."

"Then you can't have Toby Barker's place." He says it quite politely. "I owe the Viscount men, and I pay him with men of this house. They were born here, or they've sworn an oath to me. I won't put the white thorn on somebody because he's been paid to wear it. I mean no insult to you."

"You never do," Elinor says. "You sent @{adc_uc_roster_pages those sheets|that book} to the Viscount under your own name, so you're the one Lord Ashdown is calling a liar. Here's a man who'll go up there and prove that you aren't. And you won't have him, because Marion's giving him five silver?"

"Lower your voice, please."

? adc_uc_ending = quiet_roster: "Toby's dead, and you haven't sent anybody, because we haven't got anybody," she says, no lower. "Bennet goes next. You'll send him up there to stand three nights for every one that Ashdown's men stand, and you'll tell Marion it's an honor."
? adc_uc_ending = exposed_all: "They hanged Toby, and you haven't sent anybody, because we haven't got anybody," she says, no lower. "Bennet goes next. You'll send him up there to stand three nights for every one that Ashdown's men stand, and you'll tell Marion it's an honor."

Sir Gervase's face has gone a darker red. It's a moment before he turns to you. "I know what my daughter thinks," he says. "I'd like to hear it from you. Why should I give you that boy's place?"

- "Because he won't be the last one, unless somebody proves it." [Persuasion DC 13] -> pass: dw_persuade_pass | fail: dw_persuade_fail
- if adc_lv_asked_service: Ask where the names are of the men who died for that banner. [History or Insight DC 13] -> pass: dw_banner_pass | fail: dw_banner_fail
- "Give me three passes with your best man, and then decide." -> dw_yard

# dw_persuade_pass
"Because he won't be the last one, unless somebody proves it," you say. "They're worn out up there, and tired men get killed. I can't do anything for Toby. But I can stand where he stood, count the nights, and say so to the Viscount's face. Then it stops, and Bennet gets some sleep."

Sir Gervase looks at the fire. "When I sent Toby up there, I told his mother that it was a good post," he says.

"You weren't to know."

"I could have asked," he says. "I should have asked." He's quiet for a while.

-> dw_won

# dw_persuade_fail
"Because he won't be the last one, unless somebody proves it," you say. "And I can prove it. All it takes is a man who can stand still and count."

"That's well said," Sir Gervase tells you. "But you're being paid to go. How am I to know what you'd say if you weren't?"

"The same thing," you say. "I'd just be poorer."

Elinor shuts her eyes for a moment. It wasn't the right answer.

-> dw_lost_hall

# dw_banner_pass
You look up at the banner. "Rafe Sutton told me how you got that," you say. "Six men went in with you, and three of them died. All three came from this village." You look along the wall, past the armor. "I can see the banner. I can't see their names."

Elinor turns to her father. "What three men?"

It takes him a while. "Dan Cutler," Sir Gervase says. "Peter Lowe. Amis Dunn." He doesn't have to stop and think between them. "I meant to have them cut into the stone over the door. There was something else to pay for that year. There has been something else every year since."

"And Toby makes four," you say.

"Yes," he says. "He does." He stands and looks at the banner for a long time.

-> dw_won

# dw_banner_fail
You look up at the banner. "Rafe Sutton told me how you got that," you say. "He says that three men from this village died for it. I was wondering where you'd put their names."

Elinor turns to her father. "What three men?"

"Friends of mine," Sir Gervase says. His voice has gone very quiet. "I knew them all my life. You never met them, and you've been in my house for five minutes, and you're using them to get something out of me."

You'd like to have an answer to that. It would be easier if he were wrong.

-> dw_lost_hall

# dw_yard
set dw_met_bennet
"Give me three passes with your best man, and then decide," you say.

"That's Bennet," Elinor says at once. "He's outside." She holds out her practice blade to you, handle first, and she's through the door before her father can say anything.

? sky = clear: The yard is a square of cobbles in front of the hall, bright with sun.
? sky = grey: The yard is a square of grey cobbles in front of the hall.
? sky = rain: The yard is a square of cobbles in front of the hall, and the rain is bouncing off it.
? sky = fog: The yard is a square of wet cobbles in front of the hall, and the fog has swallowed the far side of it.
? sky = snow: Somebody has swept the snow off the cobbles in front of the hall, and more of it is coming down.

One of the men at the woodpile puts down his axe. He's human, a year or two past twenty, broad in the shoulders, with light brown skin and curly dark brown hair. You've seen those steady grey eyes before, on Marion Cole.

"Bennet, this is ${name}," Elinor says. "He wants to go up to Carrowmark with you. Hit him."

"What, now?" Bennet asks.

Sir Gervase has followed you out as far as the steps. "Three passes," he says. "The best of three."

Bennet picks up a practice blade of his own from beside the door. He gives you a nod, a little shyly, and comes at you.

- Meet him in the middle of the yard. [Athletics or Acrobatics DC 13] -> pass: dw_yard_pass | fail: dw_yard_fail

# dw_yard_pass
He gets you across the ribs before you've found your feet. He's fast, and he's strong. He's honest, too, and that's the trouble with him: he looks at the place he's going to hit.

So the second time you watch his eyes, and when his blade gets there you've gone. You tap him on the back of the neck as he goes by.

The third time he comes in hard, to finish it. You stop his swing, turn, and let him go past. He sits down on the cobbles with a bump, and finds a wooden point resting on his chest.

He looks up at you with a big grin. "How did you do that?"

"You look where you're going to hit," you say. You pull him up, and give Elinor her blade back. "I'll show you on the wagon."

"He's the best I have," Sir Gervase says from the steps. He looks at Bennet, and then at you, and you can see him thinking it over.

-> dw_won

# dw_yard_fail
The first pass is yours, a neat tap on the shoulder as he comes in. You're still pleased with it when he gets you across the ribs. The third time he gives you no room at all, and you end up sitting on the cobbles, with Elinor's practice blade lying a good way off.

"Are you all right?" Bennet asks. He pulls you up, and he looks as if he really wants to know. "I didn't mean to hit you that hard."

"I'm fine," you say. "I was just seeing what the ground was like."

Elinor goes and fetches her blade. She doesn't look at you, which is kind of her.

"You're not bad," Sir Gervase says from the steps. "But the man who beat you has sworn an oath to this house, and you're here for a wage. Marion can hire whoever she likes, and Lord Ashdown can take whoever he likes. You won't wear my badge, and I won't put my name to you."

He goes back inside and shuts the door.

-> dw_lost_after

# dw_won
set adc_dw_letter
"Very well," he says. "Toby Barker's place is yours."

@{dw_met_bennet He takes you back inside, sits down|He sits down} at a table near the fire, and writes for some time. When he's done, he presses his ring into the wax and hands you the letter. "That says you're a man of House Thorne, and that you answer to my court. If Lord Ashdown has a complaint against you, he has to bring it to me. He can't punish you himself."

Then he takes a cloth badge out of a box, a white thorn branch on black. He holds on to it for a moment longer than he needs to. "I've never given this to anybody I hadn't known since he was a boy," he says.

"I'll try not to bleed on it," you say.

Elinor laughs. Sir Gervase gives it some thought. "Yes. Please do try."

=== Go back out to the yard with Elinor...
-> dw_bennet

# dw_lost_hall
"Marion can hire whoever she likes," Sir Gervase says, "and Lord Ashdown can take whoever he likes. He's short enough of men. But you won't wear my badge, and I won't put my name to you."

He picks up his page and starts to read again.

=== Leave the hall with Elinor...
-> dw_lost_after

# dw_lost_after
"He'll be sorry about that," Elinor says. "He always is. It just takes him too long." She lets out a breath. "They'll still take you at Carrowmark. Marion will give you a note for the gate."

-> dw_bennet

# dw_bennet
? not dw_met_bennet: One of the men at the woodpile puts down his axe and comes over. He's human, a year or two past twenty, broad in the shoulders, with light brown skin and curly dark brown hair. You've seen those steady grey eyes before, on Marion Cole.
? not dw_met_bennet: "This is ${name}," Elinor tells him. "He's going up with you."
? not dw_met_bennet: "Bennet," he says, and shakes your hand hard. "I'm glad it's not just me."

? dw_met_bennet and adc_dw_letter: Bennet is back at the woodpile. He sees the badge in your hand, and puts his axe down again. "He gave it to you!" he says. "So you're coming?"
? dw_met_bennet and adc_dw_letter: "I'm coming," you say.
? dw_met_bennet and not adc_dw_letter: "You're still coming, though?" Bennet asks you.
? dw_met_bennet and not adc_dw_letter: "I'm still coming," you say. "I just won't be as well dressed."

"I've only ever stood watch on the gate here," he says, "and nothing ever comes to the gate. How do you stay awake all night?"

- "Keep moving, and never sit down." -> dw_awake_true
- "Chew a raw onion. It works every time." -> dw_awake_onion
- "You'll be standing next to me. I'm very good company." -> dw_awake_company

# dw_awake_true
"Keep moving, and never sit down," you say. "As soon as you're comfortable, you're asleep."

"Never sit down," Bennet repeats, nodding. You get the feeling he won't sit down until he's home again.

-> dw_end

# dw_awake_onion
"Chew a raw onion," you say. "It works every time."

"A whole one?" Bennet asks.

"He's making fun of you, Bennet," Elinor says.

"Oh." He thinks about it. "Would it work, though?"

-> dw_end

# dw_awake_company
"You'll be standing next to me," you say. "I'm very good company."

"That's all right, then," Bennet says, and he looks as if it really is.

-> dw_end

# dw_end
"The wagon goes from the muster yard first thing in the morning," Elinor tells you both. "It won't wait." She gives Bennet a push on the arm. "And don't you do anything brave."

"What if somebody needs help?"

"Then ask ${name} first," she says. She's looking at you when she says it.

She stays there at the top of the hill as you start back down to the village. "I'd swap with either of you," she calls after you.

*(Piece 1 ends here. In the game he's free until morning, and the wagon is waiting in the muster yard. If he misses it, there's another one the next day.)*

- Go back to the start of the draft. -> start
```
