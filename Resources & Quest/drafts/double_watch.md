# Double Watch · Playable Draft, pieces 1 to 3

Play this from the Story Boards server: `/draft#file=drafts/double_watch.md`. The first page asks which piece to play.

- **Piece 1** is cards 01 to 04 of the board: the Reeve's Hall in Addercombe, and Thorne Hall.
- **Piece 2** is cards 05 to 08: the wagon to Carrowmark, the first night on the low post, and the morning after. Piece 1 also runs straight on into it.
- **Piece 3** is cards 09 to 12: what he does with the first day, a cup of wine with Lord Ashdown, and the second night. Piece 2 runs straight on into it.

**What came before:** in *The Uncut Coat*, the player found out that Toby Barker, a young man from Addercombe, was hanged at Carrowmark castle for running away from his post. He also brought home Sergeant Pryce's watch book, which shows that Harwick's men stand guard three nights for every one stood by the castle's own men.

**What to switch in the side panel:**

| Flag | What it means |
| --- | --- |
| `adc_uc_ending` | `quiet_roster`: only the player and Rafe know that Toby was hanged. `exposed_all`: everyone knows |
| `adc_uc_roster_pages` | On: Pryce cut two sheets out of the book and handed them over. Off: the player took the whole book, by stealth or in a fight |
| `adc_lv_asked_service` | On: Rafe has told him about the three men who died for Sir Gervase's banner. This opens a third button at Thorne Hall |
| `adc_dw_letter` | On: Sir Gervase gave him the badge and a letter. Off: he goes up with a note from Marion |
| `dw_met_bennet` | On: he fought the three rounds with Bennet in the yard |
| `dw_tip` | How he told Bennet to stay awake: `moving`, `onion` or `company` |
| `pryce` | How he got the watch book. `talked`: Pryce handed over two sheets. `fought`: he beat him for it. `disguise`: he took it wearing another face. `unseen`: Pryce never saw him |
| `pryce_knows` | On with `talked` and `fought`: Pryce knows his face |
| `met_corbin_moss` | On: Corbin has already told him about the two men who were shot |
| `cm_seen` | On: he's been to Carrowmark before |
| `sp_message`, `sp_light` | On: he can cast Message or Light. Each adds a button on the first night |
| `sp_mage_hand`, `sp_sleep`, `sp_command`, `sp_hold` | On: he can cast Mage Hand, Sleep, Command or Hold Person. Mage Hand adds a button at the gate tower, and the others add one each on the second night |
| `adc_dw_mimic` | On: on the first night he worked out that the voice only repeats itself |
| `adc_dw_shaken` | On: the first night went badly, and Bennet was nearly shot. The roll on the second night is at disadvantage |
| `dw_slept` | On: he slept all day. The roll on the second night is at advantage |
| `dw_proof`, `dw_pryce_help`, `dw_pine` | On: what he got out of the first day. A signed page of the watch book, Pryce's help, or the pitch pine |
| `dw_ash_read` | What Lord Ashdown learned about him over the wine: `coin`, `bennet` or `guarded`. It's for the offer Ashdown makes at the end |
| `dw_bennet_knows` | On: after the secret ending, he's told Bennet that Toby was hanged |
| `dw_bennet_hurt` | On: Bennet went over the wall on the second night, and starts the third at half his strength |
| `sky` | `clear`, `grey`, `rain`, `fog` or `snow` |

**In the game:** this starts at level 3, seven days or more after *The Uncut Coat*, on any visit to the Reeve's Hall while it's open, once the player has met Marion. It never expires.

**One thing the game can't tell yet:** *The Uncut Coat* doesn't record whether he fought Pryce or fooled him with a disguise. It needs one new flag, set when he wins that fight.

```play
let name = Rowan
let known_names = Rafe, Sutton, Marion, Cole, Toby, Barker, Edith, Halden, Pryce
let ending_ignores = adc_dw_stage, dw_tip, pryce, pryce_knows, met_corbin_moss, cm_seen, sp_message, sp_light, sp_mage_hand, sp_sleep, sp_command, sp_hold, dw_slept, dw_proof, dw_pryce_help, dw_pine, dw_ash_read, dw_bennet_knows, dw_bennet_hurt, dw_told_now, adc_dw_knows_toby, met_ashdown, met_bennet_cole, met_elinor_thorne, met_gervase_thorne, adc_dw_mimic, adc_dw_shaken, adc_dw_letter, dw_second, dw_asked_who, dw_asked_place, dw_met_bennet, adc_lv_asked_service, adc_uc_roster_pages

# start
[b]◈ DOUBLE WATCH · PLAY DRAFT[/b]

Which piece do you want to play?

- Piece 1: Addercombe and Thorne Hall. -> start_one
- Piece 2: the road to Carrowmark, and the first night. -> start_two
- Piece 3: the first day, Lord Ashdown, and the second night. -> start_three

# start_one
Piece 1: Addercombe and Thorne Hall. Pick how *The Uncut Coat* ended:

- Only you and Rafe know that Toby was hanged. You took the whole book. Clear day. -> start_quiet_book
- Only you and Rafe know. Pryce gave you two sheets. Rafe never told you about the banner. Rain. -> start_quiet_pages
- Everyone knows that Toby was hanged. You took the whole book. Snow. -> start_open_book
- Everyone knows. Pryce gave you two sheets. Rafe never told you about the banner. Fog. -> start_open_pages

# start_two
Piece 2: the road and the first night. Pick who's going up there:

- Nobody knows Toby was hanged. You have the letter. Pryce never saw you. Clear. You know Light. -> start_two_a
- Everyone knows. You have Marion's note. Pryce gave you two sheets. Been here before. Rain. -> start_two_b
- Everyone knows. You have the letter. You fought Pryce for the book. Snow. You know Message. -> start_two_c
- Nobody knows. You have Marion's note. You fooled Pryce with a disguise. Fog. -> start_two_d

# start_three
Piece 3: the first day and the second night. Pick how things stand:

- Nobody knows Toby was hanged. The first night went well. You have the letter. Clear. You know Sleep. -> start_three_a
- Everyone knows. The first night went badly. You have Marion's note. Rain. You know Mage Hand. -> start_three_b
- Everyone knows. The first night went well. You fought Pryce for the book. Snow. You know Command. -> start_three_c
- Nobody knows. The first night went badly. Pryce never saw your real face. Fog. You know Hold Person. -> start_three_d

# start_three_a
set adc_uc_ending = quiet_roster
set adc_dw_letter
set dw_met_bennet
set dw_tip = onion
set pryce = unseen
set adc_dw_mimic
set sp_sleep
set sky = clear
-> start_three_go

# start_three_b
set adc_uc_ending = exposed_all
set adc_uc_roster_pages
set dw_tip = moving
set pryce = talked
set pryce_knows
set cm_seen
set adc_dw_shaken
set sp_mage_hand
set sky = rain
-> start_three_go

# start_three_c
set adc_uc_ending = exposed_all
set adc_dw_letter
set dw_tip = company
set pryce = fought
set pryce_knows
set adc_dw_mimic
set sp_command
set sky = snow
-> start_three_go

# start_three_d
set adc_uc_ending = quiet_roster
set dw_met_bennet
set dw_tip = moving
set pryce = disguise
set adc_dw_shaken
set sp_hold
set sky = fog
-> start_three_go

# start_three_go
set met_bennet_cole
set met_elinor_thorne
set met_gervase_thorne
-> dw_morning

# start_two_a
set adc_uc_ending = quiet_roster
set adc_dw_letter
set dw_met_bennet
set dw_tip = onion
set pryce = unseen
set met_corbin_moss
set sp_light
set sky = clear
-> start_two_go

# start_two_b
set adc_uc_ending = exposed_all
set adc_uc_roster_pages
set dw_tip = moving
set pryce = talked
set pryce_knows
set cm_seen
set sky = rain
-> start_two_go

# start_two_c
set adc_uc_ending = exposed_all
set adc_dw_letter
set dw_tip = company
set pryce = fought
set pryce_knows
set met_corbin_moss
set sp_message
set sky = snow
-> start_two_go

# start_two_d
set adc_uc_ending = quiet_roster
set dw_met_bennet
set dw_tip = moving
set pryce = disguise
set sky = fog
-> start_two_go

# start_two_go
set met_bennet_cole
set met_elinor_thorne
set met_gervase_thorne
-> dw_wagon

# start_quiet_book
set adc_uc_ending = quiet_roster
set adc_lv_asked_service
set pryce = unseen
set met_corbin_moss
set sky = clear
-> dw_hook

# start_quiet_pages
set adc_uc_ending = quiet_roster
set adc_uc_roster_pages
set pryce = talked
set pryce_knows
set sky = rain
-> dw_hook

# start_open_book
set adc_uc_ending = exposed_all
set pryce = fought
set pryce_knows
set adc_lv_asked_service
set sky = snow
-> dw_hook

# start_open_pages
set adc_uc_ending = exposed_all
set pryce = talked
set pryce_knows
set met_corbin_moss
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

"Well, he did, Elinor," Marion says.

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

Rafe rubs the back of his neck. "I wasn't going to ask you," he says. "You did enough last time."

? adc_uc_ending = quiet_roster: Marion looks at him, and then she looks at you.

-> dw_letter

# dw_in_letter
You walk over to the table. "That's a lot of long faces for one sheet of paper," you say. "Who's it from?"

"Carrowmark," Rafe says. He makes it sound like something he's trodden in.

-> dw_letter

# dw_letter
? adc_uc_ending = quiet_roster: "Elinor, this is ${name}," Marion says. "Rafe vouches for him. ${name}, this is Elinor Thorne, Sir Gervase's daughter."
? adc_uc_ending = exposed_all: "Elinor, this is ${name}," Marion says. "He's the one who found out what happened to Toby. ${name}, this is Elinor Thorne, Sir Gervase's daughter."

Elinor gives you a quick nod and holds out the letter. "Read it," she says. "He's very polite."

It's from Lord Ashdown, who commands the castle at Carrowmark, to Viscount Reyner in Harwick. Lord Ashdown is sorry to trouble him. He has sent the Viscount the true watch book, which shows that every man at Carrowmark stands guard the same number of nights. @{adc_uc_roster_pages The two sheets from Addercombe were|The book from Addercombe was} stolen from his sergeant on the road, and somebody has changed the numbers since. He would be grateful for the thief's name.

The Viscount has sent the letter on to Sir Gervase, with a line of his own at the bottom in much bigger writing. *Gervase. I've got @{adc_uc_roster_pages two sets of numbers|two watch books} here, and they can't both be true. Which one do I believe? Reyner.*

? adc_uc_roster_pages: Nobody stole those sheets. Pryce cut them out with his own knife and handed them to you. Either he hasn't told Lord Ashdown that, or Lord Ashdown left it out.
? not adc_uc_roster_pages: You can't really argue with the part about the thief. But nobody changed those numbers.

- "This thief sounds dangerous. I hope they never catch him." -> dw_thief
- "So it's his book against yours." -> dw_against

# dw_thief
"This thief sounds dangerous," you say. "I hope they never catch him."

? adc_uc_ending = quiet_roster: Rafe gets something in his throat, and has to cough. Marion takes the letter back from you. "I never asked who it was," she says. "I'd rather keep it that way, so I can give an honest answer if anyone asks."
? adc_uc_ending = exposed_all: Marion takes the letter back from you, and there's nearly a smile. "I haven't answered that part," she says. "And I don't plan to."

"And the rest of it?" you ask. "It's his book against yours."

"He's a lord with a castle," she says, "and we've got @{adc_uc_roster_pages two loose sheets of paper|a book we shouldn't have}."

-> dw_problem

# dw_against
"So it's his book against yours," you say. "And he's a lord with a castle."

"And we've got @{adc_uc_roster_pages two loose sheets of paper|a book we shouldn't have}," Marion says.

-> dw_problem

# dw_problem
"And my father's word," Elinor says. "Marion took @{adc_uc_roster_pages those sheets|that book} up to him, and he sent @{adc_uc_roster_pages them|it} to the Viscount under his own name. Now @{adc_uc_roster_pages they've|it's} come back. He thinks his word should be enough, and he refuses to push it any further. So I brought it all down here."

"The men get paid at Dennholt for every night they stand," you say. "Wouldn't the paymaster know how many nights they actually worked?"

? adc_uc_roster_pages: "He only knows what's in the book," Marion says. "It got to him with two sheets missing."
? not adc_uc_roster_pages: "He only knows what's in the book," Marion says. "It never got to him."

"So somebody has to go up there, stand watch and count the nights," Elinor says, "and then go to Harwick and swear to it. I said I'd do it. My father said no, because I'm his only child."

"And it can't be anybody from the levy," Rafe says.

Marion folds the letter. "You should hear the rest of it before you say anything, ${name}," she tells you. "It'd be five to seven days. Two on the road up, three nights on watch, and then the trip back. It's dangerous, and I can't pay what it's worth. The next supply wagon leaves in the morning."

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

"Five silver, out of the village chest," Marion says. "Carrowmark pays a levy man's wage too. Two coppers a night." She looks you in the eye. "It isn't enough. I know that. It's what we have."

-> dw_ask

# dw_ask_who
set dw_asked_who
"Who would I be standing next to up there?" you ask.

Marion straightens the letter on the table. It was already straight. "My son," she says. "Bennet. His turn was coming up at the next muster, and when he heard about this, he asked to go now instead. He grew up on the same lane as Toby Barker."

"She wants you to look after him," Elinor says. "She won't tell you that."

"Elinor."

"Well, you do."

Marion is still looking at the letter. "If I go, he won't be up there on his own," you tell her.

"Thank you," she says quietly.

-> dw_ask

# dw_ask_levy
"Why can't it be anybody from the levy?" you ask. "They're the ones who aren't getting any sleep. You'd think they'd be glad to swear to it."

"Once they're at Carrowmark, Lord Ashdown is their captain," Marion says. "A levy man who speaks against his captain is flogged for it. I won't ask that of anybody's son."

"And if it's someone you hired?"

"Then he can throw you out," Elinor says. "That's all he can do."

? adc_uc_ending = quiet_roster: "Rafe says you can be trusted," Marion adds. "He didn't say why, but I take his word for it."
? adc_uc_ending = exposed_all: "And you've told us the truth about Carrowmark once already," Marion adds. "It couldn't have been easy to bring home."

-> dw_ask

# dw_ask_place
set dw_asked_place
"And Lord Ashdown would just let me in?" you ask. "He doesn't sound too fond of visitors."

"You wouldn't be a visitor," Elinor says. "He's short on men, and we owe him one. My father has to send two every time the levy is called, and Toby was one of them. We haven't sent anyone to replace him yet."

"So I'd be taking his place."

"Under your own name," Marion says. "Lords hire men to fill a spot all the time. Nobody up there'll think twice about it."

"My father has to agree to it first," Elinor says. "He's going to hate it."

-> dw_ask

# dw_not_yet
"Not this time," you say. "I can't be gone for a week."

Marion nods. She looks tired more than anything. "The supply wagons go up all year," she says. "If you change your mind, come tell me, and I'll get you on the next one."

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

Marion comes around the table and takes your hand in both of hers. "Thank you, ${name}," she says. "You'll have five silver from the village when you get back."

? not dw_asked_who: She doesn't let go straight away. "My son will be up there with you. Bennet. It's his turn next, and he asked to go now instead." She seems to be about to add something, and then she lets go of your hand.

Elinor is already at the door. "Come on. We've got to talk to my father, and I want him to hear it from me."

? dw_asked_place: "What if he says no?" you ask.
? dw_asked_place: "He will," she says. "Then we talk to him some more."
? not dw_asked_place: "What's it got to do with your father?" you ask.
? not dw_asked_place: "We owe Carrowmark a man," she says. "Toby was one of ours, and nobody's gone up to take his place. If my father gives it to you, you go up there as a man of House Thorne. He's going to hate it."

=== Go out after her...

? not dw_second: Rafe limps out behind you and catches your sleeve. He waits until Elinor is well up the hill.
? dw_second: Rafe Sutton is limping up from the levy store as you come out, so the news has got around. He catches your sleeve, and waits until Elinor is well up the hill.

? adc_uc_ending = quiet_roster: "They don't know he was hanged," he says, very low. "Not Marion, not Elinor, and not Bennet. They think he was killed on watch. Don't let it slip up there."
? adc_uc_ending = quiet_roster: "I haven't so far," you say.

? adc_uc_ending = quiet_roster: He nods, but he doesn't let go of your sleeve. "I knew that boy," he says. "He was tired. They were all tired. I still can't see him leaving his post and running home. Something made him do it."
? adc_uc_ending = exposed_all: "I knew that boy," he says. "He was tired. They were all tired. I still can't see him leaving his post and running home. Something made him do it."

- "If I find out what it was, you'll hear it first." -> dw_rafe_first
- "You might not like the answer." -> dw_rafe_answer

# dw_rafe_first
"If I find out what it was, you'll hear it first," you say.

"Good," Rafe says. He lets go of your sleeve at last. "And watch yourself with Sir Gervase. He's a decent man, just don't try to flatter him."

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
- "I think there was supposed to be a question in there somewhere." -> dw_greet_dry

# dw_greet_polite
"Good to meet you, Sir Gervase," you say. "I've heard a lot about you."

"Have you," he says. He puts his page down. "Whose man are you?"

-> dw_argue

# dw_greet_dry
"I think there was supposed to be a question in there somewhere," you say.

"There usually is," Sir Gervase says. He puts his page down. "Whose man are you?"

-> dw_argue

# dw_argue
"Nobody's," you say. "I'm my own man."

"Then you can't have Toby Barker's place." He says it quite politely. "I owe the Viscount men, and I pay him with men of this house. They were born here, or they've sworn an oath to me. I won't put the white thorn on somebody just because he's been paid to wear it. I mean no offense."

"You never do," Elinor says. "You sent @{adc_uc_roster_pages those sheets|that book} to the Viscount under your own name, so you're the one Lord Ashdown is calling a liar. Here's a man who'll go up there and prove you aren't. And you're turning him away, just because Marion's paying him five silver?"

"Lower your voice, please."

? adc_uc_ending = quiet_roster: "Toby's dead, and you haven't sent anybody, because we don't have anybody," she says, no lower. "Bennet goes next. You'll send him up there to stand three nights for every one Ashdown's men do, and you'll tell Marion it's an honor."
? adc_uc_ending = exposed_all: "They hanged Toby, and you haven't sent anybody, because we don't have anybody," she says, no lower. "Bennet goes next. You'll send him up there to stand three nights for every one Ashdown's men do, and you'll tell Marion it's an honor."

Sir Gervase's face has gone a darker red. It's a moment before he turns to you. "I know what my daughter thinks," he says. "I'd like to hear it from you. Why should I give you that boy's place?"

- "Because he won't be the last one, unless somebody proves it." [Persuasion DC 13] -> pass: dw_persuade_pass | fail: dw_persuade_fail
- if adc_lv_asked_service: Ask where the names are of the men who died for that banner. [History or Insight DC 13] -> pass: dw_banner_pass | fail: dw_banner_fail
- "Give me three rounds with your best man, and then decide." -> dw_yard

# dw_persuade_pass
"Because he won't be the last one, unless somebody proves it," you say. "They're worn out up there, and tired men get killed. I can't do anything for Toby. But I can stand where he stood, count the nights, and tell the Viscount to his face. Then it stops, and Bennet gets some sleep."

Sir Gervase looks at the fire. "When I sent Toby up there, I told his mother it was a good post," he says.

"You couldn't have known."

"I should have known better," he says. "I wanted to believe it was." He's quiet for a while.

-> dw_won

# dw_persuade_fail
"Because he won't be the last one, unless somebody proves it," you say. "And I can prove it. All it takes is a man who can stand still and count."

"Fair enough," Sir Gervase tells you. "But you're being paid to go. How do I know you'd say the same thing if nobody was paying you?"

"I would," you say. "I'd just be poorer."

Elinor shuts her eyes for a moment. It wasn't the right answer.

-> dw_lost_hall

# dw_banner_pass
You look up at the banner. "Rafe Sutton told me how you got that," you say. "Six men went in with you, and three of them died. All three came from this village." You look along the wall, past the armor. "I can see the banner. I can't see their names."

Elinor turns to her father. "What three men?"

It takes him a while. "Dan Cutler," Sir Gervase says. "Peter Lowe. Amis Dunn." He doesn't have to stop and think between them. "I meant to have them cut into the stone over the door. There was something else to pay for that year. There's been something else every year since."

"And Toby makes four," you say.

"Yes," he says. "He does." He stands and looks at the banner for a long time.

-> dw_won

# dw_banner_fail
You look up at the banner. "Rafe Sutton told me how you got that," you say. "He says three men from this village died for it. I was wondering where you put their names."

Elinor turns to her father. "What three men?"

"Friends of mine," Sir Gervase says. His voice has gone very quiet. "I knew them all my life. You never met them. You've been in my house for five minutes, and you're already using them to get something out of me."

You'd like to have an answer to that. It would be easier if he were wrong.

-> dw_lost_hall

# dw_yard
set dw_met_bennet
"Give me three rounds with your best man, and then decide," you say.

"That's Bennet," Elinor says at once. "He's outside." She holds out her practice blade to you, handle first, and she's through the door before her father can say anything.

? sky = clear: The yard is a square of cobbles in front of the hall, bright with sun.
? sky = grey: The yard is a square of grey cobbles in front of the hall.
? sky = rain: The yard is a square of cobbles in front of the hall, and the rain is bouncing off it.
? sky = fog: The yard is a square of wet cobbles in front of the hall, and the fog has swallowed the far side of it.
? sky = snow: Somebody has swept the snow off the cobbles in front of the hall, and more of it is coming down.

One of the men at the woodpile puts down his axe. He's human, a year or two past twenty, broad in the shoulders, with light brown skin and curly dark brown hair. You've seen those steady grey eyes before, on Marion Cole.

"Bennet, this is ${name}," Elinor says. "He wants to go up to Carrowmark with you. Hit him."

"What, now?" Bennet asks.

Sir Gervase has followed you out as far as the steps. "Three rounds," he says. "Best of three."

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
The first round is yours, a neat tap on the shoulder as he comes in. You're still pleased with it when he gets you across the ribs. The third time he gives you no room at all, and you end up sitting on the cobbles, with Elinor's practice blade lying a good way off.

"Are you all right?" Bennet asks. He pulls you up, and he looks as if he really wants to know. "I didn't mean to hit you that hard."

"I'm fine," you say. "I was just seeing what the ground was like."

Elinor goes and fetches her blade. She doesn't look at you, which is kind of her.

"You're not bad," Sir Gervase says from the steps. "But the man who beat you has sworn an oath to this house, and you're here for a wage. Marion can hire whoever she likes, and Lord Ashdown can take whoever he likes. You won't wear my badge, and I won't put my name behind you."

He goes back inside and shuts the door.

-> dw_lost_after

# dw_won
set adc_dw_letter
"Very well," he says. "Toby Barker's place is yours."

@{dw_met_bennet He takes you back inside, sits down|He sits down} at a table near the fire, and writes for some time. When he's done, he presses his ring into the wax and hands you the letter. "That says you're a man of House Thorne, and that you answer to my court. If Lord Ashdown has a complaint against you, he has to bring it to me. He can't punish you himself."

Then he takes a cloth badge out of a box, a white thorn branch on black. He holds on to it for a moment longer than he needs to. "I've never given this to anybody I hadn't known since he was a boy," he says.

"I'll look after it," you say.

"Look after Bennet," Sir Gervase tells you. "That's only cloth."

=== Go back out to the yard with Elinor...
-> dw_bennet

# dw_lost_hall
"Marion can hire whoever she likes," Sir Gervase says, "and Lord Ashdown can take whoever he likes. He's short on men as it is. But you won't wear my badge, and I won't put my name behind you."

He picks up his page and starts to read again.

=== Leave the hall with Elinor...
-> dw_lost_after

# dw_lost_after
"He'll regret that," Elinor says. "He always does. It just takes him too long." She lets out a breath. "They'll still take you at Carrowmark. Marion will give you a note for the gate."

-> dw_bennet

# dw_bennet
? not dw_met_bennet: One of the men at the woodpile puts down his axe and comes over. He's human, a year or two past twenty, broad in the shoulders, with light brown skin and curly dark brown hair. You've seen those steady grey eyes before, on Marion Cole.
? not dw_met_bennet: "This is ${name}," Elinor tells him. "He's going up with you."
? not dw_met_bennet: "Bennet," he says, and shakes your hand hard. "I'm glad it's not just me."

? dw_met_bennet and adc_dw_letter: Bennet is back at the woodpile. He sees the badge in your hand, and puts his axe down again. "He gave it to you!" he says. "So you're coming?"
? dw_met_bennet and adc_dw_letter: "I'm coming," you say.
? dw_met_bennet and not adc_dw_letter: "You're still coming, though?" Bennet asks you.
? dw_met_bennet and not adc_dw_letter: "I'm still coming," you say. "I said I'd go, and I'm going."

"I've only ever stood watch on the gate here," he says, "and nothing ever shows up. How do you stay awake all night?"

- "Keep moving, and never sit down." -> dw_awake_true
- "Chew a raw onion. It works every time." -> dw_awake_onion
- "You'll be standing next to me. I'm great company." -> dw_awake_company

# dw_awake_true
set dw_tip = moving
"Keep moving, and never sit down," you say. "As soon as you're comfortable, you're asleep."

"Never sit down," Bennet repeats, nodding. You get the feeling he won't sit down until he's home again.

-> dw_end

# dw_awake_onion
set dw_tip = onion
"Chew a raw onion," you say. "It works every time."

"A whole one?" Bennet asks.

"He's making fun of you, Bennet," Elinor says.

"Oh." He thinks about it. "Would it work, though?"

-> dw_end

# dw_awake_company
set dw_tip = company
"You'll be standing next to me," you say. "I'm great company."

"Well, all right then," Bennet says, and he looks as if it really is.

-> dw_end

# dw_end
"The wagon leaves from the muster yard first thing in the morning," Elinor tells you both. "It won't wait." She gives Bennet a push on the arm. "And don't you do anything brave."

"What if somebody needs help?"

"Then ask ${name} first," she says. She's looking at you when she says it.

She stays there at the top of the hill as you start back down to the village. "I'd trade places with either of you," she calls after you.

*(Piece 1 ends here. In the game he's free until morning, and the wagon is waiting in the muster yard. If he misses it, there's another one the next day.)*

- Go down to the muster yard in the morning. -> dw_wagon
- Go back to the start of the draft. -> start

# dw_wagon
set adc_dw_stage = 2
[b]◈ THE MUSTER YARD[/b]

? sky = clear: The sun isn't over the ridge yet, and the yard is cold and blue with shadow.
? sky = grey: It's barely light, and the sky is the same color as the cobbles.
? sky = rain: It's raining on the cobbles, on the horses, and on everybody who has to be up this early.
? sky = fog: The fog is so thick that you hear the horses before you see them.
? sky = snow: Snow has settled on the cobbles, and steam is coming off the horses.

The supply wagon is waiting by the gate, loaded with apples and barrels of cider. The driver is already up on the seat, a broad half-orc woman wrapped in two blankets.

Bennet has got here before you. His mother has brought him a loaf, a cheese and three pairs of dry socks, and he's packing them all without arguing.

? adc_dw_letter: Marion looks at the white thorn you're wearing. "I never thought he'd do it," she says.
? not adc_dw_letter: Marion has something for you as well, a folded note. "Give them that at the gate," she says. "It says Addercombe hired you to take Toby Barker's place."

She turns back to Bennet, and does up the top button of his coat for him. "Come home," she tells him. "I don't care about the rest."

"I care a bit," Bennet says.

She laughs, but she has to wipe her eyes. She's still standing at the gate when the road bends and hides it.

=== Ride on to Harwick...
-> dw_harwick

# dw_harwick
[b]◈ HARWICK[/b]

? dw_met_bennet and adc_dw_letter: You promised Bennet a lesson, so you give him one on the way. "Look at my left ear," you tell him, "and hit me on the knee." By the time you can see Harwick's wall he's got the idea, and you've got a sore knee.
? dw_met_bennet and not adc_dw_letter: Bennet asks after your ribs on the way. You tell him that they're fine.
? not dw_met_bennet: Bennet asks you questions the whole way. How cold does it get? Do you stand still, or walk about? What if you need to pee? You answer the ones you can.

In the wagon lot outside the gate, two men throw sacks of flour and salt pork on top of the cider until the axles creak. Then somebody slings a pack up beside you and climbs in after it. He's a dwarf, and he looks about sixty, stocky and red-cheeked, with a brown beard in one thick braid.

"Hew Sayer," he says. "From Caldby. I'm a shepherd."

"It's a long way to go to stand in the cold," you say.

"One of our men got hurt up there," Hew says. "I'm taking his place. I've been up twice before."

"Twice?" Bennet moves over to sit next to him. "What's it like?"

"Cold." Hew watches the driver tie down the load. "They'll put you on the low post. It's a ring of stones, outside the walls. Three men, all night." He looks at Bennet as if he's trying to work out how old he is. "Our man heard somebody out on the road, so he stood up and shouted to them. Next thing he knew, he had a crossbow bolt in his shoulder. Never saw who did it. Another man got hit the same week, and he never saw them either."

? met_corbin_moss: Corbin Moss told you about those two, back in the Old Stirrup. He never said anything about shouting.

"And you're going back," you say.

"Somebody has to," Hew says. "He's got kids."

=== Ride on to Esthorpe...
-> dw_inn

# dw_inn
[b]◈ THE BENT BOW[/b]

It's dusk when you get to Esthorpe. Two crates are waiting for the wagon outside the Archery Lodge, packed with crossbow bolts. The feathers on them are bright blue.

"Those are for the castle," the driver says, when she sees you looking. "It's the Countess's color. They won't shoot anything else." She pushes the crates in under the seat, and says she'll be sleeping out here with the load.

? sky = clear: The inn is warm, and there's a table free by the fire.
? sky = grey: The inn is warm, and there's a table free by the fire.
? sky = rain: The inn is warm, and there's a table free by the fire. All three of you drip on the floor.
? sky = fog: The inn is warm and bright after the fog, and there's a table free by the fire.
? sky = snow: The inn is warm, and there's a table free by the fire. It's a while before you can feel your feet.

"Harwick pays for the supper and the beds," Hew tells you both.

There's a basin of hot water in the room upstairs. By the time you've washed and come back down, the food is on the table.

Supper is chicken and barley. Bennet gets halfway through his, and stops.

"Toby probably sat in here on his way up," he says. "He was always the careful one. We took some sheep to the top pasture once, and when we got home he couldn't remember if he'd shut the gate. So he walked all the way back to check. Four miles, in the dark."

"And was it shut?"

"Of course it was." He turns his spoon over.

? adc_uc_ending = quiet_roster: "They never found him, you know. The note said he was lost, and that's all it said. I keep thinking somebody should go look."
? adc_uc_ending = exposed_all: "And then he walked off and left his post. I know it's true, and I know they hanged him for it. It just doesn't add up."

- if adc_uc_ending = quiet_roster: "Don't go looking for him up there. Promise me." -> dw_toby_promise
- if adc_uc_ending = exposed_all: "It doesn't add up to me either. I want to know what really happened." -> dw_toby_fit
- "He sounds like a good man to stand next to." -> dw_toby_good

# dw_toby_promise
"Don't go looking for him up there," you say. "Not in the dark, and not on your own. Promise me."

"I promise." Bennet pushes the barley around his bowl. "You think he's dead, don't you?"

"Yes," you say. "I do." It's as much of the truth as you can give him.

He nods. "So does my mother," he says.

-> dw_wool

# dw_toby_fit
"It doesn't add up to me either," you say. "Or to Rafe. I want to know what really happened up there. If I find out, I'll tell you."

"Even if it's bad?"

"Even then."

He thinks about it, and then he picks up his spoon and finishes his supper.

-> dw_wool

# dw_toby_good
"He sounds like a good man to stand next to," you say.

? adc_uc_ending = quiet_roster: "He is," Bennet says. Then he hears himself. "He was."
? adc_uc_ending = exposed_all: "He was," Bennet says. "I'd have picked him over anybody."

-> dw_wool

# dw_wool
It's getting dark outside. Hew takes a lump of grey wool out of his pocket, pulls it in two, and starts rolling the halves between his fingers.

"What's that for?" Bennet asks.

"My ears. I put it in when it gets dark, and I take it out when it gets light."

"We're not there yet," you tell him.

"No," Hew says. "But I can't sleep without it now."

You look at the wool. "What don't you want to hear?"

It takes him a while. "People," he says. "Asking you to come out to them." He pulls off another piece, puts it in your hand, and closes your fingers over it. "That's from my own sheep. It's good wool."

Then he pushes his own in, and that's the end of the conversation.

=== Take the road up into the mountains...
-> dw_arrive

# dw_arrive
[b]◈ CARROWMARK[/b]

It's twenty miles from Esthorpe, and most of it is uphill. You slept well at the inn. Bennet says he didn't. At midday he cuts up his mother's loaf and the cheese, and shares them out along the wagon.

After the cattle pens at Oxworth there's nothing but grass and wind. Then the grass gives out too, and the road climbs between bare rocks until it comes to the castle.

? sky = clear: The sun has gone behind the crags. Only the top of the keep still has any light on it.
? sky = grey: The cloud has come halfway down the mountains, and the top of the keep is inside it.
? sky = rain: Rain is blowing down off the mountains and running in streams from the keep's roof.
? sky = fog: You don't see any of it until the wagon is nearly underneath the wall.
? sky = snow: Snow is blowing down off the mountains, and it has turned one side of every tower white.

? not cm_seen: The castle is built right across the valley, so that the road has to go through it. Two men in deep-blue coats stop the wagon at the gate, and one of them asks what you're here for.
? not cm_seen: "We're the levy," Hew says. "Three of us, for the low post."
? not cm_seen: The man was about to say something else. He waves the wagon through instead.
? cm_seen: Two men in deep-blue coats stop the wagon at the gate, and one of them knows you. "It's you," he says. "Are you here for the board?"
? cm_seen: "Not this time," you say. "I'm here to stand watch. They tell me it's the low post."
? cm_seen: He stops smiling. He looks at Bennet, and at Hew, and he waves the wagon through.

? not cm_seen: Inside is a wide yard, with a long barracks down one side and stables beyond it. There's a second gate at the far end, much bigger than the one you came in by. That must be the one that looks toward Stenmark.

A dozen men in dirty crimson are sitting in a row against the barracks wall, and most of them are asleep like that, with their boots on. They'll be Harwick's. In the doorway next to them, some of the castle's own men are playing dice.

-> dw_pryce_meet

# dw_pryce_meet
A thick-shouldered man in blue and gold comes out of the barracks with a list in his hand. It's Halden Pryce.

? pryce = talked: He sees you, and stops where he is. The last time you met, he cut two sheets out of his own watch book and gave them to you.
? pryce = fought: He sees you, and stops where he is. The last time you met, it ended with his sword on the ground and his watch book under your arm.
? pryce = disguise: He looks at you as he'd look at any stranger. The last time you met, magic had given you another man's face, and he let you walk away with his watch book.
? pryce = unseen: He looks at you as he'd look at any stranger. You've seen him before, though. He was sitting by his fire on the Dennholt road, while you were helping yourself to his watch book.

? adc_dw_letter: You hand him Sir Gervase's letter, and he reads it to the end. "Thorne's man," he says. "Might do you some good inside the walls. Won't help you out there."
? not adc_dw_letter: You hand him Marion's note, and he reads it to the end. "Hired," he says. "I hope she's paying you well."
? not adc_dw_letter: "She isn't," you say.

? pryce = talked: He gives it back, and lowers his voice. "My lord thinks somebody stole those sheets. He's asked me for a name."
? pryce = fought: He gives it back, and lowers his voice. "My lord thinks somebody stole that book while I was asleep. He's asked me for a name."
? pryce_knows: "And what did you tell him?"
? pryce_knows: "I told him I never saw who it was," Pryce says.

? adc_uc_ending = quiet_roster: Bennet has been waiting for his turn. "Are you Sergeant Pryce?" he asks. "You wrote to Toby Barker's mother. She still has the letter on the shelf. That was good of you."
? adc_uc_ending = quiet_roster: One of the men in the doorway looks up from the dice. Pryce looks at him, and he looks down again.
? adc_uc_ending = quiet_roster and pryce_knows: Then Pryce turns to you, with a question in his face. You shake your head. Bennet doesn't know.
? adc_uc_ending = quiet_roster and not pryce_knows: So the castle's men know what happened to Toby, and they know not to say it. You find something to look at on the other side of the yard.
? adc_uc_ending = quiet_roster: "He was a good lad," Pryce says at last.

? adc_uc_ending = exposed_all: Bennet has been staring at him. "You wrote to Toby Barker's mother," he says. "You told her he was lost on watch."
? adc_uc_ending = exposed_all: "I did."
? adc_uc_ending = exposed_all: "But you hanged him." Bennet's voice isn't quite steady. "Was it here?"
? adc_uc_ending = exposed_all: The dice have stopped. After a moment, Pryce points to a beam over the stable door.
? adc_uc_ending = exposed_all: "She had a right to know," Bennet says.
? adc_uc_ending = exposed_all: "Yes," Pryce says. "She did."

-> dw_list

# dw_list
Then he reads out who's on tonight. He goes through every one of the men along the wall. After that, he reads out four of the castle's, and that's all. You've been here for less than a quarter of an hour, and you've already got something to count.

"Cole, Sayer, ${name}," he says. "Low post. You stay behind the stones, whatever you hear, and you don't answer it. And don't shout. The men up on the wall can't see you."

"Whatever we hear?" Bennet asks.

"It's Karr's riders," one of the dice players tells him. "They call out to you in the fog, to get you out onto the road. Don't fall for it." He says it cheerfully enough. He seems to believe it.

You're watching Pryce, and Pryce is looking at the ground.

- "Has anybody ever seen one of these riders?" -> dw_list_seen
- "What do they say, when they call out?" -> dw_list_say
- "Fifteen of Harwick's men, and four of the castle's. Doesn't sound like an even split." -> dw_list_sum

# dw_list_seen
"Has anybody ever seen one of these riders?" you ask.

"In the fog?" the man says. "You can't see your own feet."

"So that's a no."

He laughs. He goes to throw the dice again, and then he stops and looks at them for a while.

-> dw_to_post

# dw_list_say
"What do they say, when they call out?" you ask.

"They want you to help them, mostly," the man says. "They've got a woman with them. You can hear her from up on the wall, some nights. She's very good."

"She must be," you say, "if she sits out there in the cold all night."

He starts to laugh, and then he looks as if he's thinking about it.

-> dw_to_post

# dw_list_sum
"Fifteen of Harwick's men, counting us," you say, "and four of the castle's. Doesn't look like an even split to me."

"My lord wants fresh men on the wall," Pryce says. It comes out quickly, like something he's had to say before.

"And tired ones on the road."

He folds up his list, and he takes his time about it.

-> dw_to_post

# dw_to_post
"Get something to eat," Pryce tells the three of you. "You head out in half an hour."

=== Go out through the far gate...
-> dw_post

# dw_post
[b]◈ THE LOW POST[/b]

It's two hundred paces from the castle: a ring of stones as high as your chest, beside the road, with a gap in the side that faces the gate and a basket of coals in the middle. There are rocks on your right. On your left the ground drops away to a stream. In front of you, the pass goes up into the dark.

? sky = clear: There are stars when you get there. By the time Bennet has the coals lit, the fog has come down the pass and covered them.
? sky = grey: The cloud comes down to meet you. By the time Bennet has the coals lit, you can't see the castle.
? sky = rain: Rain is blowing down the pass, and the fog is coming with it. The coals are down out of the wind, and they hiss, but they stay lit.
? sky = fog: The fog is even thicker out here. By the time Bennet has the coals lit, you can't see the castle.
? sky = snow: Snow is blowing down the pass, and the fog is coming with it. The coals are down out of the wind, and they hiss, but they stay lit.

Behind you the drawbridge goes up, and the chains rattle for a long time. It won't come down again until morning.

Hew works the wool into his ears and sits down with his back against the stones.

"Should we do that?" Bennet whispers.

"One of us should be able to hear," you say. "If they let that bridge down, I'd like to know about it."

? dw_tip = moving: Bennet has been on his feet since the wagon stopped. He walks around and around the inside of the ring. "Never sit down," he says, the third time he goes past you.
? dw_tip = onion: Bennet takes an onion out of his pocket, looks at it, and bites into it like an apple. "It does work," he tells you, when he can talk.
? dw_tip = company: "You said you were great company," Bennet says.
? dw_tip = company: "I'm pacing myself," you say. "It's a long night."

Hours go by. Then the wind changes, and there's a smell on it like a butcher's yard in hot weather. Hew lifts his head. He looks out at the road for some time, and pushes the wool in deeper.

"Is somebody there?"

It's a woman's voice, out in the fog in front of you. "Please, I've hurt my leg."

She isn't shouting. She sounds tired, and she can't be more than forty paces away.

Bennet is at the wall before she's finished, with both hands on top of it. "That's not a rider," he whispers. "She's hurt." Then he makes himself turn around. "Elinor said to ask you first," he says.

- "Listen to her first. Really listen." [Insight or Perception DC 13] -> pass: dw_listen_pass | fail: dw_listen_fail
- Shut your eyes, and work out where she is. [Survival DC 13] -> pass: dw_track_pass | fail: dw_track_fail
- Talk to her, quietly. [Persuasion or Performance DC 13] -> pass: dw_talk_pass | fail: dw_talk_fail
- Creep out twenty paces and take a look. [Stealth DC 13] -> pass: dw_creep_pass | fail: dw_creep_fail
- if sp_message: Whisper to her by magic, and see what whispers back. [Message] -> dw_message
- if sp_light: Light up a stone, and throw it down the road. [Light] -> dw_light

# dw_listen_pass
"Listen to her first," you whisper. "Really listen."

Bennet holds on to the wall. "Is somebody there?" she calls again. "Please, I've hurt my leg."

There's a little catch in her voice before the *please*, as if it hurts her to breathe in. You wait. The next time she calls, the catch is there again, in the same place. It's there the third time, and the fourth. She doesn't get louder, or angrier, or any more tired.

Nobody says a thing four times in exactly the same way. You couldn't do it if you tried.

-> dw_clue

# dw_listen_fail
"Listen to her first," you whisper. "Really listen."

Bennet holds on to the wall, and she calls again. You're listening for anything that shouldn't be there: a laugh, a second voice, a boot on a stone. All you can hear is a woman who's tired and in pain.

"Well?" Bennet asks.

"She sounds real," you admit.

That's all he needed. He's got a leg over the wall, and he's shouting. "Hold on! I'm coming!"

-> dw_bolt

# dw_track_pass
You shut your eyes and point at the voice. "Is somebody there?" That's on your right, over by the rocks. "Please, I've hurt my leg." That's on your right, too.

You've counted to four when she starts again, and now she's on your left, down by the stream. In between there was only one sound, a single hard click, like a hoof on a stone.

You open your eyes. You're pointing at the other side of the pass.

"Nobody moves like that on a bad leg," you whisper to Bennet. "Or two good ones, either."

-> dw_clue

# dw_track_fail
You shut your eyes and point at the voice. It's on your right, over by the rocks. The next time it's more to the left, or you think it is. The fog does strange things to it, and before long you could be pointing at anything.

"She's moving," Bennet whispers. "She's trying to get to us." Then he's got a leg over the wall, and he isn't whispering any more. "Hold on! I'm coming!"

-> dw_bolt

# dw_talk_pass
"We can hear you," you say, just loud enough to reach her. "Which leg is it?"

"Is somebody there?" she calls. "Please, I've hurt my leg."

"What's your name?"

"Is somebody there? Please, I've hurt my leg."

Bennet has started to frown. You try once more. "There's a very handsome man over here who wants to buy you a drink," you tell her.

"Is somebody there? Please, I've hurt my leg."

"She's not hearing a word I say," you whisper.

-> dw_clue

# dw_talk_fail
"We can hear you," you say, just loud enough to reach her. "Can you crawl? We've got a fire."

"Is somebody there?" she calls. "Please, I've hurt my leg."

"Over here. Come toward my voice."

She says it again, and she's closer. It sounds as if she's crying.

"She can't hear you," Bennet says. "You're too quiet." He's got a leg over the wall before you can stop him, and he cups his hands around his mouth. "Hold on! I'm coming!"

-> dw_bolt

# dw_creep_pass
"Stay here," you tell Bennet. "Even if I shout, stay put."

You go over the wall and down the road, one slow step at a time. After ten paces you can't see the coals. After twenty you crouch down and put out a hand to steady yourself, and it goes into a hole.

You feel your way around the edge. It's a hoofprint, split down the middle like a deer's, and your whole hand fits inside it. The sides are still crumbling.

"Is somebody there?" the woman asks. She's right in front of you, and her voice is coming from well above your head.

You go back the way you came, facing her the whole time. It's a very long twenty paces.

-> dw_clue

# dw_creep_fail
"Stay here," you tell Bennet. "Even if I shout, stay put."

You go over the wall and down the road, one slow step at a time. After ten paces you can't see the coals. Then a stone turns under your foot, and goes rattling down the bank all the way to the stream.

The woman stops in the middle of a word.

"${name}?" That's Bennet, and he isn't whispering. "Hold on! I'm coming!"

You run for the post, and you get back over the wall just as he's climbing it.

-> dw_bolt

# dw_message
You point out into the fog. "Where are you?" you whisper. If she answers, only you will hear it.

What comes back isn't a word. It's breathing. It's slow and very deep, and there's far too much of it.

Then the woman's voice starts up again, out loud, exactly as frightened as it was before. "Is somebody there? Please, I've hurt my leg."

-> dw_clue

# dw_light
You pick up a stone and close your hand around it, and when you open your fingers it's shining like a lamp. You throw it down the road as hard as you can.

It bounces twice and lies there, lighting up a patch of fog as big as a cottage. Something steps back out of the light. You only see its legs. They're thin and jointed like a stag's, and they're longer than a horse's.

"Is somebody there?" the woman calls, from just past the edge of the light. "Please, I've hurt my leg."

-> dw_clue

# dw_clue
set adc_dw_mimic
A moment later you hear it again. It's the same words, down to the little catch in the middle.

"That's not a woman," you tell Bennet. "It's something that heard one, and it's just repeating her."

Bennet stares into the fog. "Heard one where?" he asks.

You were hoping he wouldn't ask that.

It goes on calling for a while, a bit further up the pass each time, and then it stops. Hew hasn't heard a word of it. He's been watching the road all the same, and breathing through his mouth.

"I'd have gone out there," Bennet says. "If you hadn't been here, I'd have walked right out there." He lets go of the wall at last. "Do we tell Sergeant Pryce?"

- "I think he knows already. He couldn't look at us." -> dw_tell_knows
- "Not yet. I want to know who else has heard that thing." -> dw_tell_wait

# dw_tell_knows
"I think he knows already," you say. "He couldn't look at us when that guard was talking about riders."

Bennet is quiet for a long time. "Then why did he send us out here?"

"I'm going to ask him," you say.

=== Wait for it to get light...
-> dw_dawn

# dw_tell_wait
"Not yet," you say. "We can't be the first ones to hear that thing. I want to know who else has, and why they're all calling it riders."

"You think they lied to us?"

"The man with the dice didn't. He believes it," you say. "I'd like to meet whoever told him."

=== Wait for it to get light...
-> dw_dawn

# dw_bolt
set adc_dw_shaken
Something hisses out of the dark, and cracks against the stones a hand's width from Bennet's fingers. You get him by the belt and pull him down, and the two of you end up in a heap on the ground.

It's a crossbow bolt, and it came from behind you.

"That was the castle," Bennet says. He can't stop looking at his hand. "That was our own side."

"They can't see us," you say. "They heard shouting and shot at the sound."

"But she's still out there!"

She is, too. "Is somebody there?" she calls. "Please, I've hurt my leg." It goes on for a long time. Hew has put his arm across Bennet's back, and he leaves it there until she stops.

"We left her out there," Bennet says.

- "I know. I didn't like it any more than you did." -> dw_bolt_sorry
- "If you'd gone, I'd have had two people to drag back." -> dw_bolt_two

# dw_bolt_sorry
"I know," you say. "I didn't like it any more than you did."

He wipes his face on his sleeve. After a while he finds his spear and goes back to the wall, and this time he stays low.

=== Wait for it to get light...
-> dw_dawn

# dw_bolt_two
"If you'd gone, I'd have had two people to drag back," you say. "And somebody up there shooting at all three of us."

"I still wish I'd gone," Bennet says.

"I know you do."

=== Wait for it to get light...
-> dw_dawn

# dw_dawn
The fog turns grey, and then it starts to thin. All three of you are still here.

Hew pulls the wool out of his ears. He looks from you to Bennet, and rests his hand on Bennet's shoulder for a moment.

? adc_dw_mimic: You go out as soon as there's enough light. There are hoofprints all the way around the post, split like a deer's and longer than your hand. The nearest ones are four paces from the wall. Bennet puts his boot down next to one of them, and then he takes it away again.
? adc_dw_shaken: Bennet goes out as soon as there's enough light. He looks behind every rock between the road and the stream, and there's nobody there. There's no blood, either. All he finds is a stretch of ground that's been churned up by hooves.
? adc_dw_shaken: "Riders," he says. "So it was a trick." He sounds as if he'd like to be sure of it.

There's something else, sticking out of the ground at the foot of the stones. It's a crossbow bolt. The wood has gone grey, so it must have been there for months, but there's still some color in the feathers. They're blue. You rode up here with two crates of those under your seat.

? adc_dw_mimic: The men up on the wall can't see you. That's what Pryce said. But they can hear.
? adc_dw_shaken: You find the one that nearly hit Bennet, and hold them side by side. They're the same.

You give the old one to Hew. "Your man shouted out to somebody," you say. "Looks like it was the men on the wall who heard him."

Hew looks at the bolt, and then up at the castle wall. His face goes a darker red. "He told his kids it was Karr's men," he says.

Then the chains start to rattle, and the bridge comes down.

=== Walk back in through the gate...
-> dw_morning

# dw_morning
[b]◈ CARROWMARK[/b]

Pryce is waiting inside the gate. He counts you under his breath as you come in. When he gets to three, he shuts his eyes for a second.

? adc_dw_mimic: "There was a woman calling to us in the fog," you tell him. "She wanted us to come out."
? adc_dw_mimic: His head comes up. "Did anybody go?"
? adc_dw_mimic: "We're all here."
? adc_dw_mimic: "Then it was a good night," Pryce says. He seems to mean it.
? adc_dw_shaken: "One of your men nearly shot me," Bennet tells him.
? adc_dw_shaken: "You shouted," Pryce says. "I told you not to."
? adc_dw_shaken: "You didn't tell us why," you say.
? adc_dw_shaken: "No," he says. "I didn't."

"Get some sleep," he tells you all. "You're on again tonight. Low post, same three."

"And the men who were up on the wall?" you ask.

"They're off for the next three nights."

He says it as if he's waiting for you to argue. So that's one night each. If you're going to swear to it in front of the Viscount, you'll need to see it happen again.

- "Same three it is." [Stay, and use the day] -> dw_days
- "I've seen enough. Cross my name off." [Go home. Bennet stays] -> dw_walk_off

# dw_walk_off
"I've seen enough," you say. "Cross my name off."

? adc_dw_letter: Pryce gets out his list. "You answer to Thorne Hall, so I can't hold you," he says. He draws a line through your name. "No pay for one night. Head out while it's still light."
? not adc_dw_letter: Pryce gets out his list. "You're hired help, so I can't hold you," he says. He draws a line through your name. "No pay for one night. Head out while it's still light."

"You're leaving?" Bennet asks.

"You could come with me."

He thinks about it. You can see that he'd like to. "I said I'd do three nights," he says. "So I'd better stick it out." He holds out his hand, and you shake it. "Tell my mother I'm all right."

The supply wagon is turning around in the yard, empty. The driver looks at the place beside you where Bennet sat on the way up, and shakes the reins.

*(This goes on to the ending called Lost, which is written with the last piece.)*

- Go back to the start of the draft. -> start

# dw_days
"Same three it is," you say.

The castle's four men come down off the wall, laughing about something, and go to find their breakfast. Harwick's men come in from their posts, and sit down against the barracks wall again. Somebody brings a pot of porridge out to them, and there's enough in it for the three of you.

You eat, and then you go and wash at the pump in the corner of the yard. The water is so cold that it hurts. When you get back, Bennet is asleep against the wall with the bowl still in his lap.

Pryce walks past with a book under his arm. He stops to write something in it, and then he takes it up the steps to the gate tower.

? adc_uc_roster_pages: It's the same watch book. You can see the gap where he cut out the two sheets.
? not adc_uc_roster_pages: It's a new watch book. You know what happened to the old one.

You're back on the low post at dusk. You could sleep until then. Or you could sleep for a few hours, and use the rest of the day for something else.

- Sleep until dusk. [All day. A full rest, and advantage on tonight's roll] -> dw_sleep
- Get a look at the watch book, up in the gate tower. -> dw_count
- Find Pryce on his own, and ask him what's really out there. -> dw_alone
- Go back out through the far gate, and look around by daylight. -> dw_ground

# dw_sleep
set dw_slept
You wake Bennet up for long enough to get him indoors. There are two empty bunks at the back of the barracks, under a pile of blankets, and he's asleep again before you've taken your boots off.

You sleep straight through the noon bell. When you open your eyes, somebody has lit the lamps.

-> dw_summons

# dw_count
You sleep for four hours in an empty bunk, and wake up when the noon bell rings. Then you climb the steps to the gate tower, as if you had a reason to.

There's a guardroom at the top, with its door open. The watch book is lying on a table by the window. Two of the castle's men are sitting at the other end of the same table, eating bread and soup.

You can read a little of it from here. Every man on the watch has made his own mark next to his name, and Pryce has signed the bottom of the page. It would be hard to say that somebody changed the numbers in that.

- Wait on the stairs until they've finished eating, then slip in. [Stealth DC 13] -> pass: dw_count_stealth | fail: dw_count_fail
- Sit down with them, and get a page out under their noses. [Sleight of Hand DC 13] -> pass: dw_count_hand | fail: dw_count_fail_hand
- "The sergeant wants me to check my name's in there." [Deception DC 13] -> pass: dw_count_lie | fail: dw_count_fail_lie
- if sp_mage_hand: Let the wind turn the page for you. [Mage Hand] -> dw_count_magic
- Leave it alone, and go back down. -> dw_count_leave

# dw_count_stealth
You wait around the bend of the stairs. After a while two stools scrape on the floor, and the men come out onto the landing and go up, to take their turn on the roof.

You've got the room to yourself for about as long as it takes to count to fifty. That's enough.

-> dw_count_page

# dw_count_hand
"Is there any more of that soup?" you ask, and you sit down before they can say no.

One of them pushes the pot across to you. The other wants to know what it was like out there last night, and you tell him the whole story, with plenty of pointing at the window. They both look, every time.

By the end of it you've had a bowl of soup, and there's a page of the watch book up your sleeve.

-> dw_count_page

# dw_count_lie
"The sergeant wants me to check my name's in there," you say. "He says they won't pay me if it's spelled wrong."

"They won't, either," one of the men says. "They did it to me." He slides the book down the table to you, and goes back to telling his friend about the money he never got.

You turn back a few pages. It takes you a long time to find your name.

-> dw_count_page

# dw_count_magic
You stay on the stairs, and lift one finger. Across the room a page of the watch book turns over, and then another one.

"Shut that window," one of the men says.

"It is shut."

They both go over to look at it. Behind them, a page works itself loose from the stitching, slides off the table, and floats out through the door to you.

-> dw_count_page

# dw_count_page
set dw_proof
You take a full page from further back, where nobody will look until payday, and you read it on the way down.

It's seven nights. The castle's men have taken turns, one night on and three nights off. Harwick's men are on for three nights in every four, all the way down the page. Every one of them has made his mark beside it, and Pryce has signed it.

You fold it up small, and put it inside your boot.

-> dw_summons

# dw_count_fail
You wait around the bend of the stairs. After a while two stools scrape on the floor, and the men come out. One of them has the watch book under his arm.

"He wants it locked up when nobody's in there," he's saying. "After last time."

You're already on your way down.

That's most of the day gone, and you've got nothing to show for it.

-> dw_summons

# dw_count_fail_hand
"Is there any more of that soup?" you ask, and you sit down before they can say no.

They're friendly enough. They give you a bowl, and they ask you about the low post. But as soon as your elbow gets near the book, one of the men picks it up and puts it in the cupboard behind him.

"Sorry," he says, and turns the key. "It isn't you. The sergeant's been funny about it, since last time."

It's good soup, but it's all you're going to get up here today.

-> dw_summons

# dw_count_fail_lie
"The sergeant wants me to check my name's in there," you say. "He says they won't pay me if it's spelled wrong."

"Does he?" The man pulls the book toward him, and runs his finger down the page. "There you are. It looks all right to me." He turns it around, so that you can see your own name, and he leaves his hand on it.

You thank him. There isn't much else you can do.

-> dw_summons

# dw_count_leave
Two men and an open door aren't good odds, and you've got two more nights to get through in this place. You go back down before either of them looks up.

You spend what's left of the afternoon sitting next to Bennet, who sleeps through all of it.

-> dw_summons

# dw_alone
You sleep for four hours in an empty bunk, and wake up when the noon bell rings. It takes you another hour to find Pryce without somebody standing next to him.

He's in a storeroom behind the barracks, sitting at a table made from two barrels and a plank. There's a sheet of paper in front of him, and a pen in his hand. He's only written one line. When you come in, he turns the paper over.

"You should be asleep," he says.

"I had a few hours," you say. "I want to talk about last night."

- "You counted us in this morning. You were afraid you'd only get to two." [Persuasion DC 13] -> pass: dw_alone_talk | fail: dw_alone_fail
- "Who's the letter for?" [Insight DC 13] -> pass: dw_alone_letter | fail: dw_alone_fail_letter
- "It isn't Lord Ashdown's name on that list. It's yours." [Intimidation DC 13] -> pass: dw_alone_press | fail: dw_alone_fail_press
- "Never mind. It can wait." -> dw_alone_leave

# dw_alone_talk
"You counted us in this morning," you say. "You were afraid you'd only get to two."

Pryce puts the pen down. "I've been doing it for months," he says. "I do it every morning."

"Then you don't like this any more than I do. So help me. I've got a boy out there who'd climb over that wall for anybody who asked him nicely."

He rubs his eyes with the heels of his hands. "So did I," he says.

-> dw_alone_help

# dw_alone_letter
"Who's the letter for?" you ask.

"It's not for anybody."

He says it too quickly. You look at the back of the paper, and the ink has come through. You can read it, if you do it backward. *I am sorry to have to tell you.* There's a gap after that, about as long as a name.

"You're writing it before you know who it's for," you say.

Pryce looks at the paper for some time. "It's easier than doing it afterward," he says. "I had to do that a few times. When you know who it was, you can't think of anything to say."

"I'd sooner you didn't have to send it."

"So would I," he says.

-> dw_alone_help

# dw_alone_press
"It isn't Lord Ashdown's name on that list," you say. "It's yours. You read it out, and you sign the book. When somebody comes here to ask who sent those men outside, who do you think he's going to point at?"

Pryce doesn't get angry. He looks like a man who's been told something he already knew.

"Me," he says.

"So maybe you should start sending them home alive."

-> dw_alone_help

# dw_alone_help
set dw_pryce_help
He gets up, and closes the door.

"It isn't Karr's riders," he says. "You'll have guessed that. My lord has ordered us not to talk about it, and he'd have me flogged for saying this much."

"Then what is it?"

"Ask me again when you've had another night of it. You wouldn't believe me now." He lowers his voice. "But I choose who goes up on that wall. From tonight there'll be two men over the gate who do what I tell them. They won't shoot because somebody shouted. They'll wait until they can see what they're shooting at."

? adc_dw_shaken: "It's a bit late," you say. "Bennet nearly lost a hand last night."
? not adc_dw_shaken: "Hew says two men were shot out there," you say. "It's a bit late for them."

"I know it is," Pryce says. He opens the door again, and looks both ways before he lets you out. "Stay behind the stones. It's never come over them."

-> dw_summons

# dw_alone_fail
"You counted us in this morning," you say. "You were afraid you'd only get to two."

Pryce looks at you, and for a moment you think he's going to answer.

Then there are boots in the passage, and one of the castle's men puts his head around the door. He wants to know where the lamp oil is. Pryce tells him. It takes a while, and by the end of it he's got his sergeant's face on again.

"It's Karr's riders," he tells you. "You heard the men. Go and get some sleep."

He holds the door open until you've gone through it.

-> dw_summons

# dw_alone_fail_press
"It isn't Lord Ashdown's name on that list," you say. "It's yours. If anybody comes asking about those men, he'll point at you."

"Then he'll point at me." Pryce stands up. He's a big man, and it's a small room. "I've been threatened by better than you. It's Karr's riders out there. You heard the men."

He holds the door open until you've gone through it.

-> dw_summons

# dw_alone_fail_letter
"Who's the letter for?" you ask.

"My sister." He folds it in half, and in half again. "She worries about the cold up here."

It could be true. You look for something in his face that says it isn't, and all you can see is that he's very tired.

"Go and get some sleep," he says. "You'll need it." He holds the door open until you've gone through it.

-> dw_summons

# dw_alone_leave
"Never mind," you say. "It can wait."

"Then get some sleep," Pryce says. He doesn't turn the paper back over until you're outside.

You lie down for what's left of the afternoon, but you're too wide awake for it to do much good.

-> dw_summons

# dw_ground
You sleep for four hours in an empty bunk, and wake up when the noon bell rings. The men on the far gate think you've gone mad, but the bridge is down, and nobody has told them to stop you.

=== Walk out over the bridge...
-> dw_ground_out

# dw_ground_out
[b]◈ THE LOW POST[/b]

It's a different place by daylight. You can see the whole pass, grey rock on both sides and the road going up between them, and there's nothing on it. The ground around the post is covered in hoofprints. They're split like a deer's, and longer than your hand.

They all come from somewhere, so you could follow them back there. Or you could work out why it comes to this spot.

- Follow the hoofprints. [Survival DC 12] -> pass: dw_ground_track | fail: dw_ground_fail
- Work out where you'd hide, if you were hunting here. [Investigation DC 12] -> pass: dw_ground_think | fail: dw_ground_fail_think
- Go back inside while the bridge is still down. -> dw_ground_leave

# dw_ground_track
You follow them down the bank to the stream, and there they stop. It walks in the water. You go up along the edge, looking for a wet stone or a scrape in the mud, and a quarter of a mile on you find the place where it climbs out again.

-> dw_ground_cleft

# dw_ground_think
It would want water, and it would want to see the post without being seen from the castle. You stand in the middle of the ring and turn around slowly. There's only one spot like that, up beyond the bend of the stream, where the rocks have split apart.

It takes you a quarter of an hour to walk there.

-> dw_ground_cleft

# dw_ground_cleft
set dw_pine
There's a crack in the cliff, just wide enough for a horse. You smell it before you see it. You throw a stone in, and wait, and then you throw a bigger one. Nothing comes out.

It's empty, and the floor is flattened like the straw in a stable. At the back there's a heap of boots and belts. The leather has been chewed. You count the belts, because the boots aren't all in pairs, and there are nine of them. Some still have a rag of dirty crimson caught in the buckle.

So Harwick's men didn't run away, and it wasn't Karr's riders who took them. They were eaten.

You leave the heap where it is. If you carried nine belts in through that gate, you'd have to explain them to somebody.

On the way back you pass a dead pine that's been split by lightning. The wood is so full of resin that it sticks to your hands. It would burn hot and fast, even if it was wet. You fill your arms with it, and stack it inside the ring of stones, where you can reach it in the dark.

-> dw_summons

# dw_ground_fail
You follow them down the bank to the stream, and there they stop. It must walk in the water. You go a long way up one side and a long way down the other, and you never find the place where it comes out.

Somebody on the wall blows a horn. They want the bridge up, so you have to go back.

-> dw_summons

# dw_ground_fail_think
You pick out three good places, and you climb up to every one of them. The first is a hollow full of old leaves. The second is a ledge that a goat would think twice about. By the time you've scrambled up to the third, and found nothing there either, somebody on the wall is blowing a horn. They want the bridge up, so you have to go back.

-> dw_summons

# dw_ground_leave
Whatever made those prints, you don't want to meet it on your own. You go back in over the bridge.

You lie down for what's left of the afternoon, but you're too wide awake for it to do much good.

-> dw_summons

# dw_summons
A man in Gault blue finds you in the yard. "Lord Ashdown would like to see you," he says. "Now, if it suits you."

He says it very politely, and then he waits for you to walk in front of him.

=== Go up to the keep...
-> dw_ashdown

# dw_ashdown
set met_ashdown
[b]◈ THE KEEP[/b]

It's a small room for a lord, high up, with a good fire and one narrow window. The man standing beside it is human and close to sixty, lean, with dark brown skin and short white hair and beard. His eyes hardly move at all.

"Come in and get warm," he says. "I'm Corin Ashdown. I like to meet anybody who stands guard for me."

"${name}," you say.

He pours out two cups of wine, and gives you the fuller one.

? adc_dw_letter: "You're Sir Gervase's man, I'm told," he says. "How is he? He wrote to the Viscount about me, and he didn't sound happy."
? adc_dw_letter: "He didn't ask me to pass anything on," you say.
? not adc_dw_letter: "Addercombe hired you, I'm told," he says. "It must be costing them a good deal. They wrote to the Viscount about me, and they didn't sound happy."
? not adc_dw_letter: "They didn't ask me to pass anything on," you say.

He smiles at that. "Was it a hard night?"

"It was a long one."

"It was for me, too," he says. "Something woke me, a little after midnight, and I never got back to sleep." He drinks some of his wine. "You don't have the look of a man who does this for the pleasure of it. What brought you up here?"

It's a friendly question. He's watching you very closely while he waits for the answer.

- "I was offered money, and I like money." -> dw_ash_coin
- "Bennet Cole's mother is worried about him. So here I am." -> dw_ash_bennet
- "They were a man short. I had the time." -> dw_ash_guarded

# dw_ash_coin
set dw_ash_read = coin
"I was offered money," you say, "and I like money."

"That's a good, clear reason," Lord Ashdown says. "I wish more people would give it. I always know where I am with a man who tells me what he costs."

"I didn't tell you what I cost."

"No," he says. "You didn't. We might talk about that, one of these days."

-> dw_ash_window

# dw_ash_bennet
set dw_ash_read = bennet
"Bennet Cole's mother is worried about him," you say. "So here I am."

"Cole," Lord Ashdown says. "He's the tall one, with the curly hair. I've seen him from up here. He carries water for the older men without being asked." He nods. "I had a son who was like that. You're right to stay close to him."

You wish you'd told him something else.

-> dw_ash_window

# dw_ash_guarded
set dw_ash_read = guarded
"They were a man short," you say, "and I had the time."

"You had the time," he repeats. He seems to like it. "It's thirty miles uphill to a cold wall, with somebody else's quarrel waiting at the end of it. You must have a great deal of time."

"I'm very well organized."

He laughs, but he doesn't stop watching you.

-> dw_ash_window

# dw_ash_window
Down in the yard, chains start to rattle. Lord Ashdown looks out of the window.

"Leave that gate open," he says. "The wagon isn't in yet."

He doesn't raise his voice. He might have been talking to you. But the man at the winch is right across the other side of the yard, and he stops with his hand on the crank, and looks up.

"That's quite a voice, my lord," you say.

"It saves a lot of running about." He takes your empty cup from you, and walks you to the door himself. "Stay behind the stones tonight. I'd like to have you all back."

You think he means it. That's what bothers you, all the way down the stairs.

=== Go back out to the low post...
-> dw_night2

# dw_night2
[b]◈ THE LOW POST[/b]

You've had your supper, and the bridge has gone up behind you.

? sky = clear: The stars are out again, for about as long as it takes to light the coals. Then the fog comes down the pass.
? sky = grey: The cloud is down on the road already, and it gets thicker as the light goes.
? sky = rain: It's still raining, and the fog has come back with it.
? sky = fog: You find the post by walking into it.
? sky = snow: It's still snowing, and the fog has come back with it.

? dw_pine: "What's all this?" Bennet asks, looking at the pile of wood.
? dw_pine: "It's in case we need a big fire in a hurry," you say. You've told him and Hew what you found in that crack in the cliff. Bennet didn't finish his supper.
? dw_pryce_help: You look back at the wall. You can't see anybody up there, but Pryce said that he'd choose them himself.
? dw_slept: You've slept the whole day, and your head is clear.
? not dw_slept: You've only had a few hours' sleep in two days, and your eyes feel full of sand.

Hew holds out a lump of wool to you. You shake your head. He offers it to Bennet, and Bennet looks at it for a while before he says no.

? adc_dw_mimic: "If it does the woman again, I'll be all right," Bennet says. "I know what it is now."
? adc_dw_shaken: "If she's there again, I'll listen to you first," Bennet says. "I promise."

She isn't there again. Midnight goes by, and there's nothing out there but the stream. You're starting to think that you might get away with it.

Then you hear somebody running.

=== Look out over the wall...
-> dw_toby

# dw_toby
set adc_dw_knows_toby
He's coming down the road toward you, out of the fog, and he's breathing in great sobs.

"Open the gate! It's out here! Sergeant, please, open the gate!"

It's a young man's voice. Bennet's spear hits the ground.

"That's Toby," he says.

Then somebody else speaks, out of the same patch of fog. This voice is calm, and it isn't raised at all, and you can hear every word.

"Leave it shut. Nobody opens that gate."

You were drinking his wine a few hours ago. That's Lord Ashdown. But the castle is behind you, and the voice is in front.

"Open the gate!" Toby Barker screams again. "It's out here! Sergeant, please, open the gate!"

? adc_dw_mimic: It only knows how to repeat things. So somebody said this, once. Toby stood outside that gate and begged, and Lord Ashdown stood on top of it and told them to leave it shut.
? adc_dw_shaken: The woman last night said the same words over and over, too. There was never any woman. Something out there steals voices, and it can only have stolen these two in one place. Toby stood outside that gate and begged, and Lord Ashdown stood on top of it and told them to leave it shut.

? adc_uc_ending = quiet_roster: "They never found him," Bennet says. "He's alive. He's been out here the whole time!" He's already got both hands on the wall.
? adc_uc_ending = exposed_all: "Pryce lied to his mother," Bennet says. "What if he lied about the rope as well? What if they never hanged him?" He's already got both hands on the wall.

- if adc_uc_ending = quiet_roster: "Toby's dead, Bennet. They hanged him. I've known since before we left." -> dw_hold_truth
- if adc_uc_ending = exposed_all: "They hanged him, Bennet. That part was true." [Persuasion DC 14] -> pass: dw_hold_talk | fail: dw_hold_talk_fail
- Get your arms around him, and hang on. [Athletics DC 14] -> pass: dw_hold_grab | fail: dw_hold_grab_fail
- "Toby! Who patched your coat for you?" [Insight DC 14] -> pass: dw_hold_ask | fail: dw_hold_ask_fail
- if sp_sleep: Put him to sleep. [Sleep] -> dw_hold_sleep
- if sp_command: Tell him to stop, with magic behind it. [Command] -> dw_hold_command
- if sp_hold: Freeze him where he stands. [Hold Person] -> dw_hold_freeze

# dw_hold_truth
set dw_bennet_knows
set dw_told_now
"Toby's dead, Bennet," you say. "They hanged him, in that yard. I've known since before we left."

He turns around. You've never seen anybody look at you like that.

"He ran for home, and they caught him," you say. "It isn't him out there. Something heard him that night, and it's using his voice. I'm sorry. I should have told you."

"Open the gate!" Toby's voice begs, behind him.

Bennet slides down with his back against the stones, and puts his hands over his ears.

-> dw_sit_out

# dw_hold_talk
"They hanged him, Bennet," you say. "That part was true."

"How do you know?"

? pryce = talked: "Because Pryce told me to my face. He wasn't proud of it, and he had no reason to make it up."
? not pryce = talked: "Because I read it in the watch book. He wrote it down for the paymaster. He wasn't expecting any of us to see it."

"Open the gate!" Toby's voice begs. Bennet's whole body jerks toward it.

"Something heard him say that," you tell him. "It's been saying it ever since. If you go out there, it'll have your voice too, and your mother will be the next one who has to hear about it."

He stays where he is. It takes him a long time to let go of the wall.

-> dw_sit_out

# dw_hold_talk_fail
"They hanged him, Bennet," you say. "That part was true."

"Pryce says so! Pryce said he was lost on watch!"

"I know, but listen to me..."

"Sergeant, please!" Toby's voice cracks in the middle, and that's the end of it. Bennet goes over the wall.

-> dw_over

# dw_hold_grab
You get both arms around him from behind, and sit down. He's stronger than you are when he's frightened, and he gets an elbow into your ribs, twice. You don't let go.

"He's right there!" he shouts. "He's right there!"

Hew can't hear any of it, but he can see. He comes across the ring on his hands and knees, and sits down on Bennet's legs.

The three of you stay like that until Bennet stops fighting, and starts to cry.

-> dw_sit_out

# dw_hold_grab_fail
You get both arms around him from behind. He's stronger than you are when he's frightened. His head snaps back and catches you on the mouth, and for a second you can't see.

A second is all he needs. When your eyes clear, he's over the wall.

-> dw_over

# dw_hold_ask
"Wait," you tell Bennet. "Give me one question." You lean over the stones, and shout. "Toby! Who patched your coat for you?"

"Open the gate! It's out here!"

"He'd know that," Bennet says slowly. "Rafe did it. He was there when Rafe did it. We both were." He wets his lips, and he calls out himself. "Toby? It's Ben. Who patched your coat?"

"Sergeant, please," Toby's voice sobs. "Open the gate!"

Bennet waits for a long time, in case there's any more.

"That isn't him," he says.

-> dw_sit_out

# dw_hold_ask_fail
"Wait," you tell Bennet. "Give me one question." You lean over the stones, and shout. "Toby! Who patched your coat for you?"

For a moment there's nothing but the stream. Then somebody out there starts to cry.

"You're scaring him!" Bennet says. "He's half dead, and you're asking him about his coat!"

You make a grab for him, and you get a handful of his cloak. The rest of him is already over the wall.

-> dw_over

# dw_hold_sleep
You touch two fingers to the side of his neck, and say the word under your breath. He sways. You catch him before he hits the stones, and lay him down next to the coals.

It doesn't last long. When he wakes up, Hew has got an arm around him, and you've got hold of his belt. By then he's too confused to climb anything.

"Open the gate!" Toby's voice begs, in exactly the same way as before. Bennet listens to it five times, and you watch him work it out.

"That isn't him," he says.

-> dw_sit_out

# dw_hold_command
"Stop," you say, and there's magic in it.

He stops, with one knee on top of the wall. You've got about as long as it takes to breathe in. You take him by the belt and pull him down backward, and Hew helps you to sit on him.

"Open the gate!" Toby's voice begs, in exactly the same way as before. Bennet listens to it five times, and you feel him stop pushing.

"That isn't him," he says.

-> dw_sit_out

# dw_hold_freeze
You say the words, and close your hand. Bennet stops with both palms flat on the wall. Only his eyes can move.

"I'm sorry," you tell him. "I'll let you go in a minute. Just listen to him first."

"Open the gate! It's out here! Sergeant, please, open the gate!" It comes five times, and it's the same every time, right down to the sob in the middle. When you open your hand again, Bennet stays where he is.

"That isn't him," he says.

-> dw_sit_out

# dw_over
set dw_bennet_hurt
"Toby!" he's shouting. "Toby, it's me!"

? dw_pryce_help: Nobody shoots at him. That's Pryce's doing.
? not dw_pryce_help: A bolt hisses over your head from the castle, and then another one.

You go after him. You can hear him, ten paces ahead, and then you can't. The voice has stopped as well.

Something very big moves in the fog. You get one look at it, a long pale head coming down from much too high up, and then Bennet screams.

You get hold of his arm and pull. Something else is pulling the other way. Then a burning stick goes past your ear, end over end, and hits it in the face. Hew is standing on top of the wall with another one ready.

It lets go. You drag Bennet back over the stones by his collar.

His side is torn open from the armpit to the hip. You and Hew hold his cloak against it with all four hands, and you talk to him the whole time, about anything you can think of. After an hour the bleeding slows down. After two, he squeezes your wrist.

"It wasn't him," he whispers.

"No," you say. "It wasn't."

=== Wait for it to get light...
-> dw_dawn2

# dw_sit_out
It goes on begging for the gate until the coals have burned low. Then it stops, and there's only the stream.

? adc_uc_ending = exposed_all: "So he didn't run because he was tired," Bennet says. "He saw it. He ran to the gate, and they wouldn't let him in." He wipes his nose on his sleeve. "He was always so careful. I knew it didn't add up."
? adc_uc_ending = exposed_all: "Lord Ashdown gave the order," you say. "I'd know that voice anywhere. And after that, they hanged him for running away."
? adc_uc_ending = exposed_all: "Pryce was there," Bennet says. "Toby was calling to him by his rank."
? adc_uc_ending = exposed_all: "I heard. I'm going to have a talk with Pryce."
? adc_uc_ending = quiet_roster and dw_told_now: "He was calling for the gate," Bennet says, after a long time. "He saw that thing, and he ran to the gate, and they wouldn't let him in."
? adc_uc_ending = quiet_roster and dw_told_now: "Lord Ashdown gave the order," you say. "I'd know that voice anywhere. I didn't know about this part until tonight. I thought Toby ran because he'd had enough."

- if adc_uc_ending = exposed_all: "I'll tell the Viscount every word of it." -> dw_sit_viscount
- if adc_uc_ending = exposed_all: "Stay close to me tomorrow. I mean it." -> dw_sit_close
- if adc_uc_ending = quiet_roster and dw_told_now: "Ask me whatever you like. I'll tell you the truth." -> dw_sit_ask
- if adc_uc_ending = quiet_roster and dw_told_now: "Be as angry with me as you like. Just be angry in here." -> dw_sit_angry
- if adc_uc_ending = quiet_roster and not dw_told_now: "There's something I have to tell you about Toby." -> dw_sit_tell
- if adc_uc_ending = quiet_roster and not dw_told_now: Let him think that the thing in the fog killed Toby. -> dw_sit_hide

# dw_sit_viscount
"I'll tell the Viscount every word of it," you say.

"Will he believe you? A voice in the fog?"

It's a good question. "I'll have to give him something better than that, then," you say. "We've got one more night to find it."

=== Wait for it to get light...
-> dw_dawn2

# dw_sit_close
"Stay close to me tomorrow," you say. "I mean it. Closer than tonight."

"I dropped my spear," he says. "I didn't even think. I heard him, and I dropped it."

"He was your friend. I'd be worried about you if you hadn't."

He picks the spear up, and lays it across his knees.

=== Wait for it to get light...
-> dw_dawn2

# dw_sit_ask
"Ask me whatever you like," you say. "I'll tell you the truth."

He asks you who else knows, and you tell him: Rafe, and nobody else at home. He asks if it was quick. You say that you weren't there, and that you hope so.

-> dw_sit_edith

# dw_sit_angry
"Be as angry with me as you like," you say. "Just be angry in here."

"I am," Bennet says. "I sat in that inn and told you somebody should go and look for him. You let me say it." It's a while before he goes on. "Who else knows?"

"Rafe. Nobody else at home."

-> dw_sit_edith

# dw_sit_tell
set dw_bennet_knows
"There's something I have to tell you about Toby," you say. "He got away from that thing. He ran for home, and the castle's men caught him, and they hanged him for it. Rafe and I found out in Addercombe, and we didn't tell anybody."

Bennet doesn't move. "He got away from it," he says. "They wouldn't let him in, and then they hanged him because he wouldn't stay out." He says it quietly, as if he's checking that he's got it right. "And you let me talk about him, all the way up here."

"I did. I'm sorry."

-> dw_sit_edith

# dw_sit_edith
"His mother doesn't know," Bennet says. "She thinks he was lost."

"I'm asking you not to tell her yet," you say. "Rafe and I had only half of it. If she has to hear it, she should hear all of it."

He thinks about that until the coals are nearly out.

"All right," he says. "But when we get home, I'm not lying to Edith."

=== Wait for it to get light...
-> dw_dawn2

# dw_sit_hide
"So that's what happened to him," Bennet says. "It got him. He was right outside the gate, and they wouldn't open it."

You could put him right. He's shaking, and you've got one more night to get through with him.

"They wouldn't open it," you say. That much is true.

He nods, and pulls his cloak around him. "At least I can tell his mother that somebody heard him," he says.

You wish he hadn't said that.

=== Wait for it to get light...
-> dw_dawn2

# dw_dawn2
The fog turns grey. There's one night left.

? dw_bennet_hurt: Bennet is still breathing. When the chains start to rattle, you and Hew pick him up between you, and carry him in over the bridge.
? not dw_bennet_hurt: Nobody has said anything for an hour. When the chains start to rattle, Bennet is the first one on his feet.

*(Piece 3 ends here. Next is the second morning, his second day, and the last night on the low post.)*

- Go back to the start of the draft. -> start
```
