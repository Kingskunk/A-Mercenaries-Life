# A Yard of Our Own · Playable draft

[Play from the beginning](/draft#file=drafts/a_yard_of_our_own.md) · [Story board](/boards#a_yard_of_our_own/entry) · [Outline](../quests/a_yard_of_our_own.md)

## Playing Barolo V

Start on a working morning at least seven campaign days after `ba_aw_visit_day`, with `ba_aw_left`, `ba_aw_knows_yard` and `ba_aw_favour` either `together` or `apart`. The preview starts with Cellan's route in *A False Mark*. Choose Hobart's route on the first page to change that history. A visit to the shut gate or the optional follow-up at Durnell Yard counts as meeting Cellan. Going straight to Hobart and skipping both leaves `met_cellan_durnell` clear. In game read the saved flag before the introduction and leave `ba_fm_durnell_after` alone. The preview remembers the warm goodbye as `wedding_date` for supper. In game use `ba_aw_moment = "warm"` directly. For earlier history, tick `ba_aw_asked_yard` for the roof, set `ba_aw_supper` to `growers` for the stool. The Hobart options include the caught lie and the escaped thief. Pick Pass or Miss for each roll. `has_tool_kit` gives +1 on the rim inspection only.

The menu at each stop samples normal travel and passing time. Each accepted walk runs straight through to the next scene. Allow 10 minutes between Durnell Yard and the Vineyard Roads, 15 each way along Aldwin's lane and 50 on site. The 90 or 80 minutes quoted for the visit include the return to the Roads. Returning later means you went about your business. In game use the existing walks, weather, daylight, `ba_dy_hours`, `ba_hours` and `ba_hall_hours` on arrival. Start the enquiry by 15:59, leave for the inspection by 15:30, start the market by 15:00 and leave 25 minutes before the wine yard closes. Defer exposed work in dangerous weather and offer a safe return without repeating a check. Use the morning appointment only on a working day. Use `calendar` for waits, `resolve_sleep` for eight hours at the house and normal meal and wash effects once when chosen. The preview uses lamplight from 19:00 into the early morning. The game blends both pictures at dawn and dusk. No waiting, spending or rewards carry into a save.

`freight_season` defaults to spring. Enter `summer`, `autumn` or `winter` for the oil order. Use `Holdings.seasonOf` at each dispatch in game. The example statements assume an unchanged season for the weeks shown. The purse, visits and collection are preview cases for the live coin total, calendar and holdings ledger. The ending exclusions cover remembered conversations, local actions and settled choices.

```play
let name = Rowan
let known_names = Barolo, Margot, Durnell, Kitto, Edlyn, Aldwin, Merriden, Clarice, Lambert, Godfrey, Ewart, Hartwell
let stand_ins = freight_season
let ending_ignores = ba_aw_moment, ba_aw_kiss, ba_yo_spare, ba_yo_shared, ba_yo_dividers, ba_yo_meal, ba_yo_kiss, ba_yo_rooms, ba_yo_bath, ba_yo_intimate, ba_yo_overnight, ba_yo_evening, ba_yo_welcomed, met_cellan_durnell, ba_know_head, ba_hl_head_opened, ba_lw_meal, ba_lw_declined, ba_sc_ending, collected, drank_wine, helped_gate, late_sale, late_supper, said_yes, had_supper, deferred_supper, paid_week, wedding_date

# start
bg barolo_vineyard_roads day
[b]◈ THE VINEYARD ROADS[/b]

[b]A Yard of Our Own · Part V[/b]

set met_cellan_durnell
*(Margot introduced you to Cellan in A False Mark. How did you get to the wedding?)*

- You helped Ewart and ate with the Durnells. Margot invited you. -> kitchen
- You helped Ewart and left without eating. Margot invited you. -> wedding
- You declined the job and heard the news. Kitto invited you and Edlyn asked you to stay. -> kitto
- Choose a different history for A False Mark. You worked for Hobart instead. -> hobart_history

# hobart_history
set ba_hl_head_opened
set ba_know_head
*(You worked for Hobart. Count the shut gate or a later conversation at Durnell Yard as meeting Cellan.)*

- Margot caught the lie. You spoke to Cellan at the gate or later. -> caught_met
- Margot caught the lie. You went straight to the Hall and never met Cellan. -> caught_new
- The thief escaped. You spoke to Cellan at the gate or later. -> escaped_met
- The thief escaped. You went straight to the Hall and never met Cellan. -> escaped_new

# caught_new
unset met_cellan_durnell
-> caught_met

# caught_met
set ba_sc_ending = bribed_caught
-> rescue

# escaped_new
unset met_cellan_durnell
-> escaped_met

# escaped_met
set ba_sc_ending = escaped
-> rescue

# rescue
*(How did you get to the wedding?)*

- You helped Ewart and ate with the Durnells. Margot invited you. -> kitchen
- You helped Ewart and left without eating. Margot invited you. -> wedding
- You declined the job and heard the news. Kitto invited you and Edlyn asked you to stay. -> kitto

# kitchen
set ba_lw_meal
-> wedding

# kitto
set ba_lw_declined
-> wedding

# wedding
*(You helped the families with the seating at the wedding. Where did you leave things with Margot?)*

- You left before the vows. -> early
- You stayed for the wedding and spent time together at the feast. -> company
- You parted as friends, joking about Edlyn's breakfast. -> joke
- You talked about a date and she took your hand when you said goodnight. -> warm
- You kissed her. -> kissed

# early
set ba_aw_moment = none
-> entry

# company
set ba_aw_moment = company
-> entry

# joke
set ba_aw_moment = friends
-> entry

# warm
set ba_aw_moment = warm
set wedding_date
-> entry

# kissed
set ba_aw_moment = kiss
set ba_aw_kiss
-> entry

# entry
You take the road between the vines. Ten minutes later you're at the gate of Durnell Yard.

-> letter

# letter
bg barolo_durnell_yard day
[b]◈ DURNELL YARD[/b]

A woman with a thick auburn braid stands with Margot by the wine barn. You recognise Clarice from the wedding. She's folding a letter along a crease that's already worn white.

"He's buying all six. Now I've got to get them to Hartwell. Does your dad still know anyone who goes that way?"

"What about Lambert?" Margot asks. "He's got four casks going up there. Would you share a wagon with him?"

"Gladly. Tell him I want my own receipt, though."

Clarice tucks the letter away and gives you a wave on her way out.
set ba_yo_seen

- Ask Margot why Clarice needs a wagon. [10 min] -> ask
- Leave them to sort it out. -> pass

# pass
You wave back and let Margot get on with her work.

*(You can ask about Clarice on another visit. Nothing's been booked.)*

=== Come back to the wine barn and ask about the six casks. [10 min] -> again

# again
"Did Clarice ever get those six casks to Hartwell?"

"She did. Found a man with room on his wagon. Her buyer wants another six and Lambert's got four for him too."

-> wagons

# ask
You walk over to Margot and point to the three wagons in front of the barn.

-> wagons

# wagons
"Couldn't she hire one of yours?"

"Dad stopped taking other people's loads years ago. We buy the wine and sell it ourselves. Clarice has already sold hers."

"Six from Clarice and four from Lambert. That's ten."

"Two more up the hill." Margot looks over at the wagons. "That's a full load."

? ba_aw_moment = friends: You glance towards the house. "Did Edlyn ever get that breakfast?"

? ba_aw_moment = friends: "She brought me mine. I slept through the knocking."

? ba_aw_moment = warm: Margot lowers her voice. "Still fancy an evening out together sometime?"

- if ba_aw_kiss: Catch her eye when the men go into the barn. -> history
- if ba_aw_moment = warm: Tell her you'd like that. -> date
- Ask who could take all twelve. -> cellan
- Ask how her father used to price a trip. -> cost

# history
You catch Margot's eye as the last man goes inside. She comes a little closer.

"Are you staying in Barolo for a while?"

- Tell her you're glad to have some time with her. -> glad
- Tell her you have business to see to. -> busy

# glad
"Long enough to spend some time with you, I hope."

"Good." She slips her hand into yours for a moment. "I'd like that."

-> cellan

# busy
"I've got some business to see to first."

"All right. I'll let you get on with it."

"Actually, there's something I'd like to know before I go."

-> cellan

# date
set said_yes
"I was hoping you'd ask. I'd like that."

"Then we'll have to find an evening when we're both free."

-> cellan

# cellan
? ba_aw_moment = warm and not said_yes: "Let's get this wine moving first. Do you know anyone who'd take all twelve?"

? ba_aw_moment != warm or said_yes: "A full wagon ought to be worth someone's while. Who could take all twelve?"

-> father

# cost
? ba_aw_moment = warm: "Let's come back to that."

"Twelve casks ought to make the trip worth it. How did your dad work out what to charge?"

-> father

# father
"Let's ask him. Dad?"

? not met_cellan_durnell: A broad man with a short grey beard turns at her call. Margot waves him over. "Dad, this is ${name}. Remember the trouble at the bridge?"

? not met_cellan_durnell: "I do. I owe you my thanks." He offers you his hand. "Cellan Durnell."

? met_cellan_durnell: Cellan brushes the straw off his sleeves and comes over. "Good to see you, ${name}. What can I do for you?"
set met_cellan_durnell

"We need someone to take twelve casks to Hartwell," Margot says. "Any ideas?"

"I'd have sent you to Aldwin Merriden if he were still working. He used to do that run every week."

"And what would you have charged for it?" you ask.

"Depends. What's coming back?"

"Nothing yet."

"Then I'd have charged for both ways. Horses still eat on the way home, and the driver likes to get paid." He glances at you. "Aldwin used to have a load waiting for him before he even left Barolo."

Someone calls out a price from inside the barn. Cellan turns. "That's for the red! Give me a minute, I'll come and show you."

He heads back to the wine.

- Ask if Aldwin ever sold the yard. -> slate
- Ask if Margot has already spoken to Aldwin. -> visit_question

# slate
"Did Aldwin ever sell the yard?"

"No. I've been out to see him twice."

-> figures

# visit_question
"You've talked to Aldwin about this already, haven't you?"

"Twice. He's still looking for a buyer."

-> figures

# figures
Margot pulls a slate out from under a stack of orders. On the back, under a list of names, she's added up a column of figures. The total comes to fifty gold.

"Thirty for the yard, including his last wagon. Five to put the buildings right, two for the wheelwright. Eight for a pair of horses and the harness."

"I make that forty-five. Where's the other five going?"

"Feed, wages, all the things we have to pay for before anyone pays us."

"We?"

She runs a finger along the edge of the slate. "I can find the work. I think I can make a living at it one day. But I don't have fifty gold, and I've been standing here trying to think of a way to ask if you do."

- Suggest you go and look at the place together. [90 min] -> now
- Arrange to meet her at the turnoff another morning. -> meet
- Take some time to think about it. -> later

# later
"Let me think about it."

"Of course." She turns the slate over. "You know where to find me."

=== Ask Margot about buying the yard on a later visit. -> revisit

# revisit
"Does fifty gold still get us a yard and a wagon?"

"And two horses. I've checked."

- Ask her to show you the yard now. [90 min] -> now
- Arrange to meet on the Vineyard Roads. -> meet

# now
set ba_yo_stage = 1
"Why don't we go and have a look together? I'd like to see what I'd be buying."

Margot hands the slate to one of the men at the barn and asks him to take over for her.

-> bend

# bend
At the bend in the Vineyard Roads, Margot takes a narrow lane between the vines. You follow it all the way to Aldwin's yard.

-> bell

# meet
set ba_yo_stage = 1
"Could you meet me at the turnoff another morning? I'd like to see the place."

"Of course. Take the road past our gate. I'll meet you where the lane goes off between the vines."

=== Meet Margot on the Vineyard Roads and visit the yard. [80 min including return] -> turn

# turn
Margot waves to you from the mouth of the lane. "I've got someone covering for me at the barn. Shall we?"

You walk up the lane together to Aldwin's yard.

-> bell

# bell
bg barolo_merriden_yard_old day
[b]◈ MERRIDEN'S FREIGHT YARD[/b]

The gate stands open. A small brass bell hangs from an iron bracket beside it. You give it a ring.

Aldwin opens the house door, drying his hands on a cloth. "Come in. Mind the step."

Your toe catches the edge of it.

"Found it, thanks."

=== Follow Aldwin through the kitchen. -> tour

# tour
bg barolo_merriden_dining_room day
[b]◈ THE DRIVERS' DINING ROOM[/b]

Aldwin takes you through his kitchen into a long room with a fire going at one end. You recognise the benches from the wedding.

"Drivers used to eat here. They slept upstairs." He opens a door at the far end. Beyond it you can make out a desk and a boarded door. "That's the office. Used to open straight onto the yard."

"How do people get in?"

"Through my kitchen. I was having a bath in there once when a fellow walked in to ask for work."

- Ask him to show you the rest of the yard. -> outside
- Ask what happened to the office door. -> office_door

# office_door
"What happened to the door out to the yard?"

"Bottom hinge pulled out. I had no more work coming in, so I put the boards up."

-> yard_tour

# outside
"Can we see the stable and the warehouse?"

"Come on out. You can see both from here."

-> yard_tour

# yard_tour
bg barolo_merriden_yard_old day
[b]◈ MERRIDEN'S FREIGHT YARD[/b]

He leads you back outside. The straw in the stable is dry. In the warehouse, a strip of sunlight falls across the floor.

? ba_aw_asked_yard: "You mentioned the roof at the wedding." You look up through the gap. "How much has to come off?"

? not ba_aw_asked_yard: "Have a look up there," Aldwin says. You can see sky between two rafters. "How much needs replacing?" you ask.

"The whole lot," Aldwin says. "Even that beam's starting to rot. Margot's had a man out to price the work."

-> brake

# brake
Under the shed stands an empty wagon. A wedge of wood holds one wheel in place. A long lever runs back to the brake.

"Mind if we try it?"

"Go ahead. Last time I took her out she pulled to one side. I want a wheelwright to look her over before anyone puts a load on her."

Margot crouches beside the wheel. "I hope two gold's enough."

*(Choose one way to check the brake. 20 min.)*

- Move the wagon a few feet with Margot. [Athletics DC 11] -> pass: move_hit | miss: drawbar
- if has_tool_kit: Compare the rims with your Repair Kit. [Investigation DC 11, +1] -> pass: rim_hit | miss: rim
- if not has_tool_kit: Compare the wear on the rims. [Investigation DC 11] -> pass: rim_hit | miss: rim
- Get Aldwin to talk you through that last trip. [Persuasion DC 11] -> pass: drag_hit | miss: drag

# move_hit
set ba_yo_spare
-> drawbar

# drawbar
You and Margot take hold of the long shaft at the front, one on either side. Once you're ready, Aldwin pulls the wedge clear. You ease the wagon onto the level stones.

? ba_yo_spare: At the first scrape you both stop. "There. The brake's still rubbing on the left."

? not ba_yo_spare: You stop after a few feet. The wagon rolls straight. "Hear anything?" Margot shakes her head.

Aldwin puts the wedge back.

-> diagnosis

# rim_hit
set ba_yo_spare
-> rim

# rim
"Would you work the lever for me?"

You stand clear of the wheels and watch the brake come down against each rim.
? has_tool_kit: You take a straight edge from your Repair Kit to compare the two fittings, then put it away.

? ba_yo_spare: "Look at the left one. It's bent in towards the rim." You show him the bright strip where the wood's been rubbing.

? not ba_yo_spare: Both rims show wear. After a second look you're still no closer to telling him which side pulled.

-> diagnosis

# drag_hit
set ba_yo_spare
-> drag

# drag
"Think back to that last run. Where were you when you first felt it?"

"Coming down the hill with a load of flour."

"And when you put the brake on, which way did you have to steer?"

? ba_yo_spare: Aldwin holds his hands out as though he's got the reins. "To the right. It was pulling left." The two of you find a deep groove on the left rim.

? not ba_yo_spare: Aldwin holds his hands out as though he's got the reins. After a moment he drops them. "I'd be guessing."

-> diagnosis

# diagnosis
? ba_yo_spare: Aldwin bends down for a closer look. "It's the iron that holds the brake block. I've got one of those."

? not ba_yo_spare: "Best leave that to the wheelwright," you say.

- Ask Aldwin what the repair will cost. -> repair
- Ask Margot how soon she'd need the wagon. -> timing

# repair
"Will two gold still cover the work, Aldwin?"

"It'll cover the whole job, even if he has to come out twice." He turns to Margot. "When do you need it?"

"A week from the day we buy it."

"He can do that."

-> repair_result

# timing
"How soon would you need it, Margot?"

"Ready to go in a week, if we buy it. Can he manage that?"

"Yes," Aldwin says. "Two gold covers a second visit if he needs one."

-> repair_result

# repair_result
? ba_yo_spare: Aldwin brings out a piece of iron from a box under the bench and holds it alongside the bent fitting. The holes line up.

? ba_yo_spare: "He can fit that while he's here. You'll have time to try her out before you go to Hartwell."

? not ba_yo_spare: "He'll have to check both sides and come back with the right part. Give him the full week."

-> spare

# spare
Aldwin unfolds a note and hands it to Margot. "The miller offered me eight copper to bring a load of flour into Barolo," he says. "Said he'd give the work to whoever took the yard."

? ba_yo_spare: "If she passes inspection early, we can try the local stops before we leave," Margot says. "That frees up a day for the miller when we get back from Hartwell."

-> overhaul

# overhaul
? not ba_yo_spare: "I'd better keep that day free for collections when we get back," Margot says. "The miller will have to find someone else this time."

-> door

# door
On the way back to the house you pass the kitchen window. From here you can see right down into the sink.

- Show them where a customer would go looking for Margot. -> knock
- Ask Aldwin what he'd like to keep. -> keep

# knock
You walk up to the kitchen door and knock. "I've got six casks for Hartwell. Is Margot in?"

Aldwin laughs. "That's exactly what I'm afraid of."

-> right

# keep
"If I buy the yard, what do you want to keep for yourself?"

"My home. And I'd like that door to be mine to answer when I feel like it."

-> right

# right
"We'll get that office door open again," Margot says. "Anyone with business here can go straight in from the yard."

Aldwin takes a folded sheet from his pocket. He's drawn the house and the garden, with a line out to the road and another to the well.

"I want these written into the sale. I live here for the rest of my life, I keep my garden and I can get to the well and the road whenever I like."

"Agreed. Would you mind if Margot came to you for advice while she gets started?"

"After breakfast. Give it ninety days and she'll know more about the place than I do." He hands her the paper. "I won't be getting up to see a wagon off."

"Fair enough," she says. "I'll do that myself."

-> papers

# papers
set ba_yo_stage = 2
"Take your time deciding," Aldwin tells you at the gate. "You know where I live."

-> market_walk

# market_walk
When you reach the Vineyard Roads, Margot folds Aldwin's sketch and puts it away.

"Have you got an hour to spare? I'd like you to meet the growers at the market."

- Go into Barolo and meet the growers at the market. [15 min walk, 1 hour there] -> orders
- Come back to Barolo Market when you have an hour to spare. -> market_later

# market_later
You agree to meet under the awning by the oil stall on a working morning.

=== Join Margot at the market. [1 hour] -> orders

# orders
bg barolo_market day
[b]◈ BAROLO MARKET[/b]

You find Clarice and Lambert under a striped awning. Margot has a letter spread out between two jars of oil.

"The buyer in Hartwell wants twelve casks every week," she says. "He's agreed to take wine from anyone on this list."

You skim the offer. Twenty-three copper a cask for the grower. Another six to whoever delivers it.

Clarice slides a note out from under the letter.

"Six from me, four from Lambert. The man up the hill says he'll bring the other two down to the yard himself. We can take turns after that."

"I don't want you holding wine back while I make up my mind."

"Don't worry, we won't," Lambert says. "You'll have to ask us again when you're ready."

-> sour

# sour
"One thing I want clear," Clarice says. "What happens when he pays for ten and tells me the other two were sour?"

"Which two?"

"Exactly."

"I'd put your mark on all six," you say. "The driver gives you a receipt when he takes them. The buyer checks the marks and plugs at his end and pays each of you separately."

"If my wine's sour, he can take it up with me," she says. "What if a cask falls off the wagon?"

"Then we pay for it," Margot says. "That's our responsibility."

Lambert points down the lower lane. "You'll never get a wagon round that bend. I can bring mine to the turning in a cart, but I'll need a hand moving them across."

? ba_aw_supper = growers and ba_aw_moment != none: "I could bring Mother's stool," he adds. "I'll want somewhere to sit if you keep me waiting."

- Show Clarice what she'd get if they shared the wagon. [Persuasion DC 12] -> pass: price_hit | miss: price
- Work out where Lambert's cart fits into the morning. [Investigation DC 11] -> pass: times_hit | miss: times
- Show them how to move the casks straight across. [Athletics DC 11] -> pass: barrel_hit | miss: barrel

# price_hit
set ba_yo_shared
-> price

# price
"Your six come to a hundred and thirty-eight copper, Clarice. All yours. He pays us another thirty-six for the trip. He could send all four of Lambert's back and you'd still get every copper."

"Good." She turns to Lambert. "How early would you need me?"

? not ba_yo_shared: He tells her. She winces. "I'll still be loading mine."

-> collection

# times_hit
set ba_yo_shared
-> times

# times
You write down when each lot will be ready. The two from uphill will be at the yard first.

? ba_yo_shared: "Pick up Clarice's six next. That leaves four spaces at the back when we get to Lambert. Can you both make the turning by eight?"

? not ba_yo_shared: "What if we call on Lambert first and come back for Clarice's six?"

? not ba_yo_shared: "You'd have to pass my place twice," Clarice says. "And he'd still be there on his own."

-> collection

# barrel_hit
set ba_yo_shared
-> barrel

# barrel
There's an empty cask on its side by the stall. You ask the woman behind the jars if you can borrow it. She nods.

"If the cart pulls up alongside the wagon, we'd have about this much room to work."

? ba_yo_shared: You turn the cask on its rim, guide it through the gap between the stalls and roll it back. "One of you on the cart, the driver on the wagon. No lifting it off the ground."

? not ba_yo_shared: You have to stop halfway to keep the cask from knocking into the stall. "We'd need someone on this side too."

You put the cask back where you found it.

-> collection

# collection
? ba_yo_shared: The two growers compare times. Lambert draws a cross in the dust with his heel. "Here, then. Lower lane, eight o'clock."

? not ba_yo_shared: Lambert scratches his head. "I can manage the regular run once I've got my cart back. First time out I'm borrowing one. It has to be back before eight."

- Ask Margot what that leaves you with. -> short
- Check the cost of the run yourself. -> add

# short
"How much do we make on that, Margot?"

-> shared

# add
"Let me see what it's going to cost us."

You take the slate Margot hands you.

-> shared

# shared
? ba_yo_shared: "They'll meet us at eight from the first trip," Margot says. "We can do it with just the driver."

-> help

# help
? not ba_yo_shared: Margot steps over to a group of men unloading a cart and comes back with a price. "Six copper for an extra pair of hands on the first collection. Whoever brings those four down, we'll have help if we open."

-> sums

# sums
Margot shows you the cost of an ordinary week. Forty-eight copper for the driver, fourteen for feed, eight for nights on the road. Another ten for upkeep and dues.

"Eighty," you say. "And at six a cask we get seventy-two."

"That's right."

"Congratulations. We've found a way to lose eight copper a week."

"That's why I asked you to meet me here." She taps one of the jars. "Want to know where these come from?"

- Guess Hartwell. -> guess
- Ask her to introduce you to the woman at the stall. -> introduce

# guess
"Please tell me there's an olive press in Hartwell."

"There's a very good one," says the woman behind the jars.

-> jars

# introduce
"I'd like to meet the woman who buys them."

Margot waves the woman behind the jars over.

-> jars

# jars
The woman has short dark curls and a spot of oil on one cuff. Margot introduces you.

"We're looking at buying Aldwin's yard," you tell her. "Would you have work for us on the way back?"

"Every week. I buy my oil straight from the press in Hartwell. They pack it for me. Once I've paid, it's mine, even if it sits there for a month."

"Has that happened?"

"Three weeks. A driver got a better offer and left my order behind. The next man broke two jars getting them here."

-> space

# space
"Your order goes on the wagon first, every time," Margot says, writing it down. "We'll send word if we're delayed. You only pay us for what gets here whole, and we cover anything we break."

"Two copper a jar?" the woman asks.

"Yes. Starting when we open."

"And if you break one, you owe me the fourteen copper I paid the press."

"Agreed."

? freight_season = winter: "I'll want room for eighteen this time of year," she says.

? freight_season = summer: "I'll want room for twenty-six this time of year," she says.

? freight_season = autumn: "I'll want room for twenty-eight this time of year," she says.

? freight_season != summer and freight_season != autumn and freight_season != winter: "I'll want room for twenty-four this time of year," she says.

? ba_yo_spare: "We've even got time to test the wagon before the first trip," Margot says. "Aldwin's got the part we need."

? ba_yo_shared: "We've got the collection at the turning settled too," you add. "That gives us time to get to the press before they shut."

? not ba_yo_spare and not ba_yo_shared: The woman reads the offer twice. "I'd like to know a bit more about how you'd do it."

- if ba_yo_spare and ba_yo_shared: Ask how she found out her order had been left behind. [Insight DC 10] -> pass: listen_hit | miss: listen
- if ba_yo_spare and ba_yo_shared: Show her what she'd pay if a jar broke. [Persuasion DC 10] -> pass: rate_hit | miss: rate
- if ba_yo_spare and ba_yo_shared: Show her how you'd keep the jars apart. [Sleight of Hand DC 10] -> pass: pack_hit | miss: pack
- if (ba_yo_spare and not ba_yo_shared) or (ba_yo_shared and not ba_yo_spare): Ask how she found out her order had been left behind. [Insight DC 11] -> pass: listen_hit | miss: listen
- if (ba_yo_spare and not ba_yo_shared) or (ba_yo_shared and not ba_yo_spare): Show her what she'd pay if a jar broke. [Persuasion DC 11] -> pass: rate_hit | miss: rate
- if (ba_yo_spare and not ba_yo_shared) or (ba_yo_shared and not ba_yo_spare): Show her how you'd keep the jars apart. [Sleight of Hand DC 11] -> pass: pack_hit | miss: pack
- if not ba_yo_spare and not ba_yo_shared: Ask how she found out her order had been left behind. [Insight DC 12] -> pass: listen_hit | miss: listen
- if not ba_yo_spare and not ba_yo_shared: Show her what she'd pay if a jar broke. [Persuasion DC 12] -> pass: rate_hit | miss: rate
- if not ba_yo_spare and not ba_yo_shared: Show her how you'd keep the jars apart. [Sleight of Hand DC 12] -> pass: pack_hit | miss: pack

# listen_hit
set ba_yo_dividers
-> listen

# listen
"How did you find out he'd left your order behind?"

"I had to send someone up there. The press had no idea who was meant to collect it."

"Then let's give them the driver's name and the number of jars we've set aside space for. They can tell him exactly what's his when he gets there."

? ba_yo_dividers: "And if he doesn't turn up, they'll know who to ask for at the wine buyer's." She looks at Margot. "Put that in too."

? not ba_yo_dividers: "That's a start. Now how do we stop the jars knocking together?"

-> test

# rate_hit
set ba_yo_dividers
-> rate

# rate
"Let's see what that would come to." You write the two charges side by side, one for the oil and one for the trip.

? freight_season = summer: "At two a jar we'd charge you fifty-two for the trip. If we break one, you pay fifty and we owe you fourteen for the oil."

? freight_season = autumn: "At two a jar we'd charge you fifty-six for the trip. If we break one, you pay fifty-four and we owe you fourteen for the oil."

? freight_season = winter: "At two a jar we'd charge you thirty-six for the trip. If we break one, you pay thirty-four and we owe you fourteen for the oil."

? freight_season != summer and freight_season != autumn and freight_season != winter: "At two a jar we'd charge you forty-eight for the trip. If we break one, you pay forty-six and we owe you fourteen for the oil."

? ba_yo_dividers: "So I could buy another jar with what you give me." She nods. "Good."

? not ba_yo_dividers: "I'd still be short a jar until you went back. I'd sooner you brought them all home."

-> test

# pack_hit
set ba_yo_dividers
-> pack

# pack
"May I use these two to show you?"

"Go ahead. There's straw under the stall."

You bed the jars in a crate and wind a length of cord round their necks, leaving both marks in sight. She rocks the crate.

? ba_yo_dividers: The jars stay put. She turns the crate round to read the marks. "That's how I want them sent."

? not ba_yo_dividers: The straw slips. You ease a hand between the jars as they tip towards each other. "We'll need something firmer between them."

You untie the cord and put the jars back on the stall.

-> test

# test
Margot draws a little square on the paper and divides it into four. "Can your people at the press fit wooden dividers if we send them up with the driver?"

"Of course."

-> gift

# gift
? ba_yo_dividers: The woman pulls a wooden frame out from under the stall. "I've got a spare set you can use. Let me know when you want them."

-> joiner

# joiner
? not ba_yo_dividers: "I can get a set made for eight copper," Margot tells you, showing you a price from a local joiner. "I'll order it when we have the yard."

-> signed_order

# signed_order
set ba_yo_stage = 3
The woman signs and gives Margot a copy of the press's offer. "I'll keep sending for my oil the usual way until you give me a date."

? freight_season = winter: You add the return trip to the slate. "Thirty-six coming back. Even after that eight we were short, we're up twenty-eight a week."

? freight_season = summer: You add the return trip to the slate. "Fifty-two coming back. Even after that eight we were short, we're up forty-four a week."

? freight_season = autumn: You add the return trip to the slate. "Fifty-six coming back. Even after that eight we were short, we're up forty-eight a week."

? freight_season != summer and freight_season != autumn and freight_season != winter: You add the return trip to the slate. "Forty-eight coming back. Even after that eight we were short, we're up forty a week."

"On a regular run, yes," Margot says. "The first week will depend on what it costs to get going."

Clarice and Lambert leave with copies of the terms for the wine. Margot folds the orders together and writes the date on the outside.

"Come over to the barn when you're ready. There's still the matter of who's going to run the place."

- Walk back with Margot and talk it over. [25 min walk, 25 min there] -> walk
- Meet her at Durnell Yard another day. -> postpone

# postpone
"I'd like to go over those figures first. Can we talk at the barn another day?"

"Any morning. Here, take my copy."

=== Return to Durnell Yard to discuss the partnership. [25 min] -> missing

# walk
"I've got time now if you have."

"Good. Give me a hand with these."

She passes you the slate and gathers up the papers. You walk together through the village and out along the Vineyard Roads.

-> missing

# missing
bg barolo_durnell_yard day
[b]◈ DURNELL YARD[/b]

By the wine barn, Margot spreads the week's expenses out on a barrel. Beside the driver's name you see the wage he asked for. Beside hers there's a blank space.

"You've forgotten someone."

"Who?"

"The woman doing all the work."

"I was hoping you'd bring that up." She leans against the barrel. "I'd like a share of what we make. And if I'm going to run the place, I need to be able to make decisions."

- Ask when she'll have time for a second yard. -> when
- Ask why she wants to take on more work. -> why

# when
? not yard_why: "You've got your hands full here already. When would you find the time?"

? yard_why: "You'd still have the wine yard to run. How would you fit both in?"

"Two mornings a week should do it. There's a man here I can train to see the wine wagons off while I'm away."

set yard_when
- if not yard_why: Ask what appeals to her about running a freight yard. -> why
- if not yard_why: Suggest she show her father the order for oil. -> pride

-> pride

# why
? not yard_when: "You run a whole wine yard already. What makes you want another job?"

? yard_when: "You've given this some thought. What made you want a yard of your own?"

"I like what we do here. But Dad built this place." She looks down at the orders. "I want to see what I can build with one wagon."

"Starting with Clarice's six casks?"

She smiles. "I've been giving her names for years. Just once I'd like to tell her what time the wagon's coming."

set yard_why
- if not yard_when: Ask how she'd find time for both yards. -> when
- if not yard_when: Suggest she show her father the order for oil. -> pride

-> pride

# pride
"Why don't you show your dad what you've got for the trip back?"

? not yard_why: "Dad built this place," she says, looking across at the barn. "I'd love to show him what I could do with one wagon."

Margot calls her father over and hands him the order for the oil.

"We're thinking of buying Aldwin's yard, Dad. That's what we'd bring back from Hartwell."

? not yard_when: "I'd need two mornings a week over there. I can train someone to see the wine wagons off here."

? yard_when: "I'd need someone to take over the loading here two mornings a week."

unset yard_when
unset yard_why
Cellan reads the order, turns it over and reads the other side.

"All those years I spent trying to get out of carting, and now you want to get into it."

"You did all right out of it, Dad."

"I'd have done better with a load like that coming back." He hands the paper back. "Who've you got in mind?"

She points out a man who's directing a wagon into the barn.

"Him? Yes, he's been here long enough. Show him how you want it done."

Cellan follows the wagon inside. Margot waits until he's out of earshot.

-> trust

# trust
"I'll still run the wine yard. We'll have our own driver at the other place. He can sign for the casks while I'm here. We'll keep the teams, the orders and the money separate."

? ba_sc_ending = bribed_caught and ba_lw_declined: "I remember what you told me about those barrels," she adds. "If we're doing this, I want Hobart to hear the terms from both of us."

? ba_sc_ending = bribed_caught and not ba_lw_declined: "We had our trouble over those barrels," she says. "You kept your word at the quarry, though. That matters to me."

? (ba_sc_ending != bribed_caught or not ba_lw_declined) and ba_hl_head_opened: "I'd like us to put all this in writing with Hobart."

? (ba_sc_ending != bribed_caught or not ba_lw_declined) and not ba_hl_head_opened: "I'd like us to put all this in writing with Hobart, the village head."

- Ask what she can decide while you're away. -> authority
- Ask who covers a bad week. -> loss
- Ask what share she wants. -> split
- Take some time before discussing the terms. -> think_terms

# think_terms
"I need to give this some thought. Can we pick it up here another time?"

"Of course. I'll keep the papers together."

=== Meet Margot at the wine barn to discuss terms. -> discuss

# discuss
You find a quiet spot by the barn. Margot sets the papers down between you.

- Ask what she can decide while you're away. -> authority
- Ask who covers a bad week. -> loss
- Ask what share she wants. -> split

# authority
"If I'm in Dunmow when a wheel breaks, what do you do?"

"I get it fixed."

"And if you want three more wagons?"

"Then I hope you like getting letters."

set yard_authority
-> more_terms

# loss
"What if we have a bad week? Am I going to come home to a pile of bills?"

"No. That's what the five gold's for. We put back what we had to spend out of it before either of us takes a copper."

set yard_loss
-> more_terms

# split
"If you're doing the work, you deserve a share. What sounds fair to you?"

"Thirty percent of the profit for me. You keep seventy."

"Say we clear forty copper. That's twelve for you. Is it worth it?"

"For two mornings, yes. I couldn't live on it if I did this full time."

set yard_split
-> more_terms

# more_terms
- if not yard_authority: Ask what she can decide while you're away. -> authority
- if not yard_loss: Ask who covers a bad week. -> loss
- if not yard_split: Ask what share she wants. -> split
- if not yard_authority or not yard_loss or not yard_split: Go over the agreement together. -> terms

-> terms

# terms
"Let's get this down on paper."

You draw a line down the middle of a clean sheet. On her side you put the driver, feed, repairs and the orders she can sign herself.

? yard_authority: "I'll put those three wagons on my side, then."

? not yard_authority: "If we want to buy another wagon, that comes to me."

"New routes, big contracts and borrowing too," she says. "You'll own the business, the yard and everything we buy for it. I can't borrow against any of it or help myself to your purse."

? not yard_loss: "And if we have to dip into that five gold," she adds, "we put it back before either of us gets paid."

? not yard_split: You point to the blank beside her name. "We still need to fill this in. How much of the profit do you want?"

? not yard_split: "Thirty percent for me. You keep seventy."

? not yard_split: "Say we clear forty copper. That's twelve for you. Is it worth it?"

? not yard_split: "For two mornings, yes. I couldn't live on it if I did this full time."

-> agree

# agree
unset yard_authority
unset yard_loss
unset yard_split
"And if I'm halfway across the Vale when someone wants a wagon?"

"They come to me. Your name goes on the roll at the Hall. Mine goes on the orders."

You go through Aldwin's sketch and the order for oil together. Margot adds a line about his offer of advice after breakfast.

"What do you think?" she asks. "Have we got a deal?"

- Agree to put the terms in writing. -> yes_terms
- Give yourself time to decide. -> consider

# consider
"I want a little time before we go to him."

"All right. Nothing changes until you sign."

=== Come back to Margot when you're ready. -> again_terms

# again_terms
Margot hands you the sheet with the two columns. The terms are just as you left them.

- Take the agreement to the village head. -> yes_terms
- Leave the offer open and return to the Vineyard Roads. -> break_here

# break_here
"Keep it for me, will you? I'm still making up my mind."

Margot puts it with the orders. You leave by the cart road.

=== Pick up the agreement at Durnell Yard on another visit. -> again_terms

# yes_terms
set ba_yo_stage = 4
"Let's take it to Hobart. I'd like him to hear it from both of us."

"Go to the Hall between ten and noon on a working day. Ask him to send for us. I'll get someone to cover for me here."

*(Choose your appointment and purse. Allow five minutes from the street to the Hall and five more to the study.)*

- Arrive at ten with exactly 50 Gold Crowns. -> exact
- Arrive at noon with 49 gold, 9 silver and 9 copper. -> poor
- Arrive at noon with 52 gold and 6 silver, more than a week after market. -> delay

# hall
bg barolo_village_heads_hall day
[b]◈ THE VILLAGE HEAD'S HALL[/b]

Beyond the inner door a short passage leads to a study lined with books.

? not ba_hl_head_opened: A tall man with thinning grey hair finishes the line he's writing and looks up over his spectacles.

? not ba_hl_head_opened: "Hobart Thring," he says. "I'm the village head here. Sit, if you like. I write while I listen, if you don't mind. I forget what I haven't written."

? ba_hl_head_opened: Hobart looks up from his writing and waves you to a chair.
set ba_know_head
set ba_hl_head_opened

"I've come about buying Merriden's Freight Yard. Margot Durnell and Aldwin Merriden are expecting word from us."

-> summons

# exact
set purse = exact
-> hall

# poor
set purse = short
-> hall

# delay
set late_sale
set purse = more
-> hall

# summons
"I can send for them now," Hobart says. "Give them three quarters of an hour to get here. We'll need another twenty minutes for the papers."

[b]Merriden's Freight Yard · 50 Gold Crowns[/b]

? purse = short: Noon · You have 4,999 copper. You're short 1 copper.

? purse = exact: 10:00 · You have 5,000 copper.

? purse = more: Noon · You have 5,260 copper.

- Ask him to send for them and wait in the study. [65 min in all] -> gather
- Leave without sending for anyone. -> leave_hall

# leave_hall
"Hold off for now. I'll come back when I'm ready."

You leave through the Hall. No one has been called away from work.

=== Return to Hobart on a later working morning with 50 gold. -> retry

# retry
set late_sale
set purse = exact
bg barolo_village_heads_hall day
[b]◈ THE VILLAGE HEAD'S HALL[/b]

Back in his study, you ask Hobart if he has time for the sale of the yard.

-> summons

# gather
"Please send for them. I'll wait here."

Hobart calls someone in from the hall and sends word to both yards. You take the chair by the window.

Three quarters of an hour later Aldwin comes in rubbing dust off his shoes. "Been a while since I walked all that way."

Margot follows him in. "Sorry to keep you. I had to find someone to finish the loading."

-> sketch

# sketch
Aldwin spreads his drawing out on the table. "This is my front door. I keep the house and the garden for life. There's my path to the road, and I need to get to that well."

Hobart traces each line with his quill. "Where will people come to ask about freight?"

"Here." Margot points to the office. "The outside door's included in the repairs. I've checked the prices, and I've got a driver and a trained pair of horses lined up."

"And your part in the business, Aldwin?"

"I said I'd give her what advice I can for ninety days. After that she can come round for breakfast anyway."

- Ask Hobart to read the agreement aloud. -> read
- Check that Margot can sign orders on her own. -> sign_orders

# read
"Could you read it back to us before I sign?"

-> record

# sign_orders
"Will Margot be able to sign for a load without me?"

"Yes. Listen to how I've put it."

-> record

# record
Hobart reads from the page. "The buyer owns the freight business, land, buildings, wagon, horses and equipment. Aldwin keeps his home and garden for life, with access to his door, the well and the road."

"Margot Durnell may sign for loads, take orders, pay the driver and meet the daily expenses. New investments, routes, major contracts and borrowing require the owner's agreement."

Margot and Aldwin each look over the papers and nod.

-> quote

# quote
[b]Merriden's Freight Yard[/b]

[i]Amounts in Gold Crowns[/i]

Property and wagon · 30

Roof, office door and other repairs · 5

Wagon overhaul · 2

Trained pair and harness · 8

Money to run the yard · 5

[b]Total · 50 Gold Crowns[/b]

? purse = short: You have 49 gold, 9 silver and 9 copper. [b]Short by 1 copper.[/b]

? purse = exact: You have 50 gold. You'll have nothing left in your purse.

? purse = more: You have 52 gold and 6 silver. You'll have 2 gold and 6 silver left.

The yard opens seven days after the sale. The first week's earnings are due a week after that.

- if ba_yo_stage = 4 and not ba_yo_owned and purse != short: Buy the yard and fund the business. [50 Gold Crowns] -> purchase
- Ask Hobart to read the terms again. -> reread
- Leave the offer open. -> leave_open

# reread
"Would you mind reading that again?"

"Of course." Hobart turns back to the first page.

-> record

# leave_open
? purse = short: "I need to get the money together first."

? purse != short: "I'd like a little longer to think it over."

"Then we'll leave it open," Aldwin says.

He takes his sketch and Margot gathers the orders. You walk out with them into the Hall.

=== Return to Hobart after some time away with 50 gold. -> retry

# purchase
"Put the yard in my name. Aldwin keeps his home, and Margot can sign for the freight."

You sign and count out fifty gold. Hobart records the sale. Aldwin works two keys off a ring, leaving the smaller house key on it.

"Front gate. And a spare."

You give the second key to Margot. She closes her fingers round it.

"Well," she says, trying the weight of the key in her hand. "I'd better go and hire a driver."

set ba_yo_owned
set hold_merriden_yard
set ba_yo_stage = 5
? purse = exact: [b]Purse · Empty[/b]

? purse = more: [b]Purse · 2 gold, 6 silver[/b]

[b]A Yard of Our Own complete · One quest towards your next level[/b]

-> works

# works
[b]New holding · Barolo Freight Yard[/b]

? late_sale: "I'll get a fresh list from the growers," Margot says. "It's been over a week. The buyer still wants all twelve."

? not late_sale: "I'll confirm the first twelve with Clarice and Lambert," Margot says. "And give the press our date."

"Come by when we're open. I'd like you to see the place."

- Visit the yard while the work's going on. [15 min from the Roads] -> repairs
- Arrange to meet Margot on opening morning. -> first
- Go about your business and choose when to call in. -> travel

# repairs
bg barolo_merriden_yard_old day
[b]◈ BAROLO FREIGHT YARD[/b]

The boards are off the office door. A man on a ladder is easing the old tiles down to a boy on the ground. Across the yard the wagon's up on blocks.

Aldwin is in his garden with a hoe. He gives you a wave over the wall.

[b]Under repair · Opens seven days after purchase[/b]

- Walk back to the Roads and come for opening morning. -> first
- Walk back to the Roads and carry on with your travels. -> travel

# first
set visit = first
-> call

# travel
bg barolo_vineyard_roads day
[b]◈ THE VINEYARD ROADS[/b]

*(The yard opens while you're away. Choose when to visit. Allow 15 minutes each way from here. Times shown are on arrival.)*

- Call in while the first wagon is on the road. [Day 2, 11:00] -> out
- Come before the first wagon is due home. [Day 3, 16:00] -> expected
- Call just before closing, after the team is back. [Day 3, 16:45] -> arrived
- Visit during local work. [Day 4, 10:00] -> local
- Visit on the driver's day off. [Day 6, 10:00] -> off
- See a later departure. [Week 3, 08:30] -> repeat
- Try the office on Hallowday. -> shut
- Review the books after one full week. -> week
- Visit the office after four full weeks. -> month
- Meet Margot when you return after several months. -> months

# shut
bg barolo_merriden_yard day
[b]◈ BAROLO FREIGHT YARD[/b]

The office is shut for Hallowday. There's a smaller gate beside the one you came through, wide enough to bring a horse in from the road.

- Return on a working morning when the wagon is away. -> months
- Head back to the Roads and choose a different visit. -> travel

# week
set visit = week
-> accounts

# month
set visit = month
-> accounts

# accounts
bg generic_counting_house_office day
[b]◈ THE FREIGHT OFFICE[/b]

You step through the new door. The open book on the desk lists the weekly payments in copper.

[b]Hartwell · 12 casks out at 6 each · 72[/b]

? freight_season != summer and freight_season != autumn and freight_season != winter: Barolo · 24 jars back at 2 each · 48. After 80 in expenses, that leaves 40 to divide each week.

? freight_season = summer: Barolo · 26 jars back at 2 each · 52. After 80 in expenses, that leaves 44 to divide each week.

? freight_season = autumn: Barolo · 28 jars back at 2 each · 56. After 80 in expenses, that leaves 48 to divide each week.

? freight_season = winter: Barolo · 18 jars back at 2 each · 36. After 80 in expenses, that leaves 28 to divide each week.

[b]Opening week only[/b]

? ba_yo_spare: Flour for the miller · 8 earned.

? not ba_yo_shared: Extra help on the lower lane · 6 paid.

? not ba_yo_dividers: Wooden dividers · 8 paid.

? not ba_yo_spare and ba_yo_shared and ba_yo_dividers: No extra income or expenses.

-> balance

# balance
? visit = week: [b]One week settled · 14 days since purchase[/b]

? visit = month: [b]Four weeks settled · 35 days since purchase[/b]

? visit = week and freight_season != summer and freight_season != autumn and freight_season != winter and not ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 26 copper. Margot's share · 8. Your share · [b]18 copper[/b].
? visit = week and freight_season != summer and freight_season != autumn and freight_season != winter and not ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 34 copper. Margot's share · 11. Your share · [b]23 copper[/b].
? visit = week and freight_season != summer and freight_season != autumn and freight_season != winter and not ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 32 copper. Margot's share · 10. Your share · [b]22 copper[/b].
? visit = week and freight_season != summer and freight_season != autumn and freight_season != winter and not ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 40 copper. Margot's share · 12. Your share · [b]28 copper[/b].
? visit = week and freight_season != summer and freight_season != autumn and freight_season != winter and ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 34 copper. Margot's share · 11. Your share · [b]23 copper[/b].
? visit = week and freight_season != summer and freight_season != autumn and freight_season != winter and ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 42 copper. Margot's share · 13. Your share · [b]29 copper[/b].
? visit = week and freight_season != summer and freight_season != autumn and freight_season != winter and ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 40 copper. Margot's share · 12. Your share · [b]28 copper[/b].
? visit = week and freight_season != summer and freight_season != autumn and freight_season != winter and ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 48 copper. Margot's share · 15. Your share · [b]33 copper[/b].
? visit = week and freight_season = summer and not ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 30 copper. Margot's share · 9. Your share · [b]21 copper[/b].
? visit = week and freight_season = summer and not ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 38 copper. Margot's share · 12. Your share · [b]26 copper[/b].
? visit = week and freight_season = summer and not ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 36 copper. Margot's share · 11. Your share · [b]25 copper[/b].
? visit = week and freight_season = summer and not ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 44 copper. Margot's share · 14. Your share · [b]30 copper[/b].
? visit = week and freight_season = summer and ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 38 copper. Margot's share · 12. Your share · [b]26 copper[/b].
? visit = week and freight_season = summer and ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 46 copper. Margot's share · 14. Your share · [b]32 copper[/b].
? visit = week and freight_season = summer and ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 44 copper. Margot's share · 14. Your share · [b]30 copper[/b].
? visit = week and freight_season = summer and ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 52 copper. Margot's share · 16. Your share · [b]36 copper[/b].
? visit = week and freight_season = autumn and not ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 34 copper. Margot's share · 11. Your share · [b]23 copper[/b].
? visit = week and freight_season = autumn and not ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 42 copper. Margot's share · 13. Your share · [b]29 copper[/b].
? visit = week and freight_season = autumn and not ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 40 copper. Margot's share · 12. Your share · [b]28 copper[/b].
? visit = week and freight_season = autumn and not ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 48 copper. Margot's share · 15. Your share · [b]33 copper[/b].
? visit = week and freight_season = autumn and ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 42 copper. Margot's share · 13. Your share · [b]29 copper[/b].
? visit = week and freight_season = autumn and ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 50 copper. Margot's share · 15. Your share · [b]35 copper[/b].
? visit = week and freight_season = autumn and ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 48 copper. Margot's share · 15. Your share · [b]33 copper[/b].
? visit = week and freight_season = autumn and ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 56 copper. Margot's share · 17. Your share · [b]39 copper[/b].
? visit = week and freight_season = winter and not ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 14 copper. Margot's share · 5. Your share · [b]9 copper[/b].
? visit = week and freight_season = winter and not ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 22 copper. Margot's share · 7. Your share · [b]15 copper[/b].
? visit = week and freight_season = winter and not ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 20 copper. Margot's share · 6. Your share · [b]14 copper[/b].
? visit = week and freight_season = winter and not ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 28 copper. Margot's share · 9. Your share · [b]19 copper[/b].
? visit = week and freight_season = winter and ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 22 copper. Margot's share · 7. Your share · [b]15 copper[/b].
? visit = week and freight_season = winter and ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 30 copper. Margot's share · 9. Your share · [b]21 copper[/b].
? visit = week and freight_season = winter and ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 28 copper. Margot's share · 9. Your share · [b]19 copper[/b].
? visit = week and freight_season = winter and ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 36 copper. Margot's share · 11. Your share · [b]25 copper[/b].
? visit = month and freight_season != summer and freight_season != autumn and freight_season != winter and not ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 146 copper. Margot's share · 44. Your share · [b]102 copper[/b].
? visit = month and freight_season != summer and freight_season != autumn and freight_season != winter and not ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 154 copper. Margot's share · 47. Your share · [b]107 copper[/b].
? visit = month and freight_season != summer and freight_season != autumn and freight_season != winter and not ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 152 copper. Margot's share · 46. Your share · [b]106 copper[/b].
? visit = month and freight_season != summer and freight_season != autumn and freight_season != winter and not ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 160 copper. Margot's share · 48. Your share · [b]112 copper[/b].
? visit = month and freight_season != summer and freight_season != autumn and freight_season != winter and ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 154 copper. Margot's share · 47. Your share · [b]107 copper[/b].
? visit = month and freight_season != summer and freight_season != autumn and freight_season != winter and ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 162 copper. Margot's share · 49. Your share · [b]113 copper[/b].
? visit = month and freight_season != summer and freight_season != autumn and freight_season != winter and ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 160 copper. Margot's share · 48. Your share · [b]112 copper[/b].
? visit = month and freight_season != summer and freight_season != autumn and freight_season != winter and ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 168 copper. Margot's share · 51. Your share · [b]117 copper[/b].
? visit = month and freight_season = summer and not ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 162 copper. Margot's share · 49. Your share · [b]113 copper[/b].
? visit = month and freight_season = summer and not ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 170 copper. Margot's share · 51. Your share · [b]119 copper[/b].
? visit = month and freight_season = summer and not ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 168 copper. Margot's share · 51. Your share · [b]117 copper[/b].
? visit = month and freight_season = summer and not ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 176 copper. Margot's share · 53. Your share · [b]123 copper[/b].
? visit = month and freight_season = summer and ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 170 copper. Margot's share · 51. Your share · [b]119 copper[/b].
? visit = month and freight_season = summer and ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 178 copper. Margot's share · 54. Your share · [b]124 copper[/b].
? visit = month and freight_season = summer and ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 176 copper. Margot's share · 53. Your share · [b]123 copper[/b].
? visit = month and freight_season = summer and ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 184 copper. Margot's share · 56. Your share · [b]128 copper[/b].
? visit = month and freight_season = autumn and not ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 178 copper. Margot's share · 54. Your share · [b]124 copper[/b].
? visit = month and freight_season = autumn and not ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 186 copper. Margot's share · 56. Your share · [b]130 copper[/b].
? visit = month and freight_season = autumn and not ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 184 copper. Margot's share · 56. Your share · [b]128 copper[/b].
? visit = month and freight_season = autumn and not ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 192 copper. Margot's share · 58. Your share · [b]134 copper[/b].
? visit = month and freight_season = autumn and ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 186 copper. Margot's share · 56. Your share · [b]130 copper[/b].
? visit = month and freight_season = autumn and ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 194 copper. Margot's share · 59. Your share · [b]135 copper[/b].
? visit = month and freight_season = autumn and ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 192 copper. Margot's share · 58. Your share · [b]134 copper[/b].
? visit = month and freight_season = autumn and ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 200 copper. Margot's share · 60. Your share · [b]140 copper[/b].
? visit = month and freight_season = winter and not ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 98 copper. Margot's share · 30. Your share · [b]68 copper[/b].
? visit = month and freight_season = winter and not ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 106 copper. Margot's share · 32. Your share · [b]74 copper[/b].
? visit = month and freight_season = winter and not ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 104 copper. Margot's share · 32. Your share · [b]72 copper[/b].
? visit = month and freight_season = winter and not ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 112 copper. Margot's share · 34. Your share · [b]78 copper[/b].
? visit = month and freight_season = winter and ba_yo_spare and not ba_yo_shared and not ba_yo_dividers: Profit · 106 copper. Margot's share · 32. Your share · [b]74 copper[/b].
? visit = month and freight_season = winter and ba_yo_spare and not ba_yo_shared and ba_yo_dividers: Profit · 114 copper. Margot's share · 35. Your share · [b]79 copper[/b].
? visit = month and freight_season = winter and ba_yo_spare and ba_yo_shared and not ba_yo_dividers: Profit · 112 copper. Margot's share · 34. Your share · [b]78 copper[/b].
? visit = month and freight_season = winter and ba_yo_spare and ba_yo_shared and ba_yo_dividers: Profit · 120 copper. Margot's share · 36. Your share · [b]84 copper[/b].

*(Your 70% carries any fraction forward. You can leave your share here.)*

- if not collected: Collect the whole amount waiting for you. -> collect
- if collected: Check for another payment. -> empty
- Arrange to meet Margot while the wagon's away. -> office_call
- Finish your visit and return to the Roads. [15 min] -> office_end

# collect
set collected
You count the coins into your purse and enter the amount in the book. Nothing remains to collect.

- Check the balance again. -> empty
- Arrange to meet Margot while the wagon's away. -> office_call
- Leave the office. [15 min] -> office_end

# empty
You run your finger down the column. The last payment has already been collected.

[b]Waiting · 0 copper[/b]

- Arrange to meet Margot while the wagon's away. -> office_call
- Leave the office. [15 min] -> office_end

# office_end
bg barolo_vineyard_roads day
[b]◈ THE VINEYARD ROADS[/b]

You close the book and walk back down the lane. Margot's invitation still stands.

=== Take her up on it on a later visit. -> months

# office_call
You send word to the wine barn. Margot sends back a time to meet in the yard.

set visit = away
set paid_week
-> call

# months
set visit = months
set paid_week
-> call

# repeat
set visit = later
set paid_week
-> call

# out
set visit = out
-> call

# expected
set visit = due
-> call

# arrived
bg barolo_merriden_yard day
[b]◈ BAROLO FREIGHT YARD[/b]

The empty wagon's under the shed and you can hear horses in the stable. A man is sweeping straw out of the gate. "Just put them away. If it's the office you want, we shut in fifteen minutes."

*(Arrange a full half hour with Margot on a working day.)*

- Come back while the team's home for local work. -> local
- Arrange a visit with Margot on the driver's day off. -> off
- Return for the accounts when the first week settles. -> week

# local
set visit = local
-> call

# off
set visit = off
-> call

# call
bg barolo_merriden_yard day
[b]◈ BAROLO FREIGHT YARD[/b]

? visit = first: You arrive at eight on opening morning. The roof's finished and the boards are off the office door. From the lane you can hear a man leading horses out of the stable.

? visit != first: Margot's expecting you. You find her outside the office, slipping the key into the lock.

? visit = months: A strip of paint has worn away where the door catches on the step. A vine has grown halfway up the garden wall.

? visit = due: "They're due back in half an hour," she says. "You're welcome to wait."

*(A visit with Margot takes 30 minutes. Office business can be done separately.)*

- if visit = first: Wait under the shed until half past eight, then join Margot. [30 min wait] -> loading
- if visit = first: Come back while they're loading at half past eight. -> loading
- if visit = later: Join Margot by the wagon. -> loading
- if visit = later: Spend the morning elsewhere and come back after dispatch. -> after_dispatch
- if visit = due: Wait with Margot for the wagon. [30 min wait] -> back
- if visit = due: Look around with Margot before the wagon gets back. -> away

-> look_round

# loading
A sandy-haired man pulls the last rope tight across the casks. The horses shift in their harness.

"That's the lot, Margot. Want to count them?"

"Always." She introduces you to the driver, then walks down the side of the wagon, testing the ropes and counting under her breath.

? visit = first and not late_sale: Clarice takes a receipt from the driver. Lambert waves his own copy at you. "Got mine at the turning. I came along to see them off."

? visit = later or late_sale: The driver's got a list of the cask marks on his seat. "Everyone's had their receipt," he tells Margot.

"Twelve," Margot says. "All yours."

- if visit = first and not late_sale: Check Clarice's receipt with her. -> six
- if visit = later or late_sale: Check the cask marks with the driver. -> marks
- Take one side of the gate. -> gate
- Stand back with Margot and watch them leave. -> watch

# six
"Can I see how he wrote that up?"

Clarice holds out her copy. You find her mark on six casks. "All there."

"And all mine," she says, folding it away.

-> gate_choice

# marks
"Can we check those marks together?"

The driver reads down the list while you point each one out. Twelve casks accounted for. You step clear of the wheels.

-> gate_choice

# gate_choice
- Take one side of the gate. -> gate
- Stand back with Margot and watch them leave. -> watch

# gate
set helped_gate
You swing one heavy gate open.

? visit = first: Aldwin steps out of the house, starts towards the other half and stops. "Would you mind if I got that one?"

? visit = first: "Please do." You hold your side steady as he swings his open.

? visit = later: Margot takes the other side.

-> dispatch

# watch
You stand beside Margot, out of the way of the team.

? visit = first: Aldwin comes out of the house and takes a few steps towards the gate. He stops and turns to Margot. "Would you mind if I got that?"

? visit = first: "Go on," she says. He swings both sides wide.

? visit = later: The driver opens the gates and climbs back up.

-> dispatch

# dispatch
"Off you go," Margot calls.

The harness draws tight. The wheels clatter over the stones, loud enough to drown out the driver's farewell.

? visit = first and helped_gate: Once the wagon clears the entrance, you and Aldwin bring the gates together.

? visit = first and not helped_gate: Aldwin draws the gates together behind them.

? visit = later and helped_gate: You and Margot draw the gates together as Aldwin comes out of his garden.

? visit = later and not helped_gate: You help Margot close the gates as Aldwin comes out of his garden.

? visit = later: "First time they went out, I heard the wheels from my kitchen," he says. "Came straight out to open those gates myself."

-> noise

# after_dispatch
set visit = away
set paid_week
You spend the morning in Barolo and meet Margot again after the wagon's gone.

-> away

# away
The space under the shed is empty. Margot slips the office key into her pocket.

-> look_round

# receipt
"Can I see the last entry?"

bg generic_counting_house_office day
[b]◈ THE FREIGHT OFFICE[/b]

Margot opens the book on the desk.

? visit = out or visit = due: "Here. Twelve casks sent out on our first run. I'll have the signed receipt once they're back."

? visit != out and visit != due: She shows you the last receipt from the buyer. Twelve casks delivered, with his signature underneath. Beside it is the payment for the oil run.

You close the book and follow her out into the yard.

set yard_book
-> look_round

# roof
bg barolo_merriden_yard day
"Let's see what we got for our money."

You walk into the warehouse. Where sunlight used to fall across the floor, sacks are stacked against the wall. You look up. The new timbers are still pale.

"First time it rained I came out here with a bucket," Margot says. "Took it home empty."

You step outside together.

set yard_roof
-> look_round

# look_round
- if (visit = local or visit = off) and not yard_stable: Walk across to the stable with Margot. -> back
- if not yard_book: Ask Margot to show you the delivery book. -> receipt
- if not yard_roof: Look at the repaired roof. -> roof
- if not yard_book or not yard_roof or ((visit = local or visit = off) and not yard_stable): Ask if Aldwin's home. -> visit_aldwin

-> memory

# visit_aldwin
"Is Aldwin about? I'd like to see how he's getting on."

"He was in his garden a minute ago. Let's try him there."

-> memory

# back
bg barolo_merriden_yard day
? visit = local or visit = off: You walk over to the stable with Margot.

? visit = due: You spend half an hour with Margot under the shed. At half past four a pair of horses turns in from the lane, drawing a wagon full of crates. A sandy-haired man climbs down and takes the reins up by the horses' heads.

? visit = due: "There's our driver," Margot says. "Give him a minute to get them settled."

? visit = local and ba_yo_spare: In the stable yard a sandy-haired man brushes flour off the bed of the wagon. "That's our driver," Margot says. "Just back from the mill."

? visit = local and not ba_yo_spare: A sandy-haired man is sweeping out the wagon. "That's our driver," Margot says. "We've been out arranging the collections."

? visit = off: A pair of ears pricks up over the stable door. "They've got the day off," Margot tells you. "So has the driver."

- if visit = due: Ask the driver how the road was. -> road
- if visit = due: Help Margot count the jars as they come off. -> count

set yard_stable
-> look_round

# road
Once the horses are in, you walk over to the driver. "How was the road?"

"Rough past the bridge. I got down twice to check the jars. Have a look."

He opens the first crate. The wooden dividers are still snug against the straw.

set yard_road

- Help Margot count the jars. -> count
- Leave the count to Margot and help the driver unload. -> unload

# unload
You take the first crate from him. He slides the next one over as soon as you set it down. By the time the wagon's empty, Margot has every jar accounted for.

-> memory

# count
"I'll count if you call them out."

? not yard_road: "Have a good look at that first crate," the driver says. "It was rough going past the bridge. I stopped twice to check it."

Margot reads the marks as the driver unloads. You check the last crate against the order. Every jar's there.

-> memory

# memory
unset yard_road
unset yard_stable
unset yard_book
unset yard_roof
bg barolo_merriden_yard day
[b]◈ BAROLO FREIGHT YARD[/b]

Aldwin waves you over from the garden wall. There's a stool beside him with a cup of tea on it.

"Do you know what I did the morning that first wagon went out? Heard the wheels from my kitchen and went running out to open the gates myself." He smiles into his cup. "So much for sleeping in."

-> noise

# noise
set ba_yo_welcomed
"I used to complain about the noise," Aldwin says.

"Changed your mind?"

"Years ago."

He goes back through his own front door. Margot comes up beside you.

-> invite

# invite
"How about supper? Just the two of us. We could have the dining room to ourselves after six."

- Accept and wait inside until six. -> wait
- Arrange to meet her here at seven another evening. -> evening
- Ask if you can give her an answer later. -> pending
- Congratulate her and leave it there. [15 min to the Roads] -> business


# pending
set ba_yo_evening = pending
set deferred_supper
"Can I let you know when I've got an evening free?"

"Of course. Give me enough notice to get us something nice."

You walk back down the lane to the Vineyard Roads.

=== Ask about supper on a later visit. -> later_supper

# later_supper
You find Margot on her way out of the office. "About that supper we talked about."

"I could do seven," she says. "Would that suit you?"

- Agree to supper at seven. -> evening
- Thank her and leave it there. [15 min to the Roads] -> business

# business
"Thanks, but I'll leave you to your evening." You glance up at the new roof. "You did it, Margot. You've got your own wagon going to Hartwell."

"We did." She gives you a smile. "Safe travels, ${name}."

set ba_yo_evening = closed
-> end

# wait
"I'd like that. Mind if I wait here?"

"Make yourself comfortable by the fire. I'll join you at six."

You settle in by the dining room fire while Margot finishes her work.

-> supper

# evening
? not deferred_supper: "I'd love to. Can we make it seven another evening?"

? deferred_supper: "Seven suits me. I'll meet you here."

"Good. Come in by the side gate."

You take the lane back to the Vineyard Roads.

=== Walk back up the lane at a quarter to seven on the evening you agreed on. [15 min] -> booked

# booked
It's seven when you reach the yard. The office is shut. Margot meets you at the side gate, carrying a basket. You take it from her while she opens the dining room door.

set late_supper
-> supper

# supper
bg barolo_merriden_dining_room day
? late_supper: bg barolo_merriden_dining_room night
[b]◈ THE DRIVERS' DINING ROOM[/b]

? not late_supper: At six Margot comes in with a basket on her arm. "I hope you like cheese."

set ba_yo_evening = accepted
set had_supper
She sets out a loaf, a round of cheese wrapped in cloth and a bottle of Durnell wine. You move along the bench to make room for her.

"There's water in the jug if you'd prefer it. What'll you have?"

*(45 minutes together.)*

- Share the bread and cheese and have a glass of wine. -> both
- Take some supper and stick to water. -> eat
- Just have a glass of wine. -> wine
- Have some water and keep her company. -> water

# both
"A bit of everything, please."

You cut the bread and cheese for the two of you. Margot pours you a glass and you take a sip with your supper.

set ba_yo_meal
set drank_wine
-> hired

# eat
"Bread and cheese would be lovely. I'll have water with mine."

You fill a cup from the jug and help yourself to supper.

set ba_yo_meal
-> hired

# wine
"Just the wine, thanks."

Margot pours you a glass. You take a sip while she cuts herself a thick slice of bread.

set drank_wine
-> hired

# water
"Water's fine, thanks. I came for the company."

You pour yourself a cup. Margot smiles and helps herself to the cheese.

-> hired

# hired
? ba_yo_meal: You pass Margot the last of the bread. She breaks it in two and gives half back.

? drank_wine: "That's good," you say, setting down your glass. "Is there enough left for the driver to have some when he's off duty?"

? drank_wine: "I put a bottle aside for him." Margot starts to smile.

"I nearly made a fool of myself hiring our driver," Margot says. "I told him what I'd pay him. He said he'd start in the morning. Then I got halfway across the yard to ask Dad if that was all right."

- Ask if she made it as far as the barn. -> barn
- Tell her you'd have paid to see Cellan's face. -> face

# barn
"Did you get as far as the barn?"

"All the way to the door. Dad came out and asked what I wanted."

-> told

# face
"I'd have paid to see your dad's face when you asked him."

"I got as far as the barn door before he came out and asked what I wanted. I had about two seconds to think of something to say."

-> told

# told
"What did you tell him?"

"That I'd hired a driver."

She laughs, leaning into your shoulder for a moment.

? paid_week: "Go on, then. What did you buy with your first share?"

? paid_week: "Nothing yet. It's in a little blue pot in my room."

? not paid_week and late_supper: "What have you got in mind for your share?"

? not paid_week and late_supper: "I've got a little blue pot in my room. Every copper I make goes in there."

? not paid_week and not late_supper: "What are you going to do with your first share?" you ask.

? not paid_week and not late_supper: "Put it away in a little blue pot in my room."

"What are you saving for?"

"A few days away. I'd love to go somewhere I've never been and sleep as late as I like. Have breakfast when everyone else is sitting down to lunch."

- Offer to go with her as more than a friend. -> interest
- Ask whose turn it is to pay for supper. -> friends
- Wish her a good trip and help her clear up. -> friendly

# friends
"Before you spend it all on a holiday, whose turn is it to pay for supper?"

"Yours. I brought it all the way up here."

"Then I'll wash up."

"Fair enough. I'll dry."

You carry the plates to the basin by the hearth. By the time you finish she's picked out three places she'd like to visit.

-> goodbye

# friendly
"I hope you get those few days, Margot. You've earned them."

"Thanks. I think I have too."

You help her clear the table and put the rest of the bread and cheese away.

-> goodbye

# interest
"I'd like to come with you. And just so we're clear, I'm asking you out."

? ba_aw_kiss: Margot moves a little closer. "Good. I've wanted a bit more time with you ever since you kissed me at the wedding."

? wedding_date: "You know, when we talked about going out together, I was thinking of an evening." She smiles. "I like your idea better."

? not ba_aw_kiss and not wedding_date: She looks at you for a moment, then smiles. "Yes. I'd like that."

"I should warn you," she says. "I really do mean it about sleeping late."

- if ba_aw_kiss: Ask if you can kiss her again. -> another
- if not ba_aw_kiss: Ask if you can kiss her. -> kiss
- Take her hand and stay a while. -> hand
- Tell her you're looking forward to it and say goodnight. -> part

# part
"I'm looking forward to it. Sleep well, Margot."

"You too, ${name}."

You help her pack the basket.

-> goodbye

# kiss
"Can I kiss you?"

-> consent

# another
"Can I kiss you again?"

-> consent

# consent
"Yes." She turns towards you and rests a hand on your cheek.

You lean in and kiss her. When you draw back, her fingers slip down to your hand.

set ba_yo_kiss
-> invitation

# hand
"I'll try to keep quiet until lunch, then."

You offer her your hand. She takes it and settles beside you. For a little while the only sound in the room is the crackle of the fire.

-> invitation

# invitation
? ba_yo_kiss: Margot runs her thumb over your knuckles. "I'm glad you asked."

? not ba_yo_kiss: The fire burns low. You start to get up, but Margot holds on to your hand.

"Would you like to come back with me? I've got my own rooms at the house."

- Tell her you'd like to go with her. [25 min walk] -> stair
- Thank her for supper and say goodnight here. -> no_rooms

# no_rooms
"I think I'll say goodnight here. I'm glad we had this evening together."

"So am I." She gives your hand a squeeze before she lets go.

You help her put everything back in the basket.

-> goodbye

# goodbye
set ba_yo_evening = closed
You hold the side gate for Margot. She locks it behind you and sets off for home with the basket.

-> end

# end
bg barolo_vineyard_roads day
? had_supper: bg barolo_vineyard_roads night
[b]◈ THE VINEYARD ROADS[/b]

Fifteen minutes later you're back at the bend between the vines.

[b]Barolo Freight Yard · Open[/b]

Margot handles the weekly run. Your share of the profits is available through Holdings.

*(End of the playable draft.)*

# stair
"Yes, I'd like that."

You help her pack up, then walk with her down the lane. At Durnell House the gates to the wine yard are closed.

? ba_lw_meal: You recognise the outside stair from your visit to the family kitchen. Margot leads you up it and unlocks the door at the top.

? not ba_lw_meal: "This way." Margot shows you a narrow stair up the outside of the house. At the top she unlocks the door and stands aside to let you in.

set ba_yo_rooms
-> talk

# talk
bg barolo_margot_rooms night
[b]◈ DURNELL HOUSE · MARGOT'S ROOMS[/b]

Margot lights a lamp by the bed. There's a washstand against one wall, a deep wooden tub and a chair by the window. On the sill sits a little blue pot.

"Is that the one?"

"It is." She lifts it down and tips it towards you. "You're the first person I've shown."

You take the chair and she sits on the edge of the bed. For the next quarter of an hour you trade stories about the places you've been.

"Would you like a bath?" she asks. "There's hot water if you want it."

- Accept the bath. [30 min] -> bath
- Thank her and stay where you are. -> stay
- Say goodnight and leave. [10 min] -> home

# bath
"I'd love one, thanks."

You help her fill the tub. Margot takes a book over to the window and gives you some privacy. By the time you've washed, dried off and dressed again, she's several pages in.

"Good book?"

"I've read this page four times." She closes it over one finger and looks up at you.

set ba_yo_bath
-> private

# stay
"No, thanks. I'm quite comfortable here."

"Then let me get comfortable too." She puts a pillow behind her back and draws her feet up onto the bed.

-> private

# private
- Ask what she'd like to happen between you tonight. -> ask_private
- Spend a little longer in quiet company. -> quiet
- Say goodnight and leave. [10 min] -> home

# ask_private
You sit down beside her. "What would you like to do tonight, Margot?"

"I'd like to take you to bed." She looks you in the eye. "Do you want that too?"

- Tell her you do. [30 min] -> intimacy
- Tell her you'd just like to sit together. -> quiet
- Tell her you're ready to call it a night. [10 min] -> home

# quiet
"I'd like to sit with you for a while, if that's all right."

"It is."

You sit side by side, looking down over the dark yard. She rests her head against your shoulder.

-> rest

# intimacy
"Yes. I do."

Margot puts her hand in yours and draws you close. You kiss her, and she reaches over to turn down the lamp.

*(The scene fades. Half an hour passes.)*

Later, she lies beside you, following the lines of your palm with one finger.

set ba_yo_intimate
-> rest

# rest
"Would you like to stay the night?" she asks.

- Ask to stay until morning. [8 hours of sleep] -> morning
- Say goodnight and leave. [10 min] -> home

# home
"I should get going. Goodnight, Margot."

"Goodnight, ${name}."

? ba_yo_intimate: You get dressed while she turns the lamp back up.

She comes to the door with you and holds the lamp high enough to light the steps. You hear the latch click as you reach the bottom.

set ba_yo_evening = closed
-> night_road

# night_road
bg barolo_vineyard_roads night
[b]◈ THE VINEYARD ROADS[/b]

As you turn onto the road, you can still see the light in her window.

[b]Barolo Freight Yard · Open[/b]

*(End of the playable draft.)*

# morning
"I'd like that. Can I stay till morning?"

"Of course. There's room."

You pull the covers up over the two of you. You settle in together and fall asleep.

set ba_yo_overnight
set ba_yo_evening = closed
=== Sleep for eight hours. -> wake

# wake
It's still dark when a cart rattles down the lane and wakes you. Margot has one arm across your chest.

"Is it lunchtime yet?" you ask.

She opens one eye. "If only."

She stays there a little longer before she gets up. When you're both dressed she walks you to the door.

"I'll see you when you're back in Barolo."

"I'd like that."

You take the outside stair and follow the lane back to the road.

-> dawn

# dawn
bg barolo_vineyard_roads night
[b]◈ THE VINEYARD ROADS[/b]

You look back from the bend. The lamp in Margot's window has gone out.

[b]Barolo Freight Yard · Open[/b]

*(End of the playable draft.)*
```
