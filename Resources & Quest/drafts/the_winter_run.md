# The Winter Run

Margot Durnell VI · Step 4 · [Outline](../quests/the_winter_run.md) · [Board](../boards/the_winter_run.json)

Open in /draft. Quick start assumes a clean rescue, no earlier kiss, no mount and no spell. Choose a history to combine the wedding kiss, supper kiss, intimacy and overnight stay. Select an event again to undo it. A booked supper can still take place before departure. Leave it booked to preview the later supper conversation after the trip. Pick each roll's outcome in the preview. Nothing changes a save.

The opening assumes ownership, campaign_day at least ba_yo_open_day + 7 and an open Durnell Yard. The appointment menu stands in for free travel, campaign_day, clock_hour, clock_minute, ba_dy_hours and lw_margot_away. The example booking is two days away, with the next working morning free for a second booking. In game calculate each date anew, skip Hallowday and both freight mornings, and only depart on the booked day from 08:00 through 09:00. Recheck on selection. The preview's blocked morning represents a closure during that hour.

Preview switches in the sidebar
* ba_dy_asked_yard controls the earlier offer. ba_aw_kiss records the wedding. Supper in the drivers' dining room at the freight yard can change ba_yo_evening and ba_yo_kiss. In Margot's rooms at Durnell House, ba_yo_intimate records intimacy and ba_yo_overnight records staying until morning. Either can happen without the other. Use the history menu for these events. The preview remembers any earlier kiss in prior_kiss and a booking still open at departure in supper_due. In game, read the existing flags directly.
* brought_mounts represents the ridden and led slots. driver_away represents the freight driver's current trip. decline_food declines the next company meal while set. Offer each meal separately in game. Keep the ordinary hunger rules, including auto eating, whenever the player declines.
* animal_source represents dg_spell_source for Speak with Animals. Change animal_source in the sidebar before practice. Use active for remaining speak_with_animals_minutes_left, ritual for ten minutes, slot or scroll for an available casting, or none. Recheck spells_blocked and source on selection before dg_spell_cast. The preview shows the DC even when an in-game hint would be hidden.
* Road time includes halts. Use actual weather, exposure, meals, three nights of sleep from 21:00 to 05:00 and the clock in game. Restore mounts at home. Award the purse in Hartwell and refresh the completion count only on the Vineyard Roads.
* At implementation, retire the old question about work past Broadmead once ba_wr_heard is set. Count that topic as exhausted in both Durnell Yard menus without setting ba_dy_asked_yard. Use the VI offer or appointment instead. The later supper sample belongs to V and runs only in this preview.

```play
let name = Rowan
let known_names = Margot, Durnell, Cellan, Kitto, Merriden, Barolo, Broadmead, Hartwell
let stand_ins = brought_mounts, driver_away, decline_food, animal_source
let ending_ignores = ba_wr_asked_cover, ba_wr_asked_trial, ba_wr_flirted, ba_wr_played, ba_wr_talked, ba_wr_asked_why, ba_wr_asked_tell, ba_wr_encouraged, ba_wr_practice, ba_wr_room, ba_wr_signal, ba_wr_kiss, asked_milo, asked_margot, did_errand, heard_dinah, asked_work, last_minute, at_gate, ba_wr_load_seen, ba_yo_kiss, ba_yo_evening, ba_yo_intimate, ba_yo_overnight, prior_kiss

# start
// Restarting from a draft button carries the previous page's flags. Clear only the simulated history and progress.
unset met_ewart_renshaw
unset ba_aw_kiss
unset prior_kiss
unset supper_due
unset ba_yo_kiss
unset ba_yo_evening
unset ba_yo_intimate
unset ba_yo_overnight
unset brought_mounts
unset met_dinah_pickford
unset ba_wr_flirted
unset asked_work
unset ba_wr_heard
unset ba_wr_asked_cover
unset ba_wr_asked_trial
unset at_gate
unset ba_wr_stage
unset ba_wr_booked_day
unset last_minute
unset ba_wr_load_seen
unset did_errand
unset met_saul_newell
unset asked_milo
unset asked_margot
unset ba_wr_practice
unset ba_wr_seat
unset ba_wr_signal
unset ba_wr_room
unset ba_wr_played
unset ba_wr_talked
unset ba_wr_asked_why
unset ba_wr_asked_tell
unset ba_wr_encouraged
unset ba_wr_kiss
unset ba_wr_result
unset met_benedict_whitcomb
unset met_matthias_golding
unset heard_dinah
unset saw_hands
unset brake_locked
unset ba_wr_reference
unset ba_wr_paid
unset ba_wr_finished
bg barolo_durnell_yard day
[b]◈ DURNELL YARD[/b]

[b]The Winter Run · Part VI[/b]

*(The freight yard has been open for a week. Margot runs your freight yard as well as her father's wine yard.)*

- Start with Ewart driving and Margot as a friend. -> start_quick
- Choose your history and travel arrangements. -> start_history

# start_quick
set ba_lw_ending = driving
set ba_wr_driver = ewart
set met_ewart_renshaw
set animal_source = none
-> entry

# start_history
*(The Last Wagon Home and A Wedding in Barolo)*

- You got Ewart out quickly. He's driving again. -> start_driver
- You met Ewart at the quarry or the wedding. He's teaching now. -> start_teacher
- You turned down the rescue and only saw the older man from a distance at the wedding. -> start_unknown

# start_driver
set ba_lw_ending = driving
set ba_wr_driver = ewart
set met_ewart_renshaw
-> start_visit

# start_teacher
set met_ewart_renshaw
-> start_unknown

# start_unknown
set ba_lw_ending = teaching
set ba_wr_driver = saul
-> start_visit

# start_visit
[b]Your history with Margot[/b]

*(Select everything that happened. Choose a marked event again to undo it. Staying overnight doesn't imply intimacy.)*

- if not ba_aw_kiss: You kissed at the wedding. -> start_wedding
- if ba_aw_kiss: ✓ You kissed at the wedding. -> undo_wedding
- if not ba_yo_kiss: You kissed at supper in the drivers' dining room at the freight yard. -> start_supper
- if ba_yo_kiss: ✓ You kissed at supper in the drivers' dining room at the freight yard. -> undo_supper
- if not ba_yo_intimate: You kissed and became intimate in Margot's rooms at Durnell House. -> start_rooms
- if ba_yo_intimate: ✓ You kissed and became intimate in Margot's rooms at Durnell House. -> undo_rooms
- if not ba_yo_overnight: You stayed in Margot's rooms until morning. -> start_overnight
- if ba_yo_overnight: ✓ You stayed in Margot's rooms until morning. -> undo_overnight
- if not ba_yo_kiss and not ba_yo_intimate and not ba_yo_overnight: Continue with supper booked for a later evening. -> start_booked
- if not ba_yo_kiss and not ba_yo_intimate and not ba_yo_overnight: Continue without a supper booking. -> start_gear
- if ba_yo_kiss or ba_yo_intimate: Continue with this history. -> start_kissed
- if ba_yo_overnight and not ba_yo_kiss and not ba_yo_intimate: Continue with this history. -> start_completed

# start_wedding
set ba_aw_kiss
set prior_kiss
-> start_visit

# undo_wedding
unset ba_aw_kiss
unset prior_kiss
-> start_visit

# start_supper
set ba_yo_kiss
-> start_visit

# undo_supper
unset ba_yo_kiss
-> start_visit

# start_rooms
set ba_yo_intimate
-> start_visit

# undo_rooms
unset ba_yo_intimate
-> start_visit

# start_overnight
set ba_yo_overnight
-> start_visit

# undo_overnight
unset ba_yo_overnight
-> start_visit

# start_kissed
set prior_kiss
-> start_completed

# start_completed
set ba_yo_evening = closed
-> start_gear

# start_booked
set ba_yo_evening = booked
-> start_gear

# start_gear
*(Toggle other settings in the sidebar, including the earlier conversation about winter work.)*

- Go on foot. No animal spell. -> start_walk
- Bring your mounts. Speak with Animals is already active. -> start_active
- Bring your mounts. You can cast Speak with Animals as a ritual. -> start_ritual

# start_walk
set animal_source = none
-> entry

# start_active
set brought_mounts
set animal_source = active
-> entry

# start_ritual
set brought_mounts
set animal_source = ritual
-> entry

# entry
bg barolo_durnell_yard day
[b]◈ DURNELL YARD[/b]

Two young chestnut mares stand by the gate. Kitto Merriden has a set of reins over his shoulder. A woman with brown skin and a thick black braid takes another set off a peg. Kitto holds out his hand for them and nods towards the mares.

"I trained those two. I can roll an empty barrel right past their noses and they won't move."

"Good," she says. "When did you last drive them through a gate with a full wagon behind you? I've taken them to Broadmead six times."

- Ask who gets to drive the young pair. -> pegs
- Leave them to settle it and go about your business. -> pass

# pass
bg barolo_vineyard_roads day
[b]◈ THE VINEYARD ROADS[/b]

You leave the two of them by the barn and walk back down between the vines.

- Go back to the yard while Margot's there. -> back_pegs
- Look for her on a morning when she's at the freight yard. -> absent
- Start again. -> start

# absent
bg barolo_durnell_yard day
[b]◈ DURNELL YARD[/b]

You look in the barn. A man rolling a cask towards the door tells you Margot's at the freight yard until noon.

- Come back in the afternoon. -> back_pegs
- Head back to the Vineyard Roads. -> pass

# back_pegs
bg barolo_durnell_yard day
[b]◈ DURNELL YARD[/b]

You find Kitto and the woman with the braid checking the buckles on two sets of reins.

"Well? Who got the young ones?"

"She did," Kitto says.

-> dinah

# pegs
"Should I come back when you two have decided who gets the horses?"

"She can have them." Kitto drops his hand.

-> dinah

# dinah
Margot comes out of the barn carrying a third set of reins. "Good. Kitto, you're driving the first wagon. You know the way to Whitcomb's store."

She hangs the reins by the door. "${name}, this is Dinah Pickford. Dinah, this is ${name}. You and the chestnuts will bring up the rear."

set met_dinah_pickford
Dinah gives you a grin. There's a gap between her front teeth. "You should come by more often."

? ba_dy_asked_yard: Margot turns to you. "Remember I said I might need someone to ride with us past Broadmead? We've got a chance at that winter order."

-> invite

# invite
"How do you feel about riding to Hartwell with me?" Margot asks.

"Just the two of us?"

"Three drivers, six horses and twenty-four casks of wine."

- Show some enthusiasm for the wine. -> wine
- if prior_kiss: Tell her you were interested before she mentioned the wine. -> warm
- Ask what she'd need you to do. -> work

# wine
"You had me at the wine."

Margot laughs and takes a letter from her pocket.

-> pitch

# warm
"I liked the sound of it even before you mentioned the wine."

"Then save me a seat at supper." She smiles as she unfolds a letter.

set ba_wr_flirted
-> pitch

# work
"Sounds like you've got plenty of company. Where do I come in?"

"I want you beside Dinah on the way down to Hartwell." She takes out a letter.

set asked_work
-> pitch

# pitch
You read the letter over Margot's shoulder. Below a list of three inns there's a note signed *Benedict Whitcomb*.

*Twenty-two casks between them. If you've got room for two more, I'll take those for the shop.*

"All three of those inns are in Hartwell," Margot says.

"Is Whitcomb the one buying those twelve casks every week?"

"No, the growers sell to someone else. Dad sent Whitcomb a few bottles of ours. He liked them."

"Enough to keep us going back, I hope. That's a long way to go for one sale."

"If we pull into his yard before four with twenty-two good casks, he'll buy from us all winter. That'd keep all three drivers busy."

? not asked_work: "So what do you need me to do?"

? not asked_work: "Ride with Dinah on the way down to Hartwell. If anyone needs a wheel checked, you can get down and do it while they hold the horses."

? asked_work: "I can ride with Dinah. What about the other two wagons?"

? asked_work: "If anyone needs a wheel checked, you can get down and do it while they hold the horses."

"And what's that worth to you?"

"Eight silver marks for the trip. I'll give you two more if we sell all twenty-four."

-> itinerary

# itinerary
"I can live with that. How long will you need me?"

"Four days. We'll camp at Broadmead on the way there and back. Whitcomb's got beds for us at the store."

She folds the letter. "We cover your meals. Dad can look after any horses you leave here. You should be back on the Vineyard Roads by half past four on the fourth day."

set ba_wr_heard
-> terms

# terms
- if not ba_wr_asked_cover: Ask who'll take care of both yards. -> cover
- if not ba_wr_asked_trial: Ask what happens if a cask breaks. -> replace
- Agree to go and arrange a departure date. -> agree
- Ask for time to check your plans. -> think
- Turn down the trip for now. -> decline

# cover
"Four days away. Who's opening up for us?"

"Dad will look after things here. Our driver knows the regular run from the freight yard. I'll make sure he's got his orders and his pay. Anything new can wait till I'm back."

set ba_wr_asked_cover
-> terms

# replace
"Say we lose a barrel on the way. Do we owe him another one?"

"He needs twenty-two for the inns. As long as he gets those, we're fine. We'd lose the sale on that barrel, though."

set ba_wr_asked_trial
-> terms

# think
"Let me see what else I've got on before I promise you four days."

"Of course. Come see me when you know."

-> open_offer

# decline
"I can't give you four days right now, Margot."

"Thanks for telling me. If that changes, come find me."

-> open_offer

# open_offer
You leave her to finish checking the harness.

- Ask Margot about Hartwell on a later visit. -> recap
- Start again. -> start

# recap
You find Margot at the barn. "Have you still got room for me on that trip?"

"Yes. Four days to Hartwell and back. We need to get twenty-two casks to him before four. You get eight silver for the trip, ten if he buys all twenty-four. We cover food, beds and stabling."

-> terms

# agree
"Count me in. When do you want me back?"

Margot checks a list of names by the door. "In two days, between eight and nine in the morning. That'll give us time to go over the wagons together. I'll send word to Whitcomb."

? ba_yo_evening = booked: "And we can still have that supper when we get back," she adds.

set ba_wr_stage = 1
set ba_wr_booked_day = first
-> appointment

# appointment
*(Free play. Meet Margot inside Durnell Yard between 08:00 and 09:00 on the agreed morning. Allow twenty minutes from the village. Other deadlines continue during the trip.)*

- Return to Durnell Yard at half past eight on the agreed morning. -> confirm
- Arrive just before eight. -> early_gate
- Arrive at nine. -> last_minute
- Arrive just after nine. -> late
- Miss the appointment and come back several weeks later. -> weeks
- Come back after bad weather closes the yard on the agreed morning. -> storm
- if ba_yo_evening = booked: Have supper with Margot at the freight yard before the trip. -> visit

# visit
bg barolo_merriden_dining_room night
[b]◈ THE DRIVERS' DINING ROOM[/b]

*(A Yard of Our Own · Choose how the evening went before the trip.)*

You share a loaf of bread and some cheese with Margot at the freight yard. When you've finished eating, she moves a little closer on the bench.

- if not prior_kiss: Ask if you can kiss her. -> visit_kiss
- if prior_kiss: Ask if you can kiss her again. -> visit_kiss
- Take her hand and stay a while. -> visit_hand
- Say goodnight after supper. -> visit_part

# visit_kiss
? prior_kiss: "Can I kiss you again?"

? not prior_kiss: "Can I kiss you?"

"Yes." Margot rests a hand on your cheek and you kiss her.

set ba_yo_kiss
set prior_kiss
-> visit_invite

# visit_hand
You take Margot's hand. When you start to get up, she holds on.

-> visit_invite

# visit_invite
"Would you like to come back with me? I've got my own rooms at the house."

- Walk with her to Durnell House. -> visit_rooms
- Thank her for supper and say goodnight here. -> visit_part

# visit_part
"Thanks for supper, Margot. I'll see you at the barn."

You help her pack the basket and walk her to the gate.

-> visit_done

# visit_rooms
bg barolo_margot_rooms night
[b]◈ DURNELL HOUSE · MARGOT'S ROOMS[/b]

"I'd like that."

You walk with Margot down the lane. At Durnell House she leads you up the outside stairs to her rooms. You sit talking by the window for a while.

- Ask what she'd like tonight and accept her invitation to bed. -> visit_intimate
- Spend some quiet time together. -> visit_quiet
- Say goodnight and leave. -> visit_leave

# visit_intimate
"What would you like to do tonight, Margot?"

"I'd like to take you to bed. Do you want that too?"

"Yes, I do." You draw her close and kiss her. She turns down the lamp.

set ba_yo_intimate
set prior_kiss

Later, she lies beside you, tracing the lines on your palm.

-> visit_rest

# visit_quiet
"I'd like to sit with you a little longer."

Margot rests her head on your shoulder. You watch the yard grow dark together.

-> visit_rest

# visit_rest
"Would you like to stay the night?" she asks.

- Stay until morning. -> visit_overnight
- Say goodnight and leave. -> visit_leave

# visit_overnight
"I'd like that."

You fall asleep beside Margot and leave in the morning.

set ba_yo_overnight
-> visit_done

# visit_leave
"I should get going. Goodnight, Margot."

"Goodnight, ${name}." She holds the lamp high enough for you to see the steps on your way down.

-> visit_done

# visit_done
set ba_yo_evening = closed
-> appointment

# early_gate
bg barolo_durnell_yard day
[b]◈ DURNELL YARD[/b]

You get to the gate a few minutes before eight. You can hear the horses moving about in the stable.

- Wait until eight and go in. -> confirm
- Leave to run an errand and return after nine. -> supply_trip

# late_errand
"I need to pick up a few things first."

-> supply_trip

# supply_trip
You walk down to the village for supplies. By the time you get back it's well past nine. Two men are rolling the casks back into the barn. You find Margot inside.

"Sorry, Margot. I took too long."

"I had to send Kitto out on a local delivery. We'll have to try another day."

-> wait

# late
bg barolo_durnell_yard day
[b]◈ DURNELL YARD[/b]

You reach the barn just after nine. Kitto's leading his horses out through the gate.

"I've missed you, haven't I?"

"I'm afraid so," Margot says. "I just sent Kitto out on a local delivery."

-> wait

# weeks
bg barolo_durnell_yard day
[b]◈ DURNELL YARD[/b]

By the time you get back to Barolo, several weeks have passed. You find Margot in the barn.

"Sorry I missed the trip. Can we still go?"

"Yes. I checked with Whitcomb. He's still interested. I'll have to pick out fresh stock with Dad."

-> wait

# storm
bg barolo_durnell_yard day
[b]◈ DURNELL YARD[/b]

The yard stayed shut through the morning you were due to leave. On the next working afternoon you find Margot checking the harness.

"Did everyone get home all right?"

"Yes, we sent them home early. We'll have to pick another day."

-> wait

# wait
set ba_wr_booked_day = missed
- Arrange another morning with Margot. -> reschedule
- Leave it until you know when you'll be free. -> later

# later
"I'll come back when I know I can make it."

You leave the barn. When you next find Margot here, you bring up Hartwell again.

-> reschedule

# reschedule
"When can we try again?"

-> new_date

# defer
"I can't leave today. Can we make it another morning?"

"Of course. I'll put Kitto on the local run."

-> new_date

# new_date
Margot checks the drivers' names. "I can get everyone together tomorrow. Between eight and nine, here at the barn. I'll let Whitcomb know."

set ba_wr_booked_day = new
unset last_minute
unset did_errand
-> appointment

# last_minute
set last_minute
-> confirm

# confirm
bg barolo_durnell_yard day
[b]◈ DURNELL YARD[/b]

? not ba_wr_load_seen: You step into the yard. Outside the loading doors, the casks stand in three rows of eight. Margot's checking the ropes on the first wagon.

? not ba_wr_load_seen: "Couldn't we get all this onto two wagons?"

? not ba_wr_load_seen: "Two like the one at the freight yard, yes." Margot pats the narrow bed of the wagon. "Dad bought these for the vineyard lanes. Eight casks fill one of these."

? ba_wr_load_seen and did_errand: You get back to the barn before nine. Margot comes over.

? ba_wr_load_seen and not did_errand: On the new date you find Margot beside the three wagons, ready to go.

? not ba_wr_load_seen and not ba_wr_asked_cover: "Dad's looking after things here. At the freight yard we're just doing the regular deliveries until I'm back."

? not did_errand and driver_away: "The freight wagon's already out," Margot says. "I left the driver's pay and instructions at the office."

? not did_errand and not driver_away: "I've paid our driver and gone over the next few deliveries with him."

? not did_errand and ba_yo_evening = booked: "I'm still looking forward to supper with you when we're back."

set ba_wr_load_seen

? not did_errand: Margot looks up the lane. "Have you got everything you need?"

? did_errand: "Ready now?"

*(Four days, three nights. Other deadlines continue. Return to the Vineyard Roads at about 16:30. Move anything you need out of your saddlebags before you join.)*

- if ba_yo_evening = booked: Join the wagons. -> leave_booked
- if ba_yo_evening != booked: Join the wagons. -> leave
- if not last_minute and not did_errand: Get something first and come back before nine. -> errand
- Go for supplies and get back too late. -> late_errand
- Arrange another morning. -> defer

# errand
"Give me a moment. I need to pick something up."

You leave Margot with the wagons and head down the lane.

set did_errand
-> confirm

# leave_booked
set supper_due
-> leave

# leave
"I'm ready. Let's have a look at those horses."

set ba_wr_stage = 2
? brought_mounts: You hand over the reins of your mounts to a man Cellan sends out from the stable. He leads them inside.

"Morning, ${name}." Cellan waves you over to the stable gate.

A young man with freckles and prominent ears fastens a strap under a grey horse's chin.

"This is Saul Newell. He drives the greys out to the vineyards for us," Margot says. "Saul, meet ${name}."

set met_saul_newell
-> drivers

# drivers
? ba_lw_ending = driving: Ewart comes round from the other side of the team. "Good to see you, ${name}. Saul drove us out to the vines and back. I only spoke once."

? ba_lw_ending = driving: "What did he get wrong?"

? ba_lw_ending = driving: "Nothing. He asked if I wanted an apple."

? ba_lw_ending = driving: Saul grins. "I'm staying here for the local work. Ewart's taking the greys to Hartwell."

? ba_lw_ending = teaching and met_ewart_renshaw: Ewart's standing by the gate. He takes your hand. "Good to see you, ${name}."

? not met_ewart_renshaw: An older man with deep brown skin and close grey curls stands by the gate. There's a notch in his left ear.

? not met_ewart_renshaw: "Ewart Renshaw taught me to drive," Margot tells you. "Ewart, this is ${name}."

? not met_ewart_renshaw: "I taught Saul too. Watch this." Ewart steps aside as Saul backs the wagon through the gate with inches to spare.

set met_ewart_renshaw
? ba_lw_ending = teaching: "I'm staying here to teach," Ewart says. "It's Saul's first trip to Hartwell. Let him make his own decisions out there. He's ready."

-> letter

# letter
As the men start loading the first two wagons, Cellan comes over with a folded letter. "Margot, I've written to Milo. There's a rider leaving for Hartwell this morning who could get this to him tonight."

"Milo Falwick's my cousin," he tells you. "He's married to the Viscountess of Hartwell."

He holds the letter out to Margot. "Milo could put in a good word for us with Whitcomb. Might help if you're held up on the road."

"Dad, I'd like to do this myself."

Cellan runs his thumb along the fold. "I thought you'd be pleased."

"I am, Dad. I'd love to see Milo. I just want to take Whitcomb the wine first."

-> fold

# fold
- if not asked_milo: Ask Cellan how his cousin could help. -> influence
- if not asked_margot: Ask Margot if she'd like her father to wait. -> wishes
- Leave the decision to Margot and check the wagons. -> barn
- Give them a moment and go see Dinah. -> space_for_two

# influence
"Does your cousin buy wine from Whitcomb?"

"I don't know," Cellan says. "But if the Viscountess's husband asked him to give us a little more time, I think he'd listen."

set asked_milo
-> fold

# wishes
"Would you rather your father waited, Margot?"

"I'd rather he left the order to me."

set asked_margot
-> fold

# space_for_two
You join Dinah by the gate and give her a hand with the leads. From here you can still see Cellan.

-> part

# barn
You step back to give Margot room and walk along the line of wagons.

-> part

# part
Cellan slips the letter into his pocket. "Kitto, check those ropes before you leave."

He goes inside. Margot watches him until the door swings shut.

Kitto shows you a scrape on the gatepost. "I turned too soon once. Took me an hour to get the back wheel free."

There's a spare wheel tied to the middle wagon beside the loading planks.

? ba_lw_ending = driving: Ewart lifts the cover to show you a jack and several wooden blocks. Saul heads inside.

? ba_lw_ending = teaching: Saul lifts the cover to show you a jack and several wooden blocks. Ewart heads inside.

-> inspect

# inspect
Dinah helps you up beside her and points to an iron handle between the seats.

"Pull back to slow the wheels. Press this catch into the notch to hold the brake." She guides your thumb to it. "If I need both hands on the reins, it's yours."

She gives a long, low whistle. Both chestnuts turn their ears towards her. As Kitto leads his bays round the corner, the nearer mare turns her head to follow.

"See that chalk line?" Dinah points down the slope, well inside the gate. "Let's see if we can stop there before they load us up."

- Take the weight of the brake. [Athletics DC 12] -> pass: brake_hit | miss: brake
- Work the catch by touch. [Sleight of Hand DC 11] -> pass: catch_hit | miss: catch
- Try Dinah's whistle. [Animal Handling DC 12] -> pass: voice_hit | miss: voice
- if not spells_blocked and animal_source = active: Ask the mare what she's listening for. [Speak with Animals] -> mare
- if not spells_blocked and animal_source = ritual: Cast Speak with Animals and ask the mare. [Ritual, 10 min] -> ritual
- if not spells_blocked and (animal_source = slot or animal_source = scroll): Use Speak with Animals and ask the mare. [${animal_source}] -> cast
- Watch Dinah demonstrate the stop. -> demo

# ritual
While the other two crews load up, you spend ten minutes on the ritual. Dinah waits with the horses.

-> mare_reply

# cast
? animal_source = scroll: You read the spell from your scroll. The writing fades.

? animal_source = slot: You cast Speak with Animals.

-> mare_reply

# mare
You lean towards the mare. You can still understand her.

-> mare_reply

# mare_reply
"What are you listening for?"

Her ears turn towards the corner. "Feet. His feet. I can't hear him."

"Kitto, walk those two past us again, would you? She wants to hear them."

He brings the bays alongside. The mare faces forward. Dinah lets both pairs walk down the slope together. You give her whistle just before the line and the chestnuts stop beside the bays.

-> ready

# brake_hit
set ba_wr_practice
-> brake

# brake
Dinah starts the pair down the slope. You brace a foot against the board and ease the handle back with both hands.

? ba_wr_practice: You feel the wheels drag. The front ones come to rest on the chalk.

? not ba_wr_practice: The weight pulls you forward. Dinah takes the handle and brings you to a stop a wagon length past the line.

-> practice

# catch_hit
set ba_wr_practice
-> catch

# catch
You keep your eyes on the horses as they walk downhill. You draw the handle back and feel for the notch with your thumb.

? ba_wr_practice: The catch clicks into place. You stop right on the line.

? not ba_wr_practice: You have to look down to find it. Dinah catches the handle as the chalk disappears beneath you and finishes the stop.

-> practice

# voice_hit
set ba_wr_practice
-> voice

# voice
"Let me hear it again."

Dinah whistles, then walks the pair down the slope. At her nod you copy the sound.

? ba_wr_practice: They shorten their stride together and stop at the mark.

? not ba_wr_practice: The nearer mare looks back at you. The other keeps going until Dinah takes up the reins and stops them just past the mark.

-> practice

# practice
? ba_wr_practice: "There," Dinah says. "You started just in time."

? not ba_wr_practice: "It comes up fast, doesn't it?" Dinah points back at the line. "Give yourself a bit more room with a load on."

-> loading

# ready
set ba_wr_practice
-> practice

# demo
"Show me how you'd do it."

You watch Dinah start down the slope. She whistles well before the mark and pulls the brake as the horses slow. The wheels stop on the line.

-> loading

# loading
Dinah brings the wagon back to the loading doors. You climb down and give the men room to lay out the planks.

? not decline_food: Margot offers you breakfast. You eat bread and cheese on the barn steps while the last eight casks go aboard.

? decline_food: You turn down Margot's offer of breakfast and watch the crew load the last eight casks.

Kitto ties down the cover on his wagon. Margot climbs up beside him. You look back at the barn, but Cellan hasn't come out.

-> seat

# seat
? ba_wr_driver = ewart: Ewart shifts along the middle bench to make room for you. There's also a seat beside Dinah.

? ba_wr_driver = saul: Saul shifts along the middle bench to make room for you. There's also a seat beside Dinah.

- Ride in the middle and help pass signals back. -> middle
- Ride with Dinah and watch the load. -> rear

# middle
set ba_wr_seat = middle
? ba_wr_driver = ewart: You climb up beside Ewart. "I'll keep an eye on Dinah for you."

? ba_wr_driver = saul: You climb up beside Saul. "I'll keep an eye on Dinah for you."

-> northwest

# rear
set ba_wr_seat = rear
You take the seat beside Dinah. She hands you the loose end of a rope.

"Keep that where you can reach it. Sometimes I need to tighten it after the first few miles."

-> northwest

# northwest
bg western_vale_road day
[b]◈ THE NORTHWEST ROAD[/b]

By ten you've left Barolo behind. Five miles up the road, Kitto pulls over for lunch.

? not decline_food: You take a wedge of pie from the basket Margot passes round.

? decline_food: You pass the lunch basket along.

"Before we get back on the road, let's make sure we're all doing the same thing." Kitto holds up an open hand. "This means I'm slowing down."

He closes his fist. "If I do this, I'm pulling over. Give me room."

? ba_wr_driver = ewart: Dinah and Ewart show him both signals.

? ba_wr_driver = saul: Dinah and Saul show him both signals.

? ba_wr_seat = middle: On a straight stretch that afternoon, Kitto raises an open hand. You pass the signal back. Dinah lifts hers in answer and slows the chestnuts.

? ba_wr_seat = rear: That afternoon Dinah glances over her shoulder. "Would you mind checking those ropes for me? I'd like to keep my eyes on the road."

? ba_wr_seat = rear: You turn on the bench and pull on the rope she gave you. It's still tight. "Everything's where we put it."

You stop once more to water the teams. By the time you hear the stream below Broadmead, you've been on the road for ten miles since lunch.

=== Follow the lane into Broadmead… -> village

# village
bg broadmead day
[b]◈ BROADMEAD[/b]

The stream winds through the meadow below the houses. Kitto waves to a wiry man walking between the stone walls. The man lifts the latch on a wide wooden gate.

"Evening, Kitto. Same field?"

"Please. We've got six horses and five people this time."

Margot pays him for the feed, the shelter and a night's watch. "We'll need the field again on our way back, two nights from now."

"I'll have it ready for you."

- Walk ahead to hold the gate for Kitto. -> hold_gate
- Stay in your seat and watch the wagons turn. -> watch_gate

# hold_gate
You hop down and hold the gate against the fence. Kitto gives you a nod as he drives past.

set at_gate
-> gate

# watch_gate
You stay on the bench and lean out for a better view of the turn.

-> gate

# gate
bg generic_village_pasture day
[b]◈ THE PASTURE GATE[/b]

Kitto turns in towards a shelter on the right. The greys slow behind him. As the middle wagon turns, its load blocks Dinah's view of Kitto. Dinah pulls up short, well clear of the wheels.

? at_gate: You hook the gate to the rail and walk over to Dinah.

? not at_gate and ba_wr_seat = middle: You climb down beside the fence and walk back to Dinah.

? not at_gate and ba_wr_seat = rear: You climb down as Dinah leans out over the side.

"All I can see is the back of that wagon," she says. "How far ahead is Kitto?"

"He's just inside the gate. Let's see if we can give you a bit more warning next time."

You stand by the rail where all three drivers can hear you.

- Find a spot where the middle driver can pass the signal back. [Perception DC 11] -> pass: relay_hit | miss: relay
- Get them to call out in turn. [Persuasion DC 12] -> pass: call_hit | miss: call
- Give Dinah an extra wagon length. [Survival DC 11] -> pass: space_hit | miss: space

# relay_hit
set ba_wr_signal = relay
set ba_wr_room
-> relay

# relay
You walk round the inside of the turn and point to a gap between the posts.

? ba_wr_driver = ewart: "Ewart, when Kitto slows, stick your arm out past the cover. Dinah, tell us when you see his hand."

? ba_wr_driver = saul: "Saul, when Kitto slows, stick your arm out past the cover. Dinah, tell us when you see his hand."

? ba_wr_room: The greys start through. An open hand appears beyond the edge of the cover. "There!" Dinah slows the chestnuts in plenty of time.

? not ba_wr_room: You catch a glimpse of a sleeve, then the load hides it. Dinah shakes her head.

-> park

# call_hit
set ba_wr_signal = call
set ba_wr_room
-> call

# call
? ba_wr_driver = ewart: "Kitto, shout when you slow down. Ewart, wait till he's finished, then call back to Dinah."

? ba_wr_driver = saul: "Kitto, shout when you slow down. Saul, wait till he's finished, then call back to Dinah."

You stand clear as the greys move up.

? ba_wr_room: "Slowing down!" Kitto calls. A second shout carries back over the rumble of the wheels. Dinah hears it and eases the pair through.

? not ba_wr_room: Both men shout at once. Dinah leans towards you. "Was that slow down or stop?"

-> park

# space_hit
set ba_wr_signal = space
set ba_wr_room
-> space

# space
You pace out the length of a wagon along the fence. "Dinah, wait till the back wheels are past this post. Then come on through."

? ba_wr_room: The greys go first. Dinah waits, then takes the turn at a walk with a full length to spare.

? not ba_wr_room: The second wagon swings wider than you expected. You hold up a hand to stop Dinah before she starts the turn.

-> park

# park
? ba_wr_room: Once you're all inside, the three drivers agree to do the same thing on the bends tomorrow.

? not ba_wr_room: Margot climbs down from the first wagon and walks the other two through, one at a time. "We'll keep the usual distance tomorrow," she tells the drivers. All three agree.

You latch the gate behind Dinah and help unhitch the teams. By the time you've fed and watered them and checked their shoulders for sore spots, Kitto's set five bowls out under the shelter.

-> supper

# supper
bg generic_village_pasture night
[b]◈ THE FIELD SHELTER[/b]

? ba_wr_driver = ewart: Ewart cuts the bread.

? ba_wr_driver = saul: Saul cuts the bread.

? ba_wr_seat = middle: He offers you the first slice. "It helped having you there to pass the signal back this afternoon."

? ba_wr_seat = rear: Dinah lifts her bowl to you. "I could get used to having someone else check those ropes."

? not decline_food: You take a bowl of stew and soak up the gravy with a piece of bread.

? decline_food: You pass on supper and sit with the others while they eat.

The man who let you into the field takes his lantern down to the gate to keep watch. Kitto brings out a pair of dice.

Margot moves her bag off the step.

? ba_wr_flirted: "I believe I owe you a seat," you say.

? ba_wr_flirted: "I've saved you one instead." She pats the step beside her.

-> evening

# evening
- if not ba_wr_played: Join the game with Margot. -> dice
- Take a walk with Margot along the fence. -> fence
- Say goodnight and turn in. -> early

# dice
set ba_wr_played
You sit beside Margot and take the dice when Kitto offers them. "What are we playing for?"

Kitto pushes the last piece of his pie into the middle. "Highest throw gets it."

You roll a seven. Margot gets nine. Dinah shakes the dice in her cupped hands and rolls two sixes.

"Give me a chance to win it back," Kitto says.

"What are you going to put up this time?" Dinah breaks off a corner of the crust.

? not ba_wr_flirted: "I'm glad I wasn't playing for my supper," you tell Margot.

While Kitto looks through the food basket, Margot leans close. "Fancy a walk?"

-> evening

# early
"I think I'll get some sleep. Goodnight, Margot."

"Goodnight, ${name}. I'll wake you for breakfast."

You find a place to lay out your bedding. The dice rattle against the boards behind you.

-> sleep

# fence
? ba_wr_played: "Gladly." You get up and walk with her along the fence until you can barely hear the game.

? not ba_wr_played: "How about a walk before we turn in?" You offer Margot your arm. She takes it and you follow the fence down towards the stream.

set ba_wr_talked
One of the chestnuts comes over to the rail. Margot scratches the hollow above the mare's eye.

"Dad used to take me along on deliveries. He'd sit me up beside him and tell me what he'd paid for everything."

"Sounds familiar. Eight gold for two horses and the harness. You had it all worked out before I even saw the yard."

"I suppose I picked up a few things." She rests her arms on the fence. "He usually comes out to see us off."

"He went quiet when you turned him down."

"He spent half his life making sure I wouldn't have to ask anyone for a favour. Now he's got one to offer and I barely let him finish."

-> concern

# concern
- if not ba_wr_asked_why: Ask why she turned down the offer. -> why
- if not ba_wr_asked_tell: Ask what she wishes she'd said. -> tell
- if ba_wr_asked_tell and not ba_wr_encouraged: Encourage her to tell him when you get home. -> advice
- Stay with her by the fence. -> quiet
- Change the subject and ask what she'd do with a week off. -> company

# why
"You'd spend all winter wondering whether Whitcomb wanted the wine or a favour from Milo."

"Exactly. I want to know we earned that order."

set ba_wr_asked_why
-> concern

# tell
"If your dad were here now, what would you tell him?"

"That I learnt how to sell wine from him. I thought he'd be proud to see me try."

set ba_wr_asked_tell
-> concern

# advice
"When we get home, tell him how much you learned from him. I think he'd like to hear it."

"I'll try to catch him before he goes back inside."

set ba_wr_encouraged
-> concern

# quiet
You lean on the rail beside her. The mare noses your elbow, then goes back to grazing.

For a while you stand there listening to the water run over the stones.

-> goodbye

# company
"Suppose somebody else took care of both yards for a week. What would you do?"

"I'd probably spend the first morning wondering if anyone remembered to open the gates."

"I'd give you till breakfast."

"Before I start worrying?"

"Before you go and check."

Margot laughs. "I'd make it to lunch. I'd like to spend a day with Edlyn, though. Last time I went over, we hardly got a word in before somebody came looking for me."

She leans closer. "What about you? A whole week to yourself."

- Pick a quiet inn. -> inn
- Take a road you've never travelled. -> road
- Leave the week wide open. -> free

# inn
"A quiet inn, a good bed and nobody waking me for breakfast."

"I'd have to find out where you stayed. Everyone in Barolo knows where to look for me."

-> goodbye

# road
"I'd pick a road I've never taken and see where it goes."

"Would you even ask where it led?"

"Depends how hungry I was."

-> goodbye

# free
"I'd like to wake up without knowing what I'm doing that day."

Margot looks back at the shelter. "I'd have to stop myself making a list the night before."

-> goodbye

# goodbye
Across the field, the man on watch carries his lantern past the shelter.

"I'm glad you came," Margot says. "It's nice to have a little time to ourselves."

- Wish her goodnight as a friend. -> friend
- Offer her your hand for the walk back. -> hand
- if not ba_yo_intimate and not prior_kiss: Ask if she'd like to kiss you. -> kiss
- if not ba_yo_intimate and prior_kiss: Ask if you can kiss her again. -> kiss
- if ba_yo_intimate: Tell her you've missed being alone with her and ask for a kiss. -> kiss

# friend
"I enjoyed it too, Margot."

You walk back together. At the shelter you wish her goodnight.

"Goodnight, ${name}."

-> return_camp

# hand
You hold out your hand. Margot slips hers into it and you walk back together. She gives your fingers a squeeze before she lets go.

-> return_camp

# kiss
? ba_yo_intimate: "I've missed having you to myself. Can I kiss you?"

? not ba_yo_intimate and prior_kiss: "Can I kiss you again?"

? not ba_yo_intimate and not prior_kiss: "I'd like to kiss you. Would you like that?"

"Yes."

She turns towards you and you kiss her. Her hand comes up to the back of your neck. When you draw apart she keeps it there a moment longer.

set ba_wr_kiss
"Come on," she says, taking your arm. You walk back to the shelter together.

-> return_camp

# return_camp
The three drivers are still playing. Margot settles down at one end of the shelter. You spread your bedding at the other.

-> sleep

# sleep
By nine the dice are packed away. You hear footsteps pass the shelter as you drift off.

=== Sleep until five and help get the teams ready… -> climb

# climb
bg generic_village_pasture night
[b]◈ THE FIELD SHELTER[/b]

Margot wakes you with a hand on your shoulder. "I'm going to need you beside Dinah on the way down to Hartwell."

? not decline_food: Over breakfast you watch the sky grow lighter above the pasture.

? decline_food: You pass on breakfast and start rolling up the bedding.

You help fit the harness and lead the horses out. By seven all three teams are ready.

? ba_wr_driver = ewart: Ewart has the middle bench to himself as you climb up beside Dinah.

? ba_wr_driver = saul: Saul has the middle bench to himself as you climb up beside Dinah.

Dinah taps the brake handle between you. "Still remember the whistle?"

You try it. The mare turns an ear towards you.

"A little lower." Dinah gives you the note again.

set ba_wr_stage = 3
=== Ride up to the Downs Road… -> hill

# hill
bg downs_road_bend day
[b]◈ THE DOWNS ROAD[/b]

It takes three hours to climb the six miles from Broadmead. At the junction you turn towards Hartwell and stop on level ground to water the horses.

When you set off again, Margot's beside Kitto at the front.

? ba_wr_driver = ewart: Ewart follows with the greys. You and Dinah bring up the rear.

? ba_wr_driver = saul: Saul follows with the greys. You and Dinah bring up the rear.

The road slopes down to a left bend beside a low stone wall. There's grass on your right, with a shallow rut where the edge of the road's worn away. It ends just before the bend. Beyond it there's a long straight stretch.

A corner of the cover on Kitto's wagon comes loose and starts to flap. He raises an open hand.

? ba_wr_signal = relay and ba_wr_room: An arm reaches out from the wagon ahead. Dinah sees the open hand and slows early.

? ba_wr_signal = call and ba_wr_room: "Slowing down!" The shout carries back from one driver to the next. Dinah eases off before the greys slow.

? ba_wr_signal = space and ba_wr_room: Dinah's already let the greys get an extra wagon length ahead, just as you showed her at the gate.

? not ba_wr_room: Dinah starts to slow as soon as she sees the wheels ahead turning more slowly.

-> bolt

# bolt
Kitto closes his fist. He's pulling over just past the bend.

A hare darts out of the grass. The chestnuts spring forward. The jolt nearly throws you off the bench. Dinah grips the reins with both hands.

The pair break into a gallop. You're gaining on the wagon ahead with every stride.

"Get the brake!" Dinah shouts.

- if ba_wr_practice and ba_wr_room: Pull the brake with both hands. [Athletics DC 11] -> pass: pull_hit | miss: pull_miss
- if ba_wr_practice and ba_wr_room: Lock the brake in place. [Sleight of Hand DC 11] -> pass: lock_hit | miss: lock_miss
- if ba_wr_practice and ba_wr_room: Try to calm the horses with Dinah's whistle. [Animal Handling DC 11] -> pass: calm_hit | miss: calm_miss
- if ba_wr_practice and ba_wr_room: Shout for the drivers to keep moving. [Persuasion DC 11] -> pass: shout_hit | miss: shout_miss
- if (ba_wr_practice and not ba_wr_room) or (ba_wr_room and not ba_wr_practice): Pull the brake with both hands. [Athletics DC 13] -> pass: pull_hit | miss: pull_miss
- if (ba_wr_practice and not ba_wr_room) or (ba_wr_room and not ba_wr_practice): Lock the brake in place. [Sleight of Hand DC 13] -> pass: lock_hit | miss: lock_miss
- if (ba_wr_practice and not ba_wr_room) or (ba_wr_room and not ba_wr_practice): Try to calm the horses with Dinah's whistle. [Animal Handling DC 13] -> pass: calm_hit | miss: calm_miss
- if (ba_wr_practice and not ba_wr_room) or (ba_wr_room and not ba_wr_practice): Shout for the drivers to keep moving. [Persuasion DC 13] -> pass: shout_hit | miss: shout_miss
- if not ba_wr_practice and not ba_wr_room: Pull the brake with both hands. [Athletics DC 15] -> pass: pull_hit | miss: pull_miss
- if not ba_wr_practice and not ba_wr_room: Lock the brake in place. [Sleight of Hand DC 15] -> pass: lock_hit | miss: lock_miss
- if not ba_wr_practice and not ba_wr_room: Try to calm the horses with Dinah's whistle. [Animal Handling DC 15] -> pass: calm_hit | miss: calm_miss
- if not ba_wr_practice and not ba_wr_room: Shout for the drivers to keep moving. [Persuasion DC 15] -> pass: shout_hit | miss: shout_miss

# pull_miss
set ba_wr_result = short
-> pull

# pull_hit
set ba_wr_result = full
-> pull

# pull
You brace both feet against the board and haul the handle back.

? ba_wr_result = full: The wheels drag. You feel the weight of the wagon pulling against the horses.

? ba_wr_result = short: The handle kicks back before you can hold it. Your feet slide across the boards.

-> result

# lock_miss
set ba_wr_result = short
-> lock

# lock_hit
set brake_locked
set ba_wr_result = full
-> lock

# lock
You pull the handle back and press the catch down by touch.

? ba_wr_result = full: It clicks into the notch. The bench bucks beneath you but the brake holds.

? ba_wr_result = short: The wagon lurches. The catch slips past the notch and the handle springs forward.

-> result

# calm_miss
set ba_wr_result = short
-> calm

# calm_hit
set ba_wr_result = full
-> calm

# calm
You lean forward and give the long, low whistle Dinah taught you.

? ba_wr_result = full: The nearer mare shortens her stride. The other follows and Dinah draws them back together.

? ba_wr_result = short: One ear flicks back. Neither horse slows.

-> result

# shout_miss
set ba_wr_result = short
-> shout

# shout_hit
set ba_wr_result = full
-> shout

# shout
? ba_wr_driver = ewart: "Ewart!" you shout. "Tell Kitto to keep going! We can't stop!"

? ba_wr_driver = saul: "Saul!" you shout. "Tell Kitto to keep going! We can't stop!"

? ba_wr_result = full: "Keep moving, Kitto!" Both wagons roll through the bend and carry on down the straight. The gap opens just enough for Dinah to bring the pair under control.

? ba_wr_result = short and ba_wr_driver = ewart: Ewart turns at your call. By the time he shouts to Kitto you're almost on top of his wagon.

? ba_wr_result = short and ba_wr_driver = saul: Saul turns at your call. By the time he shouts to Kitto you're almost on top of his wagon.

-> result

# result
? ba_wr_result = full: Dinah brings the chestnuts down to a trot, then a walk. Past the end of the rut she guides them onto firm grass and stops well clear of the road.

? ba_wr_result = short: Dinah hauls the reins to the right. You miss the corner of the wagon ahead by inches. A back wheel drops into the rut and slams against the far edge.

? ba_wr_result = short: There's a crack beneath you. The wagon tips hard to one side. A barrel hits the boards behind your seat. By the time Dinah stops the pair on the grass, wine's pouring through the floor.

"Are you hurt?" she asks.

"No. You?"

She shakes her head. Her fingers are still tight around the reins.

-> secure

# secure
The other wagons pull off on the straight.

? brake_locked: Dinah checks that the brake's still holding.

? not brake_locked: Dinah locks the brake in place.

unset brake_locked
You climb down and wave to the others. Dinah keeps hold of the reins.

? ba_wr_driver = ewart: Ewart secures the first two teams and stays with them.

? ba_wr_driver = saul: Saul secures the first two teams and stays with them.

Kitto ties down the loose corner and comes back to hold the horses. Margot brings two blocks from the middle wagon and helps you wedge one against each back wheel. Dinah climbs down and unhitches the pair.

"I want to see them walk," she says.

- Take one of the horses and stay with Dinah. -> pair
- Check the wagon with Kitto. -> wheel
- Help Margot count the wine. -> count

# pair
You take one lead and walk beside Dinah. Both horses put their weight evenly on all four feet.

set saw_hands
Dinah tries to undo a knot. "Look at my hands. I can't get them to stop shaking."

"Here. I've got them. Take a minute."

You hold both leads until she's ready to take them back.

-> inspect_done

# wheel
You crouch beside the wheel while Kitto runs his fingers along the rim.

? ba_wr_result = full: You check each spoke in turn. "They all look sound to me."

? ba_wr_result = full: "Same here." Kitto gets up and dusts off his knees.

? ba_wr_result = short: You point to a spoke split clean through beside the rim. "We're going to need that spare."

? ba_wr_result = short: "I'll get it." Kitto heads back to the middle wagon.

-> inspect_done

# count
You pull back the cover and check the casks from the side of the wagon with Margot.

? ba_wr_result = full: You reach under the last one and bring your hand back dry. "All eight are sound."

? ba_wr_result = short: "Here's where it hit." You show her the split across the end of the cask behind your seat. "The other seven are fine."

She writes the count beside the last line on her list.

-> inspect_done

# inspect_done
? ba_wr_result = short: Kitto rolls the spare over from the middle wagon. Dinah brings the chestnuts back to him.

? ba_wr_result = full: Dinah leads the chestnuts back to Kitto.

"They're walking fine," she tells him. "How's the wagon?"

? ba_wr_result = full: "Nothing broken."

? ba_wr_result = full: "All twenty-four are good," Margot adds. "How soon do you want to get going?"

? ba_wr_result = short: "One broken spoke. We'll have to take the load off to change the wheel."

? ba_wr_result = short: Margot shows Dinah the figures. "We lost one barrel. We've still got twenty-three."

? ba_wr_result = short: Dinah looks at the split cask. "How much is that going to cost us?"

? ba_wr_result = short: Margot studies the broken wheel. "I'll know when we've got the other twenty-three to Hartwell."

-> recovery

# recovery
? ba_wr_result = full: "Give me a hand with the harness and we can go now," Dinah says. You help Dinah hitch up. The spare wheel stays on the middle wagon.

? ba_wr_result = short: Dinah stays with the horses and Margot watches the road. You and Kitto lay the planks out and roll the barrels down onto the grass.

? ba_wr_result = short: With the wagon empty, you bring the jack up under the axle. Kitto props the axle up with another block before you take the broken wheel off. Together you fit the spare and lower the wagon.

? ba_wr_result = short: Dinah hitches up and drives a short way across the grass. She looks back at the wheel as it turns. "We can load up again."

? ba_wr_result = short: You load the seven good casks. Kitto ties the broken wheel and the empty barrel to the middle wagon.

All five of you set off together. Seven miles to Hartwell.

=== Follow the road down to Hartwell… -> last_miles

# last_miles
bg hartwell day
[b]◈ HARTWELL[/b]

? not decline_food: You spend half an hour over lunch on the way down, long enough to check the wheels again and eat some bread and cold meat.

? decline_food: You turn down lunch and spend part of the half hour going over the wheels again.

? ba_wr_result = full: It's half past two when you pass the fenced wagon lot and drive through the broad gate in the limestone wall.

? ba_wr_result = short: After an extra hour on the hill it's half past three when you pass the fenced wagon lot and drive through the broad gate in the limestone wall.

You catch the smell of pressed olives. Dinah shifts her grip on the reins.

set ba_wr_stage = 4
- Ask Dinah how she's doing. -> check_in
- Watch for Kitto's turn and guide her in. -> guide_in

# check_in
? saw_hands: "Have your hands stopped shaking?"

? saw_hands: Dinah opens one hand, then closes it around the reins again. "They have. Thanks for taking the pair for me."

? not saw_hands: "How are you feeling after that scare on the hill?"

? not saw_hands: "Better now we're here. I could do with a few minutes on my feet."

Kitto turns off the street and she follows him in.

-> store

# guide_in
You lean out to look past the wagon ahead. Kitto raises a hand and turns in under a stone arch.

"Here we are, Dinah. Give him a moment to get clear."

She waits her turn and brings the pair into the yard.

-> store

# store
bg hartwell_wine_store day
[b]◈ WHITCOMB'S WINE STORE[/b]

unset saw_hands
You climb down beside Dinah's wagon. A man with thinning black hair sets a sheet of paper on an upright cask by the door. He pushes his spectacles up his nose and looks from Dinah to Margot.

"Benedict Whitcomb. Which of you is Margot Durnell?"

set met_benedict_whitcomb
"I am." Margot climbs down and hands him his letter. "We've brought your wine."

Kitto waves to a man with sandy hair pulling the other door open. When he turns you can see his nose bends sharply to one side.

"Matthias! Come meet Margot Durnell. Margot, this is Matthias Golding. He found me twelve empty barrels on a rest day once."

set met_matthias_golding
"I take Benedict's wine out to the inns," Matthias says. "I was just getting ready to load up."

"And this is ${name}," Margot tells them both. "He came down the hill with Dinah."

-> carrier

# carrier
- Shake hands with both men. -> shake
- Return the greeting and get straight to work. -> greet

# shake
You shake hands with Benedict and Matthias. "Good to meet you both."

-> handover

# greet
"Afternoon." You start untying the cover on Dinah's wagon.

-> handover

# handover
Benedict spreads his letter out beside the paper on the cask. "How much have you brought me?"

Margot takes the list from her pocket. "${name}, could you give me a hand here?"

- Give Benedict the count yourself. -> report
- Ask Dinah to explain what happened on the hill. -> show
- Help Kitto unload while Margot handles the sale. -> unload

# report
? ba_wr_result = full: "Twenty-four. Eight on each wagon." You pull back the cover on the last load. "We had a scare on the hill, but they're all sound."

? ba_wr_result = short: "Twenty-three. We lost one coming down the hill." You take him to the middle wagon and show him the split barrel.

-> witness

# show
"Dinah, will you tell them what happened on the hill?"

"A hare ran out in front of us. The pair bolted and the wagon ahead was slowing down."

? ba_wr_result = full: "We got them stopped before the bend. All eight of mine are good. That's twenty-four altogether."

? ba_wr_result = short: "I took them onto the grass. We broke a wheel and lost this one." She points out the split end of the barrel. "That leaves twenty-three."

set heard_dinah
-> witness

# unload
You take one end of a plank and help Kitto lay it against the wagon. Margot walks Benedict along the line as you roll the first cask down together.

? ba_wr_result = full: "All three loads are here," she tells him. "The last team gave us a fright on the hill."

? ba_wr_result = short: At the middle wagon she stops beside the empty barrel. "We lost this one coming down the hill."

-> witness

# witness
? not heard_dinah: "What happened up there?" Matthias asks.

? not heard_dinah and ba_wr_result = full: "A hare spooked the chestnuts," Dinah tells him. "We got them stopped before the bend."

? not heard_dinah and ba_wr_result = short: "A hare spooked the chestnuts," Dinah tells him. "I took them onto the grass and a wheel broke."

? ba_wr_driver = ewart: Ewart comes over from the greys. "I was right in front of her. We were slowing down when they bolted."

? ba_wr_driver = saul: Saul comes over from the greys. "I was right in front of her. We were slowing down when they bolted."

? ba_wr_result = short: "If she'd stayed on the road they'd have run straight into us."

You help roll the casks inside. Matthias keeps count at the door. Benedict checks each cask against his order. He brings the receipt out to Margot.

-> settlement

# settlement
? ba_wr_result = full: Margot checks off the last eight. "Twenty-four. That agrees with my count."

? ba_wr_result = short: Margot runs a finger down the receipt. "Twenty-three. We lost one on the road. That's ours to cover."

Benedict points to the row of casks nearest the door. "Matthias, those twenty-two are for the inns."

? ba_wr_result = full: He marks the last two on the receipt. "I'll keep those two for the shop."

? ba_wr_result = short: He puts his hand on the last cask. "I'll take this one for the shop. I'm glad you made it in time."

He signs the receipt and counts out the money. Margot puts it away, then glances at the other sheet on the barrel.

"And the winter deliveries?" she asks.

"I'd like you to take them on. Can we settle the first date while you're here?"

"Gladly." Margot leans over the barrel. They pick a date together and Benedict signs her copy of the winter order.

? ba_wr_result = full: The three drivers are waiting by the wagons. Margot turns to you with a grin.

? ba_wr_result = short: Dinah's waiting by the chestnuts. She looks down at the broken wheel as Margot comes over.

- if ba_wr_result = full: Ask who wants to come back for the winter trips. -> jobs
- if ba_wr_result = full: Give Margot the pleasure of telling the drivers. -> share
- if ba_wr_result = short: Tell Dinah how close you came to hitting the wagon ahead. -> thanks
- if ba_wr_result = short: Stay beside Dinah while she speaks to Margot. -> beside

# jobs
You turn to the drivers. "Whitcomb signed. How do you feel about coming back here this winter?"

"I'd like all three of you back," Margot adds.

-> crew

# share
You catch Margot's eye and nod towards the drivers. "Go on. You tell them."

"We got it!" Margot holds up the signed order. "I'd like all three of you back for the winter trips. Are you interested?"

-> crew

# thanks
You walk over to Dinah. "I could've reached out and touched that wagon. You got us clear just in time."

"I keep thinking about how close we came." She looks over at Margot.

-> wages

# beside
You take your place beside Dinah. She looks down at the reins in her hands, then up at Margot.

-> wages

# wages
"How much are you taking out of my pay for the barrel?" Dinah asks Margot.

"Nothing. You kept us from losing two wagons on that hill."

Dinah lets out a breath. "Thank you."

Margot holds up the signed order so the others can see it. "Whitcomb wants us back this winter. I'd like all three of you to come with me. What do you say?"

-> crew

# crew
Kitto nods. "Count me in."

? ba_wr_driver = ewart: "Me too," Ewart says.

? ba_wr_driver = saul: "Me too," Saul says.

Dinah looks at Kitto. "Can I keep the chestnuts?"

? ba_wr_result = full: "I'd leave them with her," Kitto tells Margot. "She got them stopped with all that weight behind them."

? ba_wr_result = short: "I'd leave them with her," Kitto tells Margot. "You saw how she got them clear of the greys."

Margot nods. "You can drive them this winter."

Dinah smiles. "Then I'm in."

-> reference

# reference
Margot takes a purse from her bag. She pays all three drivers in front of Matthias. "That's for all four days, including the trip home."

Matthias sets his tally down on the barrel. "Margot, where should I send someone who needs a wagon?"

"Barolo Freight Yard. Ask for me. I handle the bookings."

? ba_wr_result = short: "You told us about the barrel straight away," Matthias says. "And I heard what you said to Dinah."

? ba_wr_result = full: "I know what it takes to get a load like that here in good shape," Matthias says.

He writes an address on a slip of paper. "If anyone wants a reference, give them my name. They can write to me here."

"Thank you, Matthias." She puts the slip away with the receipt.

set ba_wr_reference
-> pay

# pay
Margot counts eight silver marks into your hand.

? ba_wr_result = full: "So, did we make anything?"

? ba_wr_result = full: She drops two more into your palm. "Enough for those. And Dad's got his winter order."

? ba_wr_result = short: "Will there be enough left for the trip home?"

? ba_wr_result = short: "I put the money for beds and feed aside before we left. You've earned yours."

set ba_wr_paid
? ba_wr_result = full: [b]Received 10 Silver Marks.[/b]

? ba_wr_result = short: [b]Received 8 Silver Marks.[/b]

-> court

# court
set ba_wr_stage = 5
Matthias leaves with his first load for the inns. Benedict shows you where to put the horses. Margot pays him for supper, five beds and space for the horses and wagons. You've been here an hour and a half. There's still time to help before supper.

- Help Dinah rub down the chestnuts. -> rub
- if ba_wr_result = full: Check the ropes on the spare wheel. -> ropes
- if ba_wr_result = short: Check the ropes on the damaged wheel and barrel. -> ropes
- Sit down with Margot and go over the figures. -> figures

# rub
You take a cloth and rub down the nearer mare while Dinah works on the other.

"That gate at Broadmead," she says. "I want to take them through myself tomorrow. See how they do with an empty wagon."

"I'll keep out of your way."

-> back

# ropes
? ba_wr_driver = ewart: You find Ewart checking the ropes on the middle wagon.

? ba_wr_driver = saul: You find Saul checking the ropes on the middle wagon.

? ba_wr_result = full: You try to shift the spare while he holds the other side. It barely moves. "Good. I'd hate to spend the morning chasing that downhill."

? ba_wr_result = short: You pull on the rope holding the damaged wheel. It rubs against the split wood on the empty cask. "Let's move this over a bit before it wears through."

? ba_wr_result = short: He holds the wheel steady while you tie it down again.

-> back

# figures
You sit beside Margot under the scales and draw the receipt towards you. "So how did your dad do on this trip?"

She shows you what she allowed for the journey home, then adds up the wages.

? ba_wr_result = full: "Thirty copper left after the eight silver we agreed on. Your extra two cost me twenty of that."

? ba_wr_result = full: "All that work for ten copper?"

? ba_wr_result = full: "For this trip, yes. Now I've got a buyer for the winter."

? ba_wr_result = short: "We'd have made thirty copper. The wine we lost and the repair to the wheel will cost us forty."

? ba_wr_result = short: "So your dad's down ten."

? ba_wr_result = short: "Yes. I'll show him where it went. At least we've got the winter work."

-> back

# back
bg hartwell_wine_store night
[b]◈ WHITCOMB'S WINE STORE[/b]

? not decline_food: You join the others for supper as Benedict shuts the big doors for the night.

? decline_food: You pass on supper and help Benedict shut the big doors for the night.

At nine you follow Kitto upstairs and take the bed by the window.

=== Sleep until five and set out for Broadmead… -> returning

# returning
bg generic_village_pasture day
[b]◈ THE PASTURE GATE[/b]

? not decline_food: You have breakfast with the drivers and leave Hartwell at seven.

? decline_food: You pass on breakfast and help hitch up in time to leave Hartwell at seven.

With the wagons empty, the horses have a much easier climb back up to the downs. You stop at the junction to water them.

? not decline_food: Dinah shares her bread with you at lunch on the way to Broadmead.

? decline_food: You stretch your legs while the others eat lunch.

At half past two you're back beside Dinah at the pasture gate. The keeper swings it open.

? ba_wr_result = full: She lets the middle wagon get well ahead before she turns the chestnuts through at a walk.

? ba_wr_result = short: Dinah points to a post inside the gate. "I'll stop them there."

? ba_wr_result = short: You move your hand clear of the brake. She whistles. Both horses slow together and stop with their noses level with the post.

You hop down and latch the gate. Margot pays for another night while you help turn the horses out.

? not decline_food: After supper you spread your bedding under the shelter.

? decline_food: You leave the others to their supper and spread your bedding under the shelter.

=== Spend the night and bring the wagons home… -> home

# home
bg barolo_durnell_yard day
[b]◈ DURNELL YARD[/b]

? not decline_food: After breakfast you leave Broadmead at seven. You stop for water and lunch on the Northwest Road.

? decline_food: You pass on breakfast and set out at seven. You water the horses while the others eat lunch on the Northwest Road.

By half past three you're back among the vineyards of Barolo. Twenty minutes later Cellan opens the side gate for the wagons.

? ba_wr_driver = ewart: Saul comes out to meet Ewart. "How'd they do?"

? ba_wr_driver = ewart: "Beautifully. They know the road better than I do," Ewart says.

? ba_wr_driver = saul: Ewart comes out to meet Saul. "How did they do?"

? ba_wr_driver = saul: "The greys? Fine. Wait till you hear about the other two."

? ba_wr_result = short: You help Kitto carry the broken wheel and split barrel into the barn.

Saul takes the greys. Margot catches him by the stable door. "The greys are yours for the regular vineyard run from now on."

"Every week?" Saul looks over at Ewart, who gives him a nod.

"Every week." She takes out the receipt, the signed winter order and her list of expenses.

- Take the papers to Cellan and tell him how it went. -> your_report
- Let Margot give her father the news. -> her_report
- Help Dinah unhitch the chestnuts. -> unhitch

# your_report
You take the papers from Margot and hand them to Cellan.

? ba_wr_result = full: "He bought all twenty-four. Here's his signature on the winter order."

? ba_wr_result = short: "We got the winter order. We lost a cask and broke a wheel when the chestnuts bolted, but Dinah got us clear of the others. Whitcomb paid for twenty-three."

-> accounts

# her_report
You step aside so Margot can get to her father.

? ba_wr_result = full: "We've got the winter order, Dad." She puts the signed copy in his hands. "He took everything we brought."

? ba_wr_result = short: "We've got the winter order, Dad." Margot hands him the signed copy. "We lost a barrel and broke a wheel on the way down. Dinah kept us clear of the wagon ahead. Whitcomb bought all twenty-three."

-> accounts

# unhitch
You take the harness off the nearer mare while Dinah works on the other. You walk the pair into the stable together and help the others put the teams away.

When you come back out, Cellan's got the papers. Margot's pointing out the last few figures.

-> accounts

# accounts
Cellan looks up from the signed order. "Have you told the drivers yet?"

"We told them in Hartwell. All three said yes," Margot says.

? ba_wr_result = short: Cellan runs his finger down the expenses. "Ten copper down on the trip. Did Dinah get her full pay?"

? ba_wr_result = short: "Of course. She thought I'd charge her for the barrel."

? ba_wr_result = short: "She got everyone home. That's worth a barrel."

-> family

# family
? ba_wr_encouraged: As Cellan starts to put the papers away, Margot touches his arm. "Dad, about that letter. I hope you didn't think I was ungrateful."

? ba_wr_encouraged: "I was only trying to help."

? ba_wr_encouraged: "I know. You taught me how to sell wine. I wanted to see if I could do it without anyone putting in a good word for me."

? ba_wr_encouraged: Cellan slides the signed order back to her. "You'd better keep this one, then."

? not ba_wr_encouraged: Cellan puts the papers away. "Milo's been asking when he's going to see you again."

? not ba_wr_encouraged: "Why don't you invite him over for dinner? It's been ages."

? not ba_wr_encouraged: "I'll write to him tomorrow."

-> lane

# lane
? brought_mounts: The man who took your mounts brings them out of the stable and hands you the reins.

By the time everything's put away, it's twenty past four. Margot walks down the lane with you.

- Thank her for the company and wish her a quiet evening. -> farewell
- if ba_wr_talked: Tell her how much you enjoyed your time alone. -> affection
- if not ba_wr_talked: Tell her you'd like some time together away from work. -> affection

# farewell
"Thanks for the company, Margot. I hope you get a quiet evening."

"So do I. Thanks for coming with us, ${name}."

-> finish

# affection
? ba_wr_kiss: "That kiss by the fence was my favourite part of the trip."

? ba_wr_kiss: Margot smiles. "Mine too."

? ba_wr_talked and not ba_wr_kiss: "I liked having you to myself for a while at Broadmead."

? ba_wr_talked and not ba_wr_kiss: "So did I. I'm glad we took that walk."

? not ba_wr_talked: "I'd like to see you sometime when neither of us has work to do."

? not ba_wr_talked: "I'd like that." She smiles at you.

-> finish

# finish
bg barolo_vineyard_roads day
[b]◈ THE VINEYARD ROADS[/b]

Ten minutes later you reach the turn between the vines. Margot waves and heads back up to the barn.

set ba_wr_stage = 6
set ba_wr_finished
[b]The Winter Run · Complete[/b]

? ba_wr_result = full: Whitcomb bought twenty-two casks for the inns and two for his shop.

? ba_wr_result = short: Whitcomb bought twenty-two casks for the inns and one for his shop. The Durnells covered the lost barrel and the wheel repair.

Whitcomb signed the winter order. All three drivers agreed to come back.

? ba_wr_reference: Matthias Golding offered Margot a reference.

? ba_wr_paid and ba_wr_result = full: You received ten silver marks in Hartwell.

? ba_wr_paid and ba_wr_result = short: You received eight silver marks in Hartwell.

? supper_due: Margot's invitation to supper still stands.

*(16:30. Back in free play. One quest towards level progression. The freight office will be closed by the time you get there.)*

- if supper_due: Preview asking Margot out at the booked supper on a later evening. -> later_supper
- Start again. -> start

# later_supper
bg barolo_merriden_dining_room night
[b]◈ THE DRIVERS' DINING ROOM[/b]

*(A Yard of Our Own · Later visit, preview only. Margot's saving for a few days away. You choose to ask her out.)*

"I'd like to come with you. And just so we're clear, I'm asking you out."

? ba_wr_kiss: Margot smiles. "Good. I've been thinking about that walk we took at Broadmead."

? not ba_wr_kiss and ba_aw_kiss: Margot moves a little closer. "Good. I've wanted a bit more time with you ever since you kissed me at the wedding."

? not ba_wr_kiss and not ba_aw_kiss: She looks at you for a moment, then smiles. "Yes. I'd like that."

"I should warn you," she says. "I really do mean it about sleeping late."

- if ba_wr_kiss or ba_aw_kiss: Ask if you can kiss her again. -> later_kiss
- if not ba_wr_kiss and not ba_aw_kiss: Ask if you can kiss her. -> later_kiss
- Tell her you're looking forward to it and say goodnight. -> later_part

# later_kiss
? ba_wr_kiss or ba_aw_kiss: "Can I kiss you again?"

? not ba_wr_kiss and not ba_aw_kiss: "Can I kiss you?"

"Yes." She turns towards you and rests a hand on your cheek.

You lean in and kiss her. When you draw back, her fingers slip down to your hand.

-> later_end

# later_part
"I'm looking forward to it. Sleep well, Margot."

"You too, ${name}."

You help her pack the basket.

-> later_end

# later_end
? supper_due: *(End of the booked supper sample. The full scene belongs to A Yard of Our Own.)*

- Start again. -> start
```
