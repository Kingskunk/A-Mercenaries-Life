# Any Questions · Playable Draft (Barleycross and Timbermouth)

Play this from the Story Boards server (`/draft#file=drafts/any_questions.md`). The plan is on the board, `boards/any_questions.json`, and in `quests/any_questions.md`.

Emmet Rowe has a loan paper with his name on it that he never signed. Sefton Strickland is careful never to say that he did, so somebody has to ask him.

## Stand-ins for things the game tracks

- `bc_sh_ending`, `bc_sh_paper`, `pf_owned`, `bs_stage`, `bs_field`, `bs_flaw` and `met_judith_thorley` are real startup flags. The start menu sets them.
- `bc_sh_bought` is a real flag too. The draft reads `bc_sh_ending = bought` instead.
- `aq_` flags are new for this quest.
- Rolls: pick the outcome yourself. Advantage and changed DCs are written on the page as designer notes.

## Notes for the build

- The hook is on the Barleycross Hall page, by day. The conditions are in `quests/any_questions.md`. In rain, snow or a storm the bench page moves just inside the door, and gets one line for it.
- The five days start when the player hears the paper read (`aq_told`), whether they help or not. The page between the leads is only for the draft. In the game each button is in its own place.
- The Hall is open Morning to Afternoon and shut on the rest day. If the fifth day is a rest day, the hearing is the day after.
- Strickland's deal happens at the Split Pine the evening before the hearing. If the player isn't there, he's on the Hall's front steps in the morning, with the same words, and he burns the paper in the lamp by the door.
- Judith's greeting reads `met_judith_thorley`, `hall_scales_vouched_by` = thorley (she has vouched for him, not Morzan), `tm_jt_refused` = lied and `hall_insignia_rank_scales`. It never changes the roll. A player with no Insignia only gives the teller his name.
- The guard at the Hall's door at the hearing is Lydia or Conrad if one has been hired.
- What the player gets is paid once, on the ending's page.
- `aq_two_homes`, and Emmet's life afterward, belong on later visits. The lines for those aren't in this draft.

```play
let name = Rowan
let known_names = Emmet, Rowe, Wenna, Hart, Sefton, Strickland, Biscuit, Ruddock, Merel, Pellam, Corran
let ending_ignores = aq_hid, aq_rewritten, aq_two_homes, aq_accepted, aq_told, aq_hall_done, aq_seen_nance, aq_refused, aq_promised, knows_nineteen, bc_sh_paper, bs_flaw, pf_owned, bs_field, bs_stage, aq_proof, aq_account, aq_wenna, aq_nance, aq_gold_told

# start
[b]ANY QUESTIONS · PLAY DRAFT[/b]

Pick how [i]Show of Hands[/i] ended. The flags in the side panel change the rest.

- Emmet told them himself (turned). -> s_turned
- Turned, and you half own the Pellam farm. You found the dead man's mark. You've met Judith. -> s_owner
- You told the whole Hall (exposed). -> s_exposed
- They didn't believe you (close). You half own the Pellam farm and lease Ruddock's strip. -> s_close
- You took Strickland's gold (bought). -> s_bought
- Turned. You're Sealed with the Scales, and you've never met Judith. -> s_sealed
- Turned. Judith has vouched for you. -> s_vouched
- Bought. Judith thinks that you lied to Wenna. -> s_lied

# s_turned
set bc_sh_ending = turned
set aq_wenna
-> bench_two

# s_owner
set bc_sh_ending = turned
set aq_wenna
set pf_owned
set bs_stage = won
set bs_field = owned
set bs_flaw
set met_judith_thorley
-> bench_two

# s_exposed
set bc_sh_ending = exposed
set bc_sh_paper
-> bench_one

# s_close
set bc_sh_ending = close
set pf_owned
set bs_stage = lost
set bs_field = leased
-> bench_one

# s_bought
set bc_sh_ending = bought
-> bench_one

# s_sealed
set bc_sh_ending = turned
set aq_wenna
set hall_insignia_rank_scales = sealed
-> bench_two

# s_vouched
set bc_sh_ending = turned
set aq_wenna
set hall_insignia_rank_scales = bonded
set met_judith_thorley
set hall_scales_sealed
set hall_scales_vouched_by = thorley
-> bench_two

# s_lied
set bc_sh_ending = bought
set hall_insignia_rank_scales = bonded
set met_judith_thorley
set tm_jt_refused = lied
-> bench_one

# bench_two
[b]◈ BARLEYCROSS: GATHERING HALL[/b]

Wenna Hart and Emmet Rowe are on the bench outside the Hall. The seed book is on the ground under it. Emmet is holding a sheet of paper by its edges, and Wenna is looking at it as if she'd like to set fire to it.

- Go over and find out what it's done to her. -> read_two
- Leave them to it. -> walk_past

# bench_one
[b]◈ BARLEYCROSS: GATHERING HALL[/b]

Emmet Rowe is round the side of the Hall, where nobody can see him from the bench. He has a sheet of paper in each hand.

? bc_sh_ending = exposed: Two women walk past him. They stop talking until they're round the corner.

? bc_sh_ending = exposed: "You told everybody about the last one," he says, when he sees you. "So you may as well see this one."

? bc_sh_ending = exposed: "I'll try to be quieter about it," you say.

? bc_sh_ending = close: He sees you, and his ears go red. He looks at the ground for a bit, and then he comes over anyway.

? bc_sh_ending = close: "You were right last time," he says. "I didn't listen. I'd like to listen now, if you'll still talk to me."

? bc_sh_ending = close: "I'm always nice about it when I've been right," you say. "I get a lot of practice."

? bc_sh_ending = bought: He sees you, and he looks so relieved that you check behind you.

? bc_sh_ending = bought: "I hoped it'd be somebody like you," he says. "You know about things like this."

? bc_sh_ending = bought: "I know more than I'd like to," you say. It's true, and he has no idea how true.

He holds out one of the papers. "Will you read this to me? All of it, out loud. And don't miss anything out to be kind."

- Take it and read it to him. -> read_one
- "Not today, Emmet." -> walk_past

# walk_past
It's a sheet of paper. You've seen one before.

*(Nothing starts. The hook stays on the page for another day.)*

- Start again. -> start

# read_two
set aq_told
"You'll want to hear this," says Wenna. "Emmet, read it to him."

"All of it?"

"All of it."

He puts his finger under the first word. He's slow, but he gets every one of them.

[i]"I, Emmet Rowe, have borrowed a second eight gold crowns from Sefton Strickland of Timbermouth. I will pay it back when he asks for it. If I can't, my family and I will leave our house the same day."[/i]

He turns the paper round so that you can see the bottom. The name is in big, careful letters.

"You read that very well," you tell him. "Though I didn't like what it said much."

"I didn't sign it," says Emmet. "I signed only the first one, and I paid him back."

"It's got the same date on it as the first one," says Wenna. "So he'll say that Emmet signed two."

-> letter

# read_one
set aq_told
You read it to him, and you don't miss anything out.

[i]"I, Emmet Rowe, have borrowed a second eight gold crowns from Sefton Strickland of Timbermouth. I will pay it back when he asks for it. If I can't, my family and I will leave our house the same day."[/i]

"Is that my name at the bottom?" he asks.

"It is. Big, careful letters."

"I didn't sign it. I signed one paper, and I know what's in that one now." He points at the date. "Is that the same day?"

It is. Strickland can say that Emmet signed two.

? bc_sh_ending = exposed: "I've been working the first one off," says Emmet. "I haven't missed a day."

? bc_sh_ending = close: "He's got my farm, and he's got Biscuit," says Emmet. "What does he want with the house?"

? bc_sh_ending = close: "I expect he'd like it better without you in it," you say.

? bc_sh_ending = bought: "He came out here and read the first one to me himself," says Emmet. "He never said that there was another one. I thought we were friends."

? bc_sh_ending = bought: "I think he's like that with everybody," you say.

-> letter

# letter
? bc_sh_ending = turned: Wenna hands you a second sheet. "Strickland's man brought them both this morning."

? not bc_sh_ending = turned: He gives you the other sheet. "Strickland's man brought them both this morning."

It's a letter.

[i]"Emmet Rowe. Sefton Strickland says that you owe him eight gold crowns and haven't paid. He has asked me to settle it. Come to the Factor's Hall in five days, and I'll hear you both. If you don't come, I can only go by what he tells me. Judith Thorley, Factor of Timbermouth."[/i]

? bc_sh_ending = turned: "The Hall has to have a copy of every loan," says Wenna. "Emmet never signed this one, so there won't be a copy."

? not bc_sh_ending = turned: "The Hall has to have a copy of every loan," says Emmet. "Strickland told me that the first time. I never signed this one, so there won't be a copy, will there?"

"Then he's got nothing," you say. "I like it when things are simple."

"Somebody has to go there and look, though," says Emmet.

? bc_sh_ending = turned: "I'd go myself," says Wenna. "But everybody in Timbermouth knows what I think of Sefton Strickland. If I say that it's false, they'll say I would." She looks you over. "They don't know what you think of anybody."

? not bc_sh_ending = turned: "If I go, they'll put something in front of me, and I won't know what it says," he tells you. "You would."

- "I'll go. Strickland's had things his own way for long enough." -> accept_strickland
- "I'll go. It never hurts to have friends in Barleycross." -> accept_friends
- "Sorry, Emmet. You need somebody else." -> say_no

# say_no
"Sorry, Emmet," you say. "You need somebody else."

? bc_sh_ending = turned: "All right," says Emmet. Wenna gives you a look that would curdle milk.

? not bc_sh_ending = turned: "All right," he says. He folds both papers up very small and puts them inside his shirt.

*(The five days run anyway. The player can come back and change their mind until the hearing.)*

- Go back and tell him that you'll do it. -> accept
- [Draft only] Let the five days go by. -> lost_away

# accept_strickland
"I'll go," you say. "Strickland's had things his own way for long enough."

"He has," says Emmet. "I helped him."

-> accept

# accept_friends
"I'll go," you say. "It never hurts to have friends in Barleycross. I might need something one day."

"You can ask me for anything," says Emmet. "As long as I don't have to sign it."

-> accept

# accept
set aq_accepted
? bc_sh_ending = turned: Emmet shakes your hand and forgets to let go of it.

? not bc_sh_ending = turned: Emmet gives you both papers. His hand isn't very steady.

"There's something else," he says. "I've gone over that day again and again. There were a lot of papers on the table, and he kept turning them over. I'm nearly sure that I only signed one."

"Nearly?"

"Well..I was sure about the pasture, too and we've seen how that turned out."

? bc_sh_ending = turned: "You signed one," says Wenna in his defense. "I'll be there on the day, and I'll tell her so."

*(Quest starts: Any Questions. The hearing is in five days. The player is free to go anywhere.)*

- if bc_sh_ending = turned: Set off for Timbermouth. -> hub
- if not bc_sh_ending = turned: "What does Wenna say about it?" -> aw_say
- if not bc_sh_ending = turned: "Wenna must have had a few words for Strickland." -> aw_words
- if not bc_sh_ending = turned: "I'm surprised that Wenna isn't out here with you." -> aw_here

# aw_say
"What does Wenna say about it?" you ask.

-> ask_wenna

# aw_words
"Wenna must have had a few words for Strickland," you say. "I'm sorry that I missed them."

-> ask_wenna

# aw_here
"I'm surprised that Wenna isn't out here with you," you say. "She doesn't usually miss a chance to be angry with Strickland."

-> ask_wenna

# ask_wenna
Emmet looks round to see who's near. "I haven't told her."

"She can read, Emmet. She's sitting round the corner."

"I know. But it's happened again." He rubs the back of his neck. "She'd be nice about it. I don't think I could stand that."

*(One try. If she knows, she comes to the hearing.)*

- "You've only got one village head. You may as well use her." [Persuasion DC 12] -> pass: wenna_talk | fail: wenna_fail
- Work out what he's really worried about. [Insight DC 12] -> pass: wenna_see | fail: wenna_fail
- Leave it. It's up to him who he tells. -> wenna_leave

# wenna_talk
"You've only got one village head," you say. "You may as well use her. And she'll find out in five days anyway, when you've got nowhere to live. That's a much worse conversation."

Emmet thinks about that one. "It is, isn't it?"

-> wenna_yes

# wenna_see
He isn't afraid of what Wenna will say about the paper. He's worried about what she'll say about him.

"She won't change her mind about you," you say. "She's a halfling. They're stubborn. It's most of what they weigh."

He laughs, and it surprises him.

-> wenna_yes

# wenna_yes
set aq_wenna
He goes over to her bench and gives her the papers. You can't hear what he says. Wenna reads both of them and takes her pipe out of her mouth. Then she uses a word that you didn't think she knew. It's meant for Strickland.

"I'm an idiot," he tells you when he gets back. "And she's coming with me."

- Set off for Timbermouth. -> hub

# wenna_fail
set aq_promised
You try to talk him into it, but he's shaking his head before you've finished.

"Promise you won't tell her," he says. "Please."

"All right," you say. "I promise. I think you're wrong, though."

"I might be," says Emmet.

- Set off for Timbermouth. -> hub

# wenna_leave
set aq_promised
"It's up to you who you tell," you say.

"Then don't tell her," says Emmet. "Please."

"I won't. I'm very good at not saying things."

- Set off for Timbermouth. -> hub

# hub
*(Draft only. Five days, open world. Each button here is in its own place in the game.)*

- if not aq_hall_done: [b]Timbermouth, the Factor's Hall[/b]: ask for the Hall's copy. -> hall
- if aq_hall_done and not aq_seen_nance: [b]The Factor's Hall[/b]: go and see Philippa Nance. -> nance
- if bc_sh_ending = bought and not aq_gold_told: [b]Barleycross[/b]: tell Emmet about Strickland's gold crown. -> gold
- if aq_seen_nance: Spend the evening before the hearing at the Split Pine. -> offer
- if not aq_seen_nance: Go to the hearing. -> hearing
- Stay away on the day. -> lost_away

# hall
set aq_hall_done
[b]◈ THE FACTOR'S HALL[/b]

The young recorder looks up from behind her grille. "Can I find something for you?"

"I hope not," you say. "It's a loan. Strickland and Rowe, eight gold crowns. If you could come back and tell me that you've never heard of it, and it doesn't exist, you'd make a farmer very happy."

She writes the names down and goes through the door at the back. She's gone for some time. You've read every notice on the wall, and you've found two spelling mistakes, when she comes out again with two sheets of paper.

"This is the first one," she says, and she puts it down. "And this is the second. They've both been stamped."

You pick up the second one. It has the Hall's stamp in the corner, and the same words as Emmet's, in small, neat writing. Emmet's name is at the bottom.

"I'm sorry," says the recorder. "Did you want it to be here, or not?"

"Not," you say.

- "Could somebody have put the wrong stamp on it?" -> hall_book
- Hold it up to the window and hope. -> hall_window

# hall_window
You hold it up to the window. It's a sheet of paper with writing on it. You can now see a bit of the street as well.

"People do that," says the recorder. "I don't know what they're looking for."

"Neither do I," you say. "Could somebody have stamped it by mistake?"

-> hall_rules

# hall_book
"Could somebody have put the wrong stamp on it?" you ask.

"We've only got one stamp," she says.

-> hall_rules

# hall_rules
"It wouldn't matter if they had. When a paper comes in, it gets copied and stamped, and it gets a line in the daybook on the same day." She pats a very large book by her elbow. "Every time. Then the copy goes in the back."

*(One try. Investigation is DC 10 if `bc_sh_paper` is true: the player has read the first loan and knows the date by heart.)*

- Turn to that day in the daybook and read every line. [Investigation DC 12] -> pass: book_read | fail: book_fail
- Talk her into going through it with you. [Persuasion DC 12] -> pass: book_talk | fail: book_fail

# book_read
You find the day. A cart of oak planks. Two oxen, sold. A widow's house, going to her son. And then, near the bottom of the page: [i]Strickland to Rowe, 8 gold crowns.[/i]

You read on to the end of the page, and over on to the next one. You go back and start again from the oak planks.

"There's only one line," you say.

-> book_proof

# book_talk
"You must know this book better than anybody," you say. "I'd be here until I was sixty. And I'm told I won't age well."

She smiles, and she turns it round and runs her finger down the page. It stops near the bottom. She goes on to the next page. Then she goes back.

"That's funny," she says. "There's only one line."

-> book_proof

# book_proof
set aq_proof
"Two loans on one day," you say. "There should be two."

"There should." She looks at the book, and then at the two copies. "Somebody must have forgotten to write it in."

"Who makes the copies?"

"Philippa Nance. She does the daybook as well." The recorder shakes her head. "But she's been here for thirty years. She wouldn't make a mistake like that."

You look at the small, neat writing on the second loan. "No," you say. "I don't think she did."

"The Factor's hearing Rowe's case soon," you say. "Can I show her this now?"

"She'll make you wait for the hearing. She never listens to one side without the other." She shuts the book. "Philippa's in the records room, if you want to ask her. It's through there."

- Go through to the records room. -> nance
- Leave it for now. -> hub

# book_fail
The page is full from top to bottom, and the writing is tiny. There are oxen and oak planks and somebody's grandmother's house. You've found the first loan, and you're looking for the second, when the grey-haired teller leans over and says that he needs the book.

"Who makes all these copies?" you ask the recorder.

"Philippa Nance. She's in the records room, through there. She's been here for thirty years." She takes the two loans back from you. "She doesn't make mistakes."

- Go through to the records room. -> nance
- Leave it for now. -> hub

# nance
set aq_seen_nance
set met_philippa_nance
[b]◈ THE FACTOR'S HALL: THE RECORDS ROOM[/b]

There are shelves up to the ceiling on all four walls, and every one of them is full. There's one window and one desk. The woman writing at it is a human in her sixties, small and very upright, with white hair pinned flat to her head.

"Shut the door, please," she says. "It lets the damp in."

You shut it. "Philippa Nance? I'm ${name}. I'm told that you don't make mistakes, so you're just the right person to help me with what I'm looking for."

"I'll do what I can," she says. "What is it?"

"A loan. Strickland and Rowe. There are two of them, and I'm here about the second."

She puts her hand on the right box without looking at it. "Is there something wrong with it?"

"Emmet Rowe says that he never signed it."

She takes her hand off the box again. "People do say that," she says. "When they can't pay."

- if aq_proof: "There are two loans in that box, and only one in the daybook." -> n_book
- "He's going to lose his house in a few days." [Persuasion DC 13] -> pass: n_house | fail: n_shut
- Watch her hands while she talks. [Insight DC 13] -> pass: n_hands | fail: n_shut

# n_book
"There are two loans in that box," you say. "There's only one in the daybook. You're the one who writes them in."

"I must have forgotten it."

"Your recorder says that you haven't forgotten one in thirty years."

Nance looks at the door. "Have you told the Factor?"

"Judith Thorley? Not yet. She'll see it at the hearing. I thought you might like to tell somebody first."

She gets up and makes sure that the door is shut.

"It's a fake," she says. "I made it, and I put an old date on it. But that day's page in the daybook was already full. If I'd squeezed another line in, somebody would have seen."

"So you left it out, and hoped that nobody would check."

"Yes, not for something like a small farmer's land deed in Barleycross of all places." says Nance.

-> n_tells

# n_house
"He's going to lose his house in a few days," you say. "And he isn't even sure that he didn't sign it. He's gone over that day so many times that he's started to think he might have forgotten."

Her pen stops. "He thinks that he signed it?"

"He's nearly sure that he didn't."

She gets up and makes sure that the door is shut. She stays there for a moment with her hand on it.

"He didn't," says Nance. "Tell him that he didn't. It's a fake, and I made it."

-> n_tells

# n_hands
She has folded her hands on the desk, and she's holding on to them hard. She isn't looking at you, or at the box. She's looking at a bundle of papers on the shelf behind you, and then she sees you notice, and she stops.

"You're frightened," you say. "I don't think it's of me, and I'm a bit hurt. Did somebody make you do something?"

It takes her some time to answer.

"Nobody's ever asked me that," she says. She gets up and makes sure that the door is shut. "It's a fake. I made it."

-> n_tells

# n_tells
set aq_account
set knows_nineteen
"Sefton Strickland asked me to," she says. "I wrote out a loan, and I copied Rowe's name on to it from the first one. It took me most of an evening."

"Why would you do that for him?"

"Because he knows that I've done it before." She sits down again. "Years ago, the damp got into some of the deeds in here and ruined them. They belonged to nineteen families. Without a deed, they couldn't prove that they owned their homes. It was my fault, and I should have told them."

"But you didn't."

"I wrote new ones. I knew what the old ones said, so all of that's true. But they had to be signed, and I couldn't ask anybody to sign again without telling them why. So I forged the names."

"And Strickland found out."

"He bought a house from one of those families, and he saw that the signature was wrong. He's never said that he'd tell anybody. He just comes in sometimes and asks me for a favour."

"And this time the favour was Emmet's house," you say.

"Yes." She straightens her pen on the desk. "If this comes out, I'll go to jail, or worst. And those families will have deeds that aren't worth anything."

? bs_flaw: "Was Ruddock's strip one of his favours?" you ask. "There was a dead man's mark on that paper."

? bs_flaw: She shuts her eyes. "Yes," she says.

- "And if somebody asks him who made this one?" -> nt_asks
- "How many favours has it been?" -> nt_many
- "You copied that name very well." -> nt_copied

# nt_asks
"And if somebody asks him who made this one?" you say.

-> n_choice

# nt_many
"How many favours has it been?" you ask.

"I stopped counting. I didn't like the number." She looks at the box. "This is the first one that's gone to a hearing."

-> n_choice

# nt_copied
"You copied that name very well," you say. "Emmet can't tell them apart, and it's his."

"That isn't something I want to be good at," says Nance.

-> n_choice

# n_choice
"If he gets caught, he'll give them my name," she says. "He's smart with his words, and he won't go to a cell to protect me." She looks up at you. "What are you going to do?"

You're going to have to get it out of him at the hearing. If it works, her name comes out with it.

- "Be out of town before the hearing. I won't ask where you're going." -> n_gone
- "Stay. If this comes out, somebody has to put those papers right." -> n_stay
- "I haven't decided yet." -> n_quiet

# n_gone
set aq_nance = gone
"Be out of town before the hearing," you say. "I won't ask where you're going. I'd only have to forget it again."

She looks round at the shelves, all the way up and all the way down.

"Who's going to look after these?"

"Somebody worse," you say.

She thinks so too. "I should tell you which nineteen they are."

"I'd rather you didn't. People keep asking me questions."

She puts the lid on her ink and lines the pen up with the edge of the desk. By the time you've got back to the front of the Hall, she's locking her door.

- Go back out into town. -> hub

# n_stay
set aq_nance = stay
"Stay," you say. "If this comes out, somebody has to put those papers right, and you're the only one who knows which they are."

"They'll put me in irons."

"They probably will. I didn't say it was good advice for you. It's good advice for the other nineteen."

She picks up her pen, and she finds the line that she'd got to.

"I'm always here," she says.

- Go back out into town. -> hub

# n_quiet
set aq_nance = quiet
"I haven't decided yet," you say.

"Will you tell me when you have?"

"If I get the chance."

She nods. She's still looking at the door when you shut it behind you.

- Go back out into town. -> hub

# n_shut
set aq_nance = shut
set knows_nineteen
Whatever you were hoping for, you don't get it. She gets up, walks round the desk and opens the door for you.

"Nineteen families are still living in their houses because of me," she says. "Think about that before you go talking to Judith Thorley."

"What did you do for them?"

"The same as I did for Strickland," says Philippa Nance. "Mind the step."

You're out in the hall before you've worked it out. She made this paper, and she's made others. If Strickland gets caught, he'll give them her name to help himself. And then they'll start to look at the rest.

- Go back out into town. -> hub

# gold
set aq_gold_told
[b]◈ BARLEYCROSS: THE NORTH ROAD[/b]

Emmet is mending his front step. He's pleased to see you. It would be easier if he weren't.

"I knew about the first paper," you say. "Before the vote. Strickland gave me a gold crown to tell Wenna that there was nothing to find. I took it, and I told her."

He laughs. Then he looks at your face, and he stops.

"One gold crown?" he says.

"One."

"I'd have thought it would be more than that." He turns the hammer over a few times. "You told me that my fence was straight."

"It was straight."

He sits down on the step. It holds. "Are you still coming? On the day?"

"Yes."

"Then I'll be angry with you afterward," says Emmet. "I need you first."

- Leave him to his step. -> hub

# offer
[b]◈ THE SPLIT PINE INN & STABLES[/b]

You've nearly finished your supper when somebody in a dark red coat sits down across from you. Sefton Strickland puts his gloves on the table, one on top of the other.

? aq_nance = gone: "I went to see Philippa Nance this evening," he says. "Her door was locked. The girl at the counter told me that you'd been in to see her."

? not aq_nance = gone: "You've been to see Philippa Nance," he says.

"I'm trying to meet more people," you say.

He takes a folded paper out of his pocket and puts it down next to the candle. You know what it is. "I'd like to burn this," he says. "There won't be a hearing. Rowe can stay in his house. Nobody will need to ask who wrote anything. And I'd like to give you five gold crowns."

? bc_sh_ending = bought: "It was one gold crown last time."

? bc_sh_ending = bought: "Last time, nobody had broken the law."

? not bc_sh_ending = bought: "You offered me one last time, and I said no."

? not bc_sh_ending = bought: "That's why it's five."

"It's a lot of money for one sheet of paper," you say.

"It's a serious crime," says Strickland. "The paper, and paying for it, and helping to hide it. I wouldn't want you to say that I hadn't mentioned it."

"Then why pay me at all? You've got his name on a paper, and a copy in the Hall."

"Because tomorrow," says Strickland, "you might ask me something that I rather not have to answer."

- Take the five gold crowns, and let him burn it. -> traded
- "I think I'd rather ask." -> refused

# refused
set aq_refused
"I think I'd rather ask," you say.

"As you like." He puts the paper away and picks up his gloves. He looks at your plate. "The pie's better. I've told them about the stew."

He nods to you, and he goes out.

=== Go to the Hall in the morning…
-> hearing

# hearing
[b]◈ THE FACTOR'S HALL[/b]

The guard lets you in and shuts the doors behind you. The grey-haired teller asks for your Insignia, writes your name and rank in his book, and carries the book over to a table in the middle of the floor. Everybody in the room is trying not to stand too near it.

? met_judith_thorley: Judith Thorley is sitting behind it with half a pie at her elbow.

? met_judith_thorley and hall_scales_vouched_by = thorley: "I didn't know it'd be you," she says. "My mark's on your Insignia, so be careful what you say in here. Are you here for Rowe?"

? met_judith_thorley and not hall_scales_vouched_by = thorley and not tm_jt_refused = lied: "I didn't know it'd be you," she says. "Are you here for Rowe?"

? met_judith_thorley and not hall_scales_vouched_by = thorley and tm_jt_refused = lied: She doesn't look pleased. "You again," she says. "The last time Strickland's money came up, you told Wenna Hart that you hadn't found anything. Are you here for Rowe, or for him?"

? not met_judith_thorley: The woman behind it is in her late forties, tall and wide in the shoulders, with short sandy hair going grey and a nose that's been broken at some point.

? not met_judith_thorley and not hall_insignia_rank_scales = bonded and not (hall_insignia_rank_scales = sealed or hall_insignia_rank_scales = named): "Judith Thorley," she says. "I'm the Factor. Are you here for Rowe?"

? not met_judith_thorley and hall_insignia_rank_scales = bonded: She reads the teller's book. "Judith Thorley," she says. "I'm the Factor. And you're Bonded, so you know what a contract is. Are you here for Rowe?"

? not met_judith_thorley and (hall_insignia_rank_scales = sealed or hall_insignia_rank_scales = named): She reads the teller's book, and she sits up. "Judith Thorley," she says. "I'm the Factor. I didn't think Rowe could afford somebody like you. Are you here for him?"

? not (met_judith_thorley and not hall_scales_vouched_by = thorley and tm_jt_refused = lied): "I am," you say. "He asked nicely."

? met_judith_thorley and not hall_scales_vouched_by = thorley and tm_jt_refused = lied: "For Rowe," you say. "Strickland's already had his turn."

Emmet is standing on her left, in a clean white shirt. His wife is next to him, a small woman with her arms folded. She hasn't taken her eyes off Strickland, who's standing across from them in his red coat with his hands behind his back.

? met_judith_thorley and not hall_scales_vouched_by = thorley and tm_jt_refused = lied and not aq_gold_told: Emmet is looking at you as if he's missed something.

? aq_wenna: Wenna Hart is on the bench under the windows. Her feet don't reach the floor.

? not aq_wenna: The bench under the windows is empty. Emmet looks at it once.

"Master Strickland," says Judith. "Is this your paper?"

"It is. That's his name on it, and the Hall has a copy. I'd like it paid."

"Is that right?" she asks Emmet. "Is it your name?"

"Yes, but I didn't…"

"Is it, or isn't it?"

"It is," says Emmet, and he looks at the floor.

- if aq_proof or aq_account: "I've brought something, too." -> evidence
- if aq_proof or aq_account: "Nobody's asked me yet." -> ev_asked
- if aq_proof or aq_account: Clear your throat. -> ev_cough
- if not aq_proof and not aq_account: "Can I say something?" -> evn_ask
- if not aq_proof and not aq_account: "Nobody's asked me yet." -> evn_asked
- if not aq_proof and not aq_account: Clear your throat. -> evn_cough

# ev_asked
"Nobody's asked me yet," you say.

"I was getting to you," says Judith. "Go on."

-> evidence

# ev_cough
You clear your throat. It sounds much louder in here than you meant it to, and everybody looks round.

"Go on," says Judith. "Before you hurt yourself."

-> evidence

# evidence
? aq_proof: "I've brought something, too," you say. You ask the recorder for the daybook, and you open it at the right day. "Two loans, both stamped. There's a line for one of them."

? aq_proof: Judith reads the page. She turns it over, and she turns it back. "Did somebody forget to write it in?"

? aq_proof: "You'd have to ask whoever writes in the book," says Strickland.

? aq_proof and aq_account: "There's this as well," you say. "I know how long it took to copy Emmet's name. It took most of an evening."

? aq_account and not aq_proof: "I've brought something, too," you say. "I know how long it took to copy Emmet's name. It took most of an evening."

? aq_account: "Who told you that?" says Judith.

? aq_account: "I'd like him to tell you," you say. Strickland turns his head and looks at you properly for the first time.

-> evidence_rest

# evn_ask
"Can I say something?" you ask.

"That's what you're here for," says Judith.

-> evidence_none

# evn_asked
"Nobody's asked me yet," you say.

"I was getting to you," says Judith. "Go on."

-> evidence_none

# evn_cough
You clear your throat. It sounds much louder in here than you meant it to, and everybody looks round.

"Go on," says Judith. "Before you hurt yourself."

-> evidence_none

# evidence_none
"What have you brought me?" she asks.

"Only myself," you say. "It's usually enough."

Judith waits, in case there's any more of it. There isn't.

-> evidence_rest

# evidence_rest
? aq_wenna: "Where did the money go?" says Wenna from the bench. "The first eight gold crowns went on an ox, and a silver mark for every house in Barleycross. I had one myself. Then he borrowed eight more, on the same day, and nobody's seen a copper of it?" She points her pipe at Emmet. "Him?"

? aq_wenna: Judith writes that down.

? bc_sh_ending = bought and not aq_gold_told: "I ought to say that I've paid this man before," says Strickland, and he means you. "It was before the vote in Barleycross. I gave him a gold crown to say that there was nothing to find. I wouldn't like anybody to think that I was hiding it."

? bc_sh_ending = bought and not aq_gold_told: Emmet turns round. "You knew?" he says. You can't think of anything clever, so you nod. He moves a step further away from you.

? bc_sh_ending = bought and not aq_gold_told and aq_wenna: Wenna has taken the pipe out of her mouth.

? bc_sh_ending = bought and aq_gold_told and aq_wenna: Wenna gives you a hard look. "He told me about your gold crown," she says. "We'll talk about it after this."

"I've got his name, and I've got a copy," says Judith. "Master Strickland, is there anything else that I should know?"

"The date's on it," says Strickland. "It's the same day as the first one."

It is on it. That's true, and so is everything else he's said.

*(DC 14. One of the proof, Nance's account or Wenna: advantage. Two or more: advantage and DC 12. After `bought`, if Emmet wasn't told: no advantage.)*

- "It's Emmet's name. Let Emmet ask him about it." [Persuasion DC 14] -> pass: h_let | fail: h_let_fail
- "Listen to what he hasn't said." [Insight DC 14] -> pass: h_listen | fail: h_listen_fail
- "You're choosing your words very carefully, Strickland." [Intimidation DC 14] -> pass: h_press | fail: h_press_fail

# h_let
"It's Emmet's name," you say. "It's his house, too. You've asked him two questions, and he hasn't been allowed to ask any. Let him have one."

Judith puts her pen down. "That's fair," she says. "Go on, Rowe."

-> did_i

# h_listen
"Listen to what he hasn't said," you tell Judith. "It's Emmet's name, there's a copy, and he's told you what the date is. I could have told you all that, and I wasn't there." You point at the paper. "He hasn't said that Emmet signed it."

Judith looks down at her notes, and you watch her get to the end of them.

"No," she says slowly. "He hasn't. Rowe, is there something you want to ask him?"

-> did_i

# h_press
"You're choosing your words very carefully, Strickland," you say. "You sounded just like that in the pasture at Barleycross. You told me that it was even true."

"It was," says Strickland.

"I know. That's what worries me. What are you hoping that nobody asks you?"

He doesn't answer. Judith looks from him to you, and then she looks at Emmet.

"You'd better ask him, Rowe," she says.

-> did_i

# did_i
Emmet has gone red right up to his hair. His wife unfolds her arms and gives him a push in the back.

"I've got a question," says Emmet.

Strickland turns round to him, as polite as ever. "Go on."

"Did I sign that?"

"It's your name," says Strickland.

"That's not what he asked you," says Judith. "Did you see him sign it?"

"The Hall has a copy. I'd have thought that was enough."

? not aq_proof: "So would I." She turns to the recorder. "Bring me the daybook."

? not aq_proof: It takes her a minute to find the day. She runs her finger down the page, and then she does it again. "There's one loan here," she says. "I've got copies of two."

? aq_proof: "So would I." Judith pulls the daybook back across the table and puts her finger on the only line. "I thought that somebody had forgotten to write the other one in," she says. "I don't think so now."

She looks up at Strickland. "I'm going to find out who put that copy in my records room. It'll go better for you if I hear it from you."

Strickland looks at the doors. The guard is standing in front of them.

"He didn't sign it," he says.

Emmet stares at him. "I thought I was going insane," he says. "I've been awake for five nights, trying to remember doing it. You tried to ruin my life again. I hope I never have to deal with you for the rest of my days."

- Look at Emmet. -> look_emmet
- Look at his wife. -> look_wife
- "Does anybody else have any questions?" -> look_ask

# look_emmet
Emmet has both hands flat on the table, and he's breathing hard. "I only signed one," he says to himself. "I knew I only signed one."

-> who_made

# look_wife
"I told him to ask," his wife tells the whole room. "The first time. I told him."

"She did," says Emmet.

-> who_made

# look_ask
"Does anybody else have any questions?" you say. "He's in a very good mood for it."

"I've got one," says Judith, and she isn't smiling.

-> who_made

# who_made
"Who made this?" Judith asks him.

"Philippa Nance," says Strickland. "She works for you."

"And who was she working for when she made it?"

He thinks about that one. "Me," he says. "You'd have found out by tonight, so I may as well tell you."

Somewhere behind the counter, the recorder drops something. Judith doesn't move.

"Philippa taught me how to read a contract." She gets up, and she turns round to the guard. "Fetch me the watch."

They all wait. Strickland does up the buttons on his coat. When two of the watch come in with the irons, he puts his hands out for them before he's asked.

=== Watch them take him out…
-> nance_after

# nance_after
? aq_nance = stay: They fetch Philippa Nance from the records room next. Through the open door you can see that she's tidied her desk and put the box out on top of it. She nods to you as they take her past.

? aq_nance = quiet: They fetch Philippa Nance from the records room next. "You did decide, then," she says, as they take her past you. "You might have told me."

? aq_nance = shut: They fetch Philippa Nance from the records room next. She stops in front of you, and the watchman lets her. "I asked you to think about it," she says.

? not aq_seen_nance: They go through to the back, and they come out with a small, upright woman in her sixties with white hair. She doesn't ask what it's about. You've never seen her before, and she looks at you as if she'd like to remember you.

? aq_nance = gone: Judith goes to the records room herself. The door's locked, and when the guard gets it open there's nobody there. There's a pen on the desk, lined up with the edge.

? aq_nance = gone: "Somebody told her," says Judith. She looks round the room, and she gets to you last.

? aq_nance = gone: "People will talk," you say.

- if aq_wenna and bs_flaw: Look round for Wenna. -> wenna_nance
- if aq_wenna and bs_flaw: See how Emmet is doing. -> na_emmet_w
- if aq_wenna and bs_flaw: Stay where you are. -> na_stay_w
- if knows_nineteen and not (aq_wenna and bs_flaw): See what Judith wants. -> more
- if knows_nineteen and not (aq_wenna and bs_flaw): See how Emmet is doing. -> na_emmet_m
- if knows_nineteen and not (aq_wenna and bs_flaw): Stay where you are. -> na_stay_m
- if not knows_nineteen and not (aq_wenna and bs_flaw): Go back to the table. -> answered
- if not knows_nineteen and not (aq_wenna and bs_flaw): See how Emmet is doing. -> na_emmet_a
- if not knows_nineteen and not (aq_wenna and bs_flaw): Stay where you are. -> na_stay_a

# na_emmet_w
Emmet has picked up the false contract, and he's looking at his name on it. "It's really good," he tells you. "It's better than mine."

-> wenna_nance

# na_stay_w
You stay where you are. It's the best view in the room, and nobody's tried to charge you for it yet.

-> wenna_nance

# na_emmet_m
Emmet has picked up the false contract, and he's looking at his name on it. "It's really good," he tells you. "It's better than mine."

-> more

# na_stay_m
You stay where you are. It's the best view in the room, and nobody's tried to charge you for it yet.

-> more

# na_emmet_a
Emmet has picked up the false contract, and he's looking at his name on it. "It's really good," he tells you. "It's better than mine."

-> answered

# na_stay_a
You stay where you are. It's the best view in the room, and nobody's tried to charge you for it yet.

-> answered

# wenna_nance
Wenna is down off the bench. "Ruddock's strip," she says to Judith. "He had a paper for that, too. I'd like to see it."

The recorder finds it for her. Wenna goes straight to the bottom of it, where there's a cross, and [i]Corran Hart, his mark[/i].

"That's my father. He'd been dead for three months."

? not aq_nance = gone: Philippa Nance hasn't gone far. The watch have stopped by the door. Wenna walks over to her and holds the paper up. "Why him?"

? not aq_nance = gone: "I needed somebody who'd lived there," says Nance. "I knew that he was dead. I thought nobody would mind."

? not aq_nance = gone: "I minded," says Wenna.

? aq_nance = gone: She looks at the open door of the records room. "I'd have liked to ask her why she picked him."

She gives the paper to Judith, who tears it across, and then across again.

- if knows_nineteen: See what Judith wants. -> more
- if knows_nineteen: "Are you all right?" -> wn_right_m
- if knows_nineteen: Pick up the pieces for her. -> wn_pieces_m
- if not knows_nineteen: Go back to the table. -> answered
- if not knows_nineteen: "Are you all right?" -> wn_right_a
- if not knows_nineteen: Pick up the pieces for her. -> wn_pieces_a

# wn_right_m
"Are you all right?" you ask Wenna.

"No," she says. "But I'm better than I was this morning."

-> more

# wn_pieces_m
You pick up the pieces that have landed on the floor, and you give them to Wenna. She finds the one with her father's name on it and puts it in her pocket. She gives you the rest back.

-> more

# wn_right_a
"Are you all right?" you ask Wenna.

"No," she says. "But I'm better than I was this morning."

-> answered

# wn_pieces_a
You pick up the pieces that have landed on the floor, and you give them to Wenna. She finds the one with her father's name on it and puts it in her pocket. She gives you the rest back.

-> answered

# more
Judith takes you by the elbow and walks you down to the far end of the counter, where nobody else can hear.

"Thirty years," she says. "Every deed in this district has been through that woman's hands. People buy land and lend money because they trust what's in that room. If I tell them what happened today, they'll stop." She lowers her voice. "My recorder says that you went in to see her. Are there any more?"

? aq_account: There are nineteen. They're all in there, stamped and put away, and every word in them is true except for the names.

? not aq_account: There are nineteen. Philippa Nance told you that much before she showed you the door. She didn't tell you why.

*(Persuasion is DC 13, or DC 15 if Nance has left town. Advantage if Wenna is here.)*

- "None that I know of." -> hide
- "Nineteen. But go easy on the families." [Persuasion DC 13] -> pass: rewrite | fail: two_homes

# hide
set aq_hid
"None that I know of," you say.

Judith looks at you. She must get lied to a lot in this job.

"You took your time over that," she says.

"I was being thorough."

"If I ever find one, I'm going to remember that I asked you." She lets go of your elbow.

- Go back to the table. -> answered
- "You'd be the second to know." -> hd_second
- Rub your elbow. -> hd_elbow

# hd_second
"You'd be the second to know," you say. "I'd have to find it first."

Judith doesn't laugh.

-> answered

# hd_elbow
You rub your elbow. She's got a grip like a blacksmith.

-> answered

# rewrite
set aq_rewritten
? aq_account: "Nineteen," you say. "Their papers got wet, years ago. She wrote them again, and she got every word right, and she made up the names so that nobody would find out. The families don't know. They think that they own their houses."

? not aq_account: "Nineteen," you say. "She said that those families are still in their houses because of her. I don't think she was robbing anybody. You could ask her. She's only over there."

? not aq_account: Judith does. It doesn't take long. Some deeds got ruined by the damp, years ago, and Philippa Nance wrote new ones and forged the names. The families don't know.

"So they do own their houses," says Judith.

"Then I'd let them go on thinking so," you say. "It'd be a lot of shouting, and you'd end up in the same place."

? aq_wenna: "He's right," says Wenna, who has come up behind you without either of you hearing. "I've paid people's debts for them and never told them. If you're going to help somebody, you don't have to frighten them first."

Judith rubs the bend in her nose. "I'll have them in one at a time. They can sign new ones. I'll say that we had some trouble with the damp."

"It's even true," you say.

? aq_nance = gone: "And I'll have to open every box in that room to find out who they are," says Judith. "Whoever told her to run has cost me a year."

? not aq_nance = gone: "Philippa can find them for me," says Judith. "She can do it with a guard on the door, and she can go on doing it until I say that she's finished. It's better than a cell. It's better than she deserves."

- Go back to the table. -> answered
- "That's kind of you." -> rw_kind
- if aq_nance = gone: "Some people are so thoughtless." -> rw_thoughtless
- if not aq_nance = gone: "She'll be glad to get back to her desk." -> rw_desk

# rw_kind
"That's kind of you," you say.

"Don't tell anybody," says Judith. "They'll all want it."

-> answered

# rw_thoughtless
"Some people are so thoughtless," you say.

Judith looks at you until you find something interesting on the ceiling.

-> answered

# rw_desk
"She'll be glad to get back to her desk," you say.

"I know," says Judith. "I'm trying not to think about that."

-> answered

# two_homes
set aq_two_homes
? aq_account: "Nineteen," you say. "But they're all true. She only made up the names."

? not aq_account: "Nineteen," you say. "But I think they might be true. She said that she did it to help."

"She said so, did she?" Judith has gone very quiet. "I can't take her word for it. I can't take anybody's word for it now. I'll have to have every old paper in that room checked, and I'll have to do it in the open."

"And if somebody can't prove that it's theirs?"

"Then it isn't," says Judith.

*(It takes weeks. Seventeen families prove their claim. Two can't, because there's nobody left alive who remembers, and they lose their homes. The player hears about it on a later visit.)*

- Go back to the table. -> answered
- "Those families haven't done anything wrong." -> th_wrong
- Say nothing. -> th_nothing

# th_wrong
"Those families haven't done anything wrong," you say.

"I know they haven't," says Judith. "I still have to do it."

-> answered

# th_nothing
You can't think of anything to say. It doesn't happen often, and you don't enjoy it.

-> answered

# answered
set aq_ending = answered
Judith has a cash box open. "If you bring a false contract into my Hall, you pay the other man what it asked for," she says. "That's eight gold crowns, and it's coming out of Strickland's land." She counts them out in front of Emmet.

? bc_sh_ending = turned: "Is Biscuit part of his land?" says Emmet. "He's an ox." Judith tells him that everything Strickland owned belongs to the Hall now, and that he can have the ox for what he sold it for. Emmet's halfway to the door before his wife catches him by the shirt.

? bc_sh_ending = exposed: Emmet pushes them straight back across the table. "That's what I owe on the first one," he says. "Is that it? Is it finished?" Judith tells him that it is, and that he can go and get his ox back while he's here.

? bc_sh_ending = exposed: "They'll all go quiet again when I get home," he tells you.

? bc_sh_ending = exposed: "They will," you say. "They'll want to hear what happened, that's all."

? bc_sh_ending = close or bc_sh_ending = bought: Emmet looks at them for a while. Then he pushes them back across the table. "That's what I owed him," he says. "Can I have my farm back?" Judith takes the coins and gives him the deed. "I was rich," Emmet says to his wife. "Did you see?"

? bc_sh_ending = close or bc_sh_ending = bought: "What about Biscuit?" you ask him. "Strickland sold him," says his wife. "He won't talk about it."

-> answered_land

# answered_land
? (bc_sh_ending = close or bc_sh_ending = bought) and aq_wenna: "Long Meadow's yours again," Judith tells Wenna. "Get his fence off it." Wenna is already putting her pipe away.

? (bc_sh_ending = close or bc_sh_ending = bought) and not aq_wenna: "Tell Wenna Hart that Long Meadow is hers again," Judith tells Emmet. "I expected to see her here." Emmet looks at his boots. "I'll tell her," he says. "I'll tell her all of it."

? bc_sh_ending = exposed and not aq_wenna: "I'm going to tell Wenna," Emmet says. "I should have done it before."

? bs_stage = lost and aq_wenna and bs_flaw: "And Ruddock's strip isn't his any more," says Judith.

? bs_stage = lost and not (aq_wenna and bs_flaw): Judith has Strickland's other papers in a pile, and she's stopped at one of them. "Ruddock's strip. The man who witnessed this was dead." She tears it up. "That's gone, too."

? bs_field = leased: "I've been paying him a gold crown a year for that," you say.

? bs_field = leased: "Well, now you can stop. It goes with the Pellam farm."

? bc_sh_ending = bought and aq_gold_told: Emmet shakes your hand, and then he remembers. "I said I'd be angry with you."

? bc_sh_ending = bought and aq_gold_told: "You did."

? bc_sh_ending = bought and aq_gold_told: "Can it wait until tomorrow?" says Emmet. "I'm too happy."

? bc_sh_ending = bought and not aq_gold_told: Emmet stops in front of you on his way out. "You should have told me," he says. "I'd still have asked you to come." He doesn't shake your hand.

Last of all, Judith puts three gold crowns down in front of you. "Nobody promised you anything for this," she says. "But that contract was in my own records room, and I'd have made him pay it."

"Emmet did most of it," you say, and you pick them up before she can agree.

*(+3 Gold Crowns. +1 Heroic Inspiration. Counts toward levelling up. Good deed for Judith. Ruddock's strip becomes the farm's if it was leased. If it was lost and not leased, the farm can buy it from the village for 6 gold.)*

[b]Quest complete: Any Questions[/b]

- Start again. -> start

# traded
set aq_ending = traded
"I'll take the five," you say.

"Thank you." Strickland holds the corner of the paper in the candle. It takes longer to burn than you'd think, and you both sit and watch it. He puts five gold crowns next to your plate, in a neat pile.

"And the copy in the Hall?" you ask.

? aq_nance = gone: "I have a key to that room," he says. "She gave it to me a long time ago. She's never asked for it back."

? not aq_nance = gone: "Philippa will find that she's lost it," he says. "She'll be glad to."

He wishes you a good night, and it sounds as if he means it.

=== Go back to Barleycross…

[b]◈ BARLEYCROSS: GATHERING HALL[/b]

Emmet comes running across the grass with a letter. "It's from the Factor," he says. "She says there isn't going to be a hearing. He's taken it back!"

"There you are, then," you say.

"Did you do that?"

"I had a word with him."

He pumps your arm up and down with both hands. "I'd practised, and everything. I had a question ready."

? aq_wenna: Wenna has come out on to the step. "He just took it back?" she says. "Strickland?"

? aq_wenna: "He was in a good mood," you say. She goes on looking at you for some time after that.

"What was it?" you ask him. "Your question?"

"It doesn't matter now," says Emmet, and he goes home to tell his wife.

*(+5 Gold Crowns. No Heroic Inspiration, and it doesn't count toward levelling up. Strickland carries on. Nothing that Barleycross lost comes back.)*

[b]Quest complete: Any Questions[/b]

- Start again. -> start

# h_let_fail
"It's Emmet's name," you say. "Let him ask about it."

"He's had five days to ask about it," says Judith. "Rowe, have you got anything that shows this isn't yours?"

Emmet opens his mouth, and then he looks at the paper, and then he looks at Strickland. "No," he says.

-> lost_ruling

# h_listen_fail
"Listen to what he hasn't said," you tell Judith.

"What hasn't he said?"

You had it a moment ago. You start with the date, and you go back to the copy, and somewhere in the middle you lose hold of it. "Something," you say.

"I can't write that down," says Judith.

-> lost_ruling

# h_press_fail
"You're choosing your words very carefully, Strickland," you say.

"I always do," says Strickland. "I find that it saves trouble."

"He's allowed to be careful," says Judith. "It isn't a crime. I wish that more people would try it."

-> lost_ruling

# lost_ruling
? aq_proof: "One missing line isn't enough," she says. She shuts the daybook. "People forget things."

? aq_account and not aq_proof: "You won't tell me who you've been talking to," she says to you, "so I can't use it."

She turns the paper round and reads it once more. "It has his name on it, and we have a copy. I haven't been shown anything that says it's false." She signs the bottom. "I'm sorry, Rowe. It's eight gold crowns, or it's the house."

Emmet hasn't got eight gold crowns. Everybody in the room knows it.

"Thank you," says Strickland. He picks up his gloves. On his way to the door he stops next to Emmet, and he waits until Emmet looks at him.

"Did you have any questions?" he asks.

Emmet goes red. "No," he says.

=== Go back to Barleycross with them…
-> lost

# lost
set aq_ending = lost
[b]◈ BARLEYCROSS: THE NORTH ROAD[/b]

There's a borrowed cart outside Emmet's house. It has a bed on it, and a table with its legs in the air. His wife is tying it all down, and she pulls every knot twice.

"We're going to my sister's," she tells you. "She's got a barn."

? bc_sh_ending = turned: Emmet comes out with the seed book under his arm. He gives it back to Wenna. "I'd got as far as the oats," he says.

? aq_wenna and not bc_sh_ending = turned: Wenna is carrying their chairs out, one at a time. They're nearly as big as she is.

? not aq_wenna: Wenna Hart is coming up the road as fast as she can walk. "Why didn't you tell me?" she's saying, long before she gets there. "Emmet! Why didn't you tell me?"

? bc_sh_ending = bought and not aq_gold_told: Emmet walks round you to get to the cart. He says "excuse me" while he does it.

? bc_sh_ending = bought and aq_gold_told: "I'm still going to be angry with you," Emmet says to you. "I just haven't got time today."

? not bc_sh_ending = bought: "You tried," Emmet says to you. "I should have asked him. I had it all ready, and then he looked at me."

He gets up next to his wife. The cart goes off up the road, and one of the table legs waves at you until it's round the corner.

*(Nothing gained. It doesn't count toward levelling up. Emmet's house stands empty from now on.)*

[b]Quest ended: Any Questions[/b]

- Start again. -> start

# lost_away
set aq_ending = lost
*(The hearing is held without the player. This page plays the next time they come to Barleycross.)*

[b]◈ BARLEYCROSS[/b]

There's a board on the gate of Emmet Rowe's house with STRICKLAND burned into it. The door is open, and there's nothing inside but a broken chair.

? aq_wenna: "They've gone to his wife's sister," says Wenna Hart, behind you. "I went to Timbermouth with him. I told them where the money went, and I told them what I think of Strickland, and it wasn't enough." She pulls the gate shut. "He kept looking at the door."

? not aq_wenna: "They've gone to his wife's sister," says Wenna Hart, behind you. "He never told me about it. He stood up there on his own." She pulls the gate shut. "I found out from the man who came to put that board up."

? aq_accepted: You told Emmet that you'd go.

"Did he ask Strickland anything?" you say.

"Who? Emmet?" She shakes her head. "I don't think that anybody did."

*(Nothing gained. It doesn't count toward levelling up.)*

[b]Quest ended: Any Questions[/b]

- Start again. -> start
```
