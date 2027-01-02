# Margot Durnell and the Barolo quests

Parts I–V are live. [The Winter Run](../drafts/the_winter_run.md) is at playable draft. The [remaining pitches](../Random%20Quest%20Ideas.md#margot-durnell-and-the-freight-yard) take Margot and the player through the harvest dinner, Garran's separate press purchase and the Dunmow contract. VIII ends the scripted story. Margot can be both a business partner and a lover. Neither a date nor a business agreement implies a long-term romantic commitment.

## What the story is about

Cellan started as a carrier. Today House Durnell buys grapes and wine from growers, makes its own wine and sells under the Durnell mark. Its teams collect what the house buys and deliver what it sells. Margot runs the wine yard and stands to inherit it. At Barolo Freight Yard she manages carriage for people who already have buyers. They keep the proceeds of their sales. The player's business earns a delivery fee.

Give Cellan a good reason to want land. When he was a driver, a bad season meant other people decided whether he ate. He wants his daughter to own something people will always need. Margot remembers those years too. She knows exactly which families will go hungry if he sells the teams. Both pride and affection should come through when they argue.

The personal story starts with a much simpler question. Would Margot still ask you to come over if she had no work for you?

## Earlier choices that change later quests

These are findings and proposed revisions. The live scenes and the playable draft still behave as described below.

### Where the rest of the chain can disappear

**1. A Wedding in Barolo. Fix the two goodbyes first.** [Walking past the gate](../../web/mygame/scenes/Langston/barolo/a_wedding_in_barolo.txt#L43) allows another day. Starting the conversation records the wedding date. [Wishing them well](../../web/mygame/scenes/Langston/barolo/a_wedding_in_barolo.txt#L149) or [leaving the family to it](../../web/mygame/scenes/Langston/barolo/a_wedding_in_barolo.txt#L244) then records a declined favour. The wedding cannot recur. You miss [Aldwin's introduction to the yard](../../web/mygame/scenes/Langston/barolo/a_wedding_in_barolo.txt#L458), and [V requires both knowledge of the yard and a resolved favour](../../web/mygame/scenes/Langston/barolo/a_yard_of_our_own.txt#L29). No later quest supplies either. A polite goodbye costs the entire business and the rest of Margot's story.

- Show the time commitment on the road before fixing the date. Let players carry on and come back another day. Once they join the preparations, play through the favour and Aldwin's introduction. Keep both seating results and the [early departure afterwards](../../web/mygame/scenes/Langston/barolo/a_wedding_in_barolo.txt#L813). Nobody has to attend the ceremony, dance or meet Garran.
- For old saves that already left, give Kitto one chance to introduce Aldwin at a later delivery. Establish the missing facts in person, then join V. Preserve what the player actually did at the wedding. Simply removing the favour check would leave the player talking about people and a property they never met or saw.
- Checked the yard offer directly with the wedding on day 22. A declined favour with no yard introduction stayed closed on days 29 and 220. Both seating outcomes with the introduction opened on day 29. The existing closed-offer test also covers a declined favour with knowledge of the yard.

**2. The False Mark. Separate preparation, retreat and betrayal.** Both [yard access](../../web/mygame/scenes/Langston/barolo/vineyard_roads.txt#L41) and [the next rescue](../../web/mygame/scenes/Langston/barolo/last_wagon_home.txt#L18) depend on one of two successes. Changing the yard gate alone cannot restore the chain.

| Decision | Current consequence | Recommended revision for new play |
| --- | --- | --- |
| [Ask for time to check your gear or decline](../../web/mygame/scenes/Langston/barolo/false_mark.txt#L128) | Returning at dusk or later [loses the shipment](../../web/mygame/scenes/Langston/barolo/false_mark.txt#L1533) even if you never agreed to the job. | Put the preparation choice before the dated emergency. Start the urgent events and their clock together when you commit. Keep the pressure of that night. |
| [Flee the barn fight](../../web/mygame/scenes/Langston/barolo/false_mark.txt#L1235) | You return without proof and the same permanent failure follows. | Let retreat cost the fee and the sale. Require you to earn the road's reopening, for example by getting witnesses to the watch and returning with help. Rejoin the existing outcome where the buyer left. |
| [Pocket Pym's eight silver](../../web/mygame/scenes/Langston/barolo/false_mark.txt#L1143) | Cellan loses two teams and the family shuts you out. No further story follows that betrayal. | Remove the permanent sell-out from new play. Let a player pretend to take the deal to get Pym talking in front of a witness. Keep the risk of exposure. An actual betrayal on an old save still happened. |

Old saves with a lost shipment need a credible way to make amends before III. Check what was recorded before writing that scene. The shared `failed` result alone cannot tell Margot whether you fled or came too late. Never turn an actual sale to Pym into a secret ruse after the fact.

### Where the story continues but the writing multiplies

- **III, declining the rescue.** [Sending another man](../../web/mygame/scenes/Langston/barolo/last_wagon_home.txt#L115) costs the completion, requires a later street report and creates a [different wedding invitation](../../web/mygame/scenes/Langston/barolo/a_wedding_in_barolo.txt#L28). Kitto invites you when you meet him bringing in a bench, even if you only step aside. This repairs the motivation, but the whole detour leads to the same favour. For new play, let the player pass before Brindle returns. Once they approach and the rescue begins, let them decide how to get Ewart out. Preserve Kitto's invitation for existing refusals.
- **III into VI, Ewart's injury.** Driving or teaching matters to Ewart and to Margot. Keep that consequence. It already changes the [wedding conversation](../../web/mygame/scenes/Langston/barolo/a_wedding_in_barolo.txt#L1215) and the [middle driver throughout the trip](../drafts/the_winter_run.md#L655). For later journeys give Saul a regular team under either history. Ewart can still be his mentor whether he drives other routes or teaches full time.
- **II into VIII, two merchants for one job.** Keep the [spring order won or lost](../../web/mygame/scenes/Langston/barolo/durnell_yard.txt#L177) in Durnell's books. The [earlier suggestion for two contacts](the_winter_run.md#L401) is superseded by the [current pitch](../Random%20Quest%20Ideas.md#an-offer-from-dunmow). Golding recommends Margot to one new freight customer in every case. No invented prior introduction, second negotiation or change to the family's wine sale.
- **V into VI, supper out of order.** A player can first kiss Margot at Broadmead and then return for [V's supper](../../web/mygame/scenes/Langston/barolo/a_yard_of_our_own.txt#L1940). The live supper currently checks only the wedding kiss. [VI's implementation checks](the_winter_run.md#L430) already call for recognising that later kiss. Keep the wedding memory specific to the wedding and use actual shared history for “again”. No new relationship status is needed.

### Consequences and personal choices worth keeping

All five endings of I feed II through [Cellan or Hobart](../../web/mygame/scenes/Langston/barolo/false_mark.txt#L56). Keep their different knowledge and reactions near the theft. Both wedding seating outcomes earn the introduction. V's [fifty-gold purchase](../../web/mygame/scenes/Langston/barolo/a_yard_of_our_own.txt#L1395) can wait. The same principle applies to Garran's press. Visits, romance and intimacy remain personal choices.

In [VI's draft](../drafts/the_winter_run.md#L1938), losing a cask costs the bonus and the winter order. That loss matters to the family. Both versions still pay the drivers, earn Golding's reference and reach the Vineyard Roads. VII needs only the completed return.

**Proposed change before VI goes live.** The [revised pitch](../Random%20Quest%20Ideas.md#the-winter-run) would also keep the winter work the same. If adopted, change Whitcomb's original terms, the signed agreement, the homecoming and the recorded result together before implementation. Until then the draft still has two histories.

## What carries forward from the live game

Margot meets you by name in [The Sour Casks](../../web/mygame/scenes/Langston/barolo/sour_casks.txt). Keep its five endings distinct. The first three lead to Cellan's offer in [The False Mark](../../web/mygame/scenes/Langston/barolo/false_mark.txt). The last two lead to Hobart's.

| First ending | What Margot knows | What should carry forward |
| --- | --- | --- |
| `turned_in` | You brought Giles back. He's working off his debt. | She trusts you with her people. Giles can be working in the yard. |
| `quiet_leverage` | Giles named the buyer and his routes. Margot warned both houses. | Maelin has already thanked her. Give Margot some credit at the dinner. |
| `bribed` | She believed your explanation about the barrels. | A shortage can prompt questions. It can't tell her you took money. Keep the truth private unless you tell her. |
| `bribed_caught` | She caught you lying about the barrels. | She can confront you about the lie. She needs evidence or an admission to know about the money. |
| `escaped` | You failed to stop the theft and told her what happened. | Drop Cellan's accusation that you lied on this route. A failed job and a betrayal deserve different reactions. |

### Durnell Yard access

The live game checks `ba_durnell_open` on the [Vineyard Roads](../../web/mygame/scenes/Langston/barolo/vineyard_roads.txt). Quest credit alone doesn't open the gate.

| Second ending | Current result | Proposed continuation |
| --- | --- | --- |
| `ruined_public` | Both patrons leave the yard open. Cellan lifts the ban on Hobart's route. The buyer signs for spring in the yard follow-up. | Margot has a business contact in Dunmow. Keep the existing contract. |
| `cleared_force` | Both patrons leave the yard open. On Hobart's route Margot personally welcomes you back. The buyer fled and ignores Cellan's letters. | Let Margot approach you in public. Keep the lost sale and the bailiff's questions. |
| `sold_out` | Pym pays you, Cellan sells two teams and the gate closes. | Retire the permanent bribe choice for new play. Preserve the betrayal in existing saves. |
| `failed` | Retreat from the barn or a missed deadline costs the shipment and closes the gate. | Move preparation earlier and give retreat a cost and a way back. Keep it distinct from accepting the bribe. |

**Access and trust.** After either success, III starts on the Vineyard Roads outside Durnell Yard. The gate is already open. Margot remembers a lie she caught and an honest failure differently. On Hobart's route the player may first meet Cellan when asking about the delivery.

**Concealed bribe.** Margot believes the oak explanation. The player can return from the Vineyard Roads after passing up the [market incident](../../web/mygame/scenes/Langston/barolo/market.txt), or revisit Cellan before dusk after postponing his offer. Opening the gate gives him no knowledge of Giles's role. No later scene should assume a confession.

The young driver at the bridge can describe only what he witnessed. Check whether he was freed, came to the barn or was hurt before using his story.

## Revised direction for the eight parts

| Part | Keep | Change |
| --- | --- | --- |
| I. The Sour Casks | Margot's first shipment under her own supervision. | Establish why her judgement matters to her. Let the existing theft carry the scene. No flirtation needed. |
| II. The False Mark | The threat to the wagons and Cellan's gamble. | Keep the loan private unless learned. If you missed it, Margot can tell you herself later. A public victory earns business. A violent one still saves the drivers' livelihoods. |
| III. The Last Wagon Home | Margot takes you out to find the older driver who taught her. | Brindle finds Margot at the turnoff for Durnell Yard. Ewart can return to driving or teach in the yard. Existing refusals require news in Barolo before IV. |
| IV. A Wedding in Barolo | Bring Kitto and Godfrey together at Edlyn's family vineyard. | Kitto delivers Durnell wine. Meet Aldwin when he brings benches from Merriden's Freight Yard. Both seating outcomes and an early departure after helping lead to V. |
| V. A Yard of Our Own | Give growers with their own buyers a weekly wagon to Hartwell. | Buy Aldwin's yard for the agreed fifty-gold investment, keep his home private and arrange the return oil order. Cellan recognises his old trade. Margot manages both yards with separate staff. |
| VI. The Winter Run | Deliver three wagonloads of Durnell wine to a prospective winter buyer. | A bolting team puts the other wagons at risk. Keep the regular freight wagon on its own run. |
| VII. A Place at the Table | Maelin wants a guaranteed sale for surplus grapes in return for settling a boundary. | Limit how much fruit must reach the wine barn in one morning. Keep the existing purchase promises and track the effect on later harvests. |
| Garran. The Lower Lane Press | Growers need space for the wine they keep. | Buy the press and cellar before VIII. Garran manages them. Leave the purchase available until the player can pay. |
| VIII. An Offer from Dunmow | A merchant offers to pay for space and local distribution at Barolo Freight Yard. | Protect the regular run. Sign one deal together when ready. Margot extends a standing invitation to friends and lovers alike. |

### Connections worth keeping

- **The rescue.** Make the older driver a different person from the young captive. Margot handles the team and rigging while you reach him. If his injury ends his driving days, he can teach the younger drivers and still be at the wedding. Never offer Margot's bed as payment.
- **The wedding.** Garran told Clarice he thought Cellan wanted him as a son-in-law. Margot can correct him herself. Ask whether she wants a friend beside her, a real date or help playing along for a laugh. Give the player who turns down a dance something equally personal, like sharing the cake Edlyn saved for Margot on the terrace. A mutual kiss can be scripted here. It doesn't open roleplay or commit anyone to sex.
- **The road.** The Durnells are trying to secure a winter wine order. Let the drivers introduce Margot to the buyer's usual carrier in Hartwell. He can recommend her even if the trip costs more than it earns. Keep the evening at Broadmead for friends or sweethearts.
- **The family connection.** The [Western Vale plan](../WESTERN_VALE_NOBILITY_PLAN.md) makes Milo Falwick, the Viscountess's consort, Cellan's cousin. Let Cellan offer a letter of introduction for Hartwell. Margot might gladly take a dinner invitation and still want to earn the wine order on her own terms. Introduce the kinship in dialogue before the player can ask about it.
- **The dinner.** Give Cellan room to explain why the land matters. Clarice and Lambert can sell grapes to the Durnells and still have their own wine to send to Hartwell. The harvest agreement governs the family’s purchases. Remember which mornings Margot is needed at the wine barn in VIII.
- **The offer.** A new merchant writes on Golding's recommendation. Keep the original freight run and the management agreement intact as the yard expands.

## Durnell House and Margot's private rooms

Durnell Yard is the family's wine yard, with a barn, cellars and space to load the delivery wagons. The two-storey stone residence above the wine barn is Durnell House. Cellan and Margot live there. The household shares a kitchen and dining room. From the Vineyard Roads a separate path leads through a side courtyard to an outside stair. Margot's own door opens onto a sitting room with a hearth, a kettle, a wooden tub and screen, a settle long enough to sleep on and a separate bedroom beyond.

In III Margot can invite you to the family kitchen. IV ends on the Vineyard Roads. V allows a one-time invitation upstairs, including a bath or overnight stay by choice. Her rooms become a repeatable destination only after VIII and a standing invitation.

> "I nearly sent a boy after you this morning," Margot says.
>
> "What's happened?"
>
> "Nothing. That's why I didn't send him. I couldn't think what to put in the note."
>
> "You could've asked me over for supper."
>
> "Well, are you free tonight?"

Use that exchange for someone who's shown interest in visiting. A player who wants a professional goodbye gets one without having to reject a declaration of love.

### Life after the finale

| Decision | Recommended behaviour |
| --- | --- |
| Access | Offer the side stair from the Vineyard Roads independently of yard hours. She's normally home after work and on Hallowday afternoons. Recheck after the walk. If she's away, say when to try again. Never show her working in the yard and answering her door at the same time. |
| Friendship | A standing invitation can cover a visit, conversation, supper, gifts, a private bath and a night on the settle. Keep the friendship path satisfying in its own right. |
| Romance | Both people choose it. Allow affection, sex in her private bedroom when mutually wanted, and sleeping beside her without sex. Neither a gift nor an invitation implies consent. |
| Bath | Provide hot water, soap, towels and privacy. A completed bath actually restores hygiene. A bath already taken during conversation counts for that visit. |
| Gifts | Establish a small taste of hers in play, such as honeycomb at the wedding. Accept actual carried items, remember meaningful gifts and settle each exchange once. No affection purchases. |
| Overnight | Resolve a full night's sleep once, whether chosen from the menu or agreed during roleplay. On waking, account for her leaving early for work. Let the player leave directly for the lane when the yard is shut. |
| Handoff | Finish the business agreement, family conversation, reward and invitation in authored scenes. Only then enable roleplay on a subsequent visit. Keep V's outstanding one-time supper separate and available once. Never use it to block ordinary visits. |

Give roleplay the final business arrangement, family relationships, who still works at the yard, the player's choices with Margot and only the secrets she learned. The public Barolo knowledge should never expose her private life. After VIII, new personal scenes belong to roleplay.

## Checks before an outline

Keep new visits independent of the three one-time yard questions. Retire the old delivery conversation once its news has been delivered elsewhere.

For the later home design, compare [Lina's visits](../../web/mygame/scenes/hartwell/palmcote/lina_verner.txt), [her roleplay settings](../../web/mygame/rp-characters/lina_verner.js) and the [roleplay system](../ROLEPLAY_SYSTEM.md). Check friend, lover and professional farewells, direct visits with roleplay disabled, late arrivals, Hallowday, a conversation crossing midnight and a return after sleeping. The shared kitchen and V's one-time visit upstairs are live. Repeat visits are future work.
