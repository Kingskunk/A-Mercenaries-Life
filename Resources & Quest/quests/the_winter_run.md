# The Winter Run

**Step 2 · Outline and self-audit · Margot Durnell VI**  
**Barolo → Broadmead → Hartwell → Barolo · Escort, survival and trade · Level 4+ suggested · Medium to large**

[Pitch](../Random%20Quest%20Ideas.md#the-winter-run) · [Series review](barolo_margot_review.md) · [A Yard of Our Own](a_yard_of_our_own.md) · [Step 2](../prompts/quest_design_prompt.md#step-2-outline--self-audit-for-the-one-i-pick) · [Narrative guidelines](../NARRATIVE_GUIDELINES.md)

## The story

Kitto Merriden has a perfectly good reason for wanting the younger horses. He's the one who taught them to stand still when an empty barrel rolls past. Dinah Pickford wants them because she's driven them to Broadmead six times. She'd like to know when Kitto last took them through a gate with a full wagon behind them.

Margot comes out of the barn with a third set of reins. You can ask which of them has won.

Benedict Whitcomb liked the samples Cellan sent to Hartwell. He needs twenty-two casks between three inns and will buy up to two more for his shop. If the wagons reach his yard before four on the agreed afternoon with the inns' wine in good condition, he'll buy from the Durnells all winter.

You agree to help, settle on a departure date with Margot and return that morning to join the company. You have three wagons, twenty-four casks and a night at Broadmead before the climb onto the downs. If you take a walk after supper, Margot admits she's worried about how she turned down a favour from her father. She wants to earn this order herself, and she wants him to understand why.

On the second morning the younger horses bolt downhill towards the wagon ahead. A few more yards between the wagons or a little practice with the brake could save a cask, a wheel and your bonus.

**On completion**, Whitcomb has signed the winter order, the three drivers have been paid in full and agreed to come back, and Matthias Golding has offered Margot a reference. The company is home. The freight yard keeps its own driver and accounts.

## Trigger and commitment

- **Where.** [Durnell Yard](../../web/mygame/scenes/Langston/barolo/durnell_yard.txt), reached from the Vineyard Roads. Use the existing location heading, normal approach, yard access, weather and hours. Add a short exchange by the harness pegs and an optional response. No interruption on arrival, posting, badge, romance or hard level check.
- **When.** Require `ba_yo_owned`, `campaign_day >= ba_yo_open_day + 7` and VI still unaccepted. The first operating week is complete on purchase day +14. That morning Margot is at the freight yard until noon. She can offer the work when she's back. No tour, collection, supper, kiss or rescue requirement.
- **Who is here.** Recompute `ba_dy_hours` and [`lw_margot_away`](../../web/mygame/scenes/Langston/barolo/last_wagon_home.txt) on arrival and selection. Keep the two freight mornings clear (offsets 0 and 5 from opening day, 08:00 until noon), along with the existing rest day, weather closures and any booked evening. Never have an absent Margot speak from the barn.
- **Accept the job.** Talk to Margot whenever she's here. Agreement opens the journal, records `ba_wr_agreed_day` and leaves the player in free play. Even an early acceptance leaves today for preparations. No advance, travel, custody of mounts or forced wait. If the player leaves the offer open, retain the questions already answered.
- **Book one morning.** Margot names the first working morning after the day you speak, skipping rest days and both freight mornings. Meet her **inside Durnell Yard from 08:00 through 09:00 on that date**. Show the time remaining until that appointment. Arriving early keeps it. Recheck the day, time, weather, yard access and Margot's presence when returning and when joining.
- **If the trip is postponed.** The appointment expires after 09:00 on the booked day. A yard closure during that hour cancels it. In either case, keep the job and change the goal to arranging another morning with Margot. The teams go back to local work when conditions allow. If she's away or the yard is shut, return when she's available. Only speaking to her and agreeing a new date reserves the crew again. Never roll the appointment forward automatically, charge a fee or repeat the offer.
- **Road commitment.** Only the explicit departure choice starts the contained journey. Show four travel days, three nights, other deadlines continuing, arrangements for mounts and a return to the Vineyard Roads at about 16:30 on the fourth day. Let the player leave to prepare or arrange a new date. Once away, keep the company together through the return of the empty wagons. Compress the uneventful stretches home.
- **Standing arrangements.** Benedict's letter gives the Durnells their choice of delivery afternoon, including private deliveries on a rest day. Margot sends word of each booking or change. The deadline applies on arrival, before unloading. The trial is for his next winter order in any season. His usual carrier calls at the store for the inns' orders every afternoon. Cellan has regular terms for the field at Broadmead and the beds at the store. The travelling purse covers actual nights used. No room is paid for months in advance. Confirm the return stop with the keeper on the outward trip.
- **Existing plans.** If V's supper is booked, Margot confirms the open invitation still stands after the trip. Check this again at departure in case the player visited her between agreeing and leaving. Preserve the tour and all supper states. No automatic date or cancellation.

## Dramatis personae

| Person | Appearance and voice | What they want and where that creates friction |
| --- | --- | --- |
| Margot Durnell | Human woman, mid-twenties. Sun-browned skin, dark brown hair pinned up, hazel eyes. Compact, quick to smile. Talks plainly and remembers what people asked for. | Wants an order large enough to keep the drivers busy through winter. Won't promise a delivery until she's seen what's safe to move. Wants one evening when she can sit with you without somebody bringing her a bill. |
| Cellan Durnell | Human man, late fifties. Broad shoulders, tanned skin, iron-grey hair, short grey beard and brown eyes. Warm, practical, usually starts with what something cost him. | Can run the family yard for four days. Thinks Milo's recommendation might buy them time if the wagons are late. It stings when Margot declines a favour he's finally in a position to offer. |
| Kitto Merriden | Human man, late twenties. Tawny skin, thick dark hair, green eyes, crooked little finger. Good company, a bit defensive when somebody questions his driving. | Wants credit for training the younger pair. Knows how to get the lead wagon clear and has delivered to the Hartwell carrier before. He can make room for Dinah without being made a fool of. |
| Ewart Renshaw | Human man, early sixties. Deep brown skin, close grey curls, brown eyes, a notch in his left ear. Gives short instructions and asks you to show him you understood. | Either drives the middle wagon or prepares Saul for it and stays to teach. Won't have a new driver taking two sets of instructions at once. |
| Dinah Pickford · new | Human woman, early thirties. Brown skin, black hair in a thick braid, dark brown eyes and a gap between her front teeth. Plain-spoken. When challenged, she gives an example from the road. | Has put the road miles in with the young pair. Wants Kitto to trust her with them. When they bolt, she needs both hands on the reins. |
| Saul Newell · new | Human man, mid-twenties. Fair freckled skin, light brown hair, blue eyes, prominent ears. Speaks carefully and repeats directions in his own words. | Already takes older horses out locally. On the teaching route this is his first Hartwell trip in charge of a wagon. On the driving route he stays in Barolo on local work after helping Ewart hitch up. |
| Benedict Whitcomb · new | Human man, early fifties. Light brown skin, thinning black hair, grey eyes, wears spectacles to read. Courteous, asks one specific question at a time. | Needs twenty-two sound casks before four so Matthias can make his rounds. Will take up to two more for his shop. Only the inns' delivery determines the winter agreement. |
| Matthias Golding · new | Human man, forties. Ruddy fair skin, sandy hair, green eyes and a broad nose that healed crooked. Easy with drivers, careful about recommending anyone. | Carries wine from Benedict's store to the inns. Wants to know who will tell him about a damaged load before he signs for it. Knows Kitto professionally. Meets Margot here. |

Milo Falwick stays offstage. He's Cellan's cousin and Viscountess Odile Falwick's husband. No audience, use of her authority or knowledge of the player's holding. Introduce that family tie before a question can mention it.

## Start · W0 · Who gets the young pair?

**Durnell Yard.** Kitto Merriden has a set of reins over his shoulder. He's holding out a hand for the ones a woman with a thick black braid is taking down from a peg.

> “I trained those two,” Kitto says.
>
> “And I've driven them to Broadmead six times. When did you last take them through a gate with a load behind you?”

**Ask who's driving the young pair.**

> “Should I come back when you two have decided who gets the horses?”
>
> Kitto lets his hand drop. “She can have them.”
>
> Margot comes out of the barn carrying a third set of reins. “Good. Kitto, you're driving the first wagon. You know the way to Whitcomb's store.”

Margot introduces Dinah Pickford and gives her your name. Dinah keeps the reins for the young pair. Kitto keeps his own. Margot hangs the third set by the door. This is a practice morning or an ordinary check of the harness later in the day. If you pass by, keep the yard menu available. Once you've spoken, the next visit goes straight to the offer.

**The ask.** Only if `ba_dy_asked_yard` was already true, open with “Remember I said I might need someone to ride with us past Broadmead? We've got a chance at that winter order.” Otherwise start below.

> “How do you feel about riding to Hartwell with me?”
>
> “Just the two of us?”
>
> “Three drivers, six horses and twenty-four casks of wine.”
>
> “You had me at the wine.”

If they've already kissed, the player may choose a warmer reply instead of the last line. “I liked the sound of it even before you mentioned the wine.” Margot smiles. “Then save me a seat at supper.” Keep the ordinary answer available. The offer is the same either way.

You read Whitcomb's signed note under the three inns' names.

> *Twenty-two casks between them. If you've got room for two more, I'll take those for the shop.*
>
> “All three of those inns are in Hartwell,” Margot says.
>
> “Is Whitcomb the one buying those twelve casks every week?”
>
> “No, the growers sell to someone else. Dad sent Whitcomb a few bottles of ours. He liked them.”
>
> “Enough to keep us going back, I hope. That's a long way to go for one sale.”
>
> “If we pull into his yard before four with twenty-two good casks, he'll buy from us all winter. That'd keep all three drivers busy.”
>
> “I take it I'm earning my seat.”
>
> “I need somebody who can get down and check a wheel while the drivers hold the horses. And I'd like an extra pair of hands on the last wagon coming down off the hills.”

**Terms before agreement.** Margot offers eight silver for the round trip and two more if all twenty-four sell. A lost cask and repairs would eat the profit. She explains the four days, two nights camping at Broadmead, a night at the store and the return to the Vineyard Roads. The Durnells provide meals, a seat and stabling for any mounts you leave with Cellan. No horse required. You can still move anything you need out of the saddlebags before departure.

**Optional questions.** Ask either or both in any order. Retire each answer once. Keep agreement and both exits available throughout.

- **Ask who's looking after the two yards.** “Four days away. Who's opening up for us?” / “Dad's taking the wine yard. Our driver knows the regular run. I'll make sure he's got his orders and his pay. Anything new can wait till I'm back.”
- **Ask what happens if a cask breaks.** “Say we lose a barrel on the way. Do we owe him another one?” / “He needs twenty-two for the inns. As long as he gets those, we're fine. We'd lose the sale on that barrel, though.”

**Decision.** Agree to the job, ask for time to think or turn it down for now. “Let me see what else I've got on” leaves the terms open. “I can't give you four days right now” sends you back to the yard without a commitment. On a return, recap the minimum, deadline, duration and pay. Once `ba_wr_heard` is true, retire the [old work question](../../web/mygame/scenes/Langston/barolo/durnell_yard.txt#L224), including after deferral and completion. Both `ba_dy_menu` and `ba_dy_margot_talk_menu` count it as exhausted if `ba_dy_asked_yard` or `ba_wr_heard` is true. Show it only if both are false. Never set the earlier flag on the player's behalf. Leave other topics and VI entry independent.

> “Count me in. When do you want me back?”
>
> Margot checks her list. “Come back in two days, between eight and nine. That'll give us time to go over the wagons together.”

Use “in two days” only when the calendar gives that result. Say “tomorrow” for one day or give the actual interval. Margot gives the drivers that date, arranges cover and checks the equipment. Cellan picks the wine for the booked morning. After a long delay, Margot checks the standing terms in Whitcomb's letter and chooses fresh stock with Cellan when you rebook. Nobody holds a crew or a particular batch of wine in reserve indefinitely.

**After a missed date.** Offer **Arrange another morning** or let the player come back later. “Sorry I missed the trip. When can we go?” / “I put the teams back on local work. Let me see when I can get everyone together again.” If the weather stopped them, use “When can we try again?” / “Let me check the drivers' shifts.” In either case Margot gives the new date and time, starting her search from tomorrow. A return weeks later never starts the journey that same day.

**What she hasn't said.** Cellan thinks his cousin could put in a good word for them. Margot has been putting off giving him an answer. Let the player see why at departure. The business terms are already clear.

## Where everyone stands

**Three Durnell wagons, six harness horses, three paid drivers, Margot and you.** Five people travel. Eight casks fill each narrow vineyard wagon. Each has a driver's bench wide enough for two, a brake handle between the seats, and ropes holding the load. The middle wagon carries a spare wheel, jack and blocks. Each wagon carries loading planks. Any mounts you arrived with stay at Durnell Yard in Cellan's care. Show a hand leading them into the stable on departure and bringing them out on your return.

| Position | Driver and team | Passenger and responsibility |
| --- | --- | --- |
| First | Kitto, steady bays | Margot rides with the order, purse and arrangements for the journey. Kitto knows the way to the store. |
| Second | Ewart **or** Saul, older greys | Spare seat for you. Keep sight of both wagons and pass back anything Kitto signals. |
| Last | Dinah, the younger chestnuts | Spare seat for you. Watch the load and learn the way Dinah slows the pair. |

**Cover while you're away.** Cellan has the wine yard and the experienced hand he approved in V. The freight driver keeps his regular collections, receipts, weekly delivery and return load of oil. He uses the usual working gate for the horses. The two front gate keys remain with the player and Margot. Margot confirms the standing orders, provides for expenses and brings forward any pay due during her absence within the ordinary weekly costs. If the driver is already on the road, his trip is covered and she leaves his next instructions and pay for his return. Show no meeting with an absent driver. New business waits. No additional staff, access to the owner's balance or charge against freight profits for the Durnell trip.

## Middle

### W1 · Durnell Yard to Broadmead · Getting out of the gate

**Departure morning.** On the booked morning the hands set the casks out in three rows of eight beside the loading doors. Each wagon has its own crew ready to roll them aboard. Kitto and Dinah have brought the horses round. Margot checks the orders with you. Give the arrangements for both yards here if the player skipped that question. Otherwise let her confirm the plan with one concrete detail. Cellan greets the player by name on either patron route. Margot introduced you in V if you hadn't already met.

> “Couldn't we get all this onto two wagons?”
>
> “Two like the one at the freight yard, yes,” Margot says. “Dad bought these for the vineyard lanes. Eight casks fill one of these.”

Give this exchange once, in sight of the three rows, then set `ba_wr_load_seen`. Neither speaker identifies the freight yard's owner. If you've already heard it, go straight to the departure check.

> “We're due back here on the fourth afternoon,” Margot says. “Have you got everything you need?”

**Join the wagons** starts the contained trip. “I'm ready. Let's have a look at those horses.” If you have mounts, hand them over now. **Get something first** leaves the yard accessible and rechecks the time when you return. **Arrange another morning** gives up today's slot. “I can't leave today. Can we make it another morning?” / “Of course. I'll put Kitto on the local run.” Name and record a new date after today, using the same calendar check. If an errand takes you past nine, use the missed appointment instead. No repeated payment, meal or practice. Once you join, the front two crews start loading. Practise with Dinah while her wagon is still empty, then give her crew room to load it.

**Meet the drivers.** Margot gives Saul your name and tells you what he drives. Check Ewart's actual introduction before setting a new meeting flag.

- **Driving.** Ewart takes the reins of the middle wagon. Saul checks the wheels with him before going back to local work. “Saul drove us out to the vines and back,” Ewart says. “I only spoke once. He asked if I wanted an apple.” Give Ewart the joke only here.
- **Teaching, acquainted.** Ewart stays by the gate. Saul shows him how he'll stop the greys if Kitto pulls up. Ewart asks you to let Saul answer for himself on the road. No one assumes you helped at the quarry.
- **Teaching, first meeting.** Margot introduces Ewart Renshaw as the man who taught her to drive and tells him your name. “I was wondering who taught her to back a wagon through that gate.” Ewart points to Saul. “Watch him when he comes out. He'll do it the same way.” Show Saul doing it before he takes his place. No injury recap.

**Cellan's offer.** As the hands start loading, Cellan takes a folded sheet of paper from his pocket.

> “Margot, I've written to Milo. There's a rider leaving for Hartwell this morning who could get this to him tonight.”
>
> He turns to you. “Milo Falwick's my cousin. He's married to the Viscountess of Hartwell.”
>
> “Milo could put in a good word for us with Whitcomb. Might help if you're held up on the road.”
>
> “Dad, I'd like to do this myself.”
>
> Cellan runs his thumb along the fold. “I thought you'd be pleased.”
>
> “I am. I'd love to see him next time we're in Hartwell. I'd just like to take Whitcomb the wine first.”

Let the player ask either question, both in either order, or keep out of it. **Ask how Milo could help.** “Does your cousin buy wine from Whitcomb?” / “I don't know,” Cellan says. “But if the Viscountess's husband asked him to give us a little more time, I think he'd listen.” **Ask what Margot wants.** “Would you rather your father waited?” / “I'd rather he left the order to me.” Keep her deeper worry for the evening.

Cellan folds the paper again and slips it back into his pocket. He tells Kitto to check the ropes and heads into the barn. He doesn't come back out to see you off. Margot watches him go. The merchant already knows about their wine. Cellan offered to ask Milo for a recommendation. Only Margot's delivery notice goes ahead. Nobody visits the Keep and the player never speaks for Margot.

**Inspection.** Kitto shows you how much room he needs to turn a loaded wagon. The middle driver points out the spare wheel, jack, blocks and planks. Dinah takes you up beside her. The brake handle sits between the two seats. She can reach it herself. She pulls it back to slow the wheels, then shows you how to press the catch into a notch to hold it there.

> “Most of the time I can spare a hand for that,” she says. “If I need both hands on the reins, it's yours.”

She lets you hear the low call she uses to slow the pair. When Kitto leads his horses out of sight, one of hers turns her head to listen.

**One practice stop before loading finishes.** Try one approach while the other wagons are being loaded, or leave Dinah to demonstrate. She points to a chalk line well inside the gate. The horses and wagon are fit to travel either way.

| Choice | What you actually do | Check and immediate result |
| --- | --- | --- |
| Take the weight of the lever. | Brace your foot against the board and ease the brake on as Dinah walks the team down the slope inside the gate. | Athletics 12. Hit the chalk mark, or stop a wagon length past it. |
| Work the catch by touch. | Pull the handle back, then press the catch into the notch without taking your eyes off the horses. | Sleight of Hand 11. The brake holds at the line, or you have to look down and Dinah finishes the stop. |
| Try Dinah's call. | “Let me hear it again.” Listen, then match the sound when she nods. | Animal Handling 12. Both horses slow together, or the near one looks back and Dinah has to take over. |
| Ask the mare what she's listening for. | With **Speak with Animals** active, ask the mare why she turns her head. “Feet. His feet. I can't hear him.” Have Kitto walk his horses past where she can hear them and try the stop beside them. | Unique animal answer and a controlled demonstration. Automatic practice success. A fresh ritual costs ten minutes within the loading period. Never imply the player can still speak to her tomorrow. |

A good stop earns **practice** (−2 at W3). Every success lets you feel how quickly the wagon closes on the chalk line and when to act, whichever action you take later. On a miss Dinah completes the stop herself before the gate. No repeat, damage or extra penalty. Without an attempt you still see how the brake works and hear her call.

**Choose your seat.** Ride beside the middle driver or Dinah until Broadmead. In the middle, you pass Kitto's open hand back to Dinah on a straight stretch after lunch. At the back, Dinah turns to check behind her, then glances at you. “Would you mind checking those ropes for me? I'd like to keep my eyes on the road.” You look over the seat and check that the load hasn't shifted.

**At lunch, before the first signal on the road**, Kitto checks that all three drivers use the same signals. He holds up an open hand. “That's slow down.” He closes his fist. “If I do this, I'm pulling over. Give me room.” Dinah and the middle driver show him both signals. Pay off the seat choice over supper. No extra mount or passenger.

### W2 · Broadmead · The evening off

**Arrival.** Follow the Northwest Road onto the meadow by the stream below Broadmead. Kitto has stayed here before. He greets the keeper, who shows you the fenced field and shelter beside the pasture lane. Show the rail fences and stone walls even on a first visit. Margot pays for tonight's fodder, shelter and watch from Cellan's purse and tells the keeper when they'll be back. The company camps at the edge of the village. No visit to the Remount Yard.

**A small problem before supper.** Kitto turns through the gate. The driver behind him slows. The load in front of Dinah hides Kitto's open hand, and she has to stop sooner than she expected. She's well clear of the second wagon.

> “I can see the back of that wagon and precious little else,” Dinah says. “How far ahead is Kitto?”
>
> “Far enough. Let's see if we can give you a bit more warning next time.”

You climb down. Help the last two wagons through and agree how to keep their distance when the road bends. Kitto pauses just inside the field to give you time. Have all three drivers acknowledge the plan.

| Approach | Execution | What the player earns |
| --- | --- | --- |
| Find a way to pass the signal back. | Walk the inside of the turn. Find where the middle driver can still see Kitto and reach out far enough for Dinah to see his arm. | Perception 11. The middle driver passes Kitto's open hand back in time. |
| Get the drivers to call out in turn. | “Kitto, shout when you slow down. Let him pass it back to Dinah. One voice at a time.” | Persuasion 12. All three agree on the call and Dinah hears it over the wheels. |
| Leave more space before the turn. | Walk the length of a wagon beside the fence. Show Dinah which post the middle wagon needs to pass before she follows. | Survival 11. Dinah judges the extra distance in wagon lengths and clears the gate without having to pull up. |

A success earns **room** (−2 at W3). On a miss the load blocks the signal, two voices overlap or the gate takes more room than expected. Margot gets down and guides the last two wagons through on foot. She can't do that on the move. Tomorrow they use the ordinary safe interval without the extra warning or space. Everyone unhitches the horses, waters them, checks their shoulders and puts out the feed.

**Supper.** Kitto sets out five bowls while the middle driver cuts bread. If you rode in the middle, he passes you the first slice. “That was a lot easier with somebody to keep an eye on Dinah.” If you rode at the back, Dinah lifts her bowl to you. “I could get used to having someone else check those ropes.”

**An evening with Margot.** The keeper takes the watch. The three drivers start a game of dice under the shelter. Margot moves her bag off the step to make room for you. If you flirted when she offered the trip, nod to the empty space. “I believe I owe you a seat.” She pats the step. “I've saved you one instead.” Join the game with her, take a walk together along the fence, or turn in after supper. At the game, Kitto stakes the last piece of his pie and spends the rest of the game trying to win it back before Dinah eats it. No player coin or inventory at stake. Afterwards Margot asks if you'd like a walk. Turning in gets a warm goodnight and the same sleep.

**By the fence.** Only if the player chooses time alone. Let the conversation breathe before asking for another decision.

> “Dad used to take me along on deliveries,” Margot says. “He'd sit me up beside him and tell me what he'd paid for everything.”
>
> “Sounds familiar. Eight gold for two horses and the harness. You had it all worked out before I even saw the yard.”
>
> “I suppose I picked up a few things.” She rests her arms on the fence. “He usually comes out to see us off.”
>
> “He went quiet when you turned him down.”
>
> “He spent half his life making sure I wouldn't have to ask anyone for a favour. Now he's got one to offer and I barely let him finish.”

- **Ask why she turned it down.** “You'd spend all winter wondering whether Whitcomb wanted the wine or a favour from Milo.” / “Exactly. I want to know we earned that order.”
- **Ask what she wishes she'd said.** “If your dad were here now, what would you tell him?” / “That I learnt how to sell wine from him. I thought he'd be proud to see me try.”
- Both topics remain available in either order. Once she tells you what she wishes she had said, offer **Encourage her to tell him** even if her reasons are still open. “I'd tell him that when we get home. I think he'd like to hear it.” Set `ba_wr_encouraged` and keep any unanswered topic available. Don't repeat a suggestion. Let the player simply keep her company or change the subject. Margot can ask what you'd do with a week to yourself. Allow a quiet inn, a road you've never taken or a week with no plans.
- **Friendship and affection.** Let the player wish her goodnight, offer a hand, or ask for a kiss after the conversation. A friend who stays by the fence gets a real goodbye. “I'm glad you came,” she says. “It's nice to have a little time to ourselves.” / “Good. I'm safer here than I am playing for my supper.” Use the supper line only if you saw the game and didn't already share the joke about seats. Otherwise, “I enjoyed it too, Margot.”
- **Prior affection.** Use `ba_aw_kiss or ba_yo_kiss or ba_yo_intimate` for any earlier kiss. If they've already been intimate, give the warmer option “I've missed having you to myself. Can I kiss you?” Otherwise use “Can I kiss you again?” for a previous kiss, or “I'd like to kiss you. Would you like that?” for a first one. She answers before contact. “Yes.” She turns towards you and you kiss her. Set `ba_wr_kiss` only here. Every route ends with separate beds in the shared camp. No assumed invitation, penalty, sex or roleplay unlock.

### W3 · The Downs Road · The bend

**Before the descent.** At breakfast Margot asks you to ride with Dinah on the way down from the high ground. Keep your seat if you rode with her yesterday. Otherwise show yourself climbing up beside her. Dinah points to the brake between you and gives the pair their familiar call. The road climbs out of Broadmead. At the junction on the open down, all three wagons take the Hartwell road. Give the horses water and a short rest on level ground before moving off.

**One line of wagons.** Kitto leads with Margot beside him. Ewart or Saul follows. You and Dinah bring up the rear. Ahead, the road runs gently downhill and bends to the left. On the right there's a wide stretch of grass with a shallow rut along the edge of the road. The rut ends before the bend at a firm, level patch wide enough to pull off the road. Beyond the bend you can see a long straight stretch with room for the other two wagons to pull over. The three wagons are still in sight when a corner of Kitto's cover starts flapping. He raises an open hand to slow the line.

**Pay off the gate.** On a successful relay the middle driver raises his arm. On a successful call he shouts the warning back. Either gives Dinah time to ease off early. With the wider spacing she has already let the middle wagon get an extra length ahead. Otherwise she slows when she sees him slow. The horses bolt on every route. The extra distance gives you time to act.

> You see Kitto close his fist. He's going to pull over just past the bend to tie the cover down.
>
> A hare darts out of the grass. Both horses spring forward. The wagon jolts beneath you.
>
> Dinah grips the reins with both hands. The horses break into a gallop.
>
> The wagon ahead is slowing for the bend. You can see the gap closing with every stride.
>
> “Get the brake!” Dinah shouts.

**One immediate decision.** Let the player act now. Show the selected attempt before the result. A warning or a call has to be quick enough to buy Dinah the same few seconds as the brake.

| Choice | Your action | Success | Miss |
| --- | --- | --- | --- |
| Pull the brake with both hands. | Brace your feet and haul the handle back. | Athletics. The wheels drag and you feel the load slow behind the horses. | The handle kicks back before you can hold it in place. |
| Lock the brake in place. | Pull the handle back and press the catch into the notch by touch. | Sleight of Hand. The catch holds through the next jolt. | The catch slips past the notch. |
| Try to calm the horses. | Lean forward and give the long, low call Dinah taught you. | Animal Handling. The nearer horse shortens her stride and the other follows. | One ear flicks back. Neither horse slows. |
| Shout for the drivers to keep moving. | Call the middle driver by name. “Tell Kitto to keep going! We can't stop!” | Persuasion. He calls ahead. Kitto keeps rolling well down the straight instead of stopping just past the bend. The second wagon follows, giving Dinah time to bring the pair under control. | Your warning reaches him too late. The gap is already closing. |

**One final roll.** Base DC 15. Subtract 2 for practice and 2 for room. Use 15 / 13 / 13 / 11. Both preparations reduce the DC directly. No hidden weather modifier or penalty for a missed setup. Resolve the chosen skill once. At +5 the four chances on a straight d20 are 55%, 65%, 65% and 75%. Keep the normal player buffs and armed Inspiration. No casting a ten-minute ritual at a gallop.

**Clean stop.** Dinah brings the horses down to a trot, then a walk. Once she's past the end of the rut, she guides them off the road onto firm ground before the bend. The middle driver calls ahead if he hasn't already. The first two wagons pull off on the straight. No damage. All twenty-four casks are sound.

**Hard stop.** Dinah steers onto the grass to miss the wagon ahead. The rear wheel drops into the rut and slams against the far edge. A spoke snaps. The wagon tips hard to one side and the end of a cask splits against the boards. Dinah brings the pair to a stop on the grass before the firm patch. The other wagons pull off on the straight. Nobody is trapped. Wine runs through the floor. The Durnells lose a shop sale and pay for the wheel. The player loses the bonus. No later roll can undo the damage.

**Make the scene safe before the choice.** Check that nobody's hurt. Kitto and the middle driver secure the first two wagons off the road. Kitto ties down the loose corner before coming back. The middle driver stays with both teams. Margot brings the blocks from the middle wagon and helps you secure the rear wheels. Dinah unhitches the chestnuts while Kitto steadies them. Only now can they be walked separately. Keep the road clear. Let the player choose which job to take while the others divide up the work.

- **Stay with Dinah.** Walk one horse beside her while she leads the other. Both put their weight evenly on all four feet. When she admits her hands are shaking, offer to take the leads. “Here. I've got them. Take a minute.”
- **Check the wagon with Kitto.** From beside the wheel, show him the split spoke on a miss. He fetches the spare. On success check the rim and spokes together where the wagon stands.
- **Help Margot count the wine.** Pull back the cover. Show her the split end on a miss. On success check the last cask together. She records either eight sound casks on this wagon or seven and a loss. Dinah hears the count when everyone regroups.

**After the count.** On a loss Dinah asks, “How much is that going to cost us?” Margot studies the broken wheel. “I'll know when we've got the other twenty-three to Hartwell.” There's still time to reach the store.

**Recovery.** Allow 30 minutes total at the down for the water stop and clean inspection, 90 with repairs. On a hard stop the middle driver minds the two steady teams. Dinah stays with the chestnuts. Margot watches the road. You and Kitto roll the casks down the planks, use the jack and blocks and fit the spare. Nobody crawls under a loaded wagon. Dinah hitches up and tests the empty wagon before you reload the seven sound casks. Tie the split barrel and damaged wheel to the middle wagon. On a clean stop she simply hitches up again. Either way she says when she's ready. All five people, six horses and three wagons leave together. Check the wheels again at lunch.

## End · W4–W5 · Hartwell and the road home

### W4 · Benedict's store

From the Downs Road follow the remaining seven miles to Hartwell. Pass the fenced wagon lot and the broad gate in the limestone wall. You can smell pressed olives as Kitto turns into the yard beside the store. A man in spectacles puts a sheet of paper on a barrel. “Benedict Whitcomb. Which of you is Margot Durnell?” She shows him his letter. He knows her name from their correspondence. He has never met you.

Kitto recognises the man opening the other door. “Matthias, this is Margot Durnell. Margot, Matthias Golding. He's the one who managed to find twelve empty barrels for me on a rest day.” Matthias tells you he takes Benedict's wine out to the inns. Margot introduces you by name while both men are there. Give him a handshake or just return the greeting. Nobody announces who owns Barolo Freight Yard.

**Tell the buyer.** Margot asks you to help with the handover. Give Benedict the count, invite Dinah to explain the descent, or help Kitto unload while Margot reports. “Dinah, will you tell them what happened on the hill?” Only on a loss does she show them the split cask. If she has already told the story, the middle driver adds what he saw from his seat. Otherwise Matthias asks how the team handled the descent and both drivers explain. Both men see the teams and the unloading. Neither witnessed the incident.

**Before Benedict signs the receipt.** He checks the casks against his letter with Matthias beside him. On a full load Margot checks off the last eight. On every short route the split barrel is in view and Margot checks the figure herself. “Twenty-three. We lost one on the road. That's ours to cover.” If she gave the initial count, save those words for the receipt and let the unloading show the damage first. Benedict gives her the receipt for the wine he buys. The winter agreement is a separate document.

**One winter agreement.** The wagons arrived at 14:30 or 15:30. Both times meet the deadline. Whitcomb sets aside twenty-two for the inns, buys the rest for the shop, signs the receipt and pays for the sound casks. Margot asks, “And the winter deliveries?” / “I'd like you to take them on. Can we settle the first date while you're here?” They choose it together. He signs her copy before she returns to the drivers.

| Load from W3 | What Whitcomb buys | What happens by the wagons |
| --- | --- | --- |
| **Full** · `full` | 22 for the inns and 2 for the shop. | Ask who wants to come back this winter or let Margot tell the drivers. She offers all three the work. |
| **Damaged** · `short` | 22 for the inns and 1 for the shop. | Thank Dinah for steering clear or stand beside her. “How much are you taking out of my pay for the barrel?” / “Nothing. You kept us from losing two wagons on that hill.” Margot holds up the signed order and offers all three the work. |

**The drivers.** Kitto and the middle driver accept. Dinah asks to keep the chestnuts. Kitto backs her up, citing the stop or how she steered clear of the greys. Margot agrees and Dinah takes the job.

**A professional contact.** Matthias hears the honest account and sees Margot pay each driver in full, including the return. On the damaged run he also heard her reassure Dinah. “Margot, where should I send someone who needs a wagon?” / “Barolo Freight Yard. Ask for me. I handle the bookings.” He writes his address down and offers a reference. Keep ownership private. No mention of a new customer yet.

**Wages and departure.** Margot pays the agreed eight silver out of Cellan's purse. On a full delivery, she adds two more. Show the money changing hands only once.

> **Full delivery**  
> “So, did we make anything?”  
> Margot drops two more silver marks into your hand. “Enough for those. And Dad's got his winter order.”
>
> **Short delivery**  
> “Will there be enough left for the trip home?”
>
> “I put the money for beds and feed aside before we left. You've earned yours.”

Matthias leaves with his first load for the inns. Margot pays for the supper, wagon spaces and bunks at the store. Choose to help Dinah rub down the chestnuts, help the middle driver check the ropes on the damaged wheel or unused spare, or sit with Margot and go over the figures. All five sleep at the store. No forced first tour of Hartwell, free inn key or access to a closed shop.

### W5 · Back in Barolo

Compress the return through familiar views. At Broadmead the keeper opens the gate for the returning company as arranged. Margot pays for the second night. On a clean run Dinah gives the driver ahead plenty of room and takes the pair through at a walk. On a short delivery she asks you to let her handle the stop herself. She stops exactly where she means to. On the fourth day come down the Northwest Road to Barolo.

**Homecoming.** Cellan meets the company inside the working gate by arrangement, even on a day the public yard is shut. He lives at Durnell House above the wine barn. Saul and Ewart greet each other, whichever stayed behind. On a loss, bring the split barrel and damaged wheel back to the barn. Nobody brings sold wine home. Margot gives Saul the regular weekly vineyard run with the greys. Ewart nods his approval. Saul already knows that route. This gives him regular work between Hartwell trips without displacing Ewart, changing III's outcome or hiring him for the player's freight business.

Let the player hand over the receipt, signed winter order and Margot's cost figures and give the result, leave the account to Margot, or help Dinah unhitch. If you go with Dinah, she and the other drivers finish with the teams before you return. Cellan already knows the result when you rejoin him. Never repeat the report. All routes hear his response as he looks over the figures.

> “Have you told the drivers yet?”
>
> “We told them in Hartwell. All three said yes,” Margot says.

**Only after the damaged delivery**, Cellan checks the expenses.

> “Ten copper down on the trip. Did Dinah get her full pay?”
>
> “Of course. She thought I'd charge her for the barrel.”
>
> “She got everyone home. That's worth a barrel.”

**If the player encouraged her at the fence**, Margot stays as Cellan starts to put the papers away.

> “Dad, about that letter. I hope you didn't think I was ungrateful.”
>
> “I was only trying to help.”
>
> “I know. You taught me how to sell wine. I wanted to see if I could do it without anyone putting in a good word for me.”

In either case Cellan slides the signed order back to her. “You'd better keep this one, then.”

**Otherwise**, once the business is settled, Cellan turns to Margot. “Milo's been asking when he's going to see you again.” / “Why don't you invite him over for dinner? It's been ages.” / “I'll write to him tomorrow.” It's a family invitation. Nobody asks Milo to influence the sale or quotes a private conversation the player skipped.

**Return control.** Cellan's hand brings out any mounts you left with him. Margot walks with you to the Vineyard Roads. Choose a friendly goodbye or a warmer one. Only refer to the kiss by the fence if it happened. No automatic second kiss. Return once to `ba_vr_hub` at 16:30 with normal controls, weather and destinations. The walk to the freight yard takes another 15 minutes. Its office will be shut on this itinerary. Leave any balance there for the next working morning. A booked supper still follows its own evening hours. No forced start to VII.

## Reward and size

- **8 Silver Marks guaranteed, 10 for all twenty-four.** Eight silver is 80 copper, or 20 a day for four days with board, roughly twice an ordinary labourer's full day. The [radiant escort](../../web/mygame/caravan-data.js) would pay 42 copper for 56 trouble-free miles at three quarters of a copper a mile. Cellan also wants a trusted hand to work the teams, protect a sale and bring his drivers home. Keep the premium for that responsibility. The extra 20 copper is paid when both shop casks sell.
- **Why a single cask matters.** For a consistent private calculation, propose a 30 copper margin on this trial after normal costs including the guaranteed fee, before the bonus. On success pay 20 more and leave 10. On a miss the lost sale and wheel repair together cost 40, leaving a loss of 10. Use the same loss in Cellan's homecoming line. These are figures for this trial only. No global cask price or new trading rule. The bigger prize for Cellan is the winter business. Never ask the player to subsidise the loss.
- **One completion on returning home in either outcome.** The escort and return are fulfilled. The sale count, repair, trip margin and bonus vary with the stop. No separate credit at Hartwell or for romance. Standard Heroic Inspiration spending, no automatic grant. No Hall standing, training, repeat income, ownership change or roleplay unlock.
- **Size.** Six explicit page breaks on the trip. Use the player's seat, work, conversation and crisis decisions for the other transitions. The optional supper sample after the finish is a preview of V only.

## Systems and content handoff

### The clock

Distances come from [the map](../../web/mygame/overworld-data.js) and `CONVOY_PACE = 30` in [caravan-data.js](../../web/mygame/caravan-data.js). World tiles are `nv → nw → bm → rn1 → ht`. Reverse those four edges on the return. **5 + 10 + 6 + 7 = 28 miles each way.** Fourteen hours rolling each way. Don't divert through Oxworth or the West Downs Road.

| Day | Fixed movement, rest and work | End of the day |
| --- | --- | --- |
| Before day 1 | Accept at the yard on an eligible visit. Reserve one later morning. Rebook with Margot if missed or cancelled. Free play, with no scripted wait. | Remind the player to arrive **at Durnell Yard** by 09:00. From the village allow 10 minutes to the Roads and another 10 to the yard. |
| 1 | Join 08:00–09:00. Final loading, practice and breakfast until 09:40 (40–100 min). A fresh ritual fits inside this block. Take 20 minutes through the Roads and Barolo. Roll out of the village at 10:00. Five miles to the Northwest Road by 12:30. Lunch to 13:00. Ten miles to Broadmead with a 30-minute water stop, arriving 18:30. | Park and tend the teams to 19:15, eat to 20:00. Dice, talk or settle your bedding to 21:00. Sleep 21:00–05:00. |
| 2 | Breakfast, water and hitch up 05:00–07:00. 6 miles to the Downs Road, 07:00–10:00. Water, descent, incident and inspection until 10:30 or 11:30. Last 7 miles take 210 minutes plus a 30-minute lunch and wheel check. | Hartwell 14:30 or 15:30. Unload and settle for 90 minutes, finishing 16:00 or 17:00. Take care of the horses, eat and rest at the store to 21:00. Sleep 21:00–05:00. |
| 3 | Breakfast and harness to 07:00. Seven miles back to the down by 10:30. Water for 30 minutes. Six miles to Broadmead with a 30-minute lunch, arriving 14:30. | Turn the horses out. Show the keeper and the second approach to the gate. Supper and an evening at camp to 21:00. Sleep 21:00–05:00. |
| 4 | Breakfast and harness to 07:00. Ten miles with a 30-minute water stop, reaching the Northwest Road at 12:30. Lunch to 13:00, five miles to Barolo by 15:30. | From the village, 10 minutes to the Roads and 10 to Durnell Yard. Unload equipment, unhitch and settle with Cellan in 30 minutes. Walk 10 minutes out to the Roads. Free play at **16:30**. |

The contained trip crosses three midnights. Elapsed time from **joining the wagons** is **79 h 30 min to 80 h 30 min**. The interval between agreeing and joining is ordinary free play. Day two's recovery uses an hour of the spare time at Hartwell. No extra charge for questions, menus or checking a balance.

### Engine and world

| Area | Proposed work at implementation |
| --- | --- |
| Quest and entry | New `web/mygame/scenes/Langston/barolo/the_winter_run.txt`, `wr_*` labels, `startup_parts/98_the_winter_run.txt` with `ba_wr_*` state. Hook the existing yard menu independently of `dy_talk_done`. Keep older jobs and navigation. Use [the yard scene](../../web/mygame/scenes/Langston/barolo/a_yard_of_our_own.txt) for the actual V states. No save repair or automatic catch-up story. |
| Journal | Proposed `barolo_the_winter_run` in `quest-data.js`. Stage 0 free, 1 agreed (show the booked date relative to today and the 08:00–09:00 window, or ask the player to arrange a new date at Durnell Yard), 2 prepare and ride to Broadmead, 3 help Dinah on the Downs Road, 4 deliver the wine and settle in Hartwell, 5 get the company home, 6 finished. Transition to 2 only at final confirmation. Advance goals only on receiving the instruction. Never preview the runaway, damage, family connection or carrier. |
| State | Use `ba_wr_*` for `heard`, `flirted`, two exhausted offer topics, `agreed_day`, `booked_day`, `load_seen`, `start_day`, `driver`, `seat`, `practice`, `room`, `signal`, `talked`, `encouraged`, `kiss`, `result` (none/full/short, physical load only), `reference`, `paid` and `finished`. No separate contract, regular driver or merchant choice flag. Keep the original agreement day and any `load_seen` exchange across rebookings. Only agreement or explicit rebooking sets a positive `ba_wr_booked_day` from tomorrow onward. Require an exact date match to join. An expired date means rebook, even if the player never saw the journal. A confirmed closure during the window cancels that booking (set `booked_day` to 0). Keep stage 1 until joining. Displaying the journal never books a date. Derive dates from `campaign_day` and the same weekly offsets as the live scene. Track introductions and resolved actions across redraws. Local topics in contained scenes may be temporary. |
| Checks | [`dice_engine roll_skill_check`](../../web/mygame/scenes/dice_engine.txt) with `athletics`, `sleight_of_hand`, `animal_handling`, `perception`, `persuasion` or `survival`. Use `show_stat_hints` with actual DC, normal Guidance and armed Inspiration rules. No combat, terrain board, ally slots, injury roll, arbitrary stat lock or required kit. Preserve a caster's usable skills on every page. |
| Spell | Follow [Brindle's scene](../../web/mygame/scenes/Langston/barolo/last_wagon_home.txt) with `dungeon dg_spell_source "speak_with_animals" "Speak with Animals" 0 "ritual"`, store availability and `dg_ss_tag`, recheck source and `spells_blocked` on selection, then `dg_spell_cast`. On active use “You can still understand her.” No second charge. Distinguish fresh ritual, slot and scroll sources as offered by the helper. If no longer usable, return to the unspent practice menu. Only subtract ten minutes from remaining loading time if ten actually passed. No bonus-only spell buttons. |
| Travel | Keep map position, climate and weather zone current on each edge. Settle on the actual tile on arrival. Use the contained escort pattern from [Wagon Escort](../../web/mygame/scenes/port_valen/radiant/hall_escort.txt), without generating random caravan jobs, tolls, encounters, public shop menus, new road events or Hall credit. Don't mark public district introductions seen merely for passing through. Return `ow_pos = nv`, `current_district = barolo`, `ow_on = false`. Restore normal local controls and exit conditions. |
| Mounts | A passenger seat works for any build. At W1 give Cellan temporary custody of ridden and led mounts under the agreed terms. Return those exact animals at W5. Keep saddlebag gear at the stable unless moved before leaving. Use a quest guard for the personal mount controls and the overnight stabling charge, following the contained trip in Double Watch. Preserve led slots and prior debts. Keep normal calendar updates for other parked animals, camp and roster. Don't set another quest's flags or charge for the Durnells' six horses. |
| Time and weather | Use [calendar](../../web/mygame/scenes/calendar.txt) `advance_time` and `calc_exposure` for outdoor stretches, with actual duration, gear and current climate. Exposure affects fatigue, not road distance. Use `ensure_navigable_weather` only after confirming departure and each new journey morning before outdoor travel, as in [Double Watch](../../web/mygame/scenes/harwick/addercombe/double_watch.txt). This can soften that day's storm, blizzard or sleet for the zone. No weather rewrite on agreement or a missed morning. Keep ordinary rain, fog, snow and heat. Update layers on arrival and waking. Apply no weather disadvantage to indoor talk, practice in the yard or the final roll. |
| Meals and sleep | Offer the company food before leaving, at each halt for lunch, at supper and before each departure. Use the escort's zero-cost `economy buy_tavern_item` food setup, no HP gain. A refusal leaves the normal hunger clock and auto-eating rules intact. Clear/build food notes for road time. Don't silently use personal provisions for a catered meal. Keep road time in travel mode for the food clock. Apply the caravan clock's neglect recalculation and normal death check at each advance. Resolve three eight-hour sleeps through `calendar resolve_sleep` after time advances. Shared, unpaid, no home or paid room benefit. Use appropriate camp protection and exposure at Broadmead, indoor shelter at Hartwell. Normal healing only. |
| Replay | Follow the escort's guarded travel blocks. One time charge per ordinary page. For a compressed return, protect the entire ordered list of legs, food stops, midnight, sleep and wake changes with an outer once-only guard and separate call IDs. Never count on the most recent time ID alone. Keep meal and payment currency locks on separate pages. Don't require clicks to simulate each mile. |
| Pay and level | On W4 use `economy currency_add` for 80 or 100 copper once with `ba_wr_paid` plus the currency page lock. On W5 set `ba_wr_finished`, add `count_finished_the_winter_run` in `character_progression refresh_quests_finished` and call `refresh_level_up_progress`. Rebuild from the finish flag, never a raw increment at handover. No quest or pay for hearing the pitch. |
| World memory | Record introductions, winter agreement and Golding's reference as witnessed. After returning, update the yard greeting to mention winter deliveries. Keep romance private. Leave weekly freight accounting, holdings, trade stock and RP alone. Ordinary settlements accrue. Leave II's history intact. VIII uses the same new Dunmow merchant in every case. |

### What's new and what to reuse

**People.** Checked Dinah Pickford, Saul Newell, Benedict Whitcomb and Matthias Golding against the entries in [`RESERVED`](../../web/mygame/names-data.js), the generator, live scene text, Lorebook and planning prose. No exact matches for their eight names, and no single-letter edits against the reserved list. Reserve all eight parts at implementation and recheck then. Use `met_dinah_pickford`, `met_saul_newell`, `met_benedict_whitcomb` and `met_matthias_golding` at the introductions. The two unnamed workers need no permanent biographies.

**Items.** No additions to [inventory](../../web/mygame/inventory-data.js). The brake, wheel, blocks, house equipment, food, trial order and damaged cask belong to the scene. Don't grant or consume the player's tools, wine, horses or trade stock. The signed order goes home to Cellan. No invented letter in the player's pack.

**Scenery and sound.** All eight day/night pairs are registered in [`scenery-data.js`](../../web/mygame/scenery-data.js). The planned quest scene defaults to Durnell Yard. Use `scenery_subplace` for each move, including the return journey. Clear it on exit. [Ambience](../../web/mygame/ambience.js) follows the selected view.

| Where | Art and ambience |
| --- | --- |
| Durnell Yard and Vineyard Roads | Existing `barolo_durnell_yard` and `barolo_vineyard_roads`. Preserve their village and open road sound. No Merriden yard view here. |
| Northwest Road and Broadmead | Existing `western_vale_road` and `broadmead`. Use the meadow arrival only when the village is in view. |
| Camp by the field gate | Reuse `generic_village_pasture` for the gate, shelter, fence conversation and both nights. The stream is on the left and the gate and shelter are on the right. Keep Broadmead's water and village sounds here. |
| Downs Road | Use `downs_road_bend` for the descent, both stops and recovery. The stone wall is on the left. The worn grass edge on the right ends before the firm pull-off. The straight is visible beyond the bend. Use open road sound with a light breeze. The ordinary map tile keeps its existing view. |
| Hartwell | Use `hartwell` on arrival, then `hartwell_wine_store` in Whitcomb's private court. He can set the papers on the upright cask to the left. The balance hangs under cover on the right. The doors stand open for delivery and close by night. Keep the quieter town sounds in the court. Cut to morning without a separate bunk room view. |

## Step 2 self-audit

### Sources and sequel flags

Reviewed the live scenes for [Durnell Yard](../../web/mygame/scenes/Langston/barolo/durnell_yard.txt), [III](../../web/mygame/scenes/Langston/barolo/last_wagon_home.txt), [IV](../../web/mygame/scenes/Langston/barolo/a_wedding_in_barolo.txt) and [V](../../web/mygame/scenes/Langston/barolo/a_yard_of_our_own.txt). The preceding quest has one sale ending with optional visits. Keep its personal outcomes independent.

| Earlier fact or flag | Who learned it and how VI uses it |
| --- | --- |
| `ba_dy_asked_yard` | The player asked about future work and heard Margot mention riding past Broadmead. Permits the callback only. She never claimed a confirmed order or a specific date. Otherwise start with Margot asking about Hartwell. |
| `ba_lw_ending` = `driving` or `teaching` | In III a clean rescue leads to driving. A longer extraction or the news after a refusal leads to teaching. Ewart and Margot agreed his role. In VI show who's taking the wagon before the player can refer to it. No need to read `ba_lw_finished` or thank anyone for the rescue. |
| `met_ewart_renshaw` | Set at the quarry in III or by going over to meet him at the wedding in IV. A wave alone after a declined rescue leaves the introduction outstanding. Check before naming him in narration. Set on the new introduction. |
| IV, both `ba_aw_favour` outcomes | Both `together` and `apart` give Kitto and Margot the player's face and name. The earlier wedding introduces Edlyn and Aldwin. No need to read seating, the reason you attended or how long you stayed. The wedding kiss `ba_aw_kiss` permits “again” even if V never reached a kiss. |
| V, offered or agreed but unsigned | Stages 0–4 include walking away, needing money and leaving the terms open. No purchase, no VI. Cellan sees the player and hears their name in the wine yard on the accepted route, including the earlier Hobart route. Aldwin knows the player from IV. Clarice and Lambert meet them through the wedding work and discuss their loads in V. |
| V, `ba_yo_owned` and `ba_yo_open_day` | Signing with Hobart, Aldwin and Margot present sets ownership, stage 5 and opening day seven days after purchase. All three see the player signing. Neither the Hartwell merchant nor his carrier attends. Only ownership and the date gate VI. No assumption that any Hartwell resident knows who bought the yard. |
| V, unopened to the player or welcomed | `ba_yo_open_seen` can be true from a closed visit alone. `ba_yo_welcomed` records a tour. The freight driver may have met you on a loading visit. Neither flag is read. Margot explains cover without claiming you attended opening day. The freight driver handles the standing work. No third key or office appointment. |
| V, `ba_yo_evening` | `none` before an offer, `pending` for a deferred answer, `booked` for an open evening, `accepted` only while inside the contained supper, `closed` after declining or leaving. Read only `booked` for the reminder. A closed evening alone says nothing about affection. |
| V, optional private endings | Read `ba_aw_kiss`, `ba_yo_kiss` **or** `ba_yo_intimate` for any earlier kiss. In [V's hand-holding branch](../../web/mygame/scenes/Langston/barolo/a_yard_of_our_own.txt#L1990) the player can skip the supper kiss and later kiss her in [her rooms](../../web/mygame/scenes/Langston/barolo/a_yard_of_our_own.txt#L2127). The latter sets only the intimacy flag of those three. A bath, room visit or overnight stay alone proves nothing. Recheck at camp if V progressed after accepting VI. No public callback or continuing invitation. | If supper follows VI, [yo_interest](../../web/mygame/scenes/Langston/barolo/a_yard_of_our_own.txt#L1940) uses `ba_wr_kiss` first for the Broadmead callback, otherwise the existing wedding lines as applicable. Use `ba_wr_kiss` or `ba_aw_kiss` for “again” on both button and spoken line. Keep all V choices and consent checks. The draft samples just this exchange after completion for a still-booked supper.
| Later use | VII needs only `ba_wr_finished`. In [VIII](../Random%20Quest%20Ideas.md#an-offer-from-dunmow) one new Dunmow merchant writes on Golding's recommendation regardless of II's spring wine sale. Saul has regular vineyard work in both histories. |

**Opening evidence.** Kitto trained the horses and Dinah drove them. Margot assigned the teams. She and Cellan set the wages and have standing arrangements for food and beds. Margot distinguishes the growers' buyer from Whitcomb. Whitcomb's letter separates the inns from the shop. Margot explains the deadline and the bonus. Margot knows about the samples from Cellan and the reply. On a return, recap only the terms. Only a booked departure shows the smaller wagons and explains why each carries eight. Cellan identifies his cousin and offers to send his letter before anyone can ask about Milo. Margot sees her father put away the paper and leave. Only at the fence does she say how she took it.

### Who knows what, shared scenes and staging

| Join | Difference that must survive the join |
| --- | --- |
| W0, first visit versus returning | The first exchange happens by the pegs. Later Dinah has her team. Don't make Kitto argue twice or reintroduce Dinah. If today's middle driver wasn't present for the pitch, introduce him when he arrives. |
| W0, prior work conversation versus none | Only the former gets “Remember…”. Both see the evidence for the inn minimum, shop extras, deadline, pay and time away. |
| W0 to W1, booked date or rebooking | Leave all mounts, the tour, supper and player time under normal control until departure. On re-entry recheck availability, current affection, booked supper and mounts. A missed or cancelled date requires a conversation with Margot before a later departure. Never stage a waiting crew on an unbooked day. |
| W1, known versus unknown Ewart | Only an actual meeting earns a greeting by name. Saul's introduction happens in both cases. |
| W1, driver versus teacher | The man who stays behind returns the unused tools to the barn. Of these two, only the one driving the greys speaks on the road. Neither route turns the unnamed driver of the player's freight wagon into Saul. |
| W1, practice result | The player and Dinah share the demonstration. A spell answer belongs to the caster until repeated. A plain attempt or a pass still establishes the lever, catch and call. |
| W2, seat | You arrive beside the chosen driver. Climb down before guiding the wagons. Kitto is inside the field. Margot is with Kitto until she gets down to help on a miss. Only mention the seat you used over supper. |
| W2, parking | On success one named method worked. On failure Margot stood outside and guided the wagons. All three wagons are inside, the keeper takes watch and the teams are unharnessed before supper. |
| W2, game versus time alone versus turning in | Three drivers and their game stay under cover. Only show or discuss what the player actually heard. No report of Margot's worry to anyone else. All sleep in the same camp. |
| W3, seat and signal | You ride beside Dinah. Only the successful warning or spacing method buys time on the descent. Everyone takes the same road. At lunch on day one everyone saw Kitto demonstrate slow and stop. Show the bend, rut, firm pull-off, straight, flapping cover and closed fist before the horses bolt. |
| W3, four actions | Only mention the chosen effort. On a clean stop the third wagon pulls clear beyond the rut. On a miss it crosses the rut onto grass. Halt all three, secure the rear wagon and unhitch its team before either animal is led away. |
| W3, condition and help | A clean wagon still has eight casks and a spare aboard the middle one. A damaged wagon carries seven, the spare is fitted and the middle wagon carries the two damaged objects. All five people and six team horses leave together. |
| W4, handover | Kitto introduces Matthias. Benedict identifies himself, checks the letter and witnesses the count. Both hear the drivers' account. On every loss Matthias hears Margot accept the cost before Benedict signs the receipt. He sees the order signed and watches her pay the drivers before offering a reference. Kitto's introduction makes no claim about the player's ownership. |
| W5, return | The keeper knows the expected return day from the first night. Cellan hears the result from you or Margot. If you helped Dinah, join them after the report. Only the encouragement branch recalls her wish to explain herself to Cellan. Otherwise the family dinner invitation stands on its own after either result. Recover the player's mounts and point to a later working morning for freight collection. |

### Time, weather, offers and review checks

- Test a day early, the first eligible afternoon and a long absence. Opening day +7 is a freight morning. Check agreement, departure refused on the same day, a missed or deliberately deferred morning, bad weather and rest days. At the yard test 07:59, 08:00, 09:00 and 09:01 after both walks. Use relative dates. Never infer the weather on a future day. An early visit keeps the booking. Miss the date, return weeks late, run an errand past nine, defer or encounter a closure. Check that the job stays open, no crew waits the next morning and only a fresh agreement with Margot books a later date.
- Eligible departures have freight offsets 1, 2, 3, 4 or 6. Three midnights later the offsets are respectively 4, 5, 6, 0 or 2. None has the special 17:00 closing on offset 3. [The freight office](../../web/mygame/scenes/Langston/barolo/a_yard_of_our_own.txt#L2293) therefore closes by 16:00. A 16:30 return to the Roads means arrival there at 16:45. No promise of immediate collection or free withdrawal.
- Verify rain, fog, early darkness, snow, a change of season and severe weather on each travel morning. Use place, sky, activity and optional observation in that order where outdoors. No fixed sunset, daytime market after dark or evening crowds in an empty field. No combat or casting during the emergency. Ordinary exposure and neglect still apply.
- Agreement opens the journal. Only departure starts the trip. The player can leave before joining. Never treat a family discussion as permission to send a letter. Keep one-time questions available in either order, with the option to move on. Let the player decline meals and choose the degree of affection. Show each selected action or line before another person reacts. Keep buttons under 110 visible characters with the longest enabled hint.
- Test both III outcomes, a declined job with and without a wedding meeting, both IV seating outcomes, V without a visit, a closed office visit, deferred supper, booked supper, friends, a prior kiss and the hand-holding route into intimacy without either earlier kiss flag. Try completing V's supper between agreement and departure. Revisit V after VI, including a first kiss in VI. If V is played later, make its wedding-only kiss wording recognise the newer kiss and suppress any stale “since the wedding” claim. Don't rewrite the wedding or V's historical flags.
- Exercise both seats, all practice methods including skipping, all parking methods, the four DC combinations and both outcomes of every final action. Test active, fresh, unavailable and blocked magic. Replay each roll, timed block, spell, meal, sleep, pay and completion page from the dossier. Verify 56 miles, three nights, one correct purse change, one quest credit after repeated rebuilds, unchanged freight economics, and no lingering travel lock.
- Check the journal, Lorebook, mount handling, food notes, normal district introductions and day/night art in both directions. A first-time visitor to Broadmead or Hartwell should still be able to discover their public places. Keep the regular *Wagon Escort* job, *The Mare on the Down* and *The Last Wagon Home* distinct. Here the danger is the risk of a rear-end collision and a commercial loss. There is no hunt for a stray or second quarry extraction.

**Rule checks.** The invitation follows the player's question. Recall Margot's earlier winter work without tying it to the same year. Practice and spacing help even if the final approach differs. Resolve the emergency on one roll. Repairing the wagon gets everyone home but can't recover a broken cask or the bonus. The family conversation and friendship never determine the player's pay. Confirm the same signed agreement, all three winter jobs, Saul's local run, the reference and one completion on either load. Test the old work topic before and after hearing the pitch, including deferral. Test later supper with the wedding kiss, the fence kiss, both and neither.

**Review gate.** [Board](../boards/the_winter_run.json) and [playable draft](../drafts/the_winter_run.md) ready for playtest. The yard and supper changes above are implementation notes only.
