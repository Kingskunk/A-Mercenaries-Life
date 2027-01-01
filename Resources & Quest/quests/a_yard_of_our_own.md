# A Yard of Our Own

**Step 2 · Outline and self-audit · Margot Durnell V**  
Barolo, Western Vale · Kingdom building, trade and social · Recommended level 4–5 · No level gate or combat

[Quest design prompt](../prompts/quest_design_prompt.md) · [Narrative guidelines](../NARRATIVE_GUIDELINES.md) · [Quest design rules](../QUEST_DESIGN_RULES.md) · [Previous live scene](../../web/mygame/scenes/Langston/barolo/a_wedding_in_barolo.txt)

## The story

You can fill a wagon to Hartwell before you own one. The awkward part is finding someone who'll pay to bring it back.

Clarice Harlby has a buyer in Hartwell for six casks of her own wine. She stops at Durnell Yard to ask Margot if she knows a reliable carrier. Lambert Lydell has four casks for the same buyer and a third grower has two. Margot has done the sums. Together they can fill a wagon, and she knows who might pay for the trip home.

At the wedding, Margot told you how her father used to take her to **Merriden's Freight Yard** on the Broadmead road. Aldwin Merriden ran a small fleet of his own, carrying mostly wine to Hartwell and Langston. He still lives in the house. Before you buy the place, you'll have to show him where the business ends and his front door begins.

**Property name.** Use **Merriden's Freight Yard** on visits, directions and sale papers until the transfer. Once Hobart records it, use **Barolo Freight Yard** in Holdings, on the local menu and in the location heading, including the repair week. Keep the former name in Aldwin's history. The company’s name is a separate decision.

**One deal, one outcome.** You invest **50 Gold Crowns** and own the property, equipment and business. Margot manages it, represents it publicly and earns 30% of the operating profit. Your 70% accumulates while you travel. Aldwin keeps his home for life and agrees to advise Margot while she finds her feet. He owes neither of you a day's labour.

**Two yards in Barolo.** Cellan started out hauling freight for hire. House Durnell now buys grapes and finished wine from local growers, makes its own wine and sells under the Durnell mark. Its teams collect its purchases and deliver its orders. See [Durnell Yard](../../web/mygame/scenes/Langston/barolo/durnell_yard.txt), [Hobart on the growers](../../web/mygame/scenes/Langston/barolo/village_heads_hall.txt) and the [Lorebook](../../web/mygame/lorebook-langston.js).

The growers here have arranged their own sales. They keep title to their wine until the buyer accepts it. The new yard earns the carriage fee alone. Margot remains Cellan's heir and runs the family's wine business. The two yards keep separate staff, books, wagons and contracts. House Durnell could one day pay for extra carriage like any other merchant. No such order or income is assumed here.

Start with one wagon and one weekly run. *The Winter Run* concerns a separate three-wagon delivery of Durnell wine. No new region, second wagon purchase, ship or expansion menu here.

## Trigger and commitment

- Seven campaign days after the wedding visit. Require `ba_aw_left`, `ba_aw_favour` equal to `together` or `apart`, `ba_aw_knows_yard`, and `campaign_day >= ba_aw_visit_day + 7`. Everyone eligible met Aldwin, Clarice and Lambert. Leaving before the vows qualifies. No extra attendance, dinner, rescue, kiss, wealth or reputation condition.
- Use the ordinary walk to [Durnell Yard](../../web/mygame/scenes/Langston/barolo/durnell_yard.txt). After `ba_dy_layers`, show a short exchange with Clarice on the first eligible arrival. Use `ba_dy_hours`, Margot present, 08:00–15:59 after the walk, severity below 3. Introduce the location normally first. Add a separate topic at `ba_dy_menu` even if all ordinary questions have been exhausted. No notice, forced conversation or change to normal yard access.
- You can let Clarice go and do something else. Remember seeing her. On a later visit ask whether she found a carrier. She found a lift for the first six, and the buyer has ordered again. Nobody spends a season waiting beside the same barrels.
- **Open world between visits.** Inspection, bookings, purchase and reopening each take place in a short continuous scene. You can leave between them, earn money anywhere and come back. Give the full quote before the first trip. Never check the purse to hear the story. No deposit, timed sale, rival bid, lost customer or permanent refusal.
- Signing settles the acquisition and grants the quest credit. The visit to the working yard is a playable conclusion available whenever you return. Profits start automatically after the work is finished, even if you're in another kingdom.

## Dramatis personae

Everyone named here already exists. Physical details absent from the live descriptions are proposed for continuity, including Cellan's complexion and eyes. Use a recognisable feature and an action when someone appears. Keep the full descriptions in the cast notes.

| Character | Appearance and voice | Wants, limits and role |
| --- | --- | --- |
| Margot Durnell | Human woman, mid-twenties, compact, sun-browned skin, dark brown hair, sharp hazel eyes. Plain, quick, specific about people and money. | Enjoys running Durnell Yard. Wants to build a regular service for growers who sell directly to distant buyers and earn a share of what she builds. Hesitates to ask anyone to risk fifty gold. |
| Aldwin Merriden | Human man, mid-seventies, brown skin, sparse white hair, pale green eyes, nose broken at the bridge. Speaks slowly, remembers routes by the people on them. | Retired independent carrier. Wants to see his yard working again and eat breakfast in peace. He's happy to teach Margot. He won't take another early shift. |
| Clarice Harlby | Human woman in her forties, fair freckled skin, broad shoulders, grey eyes, thick auburn braid. Direct, familiar, cuts straight to what something costs. | Has six casks. She needs her own receipt and payment even if others share the wagon. |
| Lambert Lydell | Human man in his thirties, olive skin, dark blond hair, brown eyes and prominent ears. Easygoing until someone volunteers his time. | Has four casks and a narrow approach to his vines. Can't leave his holding every time another grower wants to load. |
| Cellan Durnell | Human man, late fifties, thick shoulders, tanned skin, brown eyes, swept-back iron-grey hair and short grey beard. Uses ordinary commercial examples. | Former carrier, now a wine merchant. Knows the cost of an empty return trip. Pleased to see Margot take an interest in his old trade. |
| Hobart Thring | Human man, mid-fifties, pale skin, thin iron-grey hair, slate-blue eyes, stoop and silver-rimmed spectacles. Careful, lets people finish before he reads terms back. | Wants an accurate entry on the village roll, particularly who owns the yard and who has the right to live there. |

**Supporting parts.** One oil merchant at Barolo Market, one experienced driver hired locally, one unnamed grower with two casks, and the workers who repair the yard. The merchant and driver get brief speaking parts. The merchant is a middle-aged human woman with brown skin, short dark curls and hazel eyes. She wants dates and quantities. The driver is a lean human man in his thirties with fair skin, sandy hair and brown eyes. He checks his load aloud. Both are proposed background characters. The miller and Hartwell buyers are represented by their orders. No new proper names to reserve. Ewart and Kitto keep their existing jobs and histories.

## Start · Y0 · Six casks for Hartwell

**Durnell Yard · 10 minutes after choosing to speak.** Two wagons stand loaded by the gate. A third is taking on casks by the barn. Clarice has brought the Hartwell buyer’s letter to show Margot.

> “He's buying all six,” Clarice says. “Now I've got to get them to Hartwell. Does your dad still know anyone who goes that way?”
>
> “I'll ask him. Lambert's got four for the same man. Would you mind sharing a wagon?”
>
> “Gladly. Tell him I want my own receipt, though.” Clarice folds the letter, slips it into her basket and heads for the gate.

**Ask about Clarice's wine.** On the immediate route the player nods towards the wagons. After a delay, open with “Did Clarice ever find someone to take those six casks?” Margot explains how the last order went and why Clarice needs a regular carrier. Have Margot confirm that the new order is for six again and Lambert has four for the same buyer. Rejoin at the question about hiring a wagon. Never hold the same teams at the gate between visits.

> “Could she hire one of your wagons?” you ask.
>
> “Dad stopped taking other people's loads years ago. We buy the wine and sell it ourselves. Clarice has already made her sale.”
>
> “She's got six and Lambert's got four. Would a carrier take ten?”
>
> “Twelve if you count the two from the man up the hill. That's a full wagon.”
>
> “Your father's bound to know someone who'd take a full load.”
>
> “Let's ask him. He's right over there.”

Margot takes you over to Cellan. If they haven't met, she introduces her father by name and sets `met_cellan_durnell`. Leave `ba_fm_durnell_after` untouched. Margot tells him what Clarice needs. He names the difficulty he ran into on that road.

> “Aldwin used to do that run every week,” Cellan says. “He could fill a wagon going out as often as he liked. Ask him how much he made coming home.”
>
> “Nothing, if he came back empty.”
>
> “Worse. He still had to feed the horses and pay the driver.”

A yard hand calls him back to check a Durnell wine order. Leave the old loan out of this discussion. Keep his existing message about Langston available through its own topic.

> “Did Aldwin ever sell Merriden's Freight Yard?” you ask Margot once you're alone.
>
> “No. I went out to see him. He showed me round.”
>
> “You've given this some thought, then.”
>
> “I got as far as fifty gold. How far did you get?”

She shows you her slate. Thirty for the property, five for repairs, two to restore the wagon, eight for the team and harness, five to keep the place running. She got the price from Aldwin and estimates from local tradespeople. The sale includes the disused wagon. She's worked out what she'd need to run it. She's reluctant to ask you for the money. **You** suggest looking at it together. No promise of investment yet.

- **Go and see the yard with Margot.** Begin Y1 if the full trip fits. Show duration.
- **Arrange to meet her there another day.** Record the inquiry and unlock the visit from the Vineyard Roads. No charge.
- **Leave it for now.** Keep the topic available at Durnell Yard. No active journal until you choose to look or arrange a visit.

**Personal history.** If you kissed at the wedding, Margot steps closer once you’re alone and asks whether you're staying in Barolo. Give a warm or businesslike reply. After `warm`, she can ask if that evening out still appeals. After `friends`, a breakfast reference is fair. Otherwise let the exchange stand. A player who helped only with supper arrangements knows these people too.

## Middle · Y1–Y3

### Y1 · The bell by the gate

**Merriden's Freight Yard, Broadmead road · 90 minutes from Durnell Yard, 80 from the Vineyard Roads.** The first 10 minutes from Durnell lead back to the lane. From there allow 15 each way and 50 on site. Return to the Vineyard Roads. Margot has arranged cover at the barn and walks with you, or meets you at the turnoff on a scheduled visit.

Aldwin has left the big gate open. The little bell over the side gate rings when you push it. He comes out of the house drying his hands. From the gate you can see the route a loaded wagon takes past his kitchen window.

> “Mind the step,” Aldwin says as your boot catches the edge.
>
> “Found it, thanks.”

Keep the humour in what happens. Aldwin lets you in through his kitchen and leads you through the old drivers' dining room to the office. The outside office door is boarded up. The benches from the wedding are back. Above the dining room are the quarters where hired drivers slept between runs. His private kitchen lies behind a separate door. Across the yard, a workshop opens onto the loading area. A fodder store adjoins the stables. Aldwin shows you where growers brought their casks and where his drivers collected their pay. Outside, the stables are dry. From the warehouse threshold you can see daylight between the exposed rafters where the roof tiles have fallen away. If you asked about the roof at the wedding, let the player remember it. Otherwise Aldwin tells you here. No one climbs onto the roof.

**What the player is trying to do.** The old wagon is tucked against a wall under the carriage shed. See whether it can be put back on the road within the quoted two gold. Aldwin owns it and gives permission to move it. Everyone stays clear of the wheels and the wagon stays empty.

| Approach | What you actually do | Useful result |
| --- | --- | --- |
| Athletics DC 11 | Take the drawbar with Margot while Aldwin frees the wheel chock. Roll the wagon onto level stones and stop when the wheel starts rubbing. | Show Aldwin exactly where the brake catches. |
| Investigation DC 11 | Compare the worn patch on one wheel with the clean rim opposite. Ask Aldwin to move the lever while you watch from the side. | Identify the bent fitting. Apply the established Repair Kit bonus of +1 with `has_tool_kit` for examining the fitting. No item spent. |
| Persuasion DC 11 | Ask what the driver noticed on the last loaded run. “Did it pull to one side when he put the brake on?” | Aldwin remembers having to steer against the pull. He points out the worn side and checks the fitting with you. |

After **any success**, Aldwin recognises the fault and fetches a matching spare from his workshop. That saves the wheelwright a second trip during the overhaul. On a miss the wheelwright checks both sides and brings the right part back. Either way, the full two gold covers labour, wheels, brakes and a professional inspection. Only the wheelwright can clear the wagon for the road.

Aldwin shows you a miller's standing offer of eight copper for a short flour delivery. The time saved on a success leaves room for that run on a local workday after the first Hartwell trip. Margot will confirm it once the wagon passes inspection. On a miss, leave that day for the remaining local collections. The main run opens on time either way. No extra payment or repeat roll.

**Aldwin's condition.** Have him demonstrate it. Someone calling at the old office would have to knock on his kitchen door. He wants the office entrance from the yard reopened, his house and garden kept private, and access to the well and road for life. Include the door work in the fixed repair bill. Ask whether he'd be willing to show Margot the routes he used to work.

> “I'll sit down with you after breakfast,” he tells her. “If anyone knocks before then, it's your wagon.”

For the first three months he'll advise her when asked. After that he can still be her neighbour and friend. No wage, shift, authority over drivers or duty attached to his right to stay. He agrees to leave the offer open. Aldwin gives Margot his written terms to take to the village head. She keeps them with the orders, outside the player's inventory.

### Y2 · Twelve casks going out

**Barolo Market · 35 minutes after normal entry.** Margot has arranged to meet Clarice and Lambert at the covered stalls. She shows you the third grower's note offering two casks delivered to the yard and the Hartwell buyer's written offer. He'll take twelve casks each week at the agreed price from growers on an approved list. Clarice and Lambert speak for their own vines.

> “Are you going to have another six ready next week?” you ask Clarice.
>
> “I hope not. I'd like to keep some for myself.”
>
> Margot turns her slate over. “Clarice told a few people we were looking for a wagon. Have a look at the names on the back.”

The buyer has already approved the growers on her slate. They have enough wine in store to take turns filling the wagon. Six, four and two are the proposed first load. Until Margot confirms a start, everyone keeps selling as usual. If the player takes months to sign, she confirms fresh quantities and names for the opening load during repairs. The weekly booking stays at twelve.

Lambert's lane is too tight for a loaded wagon. He can bring four down to the turning in a small cart if someone meets him on time. Clarice won't let the buyer send her one payment and leave her to settle everyone else's share.

> “What happens when he pays for ten and tells me the other two were sour?” Clarice asks.
>
> “Which two?” you ask.
>
> “Exactly.”

**Settle how the load will travel.** On every route, mark each grower's casks and give each a separate receipt at handoff. The Hartwell buyer checks the marks and seals on arrival, pays each grower directly for accepted wine and pays the yard separately for carriage. A grower answers for sour wine. The yard covers damage in transit. One disputed cask can't hold up anyone else's payment. Give Clarice that answer out loud.

- **Persuasion DC 12.** Walk the growers through one example using their own quantities. Clarice gets 138 copper for her six casks. The buyer pays the carrier another 36. She can be paid without waiting for Lambert's account.
- **Investigation DC 11.** Compare the three promised collection times against the loading order. Point out where to leave Lambert's four so nothing has to be unloaded twice.
- **Athletics DC 11.** With the stallholder's permission, help roll an empty sample cask through the gap between the stands. Use it to demonstrate a single handoff from a small cart. Return it to the stand.

Success gets the growers to agree on a shared collection point and time. On a miss, Margot gets a six-copper quote for help bringing Lambert's four down separately on the first collection. She'll hire the help only if the business opens. After that, Lambert takes the regular slot at the turning. If the first growers change, the arrangement still covers the lower lane. Same receipts and rates on every path.

**Now show the problem.** Margot writes down 72 copper for the outward freight and 80 for the week's costs. She scratches a line under them.

> “Congratulations,” you say. “We've found a way to lose eight copper a week.”
>
> “That's why I asked you to meet me here. See those empty jars?”

### Y3 · What comes back

**Barolo Market · 25 minutes, directly after Y2.** A woman is nesting empty oil jars in straw. Margot introduces her as the merchant who asked about a collection from Hartwell. She buys directly from a press in Hartwell and takes ownership before collection. Her supplier packs the jars. The empty jars here demonstrate how to brace the load and stay at the stall.

The last carrier left her jars behind for a better-paying load. The one before that delivered two cracked jars and still wanted his money. Before the check, Margot offers the first space on every return trip, advance word of delays and payment only for jars delivered intact. Show those terms in writing on every route, effective when the yard opens. The merchant wants to know how they'll make it work.

- **Insight DC 12.** Let her describe the missed collection. Realise the press needs to know who to expect. Suggest leaving the driver’s name and a copy of the reserved space with the supplier before each trip.
- **Persuasion DC 12.** Show her the cost for the current season at two copper per jar. Walk through what she owes if one breaks and how the yard will reimburse her for its contents.
- **Sleight of Hand DC 12.** With permission, brace two sample jars with straw and cord. Let her rock the crate and check that the jars stay apart and the supplier's marks are visible. No theft or inventory check.

Each earlier success cuts the chosen DC by one, minimum 10. Show the connection in speech. Having the spare to hand leaves more time for a test drive after repairs. A shared collection point makes it easier to reach the press on time. On a hit the merchant gives the yard her spare set of wooden dividers. On a miss Margot produces the joiner's eight-copper quote for a matching set. He gets the order after signing. Both plans protect the jars and reserve the same space.

The merchant gives Margot the supplier's standing offer and signs a conditional order for the agreed seasonal quantities. Her current carrier continues until Margot confirms a start. The driver takes the dividers out with the wagon for the press to fit on the return load. The empty sample jars stay at the stall.

**Walk back with Margot.** Offer to go over the figures now at Durnell Yard if open or meet there later. On deferral, keep her business topic at Durnell Yard available independently of its exhausted social choices. She takes the orders. The growers leave with their own copies and the merchant keeps her jars.

## End · Y4–Y7

### Y4 · What does a partner get?

**Durnell Yard · 25 minutes.** Margot has written down what a local driver would charge. There's nothing beside her own name. Let the player notice.

> “You've forgotten someone.”
>
> “Who?”
>
> “The woman doing all the work.”
>
> “I was hoping you'd bring that up.”

She wants a share and the authority to make everyday decisions. Let the player ask about her time and her reasons in either order. After one answer, offer the other question or suggest showing Cellan the oil order. After both, go straight to Cellan. Everyone hears about the two mornings, cover at the barn and her wish to build something of her own.

> “You've got your hands full here already. When would you find the time?”
>
> “Two mornings a week should do it. There's a man here I can train to see the wine wagons off while I'm away.”
>
> “You've given this some thought. What made you want a yard of your own?”
>
> “I like what we do here. But Dad built this place.” She looks down at the orders. “I want to see what I can build with one wagon.”

She's proud of the family business. What appeals to her here is building a service of her own and earning a share as it grows.

Bring Cellan over. Margot shows him the signed order for the return trip. He agrees to have her train an experienced hand to oversee loading on those mornings. She still runs the wine yard. Once hired, the freight driver can collect casks and issue receipts without her. No family staff or customers change hands.

> “I spent years working my way out of the carting business,” Cellan says.
>
> “You did all right out of it, Dad.”
>
> “Well enough to know what you're getting yourself into.” He taps the order. “I wish I'd had that woman buying oil when I was your age.”

Keep his amusement and pride. He built the house over twenty years. Leave the exact year of his last hired run open.

**Trust.** If `ba_sc_ending = "bribed_caught"` and the player declined Ewart's rescue, keep her businesslike. “I remember what you told me about those barrels. If we're doing this, I want Hobart to hear the terms from both of us.” Let the player agree or take time to think. If the player helped Ewart after that lie, she can acknowledge that he kept his word at the quarry. Never expose a successful cover story, treat a refusal as a lie or erase a later wedding kiss. Everyone signs the same agreement.

Let the player ask about **decisions while away**, **a bad week** and **Margot's share** in any order, including after returning to the barn. Retire each question as she answers it. Offer to go over the agreement after any answer. After all three, move straight into it. Cover any outstanding terms once before the decision. Keep the conversation within the same 25 minutes.

| Term | Agreement |
| --- | --- |
| Ownership | You own the yard, wagon, pair, equipment and freight business. You decide on new investment, additional routes, major contracts and borrowing. Margot cannot pledge your assets. |
| Margot | Managing partner, public contact and ordinary signatory. She books loads, hires and pays the driver, buys feed and covers ordinary repairs. She receives 30% of profit after operating costs. She acquires no separate claim on the land. |
| Player | 70% of the same profit. You can review the books remotely and leave the work to her. Your name is on the transfer. Customers need only deal with Margot. Never promise anonymity from Aldwin, Hobart or witnesses. |
| Aldwin | Lifetime occupation of his house and garden, clear well and road access, use of his own door. The business uses the other buildings. He offers advice for the first 90 days. No compulsory labour, rent, ownership share or veto. |
| Downside | Expenses and restoring any operating shortfall come first. No distributions from capital. The business cannot reach into your purse. No guarantee of private visits or romance in the agreement. |

> “If I'm in Dunmow when a wheel breaks, what do you do?”
>
> “I get it fixed.”
>
> “And if someone offers you three more wagons?”
>
> “I send you a letter.”
>
> “Good. I'd hate to come back and find out I'd bought three broken wheels.”

**Take the agreement to the village head** or **keep thinking about it**. Margot explains that Hobart's household can send for her and Aldwin on a working morning. They'll come when called. Nothing is paid. The purchase remains available without repeating the checks. The return order and Aldwin's lifetime use are conditions of this single deal.

### Y5 · Fifty crowns

**Village Head's Hall · 45 minutes to gather everyone, then 20 minutes with Hobart.** Add the purchase to the conditions for `hl_head_show` and to `ba_hl_head_menu` even if the player has exhausted the ordinary topics. While the purchase is available, bypass both early returns to `ba_hall_menu` at the top of the study menu. Use the existing inner door and `ba_hl_head` introduction. Keep other business available.

From 10:00 through 12:00 on a working day, show the price, current purse and full 65 minutes before offering to send for them. Let the player leave without calling anyone. Offer the wait explicitly. On acceptance, Hobart's household sends word to both yards. Advance the clock. Aldwin walks in from the Broadmead road and Margot hands over at the barn before joining him. If it's unsafe to travel, leave the appointment available. Neither waits at the Hall on unrelated visits. Once present, allow 20 minutes for reading and recording the terms. Deferring after the meeting sends both home. A later appointment follows the same process.

Give Aldwin a moment to identify the door, garden and well on the sketch. He keeps the house key. Margot confirms that the repair quote includes an outside entrance to the office. Hobart reads the ownership, retained use and operating authority back to everyone. His job is recording the transfer. No title, monopoly or favour from a noble house. Margot has checked the repair estimates and found a driver and a trained pair available for the opening week. Confirm those arrangements before the player pays. No wages, purchases or work orders begin before the sale.

Show all five amounts, the total, available funds, any shortfall, and the seven-day wait **before** the decision.

- **Buy the yard and fund the business. [50 Gold Crowns]** Available only with the full sum. “Put the yard in my name. Aldwin keeps his home, and Margot can sign for the freight.” The player pays once. Hobart records the sale. Aldwin hands you the yard key and you give Margot the working copy. Keep the keys in prose.
- **Ask Hobart to read the terms again.** No transaction, repeated walk or time charge.
- **Leave the offer open.** “I need to get the money together first.” If fully funded, use “I'd like a little longer to think it over.” They take their papers and leave. Return through the normal Hall menu.

**Completion.** The sale is the one ending. Mark the holding owned and under repair, grant one completion toward levelling and close the purchase objective. Separate the invitation to call at the yard from the money. The player may leave, travel or return immediately to see the work. No forced week of waiting and no second payment.

### Y6 · The first wagon through the gate

**Barolo Freight Yard · seven campaign days after signing, 30 minutes on site.** The gap in the warehouse roof is gone. Someone’s swept the cobbles right up to the doors. Where two planks used to cross the office entrance, you can see a desk and chair.

Distinguish the first dispatch from the first time the player sees it. On opening day, if present for loading, let the player help with the first shipment. On a later date, show a returning wagon, a resting team or the next collection. If the team is away, let Margot show the player the signed receipt from the last delivery or the dispatch entry for a first trip still under way. Never put the only wagon in two places. The accounts start on the agreed day without requiring a visit.

**Preferred opening scene.** The driver's securing the last cask. “That's the lot, Margot. Want to count them?” The driver's copy lists each grower's share. Margot checks the ropes and counts twelve. On the original booking Clarice collects her receipt. Lambert made time to see the first wagon off and has his copy from the turning. The third grower took a receipt on delivery. If the booking changed, use the names and quantities on today's sheet. On subsequent trips the driver hands over receipts at collection. Lambert needn't leave his vines to visit the yard every week.

After the player's choice, Margot gives the driver the word. Aldwin starts towards the gate out of habit, stops, then asks if he can do it. Let him. When the rear wheels clear, he pulls the gates together.

> “I used to complain about the noise,” Aldwin says.
>
> “Changed your mind?”
>
> “Years ago.”

For a late first visit, Aldwin can tell the player he heard the wheels from his kitchen and went out to open the gate himself. The player didn't witness it. If he is past his three months of advising, he is there because he lives there. Keep the small moment even if the player never pursues Margot.

**Give the player something to do.** Checking a receipt or the cask marks still leaves the choice to help with the gate or watch. If you help on opening morning, give Aldwin the other side. During a look around, offer the book and roof in either order, plus the stable on local and rest days. Remove each stop once visited. Go to Aldwin whenever the player is ready or after the last stop. On the return route, asking about the road still leaves time to count the jars or help unload. Keep one 30-minute welcome. Leaving after the welcome keeps the evening invitation available. No fourth skill check or manual shift required to get paid.

**Personal invitation.** Margot offers to celebrate after work. Accept, leave it for another visit, or congratulate her and leave it there. If accepted early, explicitly offer waiting under cover until 18:00 or returning later. No charge for time the player chose to spend elsewhere. Meet at the yard by arrangement even if the wagon is away. Use the same absence check for the Durnell Yard description and choices during appointments, dispatch, the welcome and supper. Arrange the welcome with Margot when she would otherwise be at the barn. Allow ordinary collections from the office without her.

### Y7 · After work

**Drivers' dining room · 45 minutes, optional.** Aldwin goes home through his own gate. Margot has brought bread, cheese and a bottle of Durnell wine. They've spent enough of the day working. Give them a chance to sit down together.

> “I nearly made a fool of myself hiring our driver,” Margot says. “I told him what I'd pay him. He said he'd start in the morning. Then I got halfway across the yard to ask Dad if that was all right.”
>
> “Did you get as far as the barn?”
>
> “All the way to the door. Dad came out and asked what I wanted.”
>
> “What did you tell him?”
>
> “That I'd hired a driver.”

She hired him between signing and opening. This is the first time she's told you that story. Don't repeat it when you call to collect your share.

- Share supper and ask what she wants to do with her first share, or what she did with it if weeks have passed. Let her talk about taking a few days away. The player can offer company, make a joke about whose turn it is to pay, or keep the evening friendly. Let him decline food or wine. A drink alone never feeds him.
- If the wedding ended with a kiss, she may acknowledge it in private. A warm goodbye permits a reference to going out together. Friends or an early departure get a fresh opportunity to express interest. No invented prior date. Let her answer. A first kiss requires an actual invitation and acceptance. Another kiss gets the same care.
- On mutual interest, Margot may invite him back to her rooms at Durnell House. Make the choice to leave together separate from any physical intimacy. His response is spoken. She can explain the outside stair for a player who never saw it. Travel together by the lane, using her invitation at the house entrance. The commercial gate stays shut outside hours.
- **Her rooms, by invitation only.** A private room with a bed, washstand, tub and somewhere to sit. Offer conversation, a bath if wanted, a mutually chosen fade to black, staying overnight or leaving. Going upstairs, bathing, intimacy and sleeping are separate decisions. Always allow a quiet goodnight. A first night carries no promise of exclusivity, marriage or continuing access.
- Keep a natural place for a personal gift in a later visit. No gift shop, repeatable gifting, permanent key or roleplay unlock here. Depart to the Vineyard Roads after a short walk, including the following morning. Nobody wakes in Aldwin's house.

## Investment and return · balance review

### What the live game supports

| Evidence | Consequence for this quest |
| --- | --- |
| [Pellam purchase](../../web/mygame/scenes/timbermouth/barleycross/pellam_farm_deal.txt) | A half share costs 20 gold plus up to 5 for the debt. The competing offer for that entire farm is 30. Thirty for an old commercial site with a retained home and substantial repairs is a credible asking price. The player still has to equip it. |
| [Horse dealer](../../web/mygame/scenes/horse_dealer.txt) | An ordinary riding horse costs 30–36 silver before bargaining. Two animals of that order cost 6–7.2 gold. Eight including matching harness is a reasonable allowance for a trained working pair. This is a proposed team price, not a new price for riding horses. |
| [Holdings](../../web/mygame/holdings.js) | A year is 360 days and settlement happens in seven-day increments. A fresh, unimproved Pellam holding simulated from day 1 through 360 days with no actions returned 664 copper to the owner in each of 100 tested seeds. That is 6.64 gold, about 26.6–33.2% on 25–20 gold. It is one starting configuration, not a forecast for a developed farm. |
| [Roads](../../web/mygame/overworld-data.js) and [caravans](../../web/mygame/caravan-data.js) | The live wagon route from Barolo to Hartwell is 28 miles through Broadmead, legs 5 + 10 + 6 + 7. At the convoy pace of 30 minutes per mile that is 14 hours moving each way. Two road days each way leave three days for collection, handling, rest and contingencies. The route reported no fixed edge toll. The escort fee is pay for a guard, not the freight tariff. |
| [Market rules](../../web/mygame/market.js), [market definitions](../../web/mygame/market-data.generated.js) and [trade goods](../../web/mygame/trade-data.generated.js) | Fresh stock at target depth gives the prices below. The real market can move with stock, local events and trades. Keep the holding out of the player's stock and merchant purse calculations. |

### Where the 50 gold goes

| At signing | Gold | What it buys |
| --- | ---: | --- |
| Aldwin's sale | 30 | Land, working buildings and the unused wagon as it stands. Retained residential rights written into the sale. |
| Works | 5 | Warehouse roof, secure fittings and separate office entrance. |
| Wagon overhaul | 2 | Wheels, brake, harness points and professional inspection. No second purchase of the same wagon. |
| Team and harness | 8 | Two trained draught animals, matched tack and traces. |
| Operating fund | 5 | 500 copper for working expenses and contingencies. At 80 copper per week it covers six full weeks of costs with 20 left. |
| **Minimum opening investment** | **50** | **5,000 copper in one confirmed transaction.** |

No check, friendship or earlier favour lowers this floor. The five-gold fund remains business capital, never a withdrawable reward. The purchase gives the player one usable loading bay and one team. A second team would need more working capital, a driver, equipment and enough orders. The unused stable space is a reason to want to invest again. Don't sell improvements before there's a use for them.

### Who pays the freight?

Normal quotes checked with `Market.init` and `Market.describe` on the generated definitions, in copper per unit. Ask is the price the player pays. Bid is what the market pays the player.

| Good | Barolo ask / bid | Hartwell ask / bid | Proposed private order |
| --- | ---: | ---: | --- |
| Wine cask, `wine` | 27 / 21 | 32 / 24 | Grower receives 23 plus 6 freight charged to buyer. Delivered cost 29. |
| Olive oil jar, `oil` | 19 / 14 | 17 / 12 | Supplier receives 14 plus 2 freight charged to buyer. Delivered cost 16. |

A player buying Barolo wine for 27 and selling it to Hartwell Market for 24 would lose three copper before travel. Oil in reverse also loses three. The holding earns its income by delivering pre-sold goods. The growers gain two copper over the ordinary local bid and the Hartwell customer saves three against the usual ask. The oil supplier and Barolo customer have the same respective margins. The buyer pays the freight as a separate line on the bill. Clarice never fronts anyone's fee.

**A normal outward trip.** Clarice's six casks earn her 138 copper, Lambert's four earn him 92 and the third grower's two earn 46. The buyer pays 348, of which 276 belongs to the growers and 72 to the carrier. On 24 jars the Barolo merchant pays 384, of which 336 belongs to the supplier and 48 to the carrier. Only 120 copper enters the freight accounts. No invented sale of player inventory.

The trade catalogue assigns weight 20 to a cask and 3 to a jar. Twelve casks weigh 240. Even 28 jars weigh 84 before packing. These are different legs. The 12-cask limit is an operating assumption for one wagon, not a new player carrying limit. Jar orders are limited by demand and safe packing.

### Weekly accounts

All rates below are proposed. Quote the 72 out, 48 back and 80 costs as an ordinary example. Show the current season on the actual offer.

| Ordinary week | Copper |
| --- | ---: |
| 12 casks × 6 | +72 |
| 24 jars × 2 | +48 |
| Driver, six paid days × 8 | −48 |
| Feed for two animals, seven days × 2 total | −14 |
| Driver's road allowance and overnight stops | −8 |
| Wheelwright, shoeing and routine maintenance | −6 |
| Yard dues and ordinary supplies | −4 |
| **Operating profit** | **40** |
| **Player / Margot** | **28 / 12** |

The driver earns a full labourer's day rate, above the live farmhand's 35 copper per week. Margot is putting a few mornings a week into one wagon and retaining her family duties. Her 12 copper in an ordinary week is an initial share, inadequate as a full-time manager's only income. She should say so. This makes further investment personally meaningful.

Use the season at the **start** of each complete seven-day period, via `Holdings.seasonOf`. Keep the Hartwell buyer's twelve-cask booking constant. The growers filling it rotate. The individual amounts in the offer are examples. Oil orders vary with seasonal demand under this first contract. No live shelf drain, speculation, random insolvency or need for the player to intervene.

| Season | Return jars | Revenue | Net after 80 | Player share before carrying fractions |
| --- | ---: | ---: | ---: | ---: |
| Spring | 24 | 120 | 40 | 28 |
| Summer | 26 | 124 | 44 | 30.8 |
| Autumn | 28 | 128 | 48 | 33.6 |
| Winter | 18 | 108 | 28 | 19.6 |

**First week only.** Inspection success adds 8 copper for one local pickup with no extra road day. A collection miss costs 6 for handling. A return-order miss costs 8 for dividers. Apply once before the split. Best adjustment +8, worst −14. Even a winter opening with three misses leaves 14 copper to split. A successful check can never leave either party worse off.

**Return test.** I modelled the proposed schedule across all 360 starting dates using the live season function. For each week add the season's net to cumulative profit, then take the whole copper in 70% of that total. The first 360 operating days settle 51 weeks. Three days carry forward. Before the one-off adjustments, the player's share ranged from **14.22 to 14.36 gold**, averaging **14.28**. That's about **28.6%** on the full 50 gold. Recovering the initial outlay takes **1,225–1,281 operating days**, about 3.4–3.6 game years, plus seven days of work before opening. This measures cash distributions only. The player still owns the property.

At 28 copper in a typical week it takes roughly 18 weeks to accumulate another five gold. Paying for additional capacity out of adventuring money will move things along considerably faster. Keep growth optional. The owner who never returns still has a viable small business.

## Systems and content handoff

### Where the holding fits

The live [holding definitions and accounting](../../web/mygame/holdings.js) enumerate holdings, but `runWeeks` currently adds eggs and field income, puts aside a tenth, halves the balance and handles farm stock and land tax. [The panel](../../web/mygame/holdingspanel.js) discovers owned entries and totals the last four weeks, waiting cash and lifetime earnings. Its detail view assumes crops, livestock and buildings. Adding a row by itself would give incorrect money and the wrong screen.

- Proposed ID `merriden_yard`, display **Barolo Freight Yard**, tile `nv`. Use `ba_yo_owned`, `ba_yo_purchase_day`, `ba_yo_open_day` and `hold_merriden_yard`. Distinguish the player's freight operation from House Durnell everywhere. There's no need to name a parent company.
- Keep `Holdings.settle`, `state`, `markSeen`, `collect` and the panel summary. Give the yard its own weekly calculation, state creation, reporting and detail view. Keep Pellam's current results identical. No eggs, mill rent, land-in-kind deductions or second 50/50 split on freight. The weekly allowance already includes yard dues.
- Initialise on purchase, anchored to **purchase day + 7**, even if the player first opens Holdings months later. Before then show “Under repair” with days remaining. Settle completed weeks only. The first distribution is due on purchase day + 14. Neither the purchase nor the optional first visit pays a partial week.
- Keep the 500 copper operating fund separate from distributable earnings. Use integer tenths for the split. For net `n` and prior remainder `r`, owner receives `floor((7*n+r)/10)`, carry `(7*n+r) modulo 10`, and credit Margot with the balance of actual copper. Preserve the remainder through collections. The sum of both shares equals net on every settlement. No floating money.
- Each weekly entry records start day, loads, outward and return fees, one-off adjustments, costs, net, Margot's amount and the player's `share`. Preserve `held`, `total`, `weeks` and a since-last-visit report. Show the route, working team, next settlement, earnings and costs. No remote withdrawal by opening the panel. Collect from the yard office under its own transaction lock. A collection clears waiting coin only. Settle before reporting or collecting. A redraw cannot collect twice.
- Use a signed copper amount through `economy currency_add` with the existing currency transaction guard. Compute available value as `100*gold + 10*silver + copper` at display **and** confirmation. Require the agreed stage and at least 5,000 copper. Deduct 5,000 once, initialise the holding once, set ownership and retain the receipt. Failure to meet the price changes no money, flags or dates. No payments to individual suppliers on top.
- Route the ordinary freight through accounting. No inventory transfers, new mount slots, borrowed party equipment, simulated walks by the player, market refreshes, new stock, harvest actions, or off-screen dice checks. The first route is a booked service. Don't turn price changes on the player's own trades into a second payout.

### Scene, journal and mechanics

- Proposed scene `Langston/barolo/a_yard_of_our_own.txt`, prefix `ba_yo_`, journal `barolo_a_yard_of_our_own`. Register through the normal scene, startup and compile workflow at implementation. No migration layer. Use a local destination off the Vineyard Roads and a return to `ba_vr_hub`. No separate overworld tile or fresh wedding arrival.
- Maintain one stage per commitment. Unseen → enquiry → inspection complete → orders confirmed → terms agreed → owned. Keep the three check results, dates, whether the reopening scene was seen, celebration disposition, actual food, bath, kiss, intimacy and overnight choices separately. A skipped scene never creates personal history. No relationship score. Use the market agreement day and purchase day to settle the opening cast once. Within seven days of the market meeting the growers confirm the proposed first load. After that use a fresh list of growers. The driver takes the same twelve casks in either case. A late visit never resets that list or the weekly clock.
- Journal starts when a visit is accepted. Suggested goals in order are “Inspect Merriden's Freight Yard with Margot”, “Meet Margot at Barolo Market”, “Agree how you'll run the yard” and “Take the agreement and 50 gold to the Village Head's Hall”. Only display the next goal after hearing it. After signing, report repairs and the invitation through the holding and location choices. No permanent active quest waiting on a date.
- Add `count_finished_a_yard_of_our_own` to `character_progression refresh_quests_finished`. Count ownership once during each rebuild and call `refresh_level_up_progress` on signing. No credit for a viewing, repairs, reopening, first load, collection or romance. No free Heroic Inspiration, XP or new training requirement.
- Three ordinary `dice_engine roll_skill_check` calls across the quest. Use standard Guidance, skill proficiency and Heroic Inspiration. One selected check per beat. Keep results stable through page redraws. Show DC hints when enabled. The Repair Kit is the existing reusable item. No new spells, damage, healing, combat, allies or terrain.
- Use unique time advance IDs, the current `Langston/barolo/barolo ba_walk_time` calendar and neglect path and `calendar calc_exposure` for actual exposed minutes. Keep fatigue, deadlines, timed bookings, hunger and death active. Use the wedding's guarded free-food helper pattern for one actual supper. Follow [The Red Stave](../../web/mygame/scenes/Langston/barolo/red_stave.txt) for wash and sleep handling, including `calendar resolve_sleep` after eight hours. Set a distinct sleep location and return through the outside stair. Never spend a rented room night or award a second rest.
- Lorebook updates go in `lorebook-langston.js` for Barolo, Aldwin, Margot, Clarice and Lambert as warranted. Ownership is a private fact known to the parties and Hobart. Public village text can say the yard is operating again when observed. Keep intimate history out of public entries and routine trading dialogue. Preserve earlier Ewart outcomes.
- The Holdings panel, office and journal must function for an owner without Pellam Farm, a farm owner who has never met Margot, and an owner of both. Keep urgent jobs and the existing Durnell, market, hall and farm choices available.

### Places and scenery

Use the normal light blend, district heading and ambience for each actual location. The four new pairs are registered. Reuse the counting-house office at the desk. Keep the wagon, cargo and driver in the prose so the same yard can serve every visit.

| Scene | Key and staging |
| --- | --- |
| Durnell Yard, Vineyard Roads, Barolo Market and Hall | Existing `barolo_durnell_yard`, `barolo_vineyard_roads`, `barolo_market`, `barolo_village_heads_hall`. Use the live hub on entry, including the ordinary village street between stops. |
| Merriden's Freight Yard | `barolo_merriden_yard_old` day/night. Gate bell, broad cobbled turn, house and garden on one side, carriage shed and stable opposite, damaged warehouse roof at rear. Use this image for the inspection and during repairs. Switch the heading on purchase and the artwork on reopening. |
| Barolo Freight Yard | `barolo_merriden_yard` day/night. Same camera, stones, house and well. Repaired roof and swept loading space. Office and warehouse doors open by day and close at night. Use the desk detail only when the door is open. No fixed wagon, livestock, people or cargo that could contradict the run. |
| Freight office | Reuse `generic_counting_house_office` day/night. Stay at the dining-room threshold on inspection. Show the desk and open books for working visits. |
| Drivers' dining room | `barolo_merriden_dining_room` day/night. Long benches, stone hearth and worn table. Private kitchen beyond, out of sight. Keep sound distinct from a busy inn. |
| Margot's rooms | `barolo_margot_rooms` day/night. Upper floor over the yard, private bed, washstand, chair and tub. Approach via the established outside stair. No use of the Durnell kitchen for a bedroom. |

Both yards use the Vineyard Roads ambience. Save harness and wheel cues for scenes with a team present. The dining room and Margot’s rooms have quiet interiors with hearth sounds. No permanent gallery of guests, music from the wedding or new public access to Durnell House.

## Reward and size

- One player-owned, income-producing holding with a manager and a finite startup budget. No sale commission, cash prize, free personal wagon, free steed, regular lodging at Aldwin's house or automatic business with the nobility.
- The optional personal conclusion can deepen an existing romance or begin one. Friendship gives exactly the same authority, terms and income. Keep roleplay locked until the final scripted Margot quest.
- **Estimated 17–21 screens** through acquisition and opening on a direct visit, plus 3–5 for a private evening and overnight. Roughly 36–44 authored pages including alternatives. These are planning estimates. Exclude normal hub travel and deliberate revisits. Use short same-place exchanges and put the player's words or actions after each selection. No button for every calculation, signature, sip or gate.

## Step 2 self-audit

### Sources and who knows what

| First use | What establishes it | Later limit |
| --- | --- | --- |
| Y0, both invitation histories | Clarice shows Margot the order and asks for a carrier. Margot knows Lambert's order and adds the third grower's two. Cellan remembers Aldwin's route. | After a delay establish a fresh order before counting the casks. Keep the loan private and make no assumption about the player's wealth. |
| Y0, Merriden's Freight Yard | Kitto introduced you by name to Aldwin. Margot named the yard and recalled visiting with her father. Aldwin described the Hartwell and Langston wine runs and his wish to sell. | Only the roof question permits an early repair callback. Margot's visit explains her new estimates. No private Aldwin conversation invented at the wedding. |
| Y1 | Aldwin shows the entrances, spare wagon, house, garden and roof. He says what he wants to keep. Each approach produces evidence or defers to a professional. | No one guarantees the wagon is safe from a visual inspection. Hobart hears the conditions from Aldwin himself at Y5. |
| Y2 | Clarice and Lambert speak for themselves. Margot shows the third grower's note, the buyer's weekly offer and her list of other growers. | Separate wine quality from damage on the road. Only mention the stool and Lambert's mother if the player heard the growers' story. |
| Y3 | The merchant identifies her goods, supplier, packing and concern. Margot explains why the return rate covers the week's costs. | Talk about a conditional order until the team is ready. No person in Hartwell has met the player by implication. |
| Y4–Y5 | Cellan sees the oil order and agrees to cover at the wine barn. Margot proposes terms. Hobart hears them directly when everyone arrives. | Cellan commits no teams or sales. The owner's name stays on the roll. The profit split remains private. |
| Y6–Y7 | Witnesses see the actual departure or hear an account. Margot tells the player about the rooms if needed. | Only the two adults know what happened in private. No report of breakfast, dancing, a kiss, employment or an overnight stay without the matching event. |

### Time, weather and routes back

| Beat | Clock and interruption rule |
| --- | --- |
| Y0 | Normal road and yard walks first. Recheck hours on arrival and selection. Conversation 10 minutes. On a closed day leave the topic available. |
| Y1 | Begin the trip by 15:30 while Durnell Yard is open. 10 + 15 + 50 + 15 = 90 minutes from Durnell, 80 from the Roads. In the 50 on site, allow 15 for grounds, 20 for wagon, 15 for terms. Last return 17:00. No overnight wait at the property. |
| Y2–Y3 | Market hours via `ba_hours`, working day, 08:00–15:00 on selection. Quote the full hour up front. Both discussions are at the same covered stall, 35 + 25. Return to the market. To continue to Y4 use normal walks through the village, the Roads and the yard. |
| Y4 | 25 minutes. Check `ba_dy_hours` on arrival, finish before ordinary close, defer otherwise. The player can seek Hobart on a different day. |
| Y5 | Check `ba_hall_hours` after the 5-minute walk, then normal 5 minutes to Hobart. Request the meeting 10:00–12:00. Allow 45 minutes for the messages and walks, then 20 for the meeting. Latest finish 13:05. Check funds at confirmation. No second time charge on rereading. |
| Works and Y6 | Open on purchase day + 7. Allow 15 minutes each way from the Roads and 30 minutes for the welcome. Ordinary visits 08:00–16:00 on working days. Extend visits through 17:00 on a working return day. Allow ordinary collections independently of the welcome. |
| Weekly route | Day 0 dispatches at 09:00. For early visitors, offer a timed wait until 08:30. From 08:30 through 09:00 join loading in progress or see the wagon leave. Use the rest of the 30 minutes for the gate and office. After 09:00 the team is away. Days 1–2 away. On day 3 the wagon returns at 16:30 after the last 15 miles from Broadmead. Offer a timed wait to see it arrive. A welcome starting at 16:30 finishes at 17:00. Later visitors see the team back. Days 4–6 cover local work, the optional first-week flour job and rest. |
| Y7 | Dinner by arrangement at 18:00, or on arrival through 20:00. Show any wait and offer to come back. 45 minutes together. Roads back 15 minutes, or 25 to Durnell House via the lane. Allow 15 minutes for private conversation, 30 for a bath, 30 for intimacy if chosen and eight hours for sleep only if chosen. Ten minutes from the house back to the Roads. Check current light and weather on every move. |

Hobart's Hall closes on Hallowday. A sale on a working day means opening and every weekly dispatch fall on that same working weekday. No opening shift is needed. The public office closes on Hallowday even when the wagon is travelling or due home. The driver can stable the team through the working gate. Give him a local day off if Hallowday falls on the road. Keep one rest day and six paid days each week. A closed visit offers the next working day. Use elapsed time for both the wagon and the accounts.

**Weather.** No forced outdoor meeting in empty streets or dangerous weather. During rain examine the wagon under the shed, use the covered market and keep paperwork indoors. If conditions turn dangerous during a committed visit, finish safe conversation under cover. Defer exposed work with progress retained. Offer a safe wait with cost shown or the normal return under travel rules. No repeat check or fresh investment. Winter is eligible. Opening Holdings during a blizzard must leave historical weeks unchanged. Seasonal averages allow for routine delays. No combat weather or spell conflict.

### Shared pages and physical continuity

| Join | Incoming route and what changes |
| --- | --- |
| Y0 | Rescue completed, Margot previously invited you. She can mention bringing you only if you attended. |
| Y0 | Rescue declined and news heard, Kitto offered a drink and Edlyn asked you to stay. Margot never claims to have invited you or thanks you for saving Ewart. |
| Y0 | Left before vows, both families still know you helped. Omit all celebration callbacks. |
| Y1 | Immediate trip, Margot walks from Durnell Yard. |
| Y1 | Deferred visit, meet at the turnoff. Omit the first ten minutes and the repeated introduction. |
| Y1 | Prior roof question, let the player recognise the problem. |
| Y1 | No roof question, Aldwin points it out. The same quote covers both. |
| Y2 | Any successful approach, Aldwin provided the matching spare. The flour pickup awaits clearance and a local workday. |
| Y2 | Wagon check missed, allow a second wheelwright visit in the overhaul. No early booking or player repair. |
| Y3 | Growers agreed, show their collection order. |
| Y3 | Growers couldn't agree, Margot has a six-copper quote for first-week help. No wages due yet. |
| Y4 | Return check succeeded, the oil merchant supplies the dividers. Her supplier packs the jars in Hartwell. |
| Y4 | Return check missed, the joiner provides them. Same supplier, terms and customer. |
| Y5 | Introduce Hobart if needed. A servant fetches both parties only on request. Recheck the clock after the wait. |
| Y5 | Returning or short of funds, show the same price and current balance. No second signing. |
| Y6 | Use the current loading sheet. On a first dispatch the original growers appear only if their loads were reconfirmed. Later dispatches use that week's growers. |
| Y6 | Team away, use the office and the dispatch record. No driver on the premises. |
| Y6 | Team back or resting, driver can be present. Never describe an earlier unseen departure as witnessed. |
| Y7 | Company only, leave with the existing business and no promise. |
| Y7 | Private invitation declined, part at the dining room. No room access. |
| Y7 | Invitation accepted, enter by the outside stair. Separate consent for every further activity. |

**People and props.** Clarice takes her letter home. All three Durnell wagons carry the family's own goods. No one borrows them. The empty test cask and sample jars stay at market. No real customer stock moves before the sale. Twelve casks travel outward, the agreed seasonal jars come back. The hired driver is the only paid driver on this wagon. The same two draught animals make both legs. Aldwin's home and garden are never used as cargo space. His keys, access and privacy survive the end of his advisory period. Margot arranges cover when away and keeps the working papers. Other companions do not enter her rooms.

### Sequel flags and offers

| Live source | Read and consequence |
| --- | --- |
| [Wedding](../../web/mygame/scenes/Langston/barolo/a_wedding_in_barolo.txt), no approach | No fixed visit or completed favour. Only a later eligible wedding can open V. |
| Declined at gate or tables | `ba_aw_favour = declined`. No Aldwin introduction, no V. No retrospective rescue or alternative property hook. |
| All successful final checks | `ba_aw_favour = together`. Kitto and Godfrey planned to sit together. The private conversation may have been reported to the player. |
| All missed final checks | `ba_aw_favour = apart`. Godfrey stayed with the growers. Still a completed favour. Don't invent reconciliation. |
| Both completed routes | `ba_aw_knows_yard`, `ba_aw_visit_day`, `ba_aw_left`. The player met Kitto, Edlyn, Rufin, Elfrida, Clarice, Lambert, Aldwin and Godfrey. Kitto introduced the player to his grandfather and father by name. Margot and the growers saw the player at the cart. No assumption everyone in Barolo heard a name. |
| Optional wedding choices | `ba_aw_asked_yard` covers the roof. `ba_aw_attended` covers the ceremony. `ba_aw_supper = growers` permits the stool story. `ba_aw_moment` is `none`, `company`, `friends`, `warm` or `kiss`. Use `ba_aw_kiss` for the actual kiss. No relationship inferred from the earlier joke. |
| [The Last Wagon Home](../../web/mygame/scenes/Langston/barolo/last_wagon_home.txt) | `ba_lw_finished` permits Margot's own invitation at IV. `ba_lw_declined` with `ba_lw_news` means Kitto's invitation. `ba_lw_meal` permits recognition of the outside staircase, never previous entry upstairs. No Ewart appearance or job change. |
| Hall and yard | `ba_know_head` supplies the name, `ba_hl_head_opened` the prior meeting. Preserve normal yard hours and absence handling. Do not reopen completed questions, remove a message from Cellan or require any unused social topic. |

**Offers.** Seeing the property doesn't authorise a purchase. Discussing a partnership doesn't spend money. A purchase doesn't book the player's week, commit him to an escort or accept an evening. The invitation can be deferred or declined. No affection or business penalty. One ending, no debt path, no unpaid compulsory labour, no roleplay unlock.

**Review gates.** Test 4,999 and 5,000 copper, mixed coins, replay before and after signature, deferred access, a first visit after several months, all eight pass/miss combinations, all four seasons, closure and overnight paths. Test the caught lie with rescue and refusal, a delayed signing with fresh growers, an exhausted Hall menu, the latest appointment, a Hallowday return and visits either side of 16:30. Compare four weekly visits against one 28-day catch-up. Collect twice. Test separate and combined holdings. Confirm threshold credit once and preserve Pellam results. The proposed service fees and weekly costs are balance assumptions. No exception to the design rules is requested.

**Stop at Step 2 for review.**
