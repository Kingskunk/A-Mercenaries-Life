# Double Watch · Playable Draft

Play this from the Story Boards server: `/draft#file=drafts/double_watch.md`. It runs from the Reeve's Hall in Addercombe through to all four endings and the lines that change three days later. The first page starts it from the beginning, or skips ahead for testing.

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
| `dw_slept` | On: he slept all day. The roll that night is at advantage |
| `dw_proof`, `dw_pryce_help`, `dw_pine` | On: what he got out of the two days. A signed page of the watch book, Pryce's help, or the pitch pine |
| `dw_ash_read` | What Lord Ashdown learned about him over the wine: `coin`, `bennet` or `guarded`. It's for the offer Ashdown makes at the end |
| `dw_bennet_knows` | On: after the secret ending, he's told Bennet that Toby was hanged |
| `dw_bennet_hurt` | On: Bennet went over the wall on the second night, and starts the third at half his strength. Also on if he went down in the fight and lived |
| `dw_bennet_dead`, `dw_arne_dead` | On: they died on the third night |
| `dw_beast_named` | On: Pryce has told him that it's called a leucrotta |
| `dw_wall_heard` | On: he shouted up to the men on the wall what the voices meant |
| `dw_ending` | `fair_watch`, `sent_back`, `silence` or `lost` |
| `dw_toby_told` | Who he told why Toby ran: `edith`, `rafe` or `nobody` |
| `sky` | `clear`, `grey`, `rain`, `fog` or `snow` |

**In the game:** this starts at level 3, seven days or more after *The Uncut Coat*, on any visit to the Reeve's Hall while it's open, once the player has met Marion. He also needs a Contractor's Insignia registered with House Gault, or the quest doesn't show up at all. It never expires.

**How the game tells `pryce`:** `talked` is `adc_uc_roster_pages`, `fought` is `adc_uc_fought_pryce`, `disguise` is `adc_uc_met_pryce` with neither of those, and `unseen` is none of the three.


**Heroic Inspiration:** for telling Bennet the truth about Toby on the second night, and for ending A.

**The third night's question:** asking how many fingers he's holding up needs no roll if he worked the voice out on the first night. Otherwise it's a roll with advantage, because the second night has shown everybody that it repeats itself.

**If Bennet is hurt on the second night:** in the game, healing him by day with a spell or a potion should give him his strength back for the third.

```play
let name = Rowan
let known_names = Rafe, Sutton, Marion, Cole, Toby, Barker, Edith, Halden, Pryce
let ending_ignores = adc_dw_stage, dw_tip, pryce, pryce_knows, met_corbin_moss, cm_seen, sp_message, sp_light, sp_mage_hand, sp_sleep, sp_command, sp_hold, dw_slept, dw_proof, dw_pryce_help, dw_pine, dw_ash_read, dw_bennet_knows, dw_bennet_hurt, dw_told_now, dw_names_said, dw_ran, dw_wall_heard, dw_day2, dw_count_tried, dw_ground_tried, dw_ground_day2, dw_pryce_day, dw_asked_fingers, dw_wagon_failed, dw_left_them, adc_dw_knows_toby, met_ashdown, met_bennet_cole, met_elinor_thorne, met_gervase_thorne, adc_dw_mimic, adc_dw_shaken, adc_dw_letter, dw_second, dw_asked_who, dw_asked_place, dw_met_bennet, adc_lv_asked_service, adc_uc_roster_pages

# start
[b]◈ DOUBLE WATCH · PLAY DRAFT[/b]

Pick how *The Uncut Coat* ended, and play it from the beginning:

- Only you and Rafe know that Toby was hanged. You took the whole book. Clear day. -> start_quiet_book
- Only you and Rafe know. Pryce gave you two sheets. Rafe never told you about the banner. Rain. -> start_quiet_pages
- Everyone knows that Toby was hanged. You took the whole book. Snow. -> start_open_book
- Everyone knows. Pryce gave you two sheets. Rafe never told you about the banner. Fog. -> start_open_pages
- Skip ahead. -> start_skip

# start_skip
Where do you want to start?

- On the wagon to Carrowmark. -> start_two
- The first morning at Carrowmark. -> start_three
- The third night, on the low post. -> start_four

# start_two
Pick who's going up there:

- Nobody knows Toby was hanged. You have the letter. Pryce never saw you. Clear. You know Light. -> start_two_a
- Everyone knows. You have Marion's note. Pryce gave you two sheets. Been here before. Rain. -> start_two_b
- Everyone knows. You have the letter. You fought Pryce for the book. Snow. You know Message. -> start_two_c
- Nobody knows. You have Marion's note. You fooled Pryce with a disguise. Fog. -> start_two_d

# start_three
Pick how things stand:

- Nobody knows Toby was hanged. The first night went well. You have the letter. Clear. You know Sleep. -> start_three_a
- Everyone knows. The first night went badly. You have Marion's note. Rain. You know Mage Hand. -> start_three_b
- Everyone knows. The first night went well. You fought Pryce for the book. Snow. You know Command. -> start_three_c
- Nobody knows. The first night went badly. Pryce never saw your real face. Fog. You know Hold Person. -> start_three_d

# start_four
Pick how things stand:

- Everyone knows. You have the letter, the page and Pryce. Bennet is well. Clear. You know Light. -> start_four_a
- Nobody knows, not even Bennet. You have the pine, and no letter. Bennet is hurt. Snow. -> start_four_b
- You told Bennet the truth. You have the letter and nothing else. Bennet is well. Rain. -> start_four_c

# start_four_a
set adc_uc_ending = exposed_all
set adc_dw_letter
set adc_dw_mimic
set pryce = fought
set pryce_knows
set dw_proof
set dw_count_tried
set dw_pryce_help
set dw_pryce_day
set dw_beast_named
set dw_ash_read = coin
set sp_light
set sky = clear
-> start_four_go

# start_four_b
set adc_uc_ending = quiet_roster
set adc_dw_shaken
set pryce = unseen
set dw_pine
set dw_ground_tried
set dw_bennet_hurt
set dw_ash_read = bennet
set sky = snow
-> start_four_go

# start_four_c
set adc_uc_ending = quiet_roster
set adc_lv_asked_service
set adc_dw_letter
set adc_dw_mimic
set pryce = disguise
set dw_bennet_knows
set dw_slept
set dw_ash_read = guarded
set sky = rain
-> start_four_go

# start_four_go
set met_bennet_cole
set met_elinor_thorne
set met_gervase_thorne
set met_ashdown
set adc_dw_knows_toby
set dw_day2
-> dw_night3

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

"Carrowmark," Rafe says, spitting the name out.

-> dw_letter

# dw_letter
? adc_uc_ending = quiet_roster: "Elinor, this is ${name}," Marion says. "Rafe vouches for him. ${name}, this is Elinor Thorne, Sir Gervase's daughter."
? adc_uc_ending = exposed_all: "Elinor, this is ${name}," Marion says. "He's the one who found out what happened to Toby. ${name}, this is Elinor Thorne, Sir Gervase's daughter."

Elinor gives you a quick nod and holds out the letter. "Read it," she says. "Lord Ashdown is very polite."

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

None of them asks you to go. They wait for you to decide on your own.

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
set dw_names_said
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

*(In the game he's free until morning, and the wagon is waiting in the muster yard. If he misses it, there's another one the next day.)*

=== Go down to the muster yard in the morning...
-> dw_wagon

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

She laughs, but she has to wipe her eyes. She's still standing at the gate until the road bends out of sight.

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

He laughs and goes to roll the dice again, then pauses, suddenly thinking about it.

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

He folds up his list slowly, avoiding your eyes.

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

What comes back isn't a word. It's breathing, slow and deep, far too big to belong to a person.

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

He says it as if he's waiting for you to argue. That's only one night counted so far. If you're going to swear to the pattern in front of the Viscount, you'll need to see it happen again.

- "Same three it is." [Stay, and use the day] -> dw_days
- "I've seen enough. Cross my name off." [Go home. Bennet stays] -> dw_walk_off

# dw_walk_off
"I've seen enough," you say. "Cross my name off."

? adc_dw_letter: Pryce gets out his list. "You answer to Thorne Hall, so I can't hold you," he says. He draws a line through your name. "No pay for one night. Head out while it's still light."
? not adc_dw_letter: Pryce gets out his list. "You're hired help, so I can't hold you," he says. He draws a line through your name. "No pay for one night. Head out while it's still light."

"You're leaving?" Bennet asks.

"You could come with me."

He thinks about it. You can see that he'd like to. "I said I'd do three nights," he says. "So I'd better stick it out." He holds out his hand, and you shake it. "Tell my mother I'm all right."

The empty supply wagon is turning around in the yard. You climb up. The driver glances at the empty seat beside you where Bennet sat on the way up, frowns, and shakes the reins.

-> dw_lost_left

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
You wake Bennet up for long enough to get him indoors. There are two empty bunks at the back of the barracks, under a pile of blankets, and he's asleep again before you've lain down.

You sleep straight through the noon bell. When you open your eyes, somebody has lit the lamps.

-> dw_summons

# dw_count
set dw_count_tried
You sleep for four hours in an empty bunk, and wake up when the noon bell rings. Then you climb the steps to the gate tower, as if you had a reason to.

There's a guardroom at the top, with its door open. The watch book is lying on a table by the window. Two of the castle's men are sitting at the other end of the same table, eating bread and soup.

You can read a little of it from here. Every man on the watch has made his own mark next to his name, and Pryce has signed the bottom of the page. It would be hard to say that somebody changed the numbers in that.

- Wait on the stairs until they've finished eating, then slip in. [Stealth DC 13] -> pass: dw_count_stealth | fail: dw_count_fail
- Sit down with them, and get a page out under their noses. [Sleight of Hand DC 13] -> pass: dw_count_hand | fail: dw_count_fail_hand
- "The sergeant wants me to make sure my name's in there." [Deception DC 13] -> pass: dw_count_lie | fail: dw_count_fail_lie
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
"The sergeant wants me to make sure my name's in there," you say. "He says they won't pay me if it's spelled wrong."

"They won't, either," one of the men says. "They did it to me." He slides the book down the table to you, and goes back to telling his friend about the money he never got.

You flip back a few pages, taking your time while you work one loose from the binding.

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

You fold it up small, and hide it with your things.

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

"Sorry," he says, and turns the key. "It's not you. The sergeant's been touchy about it since last time."

It's good soup, but it's all you're going to get up here today.

-> dw_summons

# dw_count_fail_lie
"The sergeant wants me to make sure my name's in there," you say. "He says they won't pay me if it's spelled wrong."

"Does he?" The man pulls the book toward him, and runs his finger down the page. "There you are. Looks all right to me." He turns it around, so that you can see your own name, and he leaves his hand on it.

You thank him. There isn't much else you can do.

-> dw_summons

# dw_count_leave
Two men and an open door aren't good odds, and you still have to eat and sleep in this place. You go back down before either of them looks up.

You spend what's left of the afternoon sitting next to Bennet, who sleeps through all of it.

-> dw_summons

# dw_alone
You sleep for four hours in an empty bunk, and wake up when the noon bell rings. It takes you another hour to find Pryce without somebody standing next to him.

He's in a storeroom behind the barracks, sitting at a table made from two barrels and a plank. There's a sheet of paper in front of him, and a pen in his hand. He's only written one line. When you come in, he turns the paper over.

"You should be asleep," he says.

"I had a few hours," you say. "I want to talk about last night."

- "You counted us in this morning. You were afraid you'd only get to two." [Persuasion DC 13] -> pass: dw_alone_talk | fail: dw_alone_fail
- "Who's the letter for?" [Insight DC 13] -> pass: dw_alone_letter | fail: dw_alone_fail_letter
- "It's not Lord Ashdown's name on that list. It's yours." [Intimidation DC 13] -> pass: dw_alone_press | fail: dw_alone_fail_press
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

Pryce looks at the paper for some time. "It's easier than doing it afterward," he says. "I had to do that a few times. When you know whose name goes on it, you can't think of anything to say."

"I'd rather you didn't have to send it."

"So would I," he says.

-> dw_alone_help

# dw_alone_press
"It's not Lord Ashdown's name on that list," you say. "It's yours. You read it out, and you sign the book. When somebody comes here to ask who sent those men outside, who do you think he's going to point at?"

Pryce doesn't get angry. He looks like a man who's been told something he already knew.

"Me," he says.

"So maybe you should start sending them home alive."

-> dw_alone_help

# dw_alone_help
set dw_pryce_help
He gets up, and closes the door.

"It's not Karr's riders," he says. "I'm sure you figured that out. My lord has ordered us not to talk about it, and he'd have me flogged for saying this much."

"Then what is it?"

"Ask me again after one more night. Right now you wouldn't believe me anyway." He lowers his voice. "But I choose who goes up on that wall. Starting tonight, I'm putting two men over the gate who listen to me. They won't shoot because somebody shouted. They'll wait until they can see what they're shooting at."

? adc_dw_shaken: "A little late for that," you say. "Bennet nearly lost a hand last night."
? not adc_dw_shaken: "Hew says two men were shot out there," you say. "A little late for them."

"I know it is," Pryce says. He opens the door again, and looks both ways before he lets you out. "Stay behind the stones. It's never come over them."

-> dw_summons

# dw_alone_fail
"You counted us in this morning," you say. "You were afraid you'd only get to two."

Pryce looks at you, and for a moment you think he's going to answer.

Then there are boots in the passage, and one of the castle's men puts his head around the door. He wants to know where the lamp oil is. Pryce tells him. It takes a while, and by the time the man leaves, Pryce has closed off again.

"It's Karr's riders," he tells you. "You heard the men. Go get some sleep."

He holds the door open until you've gone through it.

-> dw_summons

# dw_alone_fail_press
"It's not Lord Ashdown's name on that list," you say. "It's yours. If anybody comes asking about those men, he'll point at you."

"Then he'll point at me." Pryce stands up. He's a big man, and it's a small room. "I've been threatened by better than you. It's Karr's riders out there. You heard the men."

He holds the door open until you've gone through it.

-> dw_summons

# dw_alone_fail_letter
"Who's the letter for?" you ask.

"My sister." He folds it in half, and in half again. "She worries about the cold up here."

It could be true. You look for something in his face that says it isn't, and all you can see is that he's very tired.

"Go get some sleep," he says. "You'll need it." He holds the door open until you've gone through it.

-> dw_summons

# dw_alone_leave
"Never mind," you say. "It can wait."

"Then get some sleep," Pryce says. He doesn't turn the paper back over until you're outside.

You lie down for what's left of the afternoon, but you're too wide awake for it to do much good.

-> dw_summons

# dw_ground
set dw_ground_tried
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

So Harwick's men didn't run away, and it wasn't riders who took them. They were eaten.

You leave the heap where it is. Carrying nine chewed belts back through the gate would raise questions you aren't ready to answer.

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
? not dw_day2: A man in Gault blue finds you in the yard. "Lord Ashdown would like to see you," he says. "Now, if you don't mind."

? not dw_day2: He says it very politely, and then he waits for you to walk in front of him.
? dw_day2: The light is going. Hew and Bennet are waiting for you at the far gate, and Hew has brought your supper wrapped in a cloth.
? dw_day2 and dw_bennet_hurt: Bennet is on his feet. He's using his spear to stay there.

- if not dw_day2: Go up to the keep. -> dw_ashdown
- if dw_day2: Go out to the low post. -> dw_night3

# dw_ashdown
set met_ashdown
[b]◈ THE KEEP[/b]

It's a small room for a lord, high up, with a good fire and one narrow window. The man standing beside it is human and close to sixty, lean, with dark brown skin and short white hair and beard. His eyes hardly move at all.

"Come in and get warm," he says. "I'm Corin Ashdown. I like to meet anybody who stands guard for me."

"${name}," you say.

He pours out two cups of wine, and gives you the fuller one.

? adc_dw_letter: "I hear you're Sir Gervase's man," he says. "How is he? He wrote to the Viscount about me, and he didn't sound happy."

? adc_dw_letter: "He didn't send me with a message," you say.

? not adc_dw_letter: "I hear Addercombe hired you," he says. "It must be costing them plenty. They wrote to the Viscount about me, and they didn't sound happy."

? not adc_dw_letter: "They didn't send me with a message," you say.

He smiles at that. "Was it a hard night?"

"It was a long one."

"It was for me, too," he says. "Something woke me, a little after midnight, and I never got back to sleep." He drinks some of his wine. "You don't look like a man who does this for fun. What brought you up here?"

It's a friendly question. He's watching you very closely while he waits for the answer.

- "I was offered money, and I like money." -> dw_ash_coin
- "Bennet Cole's mother is worried about him. So here I am." -> dw_ash_bennet
- "They were a man short. I had the time." -> dw_ash_guarded

# dw_ash_coin
set dw_ash_read = coin
"I was offered money," you say, "and I like money."

"That's a clear reason," Lord Ashdown says. "I wish more people were that plain about it. I always know where I stand with a man who tells me his price."

"I didn't tell you my price."

"No," he says. "You didn't. Maybe we'll talk about that one of these days."

-> dw_ash_window

# dw_ash_bennet
set dw_ash_read = bennet
"Bennet Cole's mother is worried about him," you say. "So here I am."

"Cole," Lord Ashdown says. "He's the tall one, with the curly hair. I've seen him from up here. He carries water for the older men without being asked." He nods. "I had a son like that. You're right to stay close to him."

Now he knows what you care about. You wish you'd told him something else.

-> dw_ash_window

# dw_ash_guarded
set dw_ash_read = guarded
"They were a man short," you say, "and I had the time."

"You had the time," he repeats. He seems to like it. "It's thirty miles uphill to a cold wall, with somebody else's quarrel waiting at the end of it. You must have a lot of free time."

"I'm just very well organized."

He laughs, but he doesn't stop watching you.

-> dw_ash_window

# dw_ash_window
Down in the yard, chains start to rattle. Lord Ashdown looks out of the window.

"Leave that gate open," he says. "The wagon isn't in yet."

He doesn't raise his voice. He might have been talking to you. But the man by the gate is right across the other side of the yard, and he stops with his hand on the crank, and looks up.

"That's quite a voice, my lord," you say.

"It saves a lot of running around." He takes your empty cup from you, and walks you to the door himself. "Stay behind the stones tonight. I'd like to see all of you back in the morning."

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
? adc_dw_shaken and not dw_pine: "If she's there again, I'll listen to you first," Bennet says. "I promise."
? adc_dw_shaken and dw_pine: "There wasn't any woman, was there?" Bennet asks. "Not with nine belts in that hole."

? adc_dw_shaken and dw_pine: "I don't think so," you say.

She isn't there again. Midnight goes by, and there's nothing out there but the stream. You're starting to think tonight might stay quiet.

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

? adc_dw_mimic: It only knows how to repeat things. So somebody said this, once. Toby begged outside the wall, and Lord Ashdown looked down from above and told them to leave it shut.
? adc_dw_shaken: The woman last night said the same words over and over, too. There was never any woman. Something out there steals voices, and it can only have stolen these two in one place. Toby begged outside the wall, and Lord Ashdown looked down from above and told them to leave it shut.

? adc_uc_ending = quiet_roster: "They never found him," Bennet says. "He's alive. He's been out here the whole time!" He's already got both hands on the wall.
? adc_uc_ending = exposed_all: "Pryce lied to his mother," Bennet says. "What if he lied about the rope too? What if they never hanged him?" He's already got both hands on the wall.

- if adc_uc_ending = quiet_roster: "Toby's dead, Bennet. They hanged him. I've known since before we left." -> dw_hold_truth
- if adc_uc_ending = exposed_all: "They hanged him, Bennet. That part was true." [Persuasion DC 14] -> pass: dw_hold_talk | fail: dw_hold_talk_fail
- Get your arms around him, and hang on. [Athletics DC 14] -> pass: dw_hold_grab | fail: dw_hold_grab_fail
- "Toby! Who patched that coat of yours?" [Insight DC 14] -> pass: dw_hold_ask | fail: dw_hold_ask_fail
- if sp_sleep: Put him to sleep. [Sleep] -> dw_hold_sleep
- if sp_command: Tell him to stop, with magic behind it. [Command] -> dw_hold_command
- if sp_hold: Freeze him where he stands. [Hold Person] -> dw_hold_freeze

# dw_hold_truth
set dw_bennet_knows
set dw_told_now
"Toby's dead, Bennet," you say. "They hanged him, in that yard. I've known since before we left."

He turns around, staring at you in shock and betrayal.

"He ran for home, and they caught him," you say. "It's not him out there. Something heard him that night, and it's using his voice. I'm sorry. I should have told you."

"Open the gate!" Toby's voice begs, behind him.

Bennet slides down with his back against the stones, and puts his hands over his ears.

-> dw_sit_out

# dw_hold_talk
"They hanged him, Bennet," you say. "That part was true."

"How do you know?"

? pryce = talked: "Because Pryce told me to my face. He wasn't proud of it, and he had no reason to make it up."
? not pryce = talked: "Because I read it in the watch book. He wrote it down for the paymaster. He wasn't expecting any of us to see it."

"Open the gate!" Toby's voice begs. Bennet's whole body jerks toward it.

"Something heard him say that," you tell him. "It's been saying it ever since. If you go out there, it'll have your voice too, and your mother will be the next one getting a letter."

He stays where he is. It takes him a long time to let go of the wall.

-> dw_sit_out

# dw_hold_talk_fail
"They hanged him, Bennet," you say. "That part was true."

"According to Pryce! Pryce also said he was lost on watch!"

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
"Wait," you tell Bennet. "Give me one question." You lean over the stones, and shout. "Toby! Who patched that coat of yours?"

"Open the gate! It's out here!"

"He'd know that," Bennet says slowly. "Rafe did it. He was there when Rafe did it. We both were." He wets his lips, and he calls out himself. "Toby? It's Ben. Who patched that coat?"

"Sergeant, please," Toby's voice sobs. "Open the gate!"

Bennet waits for a long time, in case there's any more.

"That's not him," he says.

-> dw_sit_out

# dw_hold_ask_fail
"Wait," you tell Bennet. "Give me one question." You lean over the stones, and shout. "Toby! Who patched that coat of yours?"

For a moment there's nothing but the stream. Then somebody out there starts to cry.

"You're scaring him!" Bennet says. "He's half dead, and you're asking him about his coat!"

You make a grab for him, and you get a handful of his cloak. The rest of him is already over the wall.

-> dw_over

# dw_hold_sleep
You touch two fingers to the side of his neck, and say the word under your breath. He sways. You catch him before he hits the stones, and lay him down next to the coals.

It doesn't last long. When he wakes up, Hew has got an arm around him, and you've got hold of his belt. By then he's too confused to climb anything.

"Open the gate!" Toby's voice begs, in exactly the same way as before. Bennet listens to it five times, and you watch him work it out.

"That's not him," he says.

-> dw_sit_out

# dw_hold_command
"Stop," you say, and there's magic in it.

He stops, with one knee on top of the wall. You've got about as long as it takes to breathe in. You take him by the belt and pull him down backward, and Hew helps you to sit on him.

"Open the gate!" Toby's voice begs, in exactly the same way as before. Bennet listens to it five times, and you feel him stop pushing.

"That's not him," he says.

-> dw_sit_out

# dw_hold_freeze
You say the words, and close your hand. Bennet stops with both palms flat on the wall. Only his eyes can move.

"I'm sorry," you tell him. "I'll let you go in a minute. Just listen to him first."

"Open the gate! It's out here! Sergeant, please, open the gate!" It comes five times, and it's the same every time, right down to the sob in the middle. When you open your hand again, Bennet stays where he is.

"That's not him," he says.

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

? adc_uc_ending = exposed_all: "Pryce was there," Bennet says. "Toby called him Sergeant."

? adc_uc_ending = exposed_all: "I heard. I'm going to have a talk with Pryce."

? adc_uc_ending = quiet_roster and dw_told_now: "He was calling for the gate," Bennet says, after a long time. "He saw that thing, and he ran to the gate, and they wouldn't let him in."

? adc_uc_ending = quiet_roster and dw_told_now: "Lord Ashdown gave the order," you say. "I'd know that voice anywhere. I didn't know about this part until tonight. I thought Toby ran because he'd had enough."

- if adc_uc_ending = exposed_all: "I'll tell the Viscount every word of it." -> dw_sit_viscount
- if adc_uc_ending = exposed_all: "Stay close to me tomorrow. I mean it." -> dw_sit_close
- if adc_uc_ending = quiet_roster and dw_told_now: "Ask me whatever you like. I'll tell you the truth." -> dw_sit_ask
- if adc_uc_ending = quiet_roster and dw_told_now: "Be as angry at me as you want. Just stay behind the stones." -> dw_sit_angry
- if adc_uc_ending = quiet_roster and not dw_told_now: "There's something I have to tell you about Toby." -> dw_sit_tell
- if adc_uc_ending = quiet_roster and not dw_told_now: Let him think that the thing in the fog killed Toby. -> dw_sit_hide

# dw_sit_viscount
"I'll tell the Viscount every word of it," you say.

"Will he believe you? A voice in the fog?"

It's a good question. "I'll have to give him something better than that, then," you say. "We've got one more day to find it."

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
"Be as angry at me as you want," you say. "Just stay behind the stones."

"I am," Bennet says. "I sat in that inn and told you somebody should go look for him. You let me say it." It's a while before he goes on. "Who else knows?"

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

"I'm asking you not to tell her yet," you say. "Rafe and I only had half the story. If she has to hear it, she should hear all of it."

He thinks about that until the coals are nearly out.

"All right," he says. "But when we get home, I'm not lying to Edith."

=== Wait for it to get light...
-> dw_dawn2

# dw_sit_hide
"So that's what happened to him," Bennet says. "It got him. He was right outside the gate, and they wouldn't open it."

You could tell him the truth. He's shaking, though, and you still have one more night to get through with him.

"They wouldn't open it," you say. That much is true.

He nods, and pulls his cloak around him. "At least I can tell his mother somebody heard him," he says.

You wish he hadn't said that.

=== Wait for it to get light...
-> dw_dawn2

# dw_dawn2
The fog turns grey. There's one night left.

? dw_bennet_hurt: Bennet is still breathing. When the chains start to rattle, you and Hew pick him up between you.
? not dw_bennet_hurt: Nobody has said anything for an hour. When the chains start to rattle, Bennet is the first one on his feet.

=== Walk back in through the gate...
-> dw_morning2

# dw_morning2
unset dw_slept
set dw_day2
[b]◈ CARROWMARK[/b]

? dw_bennet_hurt: Pryce sees what you're carrying, and he's shouting for the healer before you're off the bridge. She's a grey-haired half-elf in an apron, and she has Bennet's shirt cut open before he's flat on his back. She puts both hands on his side and prays, quickly and quietly, until the bleeding stops. Then she threads a needle.

? dw_bennet_hurt: "He'll live," she tells you. "He should stay in bed for a week."

? dw_bennet_hurt: "My lord says any man who can stand does his three nights," Pryce says, staring at the wall behind her so he doesn't have to look at Bennet.

? dw_bennet_hurt: "Then I can stand," Bennet says. He's still lying down.
? not dw_bennet_hurt: Pryce is waiting inside the gate again. He gets to three, and he lets out his breath. "Same again tonight," he says. "Then you're done."

Four of the castle's men come down off the wall, yawning. They aren't the four from yesterday. Those four are sitting in the barracks doorway with their boots off, playing dice. All of Harwick's men are the same as yesterday, and the same as the day before.

- if dw_pryce_help: "You told me to ask you again. I'm asking." -> dw_pryce_up
- if not dw_pryce_help: "One more night, then." [Stay, and use the day] -> dw_days2
- "That's two nights too many. Cross my name off." [Go home. Bennet stays] -> dw_walk_off2

# dw_walk_off2
"That's two nights too many," you say. "Cross my name off."

Pryce gets out his list, and draws a line through your name. "No pay for two nights," he says. "I'd have done the same, if I could."

? dw_bennet_hurt: Bennet is propped up against the healer's table, trying to look like a man who can stand. "You're leaving?" he says.
? not dw_bennet_hurt: "You're leaving?" Bennet says. "There's only one left."

"One's enough," you say. "Come with me."

"I'm on the levy. I can't just go home." He tries to smile. "It's different for you. Tell my mother I'll be home soon."

The supply wagon is turning around in the yard, empty. You climb up next to the driver, and she doesn't ask you anything.

-> dw_lost_left

# dw_pryce_up
"You told me to ask you again," you say to Pryce. "I'm asking."

Pryce looks around the yard, and then he jerks his head at the gate tower. "The chain needs looking at," he says, loudly enough for the men with the dice to hear. "Give me a hand with it."

He takes you up to a little room over the far gate, where the drawbridge chains come in through the wall and wind around a drum. He shuts the door.

-> dw_pryce_tells

# dw_pryce_tells
set dw_beast_named
? not dw_pryce_day: "You heard Toby Barker last night," he says.

? not dw_pryce_day: "And Lord Ashdown."
? dw_pryce_day: "I heard Lord Ashdown too," you say. "Telling somebody to leave it shut."

"I was standing here." He puts his hand on the crank. "My hand was right on this. He came right up to the edge of the ditch, and he was calling for me. I could have had the bridge down in half a minute." His fingers tighten around the iron without him realizing it. "My lord said if we opened it for him, we'd be letting that thing in too. Said he was just one boy."

"So how did he get away from it?"

"He climbed. There's a way up the rocks at the end of the wall, if you're young enough, and scared enough. He went around the whole castle on his hands and knees in the dark, and when he got down on the other side he just kept running. We found him two miles down the road." Pryce lets go of the crank. "He told everybody. He stood in that yard and told them all what he'd seen. My lord said a man who runs will say anything."

? pryce = talked: "You left that out," you say, "when you gave me those sheets."
? pryce = fought: "You left that out," you say, "when I took that book from you."
? pryce_knows: "What I told you was true. I just stopped before the part I'm ashamed of."
? not pryce_knows: "And you wrote his mother to say he was lost on watch."

? not pryce_knows: "What else was I supposed to write?" he says.

You give him a moment. "What is it, Pryce?"

"My grandmother had a name for it. Leucrotta. She used to scare us with it, so we'd come in when it got dark. It's bigger than a horse, and it's about as clever as you or me. It learns what people say, and says it back to them, to lure them outside." He shakes his head. "I thought she'd made it up."

? dw_pryce_day: "I choose who goes up on that wall," he adds. "Tonight there'll be two men over the gate who'll wait until they can see what they're shooting at. It's not much. I should have done it a long time ago."

"Would you tell the Viscount what you've just told me?" you ask.

He thinks about it for longer than you'd like. "Make it to morning," he says, "and ask me then."

- if not dw_pryce_day: "I'll do my best." [Use the day] -> dw_days2
- if dw_pryce_day: "I'll do my best." -> dw_summons

# dw_days2
You eat your porridge, and you wash at the pump. You've got one more day, and one more night after it.

- Sleep until dusk. [All day. A full rest, and advantage on tonight's roll] -> dw_sleep2
- if not dw_count_tried: Get a look at the watch book, up in the gate tower. -> dw_count
- if not dw_pryce_help: Find Pryce on his own, and ask him about Toby. -> dw_alone2
- if not dw_ground_tried: Go back out through the far gate, and look around by daylight. -> dw_ground2

# dw_sleep2
set dw_slept
? dw_bennet_hurt: Bennet is asleep in the healer's room, so you don't have to worry about him until dusk. You find an empty bunk, and you don't even hear the noon bell.
? not dw_bennet_hurt: You find two empty bunks, and push Bennet into one of them. He's too tired to argue. You don't even hear the noon bell.

When you wake up, somebody has put a blanket over you. It smells of sheep.

-> dw_summons

# dw_ground2
set dw_ground_day2
-> dw_ground

# dw_alone2
You sleep for four hours in an empty bunk, and wake up when the noon bell rings. You find Pryce in a little room over the far gate, where the drawbridge chains come in through the wall and wind around a drum. He's got a pot of grease in one hand, and he's working it into the links.

"Not now," he says.

"I heard Toby Barker last night," you say.

He goes on greasing the same link.

- "He was calling for you. He said 'Sergeant, please.'" [Persuasion DC 13] -> pass: dw_alone2_talk | fail: dw_alone2_fail_talk
- "You had your hand on that crank, didn't you?" [Insight DC 13] -> pass: dw_alone2_crank | fail: dw_alone2_fail_crank
- "Somebody's going to tell the Viscount. It could be you." [Intimidation DC 13] -> pass: dw_alone2_press | fail: dw_alone2_fail_press
- "Another time, then." -> dw_alone2_leave

# dw_alone2_talk
"He was calling for you," you say. "He said 'Sergeant, please.' He thought you'd open it."

The pot of grease goes down on the floor, very carefully. "I know what he said," Pryce tells you. "I hear it most nights. I don't need that thing to say it for me."

"Then tell somebody. Tell me."

-> dw_alone2_help

# dw_alone2_crank
There's a chair in here, and a lamp, and the drum. He's standing as far away from the crank as the room lets him, and he's had to stretch to reach the chain.

"You had your hand on that crank, didn't you?" you say. "When he was out there."

Pryce looks at it. "I've had other men wind it ever since," he says.

-> dw_alone2_help

# dw_alone2_press
"Somebody's going to tell the Viscount," you say. "When they do, there'll be a sergeant in the story. Either he's the one who left that boy outside, or he's the one who came forward and told the truth. Your choice which one you are."

"I'm both, then," Pryce says. He puts down the grease. "That's fair."

-> dw_alone2_help

# dw_alone2_help
set dw_pryce_help
set dw_pryce_day
He goes past you, and shuts the door.

-> dw_pryce_tells

# dw_alone2_fail_talk
"He was calling for you," you say. "He said 'Sergeant, please.' He thought you'd open it."

"Get out," Pryce says.

He isn't loud about it. But he picks up the hammer they use for the pins, and he stands there holding it until you're on the stairs.

-> dw_summons

# dw_alone2_fail_crank
"You had your hand on that crank, didn't you?" you say. "When he was out there."

"I've got my hand on it every day," Pryce says. "It's a gate. Somebody has to open it." He wipes his fingers on a rag, one at a time. "My lord gives the orders here. If you've got a question about one of them, go ask him."

He goes back to his chain, and you don't get another word out of him.

-> dw_summons

# dw_alone2_fail_press
"Somebody's going to tell the Viscount," you say. "It could be you."

"And then what? I hang next to the stable, the same as he did." Pryce picks up the grease again. "You're here for three nights. I live here. Go get some sleep."

-> dw_summons

# dw_alone2_leave
"Another time, then," you say.

You lie down for what's left of the afternoon. You can hear the chain clinking for a long while.

-> dw_summons

# dw_night3
[b]◈ THE LOW POST[/b]

? sky = clear: There isn't a cloud in the sky, and the fog comes down the pass anyway.
? sky = grey: The cloud has sunk right down into the pass. You can only just see each other across the ring.
? sky = rain: The rain has thinned out to a drizzle. The fog hasn't thinned out at all.
? sky = fog: The fog is back, as thick as ever.
? sky = snow: It has stopped snowing. The ground is white, and the fog is white, and it's hard to say where one ends.

? dw_pine and dw_ground_day2: "What's all this?" Bennet asks, looking at the pile of wood.

? dw_pine and dw_ground_day2: "It's in case we need a big fire in a hurry," you say, and you tell him and Hew what you found in that crack in the cliff. Neither of them says much after that.
? dw_pine and not dw_ground_day2: The pine is still stacked where you left it.
? dw_pryce_help: Two men are standing over the gate tonight. One of them lifts a hand to you before the fog closes in.
? dw_beast_named: You've told the others what Pryce called it. "It doesn't smell any better with a name," Hew said.
? dw_bennet_hurt: Bennet has found a place where he can lean against the stones and still hold his spear. He hasn't told you how much it hurts.
? not dw_bennet_hurt: Bennet has got his spear in both hands. Last night he dropped it, and he hasn't put it down since.
? dw_slept: You've slept the whole day, and your head is clear.
? not dw_slept: You're so tired that the coals have a ring around them when you look at them.

You've hardly settled in when Hew sits up. He turns his face to the wind.

"It's here," he says, much too loudly, because of the wool.

"Let us in!"

It's a child this time, a little girl, down on your left by the stream. "Please! Grandad can't walk anymore!"

Bennet looks at the fog, and then he looks at you. He stays where he is. "It's got a little girl now," he whispers. His voice shakes, but he gets it out.

"Let us in! Please! Grandad can't walk anymore!"

That came from your right, up by the rocks. It's the same voice, with the same words. And there's no time for anything to have crossed the road.

"It can't be in two places," Bennet says.

"No," you say. "But it only repeats what it's heard. So one of those is the girl it heard."

He's gone very still. "Which one?"

=== Work it out, quickly...
-> dw_two

# dw_two
"Let us in!" they're both calling, first one and then the other. The two voices are getting closer. You'll only get to call out to one of them.

- if adc_dw_mimic: "How many fingers am I holding up?" [It can't answer a question. No roll] -> dw_two_ask
- if not adc_dw_mimic: "How many fingers am I holding up?" [Insight DC 14, with advantage] -> pass: dw_two_ask | fail: dw_two_ask_fail
- Shut your eyes, and listen to them breathe. [Perception DC 14] -> pass: dw_two_breathe | fail: dw_two_breathe_fail
- Hew always smells it first. Try the wind. [Survival DC 14] -> pass: dw_two_smell | fail: dw_two_smell_fail
- Throw a burning branch at one of them, and see what jumps. [Athletics DC 14] -> pass: dw_two_coals | fail: dw_two_coals_fail
- if sp_light: Light up a stone, and throw it at the rocks. [Light] -> dw_two_light

# dw_two_ask
set dw_asked_fingers
You stick your hand up over the wall, as high as it'll go. "How many fingers am I holding up?" you shout.

"Let us in!" says the girl by the stream. "Please! Grandad can't walk anymore!"

There's a short silence on your right.

"I can't see your [i]fingers![/i]" shouts the girl by the rocks. She sounds furious. "It's too dark!"

You've never been so glad to be yelled at.

-> dw_right

# dw_two_ask_fail
You stick your hand up over the wall, as high as it'll go. "How many fingers am I holding up?" you shout.

They both answer at once, one on top of the other, and the fog mixes them together. "Let us in!" you hear, and "dark!", and "please!"

"The stream," Bennet says. "She said it's dark. That was from the stream!"

You thought so, too.

-> dw_wrong

# dw_two_breathe
You shut your eyes, and stop listening to the words.

The girl by the stream says her piece, and then there's nothing, not even a sniff. The girl by the rocks says hers, and gulps, and sniffs, and somewhere behind her an old man is coughing with his hand over his mouth.

It learned the words. It didn't bother with the cough.

-> dw_right

# dw_two_breathe_fail
You shut your eyes, and stop listening to the words. But Bennet is breathing hard on one side of you, and Hew on the other, and your own heart is louder than either of them.

There. That was a sob, down by the stream. You're nearly sure of it.

-> dw_wrong

# dw_two_smell
You lick your finger and hold it up, and then you do what Hew does, and breathe in through your nose. The wind is coming across from the stream, and it smells like a butcher's yard. Then it drops, and turns, and for a moment it's coming from the rocks. Wood smoke. Wet wool. Somebody up there has been sleeping next to a campfire.

-> dw_right

# dw_two_smell_fail
You do what Hew does, and breathe in through your nose. It's everywhere. The whole pass stinks of old meat, and the wind can't make up its mind.

It's a bit stronger from the rocks, you think. That has to be it. So the girl is by the stream.

-> dw_wrong

# dw_two_coals
You pull the longest branch out of the coals and throw it at the stream, as far as you can, with the sparks streaming off it.

It lands, and something leaps back from it. It's far too big, and it clears the stream in one jump. You hear four hooves come down on the other side.

The girl by the rocks has started to cry. "What was that?" she says. "Mama, what [i]was[/i] that?"

-> dw_right

# dw_two_coals_fail
You pull the longest branch out of the coals and throw it at the rocks. It hits one of them, and bursts, and the whole slope is raining sparks.

Something up there shrieks, and scrambles away over the stones. By the stream, the little girl is still calling to you, exactly as before.

"You found it!" Bennet says. "It's up there!"

-> dw_wrong

# dw_two_light
You pick up a stone and close your hand around it, and when you open your fingers it's shining like a lamp. You throw it up at the rocks.

It rolls down between two boulders and stops. There's a girl there, about eight years old, with both arms in front of her face. "Ow," she says.

-> dw_right

# dw_right
"You, up by the rocks!" you shout. "Come to the fire! Run!"

Stones rattle. A thin woman with a pale, chapped face comes out of the fog, half carrying an old man who has a grey blanket around his shoulders. The girl is in front, pulling him along by the hand. You go out through the gap in the stones and take his other arm, and you get all three of them inside.

"Grandad can't walk anymore," the girl tells you, as if you'd been arguing with her about it. She's missing two of her front teeth.

"Let us in!" calls her own voice, down by the stream. "Please! Grandad can't walk anymore!"

She grabs hold of her mother's skirt.

"It's been doing that for two nights," the woman says. She's got her breath back, and she's looking at all of you, one after another, to see what sort of men you are. "It copies everything she says."

? dw_asked_fingers: "How many was it?" the girl asks you. "Your fingers."

? dw_asked_fingers: "Three."

? dw_asked_fingers: "I was going to say three," she says.

Down by the stream, the voice has stopped.

=== Look back at the castle...
-> dw_shut

# dw_wrong
set dw_arne_dead
"You, by the stream!" you shout. "Come to the fire! Run!"

It runs. You hear it come up the bank, one hard click after another, much too heavy and much too fast. Then it puts its head over the stones.

It's a long, pale head, like a badger's, on the body of a stag as big as a cart horse. It doesn't have teeth. It has a ridge of bone along each jaw, like the edge of an axe.

"Let us in," it says to you, in the little girl's voice.

"There's a fire! Mama, there's a [i]fire![/i]" That's the same voice again, on your other side. Three people come running out of the fog from the rocks: a thin woman, a girl of about eight, and an old man in a grey blanket. They heard you shout to somebody. They thought it was them.

The thing swings its head around. The girl is out in front, and she's still running. It's the old man who gets to her first, the one who couldn't walk any more. He pushes her down behind him, and he holds the blanket out wide with both arms, to make himself as big as he can.

Its jaws snap shut on him before you can get across the ring. He doesn't make another sound.

You throw everything that burns, you and Hew and Bennet. It drops him, and steps back into the fog to wait. You get the woman by one arm and the girl by the other, and you pull them in over the stones.

=== Look back at the castle...
-> dw_shut

# dw_shut
There are torches all the way along the castle wall, a row of orange smudges in the fog. The whole garrison must be up there.

? not dw_arne_dead: The girl has seen them, too. She runs to the gap in the stones. "Let us in!" she screams at them. "It's [i]here![/i] Let us in!"
? dw_arne_dead: The girl gets loose from her mother, and runs to the gap in the stones. "Let us in!" she screams at them. "It's got Grandad! Let us [i]in![/i]"

You can hear men up there, all talking at once. Then you hear one man, and he doesn't have to raise his voice.

"Leave it shut," says Lord Ashdown. "Nobody opens that gate."

The talking stops.

"Leave it shut," says Lord Ashdown again, out of the dark on the other side of you, from the road to Stenmark. "Nobody opens that gate." Then Toby Barker answers him. "Sergeant, please, open the gate!"

Nobody on that wall makes a sound. A lot of them must have known Toby. All of them know who's standing up there next to them, and he can't be in two places either.

At the foot of the wall, a narrow door opens and lets out some light. "There's a plank down!" somebody calls to you, trying to do it in a whisper. "I can let one in! Just one! Hurry!"

- if not dw_arne_dead: Shout up to the men on the wall, and tell them who it learned that from. -> dw_shout
- Get everybody down behind you, and face the road. -> dw_ready
- Run for the side door. [You get in. All the others stay outside] -> dw_run

# dw_shout
set dw_wall_heard
You climb up on the stones, where they've got a chance of hearing you.

"It only says what it's heard!" you shout. "It heard that from him! Toby Barker stood at your gate and begged, and that's what he got! You were there! You heard it then, and you're hearing it now!"

It's a while before anybody answers. Then somebody up there says "Gods," quite clearly.

"Who's going to be out here next time?" you shout. "One of you?"

Bennet pulls you down by the leg. Something is coming up the bank from the stream, and it isn't pretending to be anybody.

-> dw_fight

# dw_ready
"Get down," you tell them. "Flat on the ground, all of you, and don't look."

? not dw_arne_dead: The woman pushes the girl down between herself and the old man, and puts her arms over both of them.
? dw_arne_dead: The woman pulls the girl down against the stones, and lies on top of her.

You step into the gap. Bennet comes and stands beside you.

"Together?" he says.

"Together. Watch where it's looking."

-> dw_fight

# dw_fight
? not dw_arne_dead: It walks in out of the fog, taking its time. It has the body of a stag, and it's as big as a cart horse. The head is all wrong, long and pale and flat like a badger's. It doesn't have teeth. It has a ridge of bone along each jaw, like the edge of an axe.
? dw_arne_dead: It comes back in out of the fog. It's in no hurry now. It's found out how high the wall is, and how many of you there are.

"Is somebody there?" it asks you, in the tired voice of a woman who hurt her leg.

? dw_pine: You wave both arms at Hew, and he tips the whole pile of pine into the coals. It goes up with a roar, and the fog turns orange for thirty paces around. The thing throws up its head, blinded.
? dw_pryce_help: Two crossbows thump on the wall. For once they're not aiming at your voices. The thing screams, and it does that in its own voice.

*(The fight: you and Bennet against The Thing in the Fog, or the leucrotta if Pryce has named it. The stones are cover, and the bank of the stream is slow ground. With the pine, you move first. Without it, everybody rolls. With Pryce's help, two bolts have already hit it, and it starts 10 health down. If you called to the wrong voice, it has advantage on its first attack. Bennet starts at half health if he was hurt on the second night.)*

- if not dw_bennet_hurt: Fight it. [Combat] -> Bennet stays up: dw_won_well | Bennet goes down: dw_won_hurt
- if dw_bennet_hurt: Fight it. [Combat] -> Bennet stays up: dw_won_well | Bennet goes down: dw_won_dead

# dw_won_well
Its front legs go first, and then the rest of it comes down, and you feel it through the ground.

-> dw_beast_ends

# dw_won_hurt
set dw_bennet_hurt
Its front legs go first, and then the rest of it comes down, and you feel it through the ground.

Bennet is sitting against the stones with his arm wrapped around his ribs, and there's blood coming through his fingers. "I'm all right," he says. "I think I'm all right. Is it dead?"

-> dw_beast_ends

# dw_won_dead
set dw_bennet_dead
Its front legs go first, and then the rest of it comes down, and you feel it through the ground.

You don't stay to look at it. Bennet is lying by the gap, where it threw him, and all the healer's stitches have come open.

"Is she all right?" he asks you. "The little girl?"

"She's fine. She's right here."

"I didn't go out to it this time," he says. "I stayed by the wall."

"I know you did," you say. "You did everything right."

You hold on to his hand, and you go on telling him so. After a while Hew reaches past you, and closes Bennet's eyes.

-> dw_beast_ends

# dw_beast_ends
The thing hasn't finished talking. "Please, I've hurt my leg," it says into the dirt. "Let us in. Nobody opens that gate." It goes through all of them, quieter and quieter. The last one is Toby. Then it stops.

Behind you, the chains start to rattle. It's hours until morning, and you didn't hear anybody give an order.

=== Turn around...
-> dw_bridge

# dw_bridge
The bridge comes down, and Halden Pryce walks across it with a torch. He's by himself. Then the others start to come, Harwick's men first, and after them the men in blue.

Pryce looks down at the thing for a long time. "I did that," he says. "The bridge. Nobody told me to."

? dw_bennet_dead: Then he sees who Hew is sitting next to. He takes off his cloak and puts it over Bennet, and he stays there on one knee.
? dw_bennet_hurt and not dw_bennet_dead: "Get the healer," he says over his shoulder, when he sees Bennet. Two men run for her.

? dw_bennet_dead: "You're done here," he tells you and Hew, when he gets up. "Both of you. I'll take your names off the list."
? not dw_bennet_dead: "You're done here," he tells the three of you. "I'm taking your names off the list. If anybody asks, I sent Cole home sick."

Hew has pulled the wool out of his ears. He's holding it in his hand as if he isn't sure what to do with it.

? dw_arne_dead: The girl won't come away from the old man. Her mother has straightened out his blanket and covered his face with it. "That's my father," she tells you. "Arne. He knew the goat path around Karr's toll gate. He used to say he could walk it in his sleep." She wipes her eyes with the back of her hand. "I'm Tove Moberg. This is Liv."
? not dw_arne_dead: The woman has got the old man sitting down, with the girl tucked in under his arm. "I'm Tove Moberg," she tells you. "That's Liv. That's my father, Arne. He knew a goat path around Karr's toll gate."

"You came over from Stenmark?" you ask. "At night?"

"They took our seed grain for the tax. So we couldn't plant, and then we owed them for the harvest too. They were going to work us all to pay it off, even her." She's standing in front of Liv while she says it. She's shaking with cold. "What do you want for letting us in?"

- "Nothing. You were cold, and I had a fire." -> dw_tove_nothing
- "I'll think of something. Get warm first." -> dw_tove_something

# dw_tove_nothing
"Nothing," you say. "You were cold, and I had a fire."

She waits, in case there's more coming. "Thank you, then," she says, when there isn't.

-> dw_taken

# dw_tove_something
"I'll think of something," you say. "Get warm first."

She nods, looking a little more at ease. A favor owed is something she understands.

-> dw_taken

# dw_taken
Two of the men in blue have come up behind her. "Lord Ashdown's orders," one of them says. He's having trouble looking at you. "He wants these people waiting by the smithy, under guard. And he wants to see you at first light. Alone."

They do give Liv a blanket. You see to that before you let go of her hand.

=== Go up to the keep at first light...
-> dw_offer

# dw_offer
[b]◈ THE KEEP[/b]

It's the same room, with the same good fire. Lord Ashdown looks as if he hasn't been to bed. He pours you something stronger than wine this time, and he puts it down in front of you himself.

? dw_bennet_dead: "I'm sorry about Cole," he says.

? dw_bennet_dead: "His name was Bennet."

? dw_bennet_dead: "Bennet," he says. "I'm sorry about Bennet."

"You'll want to know if I knew what was out there," he says. "I did. I put a ward on that post the first week. When it comes near, a bell rings in my head, and I get up and write down the hour. Nine times, I've had to write down a name too." He sits down across from you. "I'd rather we spoke plainly. Ask me whatever you want."

-> dw_offer_ask

# dw_offer_ask
- once: "Is Toby Barker one of your nine?" -> dw_ask_many
- once: "Why didn't you tell the Countess?" -> dw_ask_countess
- once: "Why Harwick's men, and not yours?" -> dw_ask_harwick
- "What happens to the family by the smithy?" -> dw_trade_offer

# dw_ask_many
? dw_pine: "Nine," you say. "I found their belts. Is Toby Barker one of your nine?"
? not dw_pine: "Is Toby Barker one of your nine?" you ask.

He's had an answer ready for everything until now. This one takes him a moment. "No," he says. "I hadn't counted him."

"Then it's ten."

"Yes," says Lord Ashdown. "I suppose that's right. Ten."

? dw_bennet_dead: "Eleven," you say.

-> dw_offer_ask

# dw_ask_countess
"Why didn't you tell the Countess?" you ask.

"She'd have closed the road until it was dead, and sent somebody up here to take my place. A good man, probably, with a map. It would have taken him a year to learn this pass, and Baron Karr would have used every day of it." He turns his cup around on the table. "Nobody from Stenmark has marched through here at night since that thing came. They lost men to it, too. It guarded my gate better than I could."

"It ate your guards."

"I know what it did," he says.

-> dw_offer_ask

# dw_ask_harwick
"Why Harwick's men," you ask, "and not yours?"

"Because it was going to take somebody." He says it gently, like he's explaining something obvious to a child. "If I lose my own men, one after another, the rest of them stop trusting me, and then I've lost the castle. Harwick's go home after six months. I put them two hundred paces out, so it would go there and not to my gate, and I told them not to answer it. If they'd all done what they were told, they'd all be alive."

"You didn't tell them why."

"Nobody would have gone out there," says Lord Ashdown.

-> dw_offer_ask

# dw_trade_offer
"What happens to the family by the smithy?" you ask.

"When Karr's people run, his guards come to the toll gate and ask for them, and I send them back. I always have. It's one of the reasons there hasn't been a war." He looks into his cup. "I don't enjoy it. There's a grain convoy going up to Stenmark this morning, and they'd be on it."

"Would be?"

"The Viscount will ask you what you saw here. You could tell him the watches were shared evenly. And if nobody came over the pass last night, then there's nobody to send back. They could work in my kitchens. It's warm, and they'd be fed. The girl could learn to read."

? dw_ash_read = coin: He puts a small purse on the table, and turns it so that you can see into it. "You told me you like money," he says. "That's five gold crowns. I thought we'd save each other some time."
? dw_ash_read = bennet and not dw_bennet_dead: He puts a small purse on the table. "That's five gold crowns. And Cole goes home with you today, with six months' pay. He won't be called up here again. You came for his mother's sake, you said. So take him back to her."
? dw_ash_read = bennet and dw_bennet_dead: He puts a small purse on the table. "That's five gold crowns. And his mother would get his pay for the rest of her life. You came here for her sake, you said. I know it doesn't make up for it."
? dw_ash_read = guarded: He puts a small purse on the table. "That's five gold crowns. You were very careful not to tell me what you wanted, so I've had to guess."

"You mean it," you say.

"I always do. I don't make an offer unless I'm going to stand by it."

-> dw_trade_menu

# dw_trade_menu
Lord Ashdown waits. He's in no hurry.

- "The watches were even, and nobody came over the pass." [Swear to it. The family stays. 5 gold] -> dw_trade
- "No. And they're coming with me." [Persuasion, Intimidation or Deception, DC 12 to 18] -> dw_refuse
- if dw_pryce_help and not dw_wagon_failed: "Give me an hour to think about it." [Get the family out first] -> dw_wagons
- "No. I'm going to Harwick, and I'm going alone." [The family is sent back to Karr] -> dw_leave

# dw_refuse
"No," you say. "And they're coming with me."

"I've got a castle full of men who'd have something to say about that," says Lord Ashdown.

? dw_proof: "They've already said it." You unfold the page from the watch book and lay it in front of him. "Every one of them has put his mark on this. How many marks are there in the book you sent to Harwick?"
? adc_dw_letter: "I'm Sir Gervase's man, and I answer to his court," you remind him. "It's in the letter. If you put a hand on me, you'll have to explain it to him, and then to the Viscount."
? dw_wall_heard: "Then ask them," you tell him. "They heard you last night, twice. I told them what it meant, and I didn't see anybody argue."
? dw_pryce_help: The door opens. Pryce has been standing outside it, and he's heard every word. "I'll swear to it too, my lord," he says. "The watches, and the boy." His face is grey, but he comes in and stands next to you.
? not dw_proof and not adc_dw_letter and not dw_wall_heard and not dw_pryce_help: You don't have any proof or backing to threaten him with, just your own nerve.

? dw_wagon_failed: "And you've just tried to steal them from me," he says. "That doesn't help you."

*(The DC starts at 18. Each of these takes 2 off, down to 12: the page from the watch book, Sir Gervase's letter, the men on the wall knowing what it meant, and Pryce. Being caught with the wagon adds 2.)*

- "Send them back, and you've got three more on your list. Let it stop." [Persuasion DC 18 or less] -> pass: dw_refuse_talk | fail: dw_refuse_talk_fail
- "The Countess hasn't heard about any of this yet." [Intimidation DC 18 or less] -> pass: dw_refuse_press | fail: dw_refuse_press_fail
- "I sent a letter down with the wagon. Their names are in it." [Deception DC 18 or less] -> pass: dw_refuse_lie | fail: dw_refuse_lie_fail

# dw_refuse_talk
? dw_arne_dead: "You've written down nine men, and you should have written ten," you say. "The old man makes one more. If you send that girl and her mother back over the pass, you'd better leave some room at the bottom of the page. Let it stop."
? not dw_arne_dead: "You've written down nine men, and you should have written ten," you say. "If you send those three back over the pass, you'd better leave some room at the bottom of the page. Let it stop."

"It held the pass," he says.

"It's dead. It's not holding anything now. You don't have to feed it anymore."

Lord Ashdown sits there with his hands flat on the table. He looks a good deal older than he did last night.

-> dw_refuse_won

# dw_refuse_press
"The Countess hasn't heard about any of this yet," you say. "The Viscount might be happy to settle it with you quietly. He won't be, if I have to tell him you sent a little girl back to Karr the morning after."

"You'd do that?"

"I'd walk to Dunmow and do it myself. I've got strong opinions about people who shut gates."

He studies your face for a long time, looking for a bluff. He doesn't find one.

-> dw_refuse_won

# dw_refuse_lie
"I sent a letter down with the wagon," you say. "It left before I came up here. It's addressed to the Viscount, and all their names are in it. So if he asks you where they are, you're going to need an answer."

There isn't any letter. You look him in the eye, and think hard about the spelling of Moberg.

"You worked fast," says Lord Ashdown at last.

"I don't sleep well up here," you say.

-> dw_refuse_won

# dw_refuse_won
He gets up and goes to the window. "Let those people go," he says, to nobody in particular, and down in the yard you hear a bolt slide back.

"You think I'm a cruel man," he says, with his back to you. "I'd do it again. I want you to know that. If it had been your castle, and your men, I think you might have done the same."

"Maybe," you say. "But I'd have told them what was out there."

He doesn't have an answer to that. You leave the drink on his table.

=== Go down to the yard...
-> dw_fair

# dw_refuse_talk_fail
? dw_arne_dead: "You've written down nine men, and you should have written ten," you say. "The old man makes one more. If you send the other two back, you'd better leave some room at the bottom of the page. Let it stop."
? not dw_arne_dead: "You've written down nine men, and you should have written ten," you say. "If you send those three back, you'd better leave some room at the bottom of the page. Let it stop."

"I've been doing this for eighteen years," says Lord Ashdown. "Do you think you're the first person to come in here and ask me that? If I open the gate for three, there'll be thirty next month, and Karr will come and get them."

-> dw_refuse_lost

# dw_refuse_press_fail
"The Countess hasn't heard about any of this yet," you say.

"Then tell her," says Lord Ashdown. "She'll be very angry, and then she'll ask her council who else could hold this pass. They'll be a long time thinking about it." He doesn't even sound annoyed. "I made my peace with that months ago."

-> dw_refuse_lost

# dw_refuse_lie_fail
"I sent a letter down with the wagon," you say. "Their names are in it."

"The wagon hasn't left," says Lord Ashdown. He nods at the window. "I can see it from here."

You don't turn around to check. It would only make things worse.

-> dw_refuse_lost

# dw_refuse_lost
He gets up and opens the door for you himself. "You're free to go wherever you like," he says. "Tell the Viscount whatever you like. I won't lift a finger to stop you, and I won't call you a liar this time. But they stay here."

There are four men on the stairs. They've got orders, and they look sorry about it.

? dw_pryce_help: "I'll get my things," Pryce says to you quietly. "I'm coming with you. I can do that much."

=== Go down to the yard...
-> dw_back

# dw_wagons
"Give me an hour to think about it," you say.

"Take two," says Lord Ashdown. "The convoy isn't loaded yet."

Pryce is waiting for you at the bottom of the stairs. "Well?" he says, and you tell him.

He rubs his jaw. "There are two empty wagons going back down to Oxworth as soon as the horses are fed," he says. "Nobody looks under the canvas when they're going that way. There's one man on the smithy door, and I can send him off for breakfast. It's the forty yards in between I can't help you with."

- Take them around behind the stables, one at a time. [Stealth DC 13] -> pass: dw_wagons_sneak | fail: dw_wagons_sneak_fail
- Walk them straight across the yard, as if you'd been told to. [Deception DC 13] -> pass: dw_wagons_walk | fail: dw_wagons_walk_fail

# dw_wagons_sneak
? dw_arne_dead: You take Liv first, along the back of the stables, with your hand on top of her head to make her duck. Then you go back for Tove. A groom comes out with a bucket when you're halfway, and she stands flat against the wall with her eyes shut until he's gone.
? not dw_arne_dead: You take Liv first, along the back of the stables, with your hand on top of her head to make her duck. Then you go back for her mother. Then you carry Arne, because there isn't time to do it any other way, and he weighs about as much as the blanket does.

-> dw_wagons_away

# dw_wagons_walk
"Carry these," you tell Tove, and you put a pile of empty sacks in her arms. "Liv, take the bucket. Look bored."

? not dw_arne_dead: Arne gets a broom, and he leans on it more than he sweeps with it.

You walk them straight across the yard, complaining all the way about how long you've been up. A man in blue holds the gate of the wagon yard open for you.

"I [i]was[/i] bored," Liv tells you, when she's under the canvas.

-> dw_wagons_away

# dw_wagons_away
? dw_bennet_dead: Hew is sitting on the wagon already, beside Bennet, who's wrapped in Pryce's cloak. "I'll see to all of them," he says. "We'll wait for you at Oxworth."
? not dw_bennet_dead: Bennet climbs up after them, with Hew behind him, and they sit down on the edge of the canvas. "We'll wait for you at Oxworth," Bennet says. He looks happier than he has for days.

You stand in the yard until you can't hear the wheels any more. Then you go back up the stairs.

Lord Ashdown is by the window. He's looking down at the smithy, where there's a blanket folded up on the step, and nobody under it.

"I've thought about it," you say. "The answer's no."

It takes him some time to turn around. "I'd have been good to them," he says.

"I know. And I'd have had to lie for you for the rest of my life."

You think he might call somebody. But he only sits down, and moves the purse a little way toward himself. "Then you'd better go catch up with your wagon," says Lord Ashdown.

=== Go down to the yard...
-> dw_fair

# dw_wagons_sneak_fail
You take Liv first, along the back of the stables, with your hand on top of her head to make her duck. A groom comes around the corner with two full buckets. He walks straight into you, and drops both of them.

It makes a lot of noise. By the time it's over there are six men in blue around you, and one of them has got Liv by the hood.

-> dw_wagons_caught

# dw_wagons_walk_fail
"Carry these," you tell Tove, and you put a pile of empty sacks in her arms. "Liv, take the bucket. Look bored."

You get as far as the gate of the wagon yard. "Whose orders?" asks the man who's standing there. You tell him that they're Lord Ashdown's, and he says that's funny, because he's just come from Lord Ashdown.

-> dw_wagons_caught

# dw_wagons_caught
set dw_wagon_failed
They take the family back to the smithy, and they put three men on the door. One of them walks you up the stairs again.

"That was an answer, I suppose," says Lord Ashdown. He hasn't touched the purse. "But I did say I'd stand by my offer, so I will. You can still take it."

-> dw_trade_menu

# dw_fair
set dw_ending = fair_watch
[b]◈ THE ROAD SOUTH[/b]

? dw_bennet_dead: You ride down out of the mountains with Hew, and with Tove and Liv under the canvas out of the wind. Bennet is in the wagon behind.
? not dw_bennet_dead: You ride down out of the mountains with Bennet and Hew, and with Tove and Liv under the canvas out of the wind.
? not dw_arne_dead: Arne sleeps the whole way with his mouth open.
? dw_arne_dead: Arne is buried beside the road, just below the castle, on the side that looks down toward the Vale. Harwick's men dug the grave. Tove gets down from the wagon there, and puts a stone on it.
? dw_pryce_help: Pryce rides a little way behind you. He's taken off the blue and gold, and he looks smaller without it.

"If they stay in Harwick, he can still ask for them back," Hew says. "He can't ask Lady Hollis. She holds her own castle, same as he does, and she doesn't have to do a thing he says."

So you're going to Dennholt. It's a long way around, and it takes you through Addercombe.

- if dw_bennet_dead: Stop in Addercombe, and tell Marion yourself. -> dw_home_dead
- if not dw_bennet_dead: Stop in Addercombe, and hand Bennet back to his mother. -> dw_home_stop

# dw_home_stop
[b]◈ ADDERCOMBE[/b]

Marion Cole must have heard the wheels. She's out of the door of the hall before the wagon has stopped, and she walks up to Bennet quite slowly, and puts her arms around him, and doesn't let go.

? dw_bennet_hurt: "Ow," says Bennet. "Mother. Ribs."

She looks at you over his shoulder. She can't talk yet, so she nods.

Bennet stays here, to tell her and Sir Gervase what's coming. You're only stopping for long enough to water the horses. There's a basket of bread and apples on the wagon when you leave, and nobody will say who put it there.

=== Go on to Dennholt...
-> dw_dennholt

# dw_dennholt
[b]◈ DENNHOLT[/b]

Lady Perrin Hollis comes down to the castle gate herself. She's human, somewhere in her forties, small and olive-skinned, with black hair in a plain knot and tired dark eyes. She's holding a pen, as if you'd called her away from something.

? not dw_arne_dead: "How many of you are there?" she asks Tove.

? not dw_arne_dead: "Three," Tove says. "My father's not strong."

? dw_arne_dead: "How many of you are there?" she asks Tove.

? dw_arne_dead: "Three," Tove answers, then catches herself. "Two."

"Has the child eaten?"

"There was bread," Liv tells her. "And an apple."

"And what can you do?"

"Anything in a field," Tove replies. "I can spin. I can read, a bit."

Lady Hollis writes it all down. "There's an empty cottage behind the well," she says. "The roof leaks on one side. I'll send you a man with some shingles, and somebody will bring you firewood tonight." She doesn't ask where they've come from. You can see the place on the page where it ought to go, and she's left it blank.

? not dw_beast_named: She asks you about the thing in the pass, and listens to all of it with her head on one side. "That's a leucrotta," she says. "I've read about them. I didn't think there were any left."
? dw_beast_named: She asks you about the leucrotta, and listens to all of it with her head on one side. "I've read about them," she says. "I didn't think there were any left."

"When you talk to the Viscount," she adds, "I'd be grateful if you didn't mention my new tenants."

Tove walks back to the wagon with you. "You still haven't asked for anything," she says. "Not even for getting us out of there."

- "Look after yourselves. That'll do." -> dw_dennholt_care
- "A bed, if I'm ever passing through. And something hot to eat." -> dw_dennholt_bed

# dw_dennholt_care
"Look after yourselves," you say. "That'll do."

She thinks that over, and then she puts out her hand. It's rough and very cold, and she's got a good grip. "We will," she says.

-> dw_dennholt_go

# dw_dennholt_bed
"A bed, if I'm ever passing through," you say. "And something hot to eat."

It's the first time you've seen her smile. It makes her look about ten years younger. "I'm not much of a cook," she says. "But all right."

-> dw_dennholt_go

# dw_dennholt_go
Liv waves until the road bends. Then she runs after the wagon to the corner, so that she can do it again.

=== Go to Harwick, and swear to it...
-> dw_castle

# dw_leave
set dw_left_them
"No," you say. "I'm going to Harwick, and I'm going alone."

"That's your right." Lord Ashdown gets up. If he's surprised, he hides it well. "I won't call you a liar this time. I'll have to tell the driver to make some room on the convoy."

He waits, in case you want to say something about that.

=== Go down to the yard...
-> dw_back

# dw_back
set dw_ending = sent_back
[b]◈ CARROWMARK[/b]

The grain wagons are lined up at the far gate, with their canvas tied down. They're putting Tove and Liv up on the last one.
? not dw_arne_dead: Two men lift Arne in after them, blanket and all.
? dw_arne_dead: There's a new grave beside the road below the castle. Harwick's men dug it this morning.

? dw_left_them: Tove sees you standing there. "I asked you what you wanted," she says. "You could have just told me."

? dw_left_them: You haven't got an answer for her. The driver shakes the reins.

? not dw_left_them: Tove sees you standing there. "You tried," she says. "You didn't have to do that. Nobody else has."

? not dw_left_them: "I'm sorry," you tell her. You'd like it to be worth more than it is. The driver shakes the reins.

Liv looks out of the back of the wagon, under the edge of the canvas. She's still looking when the road turns.

? dw_bennet_dead: Hew is waiting for you by the other gate, with a wagon going down to Harwick. Bennet is in the back of it, wrapped in Pryce's cloak.
? not dw_bennet_dead: Bennet and Hew are waiting for you by the other gate, with a wagon going down to Harwick. Bennet watched all of that, too. "She's eight," he says, a few miles later. He doesn't say anything else until Esthorpe.
? dw_pryce_help: Pryce rides behind you. He's taken off the blue and gold, and he looks smaller without it.

- if dw_bennet_dead: Go to Addercombe first, and tell Marion yourself. -> dw_home_dead
- if not dw_bennet_dead: Send Bennet on to fetch Sir Gervase, and wait in Harwick. -> dw_castle

# dw_trade
set dw_ending = silence
"The watches were even," you say, "and nobody came over the pass."

"Thank you." Lord Ashdown pushes the purse across to you. He looks relieved, and he isn't ashamed to let you see it.

? dw_proof: "There's a page missing from my watch book," he adds, and he holds out his hand. You take it out and give it to him, and he puts it on the fire. You both watch it burn.
? adc_dw_letter: "I'll give you a letter for the Viscount," he says. "And you'd better tell Sir Gervase I hold no grudge."
? not adc_dw_letter: "I'll give you a letter for the Viscount," he says. "It'll get you in at the gate."

He goes to the window. "Take those people into the kitchens," he says. "Find them something to eat."

=== Go down to the yard...

? not dw_arne_dead: The three of them are being walked across the yard to the kitchen door, and there's a smell of new bread coming out of it. Arne has stopped on the step to get warm. Liv waves to you.
? dw_arne_dead: The two of them are being walked across the yard to the kitchen door, and there's a smell of new bread coming out of it. Liv has stopped on the step to get warm. She doesn't wave.

? dw_pryce_help: Pryce is standing by the well. "So that's that," he says. He looks at you for a moment longer, and then he goes to see about the watch.
? not dw_bennet_dead: Bennet has seen the purse. He looks at that, and at the kitchen door, and he works it out. "You told him yes," he says.

? not dw_bennet_dead: "They'd have gone back over the pass."

? not dw_bennet_dead: "I know. That's why I'm not going to tell anybody." He picks up his pack. "I just don't want to talk to you."

? not dw_bennet_dead: He rides home on the other side of the wagon, next to Hew.
? dw_bennet_dead: Hew is waiting with the wagon. Bennet is in the back of it, wrapped in Pryce's cloak. Hew looks at the purse, and then he moves over to make room for you.

- if dw_bennet_dead: Go to Addercombe first, and tell Marion yourself. -> dw_home_dead
- if not dw_bennet_dead: Go to Harwick, and swear to it. -> dw_swear

# dw_run
set dw_bennet_dead
set dw_ran
set dw_ending = lost
You run.

It's two hundred paces, and you don't look back for any of them. The plank bends under you. Somebody gets hold of your arm and pulls you in, and the door slams, and three bolts go across.

"${name}?" Bennet is shouting, out there. He sounds puzzled. "${name}!"

The man who let you in has gone white. He puts his hands over his ears, but the door isn't thick enough. The screaming goes on for longer than you'd have thought. Then it stops, and only one voice is left outside, calling a new name.

"${name}?" it says, outside the door. "${name}!"

=== Wait for it to get light...
-> dw_run_dawn

# dw_run_dawn
[b]◈ THE LOW POST[/b]

Hew Sayer is sitting with his back against the stones, and the wool is still in his ears. He looks up when you stop in front of him.

"Where is everybody?" he asks.

You find Bennet's spear by the gap. There's a small shoe near it, and a piece of grey blanket. That's all you find.

Nobody at the castle says anything to you. Pryce crosses your name off his list without being asked, and Lord Ashdown sends down word that you're free to go.

=== Go back to Addercombe...
-> dw_home_dead

# dw_home_dead
[b]◈ THE REEVE'S HALL[/b]

Marion Cole gets up when she sees you. Then she looks past you at the door, and she waits for it to open again.

"Marion," you say. "Bennet's dead."

She goes on looking at the door for a little while.

"Was he by himself?" she asks.

- if not dw_ran: "No. I had hold of his hand." -> dw_dead_with
- if not dw_ran: "No. He died saving a little girl, and he asked if she was all right." -> dw_dead_girl
- if dw_ran: "Yes. I ran, and he didn't." -> dw_dead_ran
- if dw_ran: "It was dark. I lost him in the fog." -> dw_dead_lie

# dw_dead_with
"No," you say. "I had hold of his hand."

"Good," she says. "That's good. He never liked being by himself." She presses the back of her hand against her mouth.

-> dw_dead_bracer

# dw_dead_girl
"No," you say. "I was there. There was a little girl out on the road, and he stood in front of her. She got away without a scratch. He asked me if she was all right, and I told him yes."

"Of course he did," Marion says. She starts to laugh, and it goes wrong halfway. "Of course he asked."

-> dw_dead_bracer

# dw_dead_ran
"Yes," you say. "There was one place inside, and I took it. I ran, and he didn't."

It's a long time before she moves. "Thank you for telling me the truth," Marion says. She doesn't say anything kinder than that, and you don't expect her to.

-> dw_dead_bracer

# dw_dead_lie
"It was dark," you say. "I lost him in the fog."

"Lost," says Marion. She's read that exact word before, in the letter they sent Toby's mother. She stares at you for a long moment, clearly not believing a word of it, then turns away.

-> dw_dead_bracer

# dw_dead_bracer
There's an old leather bracer on the windowsill, too small for a grown man. She picks it up, and sits down behind her desk with it in her lap.

"He outgrew it," she says. "I should have given it to somebody."

You stay until she tells you to go. It isn't long. "Sir Gervase has to be told," she says, "and I'd like to do it myself. He sent him." She's already looking for her shawl.
? dw_ending = fair_watch: Tove and Liv are waiting outside with the horses. Marion stops in front of them on her way past. She takes a loaf and two apples out of her basket, and puts them in Liv's lap.

- if dw_ending = fair_watch: Go on to Dennholt with Tove and Liv. -> dw_dennholt
- if dw_ending = sent_back: Go back to Harwick, and swear to it. -> dw_castle
- if dw_ending = silence: Go back to Harwick, and swear to it. -> dw_swear
- if dw_ending = lost: Let her go. -> dw_lost_ran

# dw_castle
[b]◈ HARWICK CASTLE[/b]

Sir Gervase Thorne is waiting for you in front of the castle gate, very straight, in armor that must be older than his daughter.

? adc_dw_letter: "You wore it well," he says, and he nods at the white thorn.
? not adc_dw_letter: "I was wrong about you," he says. "I'm going to say so in there too." He takes a cloth badge out of his glove, a white thorn branch on black. "I'd be glad if you'd wear this. You don't have to."

? not adc_dw_letter: You pin it on. He watches you do it, to make sure that it's straight.
? dw_bennet_dead: He has to clear his throat before he can go on. "House Thorne had six levy men left," he says. "Toby and Bennet make two gone. Now there are four."

"This man's with me, Sergeant," he tells the guard at the gate, and the grate goes up.

It's a big, bare hall. Half of the chairs don't match. Viscount Reyner is on his feet in the middle of it, a wide man with a thick neck and a heavy grey mustache, eating a chicken leg. "So you're the one!" he shouts. "Sit down if you want to. I listen better standing up. Go on, then! From the start!"

-> dw_oath

# dw_oath
So you tell him. There were fifteen of Harwick's men and four of the castle's on the first night. It was the same fifteen on the second night, and on the third. The castle's men did one night, and had the next three off.

? dw_proof: You unfold the page. He slaps it down next to the book that Lord Ashdown sent him, and looks from one to the other. "There's a mark next to every name on yours," he says. "On his, it's all in one man's writing! I can't believe I didn't see that!"
? not dw_proof: "Can you prove it?" he asks. "I believe you. I'm just asking."

? not dw_proof: "I stood there and counted them," you say. "I'll swear to it on anything you like. And I don't answer to Lord Ashdown, so he can't have me flogged for it."
? dw_pryce_help: "I wrote the real one, my lord," Pryce says. He's standing as if he expects to be hit. "I wrote the other one, too. I was told to."
? dw_pine: Then you tell him about the nine belts. He puts the chicken leg down.
? not dw_pine: Then you tell him about the nine men. He puts the chicken leg down.

? dw_wall_heard: You tell him what you all heard from the low post, in Lord Ashdown's own voice, and who shouted back. "Every man in that castle knows what it meant," you say. "Ask any one of them."
? not dw_wall_heard: You tell him what you heard from the low post, in Lord Ashdown's own voice, and what Toby Barker was begging for when he said it.
? adc_uc_ending = quiet_roster: "And after that, they hanged him," you say. "His family still thinks he was killed on watch. I'd like them to hear it from somebody who knew him, my lord, and not from the whole market."

? adc_uc_ending = quiet_roster: Sir Gervase has turned to look at you. "Hanged," he repeats. "I sat with his mother." It's a long time before he speaks again. "Nobody will hear it from me."
? adc_uc_ending = exposed_all: "He went to the gate first," Sir Gervase says slowly. "I've been ashamed of that boy. I've been walking around [i]ashamed[/i] of him."

? dw_ending = sent_back: You finish with the wagon, and with Liv looking out of the back of it. The Viscount's big red face goes redder. "I can't get them back," he mutters. "By the gods, I wish I could."
? dw_ending = sent_back and not dw_beast_named: "And that thing!" he adds. "There's one of those painted on a wall downstairs. A leucrotta. I used to have bad dreams about it."
? dw_ending = fair_watch: You leave out one thing, because Lady Hollis asked you to.

"He's written to me again," Viscount Reyner tells you. He finds the letter under a plate. "It's half as long as the last one. Admits whatever you tell me about the watches is true." He throws it down on the table. "One night in two! That's the most my men will ever stand, from now on. They'll have their own sergeant, and that gate opens for anybody who's outside it. If he refuses, he can guard his pass with his [i]cook![/i]"

"And Lord Ashdown?" you ask.

He blows out his mustache. "If I take this to Dunmow, the Countess has to throw him out. And there's nobody else who can hold that castle. Karr would be down here among my sheep inside a year." He isn't shouting now. "So he stays. And every man he's got knows what he did."

- "That's not enough." -> dw_oath_more
- "The men get their sleep. That's what I came for." -> dw_oath_sleep

# dw_oath_more
"That's not enough," you say.

"No," says the Viscount. "It isn't. But it's what I can get today, and if I ask for more, I could lose all of it." He looks you up and down. "I've been waiting ten years for somebody to come back from one of those castles and say it to my face. Don't think I'm done with this."

-> dw_oath_end

# dw_oath_sleep
"The men get their sleep," you say. "That's what I came for."

"Then you're easier to please than I am!" says the Viscount. "I've been waiting ten years for somebody to come back from one of those castles and say it to my face."

-> dw_oath_end

# dw_oath_end
He digs around in his pockets, and then in a pot on the shelf, and he comes back with a gold crown. You have a feeling that it's the only one he's got in the room.

"Take it," he says. "And go home and sleep! You look terrible."

? dw_pine: "I'll send somebody for those belts," he says, more quietly. "They should go home."
? dw_pryce_help: He points at Pryce on the way out. "You! Can you still drill men? Then go see Lord Penn. I need a sergeant who knows what he did wrong."

*(+1 gold crown.)*

=== Walk out with Sir Gervase...
-> dw_sign

# dw_sign
[b]◈ HARWICK CASTLE[/b]

Sir Gervase stops when you're through the gate. "I'd like to give you more than a badge," he says.

You take out your Insignia and hold it out to him. "You could sign this," you say.

He presses his ring against the metal, and it gives a clear, soft chime. "There," he says. "House Thorne speaks for you."

? not dw_bennet_dead: "That's worth more to me than the gold," you say. "Don't tell the Viscount."

? dw_bennet_dead: "Thank you," you say. "I won't make you sorry for it."

He gives you the Insignia back. "And there's a room for you at the Hall," he says. "Come whenever you like."

*(Sir Gervase's recommendation goes on his Insignia. He has a room at Thorne Hall from now on.)*

=== Go home to Addercombe...
-> dw_home

# dw_home
[b]◈ THE REEVE'S HALL[/b]

? dw_bennet_dead: Marion has got the village chest open on the table. The bracer is beside it. She counts out five silver marks, and pushes them over to you.

? dw_bennet_dead: "You don't have to pay me for this," you say.

? dw_bennet_dead: "I said I would." She closes the lid. "One night in two, and their own sergeant. I've got to send more boys up there, and I'll be able to look at their mothers. That's worth five silver, ${name}. Take it."

? not dw_bennet_dead: Marion has got the village chest open on the table. She counts out five silver marks, and closes your hand around them, and then she holds on to it with both of hers. "One night in two," she says. "And their own sergeant. And he's at home in his own bed, and he's snoring."

? not dw_bennet_dead: "He snores on watch, too," you say. "I didn't have the heart to tell him."

? not dw_bennet_dead: She laughs until she has to sit down.

? dw_ending = sent_back: Then you tell her about Liv. You'd rather she heard it from you. "Eight," she says quietly. She takes a clean sheet of paper and writes down their names so they won't be forgotten.

Rafe Sutton has been leaning in the doorway the whole time. "Walk with me," he says.

*(+5 silver.)*

=== Go out with Rafe...
-> dw_rafe_end

# dw_rafe_end
[b]◈ THE OLD LEVY STORE[/b]

He shuts the door behind you, and he sits down on a pile of folded coats. "Well?" he says. "Why did he run?"

? not dw_bennet_dead and (adc_uc_ending = exposed_all or dw_bennet_knows): "Bennet won't tell me. He says I should hear it from you."
? not dw_bennet_dead and adc_uc_ending = quiet_roster and not dw_bennet_knows: "Bennet's telling everybody some beast got him outside the gate. He doesn't know about the rope, does he? So I've been nodding, and holding my tongue."

You've got the answer. You think about Edith Barker, in her cottage on the lower lane.
? adc_uc_ending = quiet_roster: She still thinks he died on watch. Explaining why he ran means breaking the rest of it to her too.
? adc_uc_ending = exposed_all: She knows that they hanged him. She thinks it was because he walked off and left his friends.

- Give Rafe the whole story, and go with him to see Edith. -> dw_toby_edith
- Give Rafe the truth, and ask him to leave it there. -> dw_toby_rafe
- "I never found out." -> dw_toby_nobody

# dw_toby_edith
set dw_toby_told = edith
You tell him about the gate, and the thing in the fog, and who gave the order. He listens to it with his eyes shut.

"He went for help," Rafe says. "He did what I'd have told him to do." He gets up, and it takes him two tries, because of the knee. "She's got to know. Come on."

Edith Barker is small and grey, and she makes you both sit down before she'll listen to anything.
? adc_uc_ending = quiet_roster: Rafe tells her about the rope. He does it quickly, holding her hand. When she's steady enough to listen again, you tell her the rest.
? adc_uc_ending = exposed_all: She holds on to the edge of the table while you tell her.

"He didn't leave them?" she says. "He saw it, and he ran to tell them?"

"He ran to the gate and shouted for the sergeant," you say. "He stood there and shouted until he ran out of time. He was the only one in the whole place who did the right thing."

She cries for a long time. But she makes you tell it again, and the second time she sits up straight to hear it.

-> dw_ends_good

# dw_toby_rafe
set dw_toby_told = rafe
You tell him about the gate, and the thing in the fog, and who gave the order. He listens to it with his eyes shut.

"He went for help," Rafe says. "He did what I'd have told him to do." He wipes his nose on his wrist. "I [i]knew[/i] there was something."

"I'd leave it there," you say. "I don't think it'd do Edith any good."

? adc_uc_ending = quiet_roster: "She'd have to hear about the rope," he says. "No. Let her keep thinking he died on watch." He looks around at his racks of old coats. "I'm glad I know."
? adc_uc_ending = exposed_all: He isn't happy about it. "I'll have to look at her every market day," he says. "But all right. If you say so."
? not dw_bennet_dead and (adc_uc_ending = exposed_all or dw_bennet_knows): "Bennet won't lie to her," you warn him.

? not dw_bennet_dead and (adc_uc_ending = exposed_all or dw_bennet_knows): "Then let's hope she doesn't ask him," says Rafe.

-> dw_ends_good

# dw_toby_nobody
set dw_toby_told = nobody
"I never found out," you say.

He looks at you with his head on one side. He's bought a lot of old coats from a lot of soldiers, and he's been lied to by most of them.

? adc_uc_ending = quiet_roster or not dw_bennet_dead: "Is it that bad?" he asks.
? adc_uc_ending = exposed_all and dw_bennet_dead: "No," he says. "I don't suppose anybody up there would talk about it."

"Leave it, Rafe," you say.

He takes one of the coats off the pile, and starts to check the seams. "All right," he says after a while. "If you ever do find out, you know where I am."

-> dw_ends_good

# dw_ends_good
? dw_ending = fair_watch: *(Ending A, Fair Watches. He gets Heroic Inspiration, and it counts toward leveling up.)*
? dw_ending = sent_back: *(Ending B, Sent Back. It counts toward leveling up.)*

=== Three days later...
-> dw_after_good

# dw_after_good
*(One changed line in each of these places, from three days later.)*

[b]The Reeve's Hall.[/b] @{dw_bennet_dead The windowsill is empty. Marion is wearing the old bracer on her own wrist, pushed up under her sleeve, while she writes out the list for the next muster.|There's a second chair at Marion's desk, and Bennet's boots are under it. She steps over them without looking.}

[b]The Old Levy Store.[/b] Rafe has a new crate by the door, marked for Harwick's men at Carrowmark. It's full of dry socks.
? dw_toby_told = edith: Edith Barker is on a stool next to it, counting them into pairs.

[b]The Old Stirrup.[/b] @{dw_bennet_dead Somebody has left a full mug at the end of the bar, and nobody sits there.|Bennet is showing two of the village lads how to watch a man's eyes in a fight. When he sees you, he makes room on the bench.}

[b]Thorne Hall.[/b] There's a small room made up for you, with an extra blanket on the bed. @{dw_bennet_dead Elinor is out in the yard by herself, hitting a post with a practice blade.|Elinor wants to hear about the fight again, from the beginning.} @{dw_names_said A man on a ladder is cutting names into the stone over the door, and he's got as far as Peter Lowe.|A man on a ladder is cutting a name into the stone over the door. It's Toby Barker's.}

[b]Carrowmark.[/b] Four men are standing on the low post in the daylight, two in crimson and two in blue. The bridge is down behind them.
? dw_pine: The Viscount's men fetched the nine belts from the pass and sent them back to the families.
? dw_pryce_help: Harwick's new sergeant used to be the castle's. The men do what Pryce tells them, and he goes out to the post every night to ask if they need anything.

? dw_ending = fair_watch and not dw_arne_dead: [b]Dennholt.[/b] There's smoke coming from the cottage behind the well. Arne is mending the door, and Liv is telling him that he's doing it wrong.
? dw_ending = fair_watch and dw_asked_fingers: When she sees you, she holds up three fingers.
? dw_ending = fair_watch and dw_arne_dead: [b]Dennholt.[/b] There's smoke coming from the cottage behind the well. Liv is on the step, with a grey blanket around her shoulders. She waves to you with both arms.
? dw_ending = sent_back: [b]Iron Gap.[/b] The grain wagons have come back empty. You ask the driver about the little girl. He says that he gave her his gloves.

- Go back to the start of the draft. -> start

# dw_swear
[b]◈ HARWICK CASTLE[/b]

Lord Ashdown's letter gets you through the gate. Sir Gervase is already there, very straight, in armor that must be older than his daughter.
? dw_bennet_dead: He takes hold of your shoulder for a moment. He's come here from Marion's.

It's a big, bare hall, and half of the chairs don't match. Viscount Reyner is on his feet in the middle of it, a wide man with a thick neck and a heavy grey mustache. He's put the two sets of numbers side by side on the table.

"Well?" he shouts. "Three nights! What did you see?"

You've had two days on the wagon to practice it. "The watches were shared evenly, my lord," you say. "Everybody took his turn."

It gets very quiet. The Viscount looks at Sir Gervase, and Sir Gervase looks at the floor.

"You'd swear to that?" says Viscount Reyner. He isn't shouting now.

"I swear to it."

"And there's nothing else you want to tell me?"

- "Only that there was a beast in the pass, and it's dead." -> dw_swear_beast
- "No, my lord. Nothing." -> dw_swear_nothing

# dw_swear_beast
"Only that there was a beast in the pass," you say, "and it's dead. Nobody's going to be shot out there in the dark anymore."

"That's something," he says. It doesn't seem to make him any happier.

-> dw_swear_end

# dw_swear_nothing
"No, my lord," you say. "Nothing."

He waits a bit longer, in case you change your mind. It feels like a long time.

-> dw_swear_end

# dw_swear_end
"Ten years," the Viscount says. "I've known for ten years they were working my men to death up there, and I've never been able to prove it." He pushes the two sets of numbers together, and puts them in a drawer. "Well. Looks like I owe Lord Ashdown an apology. I'm going to hate writing that."

Sir Gervase walks out with you as far as the gate. "I put my name behind that book," he says. "I thought Marion had never lied to me in her life." He gets up on his horse and rides off without you.

=== Go back to Addercombe...
-> dw_silence_home

# dw_silence_home
[b]◈ THE REEVE'S HALL[/b]

Marion has a clean sheet of paper in front of her. "I have to write down what you swore to," she says. "For the village."

"The watches were shared evenly."

She doesn't pick up the pen. She read Pryce's numbers before anybody else did. She put them in that chest herself, and she carried them up the hill. She could tell you how many nights Toby Barker stood.

"Evenly," she repeats. She writes it down, and she blots it. Then she counts out five silver marks, and slides them across the table without touching your hand. "I said I'd pay you."

? dw_bennet_dead: The old bracer is lying next to the inkpot. You don't look at it for long.
? not dw_bennet_dead: "Bennet's home," she adds. "He's hardly said a word. I thought you might know why." She lets you leave without answering.

? adc_dw_letter: Elinor Thorne is waiting outside, and she's got her hand out. "The badge," she says. "Please."

? adc_dw_letter: You unpin it and give it to her. "I told my father he could trust you." She's trying very hard not to cry, and it's making her angry.
? not adc_dw_letter: Elinor Thorne is sitting on the wall outside. "I told my father he was wrong about you. I fought him so hard over it." She gets down, and walks away up the hill.

*(+5 silver from Marion, and 5 gold crowns from Lord Ashdown. Ending C, The Trade. It doesn't count toward leveling up.)*

=== Three days later...
-> dw_after_silence

# dw_after_silence
*(One changed line in each of these places, from three days later.)*

[b]The Reeve's Hall.[/b] Marion is coldly polite to you. @{dw_bennet_dead The old leather bracer is gone from the windowsill behind her.|She doesn't ask how you're doing anymore.}

[b]The Old Levy Store.[/b] Rafe is packing a crate for the next wagon to Carrowmark. He hasn't asked you why Toby ran, and you haven't told him that you know.

[b]The Old Stirrup.[/b] @{dw_bennet_dead Somebody has left a full mug at the end of the bar, and nobody sits there.|Bennet is at the end of the bar. When you come in, he finishes his drink, and he goes home.}

[b]Thorne Hall.[/b] One of the men at the woodpile says that Sir Gervase isn't at home. There's a light in the window behind him.

[b]Carrowmark.[/b] Harwick's men are asleep against the barracks wall, with their boots on. They still stand three nights to the castle's one. But it's only the cold that they have to worry about now, and nobody has been hurt since.
? not dw_arne_dead: In the kitchen, Arne is peeling turnips by the fire, and Liv is writing her name in the flour. She's got the L the wrong way around.
? dw_arne_dead: In the kitchen, Tove is kneading bread, and Liv is writing her name in the flour. She's got the L the wrong way around.

- Go back to the start of the draft. -> start

# dw_lost_left
set dw_ending = lost
[b]◈ THE REEVE'S HALL[/b]

"You're early," Marion says. Then she sees that you're on your own.

"He's all right," you tell her. "He was when I left. He wanted to do the whole three nights."

She sits down slowly. "And you didn't."

"No."

? dw_day2 and dw_proof: You give her the page from the watch book, and you tell her what you saw. It's two nights out of three. "One page," she says. "He said the last ones were stolen. He'll say the same about this one, and that the man who took it ran off." She puts it in the chest with the rest.
? dw_day2 and not dw_proof: You tell her what you saw, and it's two nights out of three. There's no page from the book, and there's nobody to swear to the rest. She listens to the end. She doesn't write any of it down, because a lord with a castle would only say that you'd run away. She'd be right to think so, too.
? not dw_day2: You tell her what you saw, and it's one night out of three. She doesn't write any of it down. "He'd say you caught him on a bad night," she says. "I would, if I were him."

Bennet comes home at the end of the week, on the supply wagon, by himself. He looks hollow-eyed and shaken. He says that a family came to the low post on the last night, and that he called out to them, and that he called to the wrong one. He won't say anything else.

*(No pay. Ending D, Lost. It doesn't count toward leveling up.)*

=== Three days later...
-> dw_after_lost

# dw_lost_ran
Marion goes up the hill to Thorne Hall in the middle of the street, with her back very straight, and people come out of their doors to look at her.

You haven't got anything to swear to. You were in the right place for the whole of it, and you ran away from the only part that mattered. By the evening, everybody in Addercombe has heard that there was one place inside the gate, and who took it. Hew Sayer told them. He wasn't angry. Somebody asked him, and he said what he knew.

*(No pay. Ending D, Lost. It doesn't count toward leveling up.)*

=== Three days later...
-> dw_after_lost

# dw_after_lost
*(One changed line in each of these places, from three days later.)*

[b]The Reeve's Hall.[/b] @{dw_bennet_dead Marion is at her desk, and the bracer is in her lap. She handles whatever village business you bring her, keeping her eyes on her papers the whole time.|Marion has bought more lamp oil. Bennet won't sleep without a light, and he sleeps in the daytime.}

[b]The Old Levy Store.[/b] Rafe is packing a crate for the next wagon to Carrowmark. He stops when you come in, and he waits until you've gone.

[b]The Old Stirrup.[/b] @{dw_ran Whenever you sit down on the bench by the fire, everyone else gets up and moves away.|People ask Bennet what it was like up there. He tells them that it was cold.}

? adc_dw_letter: [b]Thorne Hall.[/b] Elinor comes down to the gate to meet you, and she asks for the badge back. She doesn't invite you in.
? not adc_dw_letter: [b]Thorne Hall.[/b] The gate is shut, and nobody comes when you knock.

[b]Carrowmark.[/b] There are three new men on the low post tonight. Something out on the road is calling to them. @{dw_ran It's a young man's voice, and it's asking for you by name.|It has a little girl's voice now.}

- Go back to the start of the draft. -> start
```
