# Show of Hands · Playable Draft (Barleycross)

Play this from the Story Boards server (`/draft#file=drafts/show_of_hands.md`). The plan is on the board, `boards/show_of_hands.json`.

A rich man tries to take over a village by buying the one job in it that nobody wants. Wenna Hart hires the player to find out who is paying for her neighbour's promises before the village votes at dusk.

## Stand-ins for things the game tracks

- `pf_owned`, `pf_stage`, `pf_winter`, `bs_stage`, `bs_field`, `met_osmund` and `known_mage_hand` are real startup flags.
- The live Mage Hand option goes through `dungeon dg_spell_source`, not the known flag alone.
- `strickland_named` is only for the draft's name checker. In the live game the player knows the name early if `met_osmund` is true.
- Rolls and the fistfight: pick the outcome yourself. Advantage is written on the page as a designer note.

## Notes for the build (built 2026-12-22: `timbermouth/barleycross/show_of_hands.txt`)

- The notice is on the Barleycross post, Morning or Midday, and needs `cr_can`. It's hidden while `pf_stage` is offered or agreed, while `bs_stage` is told or disputed, and from 26 to 30 Scorpio.
- The post is reached from the Hall's menu, so the player has always met Wenna by then in those hours.
- In severe weather the notice stays up, and taking it gets one line from Wenna: come back when people can walk to the Hall.
- The day is contained from the yes to the ending (`wait_lock_reason`). Each lead takes an hour. The clock moves on to dusk at the vote if it's earlier.
- Wenna's bench stands outside. In rain or snow the bench pages move just inside the Hall door, with one line for it.
- No page sets a farm variable.
- **Emmet's farm** is on the north road. The Pellam farm, the mill and the brook are all south of the common.
- **The later visit** (`sh_later_close`, `sh_later_bought`) is one button on the Barleycross page: see who's working on the new fence. It shows once, by day, three days or more after `bc_sh_day`, never in severe weather. It's hidden at the same times as the notice.
- **Fix in `pellam_boundary_stone.txt`:** when the hearing is lost, Tredge says his master "has no use for a strip six miles from his door". If `bc_sh_ending` is close or bought, he says instead: "Master Strickland has land enough here to look after. He would let the strip to the farm. A gold crown a year. I'll leave the paper with Mistress Hart." The price doesn't change.
- **The eggs** are the real item, `farm_eggs` (six in a basket, 3 Copper Bits). The button needs the coin, and the player gets the eggs whether the roll works or not.
- **The contract** is taken with the Insignia when the player says yes (`sh_accept`), so saying no leaves nothing open. Wenna closes it with a quartz bead when she pays, in all four endings. Each one calls `Insignia.credit` for the Scales and prints the jobs count. `bought` counts too, because she doesn't know it was a lie. It still gives no credit toward levelling up.
- The driver is a fight-library opponent, never to the death.
- `bc_sh_day` saves the day of the ending. What changes on later visits is on the board's card 11.

```play
let name = Rowan
let feet_prose = boots
let insignia_material = copper
let stand_ins = strickland_named
let known_names = Wenna, Hart, Merel, Pellam, Ruddock
let ending_ignores = bc_sh_clue_lane, bc_sh_clue_yard, bc_sh_clue_book, bc_sh_paper, bc_sh_fight, bc_sh_try, bc_sh_wenna, bc_sh_talked, bc_sh_visit, bc_sh_eggs

# start
[b]SHOW OF HANDS · PLAY DRAFT[/b]

Pick a way to start. The flags in the side panel change the rest.

- Start as a stranger to the village. -> sh_notice
- Start with Mage Hand. -> start_magic
- Start as half owner of the Pellam farm. You won Ruddock's strip and paid for it. -> start_owner
- Start as half owner of the Pellam farm. You lost Ruddock's strip. -> start_lost
- Start after the Pellam farm was sold. -> start_sold

# start_magic
set known_mage_hand
-> sh_notice

# start_owner
set pf_owned
set met_osmund
set strickland_named
set bs_stage = won
set bs_field = owned
-> sh_notice

# start_lost
set pf_owned
set met_osmund
set strickland_named
set bs_stage = lost
set pf_winter = dear
-> sh_notice

# start_sold
set pf_stage = sold
-> sh_notice

# sh_notice
// Printed under the notice post's description. No title of its own.
One of the scraps on the post is newer than the rest. It's written in a small round hand.

[i]"WANTED: someone nosy, for one day. Five silver marks. I won't tell you what I hope you find. Ask for Wenna Hart at the Hall."[/i]

- Take the notice down and bring it to Wenna. -> sh_job
- Leave it on the post. -> sh_leave

# sh_leave
You leave the notice where it is.

*(Back to the Hall's menu. The notice stays up.)*

- Look at the post again. -> sh_notice
- Return to the draft's start. -> start

# sh_job
Wenna Hart is on her bench outside the Hall with her cold pipe in her teeth. She sees what you're holding and moves over to make room.

"I didn't think anybody would take that," she says.

"You won't tell me what you hope I find," you say. "I had to come and ask about that."

"I still won't." She takes the notice back and folds it up small. "I always tell people I've got this job because nobody else would have it. Well, now somebody wants it. Emmet Rowe. He's got a small farm here. He's told everybody that if they choose him, he'll pay off what they owe the village for seed. Every family."

"I'd vote for that. What's wrong with it?"

"He hasn't got any money. He owes for seed himself." She turns the pipe over. "So somebody's giving it to him, and I want to know who, and what they get for it. If I go round asking, I'm a sour old woman who can't stand to lose."

? not pf_owned: "And I'm just nosy."

? not pf_owned: "You're just nosy. People expect it from strangers."

? pf_owned: "They know me here. They'll guess you sent me."

? pf_owned: "Some of them will. But you own half a farm here, so nobody can tell you it's none of your business."

- "What's Emmet like?" -> sh_job_like
- "Maybe he really has found the money." -> sh_job_maybe
- "Have you noticed anything else?" -> sh_job_seen

# sh_job_like
"What's Emmet like?" you ask.

"He's lovely. That's what makes it hard. He'd give you his last potato, and he'd believe anything you told him while you ate it." She frowns. "And there's something else."

-> sh_job_more

# sh_job_maybe
"Maybe he really has found the money," you say. "People get lucky."

"Then come back and tell me so. I'd be delighted." She sounds as if she means it. "But there's something else."

-> sh_job_more

# sh_job_seen
"You've been sitting here thinking about it," you say. "Have you noticed anything else?"

"One thing," she says.

-> sh_job_more

# sh_job_more
She points the pipe past the last houses. "There's a man in a good coat down at the pasture. He's been there since it got light. Maybe he's buying a cow."

? not pf_owned: "You don't believe that. Is it your land he's standing on?"

? not pf_owned: "It isn't mine, and it isn't anybody's. It's the big field by the brook. If you live here, your cow eats there, and nobody charges you for it. Half these families would have no cow otherwise."

? pf_owned: "You don't believe that. The farm needs that field as much as anybody."

? pf_owned: "It's the only reason half these families have a cow. They haven't got the land to feed one. Down there it eats for nothing, because the pasture belongs to all of us."

? met_osmund: "Is it Strickland?" you ask.

? bs_stage = won: "I'd like it to be. He's been very quiet since you beat him over Ruddock's strip." She shrugs. "But I like blaming Strickland for things, so don't go by me."

? bs_stage = lost: "He got Ruddock's strip, and I don't suppose he's finished." She shrugs. "But I like blaming Strickland for things, so don't go by me."

? pf_stage = sold: "Somebody's already bought the Pellam farm," you say.

? pf_stage = sold: "Somebody from Timbermouth. He only wanted the land, so he had no use for the house." She shakes her head. "Merel could sell it to anyone she liked. Nobody can sell the pasture unless I say so. Or unless Emmet does."

"I've put this vote off twice, and people are getting sick of me," she says. "If you'll do it, I'll send word round that it's tonight. I ring that bell at dusk, they all come in, and every house gets one vote."

- "Send word round. I'll find out who's paying." -> sh_accept
- "This one isn't for me." -> sh_no

# sh_no
"This one isn't for me," you tell her. "I'm sorry. You seem like you could use the help."

"I'll put it off again, then. They can call me a coward for a bit longer." She hands you the notice. "Pin that back up for me, would you?"

*(Back to the Hall's menu. The notice stays up, and the vote waits.)*

- Look at the post again. -> sh_notice
- Return to the draft's start. -> start

# sh_accept
set bc_sh_stage = 1
"Send word round," you say. "I'll find out who's paying."

Wenna unfolds the notice and holds it flat on her knee. You press your Contractor's Insignia to the paper. The ${insignia_material} warms against your palm, and the terms run across it in thin lines of light: five silver marks, for one day of being nosy.

"It looks sillier like that," she says. Then she puts two fingers in her mouth and whistles. A boy comes running from the pond with wet knees. "The vote's tonight," she tells him. "Go to every house and let them know. Every house, mind. Don't stop at the first one that gives you cake."

She waits until he's gone. "You'll want to talk to people in the village. Emmet's place is up the north road. It's the one with the cowshed falling down. There's nothing in the Hall but a lot of old papers, so you needn't bother with that."

She says the last part a bit too quickly.

*(Quest starts: Show of Hands. The day is contained from here to the vote.)*

-> sh_hub

# sh_hub
*(Three places to ask, one try each, an hour each. Two or more clues give advantage on the last roll. Going to the pasture ends the asking.)*

- once: [b]The village[/b]: ask people about Emmet's promise. [~1 Hour] -> sh_lane
- once: [b]Emmet Rowe's yard[/b]: go and meet the man himself. [~1 Hour] -> sh_yard
- once: [b]The Gathering Hall[/b]: look at those old papers. [~1 Hour] -> sh_book
- [b]The pasture[/b]: find the man in the good coat. You won't have time for more questions after. -> sh_pasture

# sh_lane
[b]◈ BARLEYCROSS[/b]

The boy has been round already. People are calling to each other over the hedges about tonight, and nobody seems worried about it. Some of them have put tables out by their gates, with things to sell. A woman with a basket of eggs is laughing at something her neighbour said.

? pf_winter = dear: She stops when she sees you. She hasn't forgotten who sold his grain to the carters that winter.

- Ask her who she's choosing tonight. [Persuasion DC 12] -> pass: sh_lane_talk | fail: sh_lane_fail
- Buy some eggs first, and then ask her. [3 Copper Bits, Persuasion DC 10] -> pass: sh_lane_eggs | fail: sh_lane_eggs_fail
- Stand back and watch the money on the tables. [Perception DC 12] -> pass: sh_lane_watch | fail: sh_lane_blank

# sh_lane_eggs
set bc_sh_eggs
*(Lose 3 Copper Bits. Gain a basket of eggs.)*

She counts six brown eggs into a little basket and packs straw round them. "Don't put anything on top of those," she says.

-> sh_lane_talk

# sh_lane_eggs_fail
set bc_sh_eggs
*(Lose 3 Copper Bits. Gain a basket of eggs.)*

She counts six brown eggs into a little basket and packs straw round them. You ask her who she's choosing tonight.

"Emmet," she says. "Have you ever had them baked in cream?"

You haven't. She tells you how, and then her neighbour leans over the hedge to tell you that she's got it wrong. An hour later, you know a lot about eggs.

-> sh_hub

# sh_lane_talk
set bc_sh_clue_lane
"You all sound very cheerful," you say. "Is it settled for tonight, then?"

"In my house it is. Wenna's been good to us, but Emmet's going to pay off what we owe." She lowers her voice, though she's smiling. "And he came round with these. One for every house, for luck."

She takes a silver mark out of her apron. It's so new that it still has a sharp edge.

"One for every house?" you say. "There must be forty of you."

"Forty-one." She starts to put the coin away. Then she looks at it again. "I did wonder where he got them all," she says.

-> sh_hub

# sh_lane_watch
set bc_sh_clue_lane
Most of what changes hands down here is copper, and it's old and worn nearly flat. But there's a silver mark in the first woman's dish, and it's brand new. There's another one like it on the next table, and another on the one after that.

"Those are pretty," you say to the woman with the eggs. "I haven't seen one that clean in a long time."

"Emmet gave us those. One for every house, for luck." She looks proud of it.

There are about forty houses in Barleycross. A man who can't pay for his seed has given away forty silver marks.

-> sh_hub

# sh_lane_fail
"I hear Emmet's going to pay off everybody's debts," you say. "That's a lot of money."

She stops laughing. "Did Wenna send you?"

You take too long to answer.

"The brown ones are bigger," says the woman, and she turns the basket round to show you. For the rest of the hour, everybody you talk to wants to tell you about eggs.

-> sh_hub

# sh_lane_blank
Coins go into dishes and coins come out of them. Nobody pays too much, and nobody looks over their shoulder. If there's something odd about the money, you don't see it.

After a while a woman asks if you're going to buy anything. You tell her you're only looking, and she says she can see that.

-> sh_hub

# sh_yard
set met_emmet_rowe
[b]◈ EMMET ROWE'S YARD[/b]

Half the cowshed roof is lying on the ground. A big human man in his thirties is trying to get a new beam up on his shoulder, and it's winning. He has ears that stick out and a gap in his front teeth. A fine young ox is tied to the fence behind him, chewing, and looks a lot more expensive than the cowshed.

"If you've come to talk," the man says from under the beam, "come and do it from under the other end."

- Get under the other end and lift. [Athletics DC 12] -> pass: sh_yard_lift | fail: sh_yard_drop
- Hold the ladder for him, and watch his face when he talks. [Insight DC 12] -> pass: sh_yard_watch | fail: sh_yard_fail

# sh_yard_lift
You get your shoulder under it and push. The beam goes up, scrapes along the wall and drops into its place with a thump that shakes dust out of the thatch.

"Well, look at that!" The man slaps the wall and then grabs your hand. "I've been fighting that thing since breakfast. Emmet Rowe. Sit down before you fall down."

-> sh_yard_truth

# sh_yard_watch
You hold the ladder while he goes up and down it. His name's Emmet Rowe, and he's easy to talk to. He tells you about the roof, and his wife's cooking, and the time he fell in the duck pond at his own wedding. He looks you in the eye for all of it.

Then you say, "That's a good ox." He looks at the ladder.

-> sh_yard_truth

# sh_yard_truth
set bc_sh_clue_yard
"He's called Biscuit," Emmet says. "I've never had one of my own before. A friend in Timbermouth lent me the money."

"That's a good friend. Is he the one paying off everybody's seed as well?"

"He asked me not to say who he is. He doesn't want a fuss made." He rubs the back of his neck. "We lost two calves this year. My wife and I sat up one night counting what we had left, and I thought, everybody in this village is doing the same thing. And then this man says he can fix it. What would you have done?"

"I'd have asked what he wanted for it. Did you sign anything?"

"There's a paper."

"What does it say?"

His ears go red. "What papers always say. There's a lot of it." He gets up and starts looking for his hammer. It's in his belt.

-> sh_hub

# sh_yard_drop
You get it as high as your chest. Then your end slips, and the whole thing comes down across the yard with a crash. The ox pulls back on its rope and bellows at both of you.

"That's all right," the man says, a bit out of breath. "It's done that to me four times. Emmet Rowe. Thanks for trying."

He's nice about it, but he wants to get the ox settled, and then he wants to get back to work.

-> sh_hub

# sh_yard_fail
You hold the ladder while he goes up and down it. His name's Emmet Rowe. He tells you about the roof, and his wife's cooking, and the time he fell in the duck pond at his own wedding. It's a good story, and by the end of it you realise he's told you nothing about the money.

"Thanks for the help!" he shouts down. "I'll see you tonight!"

-> sh_hub

# sh_book
[b]◈ BARLEYCROSS: GATHERING HALL[/b]

"You won't find anything in there," Wenna calls after you as you go in.

The long room is empty. On a shelf by the board there's a thick book with SEED written on the front. The village lends out seed from its own chest, and this is where Wenna writes down who has had it and who has paid it back.

- Go through the pages and see who owes what. [Investigation DC 12] -> pass: sh_book_read | fail: sh_book_fail
- Compare it with how villages usually run these things. [History DC 12] -> pass: sh_book_read | fail: sh_book_fail

# sh_book_read
set bc_sh_clue_book
A lot of the debts have been crossed out. Next to each one it says PAID, in Wenna's writing, and then two small letters: W.H.

You go back a few pages to be sure. When a family couldn't pay, she put the money in the chest herself. She's done it for years, and it doesn't look as if she ever told anybody.

The last one is from this spring. After that there are plenty of debts and no more W.H. She must have run out.

? bs_field = owned: Your own six gold crowns for Ruddock's strip are in here as well. She spent all of it on seed for the village.

You put the book back exactly the way you found it.

-> sh_hub

# sh_book_fail
It's names and numbers, page after page of them, in handwriting so small that you have to take it over to the door. You find out that somebody called Hobb had four bushels of oats and paid for three. After an hour you put it back.

-> sh_hub

# sh_pasture
[b]◈ THE COMMON PASTURE[/b]

Somebody has been hammering wooden stakes into the grass. They run in a straight line from the track to the brook, through the middle of the field, and the sheep are grazing on both sides of them.

A light cart is standing on the track. The man beside it is wearing a dark red coat that has never been near a cow. He takes a folded paper out of a leather case, reads something, puts it back and leaves the case on the seat. His driver, a thick-necked half-orc with a short mace through his belt, is feeding the horse.

Across the brook there's a hay field with LONG MEADOW cut into the top bar of its gate. The man in the red coat looks at that for a while, too.

- Go round behind the willows and get that paper. [Stealth DC 13] -> pass: sh_hedge_pass | fail: sh_hedge_fail
- Tell the driver that Emmet sent you for another look at it. [Deception DC 13] -> pass: sh_bluff_pass | fail: sh_bluff_fail
- if known_mage_hand: Stay behind the willows and lift it out from here. [Mage Hand] [Arcana DC 13] -> pass: sh_hand_pass | fail: sh_hand_fail
- Walk up to him and ask what the stakes are for. -> sh_walkup

# sh_hedge_pass
set bc_sh_try = hedge
You go the long way round, with the willows between you and the cart. The man in the red coat has walked off down his line of stakes, and the driver is telling the horse what a good boy it is. You reach over the side of the cart, open the case and take out the paper.

-> sh_paper

# sh_hedge_fail
set bc_sh_try = hedge
You go the long way round, with the willows between you and the cart. You've got the case open and the paper halfway out when the horse lifts its head and looks straight at you. The driver turns round to see why.

-> sh_caught

# sh_bluff_pass
set bc_sh_try = bluff
If this man has nothing to do with Emmet, you're about to look very stupid.

"Emmet sent me," you tell the driver. "He wants to check something in that paper before tonight."

"Now he wants to check it?" The driver snorts. "He had it in front of him for an hour." He wipes his hands on his trousers, gets the paper out of the case and gives it to you.

-> sh_paper

# sh_bluff_fail
set bc_sh_try = bluff
If this man has nothing to do with Emmet, you're about to look very stupid.

"Emmet sent me," you tell the driver. "He wants to check something in that paper before tonight."

"All right," says the driver. He watches you open the case and start to take it out. "What's his ox called?"

? bc_sh_clue_yard: "Biscuit," you say. That makes him think. Then he shakes his head. "He'd have come himself," he says.

? not bc_sh_clue_yard: You look at the horse. The horse can't help you.

-> sh_caught

# sh_hand_pass
set bc_sh_try = magic
You crouch behind the willows and send the hand out low over the grass. It's hard to see in daylight, just a bit of shimmer. It undoes the case, pinches the paper by one corner and carries it back to you. One of the sheep follows it the whole way.

-> sh_paper

# sh_hand_fail
set bc_sh_try = magic
You crouch behind the willows and send the hand out low over the grass. It gets the case open and the paper out. Then the wind catches the paper, and it flaps about in the air above the cart like a caught bird.

The driver grabs it. Then he follows the shimmer back to the willows, and to you.

-> sh_caught

# sh_caught
He's faster than he looks. He gets hold of your arm before you've gone two steps.

? bc_sh_try = magic: "This what you wanted?" he says, and holds up the paper in his other hand.

? not bc_sh_try = magic: "Put it back," he says.

The man in the red coat has stopped to watch. He doesn't seem to be in any hurry.

- Let the driver have it. -> sh_letgo
- Hit him. [Fistfight] -> pass: sh_fight_won | fail: sh_fight_lost

# sh_letgo
set bc_sh_fight = none
"It's yours," you say, and you hold up your empty hand.

The driver lets go of your arm, puts the paper back in the case and sits down on it.

-> sh_strickland

# sh_fight_won
set bc_sh_fight = won
*(The fistfight, never to the death.)*

The driver sits down hard in the wet grass and decides to stay there. "I only drive the cart," he says.

You pick up the paper.

-> sh_paper

# sh_fight_lost
set bc_sh_fight = lost
*(The fistfight, never to the death.)*

The next thing you know, you're sitting in the brook. It's only up to your waist, but it's very cold. The driver fishes the paper out of the grass, wipes it on his sleeve and puts it back in the case.

"That's enough," says the man in the red coat. "Help him out."

The driver gives you a hand up. He seems quite friendly now that it's over.

-> sh_strickland

# sh_paper
set bc_sh_paper
set strickland_named
You unfold it and read it fast.

[i]"I, Emmet Rowe, have borrowed eight gold crowns from Sefton Strickland of Timbermouth."[/i]

[i]"If I am chosen as village head, I will put the pasture at Barleycross up for sale. What the families owe for seed will be paid out of the price."[/i]

[i]"If I am not chosen, I will give back the eight gold crowns the next day. If I can't, my farm is his."[/i]

There's a name at the bottom, in big, careful letters.

So the village would be selling its own field to pay its own debts. If they don't choose Emmet, Strickland gets a farm instead. And he has already put in the stakes for his fence.

"You're a quick reader," says somebody behind you. It's the man in the red coat. You start to fold the paper up, and he shakes his head. "Take it with you. Rowe has the other one."

-> sh_strickland

# sh_walkup
"Those are very straight," you say, when you get to the first stake. "What are they for?"

"A fence," says the man in the red coat. He looks pleased that somebody has asked.

"Across the village's pasture? Does the village know?"

"One of them does. He signed for it."

-> sh_strickland

# sh_strickland
set met_sefton_strickland
He's a human in his fifties, with a short grey beard and dark hair going silver over his ears. He has very calm eyes. "Sefton Strickland," he says.

? bs_stage = won: "You've met my man Tredge. He says you cost me a strip of thistles."

? bs_stage = lost: "You've met my man Tredge. He tells me we're neighbours now."

? bc_sh_fight = won: He glances at the driver, who's still sitting in the grass. "I pay him to drive," he says. "He's better at that."

? bc_sh_fight = lost: He waits politely while you tip the water out of your ${feet_prose}.

? bc_sh_paper: "Did Emmet understand this?" you ask him.

? not bc_sh_paper: "What's Emmet Rowe got to do with all this?" you ask him.

? not bc_sh_paper: "I lent him eight gold crowns. If they choose him tonight, he puts the pasture up for sale, and the seed debts get paid out of the price. If they don't, he gives me my eight crowns back tomorrow. He has a paper that says so."

? not bc_sh_paper: "So they'd be paying their debts with their own land. Did he understand that?"

"I asked him if he had any questions. He went red and said no." Strickland pulls up a stake that's leaning and pushes it in again a little further along. "By tomorrow, this village sells me a field, or a farmer owes me more than he can pay. I don't mind which."

"And when he can't pay it?"

"Then I have a farm. It's in the paper. He can stay on in the house, if he pays me rent."

- "People need that pasture to feed their cows." -> sh_say_cows
- "You knew he didn't understand it." -> sh_say_knew
- "What if I pull your stakes out?" -> sh_say_stakes

# sh_say_cows
"People need that pasture to feed their cows," you say.

"They can go on using it. They'll pay me for it, that's all."

-> sh_offer

# sh_say_knew
"You knew he didn't understand it," you say.

"I knew he was embarrassed. If he'd asked me to read it to him, I would have done." He seems to think that settles it.

-> sh_offer

# sh_say_stakes
"What if I pull your stakes out?" you say.

"Then I'll have to put them in again." He looks at the pile of them in the back of the cart. "I brought plenty."

-> sh_offer

# sh_offer
He takes a gold crown out of his pocket and holds it out to you.

"I expect Wenna Hart sent you. She's the only one here who'd think of it. Go back and tell her that a poor man has a generous friend. It's even true." He has the hand out as if he's sure you'll take it. "The rest of it will only upset people."

? bc_sh_paper: "And I'd want that paper back, of course," he adds.

It's twice what Wenna is paying you.

- Take the gold crown, and tell Wenna there was nothing to find. -> sh_take
- "I'm going to tell her all of it." -> sh_refuse

# sh_refuse
"I'm going to tell her all of it," you say.

"As you like." He puts the coin away again. "You'll make her very unhappy. And then you'll have to stand up in front of forty families and tell them that nice Emmet Rowe has sold their field. Do you think they'll thank you?"

He goes back to his stakes. You can hear him counting his steps as you walk away.

=== Go back to Wenna…

-> sh_bench

# sh_bench
[b]◈ BARLEYCROSS: GATHERING HALL[/b]

Wenna is still on her bench. The light has started to go. You sit down next to her and tell her about Strickland and the stakes, the eight gold crowns, and what Emmet signed.

? bc_sh_fight = lost: "Why are you wet?" she asks.

? bc_sh_fight = lost: "That was his driver," you say.

? bc_sh_paper: You give her the paper, and she reads it twice.

"He sells our field to pay our debts," she says. "That's clever. I'd never have thought of that." Then she starts to laugh, and she has to take the pipe out of her mouth.

"I don't see what's funny about it," you say.

"I was going to lose tonight." She wipes her eyes. "That's what I hoped you'd find. That it was all honest. I'd have handed Emmet the book and gone and sat by the pond, and I'd never have had to count another bushel of oats. I was looking forward to it."

? bc_sh_clue_book: "I read the book," you say. "You've been paying for half the village."

? bc_sh_clue_book: "I told you there was nothing in there." She looks at her clogs. "Well, somebody had to. And now I can't, because it's all gone. So you see why they like Emmet better."

? not bc_sh_clue_book: "Then why did you ask me to look?"

? not bc_sh_clue_book: "Because I thought it might not be," she says.

- "Forget Emmet for a moment. Do you want this job?" [Persuasion DC 12] -> pass: sh_wants_ask | fail: sh_shrug
- Look at how she's holding that pipe. [Insight DC 12] -> pass: sh_wants_see | fail: sh_shrug
- Leave her alone about it. -> sh_leave_it

# sh_wants_ask
"Forget Emmet for a moment," you say. "You've been telling everybody for years that you're only here because nobody else would do it. If somebody honest wanted it tomorrow, would you give it to him?"

She opens her mouth to say yes, and she can't do it.

-> sh_wants

# sh_wants_see
She's gripping the pipe so hard that her knuckles have gone white. She isn't laughing at all now. She's looking across the grass at the lit windows, one after another, as if she's checking they're all there.

"You'd have hated it by the pond," you say.

-> sh_wants

# sh_wants
set bc_sh_wenna
"Damn it," says Wenna. "I do want it. I want it, and I'm so tired of doing it on my own that I'd have given it to the first person who smiled at me."

She gets down off the bench. "Right, then. Whatever you're going to do about this, I'll stand up with you."

-> sh_how

# sh_shrug
"It's a book and a bench," she says. "Anybody could do it." She starts filling the pipe, and she spills most of it on her skirt.

-> sh_how

# sh_leave_it
You let her sit for a bit. Some ducks walk past. "It was going to be such a nice evening," she says.

-> sh_how

# sh_how
"It'll be dark soon," Wenna says. "Emmet's at home, putting a clean shirt on. I can wait a bit longer before I ring the bell, if you want to talk to him first."

If you tell him on his own, he gets a chance to put it right himself. He might also throw you out. If you say it in the Hall, everybody hears it, and nobody in Barleycross will ever let him forget it.

*(One roll decides the next part. Advantage with two or more clues, or if Wenna said she'll stand up with you.)*

- Go and tell Emmet, before anybody else hears it. -> sh_private
- "Ring the bell. They should all hear it." -> sh_public

# sh_private
set bc_sh_talked
[b]◈ EMMET ROWE'S YARD[/b]

? met_emmet_rowe: Emmet is standing in his yard in a clean white shirt, making a speech to the ox. He stops when he hears the gate. "You again! Good. Does this sound all right to you?"

? not met_emmet_rowe: A big human man in his thirties is standing in a yard with half a cowshed in it. He has ears that stick out and a gap in his front teeth, and he's making a speech to a fine young ox. He stops when he hears the gate. "I'm Emmet," he says. "Does this sound all right to you?"

"I've been talking to Strickland," you say.

His smile stays where it is, but he looks past you at the road. "He said he didn't want anybody to know."

? bc_sh_wenna: "I'm sure he did. Wenna knows now, and she isn't angry with you. Have you got your copy of what you signed?"

? not bc_sh_wenna: "I'm sure he did. Have you got your copy of what you signed?"

He's got it inside the shirt. He takes it out, and he holds it as if it might bite him.

"Tell me what the second part says," you say.

"I've read it," says Emmet. His ears have gone bright red. "There's a lot of long words in it."

- "It's all right. You can still be the one who tells them." [Persuasion DC 13] -> pass: sh_private_kind | fail: sh_private_fail
- Sit down with him and go through it one line at a time. [Investigation DC 13] -> pass: sh_private_read | fail: sh_private_fail
- "You tell them tonight, or I will." [Intimidation DC 13] -> pass: sh_private_hard | fail: sh_private_fail

# sh_private_kind
"It says you'll sell the pasture," you tell him. "That's where the seed money comes from. Strickland buys the field, and the village pays its debts with the price."

Emmet sits down on the ground, clean shirt and all.

"I told everybody I'd read it," he says. "I told my wife I'd read it."

"You wanted to help them. You still can. They like you, Emmet. If they hear it from you, you're a man who got cheated and owned up to it."

"And if they hear it from you?"

"Then you're the man who sold their field."

He looks at the ox for a long time. "Will you walk up there with me?" he says.

=== Walk up to the Hall with him…

-> sh_turned

# sh_private_read
You sit down on the fallen roof with him and put your finger under the first line. He's slow, but he isn't stupid. He gets through "eight gold crowns" by himself. When he gets to "pasture" he stops and goes back, and he reads it again.

"Put it up for sale," he says. "He told me he'd pay for the seed."

"Look at where the money comes from. It's in the next bit."

It takes him a while. You watch him get to the end of it.

"That's our field," says Emmet. "He was going to buy our field with it, and I was going to stand up there and say thank you." He folds the paper very carefully. "Come on. I want to do this before I think about it."

=== Walk up to the Hall with him…

-> sh_turned

# sh_private_hard
"You tell them tonight, or I will," you say. "It says you'll sell the pasture. That's where his seed money comes from."

"It doesn't say that."

"Show me where it says something else."

He looks down at the paper, and you watch him look for it. He goes all the way to the bottom and back up again.

"I can't read it," he says. "Not all of it. I never could." He wipes his face with the clean sleeve. "All right. I'll tell them. Just don't you say it for me."

=== Walk up to the Hall with him…

-> sh_turned

# sh_private_fail
"It says you'll sell the pasture," you tell him. "If you win tonight, Strickland gets the field."

Emmet looks at the paper, and then at you, and you see him decide which one to believe.

"Wenna sent you," he says. "She's going to lose, so she's found somebody to come and tell me I'm stupid."

"I'm telling you because nobody else has."

"You can go now." He opens the gate and holds it. "I thought better of her than this. I'll be telling everybody that, too."

Up at the Hall, the bell starts to ring.

=== Go up to the Hall…

-> sh_close

# sh_public
[b]◈ BARLEYCROSS: GATHERING HALL[/b]

Wenna rings the bell herself. By the time it's dark, the benches are full, and the lamps are lit, and children are asleep on people's coats. She sits down behind the table at the far end with the seed book in front of her.

? pf_owned: Merel finds a place by the wall and nods to you.

? met_emmet_rowe: Emmet Rowe gets up first, in a clean white shirt. They cheer before he's said a word.

? not met_emmet_rowe: A big man gets up first, in a clean white shirt. He has ears that stick out and a gap in his front teeth. "Come on, Emmet!" somebody shouts, and they all cheer before he's said a word.

"You all know me," he says. "I'm not clever. But I don't think anybody should have to lie awake worrying about what they owe."

He means it. You can see why they like him. You stand up.

? bc_sh_wenna: "Let him talk," says Wenna, before anybody can object. She's standing up as well.

- "Who gave Emmet the money? Did any of you ask him?" [Persuasion DC 13] -> pass: sh_public_ask | fail: sh_public_fail
- Tell them what he signed, loud enough for the back row. [Performance DC 13] -> pass: sh_public_read | fail: sh_public_fail
- "Show them the paper, Emmet." [Intimidation DC 13] -> pass: sh_public_dare | fail: sh_public_fail

# sh_public_ask
"Who gave Emmet the money?" you say. "Did any of you ask him?"

Nobody shouts you down. A few people look at their neighbours.

? bc_sh_clue_lane: "You've each been given a new silver mark. Emmet can't pay for his own seed. Where did he get forty-one of them?"

? not bc_sh_clue_lane: "He owes for seed, the same as you. So where does it come from?"

"It's from a friend," says Emmet.

"It's from Sefton Strickland. He's been at the pasture all day, putting in stakes for a fence. If Emmet wins, he has to sell it to him, and that's what pays for your seed."

An old man near the front turns round. "Emmet? Is that right?"

-> sh_exposed

# sh_public_read
? bc_sh_paper: You unfold the paper and read it out, slowly, so that every word gets to the back wall. "If I am chosen as village head, I will put the pasture at Barleycross up for sale."

? bc_sh_paper: You wait for that to reach everybody. Then you read them the next part, where it says who pays for the seed.

? not bc_sh_paper: "There's a line of stakes across your pasture," you say, slowly, so that every word gets to the back wall. "Sefton Strickland put them there. He's lent Emmet eight gold crowns, and Emmet has signed a paper. If he wins tonight, he has to put that field up for sale."

? not bc_sh_paper: You wait for that to reach everybody. "And the price of it pays for your seed. You'd be paying for it yourselves."

Somebody's baby starts crying. An old man near the front turns round. "Emmet?" he says. "Is that right?"

-> sh_exposed

# sh_public_dare
"Show them the paper, Emmet," you say.

"What paper?" somebody asks.

You look at him and wait. Emmet's hand goes to the front of his shirt before he can stop it. Everybody in the Hall sees it.

"It's just a loan," he says.

"From Sefton Strickland. Read them the part about the pasture."

He takes it out. He looks at it for a long time, and his ears go red, and the Hall gets quieter and quieter. An old man near the front gets up and takes it out of his hand. He reads it with his nose almost touching the page.

"It's here," he tells them. "He's going to sell the pasture."

-> sh_exposed

# sh_public_fail
You tell them about Strickland, and the loan, and the pasture. But you start in the middle, and then you have to go back, and people have begun to talk before you get to the part that matters.

"Who are you working for?" a woman calls out.

"Wenna asked me to look into it," you say.

It's the wrong thing to say. "I bet she did!" says somebody at the back, and half the Hall starts shouting. Emmet stands there in his white shirt with his mouth open. He looks as if you've hit him.

-> sh_close

# sh_turned
set bc_sh_ending = turned
[b]◈ BARLEYCROSS: GATHERING HALL[/b]

The Hall is full, and the lamps are lit. They cheer when Emmet comes in. He walks all the way to the front with his paper in his hand, and he waits until they've finished.

"I've got to read you something," he says. "I'm not good at it, so you'll have to wait."

He's bad at it. Wenna gets up from behind the table and stands next to him, and when he's stuck she whispers the word, and he repeats it. It takes a long time. When he reaches the pasture, somebody at the back swears.

"I signed that," says Emmet. "I told everybody I knew what it said, and I didn't. Those silver marks I gave you all, for luck? That was his money, too. I'm sorry. Don't choose me."

He puts the paper down on the table. For a moment nobody moves.

Then an old woman in the second row gets up. She walks to the front, takes a new silver mark out of her apron, and puts it down on top of the paper. "I hadn't spent it," she says.

The man behind her stands up too.

- Look at Emmet. -> sh_see_emmet
- Look at Wenna. -> sh_see_wenna
- Look round at the rest of the Hall. -> sh_see_hall

# sh_see_emmet
Emmet is staring at the coin as if he doesn't know what it is.

"You don't have to do that," he tells her.

"Be quiet, Emmet," says the old woman, and she pats his arm on the way back to her seat.

-> sh_turned_vote

# sh_see_wenna
Wenna has her hand over her mouth. When she sees you looking, she pretends she was scratching her nose.

-> sh_turned_vote

# sh_see_hall
All over the Hall, people are feeling in their pockets. One man is trying to get a mark back from his small daughter, and she won't let go of it. In the end she marches up to the front and puts it down herself.

-> sh_turned_vote

# sh_turned_vote
It goes on until there's a heap of silver on the table. Emmet counts it twice, because his eyes are wet. With what he'll get for giving back the ox, it's enough to pay Strickland every copper.

"He's a good ox," Emmet says, to nobody in particular.

Wenna climbs up on a stool so that they can all see her. "I've always told you I do this because nobody else would have it," she says.

? bc_sh_wenna: She finds you in the crowd. "Somebody asked me about that today. It isn't true. I want it. I'd like you to give it to me."

? not bc_sh_wenna: "I said it again today, and it isn't true. I want it. I'd like you to give it to me."

Every hand in the Hall goes up. Emmet's is first.

? pf_owned: Merel has her hand up by the wall. She sees you looking and rolls her eyes, as if you should have known.

"Good," says Wenna. "Now, Emmet." She picks up the seed book and drops it into his arms. "You're going to help me with that."

"I can't read it," he says.

"You will by the time I've finished with you. And you can knock on doors and have people pleased to see you. I never could do that."

-> sh_turned_pay

# sh_turned_pay
Afterward she finds you outside on the bench and counts five silver marks into your hand. Through the door you can see Emmet at the table with his finger under a line.

She has a cloudy quartz bead on a string round her neck, set in a gold-washed ring. She touches it to your Contractor's Insignia, and it rings once and closes.

"I was hoping you'd find nothing," she says. "I'm glad you're nosy."

Across the grass, a cart turns round and goes off down the Timbermouth road.

*(Ending: turned. 5 silver marks, +1 Heroic Inspiration. Counts toward levelling up. One Scales job for the insignia.)*

- Return to the draft's start. -> start

# sh_exposed
set bc_sh_ending = exposed
"I didn't know," says Emmet. "He said he'd pay for the seed. I didn't know that's what it meant."

"You didn't read it?" says the old man.

Emmet looks at the floor. Someone laughs, and it isn't a kind laugh. Then they're all shouting at once, about their cows, and the field, and what they'd like to do with Sefton Strickland. Some of it is about Emmet. He stands there and takes it until his wife comes and gets him.

They've gone before Wenna asks for the vote. Nearly every hand goes up for her.

? pf_owned: Merel puts hers up with the rest. She's watching the door that Emmet went out of.

? bc_sh_clue_lane: Nobody says a word about the silver marks.

=== Go outside…

-> sh_exposed_pay

# sh_exposed_pay
It's cooler on the bench. Up the north road, the driver is leading a young ox away by lantern light. Emmet is standing at his gate in his white shirt, watching it go.

Wenna counts five silver marks into your hand. "We've still got the pasture," she says. "So thank you. I mean that." She has a quartz bead on a string round her neck, and she touches it to your Contractor's Insignia. It rings once and closes.

"What about Emmet's farm?"

"I told that driver that if his master wants it, he can come and ask for it in front of the whole Hall." She nearly smiles. "So he's letting Emmet work off the rest. It'll take him a good long while."

"You don't look like somebody who's just won."

"I've known that boy since he was born." She looks toward his gate. "He won't leave. They'll all be very polite to him, and he'll hear them stop talking every time he comes in."

*(Ending: exposed. 5 silver marks. Counts toward levelling up. One Scales job for the insignia.)*

- Return to the draft's start. -> start

# sh_close
set bc_sh_ending = close
? bc_sh_talked: [b]◈ BARLEYCROSS: GATHERING HALL[/b]

? bc_sh_talked: By the time you get up to the Hall, the benches are full and Emmet has told everybody. People turn round to look at you as you come in.

? not bc_sh_talked: It takes Wenna a long time to get them quiet again, and she has to use the bell to do it.

"One vote for each house," Wenna calls. "Hands up."

They count it twice. She wins by three.

? pf_owned: One of the three is Merel's. "I believe you," she tells you. "Nobody near me did."

Emmet comes over and shakes Wenna's hand. He goes straight past you. When he gets to the door, Strickland is waiting outside for him, with his hands in the pockets of the red coat. You can't hear what he says. You can see Emmet's face while he says it.

=== Go out and sit on the bench…

-> sh_close_pay

# sh_close_pay
The Hall has been empty for some time when Wenna comes out and sits down next to you. Strickland's cart is just leaving.

"He's having Long Meadow," she says. "For ten years. He paid me tonight."

"You gave him a field? After all that?"

"They still need seed, and I've got nothing to buy it with."

? bs_field = owned: "What about the six gold I paid you?"

? bs_field = owned: "That bought the last lot, and it's already in the ground."

"Can you do without Long Meadow?" you ask.

"It's a hay field. We'll manage without it. We couldn't manage without the pasture." She opens her hand. There are three silver marks in it. "I said five. This is what there is."

"What about Emmet?"

"He owes that man eight gold crowns by tomorrow, and he hasn't got it. So he'll lose the farm." She puts the pipe in her mouth. "I could pay it with what I got for Long Meadow, and then nobody would have any seed. I've been sitting in there trying to make it come out some other way."

She remembers your contract then. She has a quartz bead for it on a string round her neck, and she touches it to your Contractor's Insignia. It rings once and closes. "There," she says. "That's one thing finished, anyway."

*(Ending: close. 3 silver marks. Counts toward levelling up. One Scales job for the insignia. A fence goes up round Long Meadow.)*

- Come back to Barleycross a few days later. -> sh_later_close
- Return to the draft's start. -> start

# sh_take
set bc_sh_bought
You take the coin. It's warm from his pocket.

? bc_sh_paper: Strickland takes the paper out of your other hand and folds it along the same lines.

"There," he says. "Now everybody can have a pleasant evening."

=== Go back to Wenna…

-> sh_lie

# sh_lie
[b]◈ BARLEYCROSS: GATHERING HALL[/b]

Wenna is still on her bench. The light has started to go.

"There was nothing to find," you tell her. "Emmet's got a friend in Timbermouth with some money. He feels sorry for people."

"And the man at the pasture?"

"He was looking at cows."

She breathes out, and her shoulders come down. She looks ten years younger. "I hoped that was it," she says. "I didn't like to say so. That's really what I hoped you'd find." She pats your hand and goes in to ring the bell.

=== Follow her in…

-> sh_bought

# sh_bought
set bc_sh_ending = bought
? not met_emmet_rowe: A big man in a clean white shirt tells the Hall that he isn't clever, but he doesn't think anybody should have to lie awake worrying about what they owe. That's Emmet Rowe, then.

? met_emmet_rowe: Emmet stands up in a clean white shirt and tells the Hall that he isn't clever, but he doesn't think anybody should have to lie awake worrying about what they owe.

They cheer him for a long time. Then Wenna calls the vote, and they count it twice, because nobody can believe it. She's won by three. Some of them have been putting a hand up for her for so long that they did it without thinking.

? pf_owned: Merel had hers up. "She's always been fair to me," she says. "And I never trust a present."

Emmet laughs and shakes Wenna's hand. "My friend won't mind," he says. "He's been very good about it."

Wenna doesn't laugh. She was so sure that she'd be going home.

=== Go out and sit on the bench…

-> sh_bought_pay

# sh_bought_pay
It's late when she comes out and sits down next to you. A cart with a lamp on it is going away down the Timbermouth road.

? not met_osmund: "That was your man from the pasture," she says. "Strickland, he's called. He wants Long Meadow for ten years."

? met_osmund: "That was Strickland," she says. "It was him down at the pasture. I don't suppose you knew his face. He wants Long Meadow for ten years."

"And you said yes?"

"He paid me tonight, and I have to buy seed with something." She gives you three silver marks. "I said five. That's all I've got left, and I wanted you to have it. You gave me a whole day."

? bs_field = owned: "What about the six gold I paid you?" you ask.

? bs_field = owned: "That bought the last lot of seed. It's already in the ground."

She has a quartz bead on a string round her neck, and she touches it to your Contractor's Insignia. It rings once and closes, the same as it would for an honest day's work. You put her three marks in with his gold crown.

"He was very polite about it," says Wenna.

*(Ending: bought. 1 gold crown from Strickland and 3 silver marks from Wenna. One Scales job for the insignia, because Wenna doesn't know. No credit toward levelling up. Nobody in the village ever finds out. A fence goes up round Long Meadow.)*

- Come back to Barleycross a few days later. -> sh_later_bought
- Return to the draft's start. -> start

# sh_later_close
set bc_sh_visit
*(Three days or more after the vote, by day. The button on the Barleycross page: See who's working on the new fence. It shows once.)*

[b]◈ LONG MEADOW[/b]

There's a new fence round the hay field across the brook, and a board on the gate with STRICKLAND burned into it. Emmet Rowe is putting up the last side of it on his own. He's holding the rail up with his knee so that he can hammer.

He sees you, and he misses the nail.

"I got somebody to read it to me," he says. "After. All of it, slowly. You weren't lying."

"I'm sorry, Emmet. Did he take the farm?"

"He took the farm, and he took Biscuit. We can stay in the house if we pay him for it. So I'm doing this." He looks along the fence. "He pays me for it, and then I give it back to him."

He bends down to look for the nail in the grass, and it takes him longer than it should.

"I don't want to talk about it," he says. "Not with you. I know that isn't fair."

- Pick up the other end of the rail. -> sh_later_rail
- Leave him to his work. -> sh_later_leave

# sh_later_rail
You pick up the other end of the rail and hold it level. He looks at you as if he's going to tell you to put it down. Then he finds the nail and knocks it in.

You do the rest of that side together. When it's finished he gives the last post a shake, and it holds.

"Thanks," says Emmet. He picks up his hammer and goes home, back across the common, to somebody else's house.

*(An hour passes. Nothing else changes.)*

- Return to the draft's start. -> start

# sh_later_leave
"All right," you say. "I'll leave you to it."

He nods. You've got as far as the brook before the hammering starts again.

*(Nothing else changes.)*

- Return to the draft's start. -> start

# sh_later_bought
set bc_sh_visit
*(Three days or more after the vote, by day. The button on the Barleycross page: See who's working on the new fence. It shows once.)*

[b]◈ LONG MEADOW[/b]

There's a new fence round the hay field across the brook, and a board on the gate with STRICKLAND burned into it. Emmet Rowe is putting up the last side of it. He waves at you with the hammer.

? met_emmet_rowe: "It's you!" he says. "Come and look at this. Is it straight?"

? not met_emmet_rowe: "I saw you at the vote!" he says. "Come and look at this. Is it straight?"

"It's very straight," you say. "Are you working for Strickland now?"

"He's the friend I was telling everybody about." He leans on the fence. "I couldn't pay him back, you see. So he's had to take the farm, and Biscuit. That's my ox. That was my ox. But he's letting us stay in the house, and we only have to pay him a bit every month. He didn't have to do that."

He looks so grateful that you have to look at the fence.

- "Who told you what was in the paper?" -> sh_later_ask
- "You've done a good job on it." -> sh_later_praise

# sh_later_ask
"Who told you what was in the paper?" you ask.

"He did. He came all the way out here and read it to me himself, so that I'd understand it." Emmet shakes his head. "You don't get many like that. My wife says I should have asked him before I signed it. But she worries."

You could tell him what else you know. You'd have to tell him how long you've known it.

"She sounds clever," you say.

"She is!" says Emmet.

*(Nothing else changes.)*

- Return to the draft's start. -> start

# sh_later_praise
"You've done a good job on it," you tell him.

"I have, haven't I?" He knocks on the top rail. "He says that if I do this one well, there'll be more of them."

*(Nothing else changes.)*

- Return to the draft's start. -> start
```
