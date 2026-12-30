# A Man of His Word · Playable draft

[Play from the beginning](/draft#file=drafts/a_man_of_his_word.md) · [Story board](/boards#a_man_of_his_word/entry) · [Outline](../quests/a_man_of_his_word.md)

## Playing the evening

The opening menu stands in for a purchase on a return visit to the Plum & Boar in Dunmow. The player has already met Linnea, is level 3 or higher and has at least half HP. Check the time **after** the paid order, from 18:00 through 21:59. Skip the first visit even if Linnea has just introduced herself. The hook plays once. Leaning round the screen starts the sidebar entry. Both early exits close the opportunity.

Pick the outcome of each check in the preview. Choose a win or loss at the duel. The three-day returns are previews of the first eligible visit, outside the quest clock. **Start again** clears the story choices and keeps the side panel settings.

- Set `weather` to `Rain`, `Snow`, `Sleet`, `Fog`, `Storm` or `Blizzard` to test the yard. Blank plays dry. Set `hygiene_stage` to a value other than Clean for the dusty arrival. Blank plays clean.
- Turn on `known_message` for the whispered question. In game use `dungeon dg_spell_source "message" "Message" 0 "cantrip"` and the matching cast helper. The preview doesn't consume resources.
- The four timed steps are the offer, Everard's account, Juliana's answer and the whole quarter hour downstairs. Each takes 15 minutes. Either ending takes another 30, including combat. **90 minutes** from the hook. Including the order, allow 105 minutes for a drink, 115 for pike and 120 for boar or venison.
- The panel tracks the two endings in `dm_mw_ending` and the three yard results in `dm_mw_duel`. The draft shows pay and advancement without changing a save. Use `heroic_award` for the apology. The flags listed under `ending_ignores` have already affected the questions, the appeal or the fight by the time you return.

```play
let known_names = Linnea, Arden
let ending_ignores = dm_mw_fore, dm_mw_terms, dm_mw_fabian, dm_mw_read, dm_mw_tried, dm_mw_withdrew

# start
bg generic_supper_house night
unset dm_mw_fore
unset dm_mw_terms
unset dm_mw_fabian
unset dm_mw_read
unset dm_mw_tried
unset dm_mw_withdrew
unset dm_mw_ending
unset dm_mw_duel
unset dm_mw_knows_offer
unset dm_mw_knows_family
unset dm_mw_knows_magic
unset met_lionel
unset met_fabian
unset met_everard
unset met_juliana
[b]◈ THE PLUM & BOAR[/b]

[b]A Man of His Word · Play draft[/b]

Choose what you ordered this evening. In the game, the conversation starts during your meal or drink.

- Order the buttered lake pike. [6 Copper Bits] [25 min] -> start_pike
- Order roast boar in plum sauce. [1 Silver Mark] [30 min] -> start_boar
- Order venison with spiced roots. [1 Silver Mark, 2 Copper Bits] [30 min] -> start_venison
- Order a glass of Barolo red. [4 Copper Bits] [15 min] -> start_wine
- Order a measure of plum brandy. [6 Copper Bits] [15 min] -> start_brandy

# start_pike
set dm_mw_order = pike
-> screen

# start_boar
set dm_mw_order = boar
-> screen

# start_venison
set dm_mw_order = venison
-> screen

# start_wine
set dm_mw_order = wine
-> screen

# start_brandy
set dm_mw_order = brandy
-> screen

# screen
bg generic_supper_house night
[b]◈ THE PLUM & BOAR[/b]

? hygiene_stage and hygiene_stage != clean: Linnea Arden takes one look at the dirt you've tracked in and heads for the corner behind the folding screen. Two men are already sitting there. You get the table beside it.
? !hygiene_stage or hygiene_stage = clean: Linnea Arden checks behind the folding screen. Two men have taken the corner, so she seats you at the table beside it.

"You've given me the best table," you tell her. "I knew you liked me."

"It's the only one left." She almost smiles. Then she glances up at the ceiling.

? dm_mw_order = pike: A girl brings your pike, still sizzling in the butter. You can hear it over the whole room.
? dm_mw_order = boar: A girl brings your roast boar. As you cut through the crackling, a man two tables away turns to look.
? dm_mw_order = venison: A girl brings your venison. Your knife squeaks against the plate and a woman at the next table jumps.
? dm_mw_order = wine: A girl pours your wine. You can hear the cork go back in the bottle all the way over at the sideboard.
? dm_mw_order = brandy: A girl brings your plum brandy. The little glass clicks against the table and a woman beside you turns to look.

Ten people at four tables, and nobody's talking. Every so often somebody looks at the screen, then up at the ceiling.

Behind you, a man tries to whisper.

"You told half the room you'd run him through."

"Yes, well. I was hoping somebody would stop me."

"Then get out of Dunmow. Go stay with my aunt for a month. It'll blow over."

"My father would never forgive me."

"He's been up there an hour, Lionel."

- Lean round the screen. -> offer
- Keep listening. -> listen
- Finish what you ordered and leave them to it. [Closes quest] -> leave

# listen
? dm_mw_order = wine or dm_mw_order = brandy: You lift your glass and take a slow sip.
? dm_mw_order != wine and dm_mw_order != brandy: You cut yourself another bite.

"There must be somebody who'd do it for money," Lionel says.

"Would you please lower your voice?"

set dm_mw_knows_offer
- Lean round and ask about the money. -> offer
- Finish what you ordered and leave them to it. [Closes quest] -> leave

# leave
? dm_mw_knows_offer: Whatever Lionel's willing to pay for, he can ask somebody else.
? !dm_mw_knows_offer: You leave the two men to sort it out themselves.

? dm_mw_order = wine or dm_mw_order = brandy: You drain your glass. Nobody looks up as you leave.
? dm_mw_order != wine and dm_mw_order != brandy: You finish your supper. Nobody looks up as you leave.

[b][Opportunity closed][/b]
- Start again. -> start

# offer
? dm_mw_knows_offer: You lean round the screen. "How much money are we talking about?"
? !dm_mw_knows_offer: You lean round the screen. "The whole room can hear you. I thought you'd want to know before you got to the good part."

Two young men are squeezed in behind a small table. One is a freckled half-elf with his copper hair tied back and his cloak already on. He nudges his friend. "Go on, Lionel."

The man with the dark curls looks up at you. He's in his early twenties, with light brown skin, hazel eyes and a soft, round face. Two empty glasses stand in front of him. He's got both hands round a full one.

set met_lionel
? dm_mw_knows_offer: "Well, that depends. Can you fight?"
? !dm_mw_knows_offer: "Sorry. We didn't mean to..." Lionel gives you a closer look. "Can you fight?"

"Depends who's upstairs," you say. "And what it pays."

"I had an argument with a man here. I'd been drinking, and I... I challenged him to a duel. He accepted. He's upstairs waiting to agree on the terms."

Lionel nods at the other tables. "He sent me a message saying he'd invited everyone who was here that night. They've all come."

"And you want me to fight him?"

"It's allowed here on Larkridge. My grandfather's brother sent someone in his place when he was old. I could give you six silver marks."

"To get cut up on your behalf? I was thinking t..."

"Ten. If you win. If you lose, I have to go home and explain that to my father. I won't pay you for it."

"And if I settle it without a fight?"

"Six, then. You'd still have come upstairs with me."

Ten silver is more than a soldier earns in a month. Lionel agreed before you could finish asking. What's he leaving out?

-> questions

# questions
- if !dm_mw_knows_family and !dm_mw_fore: Ask what started the argument. -> argument
- if !dm_mw_fore: Watch his friend's face as Lionel talks. [Insight DC 11] -> Pass: sister | Fail: impatient
- if !dm_mw_knows_magic: Ask how good the other man is. -> training
- Agree to stand in for Lionel. -> accept
- Tell him to find somebody else. [Closes quest] -> refuse

# argument
"I'd like to know what I'm fighting over before I go up there."

"His family," Lionel says. "I said something about his family."

His friend puts his glass down and looks at him. Lionel studies the wine in his own glass.

set dm_mw_knows_family
-> questions

# sister
? dm_mw_knows_family: You turn to the half-elf. "His family. Anybody in particular?"
? !dm_mw_knows_family: "Who did you offend?" you ask Lionel, watching his friend.

? !dm_mw_knows_family: "I said something about the man's family." Lionel's friend starts to shake his head.

? !dm_mw_knows_family: "You seem to remember it differently," you tell the half-elf.

The half-elf's neck goes red. "It was his sister."

Lionel shuts his eyes.

set dm_mw_fore
-> questions

# impatient
You watch the half-elf while Lionel goes over the price again. He catches you looking and turns away.

"Please," Lionel says. "Are you interested or not?"

- Agree to stand in for Lionel. -> accept
- Tell him to find somebody else. [Closes quest] -> refuse

# training
"Ten silver's a lot for one fight. How good is he?"

"Everard spent six years on the wall at Carrowmark," the half-elf says. "I've watched him practice in the castle yard. Hang back and he'll come at you, throwing frost the whole way. Up close it's mostly the sword. Listen for a hum, though."

"What do I do if I hear it?"

"If he hits you with that one, stay still till the humming stops. I saw a man take one step too soon. Sounded like thunder."

Lionel starts to speak. His friend leans past him.

"There's a ward, too. I saw a blade stop dead in the air in front of him. Another time a man came in full plate. Everard just laid a hand on his chest. There was a flash like lightning."

"What happened to the man in plate?"

"He was fine. He had to sit down for a while."

set dm_mw_knows_magic
-> questions

# refuse
"Find somebody else, Lionel. I'm out."

He nods and draws his chair in so you can get past.

[b][Job declined · Opportunity closed][/b]
- Start again. -> start

# accept
"I'll stand in for you. Ten if I win, six if I settle it."

"Yes. Thank you." Lionel gets up so fast his friend has to catch the table. "Fabian, stay here. Please."

set met_fabian
You follow Lionel to the stairs behind the sideboard. Linnea's waiting at the bottom with a lamp.

"You're over an hour late, Lionel." She holds out the lamp. He takes it.

The third stair creaks under his foot. So does the fifth.

=== Follow Lionel upstairs… -> upstairs

# upstairs
bg generic_parlour night
[b]◈ THE PRIVATE ROOM[/b]

Lionel sets the lamp on a round table beside a sword. Both chairs are empty. A tall man stands with his back to the fire. He has dark brown skin, close-cropped black hair and a piece missing from the top of his left ear. A woman with a thick black braid stands at the window overlooking the yard.

"This man's standing in for me," Lionel says.

The tall man looks you over. "You're paying him."

"It's allowed."

"I know it's allowed." He turns to you. "Everard Marchmont. What did he tell you this was about?"

set met_everard
? dm_mw_fore: "Your sister," you say. "That's as far as we got."
? !dm_mw_fore and dm_mw_knows_family: "Something he said about your family. He got a bit vague after that."
? !dm_mw_fore and !dm_mw_knows_family: "He said you had an argument. I got a much better account of what he'd pay me."

? !dm_mw_fore: "It was my sister he insulted." Everard looks across at the window.
? dm_mw_fore: "Then he left out what he said about her." Everard looks across at the window.

"He asked her to go riding with him three times. She turned him down three times. She was kind about it every time."

Lionel's looking down at the rug.

"The last time was here. He stood up in that room downstairs and told everybody we'd been trying to marry her off for years. Said we'd offered her to every man there and nobody would have her."

The woman at the window stands very still.

"Not a word of it was true. They laughed. I asked him to take it back. He challenged me instead."

- Confront Lionel about what he left out. -> confront
- Ask what his sister has to say. -> her_view
- Ask if Everard would still take an apology. -> apology_offer

# confront
"You left that part out, Lionel."

"I was going to tell you." He's still looking at the rug.

-> stakes

# her_view
"What does your sister have to say about all this?" you ask.

"She thinks..."

"She can hear you," says the woman at the window.

-> stakes

# apology_offer
"You wanted him to take it back. Would you still accept an apology?"

"I've asked him twice," Everard says. "I'd still take one."

-> stakes

# stakes
Everard turns to Lionel. "Stand up downstairs and tell those people you lied. Do that and I'll go home."

"And if he won't?" you ask.

"Then we fight in the yard. If you win, I'll drop it. If I win..." He waits until Lionel looks at him. "You never say my sister's name again. Here or anywhere."

"I agree. I'll... I'll wait downstairs." Lionel pulls the door shut behind him.

-> juliana

# juliana
The woman turns from the window. She's in her mid-twenties, with her brother's dark skin and straight, heavy brows. She draws her braid over one shoulder.

"I'm Juliana. Since nobody's going to introduce me."

set met_juliana
"He didn't tell me what he'd done," you say. "I'm sorry. What do you want to happen tonight?"

"She wants him to..." Everard begins.

Juliana closes her mouth. You'd like to hear how she'd finish that sentence herself.

? dm_mw_fore: [i][You knew to ask about his sister. Advantage on this check.][/i]

- Ask Everard for a minute alone with Juliana. [Persuasion DC 12] -> Pass: persuade_yes | Fail: persuade_no
- Ask Juliana for her exact words that night. [Insight DC 12] -> Pass: insight_yes | Fail: insight_no
- Tell Everard that Linnea needs him in the yard. [Deception DC 12] -> Pass: deceive_yes | Fail: deceive_no
- Leave and slip back up when Everard goes outside. [Stealth DC 12] -> Pass: sneak_yes | Fail: sneak_no
- if known_message: Ask Juliana privately if she wants him to leave. [Message] -> message

# persuade_yes
"You've told me what he said about her. I'd like to hear the rest from her. Could you give us a minute?"

Everard looks at his sister. She nods. "I'll be outside," he tells her, and closes the door behind him.

-> terms

# persuade_no
"You've told me what he said about her. Could you give us a minute alone?"

"I don't know you. You've just agreed to fight me. I'm staying."

-> short_answer

# insight_yes
You wait for him to draw breath. "Juliana, what did you say to Lionel that night? Your exact words."

"I said, 'Thank you for asking, but I haven't changed my mind.'"

Everard frowns. "I thought you said..."

"That's what I said. Would you let me talk to him on my own, please?"

"Of course." He steps out and shuts the door.

-> terms

# insight_no
"Juliana, what did you say to Lionel that night? Your exact words."

"Why?" Everard asks. "Does it matter how politely she turned him down?"

"I can answer that, Everard." Juliana turns to you.

-> short_answer

# deceive_yes
"Before I forget, Linnea wants to see you about the yard. I think she meant now."

Everard takes his sword off the table. "I'll go see what she needs."

You hear his feet on the stairs.

-> terms

# deceive_no
"Before I forget, Linnea wants to see you about the yard. I think she meant now."

"I spoke to her just before you came up." Everard folds his arms. "What did she want?"

Juliana steps between you.

-> short_answer

# sneak_yes
"I'll give you two a minute." You go downstairs and wait beside the kitchen door.

Everard comes down with his sword. As soon as his back's turned, you slip past him and climb the stairs, stepping over the third and fifth.

Juliana opens the door when you knock. "Did you forget something?"

"I came back to hear what you want."

She steps aside to let you in.

-> terms

# sneak_no
"I'll give you two a minute." You go downstairs and wait beside the kitchen door.

Everard comes down with his sword. You slip past him and step over the third stair. The fifth creaks.

"Did you need something else?"

"I wanted to hear from your sister."

He walks you back up and opens the door for you. "He has another question."

-> short_answer

# message
You whisper a few words of the spell, then send the question straight to Juliana. *Do you want him out of here?*

She looks you in the eye. "Everard, go look at the yard."

He picks up his sword and leaves. Juliana pulls the door shut.

-> terms

# terms
Juliana sits down and offers you the other chair.

"It's two sentences. 'I lied about Juliana Marchmont. I made the whole thing up.' He says that to the same people who heard him the first time. That's all I need. He doesn't have to kneel. I don't want flowers."

"And if I win that fight for him?"

"Then everybody downstairs thinks he was right."

She pulls the end of her braid tight. "If Everard wins, they'll talk about the fight. Who's going to stand up afterward and tell them it wasn't true?"

You could earn ten silver tonight and leave her worse off than she was when you walked in.

set dm_mw_terms
You open the door. "Everard?"

He comes back to the room. "How long have I got to talk to Lionel?" you ask.

-> deadline

# short_answer
"I want him to say it was a lie," Juliana says. "Everard's already told you that. I'm not going to go through it again so you can decide whether to believe me."

"Fair enough." You turn to her brother. "How long will you give me to talk to him?"

-> deadline

# deadline
"A quarter of an hour," Everard says. "Then I'll see you in the yard."

=== Go downstairs to find Lionel… -> downstairs

# downstairs
bg generic_supper_house night
[b]◈ THE PLUM & BOAR[/b]

The talk dies away as you come down the stairs. A woman asks her neighbor to pass the salt, and the conversations slowly start up again.

Fabian's sitting on the bottom step. Linnea's at the sideboard, counting glasses. Through the back window you see someone hang a lantern on the hitching rail. Everard comes down behind you with his sword and heads out through the kitchen.

Lionel's back behind the screen. You've got time for one thing before you talk to him.

- Sit down beside Fabian. -> fabian
- Watch Everard practice in the yard. [Perception DC 12] -> Pass: practice | Fail: practice_miss
- Ask Linnea what she heard that night. -> linnea
- Go straight to Lionel. -> straight

# fabian
You sit down beside Fabian. He moves over to give you room.

"I laughed," he says before you've settled. "Did they tell you that? I laughed at what he said about her."

"Did she hear you?"

"She looked right at me."

"If I can get him to stand up and take it back, stand up with him. Tell her you're sorry."

You've nearly given up waiting for an answer when he nods. "All right. I'll do it."

set dm_mw_fabian
-> ring

# practice
You take a place at the back window. By the horse trough, Everard runs through four cuts with his sword. After the fourth, he flicks his free hand at the hitching post. Frost creeps down the wood.

You watch him do it again. Every time he casts, his sword drops just far enough to leave his ribs exposed.

set dm_mw_read
[i][Everard's AC drops from 14 to 13 if you fight.][/i]
-> ring

# practice_miss
You watch from the back window as Everard practices by the trough. Four quick cuts and a flick of his free hand leave frost down one side of the hitching post.

You try to follow the point of his sword the second time through. You lose it on the third cut. He's fast.

-> ring

# linnea
You join Linnea at the sideboard. "I know you don't repeat what people say at your tables. I've already heard the story. I just want to know if it's true."

"Which part?"

"Did Lionel stand up in here and say nobody would have Juliana?"

"He did. I heard every word."

"And you're letting them fight over it?"

"They were going to use the lake steps. In the dark, with nobody there to stop them." Linnea looks past you toward the kitchen. "I told Everard he could have my yard."

-> ring

# straight
You pass Fabian without stopping and head straight for Lionel's table.

-> ring

# ring
You pull out the chair opposite Lionel and sit down. He's lined up his three glasses in a row. A heavy signet ring hangs loose on his finger.

"Is it time?" he asks.

"Nearly. You could still go out there and tell them it wasn't true."

"I can't. My father says a Wraxall doesn't go back on his word."

"It wasn't your word. You made it up."

Lionel twists the ring round his finger.

? dm_mw_terms: Juliana gave you the very words he could use.
? dm_mw_fabian: Fabian's willing to stand up with him if you can get him out of this chair.

If you fight and win, you'll earn four silver more than you would for settling it here. If you walk away, Lionel will have to face Everard himself.

-> appeal

# appeal
- if dm_mw_terms and dm_mw_fabian: Show him how little he has to say. [Persuasion DC 11] -> Pass: persuade | Fail: persuade_fail
- if dm_mw_terms and dm_mw_fabian: Remind him who has to fight if you leave. [Intimidation DC 11] -> Pass: intimidate | Fail: intimidate_fail
- if dm_mw_terms and dm_mw_fabian: Get him to face what really scares him. [Insight DC 11] -> Pass: insight | Fail: insight_fail
- if (dm_mw_terms and !dm_mw_fabian) or (!dm_mw_terms and dm_mw_fabian): Show him how little he has to say. [Persuasion DC 13] -> Pass: persuade | Fail: persuade_fail
- if (dm_mw_terms and !dm_mw_fabian) or (!dm_mw_terms and dm_mw_fabian): Remind him who has to fight if you leave. [Intimidation DC 13] -> Pass: intimidate | Fail: intimidate_fail
- if (dm_mw_terms and !dm_mw_fabian) or (!dm_mw_terms and dm_mw_fabian): Get him to face what really scares him. [Insight DC 13] -> Pass: insight | Fail: insight_fail
- if !dm_mw_terms and !dm_mw_fabian: Show him how little he has to say. [Persuasion DC 15] -> Pass: persuade | Fail: persuade_fail
- if !dm_mw_terms and !dm_mw_fabian: Remind him who has to fight if you leave. [Intimidation DC 15] -> Pass: intimidate | Fail: intimidate_fail
- if !dm_mw_terms and !dm_mw_fabian: Get him to face what really scares him. [Insight DC 15] -> Pass: insight | Fail: insight_fail
- Tell Lionel to have your ten silver ready and agree to fight. -> fight
- Refuse to fight for him and let him face Everard. -> withdraw

# persuade
? dm_mw_terms: "It's two sentences, Lionel. That's all Juliana wants. Tell them you lied and you made it up. You'll be back in your seat before it gets cold."
? !dm_mw_terms: "You stand up, you tell them you made it up, you sit down. It's over before your chair gets cold."

-> convinced

# persuade_fail
? dm_mw_terms: "It's two sentences, Lionel. That's all Juliana wants. Tell them you lied and you made it up. You'll be back in your seat before it gets cold."
? !dm_mw_terms: "You stand up, you tell them you made it up, you sit down. It's over before your chair gets cold."

"I'll still have to look them in the eye tomorrow."

-> rejected

# intimidate
"Nobody's making me go out there. If I leave, it's you and Everard with ten people watching. Think about that for a second."

Lionel looks down at his hands.

-> convinced

# intimidate_fail
"Nobody's making me go out there. If I leave, it's you and Everard with ten people watching. Think about that for a second."

"You gave me your word too."

-> rejected

# insight
"It isn't Everard you're afraid of, is it? It's going home."

Lionel looks up.

"Your father's going to hear about tonight either way. You get to pick which story he hears."

-> convinced

# insight_fail
"It isn't Everard you're afraid of, is it? It's going home. Your father hears about tonight either way. You get to pick which story he hears."

"You don't know my father."

-> rejected

# rejected
? dm_mw_fabian: "Fabian said he'd stand up with you," you tell him.

Lionel straightens the middle glass. "I'm paying you. Go do what I'm paying you for."

set dm_mw_tried
- Stand in for Lionel anyway. -> fight
- Refuse to fight for him and let him face Everard. -> withdraw

# convinced
? dm_mw_fabian: "And you won't be up there alone," you add. "Fabian told me he'd stand up with you."

Lionel takes the ring off, looks at it and slips it back on.

"Will you come out there with me?"

"I'll be right beside you."

? dm_mw_fabian: You wave Fabian over from the stairs. He takes one look at Lionel and nods.

-> apology

# apology
You step out from behind the screen with Lionel. Every fork in the room goes down. Juliana's in the kitchen doorway with Everard behind her.

Lionel looks at her, then at you, then at a spot on the wall a foot above everybody's head.

"I said something. In here. About..."

"They can't hear you," Juliana says.

His face goes dark red. This time his voice carries to the back wall.

"I said something about Juliana Marchmont, and it was a lie. She turned me down. I was drunk, and I made it up. All of it."

Nobody laughs.

? dm_mw_fabian: Fabian steps out from beside the screen. "I laughed at what he said. I'm sorry, Juliana. I shouldn't have."

"Thank you." Juliana looks from one table to the next. "You all heard him. Tell people that part, too."

Everard comes past her and holds out his hand. It takes Lionel a moment to shake it.

"We're finished," Everard tells him.

=== Walk Lionel to the front door… -> six

# six
Lionel counts six silver marks into your hand. His fingers are still shaking.

"My father's going to hear about this by breakfast."

"Then go home and tell him first."

He goes. Fabian hurries after him with both their hats.

When you turn round, Juliana's sitting at your table in the middle of all ten guests. She's asking Linnea if there's any pike left. Everard waits by the kitchen door.

set dm_mw_ending = apology
[b][An Apology · +6 Silver Marks · Heroic Inspiration · Counts toward leveling up][/b]

- Stop at your table to say good night to Juliana. -> goodbye
- Give Everard a nod on your way out. -> nod
- Leave them to their supper. -> go

# goodbye
You stop beside her chair. "Good night, Juliana."

"You were supposed to fight for him." She looks up at you. "I'm glad you didn't."

You wish her a good supper and head out into the street.

-> return_apology

# nod
You catch Everard's eye and give him a nod. He returns it before you step outside.

-> return_apology

# go
You leave quietly. Behind you, Linnea calls an order for pike through to the kitchen.

-> return_apology

# return_apology
=== Visit the Plum & Boar again at least three days later… -> toast

# toast
bg generic_supper_house night
[b]◈ THE PLUM & BOAR[/b]

Juliana's at the window table with two friends. When she sees you, she lifts her glass to you, then goes back to what she was saying.

- Start again. -> start

# fight
? dm_mw_tried: "I tried to save you four silver. Have all ten ready." You push your chair back.
? !dm_mw_tried: "Get my ten silver ready, Lionel. I'll fight him." You push your chair back.

"You'll have it if you win." Lionel calls Fabian over and hands him a purse. "Count it for me, would you?"

=== Go through the kitchen to the yard… -> yard

# withdraw
? dm_mw_tried: "You had your chance. I'm not fighting him for you."
? !dm_mw_tried: "I didn't know what you'd done when I agreed to this. I'm not fighting him for you."

Lionel stares at you. "Then I'll have to..."

"You'll have to do it yourself."

He reaches behind the screen and pulls out a sword in a leather scabbard. Fabian comes over to help him buckle it on.

set dm_mw_withdrew
=== Follow them out to the yard… -> yard

# yard
bg generic_town_stable night
[b]◈ THE YARD BEHIND THE PLUM & BOAR[/b]

? dm_mw_withdrew: You could leave. Instead you take a place by the wall beside Fabian. Lionel stands opposite Everard with his sword drawn, holding it as if somebody's asked him to look after it.
? !dm_mw_withdrew and dm_mw_tried: You gave Lionel a chance to settle this indoors. Now he's standing by the wall beside Fabian, and you're facing Everard.
? !dm_mw_withdrew and !dm_mw_tried: You take your place across from Everard. By the wall, Fabian's still counting out Lionel's silver.

The ten guests file out through the kitchen and line up along the wall. One man has brought his wine. Juliana comes out last. Everard looks at her.

"It's about me," she tells him. "I'm going to watch."

? weather = rain: Rain pours off the long stable roof. Linnea waves everyone underneath it, well back from the dripping eaves.
? weather = snow: Snow has covered most of the cobbles. Linnea moves everyone under the long stable roof where the ground's still clear.
? weather = sleet: Sleet rattles on the stable roof. Linnea calls everyone under it and points out the dry ground between the posts.
? weather = blizzard: Snow blows through the gap under the alley gate. Linnea moves everyone well under the stable roof, out of the wind.
? weather = storm: The wind sends the lanterns swinging. Linnea has them hung under the stable roof and brings everybody in out of the storm.
? weather = fog: Fog hangs over the alley gate. Between the lanterns at the trough and the hitching rail you can see every crack in the cobbles.
? weather != rain and weather != snow and weather != sleet and weather != storm and weather != blizzard and weather != fog: There's a lantern on the hitching rail and another by the horse trough. The yard smells of straw and roasting meat.

? weather = rain or weather = snow or weather = sleet or weather = storm or weather = blizzard: "You two sure you still want to do this?" Linnea asks.

? (weather = rain or weather = snow or weather = sleet or weather = storm or weather = blizzard) and dm_mw_withdrew: Everard nods. Lionel swallows. "Yes."
? (weather = rain or weather = snow or weather = sleet or weather = storm or weather = blizzard) and !dm_mw_withdrew: You and Everard both nod.

? dm_mw_withdrew: Linnea steps between Lionel and Everard.
? !dm_mw_withdrew: Linnea steps between you and Everard.

"It's my yard, so it's my rule. When I say stop, you stop. A scratch isn't enough. I'll call it when one of you is hurt badly enough that the next hit could kill him. Swords, bows, spells, it's all the same to me. Nothing goes near my guests."

=== if dm_mw_withdrew: Watch Lionel face Everard… -> walked
-> duel

# duel
Everard gives you a small, serious nod. "You can still go home."

"So can you."

He draws with his right hand and leaves his left free. Frost creeps up the blade from the hilt.

? dm_mw_knows_magic: Fabian warned you about that hand. Up close, you'll have to listen for the hum of the sword.
? dm_mw_read: You know where he'll leave himself open the next time he casts.

? dm_mw_read: *(Everard Marchmont · Spell Knight · 30 HP · AC 13 after watching him practice. You start at 3, Everard at 6. No allies, terrain or escape. A loss leaves you at half your entry HP, rounded down.)*
? !dm_mw_read: *(Everard Marchmont · Spell Knight · 30 HP · AC 14. You start at 3, Everard at 6. No allies, terrain or escape. A loss leaves you at half your entry HP, rounded down.)*

=== Duel Everard until Linnea calls a halt… -> Win: won | Lose: lost

# won
"Stop!"

You break off at Linnea's call.

? weather = rain or weather = snow or weather = sleet or weather = storm or weather = blizzard: A minute later Everard's sitting under the stable roof with his back against a post. The cloth pressed to his wound is already red.
? weather != rain and weather != snow and weather != sleet and weather != storm and weather != blizzard: A minute later Everard's sitting on the edge of the trough. The cloth pressed to his wound is already red.

"That's it, then," he tells Lionel. "I said I'd drop it. I'm dropping it."

Lionel's grinning. He presses ten silver marks into your hand before you've got your breath back.

set dm_mw_duel = won
-> testimony

# lost
"Stop!"

Linnea's palm is flat against your chest, holding you up. Everard's already stepped back and lowered his sword. You can feel blood running down inside your clothes.

"You're good," he tells you. "You picked the wrong man to stand up for."

You look round for Lionel. There's a gap by the wall where he was.

"He's gone," Fabian says. "He promised Everard he'd never say her name again. Then he told me to tell you..." His neck goes red.

"Let me guess. I lost, so he's not paying."

"I'm sorry. That's what he said."

set dm_mw_duel = lost
-> testimony

# walked
You lean forward to see past the man with the wine.

Everard knocks Lionel's sword aside, cuts him once across the arm and steps back before Linnea can say a word. Lionel sits down on the cobbles and stares at his sleeve.

"You don't say her name again," Everard tells him.

Lionel looks up. "No. I won't."

set dm_mw_duel = walked
-> testimony

# testimony
set dm_mw_ending = first_blood
Somebody starts doing up his cloak. "Decent fight," he says.

"Is that it?"

Juliana steps into the lantern light. "I've stood here and watched all of this. And not one person has said it wasn't true."

? dm_mw_duel = won: Lionel's grin fades.
? dm_mw_duel = lost: Fabian looks down at his feet.
? dm_mw_duel = walked: Lionel's still on the ground, clutching his arm.

She turns to the ten guests. "It wasn't true. He asked me to go riding, I said no, and he made up the rest. That's all anybody had to say. I could've said it myself the same night. I was waiting for one of you."

"Juliana," Everard begins.

"I asked you to get him to say it. I never asked you to fight."

? dm_mw_duel = won: She looks at the money in your hand. "Was it worth what he paid you?"

- if dm_mw_duel = won: Tell her it wasn't worth it. -> regret
- if dm_mw_duel = won: Stand by what you earned. -> price
- if dm_mw_duel = won: Apologize for fighting on Lionel's behalf. -> sorry

? dm_mw_duel = lost: She comes over to you. "He didn't even pay you, did he?"

? dm_mw_duel = lost: "He left it to Fabian to tell me."

? dm_mw_duel = lost: "Here. I brought this for my brother." She hands you a clean cloth. You press it to the wound.
? dm_mw_duel = walked: When she reaches you, she stops. "You found out what it was about, and you stopped. He could've done that."

-> aftermath

# regret
"No," you say. "It wasn't."

-> goodnight

# price
"Ten silver's ten silver," you say. "I took the job for the money."

-> goodnight

# sorry
"I'm sorry, Juliana. I knew what he'd done by the time I went out there."

-> goodnight

# goodnight
She listens until you've finished. "Good night, then."

-> aftermath

# aftermath
Juliana lets herself out through the alley gate.

? dm_mw_duel = won: Everard gets to his feet, still pressing the cloth to his wound, and follows her. She doesn't slow down for him.
? dm_mw_duel != won: Everard goes after her. She doesn't slow down for him.

? dm_mw_duel = won: Lionel heads back inside with Linnea. Fabian heads down the alley alone.
? dm_mw_duel = lost: Linnea helps you back inside. Through the kitchen window you see Fabian leaving on his own.
? dm_mw_duel = walked: Linnea gets Lionel to his feet and takes him inside to see to his arm. Fabian heads down the alley alone.

? dm_mw_duel = won: [b][First Blood · +10 Silver Marks · Counts toward leveling up][/b]
? dm_mw_duel = lost: [b][First Blood · No pay · Half your starting HP · No leveling credit][/b]
? dm_mw_duel = walked: [b][First Blood · No pay or leveling credit][/b]

=== Visit the Plum & Boar again at least three days later… -> empty

# empty
bg generic_supper_house night
[b]◈ THE PLUM & BOAR[/b]

The table behind the screen is empty. Linnea catches you looking at it.

"Lionel hasn't been back," she says. "And I'm certainly not saving him a seat."

- Start again. -> start
```
