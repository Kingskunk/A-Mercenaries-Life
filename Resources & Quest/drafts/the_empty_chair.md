# The Empty Chair: playable draft

Step 4 of `prompts/quest_design_prompt.md`. Outline: `quests/the_empty_chair.md`. Board: `boards/the_empty_chair.json`. Built on 2026-12-24 from this text: the live scene is `dunmow/oatcroft/the_empty_chair.txt`.

## How to play it

- Pick a season and weather on the first page. The dinner, the walk and the free time before dessert change with them.
- When a roll comes up, pick which way it goes.
- `*( … )*` lines are notes for the build. The player never sees them.

## Stand-ins and real checks

- `current_season` and `weather` are real. In the build, "Rain" stands for any wet weather and "Storm" for `weather_severity >= 3`.
- The hook plays at `time_period` Midday or Afternoon, once `met_honora` is on, and never in winter.
- `oc_ec_tried` and `oc_ec_tried_two` stand for one counter, `oc_ec_breaks`. `oc_ec_doubt` is a number in the build. Here it is on or off, and the second failure goes straight to `caught`.
- The spell buttons show for everybody here. In the build each one needs the spell.
- The reading roll is DC 14 on the button. The note above it says what moves it.
- `oc_ec_fined` is read a week later. The return dinner leaves it out on purpose, because Lady Constance never hears about it.

```play
let name = Rowan
let known_names = Honora, Lisle
let ending_ignores = oc_ec_prep, oc_ec_tried, oc_ec_tried_two, oc_ec_did_study, oc_ec_did_jess, oc_ec_did_harcourt, oc_ec_did_lady, oc_ec_told_debt, oc_ec_told_roof, oc_ec_doubt, oc_ec_oak_bad, oc_ec_grab_bad, oc_ec_charmed, oc_ec_peregrine_warned, oc_ec_jessamy_warned, oc_ec_asked_pay, oc_ec_knows_paper, felix_drury_named, oc_ec_fined

# start
[b]THE EMPTY CHAIR · PLAY DRAFT[/b]

Pick a season and the weather. Everything else is decided on the way.

- Autumn, and a clear evening. -> s_autumn
- Summer, and it's raining. -> s_summer
- Spring, and a storm. -> s_spring

# s_autumn
set current_season = Autumn
set weather = Clear
-> hook

# s_summer
set current_season = Summer
set weather = Rain
-> hook

# s_spring
set current_season = Spring
set weather = Storm
-> hook

# hook
[b]◈ THE BLUE HERON[/b]

Honora Lisle is standing at the foot of the stairs with a man you haven't seen before. He's close to sixty, a thin man in a plain dark coat, with light brown skin and a long, mournful face, and he's turning his hat round and round in his hands. He's trying to talk quietly. The stone floor carries every word to you anyway.

"I laid the table for fourteen, Mistress Lisle. Now one of them's sent a note to say that he isn't coming, and that leaves thirteen." The hat goes round again. "I need one more man. All he has to do is sit down and eat."

"Couldn't you use one of the footmen, Wilmot?"

"She'd know his voice."

"Then I'm sorry for your trouble," says Honora. "But I won't ask a guest of mine to sit at a lady's table under another man's name."

"No," he says. "No, of course." He stays where he is, looking at the floor.

- "What's for dinner?" -> hook_dinner
- "I could be somebody else for an evening. What does it pay?" -> hook_pay
- Leave them to it. -> hook_leave

# hook_leave
You leave them to it. After a while Wilmot puts his hat on and goes out, walking fast.

*(The hook stays in the big room until Dusk that day, and then the quest closes.)*

- [Draft only] Go back and speak up after all. -> hook
- [Draft only] Let the day go by. -> closed

# hook_dinner
"What's for dinner?" you ask.

They both turn round.

? current_season = Autumn: "Roast boar," says Wilmot. "With pears."

? current_season = Summer: "Cold trout," says Wilmot. "With cucumber."

? current_season = Spring: "Perch," says Wilmot. "In butter."

"Then you can stop looking. I've been sitting down and eating for years."

-> hook_meet

# hook_pay
set oc_ec_asked_pay
"I could be somebody else for an evening," you say. "What does it pay?"

They both turn round.

"Five silver marks," says Wilmot. "And the dinner."

"That's most of a week's wages, just for eating."

"I've already been to six houses, sir."

-> hook_meet

# hook_meet
set met_wilmot
set met_constance_amory
Honora looks from him to you, and she doesn't look happy about it. "This is ${name}," she tells him. "What he does with his evening is up to him. ${name}, this is Wilmot. He is steward to Lady Constance Amory, at the fourth house along."

Wilmot gives you a small bow. "It'd only be the one evening, sir."

-> ask

# ask
- once: "What's wrong with thirteen?" -> ask_thirteen
- once: "Why can't I go as myself?" -> ask_name
- once if !oc_ec_asked_pay: "What does it pay?" -> ask_pay
- "I'll do it." -> accept
- "Let me think about it." -> think
- "Sorry. You'll have to find somebody else." -> refuse

# ask_thirteen
"What's wrong with thirteen?" you ask. "There'd be more for everybody."

Wilmot's face stays just as it was. "There were thirteen at the table the night her husband died, sir. He took a boat out after dinner, the way he often did. They found it the next morning on the far shore, with nobody in it."

You wish that you'd asked it differently. "How long ago was that?"

"Nineteen years. She's never sat down with thirteen since. Last summer somebody was taken ill on the day, and she sent the rest of them home after the soup."

"I'm sorry," you say. "I think I'd count the chairs, too."

-> ask

# ask_name
"Why can't I go as myself?" you ask. "I'm much better at that."

"I read her the guest list this morning, sir, and she remembers every name. If there's a new one at the table, she'll know that somebody stayed away." Wilmot lowers his voice. "She'd mind that as much as the empty chair."

-> ask

# ask_pay
set oc_ec_asked_pay
"What does it pay?" you ask. "Apart from the dinner."

"Five silver marks, sir."

"That's a lot of money for a man to eat his dinner."

"I've already been to six houses," says Wilmot.

-> ask

# think
"Let me think about it," you say.

"Of course, sir. We sit down at dusk." Wilmot looks at the window to see how much of the day is left.

*(The offer stays open here until Dusk. Then the quest closes.)*

- "All right, I've thought about it. I'll do it." -> accept
- "Sorry. You'll have to find somebody else." -> refuse

# refuse
"Sorry," you say. "You'll have to find somebody else."

"I'll try next door," says Wilmot. He thanks you for your time, and he thanks Honora, and then he hurries out.

*(The quest closes for good.)*

- Start again. -> start

# closed
Dusk comes, and Wilmot doesn't come back.

*(The quest closes for good.)*

- Start again. -> start

# accept
"I'll do it," you say. "But if there's a second helping going, I want it."

Wilmot shuts his eyes for a moment. "Thank you, sir. You can have mine."

"I can't approve of this," says Honora. "But when I had to sell the pictures, Lady Constance came to call on me that same week. Nobody else on the row did. Please be kind to her."

"I'll be on my best behavior," you tell her.

"Thank you," says Honora. She seems to believe you.

=== Walk along the lakefront with Wilmot…

[b]◈ THE LAKEFRONT[/b]

? weather = Clear: The light is going, and the lake has turned the color of copper.

? current_season = Autumn: Half the villas are already shuttered for the year, and there are trunks piled on the steps of the others.

? weather = Rain: Rain hisses down on the lake and runs off the villa roofs. Wilmot walks fast, with his collar turned up.

? weather = Storm: The wind is throwing the lake halfway up the lawns. Wilmot holds his hat on with both hands, and he has to shout.

"You're Felix Drury, of Dunmow," he tells you. "You buy timber, and you're a friend of Master Peregrine's. That's her nephew, Peregrine Amory. He put you on the list himself."

"Won't he notice that I'm not his friend?"

"I'll have a quiet word with him before the soup, sir. He'll understand. He's a kind young man."

"What else do I know about Felix Drury?"

"That's all I've got. I've never set eyes on him."

"I'll be mysterious, then."

"Lady Harcourt will be sitting across from you," says Wilmot. "She has the house next door, and she asks a lot of questions." He stops with his hand on a gate. "And when my lady holds out her hand, please take it. Don't wait for her to find yours."

"To find it?"

"Just take it, sir. Please."

-> walk_end

# walk_end
set met_peregrine_amory
set met_rosalind_harcourt
set felix_drury_named
=== Go up the back stairs…

[b]◈ THE AMORY VILLA[/b]

There's a jug of hot water waiting in a small room over the kitchen, and a clean shirt, and a dark green coat that was made for a bigger man. By the time you've washed and dressed, you look like somebody who might own a tree.

*(Washed: hygiene Clean. The clock is at Dusk. The coat is only lent, and changes nothing he owns. Weapons are left in the hall.)*

Wilmot takes a folded note out of his waistcoat. "This came late in the morning. I thought you should see it before you sit in his chair."

[i]"I've thought better of it. Please don't ask me why, and please burn this. F. Drury"[/i]

"That's a strange way to turn down a free dinner," you say. "And you haven't burned it."

"No, sir. It worried me." He puts it back in his waistcoat. "They'll be sitting down soon. Is there anything you'd like to know first?"

- "What does a man who buys timber talk about?" -> prep_timber
- "Tell me about Lady Constance." -> prep_lady
- "Show me round on the way down. I like to know where the doors are." -> prep_rooms

# prep_timber
set oc_ec_prep = timber
"What does a man who buys timber talk about?" you ask.

"My brother used to cut it, sir, over by Caldby. He said the buyers always complained. The trees were too young, or too wet, or too far from the road." Wilmot thinks back. "They'd look at the trunk and shake their heads, and then they'd buy the lot."

"So I should look disappointed."

"Very disappointed, sir."

-> prep_done

# prep_lady
set oc_ec_prep = lady
"Tell me about Lady Constance," you say. "What does she like?"

"Music, sir. She sang in all the great houses of the Vale when she was twenty, and people still talk about it. She likes people who speak up, and she can't bear to be helped." He folds your towel. "If she takes to your voice, she'll want to talk to you after the plates go out. She won't send for you. You'd have to go over."

"You're fond of her."

"I've been here for twenty-six years," says Wilmot. He goes on folding the towel, though there isn't much left of it to fold. "I'm glad there'll be somebody at the table tonight who doesn't know any of them."

-> prep_done

# prep_rooms
set oc_ec_prep = rooms
"Show me round on the way down," you say. "I like to know where the doors are."

He takes you down by the passage behind the dining room. The kitchen is at the far end of it, and there's a study halfway along.

"Nobody uses the study now, apart from Master Peregrine," he says. He opens the door to show you, and it squeals. He tries it again, lifting it a little by the handle, and this time it opens without a sound. "I've been meaning to see to that."

-> prep_done

# prep_done
=== Go down to dinner…

[b]◈ THE DINING ROOM[/b]

The table runs the whole length of the room, with fourteen chairs and more candles than you can count. Behind it, tall glass doors look out on a terrace and the lake.

? weather = Rain: Rain is running down the glass.

? weather = Storm: The wind is rattling every pane in them.

A small, very upright old woman is waiting at the head of the table. Her white hair is pinned up with combs. Her eyes are grey and clouded, and they settle on a spot just beside your left ear.

"Master Drury, my lady," says Wilmot. His voice cracks on the name.

She holds out her hand, into the empty air next to you. You take it.

"Good evening, Lady Constance," you say. "I've been looking forward to this all afternoon."

"Have you? Peregrine's friends don't usually say so." She holds on to your hand and tilts her head, listening. "You sound like trouble, Master Drury."

- "Only before dinner. I'm very good afterward." -> table_trouble
- "You have a beautiful house." -> table_house

# table_trouble
"Only before dinner," you say. "I'm very good afterward."

"We'll see," says Lady Constance, and she lets go of your hand. She looks pleased.

-> table_magic

# table_house
"You have a beautiful house," you say.

"I was born in it. My brother and I used to slide down the stairs on a tray." She lets go of your hand. "He broke his arm. I didn't."

-> table_magic

# table_magic
She turns her wrist over, as if she were smoothing a cloth. All the way down the table, every candle stands up straight and stops flickering. The other guests go on talking.

Then she points down the room, and her lips move. At the far end, a servant who can't possibly have heard her nods and goes to fetch the wine.

*(Control Flames, and then Message.)*

-> friend

# friend
Your chair is halfway down the table. Wilmot draws it out for you and looks at the door. The place on Lady Constance's right is still empty.

"He isn't down yet, sir," he whispers. "I haven't been able to tell him."

Across the table, a lady of sixty or so is looking you over. She has dark brown skin, a heavy silver braid and a ring on nearly every finger. Wilmot said that Lady Harcourt would be sitting there, so this must be her.

The soup is already coming round when a man of about thirty hurries in. He has fair skin, sandy hair and a round, friendly face. "Sorry, Aunt. Sorry, everybody." He kisses Lady Constance on the cheek. Then he looks down the table and sees who's sitting in your chair.

"Drury!" he says. "Good to see you again!"

Behind you, Wilmot drops the ladle in the soup.

You've never met this man in your life. He's coming round the table to shake your hand.

- "Peregrine! You haven't changed a bit." -> friend_changed
- "It's been too long. Remind me, where was it?" -> friend_where
- Shake his hand and let him do the talking. -> friend_quiet

# friend_changed
"Peregrine!" you say. "You haven't changed a bit."

"Nor have you!" he says. He laughs before he's finished saying it.

-> friend_done

# friend_where
"It's been too long," you say. "Remind me, where was it?"

"Oh, you know. That dinner." He laughs a little too soon. "In Dunmow."

"That was a good dinner."

"Wasn't it?" says Peregrine.

-> friend_done

# friend_quiet
You shake his hand. It's damp.

"You look well," he says. "Doesn't he look well, Aunt? How's the timber? Good, I hope. Good." He laughs, and pats you on the arm.

-> friend_done

# friend_done
He goes back up the table to his place. So he's never met Felix Drury either, and he's just lied about it in front of his aunt.

Peregrine points at the candle by his plate, showing off for the young woman beside him. The flame jumps a foot high and singes the flowers. Lady Constance turns her wrist, and it shrinks back down.

"You never did practice," she says.

"No, Aunt," says Peregrine fondly.

- Try the soup. -> friend_soup
- Have a look at the woman on your left. -> friend_look

# friend_soup
It's leek, with a lot of cream in it, and you've finished the bowl before Wilmot has stopped shaking.

-> purse

# friend_look
She knows that you're looking. She finishes her spoonful first, and then she turns her head and gives you a small, polite smile.

-> purse

# purse
set met_jessamy_lorimer
The woman on your left has hardly said a word. She looks about forty, with brown skin, green eyes, black hair cut level with her jaw, and the slightly pointed ears of a half-elf. She waits until the people around you are all talking.

"Master Drury," she says quietly. "I'm Jessamy Lorimer. It's good to meet you after all those letters."

"Your letters didn't do you justice," you say.

"They weren't meant to." Something drops into your lap under the table. It's a small leather purse. "Three gold crowns, as we agreed. There's a paper to sign after dessert. I sign it first, and you sign it second. Write your whole name, and write it clearly." She breaks a piece of bread in half. "Last year I had one thrown out in Dunmow. The witness had signed for his brother. One false name, and the whole paper was worthless."

Three gold crowns is a month's wages for a laborer.

"That's a lot of money for a signature," you say.

"It's for a man who signs his name and goes home," says Jessamy.

- Put the purse away. -> purse_take
- Pass it back to her. "Pay me when it's done." -> purse_leave

# purse_take
set oc_ec_purse = taken
You put the purse away. She eats her bread, and for the next few minutes she seems to forget that you're there.

-> oak

# purse_leave
set oc_ec_purse = left
"Pay me when it's done," you say, and you pass it back under the table.

"Most people want it first." She puts it away. "As you like."

-> oak

# oak
? current_season = Autumn: The soup goes out, and the boar comes in on a dish that takes two men to carry.

? current_season = Summer: The soup goes out, and the trout comes in, laid out on a long silver dish.

? current_season = Spring: The soup goes out, and the perch comes in, still hissing in its butter.

You've just picked up your fork when a man with a big grey beard leans across the table to you.

"Peregrine says that you buy timber, Drury. I've got sixty oaks behind my house, and my wife wants me to sell them. What would you give me for them?"

People stop talking to listen. Next to you, Jessamy puts down her fork.

*(One roll. Advantage with `oc_ec_prep` = timber.)*

- Look disappointed, and talk him down. [Deception DC 12] -> pass: oak_price | fail: oak_fail
- Ask him about the trees. [Nature DC 12] -> pass: oak_trees | fail: oak_fail
- Tell him about the last man who sold you sixty oaks. [Performance DC 12] -> pass: oak_story | fail: oak_fail

# oak_price
"Sixty," you say, and you sigh. "How far are they from the road?"

"Half a mile."

"Uphill?"

"Well, yes," he says. "A bit."

"Then I'd have to build you a road before I could cut one down." You shake your head. "I couldn't give you half of what they're worth, and you'd be right to say no. Tell your wife that I tried."

"I'll tell her exactly that," says the man with the beard. He looks delighted.

-> break

# oak_trees
"How old are they?" you ask.

"My great-grandfather planted them."

"Have any of them got dead branches at the top?"

He has to think about it. "Four or five."

"Then those ones are dying. Sell them now, before they go hollow, and leave the rest for your grandchildren. They'll be worth twice as much."

"Nobody's ever told me that," says the man with the beard. He turns to the woman beside him and tells her all of it again.

-> break

# oak_story
You tell him about the last man who sold you sixty oaks. They were beautiful trees. You'd been cutting for two days when his neighbor came out in his nightshirt and asked what you were doing in his wood.

By the time you get to the neighbor's dog, half the table is laughing, and the man with the beard has forgotten that he asked you anything.

-> break

# oak_fail
set oc_ec_doubt
set oc_ec_oak_bad
You're doing quite well until you say something about the leaves.

"The leaves?" says the man with the beard. "What have the leaves got to do with it?"

"It's how we do it in Dunmow," you say.

"I live in Dunmow," says the woman beside him.

Somebody coughs. The man with the beard goes back to his dinner. Jessamy looks at you for longer than you'd like.

*(Doubt is 1.)*

-> break

# break
=== Finish your dinner…

When the plates are empty, Lady Constance stands up, with her fingertips on the edge of the table, and everybody gets up with her.

"Go and stretch your legs," she tells them. "Wilmot wants to lay the table again, and I'll ring for dessert."

? weather = Clear: Somebody opens the glass doors, and half the guests go out on the terrace to look at the lake.

? weather != Clear: The guests wander off in twos and threes, some to the hall, and some to look at the weather through the glass.

Peregrine picks up a flat leather folder from beside his chair and sets off down the passage with it. Jessamy watches him go. Then she takes her glass over to the window, by herself.

There's a paper to sign after dessert. You'd like to know what it says before you put a name to it.

*(He has time for two of the four. With `oc_ec_prep` = lady, Lady Constance doesn't count.)*

-> break_menu

# break_menu
? oc_ec_tried and !oc_ec_tried_two: You've still got a few minutes before dessert.

? oc_ec_tried_two: The servants are bringing in the dessert plates.

- if !oc_ec_tried and !oc_ec_did_study: Go after the folder. -> study_a
- if oc_ec_tried and !oc_ec_tried_two and !oc_ec_did_study: Go after the folder. -> study_b
- if !oc_ec_tried and !oc_ec_did_jess: Join Jessamy at the window. -> jess_a
- if oc_ec_tried and !oc_ec_tried_two and !oc_ec_did_jess: Join Jessamy at the window. -> jess_b
- if !oc_ec_tried and !oc_ec_did_harcourt: Talk to Lady Harcourt. -> harcourt_a
- if oc_ec_tried and !oc_ec_tried_two and !oc_ec_did_harcourt: Talk to Lady Harcourt. -> harcourt_b
- if oc_ec_prep = lady and !oc_ec_did_lady: Go over and talk to Lady Constance. -> lady
- if oc_ec_prep != lady and !oc_ec_tried and !oc_ec_did_lady: Go over and talk to Lady Constance. -> lady_a
- if oc_ec_prep != lady and oc_ec_tried and !oc_ec_tried_two and !oc_ec_did_lady: Go over and talk to Lady Constance. -> lady_b
- Go back to your chair and wait for dessert. -> pen

# study_a
set oc_ec_tried
-> study

# study_b
set oc_ec_tried_two
-> study

# study
set oc_ec_did_study
? !oc_ec_tried_two: Peregrine is still in the passage. He's stopped to talk to a footman, with the folder under his arm. The study is behind him, halfway along, and the servants are going past it to the kitchen with the dirty plates.

? oc_ec_tried_two: Peregrine is on his way back, and he hasn't got the folder with him. He's left it in the study, halfway along the passage. The servants are going past the door to the kitchen with the dirty plates.

*(DC 13. Advantage with `oc_ec_prep` = rooms.)*

- if !oc_ec_tried_two: Bump into him, and come away with the folder. [Sleight of Hand DC 13] -> pass: study_lift | fail: study_fail_lift
- Pick up some plates and follow the servants down the passage. [Stealth DC 13] -> pass: study_plates | fail: study_fail
- Go round by the terrace and climb in at the study window. [Athletics DC 13] -> pass: study_window | fail: study_fail_window
- [Mage Hand] Wait until he's put it down, and bring it out to you. -> study_hand
- [Unseen Servant] Wait until he's put it down, and send your servant for it. -> study_servant
- [Minor Illusion] Make a tray of glasses fall over in the kitchen. -> study_crash

# study_lift
You walk straight into him. You're very sorry about it. You brush down his sleeve and tell him that he looks tired, and when he goes on his way, he's holding a folded napkin under his arm.

You've got about a minute before he notices. You step behind the hall curtain and open the folder.

-> study_words

# study_plates
Nobody looks at a man with dirty plates. You follow the others down the passage. When you get to the study, you step inside, put your stack down on the floor, and shut the door behind you.

The folder is lying on the desk.

-> study_words

# study_window
? weather = Clear: You stroll along the terrace as if you wanted a better view, and then you pull yourself up over the sill.

? weather != Clear: The terrace is streaming with water, and your sleeves are soaked by the time you've pulled yourself up over the sill. You wipe your hands on the curtain before you touch anything.

The folder is lying on the desk.

-> study_words

# study_hand
You wait until the passage is empty and push the study door open a crack. A pale hand slides in through the gap, picks up the folder from the desk, and floats back to you with it.

-> study_words

# study_servant
You whisper to the empty air beside you. The study door swings open, and a moment later the folder comes out through it at about waist height and stops in front of you.

*(Takes a spell slot, unless it's cast as a ritual before dinner.)*

-> study_words

# study_crash
A tray of glasses falls over in the kitchen, or it sounds like one. Everybody in the passage runs to see how bad it is. You walk into the study while they're looking for the pieces.

The folder is lying on the desk.

-> study_words

# study_words
set oc_ec_knows_paper
There's one sheet of paper inside it.

[i]"I, Constance Amory, give my house at Oatcroft, and everything in it, to my nephew Peregrine Amory, from today. This has been read to me, and I understand it. Signed in front of two witnesses, who are not my family or my servants, and who give their true names."[/i]

So that's what the three gold crowns are for.

? oc_ec_told_roof: You read it a second time. There isn't a word in it about a roof.

You put the paper back the way you found it, and the folder back where he'll expect it to be. You're among the other guests again before anybody has missed you.

-> break_menu

# study_fail
You hear footsteps before you've got your hands on the folder. You take a sudden interest in a painting of a cow, and nod to the footman who comes in, and he stands there politely until you've gone.

-> study_back

# study_fail_lift
You walk straight into him, but he's holding on to that folder much harder than you thought.

"Steady on, Drury!" he says. He laughs, and moves it to his other arm. Then he goes into the study with it, and you hear the key turn.

-> study_back

# study_fail_window
You're hanging from the sill by your elbows when a footman looks out and asks if he can help you with anything, sir. You tell him that you've dropped a button. He comes outside and helps you look for it.

-> study_back

# study_back
When you get back, some of the guests have sat down again. Wilmot is sitting in your chair with his hands on his knees. He jumps up as soon as he sees you.

"She asked me if everybody was here, sir," he whispers. "I said yes."

Across the table, Lady Harcourt has seen the whole thing.

*(Doubt goes up by 1. At 2 he's found out.)*

- if !oc_ec_doubt: "I'll take it from here." -> fail_one
- if !oc_ec_doubt: Give Lady Harcourt your best smile. -> fail_one
- if oc_ec_doubt: "I'll take it from here." -> caught
- if oc_ec_doubt: Give Lady Harcourt your best smile. -> caught

# fail_one
set oc_ec_doubt
The talk picks up again all around you, and nobody comes over.

-> break_menu

# jess_a
set oc_ec_tried
-> jess

# jess_b
set oc_ec_tried_two
-> jess

# jess
set oc_ec_did_jess
Jessamy is watching the room in the reflection on the window. She moves her glass along the sill to make space for yours.

"You're doing well," she says. "He told me that you were quiet."

"I'm saving it up," you say.

*(DC 13.)*

- "You can speak freely. Peregrine's told me everything." [Deception DC 13] -> pass: jess_bluff | fail: jess_fail
- "I think three gold crowns is too low." [Persuasion DC 13] -> pass: jess_price | fail: jess_fail
- Chat with her, and notice what she won't talk about. [Insight DC 13] -> pass: jess_chat | fail: jess_fail
- [Charm Person] Smile at her, and cast it. -> pass: jess_charm | fail: jess_fail

# jess_bluff
"You can speak freely," you say. "Peregrine's told me everything."

"Has he?" She looks across the room at him. He's laughing at something, with his hand on his aunt's shoulder. "Then he's a bigger fool than I thought. Did he tell you about the buyers?"

"Only that you had some."

"They're a family from Langston. She gives him the house tonight, and he sells it to them tomorrow. I'd like it if you didn't mention it to anybody."

"I won't say a word to them," you say.

-> jess_knows

# jess_price
"I think three gold crowns is too low," you say. "You need this paper signed tonight, and I'm the only one here who can do it."

"Three is what we agreed."

"That was before I saw how worried Peregrine is."

"I can find another witness, Master Drury. I can't find another buyer for a house like this one, and mine won't wait." She stops. She's just told you more than she meant to. "Three," she says.

"Three's fine," you tell her.

-> jess_knows

# jess_chat
You talk to her about the lake, and the wine, and what people pay for a room in Dunmow. She's good company, and she has an opinion about all of it.

"Lady Constance must love this house," you say.

"She had a long time here," says Jessamy.

She hears it as soon as she's said it. She picks up her glass. "A family from Langston has asked about the place," she says. "For one day. That's all."

It isn't all. She's already talking about Lady Constance as if she'd moved out.

-> jess_knows

# jess_charm
set oc_ec_charmed
She looks at you, and her shoulders come down, and she smiles as if she's known you for years.

*(Charm Person: a spell slot, and Jessamy makes a Wisdom save. When it wears off, she knows.)*

"I'll be glad when this one's over," she says. "I don't like the ones with old ladies. But he signs the house over to my buyers tomorrow, and then we're all finished with each other."

"His house?"

"It will be, after dessert," says Jessamy.

-> jess_knows

# jess_knows
set oc_ec_knows_paper
So the paper is for the house. Lady Constance is giving it away tonight, and somebody has already bought it.

? oc_ec_told_roof: And she thinks it's for the roof.

-> break_menu

# jess_fail
She hears you out, and she takes her time about it.

"Enjoy your dessert, Master Drury," she says. Then she goes out to find Peregrine, and when they come back in, they're both looking at you.

*(Doubt goes up by 1. At 2 he's found out. A failed Charm Person counts, too.)*

- if !oc_ec_doubt: Raise your glass to them. -> fail_one
- if !oc_ec_doubt: Go and look at the flowers. -> fail_one
- if oc_ec_doubt: Raise your glass to them. -> caught
- if oc_ec_doubt: Go and look at the flowers. -> caught

# harcourt_a
set oc_ec_tried
-> harcourt

# harcourt_b
set oc_ec_tried_two
-> harcourt

# harcourt
set oc_ec_did_harcourt
set oc_ec_told_debt
Lady Harcourt is standing by the sideboard with a glass in her hand. She's been watching you since the soup, and she doesn't mind if you know it.

"You aren't the sort that Peregrine usually brings," she says.

"I'll take that as a compliment. What sort does he bring?"

"The sort who borrow money. So does he. He came to me for two hundred crowns, and I said no. Half of Dunmow has said no." She points her glass at Jessamy. "So he went to her. She lends to the people that nobody else will lend to. Now she's sitting at Constance's table, and I'd like to know why."

"Have you asked Lady Constance?"

"You can't ask Constance things like that. She'd tell me about her garden." Lady Harcourt looks across the room at her, and her voice drops. "She used to write to me every week. It's Wilmot who writes the letters now, and all she does is sign them. When I ask her if her hand hurts, I get the garden again."

"Maybe it isn't her hand," you say.

Lady Harcourt turns one of her rings round. "No," she says. "I don't think it is."

-> break_menu

# lady_a
set oc_ec_tried
-> lady

# lady_b
set oc_ec_tried_two
-> lady

# lady
set oc_ec_did_lady
set oc_ec_told_roof
Lady Constance is standing beside an old harp in the corner, with one hand on the back of a chair. You're still six feet away when she turns her head.

"Master Drury. Come and talk to me."

"How did you know that it was me?"

"Everybody else here walks as if somebody's watching them." She smiles at a point over your shoulder. "Are they giving you enough to eat?"

"More than enough. You don't look as if you're enjoying it, though."

"There's business after dessert, and I can't bear business. It's only the roof. Peregrine says that it's in a terrible state. I sign a paper tonight, and then he can get it mended." She lowers her voice. "He read me the whole thing this morning, poor boy. I'd have done it myself, but I haven't got my reading glass by me."

"Does the roof leak?"

"I've never heard it," says Lady Constance. "But he worries about me. He's all the family I've got."

She has a cup in her other hand. Her fingers walk along the edge of the table until they find a clear space, and then she puts it down.

-> break_menu

# caught
You've only just got back to your chair when it happens.

? oc_ec_oak_bad: "I've been thinking about it all through dinner," says the man with the beard. "This fellow's never bought a tree in his life."

? !oc_ec_oak_bad: "Constance, who is that man?" says Lady Harcourt. "He's been creeping about your house, and those two have been whispering about him."

Everybody stops talking. All down the table, the candles dip, and then they steady again.

Lady Constance turns her face toward you. "Master Drury?" she says, quite gently. "Who are you?"

*(DC 16. Nothing has been signed yet, and the folder is in the study.)*

- if oc_ec_knows_paper: "The man they hired to help take your house." [Persuasion DC 16] -> pass: caught_true | fail: caught_false
- if oc_ec_knows_paper: "Nobody, my lady. I'll see myself out." -> thrown
- if !oc_ec_knows_paper: "Somebody who wanted a good dinner. I'm sorry." -> thrown
- if !oc_ec_knows_paper: "The wrong man, I'm afraid. Goodnight, my lady." -> thrown

# caught_true
"The man they hired to help take your house," you say. "There's a paper in the study. It isn't what he told you it is."

"That's ridiculous," says Peregrine. He laughs, and nobody joins in.

"Then you won't mind if I fetch it," says Lady Harcourt. She's out of the door before he can get up, and she comes back with the folder open in her hands. She isn't walking fast anymore.

-> candles

# caught_false
"The man they hired to help take your house," you say. "There's a paper in the study. It isn't what he told you it is."

"He'll say anything now, Aunt," says Peregrine. He sounds sorry for you. "He's been caught, that's all."

Lady Constance listens to one of you and then the other. "I've known my nephew for thirty-one years," she says. "Goodnight, sir."

-> thrown

# thrown
set oc_ec_ending = lost
set oc_ec_lost_how = thrown
Two footmen walk you to the hall. Behind you, there's a scrape of chairs.

"That's thirteen," says Lady Constance. "Everybody up, please. We've finished."

? oc_ec_purse = taken: Jessamy gets to the front door before you do. She holds out her hand, and you give her back her three gold crowns.

Wilmot takes the green coat and gives you back your own things. "I can't pay you, sir. She'll ask me what it was for."

? oc_ec_knows_paper: "That paper gives him the house," you tell him. "All of it."

? oc_ec_knows_paper: Wilmot looks back at the dining room for a long time. "I've tried to talk to her about Master Peregrine," he says. "She tells me that I'm getting old."

? !oc_ec_knows_paper: "I'm sorry I made a mess of it," you say.

? !oc_ec_knows_paper: "You got us through dinner, sir," says Wilmot. "I didn't think that we'd get through the soup."

*(No pay. Nothing was signed tonight. Peregrine finds another witness within the week.)*

- Walk back along the lake. -> lost_end

# pen
Lady Constance rings a little bell, and everybody sits down to plums in brandy. They're very good, and they're gone much too soon.

Then Peregrine opens the leather folder. "It's just the paper for the roof, Aunt," he says. "It'll only take a minute."

He puts it down in front of her, with his palm spread out over the top half of the page. He gives her the pen and guides it to the right place. She signs, in big letters that slope downhill. Jessamy signs next, small and neat.

Then the paper comes to you. Peregrine leans over your shoulder, and he still hasn't let go of it.

"And you, Drury," he says. "Just there." He laughs, though nobody's said anything funny.

? oc_ec_knows_paper: You know what's under his hand.

? !oc_ec_knows_paper and oc_ec_told_debt and oc_ec_told_roof: He owes money to the woman on your left. His aunt has never heard the roof leak, and she hasn't read a word of what she's just signed. You're fairly sure that you know what's under his hand.

? !oc_ec_knows_paper and !(oc_ec_told_debt and oc_ec_told_roof): Three gold crowns is a lot to pay for a roof, and he's hiding half the page.

? oc_ec_doubt: Jessamy is watching your face.

-> pen_menu

# pen_menu
- if oc_ec_knows_paper: Pick up the paper and read it out loud. -> read
- if !oc_ec_knows_paper: Pull it out from under his hand. [Sleight of Hand / Athletics DC 12] -> pass: grab_all | fail: grab_part
- if oc_ec_knows_paper and !oc_ec_peregrine_warned: "Could I have a word outside, Peregrine?" -> aside
- if !oc_ec_knows_paper and oc_ec_told_debt and oc_ec_told_roof and !oc_ec_peregrine_warned: "Could I have a word outside, Peregrine?" -> aside
- if !oc_ec_jessamy_warned: Sign it "Felix Drury". -> sign_false
- if !oc_ec_jessamy_warned: Tell Jessamy quietly that you aren't Felix Drury. -> offer
- Put the pen down, say goodnight and leave. -> down

# grab_all
set oc_ec_knows_paper
You lean in as if you're going to sign. Then you take hold of the bottom of the page, and pull. It comes out from under his hand all in one go.

There isn't a word about a roof on it. You stand up, so that everybody can hear you, and you start at the top.

-> read_words

# grab_part
set oc_ec_knows_paper
set oc_ec_grab_bad
You take hold of the page and pull, and his hand clamps down on it. For a moment you're both pulling. You can see three lines of writing between his fingers, and you read them out. [i]"My house at Oatcroft, and everything in it. To my nephew Peregrine Amory. From today."[/i]

He lets go then, because everybody's staring at him. They're staring at you, too. It looked a lot like a fight.

-> read_doubt

# read
You take hold of the paper as if you're about to sign it, and then you stand up with it. Peregrine makes a grab for it, a moment too late.

-> read_words

# read_words
[i]"I, Constance Amory,"[/i] you read, [i]"give my house at Oatcroft, and everything in it, to my nephew Peregrine Amory, from today."[/i]

-> read_doubt

# read_doubt
The room goes very quiet. All down the table, the candles dip.

"He's had too much wine, Aunt," says Peregrine. "Sit down, Drury, there's a good fellow. It's for the roof. I read it to you this morning."

Lady Constance has turned toward your voice. "I've known my nephew all his life," she says. "I met you this evening. Why should I believe you?"

-> read_menu

# read_menu
*(DC 14. 2 lower if the purse is on the table. 2 lower if Lady Harcourt has spoken up. 2 higher for each of these: doubt at 1, Peregrine warned, Jessamy warned, the scuffle over the page. Never above 18.)*

- if oc_ec_purse = taken: Put the purse on the table. "Because they paid me not to tell you." -> read_purse
- once if oc_ec_told_debt: Look at Lady Harcourt. "Tell her who Mistress Lorimer is." -> read_harcourt
- "Ask him to read it to you again. In front of everybody." [Persuasion DC 14] -> pass: win_ask | fail: unbelieved
- Read it again from the top, slowly and clearly. [Performance DC 14] -> pass: win_read | fail: unbelieved
- "Go on, Peregrine. Tell her that I'm lying." [Intimidation DC 14] -> pass: win_dare | fail: unbelieved

# read_purse
set oc_ec_purse = shown
You put the purse down in the middle of the table. It chinks, and everybody can hear what's in it.

"Because they paid me not to tell you," you say. "That's three gold crowns. I'm told that it's a lot for a roof."

Lady Constance puts out her hand. Somebody passes her the purse, and she counts the coins through the leather.

*(Heroic Inspiration, once. He gives up the 3 gold crowns.)*

-> read_menu

# read_harcourt
"Tell her who Mistress Lorimer is," you say.

Lady Harcourt looks as if she'd sooner be anywhere else. "She lends money, Constance," she says at last. "He owes her a great deal of it. He tried to borrow it from me first. I should have told you. I didn't like to."

-> read_menu

# win_ask
"Ask him to read it to you again," you say, and you hold the paper out to him. "Here. In front of everybody."

Peregrine takes it. He looks at the paper, and at his aunt. He opens his mouth, and closes it.

"Peregrine?" says Lady Constance.

-> candles

# win_read
You read it again from the top. You give every word plenty of room, and you stop for a moment after [i]"everything in it"[/i]. By the end, there isn't a sound from anybody.

"That's not what you read to me, Peregrine," says Lady Constance.

-> candles

# win_dare
"Go on, Peregrine," you say. "Tell her that I'm lying. Use those words."

He looks at you, and then he looks at her, and all the friendliness goes out of his face. What's left looks about twelve years old.

"Aunt," he says. "I was going to tell you."

-> candles

# candles
set oc_ec_ending = read_out
set oc_ec_won
The candles sink. One after another, all the way down the table, they shrink to little blue beads, until you can hardly see the faces.

"Rosalind," says Lady Constance. "Read it to me, please."

A clear white light comes up across the table. One of Lady Harcourt's rings is shining. She holds it over the paper and reads the whole page, down to the line about the two witnesses.

"Again," says Lady Constance.

Lady Harcourt reads it again. Somebody's chair scrapes back.

"Sit down, Peregrine," says Lady Constance. "If you leave, we'll be thirteen."

He sits. She points at him in the dark, and her lips move. Nobody else hears a word of it. The color goes out of his face, and he puts both his hands flat on the table and looks at them.

"Wilmot," she says, "I think we'll have the brandy now."

*(Control Flames, Light, Message.)*

- Drink your brandy. -> brandy_drink
- Offer some to Jessamy. -> brandy_jess

# brandy_drink
You drink your brandy. It's excellent, and it's the longest glass you've ever had. Nobody dares to go home until Lady Constance has finished hers.

-> read_out_end

# brandy_jess
You fill Jessamy's glass for her.

"That was six hundred crowns," she says quietly.

"Does he still owe it to you?"

"Every copper." She takes a sip. "It'll just be slower."

-> read_out_end

# read_out_end
=== Stay behind when the others have gone…

By the end of the evening there are only four of you left in the dining room. Peregrine has gone up to pack. The candles have come back, a little lower than they were.

"I can't see," says Lady Constance. "I suppose you noticed that."

"I did," you say. "I think most of the table has. They like you too much to say it."

"Two years, Constance," says Lady Harcourt. "I've been talking about your garden for two years." She pulls her chair closer. "I'm coming over in the morning, and I'm going to read you your letters. All of them."

Lady Constance finds her friend's hand and holds on to it. Then she turns to you. "You aren't Felix Drury, are you?"

"My name's ${name}. Drury thought better of it, and Wilmot needed a fourteenth."

"Then I had fourteen after all." She tears the paper across, and across again. "Come back and see me, ${name}. That's your chair now."

? oc_ec_purse = shown: The purse is still on the table. Nobody has come back for it. "Then it's Wilmot's," says Lady Constance.

? oc_ec_purse = taken: You've still got Jessamy's three gold crowns. She looked at you on her way out, and she decided not to mention it.

Wilmot takes back the green coat and counts five silver marks into your hand. Then he adds two gold crowns. "From my lady. It's what she'd have paid to a lawyer."

[b][+2 Gold Crowns, +5 Silver Marks][/b]

*(With `oc_ec_purse` = taken he also has the 3 gold crowns. Counts toward leveling up. Opens the fourteenth chair.)*

- [Draft only] Come back a week later. -> after_read_out
- [Draft only] Come back for dinner next season. -> chair

# unbelieved
set oc_ec_ending = lost
set oc_ec_lost_how = unbelieved
You can hear that it isn't working. Everybody is looking at Lady Constance, and she knows that they are.

"I know what I signed," she says. Her voice shakes, and the candles shake with it. "I won't be told in my own house, at my own table, that I don't know what I signed."

"Constance," says Lady Harcourt.

"Not now." She stands up. "This gentleman is leaving, so that's thirteen, and we've finished. Wilmot, see him out."

? oc_ec_purse = shown: Jessamy picks her purse up off the table as you go past.

? oc_ec_purse = taken: Jessamy holds out her hand as you go past, and you give her back her three gold crowns.

In the hall, Wilmot takes the green coat and pays you your five silver marks. "It was true, wasn't it?" he says. "What you read out."

"Every word."

"I've tried to talk to her about him, sir. She tells me that I'm getting old."

[b][+5 Silver Marks][/b]

*(Without the second signature the paper is no good yet. Peregrine finds another witness within the week.)*

- Walk back along the lake. -> lost_end

# aside
"Could I have a word outside, Peregrine?" you ask.

"What, now?" He looks at his aunt, and at the paper, and at Jessamy. Then he picks up the paper and follows you out.

It's dark in the passage after all those candles. He pulls the door shut behind him.

? oc_ec_knows_paper: "I know what it says," you tell him. "She's giving you the house."

? !oc_ec_knows_paper: "There's nothing wrong with the roof," you say. "She's never heard it leak. That paper's for the house, isn't it?"

Peregrine laughs, but it doesn't last. "You're being paid to write your name," he says. "That's all you have to do. Please."

- "You're fond of her. Anybody can see it. So go in and tell her." [Persuasion DC 14] -> pass: aside_fond | fail: aside_fail
- Let him talk, and find out what he's really afraid of. [Insight DC 14] -> pass: aside_afraid | fail: aside_fail
- "She's going to hear it tonight. It can be from you or from me." [Intimidation DC 14] -> pass: aside_push | fail: aside_fail

# aside_fond
"You're fond of her," you say. "Anybody can see it. So go in and tell her."

He leans back against the wall. "She taught me to swim," he says. "Off that landing, out there."

-> aside_truth

# aside_afraid
You wait, and he can't stand it. He starts to talk about Jessamy, and what she'll do to him, but he's looking at the dining room door the whole time.

"It isn't Jessamy that you're scared of," you say.

"No," says Peregrine. "I can't bear for her to know."

-> aside_truth

# aside_push
"She's going to hear it tonight," you say. "It can be from you or from me. I think it'd be better from you."

He looks at you to see if you mean it. You do.

"All right," he says. "All right."

-> aside_truth

# aside_truth
"I owe six hundred crowns," he tells you. "It was cards, mostly. I kept thinking that I'd win it back. And the house will be mine one day, so I told myself that it was only early."

"Where was she going to live?"

He doesn't have an answer. He looks down at the paper in his hand. "She'll never speak to me again."

"She might not," you say. "But she'll be in her own house."

He wipes his face on his sleeve, and he goes back in.

- Go in after him. -> owned

# aside_fail
set oc_ec_peregrine_warned
"You don't understand," says Peregrine. He's sweating. "I owe that woman six hundred crowns. If this isn't signed tonight, I'm finished."

He pushes past you, back into the dining room, and by the time you've caught up with him, he's got the paper flat on the table again. His hand is on top of it, and he won't look at you.

"Drury's ready now, Aunt," he says.

-> pen_menu

# owned
set oc_ec_ending = owned_up
set oc_ec_won
Peregrine sits down beside his aunt and takes her hand. "It isn't for the roof," he says. After that he talks too quietly for anybody else to hear.

The candles sink as he goes on. People look into their glasses. It takes him a long time.

At the end, she asks him a question. He shakes his head. Then he remembers, and he says it out loud. "No, Aunt. Nobody else."

The candles come slowly back up. Lady Constance holds the paper out to him. He sets fire to one corner of it, and they both wait until it's burned away on her plate.

"The roof can wait," she tells the table. "Has everybody had enough to eat?"

On your left, Jessamy folds her napkin. "That was an expensive conversation, Master Drury."

- "I'm sorry about your money." -> owned_sorry
- "You'll get your money. He's going to work for it now." -> owned_work

# owned_sorry
"I'm sorry about your money," you say.

"No, you aren't," says Jessamy. She doesn't seem to hold it against you.

-> owned_end

# owned_work
"You'll get your money," you say. "He's going to work for it now."

"I've seen him work," says Jessamy. She doesn't sound hopeful.

-> owned_end

# owned_end
=== Stay behind when the others have gone…

Lady Constance waits until the last of the guests has left. She looks tired. Peregrine is sitting next to her with his eyes red.

"He's going to sell the horses," she says. "And the boat, and his house in Dunmow. Then he's going to live here, where I can hear him." She holds out her hand, and this time it's nearly in the right place. "He says that you made him tell me. What's your name? It isn't Drury. He's admitted that, too."

"It's ${name}. Wilmot needed a fourteenth."

"He should have told me."

"He thought that you'd send everybody home," you say.

"I would have," says Lady Constance. "Then I'd have signed it tomorrow, wouldn't I?" She lets go of your hand. "That's your chair now, ${name}. Please come and sit in it."

In the hall, Wilmot takes back the green coat and gives you your five silver marks. Then he shakes your hand, which seems to surprise both of you.

[b][+5 Silver Marks][/b]

*(With `oc_ec_purse` = taken he also has the 3 gold crowns. With left, he never gets them. Counts toward leveling up. Opens the fourteenth chair.)*

- [Draft only] Come back a week later. -> after_owned
- [Draft only] Come back for dinner next season. -> chair

# sign_false
You take the pen and write [i]Felix Drury[/i], all of it, as clearly as you can. It's a good signature. It just isn't anybody's.

Peregrine lets out a long breath and lifts his hand off the page. Wilmot comes round with the sand to dry the ink, and he's still bending over it when Lady Constance gets up and says goodnight to everybody.

? oc_ec_purse = left: Jessamy puts the purse into your hand on her way past. "It was a pleasure, Master Drury," she says.

? oc_ec_purse = taken: "It was a pleasure, Master Drury," says Jessamy, on her way past.

=== Fetch your things from the hall…

Wilmot helps you out of the green coat and gives you back your own things, one at a time. His face is the same color as the tablecloth.

"I read it, sir," he says. "When I dried the ink. I shouldn't have, but I did. It isn't for the roof. She's given him the house."

? oc_ec_knows_paper: "I know," you say.

? !oc_ec_knows_paper and oc_ec_told_debt and oc_ec_told_roof: "I thought that it might be something like that," you say.

? !oc_ec_knows_paper and !(oc_ec_told_debt and oc_ec_told_roof): So that's what Peregrine had under his hand.

"And you signed it," says Wilmot. He counts five silver marks into your palm. He isn't angry. He only sounds tired.

- "I signed it Felix Drury. What's my name, Wilmot?" -> hall_tell
- Take your money, and go without telling him. -> silent

# hall_tell
"I signed it Felix Drury," you say. "What's my name, Wilmot?"

He stares at you. "It said that the witnesses have to give their true names," he says slowly.

"And there's a note in your waistcoat from the real one. He wrote it himself, to say that he wasn't coming."

Wilmot puts his hand over the pocket. "He asked me to burn it."

"I'm very glad you didn't."

"Somebody will have to send it to Dunmow." He looks at the dining room door. "If she finds out that I went against Master Peregrine, she'll think I've turned on the family. I've been here for twenty-six years, sir."

- "You've been looking after her all that time. This is the same thing." [Persuasion DC 12] -> pass: note_send | fail: note_refuse
- "Then give it to me. I'll write to them." -> note_give

# note_send
"You've been looking after her all that time," you say. "This is the same thing."

He takes out the note and reads it again. Then he puts it back, much more carefully.

"There's a boat across in the morning," he says. "My sister lives in Dunmow. Nobody will wonder why I've gone."

-> wrong_end

# note_refuse
"You've been looking after her all that time," you say. "This is the same thing."

"I can't, sir," says Wilmot. "I'm sorry. I'd have to look her in the face afterward."

"Then give it to me. I'll write to them."

-> note_write

# note_give
"Then give it to me," you say. "I'll write to them."

He holds the note out before you've finished saying it.

-> note_write

# note_write
set oc_ec_fined
You write it at the hall table, on Lady Constance's own paper. [i]"The man who signed as Felix Drury wasn't Felix Drury. I know, because it was me."[/i] This time you sign your own name. You put Drury's note in with it.

"They'll fine you for that, sir," says Wilmot. "It's a gold crown for signing another man's name."

"I've spent more on worse evenings," you say.

*(1 gold crown is taken when he leaves the villa. The house is safe either way.)*

-> wrong_end

# wrong_end
set oc_ec_ending = wrong_name
set oc_ec_won
"Will you tell her?" you ask him.

Wilmot takes a while to answer. "No, sir. He's all the family she's got. He'll be here again next month, and he'll kiss her on the cheek, and I'll serve him his soup."

"I don't envy you that."

"No, sir," says Wilmot.

The dining room door opens. Lady Constance is standing in it, looking at the wrong side of the hall. "Is that Master Drury? I'm so glad that you came. You must come again."

"I'd like that very much, my lady," you say.

"You see?" she tells Wilmot. "I said that he was trouble, and he's been as good as gold."

[b][+5 Silver Marks][/b]

*(He has the 3 gold crowns, whichever way he took the purse. With `oc_ec_fined`, less 1. Counts toward leveling up. Opens the fourteenth chair, as Master Drury.)*

- [Draft only] Come back a week later. -> after_wrong
- [Draft only] Come back for dinner next season. -> chair

# silent
set oc_ec_ending = lost
set oc_ec_lost_how = silent
You take your money and wish him goodnight.

"Goodnight, sir," says Wilmot, and he holds the door open for you.

He doesn't know that the name on the paper is worthless. You're the only one who does.

[b][+5 Silver Marks][/b]

*(He has the 3 gold crowns, whichever way he took the purse. Nobody ever checks the name.)*

- Walk back along the lake. -> lost_end

# offer
You lean over to your left. "There's a small problem," you say quietly. "I'm not Felix Drury."

Jessamy goes on looking at the paper. "Where is he?"

"He never came. I'm here for the dinner."

She thinks about it for about as long as it takes to put down her glass. "Then his name's no use to me, and yours is. I'll give you five more gold crowns. You write your own name, clearly, and you go home tonight and forget the way here."

? oc_ec_charmed: "That's generous of me," she adds. "I know what you did to me at the window. We'll call it business."

? !oc_ec_knows_paper: "What am I signing?" you ask.

? !oc_ec_knows_paper: "It gives him this house," says Jessamy. "I'd sooner that you knew. People who find out afterward make trouble."

At the head of the table, Lady Constance has her head on one side, listening to somebody's story. She's smiling.

- Take the five gold crowns, and sign your own name. -> sold
- "No. I don't think I will." -> offer_no

# offer_no
set oc_ec_jessamy_warned
set oc_ec_knows_paper
"No," you say. "I don't think I will."

"That's a pity." She looks up at Peregrine and gives him a small shake of her head. His smile goes stiff. The paper is still in front of you, with the pen lying on top of it.

-> pen_menu

# sold
set oc_ec_ending = sold
You pull the paper toward you and write [i]${name}[/i]. It looks small, next to hers.

Five gold crowns go into your hand under the table, one at a time.

? oc_ec_purse = left: The purse comes after them.

"Is that everybody?" asks Lady Constance. "Thank you, Master Drury. It'll be a weight off my mind, having that roof done."

Peregrine folds up the paper. He's got everything that he wanted, and he can't look at you.

=== Fetch your things from the hall…

Wilmot helps you out of the green coat. He dried the ink, so he's seen the paper, and he's seen the name at the bottom of it.

"That's your own name, sir," he says.

"It is."

He counts your five silver marks into your hand, one after another, and opens the door for you.

[b][+5 Gold Crowns, +5 Silver Marks][/b]

*(And the 3 gold crowns in the purse, whichever way he took it. Doesn't count toward leveling up.)*

- [Draft only] Come back a week later. -> after_lost

# down
set oc_ec_ending = lost
set oc_ec_lost_how = down
You put the pen down. "I've changed my mind," you say. "Goodnight, Lady Constance. It was a lovely dinner."

"Drury?" says Peregrine. "It's one name. It'll take you a second."

? oc_ec_purse = taken: You pass the purse back to Jessamy under the table. She takes it, and looks at you as if you were a sum that won't come out right.

? oc_ec_purse = left: Jessamy looks at you as if you were a sum that won't come out right.

Lady Constance is on her feet before you've pushed your chair in. "Then that's thirteen," she says. "Everybody up, please. We've finished."

In the hall, Wilmot takes the green coat and pays you what he promised. "Was something wrong, sir?" he asks.

? oc_ec_knows_paper: "That paper gives him the house," you tell him.

? oc_ec_knows_paper: He looks back at the dining room for a long time. "I've tried to talk to her about Master Peregrine," he says. "She tells me that I'm getting old."

? !oc_ec_knows_paper: "I'd read that paper, if I were her," you say.

? !oc_ec_knows_paper: "She'd like to, sir," says Wilmot. It seems to slip out. He says goodnight very quickly after that.

[b][+5 Silver Marks][/b]

*(Nothing was witnessed tonight. Peregrine finds another man within the week.)*

- Walk back along the lake. -> lost_end

# lost_end
[b]◈ THE LAKEFRONT[/b]

? weather = Clear: The lake is flat and black, and full of stars.

? weather = Rain: The rain has set in for the night.

? weather = Storm: The wind has gone round, and it's at your back now.

The windows of the fourth house are still lit when you look round. You can see Wilmot going along the table, putting out the candles one by one.

? oc_ec_lost_how = silent: You've got three gold crowns that you didn't have this afternoon, and you know exactly what they were for.

*(Doesn't count toward leveling up.)*

- [Draft only] Come back a week later. -> after_lost

# after_read_out
[b]A WEEK LATER[/b]

*(The Lakefront, one changed line. In winter it waits for spring.)*

? weather = Clear: Lady Constance and Lady Harcourt are sitting on the terrace of the fourth villa with rugs over their knees. Lady Harcourt is reading a letter out loud, and Lady Constance keeps telling her to slow down.

? weather != Clear: Lady Constance and Lady Harcourt are sitting in the window of the fourth villa. Lady Harcourt is reading a letter out loud, and Lady Constance keeps telling her to slow down.

*(The Blue Heron, Honora, once.)*

"The whole row is talking about that dinner," says Honora. "You promised me that you'd be on your best behavior."

"That was it," you say.

"Lady Constance called here yesterday. She told me how much she owes you, and then she asked me to describe the ceiling to her." Honora looks up at it. "I had never really looked at it before."

- Start again. -> start

# after_owned
[b]A WEEK LATER[/b]

*(The Lakefront, one changed line. In winter it waits for spring.)*

? weather = Clear: On the lawn of the fourth villa, Peregrine is reading to his aunt, who's in a garden chair with her eyes shut. He's doing all the voices.

? weather != Clear: In the window of the fourth villa, Peregrine is reading to his aunt. He's doing all the voices.

*(The Blue Heron, Honora, once.)*

"Peregrine Amory has come to live with his aunt," says Honora. "He has sold his horses. Nobody seems to know why."

"Perhaps he likes the lake," you say.

She gives you a long look. "Perhaps he does. Were you kind to her?"

"I did my best."

"Then I'm glad that you went," says Honora.

- Start again. -> start

# after_wrong
[b]A WEEK LATER[/b]

*(The Lakefront, one changed line. In winter it waits for spring.)*

The fourth villa looks just the way it did. There's a light on in the dining room, and somebody is playing a harp, very well.

*(The Blue Heron, Honora, once.)*

"One of my guests works at the records office in Dunmow," says Honora. "He told us a story at breakfast. Somebody brought in a paper last week, and the witness on it had never been there. They threw it out in front of a full room. The man who brought it has been told not to come back with another. My guest wouldn't tell us who he was."

? oc_ec_fined: "The false witness wrote in himself, to own up to it," she adds. "He even paid the fine. They had never seen that before."

"Some people have no luck," you say.

- Start again. -> start

# after_lost
[b]A WEEK LATER[/b]

*(The Lakefront, one changed line. In winter it waits for spring.)*

There are new curtains in the windows of the fourth villa. Two children you've never seen are fighting over the window seat, and a harp is standing in the porch, waiting to be taken away.

*(The Blue Heron, Honora, once.)*

"Lady Constance has moved to Dunmow," says Honora. "She has two rooms, over a shop. She told everybody that it was only until the roof was finished."

You ask about Wilmot.

"He came here to look for work. I had to tell him that I couldn't afford him." Honora moves the salt an inch to the left. "She let all of them go. The new people have brought their own servants."

? oc_ec_ending = sold: You've still got the money. You say that you're sorry to hear it.

? oc_ec_lost_how = silent: You think about the name at the bottom of that paper, and you say that you're sorry to hear it.

? oc_ec_ending = lost and oc_ec_lost_how != silent: "I'm sorry," you say. "I wish that I'd done it better."

? oc_ec_ending = lost and oc_ec_lost_how != silent: "I don't know what happened in that house, ${name}," says Honora. "But you went when he asked."

- Start again. -> start

# chair
[b]◈ THE DINING ROOM[/b]

*(From the Lakefront at Dusk. Once each in spring, summer and autumn, after `read_out`, `owned_up` or `wrong_name`. A full meal, and +1 CON and +1 CHA for 4 hours. The season's dish and gossip change.)*

? oc_ec_ending = wrong_name: "Master Drury!" says Lady Constance, as soon as you've said good evening to Wilmot. "I'd know that voice anywhere. How's the timber?"

? oc_ec_ending = wrong_name: "Very disappointing, my lady," you say. Behind you, Wilmot makes a noise and turns it into a cough.

? oc_ec_ending != wrong_name: "That's ${name}," says Lady Constance, before you've said a word. "I told you that he'd come. Fourteen, Wilmot."

? oc_ec_ending != wrong_name: "Fourteen, my lady," says Wilmot. He's already drawn out your chair.

? oc_ec_ending = read_out: Lady Harcourt has the place at her right hand now. She tells her friend what's on every dish as it goes by, and Lady Constance lets her.

? oc_ec_ending = owned_up: Peregrine is sitting on her right in a plain brown coat. He cuts up her dinner without being asked, and she pretends not to notice. He catches your eye, and lifts his glass an inch.

? oc_ec_ending = wrong_name: Peregrine is sitting on her right. When he sees you, he gets very interested in his soup.

? current_season = Autumn: The talk tonight is about a man at the end of the row, who told everybody that he'd killed a boar. It turns out that he bought it in the market.

? current_season = Summer: The talk tonight is about two neighbors who hired the same singer for the same evening. She sang at one house until the soup, and then she ran to the other.

? current_season = Spring: The talk tonight is about a family who came back to their villa after the winter and found a heron living in the bath. They're waiting for it to leave.

? current_season = Spring: You have a second helping.

? current_season != Spring: You have a second helping, and Wilmot brings you a third.

[b][Meal Eaten: +1 CON and +1 CHA for 4 Hours][/b]

- Start again. -> start
```
