# The Factor of Timbermouth · Playable Draft

Play this from the Story Boards server (`/draft#file=drafts/judith_thorley.md`).

Starts from the "Entrance" card on the Thorley board. After the guard is settled, the player can ask her two things, once each: one about House Thorley and one about her own past. A Bonded player can also ask her to vouch for him to be Sealed.

The player's voice: dry, witty, a bit cheeky and slightly full of himself. He's True Neutral, so he gives practical advice and doesn't much mind who gets the job.

`jt_guard` saves who gets hired: `lydia` or `conrad`.

## Being vouched for

- People say "vouch", and Judith calls the ring's print "my mark". Nobody signs anything.
- She vouches for a Bonded player who has done one good thing in her district. `jt_deed` is the first of these that's true:
  1. `wheels`: Sound Ash ended `named`.
  2. `pasture`: Show of Hands ended `turned` or `exposed`.
  3. `close`: Show of Hands ended `close`.
  4. `aldis`: `peddler_stage` is resolved.
  5. `forge`: Sparks in the Holt ended with Jory brought back.
- `jt_bought_out`: Show of Hands ended `bought`, and three days have passed since `bc_sh_day`. She refuses, but any other deed still wins her over.
- The `quiet` and `sold` endings of Sound Ash don't count, and she doesn't mention them, because nobody could have told her.
- A deed only counts once three days have passed since it, so that a letter or a visitor could have reached her.
- When she refuses, she only says that she doesn't know him, or doesn't trust him. She never hints at a place, a person or what to do about it.
- After a refusal the question goes away until `jt_deed` is set.
- `hall_scales_sealed` is shared with Morzan, so she's never asked if he has already vouched. `jt_fifty` means 50 Scales jobs are done, so the rank starts at once.

```play
let name = Rowan
let insignia_material = copper
let known_names = Judith, Thorley, Lydia, Wray, Conrad, Morzan, Wenna, Hart, Edda, Roan, Strickland, Sefton, Emmet, Rowe, Merel, Pellam, Durgan
let ending_ignores = met_judith_thorley, jt_q_ox, jt_q_nose, jt_seal_refused, jt_cold, jt_back

# start
[b]THE FACTOR OF TIMBERMOUTH · PLAY DRAFT[/b]

Pick a way to start.

- No rank with the Scales yet. -> office
- Bonded, with nothing done around Timbermouth. -> s_bonded
- Bonded, after naming Edda's wheels in the Split Pine. -> s_wheels
- Bonded, after saving Barleycross's pasture. -> s_pasture
- Bonded, after Barleycross didn't believe you. -> s_close
- Bonded, after finding out what happened to Aldis Pellam. -> s_aldis
- Bonded with 50 jobs done, after the fire at Durgan's forge. -> s_forge
- Bonded, after taking Strickland's gold. -> s_bought

# s_bonded
set jt_bonded
-> office

# s_wheels
set jt_bonded
set jt_deed = wheels
-> office

# s_pasture
set jt_bonded
set jt_deed = pasture
-> office

# s_close
set jt_bonded
set jt_deed = close
-> office

# s_aldis
set jt_bonded
set jt_deed = aldis
-> office

# s_forge
set jt_bonded
set jt_fifty
set jt_deed = forge
-> office

# s_bought
set jt_bonded
set jt_bought_out
-> office

# office
set met_judith_thorley
[b]◈ THE FACTOR'S HALL: THE FACTOR'S OFFICE[/b]

It's a plain square room with one small window. There are papers on the shelves, on the floor by the desk, and on both of the spare chairs. A grey ox is painted on a wooden shield over the fireplace.

The woman behind the desk is in her late forties, tall and wide in the shoulders, with short sandy hair going grey and a nose that's been broken at some point. She's eating bread and cheese with one hand and sorting papers with the other. She stops at two of them, looks from one to the other, and forgets to chew.

"Before you tell me what you need," she says, "you wouldn't mind lending me your opinion?"

"I've got plenty of opinions," you say. "Some of them are even right."

That makes her look up. "One will do. I'm Judith Thorley. I'm the Factor here. Move those papers and sit down."

"${name}." You pick up the papers from the nearer chair and look for somewhere to put them. There isn't anywhere, so you sit down with them on your lap.

"I have to hire a guard for the Hall today, and two people want the job." Judith holds up the first sheet. "Lydia Wray was a guard at the Factor's Hall in Alderford for six years. Factor Morzan says that she was one of his best. She's moved here to look after her father."

She holds up the second. "Conrad Thorley has been a mercenary since he was eighteen. He's honest, he works hard, and he's Sealed with the Gilded Scales. He has extensive experience guarding high value clientele."

"Conrad Thorley," you say. "And you're Judith Thorley. I'm no expert, but I think I've spotted the problem."

"He's my nephew." She puts both sheets down. "If I hire him, everybody will say that he got the job because he's family. If I don't, I'm turning down a good guard because of his name. I've been going round in circles all morning, so I want to hear from somebody who doesn't know either of them."

"Then I'm perfect. I don't know them, and I don't mind which one you pick."

"Good. Which one would you pick?"

- "Lydia. Nobody's going to ask whose niece she is." -> lydia
- "Conrad. People will complain whoever you hire." -> conrad
- "Toss a coin. They're both good, and the coin isn't related to anybody." -> coin

# lydia
set jt_guard = lydia
"Lydia," you say. "Nobody's going to ask whose niece she is. And Conrad's Sealed, so he'll have another job by the end of the week."

Judith looks at the two sheets again. "I've been at this since breakfast, and it took you about as long as it takes to sneeze."

"I'm quick. It's one of my best qualities, and it had a lot of competition."

"I'm sure it did." She puts Lydia's sheet on top. "Lydia Wray, then. I'll have to tell my brother that I turned his son down."

"Tell him that it was my idea. I've never met your brother, so he can think what he likes of me."

-> done

# conrad
set jt_guard = conrad
"Conrad," you say. "People will complain whoever you hire. You may as well get a good guard out of it."

"And when they come in here to complain about him?"

"Get Conrad to throw them out. Then they'll see how good he is."

Judith laughs, and has to put her hand over her mouth because of the bread. "I can't do that."

"No, but you'd enjoy it."

"I would." She puts Conrad's sheet on top. "All right, I'll hire him. If he turns up late even once, he's out, and Lydia Wray gets the job."

"That sounds fair. You can tell him that I spoke up for him. I like it when people owe me."

-> done

# coin
set jt_guard = lydia
"Toss a coin," you say. "They're both good, and the coin isn't related to anybody."

"I can't choose a guard by tossing a coin."

"You've got two good guards to choose from. Whichever way it lands, you win."

Judith thinks about that. Then she opens a drawer and takes out a copper. "Heads for Lydia, tails for Conrad." She tosses it, catches it on the back of her hand, and looks. "Tails. It's Conrad."

She doesn't pick up his sheet.

"You were hoping for heads," you say. "So hire Lydia."

She frowns at the coin, and then at you. "Did you know that would happen?"

"I'd love to say yes."

"You're very pleased with yourself, aren't you?" But she puts the coin away, and she puts Lydia's sheet on top.

-> done

# done
Judith finishes the last of her bread and brushes the crumbs off the desk. "Thank you, ${name}. That's one thing off my mind. Now, what can I do for you?"

-> menu

# menu
- once: "Is that a cow over your fireplace?" -> ox
- once: "I've been very polite about your nose. Who broke it?" -> nose
- once if jt_bonded and jt_deed and not jt_seal_refused: "I'm Bonded with the Scales. Will you vouch for me to be Sealed?" -> seal_yes
- once if jt_bonded and jt_deed and jt_seal_refused and not jt_bought_out: "Have you heard of me yet?" -> seal_yes
- once if jt_bonded and jt_deed and jt_seal_refused and jt_bought_out: "Do you trust me any better now?" -> seal_yes
- once if jt_bonded and jt_bought_out and not jt_deed: "I'm Bonded with the Scales. Will you vouch for me to be Sealed?" -> seal_bought
- once if jt_bonded and not jt_bought_out and not jt_deed: "I'm Bonded with the Scales. Will you vouch for me to be Sealed?" -> seal_no
- Thank her and go back out to the hall. -> leave

# ox
set jt_q_ox
"Is that a cow over your fireplace?" you ask.

"It's an ox. It's my family's crest."

"Most families would have picked a lion."

"A lion can't pull a cart." Judith turns round to look at the shield. "My great-grandmother started with one cart and one ox, and she hauled other people's timber to market. Now we've got more wagons than any other house on the Council."

"And what do you put in them?"

"Whatever we're paid to. We don't sell anything ourselves. If a merchant can't sell his cloth, he loses money, but he still has to pay us for carrying it."

"So he takes the risk, and you take the money," you say. "I'm annoyed that I didn't think of it first."

"We take plenty of risks. If a load gets stolen or ends up in a river, we pay for it, every time. That's why people trust us with their goods." She turns back to the desk. "The older houses still look down on us. We were the last family to get a seat on the Council, and they think that we smell of oxen."

You sniff. "It's mostly cheese."

-> menu

# nose
set jt_q_nose
"I've been very polite about your nose," you say. "It's been a struggle. Who broke it?"

Judith touches the bend in it and grins. "A wine merchant in Port Valen. I was twenty-two, and I drove one of my father's wagons. I'd brought this man forty barrels, and he wouldn't pay me. I told him that I wasn't leaving his doorstep until he did, so he slammed the door. I was standing closer to it than he thought."

"Please tell me that he paid."

"His wife did. She took one look at the blood on her step and went to get the money."

"I'd have charged her extra for the nose."

"I did." She picks a crumb off her sleeve. "When my father got too old to be the Factor, everybody expected him to choose my brother, Conrad's father. He chose me. He said that I was the only one of his children who'd never come home without the money."

"I bet your brother loved that."

"He didn't speak to me for a year. And the whole town said that I'd only got the job because I was a Thorley."

? jt_guard = conrad: "So you know just what Conrad's in for," you say.

? jt_guard = conrad: "I do. It took me years to prove them wrong. I hope he's quicker than I was."

? jt_guard = lydia: "And now you've turned down his son," you say. "That'll be another quiet year."

? jt_guard = lydia: Judith winces. "I'm trying not to think about it."

-> menu

# seal_no
set jt_seal_refused
"I'm Bonded with the Scales," you say, and you put your Insignia down on top of her papers. "Will you vouch for me to be Sealed?"

Judith picks it up and reads through your jobs. "You've done good work."

"I have. I was hoping that you'd notice."

"But I can't vouch for you yet."

"And you were doing so well."

"Bonded means that you finish your jobs. Sealed means that a Factor knows you and trusts you. If I vouch for you and then you rob somebody, they'll come to me about it, and they'll be right to." She gives you the Insignia back. "I don't know you, and nobody's ever mentioned your name to me."

"Nobody? I'm almost offended."

"I'm sure you'll get over it. Ask me again when I've heard of you."

"It won't take long," you say.

-> menu

# seal_bought
set jt_seal_refused
"I'm Bonded with the Scales," you say, and you put your Insignia down on top of her papers. "Will you vouch for me to be Sealed?"

Judith picks it up, but she doesn't read it. "I thought I'd heard your name before," she says. "Wenna Hart came to see me. She told me that she'd hired you to find out where Emmet Rowe was getting his money, and that you said it came from a kind friend."

"He was very generous."

"He was Sefton Strickland. He came in here with a loan paper that Rowe had signed, and he took Rowe's farm." She isn't smiling. "So either you didn't find that out, or you lied to Wenna."

- "I didn't find that out." -> bought_missed
- "Does Wenna know?" -> bought_wenna
- "I'll have my Insignia back, then." -> bought_hand

# bought_missed
"I didn't find that out," you say.

"You could have asked Rowe who'd lent it to him."

"I knew I'd forgotten something."

-> bought_end

# bought_wenna
"Does Wenna know?" you ask.

"No. I can't prove that you lied, so I haven't told her." Judith's voice has gone cold. "But you've just asked me whether she knows."

You think about that. "I should have said that I didn't find out."

-> bought_end

# bought_hand
"I'll have my Insignia back, then," you say.

"You're not even going to argue?"

"I know when I've lost. It happens so rarely that I like to do it properly."

-> bought_end

# bought_end
set jt_cold
She holds the Insignia out to you. "I can't vouch for somebody I don't trust. And I don't trust you."

-> leave

# seal_yes
set hall_scales_sealed
? not jt_seal_refused: "I'm Bonded with the Scales," you say, and you put your Insignia down on top of her papers. "Will you vouch for me to be Sealed?"

? jt_seal_refused and not jt_bought_out: "Have you heard of me yet?" you ask, and you put your Insignia down on top of her papers.

? jt_seal_refused and jt_bought_out: "Do you trust me any better now?" you ask, and you put your Insignia down on top of her papers.

? not jt_seal_refused: Judith picks it up and reads through your jobs. "I thought I'd heard your name before."

? jt_seal_refused and not jt_bought_out: "I have, as it happens." Judith picks it up.

? jt_seal_refused and jt_bought_out: "A bit better, yes." Judith picks it up.

? jt_deed = wheels: "Edda Roan had three more sets of those bad wheels ready to go to Port Valen," she says. "I'd stamped the order myself. If you hadn't spoken up, somebody could have been killed."

? jt_deed = pasture: "Wenna Hart wrote to me about you," she says. "She says that Barleycross would have lost its pasture if you hadn't helped."

? jt_deed = close: "Wenna Hart wrote to me about you," she says. "You told Barleycross the truth about Strickland's loan, and they were angry with you for it. She thinks that you did the right thing, and so do I."

? jt_deed = aldis: "You found out what happened to Merel Pellam's husband," she says. "Her notice was up on our board for a long time. I'm glad that somebody took it."

? jt_deed = forge: "Durgan came in to tell me about you," she says. "He walked here all the way from Ashrun Holt to say that you'd found the man who burned down his forge."

? not jt_deed = aldis and not jt_seal_refused: "I'm glad you brought it up," you say. "I'd have had to do it myself, and I'm told that's bad manners."

? not jt_deed = aldis and not jt_seal_refused: "Would that have stopped you?"

? not jt_deed = aldis and not jt_seal_refused: "No."

? not jt_deed = aldis and jt_seal_refused and not jt_bought_out: "I did say that it wouldn't take long."

? jt_deed = aldis: "She'd waited long enough for an answer," you say.

? jt_deed = aldis: "Yes, she had."

Judith pulls a heavy iron ring off her thumb. There's an ox on it, the same as the one over the fireplace. "All right, I'll vouch for you. People are going to trust you because my mark is on this. If you cheat them, I'm the one they'll come to."

"I won't cheat anybody. I'm much too good at this to need to."

She shakes her head, but she presses the ring to the ${insignia_material}. It gives one low chime that you can feel through the desk.

? jt_fifty: A new word appears under the balance: Sealed. "You've already finished fifty jobs, so you're Sealed from today," she says, and she gives it back to you. "Congratulations. Try not to be unbearable about it."

? jt_fifty: "I'll give it a day or two," you say.

? jt_fifty: [b][🏷️ The Gilded Scales: Sealed][/b]

? not jt_fifty: "That's my mark," she says, and she gives it back to you. "You still have to finish fifty jobs for the Scales. Once you've done that, you'll be Sealed."

? not jt_fifty: "Fifty," you say. "I'd better stop sitting around in offices."

? not jt_fifty: [b][🏷️ The Gilded Scales: Factor Thorley has endorsed you for Sealed][/b]

-> menu

# leave
? jt_cold: You put it away and get up. Judith has gone back to her papers before you reach the door.

? not jt_cold and not jt_back: "I'll let you get back to your papers," you say. You put the pile from your lap on the chair as you get up.

? not jt_cold and not jt_back: "Come and see me again," says Judith. "I'll have something else that I can't decide."

? not jt_cold and jt_back: You thank her and go back out to the hall.

*(Back to the Hall's floor menu.)*

- if jt_seal_refused and not jt_deed: [Draft only] Skip ahead: he's named Edda's wheels, and comes back to ask again. -> again
- Return to the draft's start. -> start

# again
set jt_deed = wheels
set jt_back
unset jt_cold
// Any visit after the first. The deed is only set here so the draft can show her changing her mind.
[b]◈ THE FACTOR'S HALL: THE FACTOR'S OFFICE[/b]

Judith Thorley is halfway through a pie and a pile of papers. She points you to a chair with the pie.

-> menu
```
