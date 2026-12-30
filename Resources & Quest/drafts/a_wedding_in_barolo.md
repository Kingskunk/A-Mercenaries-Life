# A Wedding in Barolo · Playable draft

[Play from the beginning](/draft#file=drafts/a_wedding_in_barolo.md) · [Story board](/boards#a_wedding_in_barolo/entry) · [Outline](../quests/a_wedding_in_barolo.md)

## Playing Barolo IV

Choose the outcome of *The Last Wagon Home* and, if applicable, the conversation over dinner. The preview begins at 14:00 after the ten-minute walk from Barolo. In game check for a fresh arrival at 10:00–14:59, people about, severity under 3, stage 5 and at least seven days since `ba_lw_done_day`. Require completion or refusal with the news already heard. Only approaching fixes the day. Keep Margot away from the yard for the remainder of a day she appears at the gate.

- Leave the side panel alone for a dry visit. Set `venue` to `rain` for a wet garden and sheltered supper, or `hall` for a cold day indoors. To test deteriorating weather, switch before the next move and stay under cover. In game use winter, `weather_cold` or `weather_severity >= 2` for the hall, otherwise `weather_wet` for the terrace. The preview switches to the lamplit picture at 19:00. The live blend runs from 17:30 to 20:30.
- Tick `ba_know_garran` for a prior visit to the Village Head’s Hall. You know his name, not his face. Use Start again to change history. Pick Pass or Miss at each roll. The two preparations each lower the last DC by one, from 12 to a minimum of 10.
- The five-minute walk up, fifteen minutes at the tables, ten by the cart and fifteen with the men take you to 14:45. The live wait to 16:00 is the remaining interval. No page time, food, Inspiration or credit is charged to a real save. Honour timed jobs, exposure on the walks and normal hunger and fatigue. Credit the family favour once on either outcome. The exit adds five minutes only if you went up to the house.
- The ending exclusions cover prior history, introductions and local actions already resolved on the page. Meeting Aldwin and the growers at the cart carries forward without a second introduction at the gate. Keep actual introductions and private moments separate from public knowledge.

```play
let name = Rowan
let known_names = Margot, Durnell, Cellan, Barolo
let stand_ins = venue
let ending_ignores = ba_aw_met_aldwin, ba_aw_met_growers, ba_lw_finished, ba_lw_declined, ba_lw_news, ba_lw_meal, ba_lw_dance, ba_lw_ending, ba_aw_evidence, ba_aw_privacy, ba_aw_approach, ba_aw_final, ba_aw_asked_yard, ba_aw_company, ba_aw_swap, ba_aw_supper, ba_aw_meal, ba_aw_both, ba_aw_danced, ba_aw_joke, ba_aw_knows_honey, ba_aw_kiss, ba_aw_moment, ba_aw_favour, ba_aw_attended

# start
bg barolo_vineyard_roads day
[b]◈ THE VINEYARD ROADS[/b]

[b]A Wedding in Barolo · Part IV[/b]

*(Choose your history with Margot. The weather setting is optional.)*

- You helped bring Ewart home. He intends to drive again. -> driving
- You helped bring Ewart home. He'll teach the younger drivers. -> teaching
- You declined the rescue and later heard the news in Barolo. -> news

# driving
set ba_lw_ending = driving
-> start_meal

# teaching
set ba_lw_ending = teaching
-> start_meal

# start_meal
set ba_lw_finished
set met_ewart_renshaw
What did you tell Margot at Durnell House?

- You enjoy dancing with the right company. -> enjoys
- You could use a lesson. -> lesson
- You'd rather listen to the music. -> listens
- You ate together but never discussed dancing. -> unknown
- You didn't stay for the meal. -> no_meal

# enjoys
set ba_lw_dance = enjoys
-> ate

# lesson
set ba_lw_dance = lesson
-> ate

# listens
set ba_lw_dance = listens
-> ate

# unknown
set ba_lw_dance = unknown
-> ate

# ate
set ba_lw_meal
-> entry

# no_meal
set ba_lw_dance = unknown
-> entry

# news
set ba_lw_declined
set ba_lw_news
set ba_lw_ending = teaching
set ba_lw_dance = unknown
-> entry

# entry
set ba_lw_stage = 5
bg barolo_vineyard_roads day
[b]◈ THE VINEYARD ROADS[/b]

? ba_lw_finished: Margot Durnell stands on the bottom rail of a gate, looking down the lane towards Barolo. Two men carrying fiddle cases turn up the drive behind her.

? ba_lw_declined: Margot Durnell has a gate pressed back against the hedge. A young man with thick dark hair has one end of a long bench through it. The other end sticks out across the lane.

- if ba_lw_finished: Stop to talk to Margot. -> rescue
- if ba_lw_declined: Take the free end of the bench. -> help_bench
- if ba_lw_declined: Step aside and make room for the man coming down the drive. -> aside
- Keep walking along the Vineyard Roads. -> pass

# pass
You carry on up the lane between the vines.

*(The ordinary road choices remain available. Try a fresh walk from Barolo another day.)*

# rescue
"Looking for me, Margot?"

She hops down. A silver comb holds her dark hair up where she usually wears a wooden one.

"I was beginning to think I'd have to go and find you. Have you got plans for this afternoon?"

"Depends. How far do I have to walk?"

"See the house with the blue shutters? My friend Edlyn's getting married there at four. She said I could bring someone." Margot smiles at you. "I'd like you to come with me."
-> offer

# help_bench
"Here, let me take the weight while you turn it."

You lift the end clear of the gatepost. A fair-haired man with rather prominent ears comes down the drive and takes it from you.

"Thanks, ${name}." Margot swings the gate back a little.
-> bench

# aside
You step out of the way and wave a fair-haired man with rather prominent ears through to take the other end.

"Afternoon, ${name}." Margot holds the gate until the two men have the bench clear.
-> bench

# bench
"This is Kitto Merriden," Margot says, nodding at the dark-haired man. "He drives for us."

set met_kitto_merriden
"I'm getting married at four," Kitto says. "Grandad's brought us enough benches to seat half the hill. Come up to the house for a drink. I'll introduce you to Edlyn."

The two men carry the bench up the drive towards a stone house with blue shutters.
-> offer

# offer
set ba_aw_favour = offered
- Walk up to the house with Margot. [5 min] -> steps
- Wish them well and carry on up the road. -> gate_no

# gate_no
set ba_aw_favour = declined
set ba_aw_left
"I can't stay today, Margot. Give the bride my best."

"I will. Enjoy the rest of your afternoon."

You head on up the Vineyard Roads.

# steps
? !venue or venue = rain: bg barolo_belward_garden day
? !venue or venue = rain: [b]◈ BELWARD HOUSE · THE GARDEN[/b]
? venue = hall: bg barolo_belward_hall day
? venue = hall: [b]◈ BELWARD HOUSE · THE HALL[/b]
? ba_lw_finished: "I'd be glad to. How do you know the bride?"

? ba_lw_declined: "I've got time for a drink. How do you know the bride, Margot?"

"We grew up together. See that terrace? We learnt to dance up there."

You follow her between the vines. Beyond the last row, two old pear trees shade the lawn in front of the house. A carriage pulls away from the steps and disappears through a stone arch.

A young woman in a wedding dress comes down the steps with her arms full of flowers. She has warm brown skin, black curls and a gap between her front teeth that shows when she smiles.

? ba_lw_finished: "Edlyn, I've brought you a guest. This is ${name}." Margot turns to you. "Edlyn Belward. And the fellow coming up behind you is Kitto Merriden. He drives for us."

? ba_lw_finished: A young man with thick dark hair and a crooked little finger offers you his hand. "Glad you could come."

? ba_lw_declined: Kitto comes back down to meet you. "Edlyn Belward, this is ${name}. I promised him a drink. Where have we put the wine?"

? ba_lw_declined: "Dad's got a jug of water and a bottle of the good white on the steps. Help yourself."

set met_edlyn_belward
set met_kitto_merriden
set ba_aw_met_couple
? ba_lw_finished: "You're very welcome," Edlyn says. "I saved you the seat beside Margot."

? ba_lw_declined: "Any friend of Margot's is welcome here," Edlyn says.

"Margot, hold these a moment, would you?"

She hands Margot the flowers and eases a loose pin back into her hair.

"That's better. Dad, come and meet Margot's guest."

A man with deep brown skin and black curls comes down the steps. A dimple shows in his cheek as he smiles and shakes your hand. "Rufin Belward. Make yourself at home."

set met_rufin_belward
? ba_lw_declined: Kitto holds up a cup. "Wine or water?"

- if ba_lw_declined: Take a little white wine. -> white
- if ba_lw_declined: Ask for water. -> water
- if ba_lw_declined: Thank him and pass on the drink. -> no_drink
=== Follow Edlyn and Kitto to the tables… -> card

# white
"I'll try the white, thanks." Kitto pours you a little. It's cool and sharp on your tongue.
-> cup

# water
"Water, please." You drink your fill and put the cup back beside the jug.
-> cup

# no_drink
"Thanks, Kitto. I'm fine for now."
-> cup

# cup
You follow Kitto and Edlyn to the tables.
-> card

# card
? !venue or venue = rain: bg barolo_belward_terrace day
? venue = hall: bg barolo_belward_hall day
? venue = hall: You step into the hall. A log settles in the fireplace. Through a wide stone arch you can see servants laying out the family silver.
? !venue or venue = rain: [b]◈ BELWARD HOUSE · THE TERRACE[/b]

? venue != hall: Stone pillars run the length of the covered terrace. Beyond the low railing, rows of vines climb the opposite hill.

Kitto stops by a folded card at the far end of a table.

"Edlyn, did you move Dad?"

"No. I put him beside you myself."

He turns the card so she can read it. "Then why's he down here?"

"Give me a minute. Mum's been seeing to the tables."

Kitto beckons you and Margot closer. He points out a man with a deep cleft in his chin and grey at his temples, some way off among the guests.

"That's my father, Godfrey. I asked him to sit with me. Now he's seen this."

- Ask Kitto why he's worried. -> trouble
- Offer to put the card back. -> move_card

# trouble
"Edlyn can put his name back where it belongs. What's worrying you?"
-> request

# move_card
"I can put it back for you. Which side did you want him on?"

"On my right. Trouble is, he's seen it here already."
-> request

# request
"When I left the family vineyard to drive for the Durnells, Dad told me if I liked eating with the drivers so much, I could take all my meals there."

Kitto runs his thumb along the fold in the card. "We still talk. But this was going to be the first time we'd sat down to a meal together since I left."

"I could have a word with him," Margot says. "Mind you, last time I tried, he told me my father had stolen his son."

Kitto looks at you. "Could you give me a hand? I'd like to talk to him without half the family listening in."

- Help Kitto get a word with his father. [40 min] -> mother
- Leave the family to it and walk back to the road. [5 min] -> family_no

# family_no
"I think you'd do better with someone who knows him. I hope he stays for you, Kitto."

You give the couple your best wishes and follow the drive back down to the lane.
set ba_aw_favour = declined
-> return_day

# mother
set ba_aw_favour = helping
"All right. Let's find out why they moved him first."

Edlyn leads you over to a woman with silver streaks in her dark hair. She's straightening the forks on the long table.

"Mum, this is ${name}. He's here with Margot."

"Elfrida Belward." The woman offers you her hand. "Do sit down if you can find a chair."

set met_elfrida_belward
"Mum, why have you put the Avenels beside us? Kitto's dad was meant to sit there."

"I spent my wedding supper going round the room thanking people. By the time I got back, they'd taken my plate away. I thought if you had the Avenels here, you might get to eat."

"I'll go round with you after the vows. But I want Dad on one side of me and Kitto on the other. And he wants his father beside him."

Elfrida looks over at Kitto. "Oh, Kitto. I didn't know." She calls over two of the men laying out the silver.

? !venue: "We'll put the twenty of you back under the pear trees. The other forty can eat up here."

? venue = rain: "We'll put the twenty of you behind the screens at this end. The other forty can have the rest of the terrace."

? venue = hall: "We'll put the twenty of you through in the dining room. There's room for the other forty in here."

Godfrey's gathering up his things. A basket of folded cards and loose papers sits beside Elfrida.

- Help move the furniture while Godfrey can still see Kitto set his place. [Athletics DC 11] -> Pass: lift | Miss: lift_miss
- Look for the couple's original seating plan. [Investigation DC 11] -> Pass: sketch | Miss: sketch_miss
- Offer to greet guests so Elfrida can explain the change to Godfrey. [Persuasion DC 11] -> Pass: greeters | Miss: greet_miss

# lift
set ba_aw_evidence = place
"Give me this end. Let's get it in place while he's still looking."

? !venue: You get both hands under the table and lift with the others.

? venue: You and two of the servants lift a long bench to make room for the family table.

You take the weight as the others turn the corner. Kitto has time to lay out two plates side by side.

"Dad, over here. I've put you on my right."

Godfrey looks from his son to the two plates before he turns towards the arch.
-> chairs_done

# lift_miss
"Give me this end. Let's get it in place while he's still looking."

? !venue: You get both hands under the table and lift with the others.

? venue: You and two of the servants lift a long bench to make room for the family table.

One leg catches against the wall. You have to put the whole thing down, change your grip and lift again. By the time you've got it into place, Godfrey's gone.
-> chairs_done

# sketch
set ba_aw_evidence = sketch
"Did either of you write it down?"

"I put Dad's name on one of Edlyn's drawings," Kitto says. "Try the basket."

You sort through the folded papers under the cards.

You find a drawing folded round a handful of loose cards. Kitto puts his finger on two names crammed together at the end of the table.

"That's my writing. I'll take it with me."

You give him the paper.
-> chairs_done

# sketch_miss
"Did either of you write it down?"

"I put Dad's name on one of Edlyn's drawings," Kitto says. "Try the basket."

You sort through the folded papers under the cards.

You turn out the last few cards. All you find underneath is a list of how many people are coming. One of the women setting the tables needs the basket back.
-> chairs_done

# greeters
set ba_aw_evidence = host
"Give me the names," you tell Elfrida. "I'll make sure they get a word with the bride. That'll give you time to tell Kitto's father what happened."

"Would you? Thank you. Rufin can point them out to you."

Elfrida catches Godfrey by the arm before he goes. She points to the long table as they talk. You can't hear them over the scrape of furniture.
-> chairs_done

# greet_miss
"Give me the names," you tell Elfrida. "I'll make sure they get a word with the bride. That'll give you time to tell Kitto's father what happened."

"That's kind of you, but my husband knows them all. I'd better let him do it."

A girl brings her two handfuls of cards. By the time they've sorted them out, Godfrey's gone.
-> chairs_done

# chairs_done
? !ba_aw_evidence: Kitto puts his father's name beside his own. "I'll have to tell him myself."

? ba_aw_evidence = sketch: Kitto folds the drawing and slips it into his pocket.

? ba_aw_evidence = host: Elfrida goes back to the silver. Godfrey heads out past a cart by the arch.

? ba_aw_evidence = place: Kitto leaves the two plates where his father saw them.

"Grandad might know where he's going," Kitto says. "Come and meet him."

=== Walk over to the cart… -> cart

# cart
? !venue: [b]◈ BELWARD HOUSE · THE GARDEN[/b]
? !venue: bg barolo_belward_garden day
? venue = rain: bg barolo_belward_terrace day
? venue = hall: bg barolo_belward_hall day
? !venue: You cross the lawn to a cart beside the carriage arch.

? venue = rain: You follow Kitto along the covered terrace to the arch. A cart stands just under the roof.

? venue = hall: Kitto leads you through a side passage to a covered entrance where a cart stands beside the stable.

A broad woman with a thick auburn braid and freckles across her cheeks lifts a bench off the cart with a fair-haired man.

? ba_lw_declined: You recognise his prominent ears from the gate.

? ba_lw_finished: His ears stick out through his hair.

"Clarice Harlby and Lambert Lydell," Edlyn tells you. "They grow grapes on the lower lane. They taught Margot and me to dance."

set met_clarice_harlby
set met_lambert_lydell
set ba_aw_met_growers
"We had to stop them both trying to lead," Clarice says.

"I was showing her where to go," Margot says.

An old man with sparse white hair and a crooked nose leans down from the cart and hands Kitto a cushion.

"Save that for me, lad. Those benches were hard enough when I was your age."

"You'll have a proper chair for supper, Grandad." Kitto offers him an arm down. "This is my grandfather, Aldwin Merriden. Grandad, this is ${name}."

set met_aldwin_merriden
set ba_aw_met_aldwin
-> yard

# yard
"Are these from your old coaching yard on the Broadmead road?" Margot asks.

"They are. I still live in the house. I'd like to sell to someone who'll get the wagons running again."

set ba_aw_knows_yard
Margot takes the cushion from Kitto. "I used to sit on two of these to see over the front of a wagon. Didn't you have a man coming round to look at it?"

"First thing he asked was how much it'd cost to pull the house down."

"What did you tell him?"

"That depended on whether I was still in it."

- Ask Aldwin how much work the yard needs. -> roof
- Ask him where Kitto's father went. -> father

# roof
set ba_aw_asked_yard
"Seems a waste to pull it down. How much work does the place need?"

"The warehouse needs a new roof. House is sound, though, and so are the stables. I miss hearing the wagons come in."

"Grandad, did you see where Dad went?" Kitto asks.
-> ride

# father
"Kitto wants a word with his father. Have you seen him?"
-> ride

# ride
Aldwin points past the cart. "There, by the arch. He wants me to take him home after the vows."

Kitto looks over. Half a dozen guests are making their way towards his father.

"I'd like to catch him before they do. Can you give me a hand?"

Edlyn takes her flowers back and goes to get ready. Margot carries the cushion off to Aldwin's chair. Clarice and Lambert have rested the last bench across a narrow side entrance.

- Watch Godfrey for a chance to get him away from the crowd. [Insight DC 11] -> Pass: read | Miss: read_miss
- Get the guests to practise a dance with Clarice and you. [Performance DC 11] -> Pass: turn | Miss: turn_miss
- Balance on the step and swing the bench clear with Lambert. [Acrobatics DC 11] -> Pass: path | Miss: path_miss

# read
set ba_aw_approach = read
"Let me see if I can get him on his own."

You watch Godfrey as Kitto waves to him.

He starts towards Kitto, then stops when the guests turn to look. You get there first.

"Would you like a moment with your son? There's room in the passage."

"I would, thank you." He steps inside and beckons Kitto over.
-> private

# read_miss
set ba_aw_approach = read
"Let me see if I can get him on his own."

You watch Godfrey as Kitto waves to him.

You go over when Godfrey raises a hand. "Excuse me, could I borrow you for a moment?"

He offers his hand to shake. "Are you here with the Belwards?" The first of the guests catches up and asks you the same thing.
-> formal

# turn
set ba_aw_approach = turn
"Clarice, show me the first few steps, will you? Anyone else want to try?"

You offer her your hand and lead her out in front of the approaching guests.

Two of the guests fall in beside you. Clarice calls the next turn and the others follow. Kitto slips past to join his father.
-> private

# turn_miss
set ba_aw_approach = turn
"Clarice, show me the first few steps, will you? Anyone else want to try?"

You offer her your hand and lead her out in front of the approaching guests.

The guests smile and carry on. Clarice takes you through the turn anyway, then shows you where your foot went wrong.
-> formal

# path
set ba_aw_approach = path
"Lambert, give me the far end." You step up onto the narrow ledge beside the entrance, take the weight from Clarice and swing the bench round.

You clear the corner by a finger's width. Kitto waves his father through the opening and follows him.
-> private

# path_miss
set ba_aw_approach = path
"Lambert, give me the far end." You step up onto the narrow ledge beside the entrance, take the weight from Clarice and swing the bench round.

Your heel slips off the step. You catch yourself, but there's no room left to turn. You back out and take the bench round to the wider entrance with Lambert.
-> formal

# private
set ba_aw_privacy
You give them a minute together. When you look round, Kitto has his hand on his father's shoulder.
-> arch

# formal
unset ba_aw_privacy
Godfrey shakes his son's hand in front of everybody. "Congratulations, Kitto."

Rufin calls the guests over for a drink, leaving father and son by the arch.
-> arch

# arch
Clarice and Lambert take the bench inside. Kitto catches your eye and waves you over.

"Dad, this is ${name}. He's been helping us with the tables." Kitto turns to you. "My father, Godfrey Merriden."

set met_godfrey_merriden
? ba_aw_privacy: Godfrey gives your hand a firm squeeze. "Good to meet you."

? ba_aw_approach = read and !ba_aw_privacy: "So you're with Kitto," Godfrey says. "Sorry, I thought you were one of Edlyn's cousins."

? !ba_aw_privacy: Godfrey glances after the departing guests before he turns back to Kitto.

"Grandad said you were leaving," Kitto says.

"I'll stay to see you married. I thought you'd want your friends around you afterwards."

"I wanted you beside me."

? ba_aw_evidence = place: "I saw you lay those plates out," Godfrey says. "Did Edlyn put you up to that?"

? ba_aw_evidence = host: "Elfrida told me she moved my name. Was it Edlyn who sent her over?"

? ba_aw_evidence = sketch: Kitto opens the drawing. "Look. I put your name down myself."

? ba_aw_evidence = sketch: Godfrey bends over the drawing. "Was that your idea or Edlyn's?"

? !ba_aw_evidence: "Did you? Or did Edlyn ask you to come out here?"

"Edlyn wasn't there when we had that row, Dad. I was."

Beside you, a boy in the stable entrance is trying to free a twisted strap. Every time he reaches up, the cart horse tosses its head.
-> ask

# ask
- if ba_aw_evidence and ba_aw_privacy: Tell Godfrey what you saw. [Persuasion DC 10] -> Pass: vouch | Miss: vouch_miss
- if (ba_aw_evidence and !ba_aw_privacy) or (!ba_aw_evidence and ba_aw_privacy): Tell Godfrey what you saw. [Persuasion DC 11] -> Pass: vouch | Miss: vouch_miss
- if !ba_aw_evidence and !ba_aw_privacy: Tell Godfrey what you saw. [Persuasion DC 12] -> Pass: vouch | Miss: vouch_miss
- if ba_aw_evidence and ba_aw_privacy: Find the right moment to leave them alone. [Insight DC 10] -> Pass: space | Miss: space_miss
- if (ba_aw_evidence and !ba_aw_privacy) or (!ba_aw_evidence and ba_aw_privacy): Find the right moment to leave them alone. [Insight DC 11] -> Pass: space | Miss: space_miss
- if !ba_aw_evidence and !ba_aw_privacy: Find the right moment to leave them alone. [Insight DC 12] -> Pass: space | Miss: space_miss
- if ba_aw_evidence and ba_aw_privacy: Settle the horse and ask them to help with the strap. [Animal Handling DC 10] -> Pass: horse | Miss: horse_miss
- if (ba_aw_evidence and !ba_aw_privacy) or (!ba_aw_evidence and ba_aw_privacy): Settle the horse and ask them to help with the strap. [Animal Handling DC 11] -> Pass: horse | Miss: horse_miss
- if !ba_aw_evidence and !ba_aw_privacy: Settle the horse and ask them to help with the strap. [Animal Handling DC 12] -> Pass: horse | Miss: horse_miss

# vouch
set ba_aw_final = vouch
"I was there when he saw your name down the far end," you tell Godfrey. "First thing he did was ask Edlyn what had happened."

Godfrey turns to his son. "You went straight to her?"
-> together

# vouch_miss
set ba_aw_final = vouch
"I was there when he saw your name down the far end," you tell Godfrey. "First thing he did was ask Edlyn what had happened."

"I'm sure you're right," Godfrey tells you. "It's good of you to take the trouble."

Kitto waits for his father to look at him. When he doesn't, Kitto steps in front of him.
-> apart

# space
set ba_aw_final = space
Kitto starts to explain. You watch his father open his mouth twice without getting a word in.

You touch Kitto's elbow. "Give him a moment. I think he's trying to tell you something."

Kitto stops. His father starts to speak again.

You walk back towards the cart, well out of earshot. A little later Kitto comes to find you. He has to wipe his eyes before he can speak.

"He said he was sorry. I can't remember the last time Dad said that to me. I asked him to stay and eat with me, and he said yes."
-> together_report

# space_miss
set ba_aw_final = space
Kitto starts to explain. You watch his father open his mouth twice without getting a word in.

You touch Kitto's elbow. "Give him a moment. I think he's trying to tell you something."

You give them some room and wander back to the cart. Kitto comes over a few minutes later.

"He started talking about the vines. I asked him outright if he'd sit with me. He'd rather eat with the other growers."

Kitto looks down at his hands. "At least he's staying."
-> apart_report

# horse
set ba_aw_final = horse
"Want me to take his head?" you ask the boy.

He nods and passes you the lead. You run a hand down the horse's neck, speaking softly.

"Kitto, could you and your dad give me a hand with this strap?"

The horse lowers its head. Kitto works a finger under the strap and Godfrey steadies the buckle for him. Between them they get it lying flat.

"You still do that the way your grandad taught you," Godfrey says.

You give the lead back to the boy.
-> together

# horse_miss
set ba_aw_final = horse
"Want me to take his head?" you ask the boy.

He nods and passes you the lead. You run a hand down the horse's neck, speaking softly.

"Kitto, could you and your dad give me a hand with this strap?"

The horse backs away. "Here, he knows me," the boy says. You give him the lead. By the time Kitto reaches the buckle, his father has stepped away.

"Dad, wait."
-> apart

# together
? ba_aw_final = vouch: "Of course I did. I thought you'd gone to all that trouble to come here and I'd managed to offend you before you even got in the door."

? ba_aw_final = horse: "Grandad always said you were better with horses than he was."

"Kitto, I'm sorry I told you to go and eat with the drivers," Godfrey says. "I should've come down to the yard and told you that myself."

"I'd have liked that." Kitto takes a breath. "Will you stay and have supper with me?"

"I will."
-> together_report

# together_report
set ba_aw_favour = together
? ba_aw_final = space: By the time you reach the steps, Godfrey is telling Aldwin he won't need a lift after the vows.

? ba_aw_final != space: You walk back with them. Godfrey stops at the cart to tell Aldwin he's staying for supper.

You find Edlyn waiting at the foot of the stairs. Kitto grins at her. "He's sitting with me."

She puts both arms round him.
-> thanks

# apart
"Will you stay and have supper with me?" Kitto asks.

"I'm glad you asked, son. I'll stay for the meal. I'd like to sit with the lads from the lower lane, if that's all right."

Kitto nods. "I'll see who'll swap."
-> apart_report

# apart_report
set ba_aw_favour = apart
? ba_aw_final = space: On the way back to the house you hear Godfrey telling Aldwin he won't need that lift after all.

? ba_aw_final != space: Godfrey goes to tell Aldwin he won't need that lift after all. You walk back with Kitto.

Kitto tells Edlyn where his father wants to sit. Clarice offers to trade places with him. Edlyn takes Kitto's hand and the two of them go over to thank her.
-> thanks

# thanks
? !venue or venue = rain: bg barolo_belward_terrace day
? venue = hall: bg barolo_belward_hall day
? ba_aw_evidence = sketch: Kitto returns the folded drawing to Edlyn.
? !venue: [b]◈ BELWARD HOUSE · THE TERRACE[/b]

? ba_aw_favour = together: "Thanks, ${name}," Kitto says. "I'd been trying to work out how to ask him since we set the date."

? ba_aw_favour = apart: "Thanks for giving me the chance to ask," Kitto says. "I'd have hated to see him go without saying anything."

? ba_lw_declined: "I'd like you to stay," Edlyn says to you. "There's a place for you with Margot if you'd like it."

? ba_lw_finished: "I'm glad you came with Margot," Edlyn says. "You'll stay to see us married, won't you?"

*(14:45 · Family favour complete. One quest counted. The vows are at 16:00.)*

- Stay for the wedding and greet the newlyweds. [Until 17:00] -> stay
- Wish them well and head back to the road. [5 min] -> favour_exit

# favour_exit
"I've got to go, I'm afraid. I hope you two have a lovely evening."

? ba_aw_evidence = host: You find Rufin before you leave. "I offered to help with the introductions, but I can't stay for the vows. Can you take over?"

? ba_aw_evidence = host: "Of course. I'll see to it."

You say goodbye to Margot and walk down between the vines.

*(14:50 · The family favour stands.)*
-> return_day

# stay
set ba_aw_attended
"I'd love to stay. Let me know if there's anything else I can help with."

Kitto hurries off to change. Two little girls have a length of blue ribbon stretched between them. Margot takes a pair of scissors from the older one.

"These are Edlyn's cousins. They need sixty pieces, all the same length. I've got a while before she needs me upstairs. Fancy giving us a hand?"

- Help Margot and the girls cut the ribbons. -> ribbons
- Invite Margot to listen to the musicians rehearse instead. -> rehearsal

# ribbons
"I'll measure if you cut."

You mark the length of the first piece against your forearm. The girls wind the rest off the roll while Margot cuts. By the time you finish, the younger girl has tied three of them round your wrist.

"She's taken a shine to you," Margot says.

"I'd offer you my other hand," you tell the girl, "but I'd quite like to eat tonight."

She giggles and lets you go. You loosen the knots, keep one ribbon and put the other two back. Together you carry the basket over to the musicians.
-> warning

# rehearsal
"Have you got time to sit and listen to the fiddles with me?"

Margot cuts a piece to show the girls how long she wants the rest, hands the scissors back and joins you. You sit close enough to hear one of the fiddlers quietly singing the words as he plays.

"I never knew there were words to that one," she says. "My father whistles it when he's getting dressed."

By the time the girls bring the basket over, you've picked up most of the tune.
-> warning

# warning
? !venue or venue = rain: bg barolo_belward_terrace day
? venue = hall: bg barolo_belward_hall day
Margot goes upstairs to help Edlyn. When she comes back, the girls are handing out ribbons and Kitto's waiting with his grandfather.

"See the one with the long chin? Chestnut hair, blue eyes. That's Garran Avenel."

? ba_know_garran: "I've heard the name. He's the one who'll inherit his aunt's land, isn't he?"

? ba_know_garran: "That's him."

? !ba_know_garran: "He's Mistress Tressa's nephew," Margot says. "He'll inherit the Avenel vineyards."

set met_garran_avenel
set ba_know_garran
"I heard him telling Clarice my father wants him for a son-in-law. I'd love to hear exactly what Dad said to him."

"Do you want me there when you ask?"

"I'd like you there. I'll do the asking." She slips a ribbon round her wrist. "He'll want to know which of us asked the other. We could let him guess for a bit."

- Spend the evening together as friends. -> friend
- if ba_lw_dance != listens: Flirt with Margot and ask for the first dance. -> flirt
- if ba_lw_dance = listens: Tell her you'd like some time alone together tonight. -> flirt
- Agree to have a little fun at Garran's expense. -> joke
- Sit with the neighbours and meet Margot after supper. -> mix

# friend
set ba_aw_company = friends
"I'll be there. As a friend, mind you. Save me that seat? I'd like to hear Edlyn's side of those dancing lessons."

"I'll bring her over. She tells it differently every time."
-> vows

# flirt
set ba_aw_company = flirt
? ba_lw_dance != listens: "Have you promised anyone the first dance?"

? ba_lw_dance != listens: "Why? Are you offering?"

? ba_lw_dance != listens: "I had my eye on the second one, too."

? ba_lw_dance != listens: Margot takes your arm. "Let's see how we get on with the first."

? ba_lw_dance = listens: "I was hoping I'd get a little time with you tonight. Just us."

? ba_lw_dance = listens: "I'd like that. Come and find me after supper when everyone's dancing."
-> vows

# joke
set ba_aw_company = joke
set ba_aw_joke
"I'll leave him guessing, then. Give me a nudge if you want me to stop."

"All right. Just between the two of us, though. I don't want him thinking we're making fun of him."
-> vows

# mix
set ba_aw_company = mix
set ba_aw_swap
"I'll go and introduce myself to the neighbours. Find me when the music starts?"

"Of course. I'll swap you with Lambert. He'll be glad of a chance to sit with the family."

She goes over to arrange it. Lambert waves you across.
-> vows

# vows
? !venue or venue = rain: bg barolo_belward_terrace day
? venue = hall: bg barolo_belward_hall day
? ba_aw_swap: You find a place beside Lambert as the first fiddle starts up.

? !ba_aw_swap: The first fiddle starts up. Margot stands beside you, watching the stairs.

Edlyn comes down on Rufin's arm. He's holding her flowers in his free hand. Halfway to Kitto she has to stop and ask him for them.

One of the girls takes a longer ribbon from her pocket. She gives Edlyn one end and Kitto the other.

Kitto gets as far as the first loop before the ribbon slips between his fingers. Edlyn steadies his hand. Together they tie the knot.

"I was going to tell you all the places I'd take you," he says. "Then I remembered you've been to most of them."

"I'd like to go again with you."

They exchange their vows with their hands still joined. As soon as they kiss, the little girl beside them lets go of the basket.

- Join in the cheering. -> cheer
- Pick up the basket and watch the couple together. -> watch

# cheer
You clap and call out your congratulations. Kitto turns at the sound of your voice and lifts their joined hands for everyone to see. The little girl scrambles to pick up her basket.
-> greetings

# watch
You pick up the basket and hand it back to the girl. By the time you turn round Edlyn's trying to get the knot loose with her teeth. Kitto bends down to help her.
-> greetings

# greetings
Godfrey waits for them at the end of the row. He kisses Edlyn on the cheek and draws Kitto into a brief hug.

? ba_aw_evidence = host: Rufin points out the guests Elfrida wanted you to introduce. You spend the next hour bringing them over a few at a time. By the time you reach the last couple, Kitto's got the hang of slipping away for a drink between introductions.

? ba_aw_evidence != host: Rufin brings the guests over a few at a time. You get a chance to congratulate Edlyn and Kitto before the girls go round calling everyone to supper.

? ba_aw_evidence = host: You shake Kitto's hand and congratulate Edlyn as the girls call everyone to supper.

- Join the guests for supper. [17:00 to 18:00] -> sit
- Say goodbye before supper. [Back by 17:05] -> vows_exit

# vows_exit
"I'll leave you to your supper. Thank you for having me."

? ba_aw_swap: You catch Lambert on his way to supper. "I'm heading off, Lambert. Enjoy your supper with Margot. See if you can get a word in between courses."

? ba_aw_swap: He laughs. "I'll tell her you said that."

? !ba_aw_swap: Margot waves Lambert over. "There's a seat going beside me, if you'd like it."

Margot walks you to the steps.

You walk back down the drive.
-> return_day

# sit
? !venue: bg barolo_belward_garden day
? venue = rain: bg barolo_belward_terrace day
? venue = hall: bg barolo_belward_hall day
"Show me where I'm sitting, will you?"
? !venue: [b]◈ BELWARD HOUSE · THE GARDEN[/b]

? ba_aw_favour = together: Kitto pulls out the chair on his right for his father. Before he's had a bite, Godfrey's asking him about his team. Kitto starts telling him how he got a nervous young mare used to the sound of the wagon. His father listens all the way to the end.

? ba_aw_favour = apart: Clarice takes the chair on Kitto's right. He looks down the table.

? ba_aw_favour = apart and !venue: Beyond the trees, his father is settling in with the growers on the terrace.

? ba_aw_favour = apart and venue = hall: Through the wide arch you can see his father settling in with the growers.

? ba_aw_favour = apart and venue = rain: His father takes a seat with the growers on the far side of the screens.

? ba_aw_favour = apart: Edlyn slips her hand into Kitto's and he turns back to her.

? ba_aw_swap: Lambert shows you where to sit with his neighbours, then takes your place beside Margot.

? !ba_aw_swap: Margot draws out the chair beside hers for you.

Someone sets a dish of roast chicken and onions in front of you. Steam rises from a loaf as someone tears it in half.

- Help yourself to the roast and some bread. -> eat
- Pass the food along without eating. -> skip

# eat
set ba_aw_meal
You take a piece of dark meat and a spoonful of onions, then mop up the juices with the bread.

*([b]Fed[/b] · Wedding supper)*
-> glass

# skip
unset ba_aw_meal
You pass the dish and the bread along to the next guest.
-> glass

# glass
Rufin gets to his feet with a cup in his hand.

"Edlyn, when you were little you used to ask me who'd look after your mother and me when you got married." He smiles at her. "I think we can manage. Go and see some of those places he promised you."

He raises his cup. "To Edlyn and Kitto."

A bottle of white wine and a jug of water are going round.

- Raise a cup of wine. -> wine
- Toast them with water. -> clear
- Join the toast without a drink. -> dry

# wine
You pour a little wine, raise your cup to the couple and take a sip.
-> supper

# clear
You fill your cup from the jug and drink to the newlyweds.
-> supper

# dry
"To Edlyn and Kitto!" You join in the call and let the bottle go by.
-> supper

# supper
Rufin opens a hand towards the other tables. "Anyone else?"

- Offer a toast of your own. -> toast
- Ask Edlyn about those dancing lessons when she comes round. -> story
- Spend some time with the growers from the lower lane. -> neighbours

# toast
set ba_aw_supper = toast
You stand. "To Edlyn and Kitto. Wherever you go, may you always find your way back to this table."

Kitto lifts his cup to you. Edlyn leans across him to catch your eye. "And may there always be room for you at it."

? ba_aw_company = friends: Margot brings Edlyn round as the plates are cleared. "Tell him how we learnt to dance."

? ba_aw_company = friends: "I used to stand on her feet," Edlyn says. "It was the only way I could keep up."

? ba_aw_company = friends: Margot laughs. "You were meant to do that with your father."
-> ewart

# story
set ba_aw_supper = story
? ba_aw_swap: Edlyn and Kitto stop to talk with the growers. Margot comes over with them.

? !ba_aw_swap: Margot catches Edlyn by the hand as she comes round the table and pulls up a chair for her.

"Clarice said you both wanted to lead," you say. "Which of you won?"

"Margot did," Edlyn says. "She made me learn the man's steps so she could practise both parts. I spent half the summer going backwards."

"You counted out loud through every tune," Margot says. "I can still hear you doing it."

- Ask Margot to show you both parts later. -> both
- Ask Edlyn what finally helped her get the steps right. -> counting

# both
set ba_aw_both
"Show me both parts later, will you? I want to know what I've let myself in for."

"Gladly." Margot puts a hand on your shoulder. "This one's mine when we turn."
-> ewart

# counting
"So how did you learn to dance without counting?"

"Kitto sang along while we danced. I had to stop if I wanted to hear him."

She goes to find him, humming a few bars as she goes.
-> ewart

# neighbours
set ba_aw_supper = growers
? ba_aw_company = friends: Before you go, Margot brings Edlyn over as promised. Edlyn tells you how they used to practise with the kitchen door open so they could hear the music from upstairs.

? !ba_aw_swap: When the plates are cleared you take a seat with the growers.

? ba_aw_swap: You turn to the growers beside you and introduce yourself.

Clarice pulls up a chair and you make room for her. "Which vineyard is yours?" you ask.

"Mine starts at the stone steps. You know the ones cut straight into the bank? Lambert's on the next slope."

Lambert comes round carrying a little wooden stool. "I used to carry this down those steps for my mother. She'd sit on it all afternoon watching the dancing. Taught me the opening figure from that seat."

"You'll have to show me how it goes."

"I'll call it out for you. Come and find me when the tables are clear."
-> ewart

# ewart
? !venue or venue = rain: bg barolo_belward_terrace day
? venue = hall: bg barolo_belward_hall day
? ba_aw_supper = growers: Lambert puts the stool by the musicians as Margot comes to join you.
? !venue: [b]◈ BELWARD HOUSE · THE TERRACE[/b]

? ba_aw_supper != growers and !ba_aw_swap: When you and Margot get up from the table she takes you over to the other guests.

? ba_aw_supper != growers and ba_aw_swap: Margot finds you as the last plates go back to the kitchen.

? met_ewart_renshaw: Ewart Renshaw waves to you from a chair near the musicians. He's got one foot up on a low bench.

? !met_ewart_renshaw: An older man with deep brown skin and close grey curls sits near the musicians with one foot up on a low bench. He waves to Margot.

? !met_ewart_renshaw: "We brought him home from the quarry," Margot says. "Would you like to meet him?"

- Go over and say hello. -> visit_driver
- Give him a wave and let him finish his supper. -> allow_rest

# visit_driver
? !met_ewart_renshaw: "I'd like that." You walk over with Margot.

? !met_ewart_renshaw: "This is Ewart Renshaw," Margot says. "Ewart, this is ${name}."

? !met_ewart_renshaw: "Good to meet you, Ewart. Have you got a decent view from there?"

? met_ewart_renshaw: You go over and shake Ewart's hand. "Have you got a decent view from there?"

set met_ewart_renshaw
"Best seat in the house. I like to see who the young ones ask when their mothers aren't looking."

? ba_lw_ending = driving: "Got a young fellow coming out with me on the next short run," he adds. "I'll let him drive as far as the mill. See how he gets on."

? ba_lw_ending = teaching: A young man comes over to ask how to get a pair of mules through the yard gate without catching the wheel.

? ba_lw_ending = teaching: "Give yourself more room on the turn. We'll try it together in the yard." Ewart waves him away. "Go on. That girl's been waiting long enough."

You leave him to his view.
-> plates

# allow_rest
You give him a wave and leave him to finish his supper.
-> plates

# plates
The servants carry the benches to the sides of the floor. One of the fiddlers draws his bow across the strings and the conversations die down.

- Stay for the first set. [18:00 to 18:30] -> music
- Say goodnight and return to the road. [Back by 18:05] -> supper_exit

# supper_exit
"I'll have to miss the dancing, Margot. I'm glad I came."

She walks you to the steps. The first tune follows you down the drive.
-> return_day

# music
? !venue or venue = rain: bg barolo_belward_terrace day
? venue = hall: bg barolo_belward_hall day
Kitto offers Edlyn his hand. They take the first turn alone. When they come round the second time, he's singing softly to her.

Lambert calls for two lines facing each other.

? ba_aw_swap: Margot finds you among the neighbours and slips in beside you.

? !ba_aw_swap: Margot turns to you.

? ba_lw_dance = enjoys: "I've found us one where we change partners. Come on." She holds out her hand.

? ba_lw_dance = lesson: "Remember what I told you? Watch the first pair. They're the two in blue."

? ba_lw_dance = lesson and ba_aw_company = flirt: "You remember what I told you about my feet?"

? ba_lw_dance = lesson and ba_aw_company = flirt: "I've got all evening to teach you."

? ba_lw_dance = listens: "I've found us a good seat. You can see both lines from here."

? ba_lw_dance = unknown: "Do you dance, or would you rather sit this one out with me?"

? ba_aw_both: She touches your shoulder. "I can show you that turn now, if you like."
-> first_set

# first_set
- Dance with Margot. -> dance
- Join Clarice and Lambert for the opening figure. -> figures
- Sit with Margot beside the musicians. -> tune

# dance
set ba_aw_danced
"I'd like this one with you."

You take her hand and step into the line opposite her.

? ba_lw_dance = lesson: You copy the pair in blue. Two steps forward, right hands together, then round you go. Margot mouths the count to you.

? ba_lw_dance != lesson: At Lambert's call you step forward, join right hands and turn together.

You have a different partner each time the tune comes round. By the time you reach the end of the line, Margot's waiting there for you.

? ba_aw_both: "My turn to lead." Her palm settles on your shoulder. You follow her back through the line, turning the other way this time.

? !ba_aw_both: She hooks her arm through yours and the two of you skip back between the dancers.

? ba_aw_company = flirt and ba_lw_dance != listens: "Still want that second dance?" she asks.

- if ba_aw_company = flirt and ba_lw_dance != listens: Take her up on the second dance. -> second
- if ba_aw_company = flirt and ba_lw_dance != listens: Catch your breath with her instead. -> breath
-> set_end

# second
"I've been saving my best steps for this one."

You draw her back into the line. Halfway through the next tune she misses a step and you catch her round the waist. She laughs against your shoulder before you turn again.
-> set_end

# breath
"Give me a moment. I'm still trying to get my breath back."

You sit together at the edge of the floor and watch the next set.
-> set_end

# figures
"Show me that first figure, Lambert."

You join the neighbours. Lambert walks you through the turn and Clarice takes your hand.

? ba_aw_approach = turn: "Start with the step we did by the cart," she says.

? ba_aw_approach != turn: "Start on your left foot," she says. "I'll come round the other side."

You turn under her arm and come out beside Lambert at the head of the line.

- Lead the next round with Clarice. -> lead
- Fall back in beside Lambert. -> follow

# lead
"Come on, Clarice. Let's give them something to follow."

You take her hand and lead the whole line in a winding turn round the floor. She sends you back to Margot with a clap on the shoulder.
-> set_end

# follow
You step back beside Lambert and let the next pair through. When the tune ends, Margot comes over to join you.
-> set_end

# tune
"I'd rather sit with you."

You take a seat with Margot beside the musicians. During a pause, one of the fiddlers leans over.

"Any requests?" he asks. The two little girls call out for a quick tune.

- Ask for a quick tune for the girls. -> quick
- Ask for something slow enough for the older guests to join in. -> slow

# quick
"Something quick for these two, please. I think they're ready to sing it for you."

The fiddler beckons the girls over to sing him the first few notes. He picks it up halfway through and off they go, chasing one another round the dancers.
-> stairs

# slow
"Something a bit slower, if you know one. Let's get the rest of them up."

He tries a few bars. An old couple by the wall get to their feet and several others follow.
-> stairs

# stairs
? met_ewart_renshaw: Ewart taps the beat on his knee.

? !met_ewart_renshaw: The man with the grey curls taps the beat on his knee.

"Edlyn and I used to sit on the stairs and listen when her older sisters got married," Margot says. "We'd wait until her mother went to bed and come down for the last dance."

"Did you get away with it?"

"Once. The second time she was sitting on the bottom step waiting for us."

Margot rests her shoulder against yours as the fiddler starts another tune.

- Ask her up for this one. -> ask_up
- Stay beside her and listen. -> remain

# ask_up
set ba_aw_danced
"Shall we have a dance before Edlyn's mother catches us?"

You offer Margot your hand. She takes it and follows you onto the floor. You keep to the edge where you've got room to turn together.
-> set_end

# remain
You settle back beside Margot. When the melody comes round again she hums along with it, just loud enough for you to hear.
-> set_end

# set_end
The fiddlers put down their bows. Lambert brings a jug and two cups over to them.

- Stay for the next set. [18:30 to 19:00] -> garran
- Thank Margot and leave the party. [Back by 18:35] -> music_exit

# music_exit
"Thanks for asking me along, Margot. I've enjoyed myself."

"I'm glad you came." She walks you as far as the steps and you head back down the drive.
-> return_day

# garran
? ba_aw_swap: You're standing beside Lambert when Garran Avenel stops within earshot.

? !ba_aw_swap: Garran Avenel comes over to join you and Margot.

? ba_aw_danced: "Margot, I saw you two dancing. Is there something you'd like to announce?"

? ba_aw_danced: "If you mean the dance, I think everybody saw it."

? !ba_aw_danced: "Margot, did your father mention our conversation?"

? !ba_aw_danced: "Which one, Garran?"

"Your father asked me whether I'd thought about getting married."

"I heard you telling Clarice that Dad wants you to marry me," Margot says. "Did he actually mention me?"

? ba_aw_joke: Garran glances from her to you. "Hang on. Which of you asked the other to come today?"

? ba_aw_joke: Margot catches your eye and gives you a small nod.

- Step back and let Margot get her answer. -> floor
- Ask Garran what Cellan said next. -> probe
- if ba_aw_joke: Play along with Margot's joke. -> play

# floor
unset ba_aw_joke
You step back and wait for Garran to answer.

? ba_aw_company = joke: "He's here with me," Margot says. "Now, did Dad mention me?"
-> truth

# probe
unset ba_aw_joke
? ba_aw_company = joke: "I'm here with Margot," you say. "What did her father say after he asked you about marriage?"

? ba_aw_company != joke: "And what did her father say next?" you ask.

"He asked if I thought I'd stay in Barolo."

"Did he mention me?" Margot asks again.
-> truth

# play
"You'll have to ask her. I'm under orders to be discreet."

Margot laughs. "He's here with me, Garran. And I'd still like an answer. Did Dad mention me?"
-> truth

# truth
"No." Garran looks down at his cup. "I'd hoped he might."

"Then I'm glad we had this talk. I don't want to marry you, Garran."

He takes a moment. "I'd have liked to hear something different. Thanks for telling me yourself."

He excuses himself and goes over to a group by the steps.

Margot watches him go. "I wish he'd asked me before he told Clarice."

The fiddlers strike up again. At the far end of the floor Clarice is cutting a square cake into generous slices.

- Invite Margot to dance. -> again
- Help Clarice serve the cake. -> cake
- Spend the next set with the growers. -> growers

# again
? ba_aw_danced: "Can I have another dance?"

? !ba_aw_danced: "Will you dance with me, Margot?"

She puts her hand in yours. The tune is slow enough for you to talk as you turn, but after a little while you're both content to dance.

set ba_aw_danced
When the music stops, Edlyn comes towards you with a plate in each hand.
-> slices

# cake
"Here, Clarice. I'll take those."

You carry plates round the tables while Clarice cuts the cake. By the time everyone has a slice, Edlyn's waiting for you with the last two plates.

"These are for you and Margot." She hands them over. "Make sure she gets the corner."

You find Margot by the serving table.
-> slices

# growers
You pull up a chair beside Lambert. Clarice joins you once the cake's cut.

? ba_aw_supper = growers: "Does your mother still tell you when you get a step wrong?" you ask Lambert.

? ba_aw_supper = growers: "She can spot a wrong turn from halfway up those steps."

? ba_aw_supper != growers: "Does he always get to pick the dances?" you ask Clarice.

? ba_aw_supper != growers: "Only if he's first to get a drink to the fiddlers." She points to the empty jug. "My turn next."

You stay with them until Edlyn comes to find you with two plates. She leads you over to Margot at the serving table.
-> slices

# slices
? !venue or venue = rain: bg barolo_belward_terrace night
? venue = hall: bg barolo_belward_hall night
Margot takes the corner piece. The honey's run down both sides and pooled on the plate.

- Ask Margot how she got the best piece. -> honey
- Enjoy the cake with her. -> taste

# honey
set ba_aw_knows_honey
"Who did you have to bribe to get that piece?"

"Edlyn saved it for me. I've had the corner of every birthday cake she's had since we were girls. It's where all the honey ends up."

She cuts off a bit with the edge of her fork and offers it to you. You lean in and take it. She's right about the honey.
-> last

# taste
You break off a piece of cake. The edges are crisp and the middle's still soft.

For a few minutes you and Margot stand together eating, watching the guests trade partners on the floor.
-> last

# last
You leave your plates on the serving table.

? ba_aw_company = flirt and ba_lw_dance = listens: "You asked for a little time alone," Margot says. "Would you still like that?"

? ba_aw_company != flirt or ba_lw_dance != listens: "I've got a little time before Edlyn needs me again," Margot says. "What would you like to do?"

- Stay with the company for the last dance. [15 min] -> public
- Ask Margot to step away with you for a while. [15 min] -> quiet
- Say goodnight and walk back to the road. [Back by 19:05] -> cake_exit

# cake_exit
"I'd better get going. I'm glad we ran into each other, Margot."

You thank the newlyweds and take the path down to the gate.
-> return_night

# public
set ba_aw_moment = company
"Let's see our friends through their last dance."

You and Margot join the circle round the couple. The guests clap in time until the last note, when Kitto dips Edlyn so low that the ends of her curls brush the floor.

You wish them both well and thank Margot for the evening.
-> walk

# quiet
"Come and sit with me a while? Somewhere we can hear each other."

? venue = hall: "Over here." She leads you to a window seat beyond the fireplace. You sit beside her on the blue cushion. The dancers pass in the reflection on the glass.

? venue != hall: "I know just the spot." Margot takes you to a bench at the far end of the terrace. Beyond the stone railing a light comes on in a farmhouse across the valley.

"I'm glad you came," she says.

- Tell her you've enjoyed getting to know her friends. -> talk
- if ba_aw_company = friends: Ask if she'd like this to be a date after all. -> change
- if ba_aw_company != friends: Let her know you'd like to see more of her. -> mutual

# talk
set ba_aw_moment = friends
"So am I. I can see why you and Edlyn get on."

"There's a good chance she'll be knocking on my door first thing in the morning. We always have breakfast together after a night of dancing."

"Even on the morning after her wedding?"

"She made me promise I'd come over if she slept in." Margot turns towards you. "What do you think? Give them till noon?"

"At least."

You stay with her a little longer, trading suggestions for how to get breakfast to Edlyn without waking Kitto.
-> walk

# change
"I know I said we'd come as friends. Would you mind if I asked you out after all?"

Margot moves a little closer. "I'd like that."
-> interest

# mutual
? ba_lw_finished: "So am I. You should ask me out more often."

? ba_lw_declined: "So am I. Next time, how about we go out together? Just the two of us."

"I was hoping you'd say that." Margot turns towards you, close enough that your knees touch.
-> interest

# interest
- Ask if you can kiss her. -> kiss
- Enjoy the moment and say goodnight. -> goodnight

# kiss
"Can I kiss you?"

"I'd like that."

You lean in. Her hand settles against your cheek as she kisses you back. When you draw apart she leaves it there, her thumb brushing your jaw.

set ba_aw_kiss
set ba_aw_moment = kiss
Applause reaches you from the dance floor. Margot glances back towards the sound, then gives you one more kiss before she gets up.
-> walk

# goodnight
set ba_aw_moment = warm
You sit together until the tune ends.

"I'd better let you get back to Edlyn."

"Goodnight, ${name}." She takes your hand for a moment before you stand.
-> walk

# walk
? ba_aw_moment = company: Margot stays to help the couple see their guests out.

? ba_aw_moment = friends: You walk back together, still laughing about breakfast. Margot leaves you at the steps to go and find Edlyn.

? ba_aw_moment = kiss: You walk back to the others with Margot. She squeezes your hand as you part at the steps.

? ba_aw_moment = warm: You part at the steps. Margot goes to find the bride.

=== Walk down to the Vineyard Roads… [5 min] -> finish

# finish
*(19:20 · Back on the Vineyard Roads.)*
-> return_night

# return_day
set ba_aw_left
bg barolo_vineyard_roads day
[b]◈ THE VINEYARD ROADS[/b]

You step onto the lane and pull the gate shut behind you.

# return_night
set ba_aw_left
bg barolo_vineyard_roads night
[b]◈ THE VINEYARD ROADS[/b]

Behind you, light from the house falls across the drive. You pull the gate shut and walk on between the vines.
```
