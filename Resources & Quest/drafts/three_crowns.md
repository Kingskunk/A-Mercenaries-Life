# Three Crowns · Playable Draft (built 2026-12-13)

Play this from the Story Boards server (the board's Play draft button, or `/draft#file=drafts/three_crowns.md`). The plan behind it is the board `boards/three_crowns.json`.

Side panel flags worth trying: `weather_wet`, `tc_warned` (Grell brings a man), `tc_has_key`, `has_padlock`, `has_lockpick_set`, `known_mage_hand`, `known_mending`, `known_charm_person`, `known_minor_illusion`, `known_jump`, `tc_man` (`ran` or `down`, the hired man after the fight), `tc_lyra_down`, `lyra_bond_high` (a bond of 22 or more). For rolls and fights you pick the outcome.

Notes for the build:

- **Times.** The hook, the planning talk and the trap: the Open Hand by day. Cobb: Dusk. Ede: Morning to Afternoon. The Black Lantern: Dusk or Night. The last scene: Morning to Dusk, two days on. Cobb, the trap and the late night are closed in a storm or blizzard.
- **Coin.** Grell's purse is 1 gold crown and 2 silver marks. With the rent page, Cobb gives 3 silver marks back to Lyra; that is her money, so the player's purse stays as it is. The false debt was 3 of the 5 marks she paid; the other 2 were real rent since Anneth died.
- **Bond.** killed +4, court +6 and one Heroic Inspiration, court_weak +2, ran from the fight +1 (in place of the +4), purse given +2.
- **Reward.** The Slipknife Ring, on every ending: a ring, attuned, +1 AC and +1 to all saving throws while worn. It is what Lyra stole from the Black Oath (`lyra_scars_told`). Needs its own icon. Whoever she took it from is never named, and the Black Oath questline does not know about it.
- **Lyra leaves the Iron Carrion** in the last scene and works for Angel.
- Lines starting with `//` inside the draft are notes and never print.

```play
let name = Rowan

# start
[b]THREE CROWNS · PLAY DRAFT[/b]

Pick where to start.

- Ask after Lyra in the first days after the cellar -> tc_wait
- From the beginning -> tc_hook
- The trap, with the rent page in hand -> start_trap_page
- The trap, with no page -> start_trap_no_page
- All three leads failed -> start_late
- The last scene, after the Watch took him with the page -> start_home_court
- The last scene, after Lyra killed him -> start_home_killed
- The last scene, after you ran from the fight -> start_home_fled
- A later visit to Lyra -> tc_visit

# start_trap_page
set tc_knows_next
set tc_proof_book
set tc_tried_cobb
set tc_met_cobb
-> tc_leads_talk

# start_trap_no_page
set tc_knows_next
set tc_tried_lantern
-> tc_leads_talk

# start_late
set tc_tried_cobb
set tc_tried_ede
set tc_tried_lantern
set tc_met_cobb
set tc_met_ede
set tc_warned
-> tc_late_night

# start_home_court
set tc_proof_book
set tc_met_cobb
set tc_met_ede
set tc_purse
set tc_ending = court
-> tc_home

# start_home_killed
set tc_met_cobb
set tc_met_ede
set tc_purse
set tc_ending = killed
-> tc_home

# start_home_fled
set tc_met_cobb
set tc_met_ede
set tc_fled
set tc_ending = killed
-> tc_home

# tc_wait
// Repeats on days 0 to 2, so it is described. Same place title as the shop, so none is printed in the game.
[b]◈ THE OPEN HAND[/b]

You ask Angel how Lyra is doing. She tips her head toward the ceiling. Lyra spends her days out on the quay with two of Angel's runners, and comes back to fall asleep with her boots on. Angel promises to send you straight up the moment she knows where to find Grell.

- Leave it there for today. -> start

# tc_hook
// Counter button: Go upstairs. Angel says Lyra's been asking for you. [~15 min]
[b]◈ LYRA'S ROOM: THE OPEN HAND[/b]

Angel turns the sign in the shop window and follows you up. The loft is small and tidy, with Lyra's pack on one peg and her cased bow on the other. She's sitting on the edge of the pallet, and she gets up as soon as she sees you.

? weather_wet: Rain patters on the slates over your heads.

"${name}. She found him," Lyra says.

"I found where he drinks," Angel corrects her. She shuts the door and leans on it. "His name's Joss Grell. He's about fifty, very polite, and he's at the Black Lantern most nights, losing at cards. I don't know where he lives."

"What does he do when he isn't at the Black Lantern?" you ask.

"He works for the rent office. When somebody dies on the gangways, he clears the room out so they can rent it out again. He's got keys to half the doors up there."

Lyra looks at you. "So he had a key to my aunt's door. He just let himself in."

"And Simeon's been all through that letter case you brought us," Angel adds. "He'd swear to the accounts. Grell's name, three crowns, all in Severin's own writing."

-> tc_hook_menu

# tc_hook_menu
- once: "How are you holding up, Lyra?" -> tc_hook_ask_lyra
- once: "Tell me about the morning she died." -> tc_hook_ask_morning
- "So what do you want to do?" -> tc_hook_plan

# tc_hook_ask_lyra
"You look like you haven't slept," you tell her. "How are you doing? Really."

"Badly." She rubs her eyes with the back of her wrist. "I've got two kids asking me when they can go home, and I don't know what to tell them. They sleep at Ede's, across the landing. Pip won't go in our rooms at night."

"That's hard on a little boy. How old is he?"

"Six. Nell's nine. She's stopped crying, and I think that's worse."

-> tc_hook_menu

# tc_hook_ask_morning
"I've only ever had bits of it from you," you say. "Tell me about that morning, if you can stand to. Something in there might help us."

Lyra sits back down. "I only know what Nell told me. She went to wake her mum, and she was cold. No blood, nothing broken. Her workbox was by the loom with the lid up, empty, and the morning horn hadn't even gone yet." She pulls at a loose thread on the blanket. "And then the steward says Anneth was behind on the rent. Anneth! She used to pay it early, because she was scared she'd forget."

"So somebody was in there before Nell woke up."

"He was. And those two were asleep in the next room."

-> tc_hook_menu

# tc_hook_plan
"I want to go down to the Lantern tonight and put a knife in him," Lyra says.

"In front of the whole card table?" you ask her. "They'd hang you for it. Who looks after Nell and Pip then?"

She opens her mouth, and shuts it again.

"He killed your aunt and went straight back to work," you go on, "and nobody asked him a single question. I'd like to know how he managed that. If he's done it once, he could be doing it again."

Angel nods. "Listen to him, Lyra. You've waited this long."

"Fine." Lyra lets out a long breath. "We find out how he does it first. Are you coming with me? I don't want to do this by myself."

- "I'm coming with you. Where do we start?" -> tc_accept
- "I will, but I need to see to something first." -> tc_notyet

# tc_notyet
"You won't be by yourself," you tell her. "But there's something I have to finish first. Can you wait for me?"

"I can wait a bit." She drops back onto the pallet. "I won't go near him without you."

"She won't," says Angel. "I'll sit on her if I have to."

// The option stays on Angel's counter for as long as it takes.
- Come back when you're ready. -> tc_hook_back

# tc_hook_back
[b]◈ LYRA'S ROOM: THE OPEN HAND[/b]

Lyra turns round from the window when you come in, and starts lacing up her boots.

- "I'm ready. Where do we start?" -> tc_accept
- "I still need a bit longer." -> start

# tc_accept
set tc_stage = leads
"There's three people who might know something," Lyra says. "Cobb, for one. He's the steward, the one who came after me for the five silver. He does his rounds on the gangways at dusk, and he always has the rent book on him. I want to see what's in it."

"He didn't look like he was enjoying himself that day," you say. "He might talk to us. Who else?"

"Ede Marrick. She's good to the kids, but when I ask her about that morning she starts talking about her nets." Lyra frowns. "She's in all day. And then there's Grell. Somebody could go and sit next to him at the Lantern. It can't be me. He might know my face."

"He doesn't know mine."

"No." She almost smiles. "Try not to lose too much money."

-> tc_leads

# tc_leads
// A stand-in for the city. In the game each lead is an option at its own place and hour, and Lyra over the shop (tc_leads_talk) goes over what is known.
[i](Stand-in for the open city: each of these sits at its own place and hour.)[/i]

? tc_knows_next: You know Grell means to kill Ede Marrick next. Lyra is waiting over the shop.

? not tc_knows_next and tc_tried_cobb and tc_tried_ede and tc_tried_lantern: All three have shut the door on you.

- once if not tc_tried_cobb: Find Cobb on the Upper Gangways at dusk. [~20 min] -> tc_cobb
- once if not tc_tried_ede: Visit Ede Marrick on the Upper Gangways by day. [~20 min] -> tc_ede
- once if not tc_tried_lantern: Sit down next to Grell at the Black Lantern. [~40 min] -> tc_lantern
- Talk it over with Lyra, above the Open Hand. -> tc_leads_talk
- if not tc_knows_next and tc_tried_cobb and tc_tried_ede and tc_tried_lantern: Go up to the gangways after dark. -> tc_late_night

# tc_leads_talk
[b]◈ LYRA'S ROOM: THE OPEN HAND[/b]

// Repeats, so it is described.
? not tc_knows_next and not tc_all_tried: Lyra goes through it all with you again, on her feet the whole time. There's still somebody left to ask, she says, and she wants to get on with it.

? not tc_knows_next and tc_all_tried: Lyra goes through it all with you again, on her feet the whole time. There's nobody left to ask. From now on, she says, she's sitting up on Ede's landing every night from dusk, until he comes.

? tc_knows_next: Lyra has pulled the crate up to the window, and she shoves the pallet over with her foot so that you and Angel can sit down too.

? tc_proof_book: Her aunt's page is inside her jerkin. She touches it now and then while she talks.

- if tc_knows_next: "Let's talk about how we catch him." -> tc_bait
- Leave it for now. -> tc_leads

# tc_cobb
set tc_tried_cobb
[b]◈ THE UPPER GANGWAYS[/b]

Lyra meets you at the top of the outside stair. Along the landing, the lean man in the steward's apron is knocking at a door with one hand and holding a fat black book against his chest with the other.

He sees her, and his shoulders drop. "You're all settled up, Lyra. I wrote it in myself."

"I know. I want to see what I paid for," she says. "Cobb, this is ${name}."

set tc_met_cobb
"Evening." He gives you a tired nod. "What do you mean, what you paid for?"

"Anneth never owed anybody a copper in her life," Lyra tells him. "Show me where it says she did."

"I can't go showing people the book. It belongs to the office, and I'd like to still have a job tomorrow." He tucks it tighter under his arm. "The debt was in there when they handed it to me. I just collect."

- "Two children nearly lost their home over that." [Persuasion DC 13] -> pass: tc_cobb_pers_pass | fail: tc_cobb_pers_fail
- "She paid five silver. She gets to see why." [Intimidation DC 13] -> pass: tc_cobb_intim_pass | fail: tc_cobb_intim_fail
- "It's been bothering you too, hasn't it?" [Insight DC 12] -> pass: tc_cobb_ins_pass | fail: tc_cobb_ins_fail
- if known_charm_person: [Charm Person] Make him glad to help you. -> tc_cobb_charm

# tc_cobb_pers_pass
"I heard you that day, on this landing," you say. "You asked the clerk to go easy on those two, and he turned you down. You didn't have to do that. I think you're a decent man, Cobb, and I think somebody's used you. Let her look."

He glances at the door behind him, where a child is laughing at something. "I've got a girl that age," he says. Then he opens the book on the rail. "Be quick."
-> tc_cobb_pass

# tc_cobb_intim_pass
"She handed over five silver marks," you say, and you stay exactly where you are, between him and the stair. "That's most of a month's pay. You can show her what it was for, or the two of us can walk you back to the office and you can explain to them why you won't."

Cobb looks at the stair, and then at Lyra, and swallows. "There's no call for that." He opens the book on the rail. "There. Look, if you're going to."
-> tc_cobb_pass

# tc_cobb_ins_pass
He answered too fast, and his thumb is rubbing at the corner of the book.

"You collected from her for years," you say. "Was she ever late? Even once?"

Cobb sighs. "No. Never." It seems to hurt him to say it out loud. "I did think it was odd. I thought maybe she'd been ill, and hadn't liked to tell me." He opens the book on the rail and starts turning pages.
-> tc_cobb_pass

# tc_cobb_charm
You murmur the words under your breath and hold his eye. Cobb's frown loosens, and he smiles at you as if you'd just bought him a drink.

"Oh, go on, then. It's only a book," he says, and opens it on the rail. Lyra raises an eyebrow at you behind his back.
-> tc_cobb_pass

# tc_cobb_pass
Lyra leans in beside him. Her aunt's page is one neat line after another, the same small sum every month, each with Cobb's mark next to it.

"There," Cobb says, and puts his finger under a line near the bottom. "Three silver marks, owing. That's the one. The rest of what you paid was for the months since she died. That part was real."

"That isn't your writing," you point out. "Yours slopes. This is all upright."

"No, it isn't mine." He bends closer. Then he pulls a folded slip from the back of the book and lays it next to the line. "This is a receipt for a room I had cleared. The man signs for his money."

The letters match, down to the hook on the G. [i]J. Grell.[/i]

Lyra is reading the date. "That's six days before she died," she says slowly.

"So he put her down for a debt while she was still alive," you say. "Then when she died, everybody was talking about the rent."

Cobb has gone grey. "Are you telling me he killed her?" He looks at Lyra. "I stood here and told you she was behind. I swear to you, I didn't know."

She's gripping the rail hard. "I know you didn't."

=== Let Cobb turn to the newest page…
-> tc_cobb_pass_ede

# tc_cobb_pass_ede
Cobb turns to the newest page in the book, and his hand stops. "There's another one," he says. "It's the same writing. Four silver marks, against Ede Marrick."

? not tc_knows_next: "Ede?" Lyra looks round at the door where the child is laughing. "Is she behind?"

? not tc_knows_next: "She pays me on the day, and she calls me names while she does it." He wets his lips. "She's never been late in her life."

? not tc_knows_next: "Then he's going to kill her," you say. "That's what he did last time. The debt goes in first."

? tc_knows_next: "We thought he was after her," you say. "Now we know he's already started."

"Give me my aunt's page," Lyra says.

Cobb takes a small knife out of his apron. He cuts the page out along the stitching, very carefully, and holds it out to her. "If they ask me, I'll say I spilled soup on it. What do I do about Ede?"

"Act like you haven't seen it," you tell him. "If he finds out we're looking at him, he'll run, or he'll go to her tonight."

set tc_proof_book
set tc_knows_next

- Walk back down to the lanes with Lyra. -> tc_leads

# tc_cobb_pers_fail
"There are two children living up here who nearly ended up on the street over a line in your book," you say. "Doesn't that bother you?"

"It bothers me every night," he snaps. "Do you think I like this? I did everything I could for those two."
-> tc_cobb_fail

# tc_cobb_intim_fail
"She paid you five silver," you say, stepping closer. "I think that buys her a look."

Cobb steps back, and his voice goes up. "Are you threatening me? There's people all along here. I've only got to shout." Two doors down, somebody opens a shutter to see what the noise is.
-> tc_cobb_fail

# tc_cobb_ins_fail
"You don't like this any more than she does," you say. "I can see it on your face."

"What you can see is a man who wants his supper," Cobb says. "I've got nine more doors to knock on."
-> tc_cobb_fail

# tc_cobb_fail
set tc_warned
He shuts the book. "Look. I'm sorry about your aunt, Lyra. I am. If you think there's a mistake in here, I'll ask the man who cleared up after her. He might know something."

"Don't ask him," Lyra says sharply.

"It's no trouble. I'll see him tomorrow." He squeezes past you and goes down the stair, shaking his head.

Lyra waits until he's out of earshot. "He means Grell. He's going to walk up to Grell and tell him we were asking."

"Then we'll have to be quick," you tell her.

- Walk back down to the lanes with Lyra. -> tc_leads

# tc_ede
set tc_tried_ede
[b]◈ EDE MARRICK'S ROOM[/b]

Lyra knocks twice and lets you both in. It's one room, with one bed and one window, and fishing nets hang from every beam. A boy and a girl sit on the floor winding twine onto a stick. The girl has Lyra's black hair, cut short, and she looks you up and down before she goes back to her winding. The boy stares at you with his mouth open.

"Wipe your feet," says the old woman by the window. She's human, close to seventy, with a straight back and swollen knees, and she goes on mending the net in her lap while she talks. "Who's this, then?"

"This is ${name}. He's a friend of mine," Lyra says. "${name}, that's Ede. And that's Nell, and Pip."

set tc_met_ede
"Have you ever fought a bear?" Pip asks you.

"Do I look like I'd win?"

He thinks it over. "No," he says, very kindly.

"He's the one who lent us the rent," Nell tells him, and then she looks up at you. "Lyra told me. Thank you."

"You're welcome," you say. "That's good winding. I'd have it round my ears by now."

=== Wait while Lyra sends the children out for buns…
-> tc_ede_ask

# tc_ede_ask
Lyra waits until she can hear their feet on the stair. "Ede. I need to ask you about the morning Anneth died."

"Oh, here we go." Ede jerks a knot tight. "I've told you, I was asleep. Let the poor woman rest, and see to those children."

"You're up before anybody in this building," says Lyra.

"Well, that day I wasn't."

- if tc_knows_next: "Ede, he's coming for you next." -> tc_ede_next
- "You're frightened. Let us deal with him." [Persuasion DC 12] -> pass: tc_ede_pers_pass | fail: tc_ede_pers_fail
- Watch her while she talks. [Insight DC 12] -> pass: tc_ede_ins_pass | fail: tc_ede_ins_fail
- Sit down and help with the nets. [Sleight of Hand DC 11] -> pass: tc_ede_net_pass | fail: tc_ede_net_fail
- if known_mending: [Mending] Close the long tear in her net. -> tc_ede_mending

# tc_ede_next
? tc_proof_book: "There's a debt against your name in Cobb's book," you tell her. "Four silver. The man who wrote it in did the same to Anneth, six days before he killed her."

? not tc_proof_book: "There's a man called Grell who clears rooms for the rent office," you tell her. "He killed Anneth. Your room's the next one he means to clear."

Ede puts the net down. It takes her a moment to get her voice back. "I've never owed a copper to anyone," she says.

"Neither did Anneth," says Lyra. "Please, Ede. What did you see?"
-> tc_ede_pass

# tc_ede_pers_pass
"I'd be scared too," you say. "You're up here on your own at night, with two children to think about. I can't make you tell us. But if you do, Lyra and I will go after him, and you won't have to do anything else."

Ede looks at you for a long time. "You mean that, do you?" she says at last.

"He does," Lyra tells her.
-> tc_ede_pass

# tc_ede_ins_pass
Somebody climbs the stair outside. Ede's needle stops, and her eyes go to the lock on the door. She starts sewing again once the footsteps have gone past.

"Who are you scared of, Ede?" you ask her. "Who do you think has a key to that door?"

The needle stops again. "You notice a lot, don't you?" she says.
-> tc_ede_pass

# tc_ede_net_pass
You pull up a stool, take the loose end of the net, and find the next hole. She watches your fingers for a few knots and grunts.

"Who taught you that?" she says.

"I'm copying you. Is that one tight enough?"

"It'll do." The two of you work along the tear from both ends, and after a while she starts talking, with her eyes on the twine.
-> tc_ede_pass

# tc_ede_mending
You lay your hand over the long tear in her net and whisper. The broken cords find each other and close up, one after the next, until the mesh hangs whole.

Ede holds it up to the window. "That was two days' work," she says, and puts it down on the bed. "All right. Sit down. I can't very well throw you out now."
-> tc_ede_pass

# tc_ede_pass
"I was up," Ede says. "I'm always up. It was still dark, and I heard her door, so I looked out." She nods at the gap beside the hinge. "A man came out with a bundle under his arm. I could hear scissors clinking in it. And then he locked her door behind him, with his own key. I thought, he's from the rent office, they must have sent him for something. And then Nell started screaming."

Lyra has gone very still. "Why didn't you tell me?"

"Because he's got a key, girl!" Ede's voice cracks. "If he's got one for her door, he's got one for mine. What was I going to do, hit him with a net?"

"You should never have had to sit here with that on your own," you say. "Have you told anybody else?"

"Nobody. Only that nice man who came round about my rent." She frowns. "He was ever so kind. He asked if I'd been sleeping badly since Anneth died, and I said yes, and I told him why."

"What did he look like, Ede?"

"Fifty or so. Grey hair, very clean." She looks from you to Lyra. "Why are you looking at me like that?"

"That was him," says Lyra. "That's the same man."

set tc_ede_told

=== Give Ede a moment…
-> tc_ede_pass_end

# tc_ede_pass_end
Ede sits with her hands in her lap. Then she says a word that would make a sailor blush, and wipes her eyes with her sleeve. "I made him tea," she says.

"He fooled everybody else as well," you tell her. "Put a chair under that door handle at night, and only open it to Lyra."

"And if he comes back about the rent?"

"You're ill in bed, and he can come back tomorrow," Lyra says.

"I've never been ill in my life." She picks up her needle again.

=== Step out onto the landing with Lyra…
-> tc_ede_landing

# tc_ede_landing
? not tc_knows_next: "He knows she saw him," Lyra says, as soon as the door is shut. "He's going to kill her, ${name}. She told him herself."

? tc_knows_next: "So that's why he picked her," Lyra says, as soon as the door is shut. "She told him herself, over a cup of tea."

"Would the Watch believe her?" you ask.

"He clears rooms for a living. He'll say the office sent him." She looks back at the door. "We'll have to catch him doing it."

set tc_knows_next

- Walk back down to the lanes with Lyra. -> tc_leads

# tc_ede_pers_fail
"You don't have to be frightened," you say. "We can help you."

"Can you?" She jabs the needle through the mesh. "And when you've gone home tonight, who's helping me then? Get out. Go on."
-> tc_ede_fail

# tc_ede_ins_fail
You watch her face, and all you can see is an old woman losing her temper.

"What are you staring at?" she says. "If you've come here to gawp at me, you can do it from the landing."
-> tc_ede_fail

# tc_ede_net_fail
You pull up a stool and pick up the loose end. The first knot slips. The second one pulls the mesh crooked, and Ede takes the whole thing out of your hands.

"That's an hour I'll spend putting that right," she says. "Leave my nets alone, and leave me alone."
-> tc_ede_fail

# tc_ede_fail
"Ede, please," says Lyra.

"No. I'm feeding those two and minding my own business, and you should try it." She points at the door with her needle. "They'll be washed and in bed by dark, same as always. Goodbye."

Out on the landing, Lyra leans on the rail. "She saw something," she says. "She's never thrown me out before."

"She's scared stiff," you say. "I don't think it's you she's angry with."

- Walk back down to the lanes with Lyra. -> tc_leads

# tc_lantern
set tc_tried_lantern
[b]◈ LAMP STAIR[/b]

Lyra stops you a few doors short of the black lamp. She holds out an old iron door key. "Angel's got a jar of these," she says. "Look at his keys, if you get the chance. And if you can get one off him, leave him this so he doesn't notice."

"Where are you going to be?"

"Right here, hating every minute of it." She pulls her hood up. "Be careful, ${name}."

=== Go down the cellar steps to the card table…
-> tc_lantern_table

# tc_lantern_table
[b]◈ THE BLACK LANTERN[/b]

You find him at the card table. The others are hunched over their hands, and he sits up straight, a slim human man of about fifty with a clean collar and grey hair combed flat. A big ring of keys lies next to his cup, and every key has a chalk mark on it. He's losing, and he pays up with a smile.

You take the empty stool beside him and put your coppers in.

"You're brave," he says pleasantly. "The man sitting there before you lost his boots."

"Did he at least get to finish his drink?" you ask, and he laughs.

? not known_mage_hand and not has_lockpick_set: You play a few hands. The keys are close enough to touch.

? known_mage_hand: You play a few hands. The keys are close enough to touch, and Mage Hand could work one loose under cover of the table.

? has_lockpick_set: You know locks. One look at his ring tells you Angel's key is cut close enough to pass, until he tries it in a door.

// Advantage on the key with Mage Hand.
- Swap the key with the freshest mark for Angel's. [Sleight of Hand DC 14] -> pass: tc_lantern_key_pass | fail: tc_lantern_key_fail
- Get a good look at the marks on the keys. [Perception DC 13] -> pass: tc_lantern_look_pass | fail: tc_lantern_look_fail
- Buy him a drink and ask about his work. [Deception DC 13] -> pass: tc_lantern_talk_pass | fail: tc_lantern_talk_fail

# tc_lantern_key_pass
set tc_has_key
One chalk mark is brighter than the rest. You wait until he's busy sorting his cards, and reach across for the jug. When your hand comes back, his key is in your palm and Angel's is on his ring.

"Can I fill that for you?" you ask him, with the jug in your other hand.

"You're very kind," says Grell, and holds out his cup.

You lose two more hands so it looks right, and say goodnight.

=== Go back up to Lyra…
-> tc_lantern_street_mark

# tc_lantern_look_pass
He shifts the ring to make room for his cup, and you get a clear look. Most of the marks are old and half rubbed off. One is fresh: a circle with two lines through it.

You lose two more hands so it looks right, and say goodnight.

=== Go back up to Lyra…
-> tc_lantern_street_mark

# tc_lantern_street_mark
[b]◈ LAMP STAIR[/b]

Lyra steps out of a doorway. "Are you all right? Did you get anything?"

? tc_has_key: You open your hand and show her the key. "I got this. It had the newest mark on his ring, a circle with two lines through it. Have you seen that before?"

? not tc_has_key: "He's got a chalk mark on every key," you tell her. "The newest one's a circle with two lines through it. Have you seen that before?"

Lyra's face changes. "The rent office paints those on the doorframes. That one's on Ede's. I walk past it every day."

? not tc_knows_next: "Is she moving out? Is she ill?"

? not tc_knows_next: "There's nothing wrong with her." She's already looking up at the gangways. "She's not dead, ${name}. Why would he have her key out, if she's not dead?"

? not tc_knows_next: "Because he thinks she's going to be," you say.

? tc_knows_next: "Then he's ready to do it," you say.

-> tc_lantern_pass

# tc_lantern_talk_pass
You fill his cup. "That's a lot of keys," you say. "You're either a gaoler or a very popular man."

That makes him smile. "I clear rooms. When somebody passes on, the rent office sends me in to tidy up."

"That can't be much fun. Is it busy?"

"It comes and goes." He sorts his cards into order. "I've one more to do this month, and then I'm having a rest. An old net-mender, up on the gangways."

"I'm sorry to hear it. When did she die?"

Grell takes a sip of his drink. "She hasn't been sleeping well," he says. Then he smiles at you. "It's your turn."

Your mouth has gone dry. You play your turn, lose two more hands so it looks right, and say goodnight.

=== Go back up to Lyra…
-> tc_lantern_street_talk

# tc_lantern_street_talk
[b]◈ LAMP STAIR[/b]

Lyra steps out of a doorway. "Are you all right? Did you get anything?"

"He says he's got one more room to clear this month," you tell her. "An old net-mender's, on the gangways. I asked him when she died, and he told me she hasn't been sleeping well."

? not tc_knows_next: Lyra stares at you. "That's Ede. Ede's alive, ${name}. The kids are asleep in her bed right now."

? tc_knows_next: "He said that to you? Over a card game?" Lyra looks sick. "He's talking about Ede like she's already dead."

-> tc_lantern_pass

# tc_lantern_pass
set tc_knows_next
She takes a step toward the black lamp, and you catch her sleeve.

"He's right there," she says. "He's sitting right there."

"And he'll be there tomorrow, because he thinks he's safe," you tell her. "Get Ede to put a chair under her door tonight. Then let's catch him at it, so he can't talk his way out."

It takes her a while to look away. "You'd better be right about this," she says.

- Walk up Lamp Stair with Lyra. -> tc_leads

# tc_lantern_key_fail
You reach across for the jug, and your sleeve catches the ring. The keys slide off the table and hit the floor. Grell has them back in his hand before you can bend down.

"Easily done," he says, and hooks the ring onto his belt.
-> tc_lantern_fail

# tc_lantern_look_fail
You lean in to see the marks better. When you look up, Grell is watching you do it.

"Are you fond of keys?" he asks, and hooks the ring onto his belt.
-> tc_lantern_fail

# tc_lantern_talk_fail
You fill his cup. "That's a lot of keys. What do you do with them all?"

"This and that," says Grell. "What about you? Who are you here with?" He listens very politely while you make something up, and then he hooks the ring onto his belt.
-> tc_lantern_fail

# tc_lantern_fail
set tc_warned
He finishes his drink, and turns on his stool to take a proper look at you: your face, your hair, how tall you are. "I'll know you again," he says. "Goodnight."

The man with the scuffed book watches him go up the steps. Then he looks at you, and moves on to the next table.

=== Go back up to Lyra…
-> tc_lantern_fail_street

# tc_lantern_fail_street
[b]◈ LAMP STAIR[/b]

Lyra catches your arm. "He went right past me, and he was walking fast. What happened?"

"He knows somebody's interested in him now," you tell her. "I'm sorry. I made a mess of that."

She watches the corner he went round. "You got closer to him than I have," she says after a moment. "Come on. Before he comes back for another look at you."

- Walk up Lamp Stair with Lyra. -> tc_leads

# tc_late_night
set tc_late
set tc_ede_hurt
[b]◈ THE UPPER GANGWAYS[/b]

Lyra is sitting on the top step with a heel of bread in her hand. "I've been sitting up here ever since Ede threw us out," she says. "I only went down to get something to eat. Ten minutes. Sit with me, if you want. I could do with..."

Bare feet come pounding along the boards. It's Nell, in her nightshirt. "Lyra! There's a man! There's a man in Ede's room, and he's hurting her!"

Lyra drops the bread and runs.

=== Run after her…
-> tc_late_room

# tc_late_room
[b]◈ EDE MARRICK'S ROOM[/b]

The bed has been dragged crooked, and a pillow lies on the floor. Ede is on her back beside it, breathing hard, with one arm bent the wrong way. Pip is under the table with his hands over his ears. At the window a slim, grey-haired man has one leg over the sill. He gives you a polite little nod, and drops out of sight.

"Go!" Ede gasps. "Don't stand there looking at me! Go and get him!"

Nell is already on her knees beside her. Lyra looks at them, and then at you. "We asked three people, and we still got here too late," she says. "Come on!"

// No hired man on this path, whatever tc_warned says. The chase is at disadvantage.
=== Go out of the window after him…
-> tc_chase

# tc_bait
"So he's going to kill Ede," Angel says, when you've told her all of it. "When?"

"That's the trouble," you say. "It could be tonight, or it could be next week. We can't sit on that landing for ever."

Lyra sits up. "What if we pick the night? What if he heard she was going to the Watch?"

Angel smiles slowly. "I can have that all over the Lantern before the cards are dealt. Poor old Ede Marrick saw something the night her neighbour died, and she's going to tell the Watch in the morning."

"Then he'd have to come tonight," you say. "And we'd be in her room waiting for him."

"We'd need Ede to lend it to us." Lyra pulls a face. "I'll ask her. You can stand in front of me."

-> tc_bait_menu

# tc_bait_menu
- once: "What do you want to do when we've got him?" -> tc_bait_ask
- if not weather_storm: "Let's do it tonight." [Goes straight to nightfall] -> tc_bait_ede
- "Let me get ready first. We'll pick another night." -> tc_bait_wait

# tc_bait_ask
"Say it works," you say. "We've got him, and it's just the three of us in there. What do you want to happen then?"

Lyra leans on the wall by the window. "A month ago I'd have told you I want him dead."

"And now?"

"I still want him dead. But I keep thinking about Nell asking me what I did." She shakes her head. "I don't know, ${name}. Ask me again when I'm looking at him."
-> tc_bait_menu

# tc_bait_wait
"All right. I'll sleep on Ede's floor until you're back," says Lyra. "Don't be too long. She snores."

"And come and see me before you start," says Angel. "I have to know which night to open my mouth."

// The trap stays on the talk over the shop, by day. In a storm or blizzard the option is hidden and Lyra says nobody would cross the boards in that.
- Come back when you're ready. -> tc_leads_talk

# tc_bait_ede
set tc_stage = ready
[b]◈ EDE MARRICK'S ROOM[/b]

? not tc_met_ede: An old woman looks up from the fishing net in her lap. She's human, close to seventy, with a straight back and swollen knees. On the floor beside her, a black-haired girl and a small boy are winding twine onto a stick. "Ede, this is ${name}," says Lyra. "That's Nell, and that's Pip. Kids, go and play on the landing for a bit."

? tc_met_ede: Lyra sends the children out to play on the landing, and tells Ede what you want.

set tc_met_ede
"You want to do what?" says Ede.

"Borrow your bed," says Lyra. "Just for tonight."

"So a murderer can come in here and find you in it?"

"That's the idea," you say. "You'll be at the Open Hand with the children, behind a locked door. Angel's making up a bed for you."

? not tc_ede_told: Ede puts her needle down. "It's him, isn't it?" she says in a small voice. "He came out of Anneth's that morning and locked the door after him. I saw him. And then that nice man came round about my rent, and I told him all about it." She looks up at you. "That was him too. Wasn't it?"

? not tc_ede_told: "I think so," you tell her. "He was counting on you being kind to him."

Ede calls Grell several things, and the rent office several more. Then she starts packing the children's nightshirts into a basket. "If he bleeds on those nets," she tells you, "you're buying me new ones."

=== Wait for dark…
-> tc_night

# tc_night
[b]◈ EDE MARRICK'S ROOM[/b]

Lyra has put out the lamp. In the light from the landing you can make out the bed against the wall, the nets hanging from the beams, the door with its old lock, and the window that opens onto the boards.

? weather_wet: Rain drips off the eaves outside, loud enough to cover a footstep.

"I talked to the lookouts," she whispers. "Ede mends their nets for free. They're all going to be watching the canal tonight."

? not tc_warned: She puts her eye to the gap beside the hinge. "Nobody yet. Where do you want me?"

? tc_warned: She puts her eye to the gap beside the hinge, and swears under her breath. "He's down in the lane, and he's brought somebody. A big man with a club. They're looking at every window, ${name}. He's expecting trouble. Where do you want me?"

-> tc_night_menu

# tc_night_menu
// If tc_warned, every roll here is at disadvantage. A quick short rest is offered here too, when he isn't already in the lane.
- once if not tc_warned: Sit with Lyra for a while. -> tc_night_sit
- if tc_has_key: Let him in, then lock him in with his own key. -> tc_app_lock_key
- if has_padlock and not tc_has_key: Let him in, then padlock the door behind him. [Uses the Padlock] -> tc_app_lock_padlock
- if not tc_has_key: Let him in, then lock it behind him. [Sleight of Hand / Athletics DC 14] -> pass: tc_app_lock_pass | fail: tc_app_lock_fail
- Put Lyra in the bed and stand behind the door. [Stealth DC 13] -> pass: tc_app_bed_pass | fail: tc_app_bed_fail
- if known_minor_illusion: [Minor Illusion] The same, with Ede's snoring. [Stealth DC 13, Advantage] -> pass: tc_app_bed_snore | fail: tc_app_bed_fail
- Jump him at the top of the stair. [Athletics / Acrobatics DC 13] -> pass: tc_app_stair_pass | fail: tc_app_stair_fail
- Stand on the landing and face him. [Fight] -> tc_app_direct

# tc_night_sit
You sit down against the wall under the nets. Lyra slides down next to you with her bow across her knees. Two floors below, somebody's baby is crying.

"If this goes wrong, get Nell and Pip out of the city," she says. "Angel knows where."

"You can take them yourself," you tell her. "But yes. I would."

She bumps your shoulder with hers, and goes back to watching the door.
-> tc_night_menu

# tc_app_lock_key
set tc_locked_in
-> tc_app_lock_wait

# tc_app_lock_padlock
set tc_locked_in
set tc_used_padlock
-> tc_app_lock_wait

# tc_app_lock_wait
You leave Ede's door on the latch and wait across the landing, in Anneth's doorway. Lyra goes out along the boards to the window and fits an arrow to her string.

You hear him before you see him. He walks on the edges of the boards, where they creak less. He tries the handle, finds it open, and slips inside.

=== Cross the landing and shut the door…
-> tc_app_lock_shut

# tc_app_lock_shut
set tc_outside
? tc_used_padlock: You pull the door to, drop the padlock through the two iron rings on the frame, and snap it shut.

? not tc_used_padlock: You pull the door to and turn his own key in the lock.

Inside, the footsteps stop. Then they come back to the door, fast. A key scrapes in the lock, and scrapes again.

? not tc_used_padlock: "That one's out of a jar," you tell him through the wood. "I've got yours."

? tc_used_padlock: "Your key won't help you," you tell him through the wood.

The shutter bangs open on the far side, and then you hear Lyra. "Sit down on the bed," she says. "I can't miss from here."

The bed creaks.

? tc_warned: Down in the lane, the big man takes one look at Lyra's bow and runs.

=== Open the door…
-> tc_talk

# tc_app_lock_pass
set tc_outside
You leave Ede's door on the latch and wait across the landing, in Anneth's doorway. Lyra goes out along the boards to the window and fits an arrow to her string.

You hear him before you see him. He walks on the edges of the boards, where they creak less. He tries the handle, finds it open, and slips inside.

You're across the landing in three steps. You haul the door shut, turn Ede's key, and leave it in the lock so that his won't fit. He throws his weight against the wood, and you lean on it until he stops.

The shutter bangs open on the far side, and then you hear Lyra. "Sit down on the bed," she says. "I can't miss from here."

The bed creaks.

? tc_warned: Down in the lane, the big man takes one look at Lyra's bow and runs.

=== Open the door…
-> tc_talk

# tc_app_lock_fail
You leave Ede's door on the latch and wait across the landing, in Anneth's doorway. He comes at last, walking on the edges of the boards where they creak less, and slips inside.

You run for the door and shove Ede's key into the lock, and it sticks halfway round. Inside, the footsteps stop. By the time the key turns, the shutter has banged open and Lyra is shouting.

"He knocked me flat! ${name}, he's on the boards!"

=== Run after him…
-> tc_chase

# tc_app_bed_snore
set tc_snore
-> tc_app_bed_pass

# tc_app_bed_pass
You leave the door on the latch. Lyra gets into Ede's bed with her boots on and pulls the blanket up over her hair, and you stand flat against the wall behind the door.

? tc_snore: You give the bed a snore, an old woman's snore with a whistle at the end of it. The blanket shakes. You think Lyra is trying to hold in a laugh.

The handle turns. The door opens as far as your shoulder, and closes again. Grell stands there and listens. Then he picks up the spare pillow from the foot of the bed, plumps it between his hands, and leans over.

"Get off me!" says Lyra, and kicks him in the chest.

- "Drop it, Grell. You're not getting out." [Intimidation DC 13] -> pass: tc_app_bed_yield | fail: tc_app_bed_bolt
- Go for him while his back's turned. [Fight, with surprise] -> tc_app_bed_jump

# tc_app_bed_jump
You're on him before he can turn round. The pillow goes one way and the two of you go the other, into the net racks.

? tc_warned: Out on the stair, somebody heavy starts to run.

=== Hold on to him…
-> tc_fight_surprise

# tc_app_bed_yield
He jerks round. He looks at you, standing in front of the only door. He looks at the window, and Lyra is already there with a dagger in her hand.

"You'd have to get past one of us," you tell him. "I wouldn't try her."

Grell puts the pillow down, squares it up neatly on the blanket, and sits.

? tc_warned: Feet go clattering away down the lane. His friend has decided to go home.

=== Tie his hands…
-> tc_talk

# tc_app_bed_bolt
He jerks round. He looks at you, and at the door behind you. "I think I am, you know," he says. He throws the pillow in your face, and then there's a knife in his hand.

? tc_warned: Out on the stair, somebody heavy starts to run.

=== Defend yourself…
-> tc_fight

# tc_app_bed_fail
You leave the door on the latch. Lyra gets into Ede's bed with her boots on and pulls the blanket up over her hair, and you stand flat against the wall behind the door.

The handle turns. The door opens as far as your shoulder. You shift your weight, and the board under your heel cracks like a snapped stick.

The door slams back into you. By the time you've shoved it off, he's halfway along the landing, and Lyra is fighting her way out of the blanket. "Go!" she yells. "Go, go!"

=== Run after him…
-> tc_chase

# tc_app_stair_pass
set tc_outside
[b]◈ THE UPPER GANGWAYS[/b]

You lie flat on the little roof over the stairhead, and Lyra waits below, around the corner of the building. Grell climbs slowly, trying each step before he trusts it.

He's on the last one when you drop on him. The two of you hit the landing together, with him underneath.

"Have you got him?" Lyra shouts, pounding up the stair. "${name}, have you got him?"

? tc_warned: Along the landing, the big man with the club is hauling himself up over the rail.

=== Hold him down…
-> tc_fight_surprise

# tc_app_stair_fail
set tc_outside
[b]◈ THE UPPER GANGWAYS[/b]

You lie flat on the little roof over the stairhead, and Lyra waits below, around the corner of the building. Grell climbs slowly, trying each step before he trusts it.

You let go, and a shingle comes away under your hand. He looks up. You land where he was a moment ago, and he's already over the rail and down onto the next walkway.

"He's going across!" Lyra shouts from below.

=== Run after him…
-> tc_chase

# tc_app_direct
set tc_outside
[b]◈ THE UPPER GANGWAYS[/b]

You stand in the middle of the landing and let him come up the stair. He's nearly at the top before he sees you.

"Joss Grell," you say.

"Do I know you?" He sounds quite friendly.

"You knew Anneth. She lived behind that door. Somebody gave you three crowns for her."

His eyes go to the door, and back to you. "I remember her," he says. "I was pleased with that one. It went very quietly." And he slides a knife out of his sleeve.

Lyra comes out of Ede's room behind you. "Say that again," she tells him.

? tc_warned: The stair creaks under somebody much heavier. His man is coming up behind him, with the club.

=== Defend yourself…
-> tc_fight

# tc_chase
? not tc_outside: [b]◈ THE UPPER GANGWAYS[/b]

set tc_outside
Grell runs well for a man of fifty, and he knows these walkways. He goes over a plank bridge, around a chimney, and under somebody's washing line.

? weather_wet: The boards are slick with rain, and every corner tries to throw you into the canal.

Ahead of him the walkway bends toward the far stair. If he reaches it, he's down in the lanes and gone. There's a gap between the roofs on your left that would cut off the corner, if you can make it across.

// One roll, once. Disadvantage if tc_late. The Jump spell clears the gap with no roll.
- Jump the gap. [Athletics / Acrobatics DC 13] -> pass: tc_chase_pass | fail: tc_chase_fail
- if known_jump: [Jump] Clear the gap in one bound. -> tc_chase_jump

# tc_chase_pass
You take the gap at a run. Your chest hits the far edge, your fingers find the gutter, and you roll up onto the walkway just as he comes around the corner.

He stops so fast he nearly falls. Behind him, Lyra has the other end of the boards.

"It's a long way down," you tell him, when you've got the breath for it. "Give it up."

Grell looks over the rail at the canal, and at the two of you. He sighs, and takes out a knife.

? tc_warned and not tc_late: The big man with the club hauls himself up over the rail next to him.

=== Defend yourself…
-> tc_fight

# tc_chase_jump
You whisper the spell and run straight at the edge. The gap goes by a long way underneath you, and your feet come down on the walkway just as he comes around the corner.

He stops so fast he nearly falls. Behind him, Lyra has the other end of the boards.

"I can do that all night," you tell him. "Give it up."

Grell looks over the rail at the canal, and at the two of you. He sighs, and takes out a knife.

? tc_warned and not tc_late: The big man with the club hauls himself up over the rail next to him.

=== Defend yourself…
-> tc_fight

# tc_chase_fail
You take the gap at a run, and your foot goes straight through the edge of the far roof. You hang on. By the time you've pulled your leg out of the hole and crawled up onto the boards, there's blood running down your shin and Grell is at the far stair.

// 1d6 damage, and it leaves at least 1 HP. The game prints the number.
[b][1d6 damage from the fall][/b]

? not tc_late: Two of Ede's lookouts are standing on the top step with a boathook held across it. "Where are you off to in such a hurry?" one of them asks him.

? tc_late: A big man in a nightshirt is standing on the top step with a boathook held across it, and half the building is on the stair behind him. "Was that you, hurting Ede?" he asks.

"Don't let him past you!" Lyra shouts. She catches up with you, out of breath, and pulls you onto your feet.

Grell looks at the boathook, and then he turns round and looks at the two of you. A knife slides out of his sleeve.

? tc_warned and not tc_late: Behind him, the big man with the club hauls himself up over the rail.

=== Defend yourself…
-> tc_fight

# tc_fight_surprise
// tc_edge = surprise: combat_player_surprise true.
-> tc_fight

# tc_fight
[b]Fight: Joss Grell[/b]

// Knifeman, HP 24, AC 13, +5, taken alive (nonlethal and leader slot 1). Lyra is the ally. The player can die.
? tc_warned and not tc_late: [b]His hired man joins him, with a club.[/b]

- You win. -> tc_fight_after
- You run from the fight. -> tc_fight_fled
- You die. [Death screen] -> start

# tc_fight_after
Grell goes down on his knees with one hand pressed to his side. The other one opens, and the knife drops out of it. "That's enough," he says, breathing hard. "I'm done. That's enough."

? tc_man = ran: His hired man takes one look at him and runs.

? tc_man = down: His hired man is lying on his face behind him, and he isn't getting up.

? tc_lyra_down: Lyra drags herself up off the floor, with one arm held tight against her ribs.

Lyra kicks the knife away. Her hands are shaking. "Tie him up," she says to you. "Please. Before I do something."

- if tc_outside: Get him into Ede's room and tie his hands… -> tc_talk
- if not tc_outside: Sit him on the bed and tie his hands… -> tc_talk

# tc_fight_fled
// Lyra finishes it alone. No talk, no choice and no purse.
set tc_fled
set tc_outside
set tc_ending = killed
You break away and run. Behind you there's a crash, and Lyra cries out.

When you get back to her, she's sitting against the wall with blood running down her sleeve and her dagger in her lap. Grell is lying on his face an arm's length away, and he's dead.

? tc_man = ran: His hired man has run for it.

"I shouted for you," she says. "I turned round, and you'd gone."

"I know. I'm sorry. Let me see that arm."

She holds it out, and looks the other way while you tie it up. "I wanted to ask him if Anneth woke up," she says. "I had it all ready. And then he came at me, and there wasn't time."

=== Help her up…
-> tc_end_fled

# tc_end_fled
The lanterns of the night patrol are coming along the canal, and the two of you go down to meet them.

"He came to kill Ede Marrick," Lyra tells them, "and I stopped him." She leaves out the part where you ran. They wrap him in a blanket and carry him away.

-> tc_end_patrol

# tc_talk
set tc_stage = caught
? tc_outside: [b]◈ EDE MARRICK'S ROOM[/b]

Lyra lights the lamp. Grell sits on the edge of the bed with his hands tied, and he has somehow managed to straighten his collar.

? tc_ede_hurt: A neighbour has taken the children in. Two more are carrying Ede down to the healer on a door, and you can hear her telling them how to do it.

"You must be the niece," he says to Lyra. "You've got her hair."

She slaps him so hard that the bed shakes. "You don't talk about her hair," she says.

"No. I beg your pardon," says Grell.

-> tc_talk_menu

# tc_talk_menu
- once: "Who paid you to kill Anneth?" -> tc_talk_paid
- once: "Why did you say she owed money?" -> tc_talk_debt
- once: "And Ede? What did she ever do to you?" -> tc_talk_ede
- once: Let Lyra ask him what she wants to know. -> tc_talk_wake
- once: Search him. -> tc_talk_search
- "I've heard enough. Lyra?" -> tc_choice

# tc_talk_paid
"We've seen your name in Severin Morvath's accounts," you say. "Three crowns. I want to hear you say what they were for."

"For her aunt. He wanted it to look natural." He tells you as if you'd asked him the price of fish. "And I was to bring him whatever thread was in her workbox."

"Didn't you want to know why?"

"I've found it's better not to. He said she was a spinner, and she'd become a problem. I thought perhaps she'd stolen from him."

"She made thread," says Lyra. "She sat up half the night making thread, so her children could eat."

"Well," says Grell. "He didn't tell me that."

-> tc_talk_menu

# tc_talk_debt
"She never owed that money," you say. "You sat down and made it up, days before you touched her. What for? You'd already been paid."

"So that nobody would ask." He looks pleased to be asked. "People ask about a murder. Nobody asks about rent. They think she worried herself to death, and then they want to know who's getting the room."

"You say that like you've had practice. How many others are there?"

Grell looks at the lamp. "I'd sooner not say," he tells you.

-> tc_talk_menu

# tc_talk_ede
"She's an old woman who mends nets," you say. "She made you tea."

"She did. It was very good tea." He sounds sorry about it. "But she'd seen me come out of there, and she told me so herself. I couldn't leave it, could I? She talks to everybody."

"She's looked after those children every day since you killed their mother," Lyra says. "Where did you think they were going to sleep tomorrow?"

"I hadn't thought about it," says Grell.

? tc_late: "They were in here," you tell him. "Nell saw you. She's nine."

? tc_late: For the first time, he looks away.

-> tc_talk_menu

# tc_talk_wake
You look at Lyra. She's standing with her back against the wall, and it takes her two tries to get it out.

"Did she wake up?"

"No," says Grell.

"Don't you lie to me."

"I'm not. She was tired. She slept through all of it." He thinks about it. "The little girl turned over in the next room, so I waited until she'd settled. Then I finished, and I went home."

Lyra turns round and puts her forehead against the wall. You move between her and the bed, so that he can't look at her.

"You knew they were in there," you say to him. "You heard her, and you carried on."

"I was very quiet," says Grell.

-> tc_talk_menu

# tc_talk_search
set tc_purse
You go through his clothes while Lyra watches his hands. He's got lockpicks in a leather roll, and a purse with a gold crown and two silver marks in it.

? tc_has_key: You take the key ring off his belt. Angel's old key is still on it.

? not tc_has_key: You take the key ring off his belt too.

"Is this what's left of your three crowns?" you ask him.

"I'm not very good at cards," says Grell.

[b][1 Gold Crown, 2 Silver Marks and a Lockpick Set gained][/b]

-> tc_talk_menu

# tc_choice
Lyra takes you over to the window and lowers her voice.

"I want to kill him," she says. "I've thought about it every night for months. I could do it right now, and go home and sleep." She looks back at the bed. "And then Nell's going to ask me what happened to him. She asks about everything. And I'd have to tell her I killed a man with his hands tied."

? tc_proof_book: She touches the folded page inside her jerkin. "And we've got this. They'd have to listen to us."

? not tc_proof_book: "But if we take him in, what have we got?" she says. "They'll have him for Ede. Who's going to believe us about my aunt?"

"What do you think?" she asks you. "Be honest."

- if lyra_bond_high: "Take him to the Watch." -> tc_choice_watch_yes
- if not lyra_bond_high and tc_proof_book: "Take him to the Watch." [Persuasion DC 11] -> pass: tc_choice_watch_yes | fail: tc_choice_watch_no
- if not lyra_bond_high and not tc_proof_book and tc_ede_told: "Take him to the Watch." [Persuasion DC 12] -> pass: tc_choice_watch_yes | fail: tc_choice_watch_no
- if not lyra_bond_high and not tc_proof_book and not tc_ede_told: "Take him to the Watch." [Persuasion DC 14] -> pass: tc_choice_watch_yes | fail: tc_choice_watch_no
- "I won't stop you." -> tc_choice_kill
- "It's up to you. I'm with you either way." -> tc_choice_hers

# tc_choice_watch_yes
"Take him to the Watch," you say. "You asked me, so that's what I think. Nell's lost her mum, and she's going to want to know what you did tonight. I'd like you to be able to tell her."

Lyra wipes her nose on her wrist. She looks at the bed for a while.

"She'd know if I lied to her," she says. "She always knows." Then she walks back to him and pulls him up by the arm. "Get up. You're going for a walk."

- if tc_proof_book: Walk him up to the Port Watch… -> tc_end_court
- if not tc_proof_book: Walk him up to the Port Watch… -> tc_end_court_weak

# tc_choice_watch_no
"Take him to the Watch," you say. "He's caught. Let them do the rest of it."

"When she died, they didn't even send anyone." She puts her hand on your arm for a moment. "I did ask you, and I know you mean it. But I can't hand him over and go home and wonder. I'm sorry."
-> tc_end_killed

# tc_choice_kill
"I won't stop you," you tell her. "I heard what he said. If she'd been my family, I'd want to do it too."

Lyra nods slowly. "You can wait outside, if you want. I won't think any less of you."

"I'll stay."
-> tc_end_killed

# tc_choice_hers
"I can't decide that for you," you say. "She was your aunt. Whatever you do, I'm with you, and I'll sit next to you when you tell Nell."

? tc_proof_book: Lyra takes the page out and looks at it. "I want them to read this out," she says. "I want somebody to stand up in front of people and say what he did to her." She folds it up again, and walks back to the bed. "Get up, Grell. We're going to the Watch."

? not tc_proof_book: "They'd never even say her name," says Lyra. "He'd stand up there and talk about Ede, and nobody would know there was ever anyone else." She shakes her head. "No. I can't do that."

- if tc_proof_book: Walk him up to the Port Watch… -> tc_end_court
- if not tc_proof_book: Stay with her. -> tc_end_killed

# tc_end_killed
set tc_ending = killed
Grell sees her face when she turns round. "I can pay you," he says. "I can get you more than three crowns."

"Her name was Anneth," says Lyra.

She does it with her dagger, and she does it quickly. Afterwards she cuts the cord off his wrists, and drops it out of the window into the canal.

=== Follow her out to the stair…
-> tc_end_killed_after

# tc_end_killed_after
[b]◈ THE UPPER GANGWAYS[/b]

She sits down on the top step, and you sit down next to her. She's looking at her hands.

"I thought I'd feel better," she says. "I do, a bit. I feel sick as well."

"I'd worry about you if you didn't."

"Stay here a minute. You don't have to say anything."

You stay until the lanterns of the night patrol come along the canal, and the two of you go down to meet them. A man broke into Ede Marrick's room to kill her, Lyra tells them, and you stopped him. They wrap him in a blanket and carry him away.

? tc_man = down: They come back for the one with the club.

-> tc_end_patrol

# tc_end_patrol
? tc_ede_hurt: "Is the old lady all right?" one of them asks you. "She will be," you say. "Go and look at what he did to her arm, if you want to know what sort of man he was."

? not tc_ede_hurt: "We'll want a word with the old lady," one of them says. "She'll want one with you," says Lyra.

// lyra_bond +4, or +1 if tc_fled. The last scene opens two days later, from Morning to Dusk.
=== Two days later, climb the gangway stair…
-> tc_home

# tc_end_court
set tc_ending = court
[b]◈ THE PORT WATCH[/b]

It's a long walk up to Civic Heights, and Grell says good evening to everybody you pass. At the gatehouse a sentry opens the hatch, holds up his lantern, and looks at the three of you.

"This is Joss Grell," you tell him. "He went to kill an old woman in Dredge-End tonight, and we caught him at it. He's killed another one before her, for money."

? tc_man = down: "There's another one lying up on the gangways," you add. "He came at us with a club."

"That's a lot to say about somebody," says the sentry. "Can you prove it?"

Lyra unfolds the page and holds it up to the lantern. "That's my aunt's rent. Her name was Anneth. That line there is his writing. He put her down for a debt, and six days later he killed her. And there's a man called Simeon Penn who's got the accounts of the one who paid him. He'll come and swear to them."

The sentry reads it twice, moving his lips. Then he looks at Grell. "Is that your writing?"

"It does look like it," Grell admits.

"Sergeant!" the sentry shouts over his shoulder. "Sergeant, you'll want to see this!"

=== Wait with Lyra until they take him in…
-> tc_end_court_after

# tc_end_court_after
Lyra watches until the cell door has closed behind him. Then she lets go of your sleeve.

"They wrote her name down," she says. "He asked me how to spell it."

"I saw. You did that really well."

"I'd have gone down to the Lantern with a knife, if you hadn't talked me out of it." She blows out her cheeks. "Come on. I've got to go and wake Angel up, and she's going to be horrible about it."

[b][Heroic Inspiration +1][/b]

// lyra_bond +6. The last scene opens two days later, from Morning to Dusk.
=== Two days later, climb the gangway stair…
-> tc_home

# tc_end_court_weak
set tc_ending = court_weak
[b]◈ THE PORT WATCH[/b]

It's a long walk up to Civic Heights, and Grell says good evening to everybody you pass. At the gatehouse a sentry opens the hatch, holds up his lantern, and looks at the three of you.

"This is Joss Grell," you tell him. "He went to kill an old woman in Dredge-End tonight, and we caught him at it. He's killed another one before her, for money."

? tc_man = down: "There's another one lying up on the gangways," you add. "He came at us with a club."

"The one tonight, I can do," says the sentry, writing. "You both saw it?"

"We both did."

"And the other one?"

"My aunt. Anneth," says Lyra. "He told us. He sat there and told us all about it."

"I was frightened," says Grell. "I'd have said anything."

The sentry scratches his neck. "Have you got something on paper? Anything?"

"He wrote a false debt against her in the rent book," you say. "The office has got it. You'd have to be quick."

"I'll send somebody in the morning," the sentry says, and he seems to mean it.

=== Wait with Lyra until they take him in…
-> tc_end_court_weak_after

# tc_end_court_weak_after
"In the morning," says Lyra, as you walk back down the hill. "The office will have that page on the fire by breakfast."

"Maybe they won't have heard yet."

"They'll have heard." She walks on for a bit. "He'll go down for Ede. That's something. I just wanted them to say my aunt's name."

"We'll say it," you tell her.

She puts her arm through yours, and leaves it there all the way to the bottom.

// lyra_bond +2. The last scene opens two days later, from Morning to Dusk.
=== Two days later, climb the gangway stair…
-> tc_home

# tc_home
set tc_stage = done
set tc_finished
[b]◈ ANNETH'S ROOMS[/b]

The door across the landing from Ede's stands wide open, and so does the window. There's a big loom in the first room, and a pot of something with onions in it on the hearth. Lyra is on her knees, scrubbing the floor.

? tc_fled: She's doing it one-handed. Her other arm is wrapped in a clean bandage.

"You came!" says Pip, and runs at your legs.

Lyra gets up and dries her hands. "We've moved back in. All of us. I told Angel she can have her loft back."

? not tc_ede_hurt: "She's scrubbed that bit twice," says Ede, from the good chair. "Sit down, before she starts on you."

? tc_ede_hurt: "Ede's in bed across the way," she says. "Her arm's in two splints, and she's running the whole building from her pillow. You're to go in and see her after, and bring something sweet."

? tc_ending = court: "They've had the hearing," she goes on. "Simeon swore to the accounts. He was shaking like a leaf. And then the magistrate read my aunt's page out, all of it, with her name and the date." She has to stop for a moment. "Hard labour, for life. For her and for Ede."

? tc_ending = court_weak: "They've had the hearing," she goes on. "Fifteen years' hard labour, for Ede. They sent for the rent book, and somebody had cut my aunt's page out of it. The office says it was never there." She wrings the cloth out, hard. "He'll be an old man when he gets out. I'll still know his face."

? tc_ending = killed and not tc_ede_hurt: "The Watch came and talked to Ede," she says. "She gave them such an earful that they thanked me and left."

? tc_ending = killed and tc_ede_hurt: "The Watch went in to see Ede," she says. "They took one look at her, and then they shook my hand."

=== Make room for somebody in the doorway…
-> tc_home_cobb

# tc_home_cobb
? tc_met_cobb: Cobb is standing there with his hat in his hands. "I won't stop long," he says.

? not tc_met_cobb: You've seen him before, on this landing: the lean man in the steward's apron, who came after Lyra for the five silver. He has his hat in his hands. "I'm Cobb," he says to you. "I won't stop long."

? tc_proof_book: "This is yours," he tells Lyra, and he counts three silver marks onto the table. "That's what he made up. The other two were rent you really owed, so I can't give you those. I would if I could."

? tc_proof_book: Lyra looks at the coins. "Did the office send you?"

? tc_proof_book: "The office doesn't know yet." He turns his hat round. "I've been through the whole book. There's four more in his writing, going back years. I'm going to see those families next. I thought you'd want to know."

? tc_proof_book: "Thank you," says Lyra. She means it, and he goes red. "Have you eaten?"

? not tc_proof_book: "I went to look for your aunt's page," he tells Lyra. "I was going to bring you back what he made up. Somebody had cut it out, and the office won't hear a word about it." He's talking to his hat. "I had that book in my hands every day, and I never once asked whose writing it was. I'm ashamed of myself."

? not tc_proof_book: Lyra looks at him for a while. "You did ask them to go easy on us," she says. "Have you eaten?"

=== Let Lyra find him a bowl…
-> tc_home_nell

# tc_home_nell
Nell is sitting by the loom with a wooden workbox on her knees. It has stood there empty since the morning her mother died. The Watch found a bundle in Grell's room, and she's putting things back where they go: the scissors, a paper of needles, a child's sleeve, half sewn.

"That was going to be for Pip," she tells you. "It's too small for him now."

"It's lovely work," you say. "Look how tiny those stitches are."

"She was good at it." Nell lays the sleeve in the box, and then she looks straight up at you. "Did he say sorry? The man?"

- "No. He didn't." -> tc_home_truth
- "He did, at the end." -> tc_home_lie
- "I think you should ask Lyra that." -> tc_home_ask_lyra

# tc_home_truth
"No," you tell her. "He didn't. I wish I could tell you he did."

Nell thinks about that. "Good," she says. "Then I don't have to forgive him." She closes the lid, and moves over to make room for you on the bench.
-> tc_home_news

# tc_home_lie
"He did," you tell her. "At the end."

Nell looks at you for a long time. "You're being nice," she decides, and she pats your hand. "It's all right. Lyra does that too."
-> tc_home_news

# tc_home_ask_lyra
"You should ask Lyra that one," you tell her. "She was there, and she'll tell you the truth."

Nell twists round. "Lyra? Did he say sorry?"

Lyra puts down the ladle. She comes over and sits on the floor in front of her. "No, love," she says. "He wasn't sorry at all."

Nell nods as if that's what she'd thought, and leans her head on Lyra's shoulder.
-> tc_home_news

# tc_home_news
=== Let Pip show you everything he owns…
-> tc_home_window

# tc_home_window
It takes a while. When he's finished, Lyra comes and leans on the windowsill next to you.

"I told Simeon I'm done," she says. "He wants to find out who that thread was for. I hope he does. I only ever wanted the man who did it."

"I think you've earned a rest from it," you say. "What are you going to do now?"

"I'm leaving the company. I've already told Vane." She says it quietly, with one eye on the children. "I only signed up so I could send money home. If I get killed on some march, those two have got nobody."

"What will you live on?"

"Angel's giving me work. She says I know good silver from bad. I ought to, I stole enough of it." She watches Nell push Pip off the bench. "I'm home every night that way. I've got to learn how to cook. Anneth could cook, and weave, and shout at me, all at once. I can just about do the shouting."

"They already do what you tell them. That's half of it."

"They do not."

-> tc_home_purse

# tc_home_purse
- if tc_purse: Give her Grell's purse for the children. [1 Gold Crown, 2 Silver Marks] -> tc_home_purse_give
- if tc_purse: Hold on to Grell's purse. -> tc_home_end
- if not tc_purse: Help her lay the table. -> tc_home_end

# tc_home_purse_give
set tc_coin_given
You put the purse down on the sill between you. "I took that off him," you tell her. "It ought to go to those two."

Lyra opens it, and then she looks up at you quickly. "${name}, that's two months' pay."

"Then Pip can have a shirt that fits him."

She laughs, and has to wipe her eyes halfway through. "I'm not going to argue with you," she says. "I'd only lose."

// lyra_bond +2.
-> tc_home_end

# tc_home_end
? not tc_fled: "I'm no good at this," Lyra says. "So I'm going to say it once, and you can't make a face." She looks at the floor, and then makes herself look at you. "You lent me five silver when you hardly knew me. You went down into Angel's cellar with me, and you came up here with me. I haven't got anyone else who'd do that. So thank you."

? not tc_fled: "You'd do the same for me."

? not tc_fled: "I would," she says. "I wouldn't have, when we met. But I would now."

? tc_fled: "I'm no good at this," Lyra says. "So I'm going to say it once, and you can't make a face." She looks at the floor, and then makes herself look at you. "You ran off and left me with him. I was really angry with you. I still am, a bit. But you lent me five silver when you hardly knew me, and you came up here when I asked you to, and he's dead, and we're home. So thank you."

? tc_fled: "I should have stayed," you tell her.

? tc_fled: "Yes, you should." She gives you a push with her good arm. "Stay next time."

"It's burning!" Nell shouts from the hearth, and it is. There's just enough for everybody once Lyra has scraped the bottom off the pot. Pip has put out a bowl and a spoon for you, and he's very strict about where you sit.

=== Stay until the bowls are empty…
-> tc_home_ring

# tc_home_ring
? not tc_ede_hurt: Cobb goes off to finish his rounds, and Ede takes the children across the landing to pick out a blanket each.

? tc_ede_hurt: Cobb goes off to finish his rounds, and Nell and Pip carry a bowl across the landing to Ede, very slowly.

Lyra shuts the door behind them. Then she lies down on the floor next to the loom, and reaches up inside the frame as far as her shoulder.

"You asked me once what I took from the Oath," she says, with her cheek on the boards.

"You told me it was something they wanted back."

"They did." A peg squeaks and comes loose. She sits up with a twist of waxed cloth in her hand. "I put it in here the night I ran. I never told Anneth. And then she went and hid that thread under the same loom, and she never told me. We were as bad as each other."

She unwraps it on her knee. It's a ring, broad and plain, made of some dark metal, and it's warm when she drops it into your palm, as if somebody had only just taken it off.

"The man I used to steal for wore that," says Lyra. "People said you couldn't put a knife in him. I've met a man who tried. He said the blade just slid off, like he'd stabbed a wet stone."

"And you stole it from him."

"He was asleep in his chair. I was showing off." She rubs one of the scars on her arm. "When Anneth died, I thought they'd come here looking for it. I thought I'd got her killed. I'd lie there every night thinking it, right up until you brought me that letter case."

"It wasn't you, Lyra."

"I know. I only know because of you." She folds your fingers shut over the ring. "So that's yours now."

-> tc_home_ring_menu

# tc_home_ring_menu
- once: "Won't the Oath want it back?" -> tc_home_ring_oath
- once: "You could sell this and never work again." -> tc_home_ring_sell
- once: "Are you sure you don't want to wear it yourself?" -> tc_home_ring_wear
- Put the ring on. -> tc_home_ring_take

# tc_home_ring_oath
"You live right on their doorstep," you say. "Won't they want this back?"

"He told everybody he'd dropped it down a drain. He'd sooner look careless than robbed." She holds up her arm, with the scars on it. "He sent one man after me, on the quiet. They're both dead now. Angel's asked around, and as far as anybody knows, it's still down there."

"And you?"

"If anybody wanted me, they'd have knocked by now." Lyra shrugs. "I'm done hiding from them."
-> tc_home_ring_menu

# tc_home_ring_sell
"I nearly did, when Cobb wanted that five silver," she says. "I'd have got a tenth of what it's worth, and all his old friends asking me where I found it. I was sitting in the barracks trying to work out who to take it to. And then you walked in with the money."

"So I owe Cobb for this."

She snorts. "Don't tell him. He'll want to write it in the book."
-> tc_home_ring_menu

# tc_home_ring_wear
"What for? I'm going to be weighing spoons for Angel," says Lyra. "You're the one who goes down holes with things living in them."

"You've got a point."

"I've got lots of points. Put it on."
-> tc_home_ring_menu

# tc_home_ring_take
set has_slipknife_ring
It's loose when you slide it on. Then the metal closes up, gently, until it fits.

Lyra picks up a spoon from the table and throws it at your head. It turns in the air a hand's width from your face, and clatters into the hearth.

"Good. It still works," she says.

"What if it hadn't?"

"It's a spoon, ${name}." She's grinning. Then she opens the door, and shouts across the landing for the children.

[b][Slipknife Ring gained: +1 Armor Class and +1 to all saving throws while worn][/b]

// Given once, on every ending. Attuned. Not for sale to anybody.
// Quest complete. Back to the Upper Gangways.
- Visit Lyra on another day. -> tc_visit_first
- See what other people say. -> tc_others
- Return to the start of the draft. -> start

# tc_visit_first
[b]◈ ANNETH'S ROOMS[/b]

"It's you," says Lyra, and steps back from the door to let you in. "Good. You can help us eat this. I made far too much."

"What is it?"

"Fish. I think." She moves a pile of washing off a stool for you. "Pip can write his name now. The P's backwards, but don't tell him, he's really proud of it."

"I'll act amazed," you promise. "Are you sleeping any better?"

"Some nights." She sounds surprised to hear herself say it. "I got all the way through, the other night. Nell had to wake me up." She pushes a bowl across to you. "What about you? Sit down and tell me where you've been. Nell's going to ask anyway, and she likes details."

-> tc_visit_menu

# tc_visit
// The repeating visit. One of the four lines shows, picked by the clock. Dusk at Anneth's rooms.
[b]◈ ANNETH'S ROOMS[/b]

[i](In the game, one of these four shows at a time.)[/i]

Nell has a little wooden frame on her knees, and she's weaving a strip of plain cloth on it about as wide as your hand. Lyra is picking burrs out of Pip's hair while he complains.

Lyra has an old bowstring in her fingers and is rubbing wax into it. She hooks a stool out for you with her foot.

Pip has built a ship out of two chairs and a blanket. You have to ask the captain for permission to come aboard.

Something is boiling over. Lyra waves you in with a wet cloth and goes back to swearing at the pot.

-> tc_visit_menu

# tc_visit_menu
- Eat with them. [~30 min] -> tc_visit_supper
- Help Pip with his letters. [~30 min] -> tc_visit_letters
- Sit and talk with Lyra for a while. [~30 min] -> tc_visit_sit
- Look round the rooms. -> tc_visit_look
- if tc_fix_wash: Heat some water and have a bath in the back room. [~30 min] -> tc_visit_bath
- if not tc_fix_shutter: Help Lyra hang the new shutter. [~1 hr] -> tc_fix_one
- if tc_fix_shutter and not tc_fix_lock: Help Lyra fit a new lock. [1 Silver Mark, ~1 hr] -> tc_fix_two
- if tc_fix_lock and not tc_fix_kitchen: Help Lyra build a kitchen. [1 Silver Mark, ~1 hr] -> tc_fix_three
- if tc_fix_kitchen and not tc_fix_bed: Help Lyra build Pip a bed. [~1 hr] -> tc_fix_four
- if tc_fix_bed and not tc_fix_roof: Help Lyra mend the roof over the loft. [1 Silver Mark, ~2 hrs] -> tc_fix_five
- if tc_fix_roof and not tc_fix_loft: Help Lyra turn the loft into a bedroom. [2 Silver Marks, ~2 hrs] -> tc_fix_six
- if tc_fix_loft and not tc_fix_wash: Help Lyra turn the dye room into a washroom. [2 Silver Marks, ~2 hrs] -> tc_fix_seven
- if tc_fix_wash and not tc_fix_settle: Help Lyra carry a settle up the stair. [1 Silver Mark, ~1 hr] -> tc_fix_eight
- if tc_fix_settle and not tc_fix_loom: Help Lyra and Nell string the big loom. [~1 hr] -> tc_fix_nine
- Say goodbye. -> start

# tc_visit_supper
// A normal meal.
The food is hot, and there's plenty of bread to go with it. Nell asks you about everywhere you've been, and Pip asks if there were bears. Lyra pushes the last piece of crust over to your side of the table.
-> tc_visit_menu

# tc_visit_letters
You sit on the floor with Pip and a slate. He leans his whole weight on your arm while he works, with his tongue between his teeth, and holds up each letter for you to admire before he'll start the next one.
-> tc_visit_menu

# tc_visit_sit
Nell takes Pip out to fetch water, and you and Lyra sit by the window with your feet on the sill. She tells you about the shop, and the man who tried to pawn his brother's boots while his brother was still looking for them, and what Nell said to the fishmonger. When she runs out, she asks about you, and she listens to the answer.
-> tc_visit_menu

# tc_visit_look
// Anneth's home, top floor. First room: door, hearth, window, loom. Second room: the children. Back: the dye room, over the canal. Above: the wool loft.
? not tc_fix_kitchen: The first room is the biggest. The hearth, the table, the good chair and the loom are all in it, and there's just about space to walk between them.

? tc_fix_kitchen and not tc_fix_settle: The first room is the biggest. The corner by the hearth is a kitchen now, with a worktable, two shelves, and the iron arm that swings the pot off the fire. The loom takes up the other end.

? tc_fix_settle: The first room is the biggest. There's the kitchen in the corner, with its worktable and shelves. There's the settle, pulled up where it gets the fire on one side and the window on the other. The loom takes up the far end.

? not tc_fix_bed: Nell and Pip share their mother's bed in the second room.

? tc_fix_bed: Nell has her mother's bed in the second room. Pip has his own, with a bit of space left at the end of it.

? not tc_fix_roof: There's a hatch in the ceiling of the first room, with a bucket standing under it for the drips. Lyra sleeps on the floor beside the loom.

? tc_fix_roof and not tc_fix_loft: A ladder goes up through a hatch to the loft, which is dry and empty. Lyra sleeps on the floor beside the loom.

? tc_fix_loft: A ladder goes up through a hatch to the loft. Lyra's bed stands up there against the warm side of the chimney, between walls packed thick with fleece, and the bolt is on her side of the hatch.

? not tc_fix_wash: A low door at the back opens on Anneth's old dye room, a narrow lean-to built out over the canal. It's full of stained pots and sacks of old fleece.

? tc_fix_wash: A low door at the back opens on the washroom, a narrow lean-to built out over the canal. The tub is in there, with the copper next to it for hot water, and the floorboards are still blue.

-> tc_visit_menu

# tc_visit_bath
// Hygiene back to Clean, like any bath. No boon.
You light the fire under the copper, and wait for it to steam. There's soap on the sill and a dry cloth on the hook, and the canal laps at the piles underneath you while you scrub. When you pull the plug, the water drops straight down through the floor, and somebody in a passing boat swears at the house.
-> tc_visit_menu

# tc_wait_lines
// Waits between the repairs, in days after the last job: lock 2, kitchen 2, Pip's bed 2, roof 3 (and a dry afternoon), loft 3, washroom 3, settle 2, loom 2. While one runs, the visit shows its line and no button.
Vael is still making the new lock. Until it's done, Lyra wedges a chair under the door handle at night.

The iron arm for the hearth is on order, so the pot still hangs straight over the flames.

Angel has promised Lyra some planks for Pip's bed. She says she's still finding them.

There's a hole in the loft roof to see to next. It wants new shingles, a bucket of pitch and a dry afternoon.

The new boards for the loft are standing along the wall to dry out.

Lyra is after half a wine barrel to make a tub out of, and the vintner won't be hurried.

They're breaking up an old ferry down at the Boat-Sheds, and Lyra has asked them for the passengers' bench.

Nell is winding thread for the big loom. There's a full basket beside her, and another one still to do.

- Back to the visit. -> tc_visit_menu

# tc_fix_one
// Nine jobs, one a day, in this order. Each changes the rooms for good, and tc_visit_look follows. The player pays where a price shows.
set tc_fix_shutter
The old shutter comes off in two pieces. You hold the new one up against the frame while Lyra hammers in the hinges, with three nails in her mouth and one eye shut.

"Is that straight?" she says round the nails.

"Straighter than the building is."

She swings it closed, and then open, and then closed again. "I can't feel the wind," she says. She puts her hand flat against the crack to make sure. "There was always a wind in here. Anneth used to stuff it with rags."
-> tc_visit_menu

# tc_fix_two
set tc_fix_lock
The old lock is sunk deep in the door. You dig it out with a chisel, and Lyra carries it to the window and drops it in the canal.

"He had a key to that," she says.

The new one came from Vael's in Middle Ward. It's black iron, and as long as your hand. You cut the hole square while she holds the door still with her foot, and when the screws are in she turns the key one way, and then the other, six times. Then she fits a bolt underneath it as well.

"What about the rent office?" you ask. "Don't they want one?"

"Cobb can knock." She has three keys on a string. She works one loose and holds it out to you. "One's mine, and one's for Ede. That one's for you. Don't lose it."
-> tc_visit_menu

# tc_fix_three
set tc_fix_kitchen
So far the kitchen has been a hook over the fire and a lot of shouting. You put up two shelves, and knock together a worktable out of an old door. Then you and Lyra hang an iron arm in the hearth, one that swings.

She puts the pot on the end of it, and pushes. It glides out over the hearthstone, away from the flames. She pulls it back in, and pushes it out again.

"It comes off the fire," she says.

"That's what it's for."

"So all this time, I could have just moved it?" She looks at the bottom of the pot, which is black, and then at you. "Don't tell Angel."
-> tc_visit_menu

# tc_fix_four
set tc_fix_bed
Angel has sent round four good planks, and won't say where she got them. You saw, Lyra hammers, and Pip lies down on the floor every few minutes so you can check he still fits.

"Make it longer," he tells you. "I'm going to be very big."

"How big?" you ask him.

"Bigger than you."

Lyra looks you up and down, and then looks at the planks. "Leave a bit on the end," she says. "Just in case."
-> tc_visit_menu

# tc_fix_five
// Outdoors on the roof: closed in rain, snow or a storm.
set tc_fix_roof
There's a loft over the rooms, with a hatch and a ladder. Anneth used to store her wool up there, until the roof went.

"She asked the office to mend that four years ago," says Lyra. "They said they'd send a man."

You sit astride the ridge with a bucket of hot pitch, and she hands shingles up to you through the hole. When the last one is down, she has to come out by the hatch and the window to see it. She walks along the roof with her arms out, as easily as if it were the street.

"What will you do with it?" you ask her, when you're both back inside. It's a good big space, with the brick of the chimney coming up through the middle.

Lyra lies down flat on the bare boards and looks at the rafters. "I've slept in a barracks, and over a shop, and on that floor down there," she says. "I've never had a door I could shut." She turns her head. "Do you think we could get a bed up that ladder?"

"In pieces."

"That'll do."
-> tc_visit_menu

# tc_fix_six
set tc_fix_loft
The bed goes up the ladder one leg at a time. You put it against the chimney, where the bricks are warm. Then Lyra drags up the sacks of Anneth's old fleece, and packs it between the rafters and under the floor, armful after armful, while you come along behind her and nail boards over it.

"That should stop the draught," you say.

"I want to know if it stops the noise. You can hear everything in this building. I know what the man downstairs says to his cat." She pushes you toward the ladder. "Go and stand with Ede. I'll shout."

You climb down. The hatch shuts, and the bolt slides across. Ede is in the good chair, and the two of you look at the ceiling and wait. After a while the hatch opens, and Lyra's head comes through it upside down, very red in the face.

"Well?" she says.

"Have you started yet?" you ask her.

"I've been yelling my head off!"

"I can hear a mouse change its mind on this landing," says Ede, "and I didn't hear that."

Lyra looks extremely pleased with herself. The hatch shuts again.
-> tc_visit_menu

# tc_fix_seven
set tc_fix_wash
Anneth did her dyeing in a lean-to at the back, built out over the canal. It has a stone sink, a big copper with a firebox under it, and a drain in the floor. You carry the pots out, and then you and Lyra roll half a wine barrel up the stair, one step at a time.

"If this goes, jump," she says from underneath.

It doesn't go. You seal the seams with pitch, fill the copper, and light it. By the time you've hung a proper door, there's steam on the window. Lyra rolls up her sleeve and puts her arm in the tub as far as the elbow.

"That's hot," she says. "That's hot water, and it's mine, and I don't have to pay anybody three coppers for it."

"I'm not getting in that," says Pip from the doorway.

"You're first," Lyra tells him.
-> tc_visit_menu

# tc_fix_eight
set tc_fix_settle
They've broken up the old ferry down at the Boat-Sheds, and the passengers' bench is Lyra's. It's oak, with a high back, and it's heavier than it looks. You take the bottom end.

You set it down between the hearth and the window, and Nell covers it with a blanket. Pip gets on it first and lies down flat. Nell sits on his legs. Lyra squeezes in at the end, and pulls you down into the last bit of space beside her.

"We've got a front room," she says. She sounds as if she's trying it out.

"Very grand. Should I have wiped my feet?"

"Yes," says Nell.

Lyra laughs, and leans back, and puts her heels up on the hearthstone. "I've never had anywhere to just sit," she says.
-> tc_visit_menu

# tc_fix_nine
set tc_fix_loom
It takes all three of you. Nell calls out the count, you pass the threads through, and Lyra ties them off at the far end and swears under her breath at the ones that slip.

"Mum did this by herself," says Nell. "In one night."

"Your mum was a marvel," says Lyra. "Pass me the next one."

When the last thread is tied, Nell sits down on the bench, and her feet only just reach the treadles. She pushes one. The whole frame lifts and drops with a thump you can feel through the floor. Lyra turns away to the window for a moment.

"That's what it used to sound like in the mornings," she says.
-> tc_visit_menu
# tc_others
// Each is said once, at that person's own place.
- once: Angel, at her counter. -> tc_others_angel
- once: Cobb, on the landing at dusk. -> tc_others_cobb
- once: The man with the book at the Black Lantern. -> tc_others_house
- once: Simeon Penn, off Lantern Lane. -> tc_others_simeon
- Return to the start of the draft. -> start

# tc_others_angel
"She took her pack, her bow and my second-best pillow," says Angel. "I'm delighted to have the room back."

"You look delighted," you tell her.

"I still have to look at her all day. She's told me two of these are brass." She straightens a tray of rings that's already straight. "She could bring those two along with her, if she wanted. I wouldn't mind. The boy can play with the old boots."
-> tc_others

# tc_others_cobb
Cobb has the rent book open on the rail, with his nose almost touching the page.

"I check all of them now," he tells you. "Every line. If it isn't in my writing, I go and ask."

"That must take you half the night," you say.

"It does." He turns the page. "My wife thinks I've got a woman."
-> tc_others

# tc_others_house
The man with the scuffed book stops next to you and nods toward the card table. "The gentleman who used to sit there," he says in his soft voice. "He owed me eleven silver."

"I don't think you're going to see it," you tell him.

"No. So I hear." He takes out his stub of chalk and draws a line through something. "And he was always so polite."
-> tc_others

# tc_others_simeon
? tc_ending = court: "The Watch has the accounts now," says Simeon. "I gave them up and I swore to them. I thought I was going to be sick on the magistrate." He lowers his voice. "I didn't mention the letter with the black wax. I've still got that."

? tc_ending = court: "Lyra told me you were shaking," you say. "You still got up there and did it."

? tc_ending != court: "She's told me she's finished with it," says Simeon. "I don't blame her. I've still got the letter with the black wax."

? tc_ending != court: "She needs to be home with those two," you say. "Are you all right, doing this on your own?"

He takes off his spectacles and rubs his eyes. "I'm still reading," he says.
-> tc_others
```
