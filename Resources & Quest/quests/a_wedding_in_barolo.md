# A Wedding in Barolo

**Step 2 · Outline and self-audit · Proposed for review**

[Original Barolo pitch](../Random%20Quest%20Ideas.md#a-wedding-in-barolo) · [The Last Wagon Home](the_last_wagon_home.md) · [Series notes](barolo_margot_review.md) · [Design prompt](../prompts/quest_design_prompt.md) · [Narrative guidelines](../NARRATIVE_GUIDELINES.md)

Barolo, Western Vale. Part IV of Margot Durnell’s story. **Recommended level 4**, open at any level after III. The recommendation reflects the journey here and three earlier adventures. The two preparations are DC 11 and the family conversation is DC 10–12. No combat. Allow **16–21 pages on a full visit**, roughly **40–48 authored pages** including variants and exits. Aim for six to eight pages before the vows and ten to thirteen from the ceremony to the walk back.

## The story

Edlyn Belward is marrying Kitto Merriden at the vineyard where she grew up. Edlyn and Margot learnt to dance on its covered terrace. Today two fiddlers are tuning up there, the family’s best silver is out and the cooks are feeding sixty. Margot has been given a place for a guest at the family table. She’d like to spend the evening with you.

Kitto left his father’s vines to deliver wine for the Durnells. In their last argument Godfrey told him that if he liked eating with the drivers so much, he could take all his meals there. They’ve spoken since, but they haven’t shared a meal. Kitto asked Edlyn to save his father the place beside him at their wedding.

Edlyn’s mother rearranged the tables this morning so the couple could greet prominent guests without spending supper on their feet. Godfrey saw his place at the far end of the terrace. He took it as his son’s answer and quietly asked his father, Aldwin, for a ride home after the vows.

Edlyn can put a chair back herself. What Kitto needs is a chance to ask his father to stay before the whole family hears about it. Godfrey has already accused the Durnells of taking his son away. Margot knows how little help her surname will be. You can give the men a little privacy, find out what each wants or speak up yourself.

## Trigger and commitment

- On a fresh ten-minute walk from Barolo through [vineyard_roads.txt](../../web/mygame/scenes/Langston/barolo/vineyard_roads.txt) → `ba_vr`, check **after** the walk. Require `ba_lw_stage = 5`, either `ba_lw_finished` or both `ba_lw_declined` and `ba_lw_news`, and `campaign_day >= ba_lw_done_day + 7`. Part III already established the Roads. No first-visit or yard access check.
- Allow arrivals from **10:00 through 14:59**, any season or day, including Hallowday, when `street_life != "empty"` and `weather_severity < 3`. An earlier arrival gives the player time to prepare at the house. A later arrival leaves at least sixteen minutes before the vows after the favour. Miss the window and try another day.
- Offer only while unseen. Put the brief sight of Margot or the bench after `ba_vr_layers`, alongside the usual road choices. Before approaching, give away neither the date nor the bride. Passing suppresses the cue for the day. No new offer from waiting, a menu return, leaving the estate or a redraw. Approaching fixes the wedding to today before anyone says so.
- **Contained visit with explicit exits.** The families, guests and musicians follow one afternoon’s schedule. Keep normal travel, wait, rest and shopping outside the visit. Tell the player the current time, next finish and five-minute return cost before each commitment. Reading and choices cost no extra time. Other jobs keep their own deadlines. The party can go on without you.

### W0 · Come with me?

**You brought Ewart home.** Margot steps down from the bottom rail of a gate. She’s pinned her hair up with a silver comb. Two musicians carrying fiddle cases turn up the drive.

> “Have you got plans for this afternoon?”
>
> “Depends. How far do I have to walk?”
>
> “See the house with the blue shutters? My friend Edlyn’s getting married there at four. She said I could bring someone.” Margot smiles. “I was hoping you’d come.”

**You heard about the rescue.** A young man has one end of a bench through the gate. Margot holds the gate back against the hedge. She greets you by name. Offer to take the free end or step aside. On helping, “Here, let me take the weight while you turn it.” You lift the end clear of the post. Otherwise you step aside and wave a grower through to help. Either way, Margot introduces Kitto, one of her drivers. He explains why he’s in his shirtsleeves.

> “I’m getting married at four and my grandfather’s brought enough benches to seat the whole hill. Come up and have a drink. I’ll introduce you to Edlyn.”

Margot has a guest place available here too. She hasn’t asked you to be her date. Kitto’s invitation is to meet the family. He and the grower take the bench up once it’s through. No line thanks you for saving Ewart.

**Go up to the house** or **wish them well and continue along the road**. On acceptance, “I’ve got time. Lead the way.” On refusal, “I can’t stay today. Give the bride my best.” Return immediately to the road menu on refusal. Going up costs five minutes and accepts no other obligation.

## Dramatis personae

| Person | Appearance | What they want and what makes it difficult |
| --- | --- | --- |
| **Margot Durnell** | Compact human woman in her mid-twenties, sun-browned skin, dark brown hair, sharp hazel eyes. She wears a silver comb for the wedding. | She wants time with you and a good day for her oldest friend. Godfrey blames her family for Kitto’s choice. She leaves him to his son. |
| **Edlyn Belward** | Human woman, mid-twenties. Warm brown skin, black curls, dark brown eyes, a gap between her front teeth. | Wants one hour with the people she and Kitto chose. She loves her mother and knows how much work went into the feast. She can say what she wants once she understands the change. |
| **Kitto Merriden** | Human man, late twenties. Tawny skin, thick dark hair, green eyes, one crooked little finger. | Wants to eat with his father again. He’s afraid a public invitation will sound like pity. He has to speak for himself eventually. |
| **Godfrey Merriden** | Human man, early fifties. Weathered brown skin, close black hair greying at the temples, green eyes, a deep cleft in his chin. | Expected Kitto to take over his vines. He’s ashamed of what he said and afraid his son’s invitation came from Edlyn. |
| **Aldwin Merriden** | Human man, mid-seventies. Brown skin, sparse white hair, pale green eyes, long nose broken at the bridge. | Godfrey’s father. A retired independent carrier who ran Merriden's Freight Yard. He taught Kitto to drive. He’ll honour his son’s request for a ride and won’t speak for either man. |
| **Elfrida Belward** | Human woman, early fifties. Warm brown skin, dark hair streaked with silver, brown eyes and a long oval face. | Remembers her own wedding supper going cold as she greeted guests. Thinks putting the most prominent families at Edlyn’s table will save her daughter the trouble. |
| **Rufin Belward** | Human man, late fifties. Deep brown skin, black curls, dark eyes, a dimple in one cheek. | Edlyn’s father. Wants his daughter to enjoy her supper. Keeps the guests occupied while the table is set and asks for a toast. |
| **Clarice Harlby** | Human woman, forties. Fair freckled skin, auburn braid, grey eyes, broad shoulders. | Grower from the lower lane. She taught both girls to dance. Wants the older guests included, even if it means moving chairs again. |
| **Lambert Lydell** | Human man, thirties. Olive skin, dark blond hair, brown eyes, prominent ears. | Clarice’s neighbour and fellow grower. Helps unload and leads the figures. Will trade places to sit with a guest who needs company. |
| **Garran Avenel** | Human man, late twenties. Light brown skin, wavy chestnut hair, blue eyes, long chin. | Tressa’s nephew and heir. Wants the guests to think Cellan favours him as a son-in-law. A polite question has given him very little to work with. |
| **Ewart Renshaw** | Older human man, deep brown skin, close grey curls, dark brown eyes. Sits with one foot supported. | Wants a good view of the dancing and to be treated as a guest. His advice to a younger driver varies with III. |

Match [Barolo’s Lorebook](../../web/mygame/lorebook-langston.js) for returning characters. Garran’s appearance, Ewart’s eye colour and the wedding dress details are proposals. Introduce strangers through one visible feature and an action, then let a person supply the name. Cellan is mentioned only. The musicians, cousins, household staff and other guests work as groups.

Checked the proposed first names and surnames against [RESERVED](../../web/mygame/names-data.js) and live scene and JavaScript names. No collisions found for the proposed names. Reserve the new names at implementation. Garran Avenel already exists in Barolo lore. Neither component appeared in RESERVED. Reserve both with his speaking part.

## Where everyone stands

| Place | People, objects and movement |
| --- | --- |
| Vineyard Roads | A gate off the lane leads up to Belward House. Allow five minutes each way. Merriden's Freight Yard lies farther down the road towards Broadmead. Nobody visits it. |
| Belward House | Stone house with blue shutters. Carriages unload by the front steps. On the service side Aldwin’s borrowed cart carries benches from his old drivers’ dining room. A stable hand leads the horse to the stable entrance to loosen its harness. Aldwin goes home by cart after the party. |
| Covered terrace | The vows take place here. Elfrida has rearranged the place cards. The household moves the ceremony benches to the edges for dancing. Leave a wide passage for Ewart. |
| Family table | Twenty places including the couple. Forty more guests eat on the terrace. On a warm dry day the twenty eat beneath the pear trees. In rain use the screened end of the terrace. In cold or dangerous conditions use the dining room and adjoining hall for the whole party. |
| Private conversation | The side of the house by the carriage arch, or the entrance passage indoors. Godfrey comes here after checking the tables. Kitto can reach him without walking through the guests. Music and conversation are audible from the gathering. |

## Middle

Two short preparations lead to one conversation. Each preparation can lower the final DC by one. No retries, separate errands or collection of evidence. Offer the three approaches at each obstacle together. Play the chosen action before the reaction. Use the regular skill check page only when a roll is due.

### W1 · Who moved Dad?

Margot introduces Edlyn as she comes down the steps holding her skirt clear of the ground. She stops to fix a loose pin in Margot’s hair while Margot holds her flowers. On the rescue route, Margot introduces Kitto here. On the bench route have Kitto make the introduction in Margot’s place as promised. He offers you water or a sip of wine, which you can decline. In both versions Edlyn welcomes you as Margot’s guest. Rufin greets you and Edlyn introduces him as her father.

A servant passes with a basket of folded place cards. Kitto catches sight of his father’s name on a table by the steps. He takes Edlyn aside. She beckons Margot and you over.

> “Did you move Dad?”
>
> “No. I put him beside you myself.”
>
> “I told him I wanted him there. He’s going to think I changed my mind.”

Kitto points out his father, Godfrey, across the terrace. He tells you about leaving the vines and repeats the last thing Godfrey said in their argument. Edlyn says her mother is overseeing the tables. Margot explains how Godfrey feels about the Durnells. Kitto asks you to help him get a few minutes with his father before the guests arrive in force.

**Agree to help** (“All right. Let’s find out who moved him first.”) or **excuse yourself and return to the lane** (“I’d best leave this to you. I hope he stays.”). Show the forty minutes for helping and five back before accepting. Before the player speaks to Elfrida, Edlyn introduces her mother. Godfrey is still visible at the far end of the terrace gathering his coat. Edlyn wants the table restored and asks her mother why it changed.

> “I spent my wedding supper going round the room thanking people,” Elfrida says. “By the time I got back, they’d taken my plate away. I thought if the two of you had the Avenels here beside you, you’d get to eat.”
>
> “Mum, I’ll go round with you after the vows. I want Dad on one side of me and Kitto on the other. And he wants his father beside him.”

Elfrida agrees to restore the couple’s arrangement and calls the staff over. The player can make sure Godfrey sees that Kitto wanted him there before he leaves the terrace.

| Approach | Attempt and success | Miss |
| --- | --- | --- |
| Help the household set the long table · Athletics 11 | Take the heavy end and guide the turn while the others carry it. Indoors, shift the long benches into place. Finish early enough for Kitto to lay his father’s place himself in Godfrey’s sight. | The turn takes a second lift. By the time the staff finish, Godfrey has gone inside the arch. |
| Find the original seating order · Investigation 11 | “Did either of you write it down?” Kitto says he added Dad’s name to one of Edlyn’s sketches. Search among the folded papers in the basket. On success, put that sketch in his hand. | You find a rough count, but the staff need the basket before you can find the right sketch. Nobody cites written proof. |
| Offer to help with the guests · Persuasion 11 | “Give me the names. I’ll see they get a word with the bride before the food comes out.” Elfrida agrees and has time to tell Godfrey herself that she changed his seat. | She prefers Rufin to greet the families. Her attention goes back to the other place cards. Godfrey gets no personal explanation from the hosts. |

The staff finish setting the tables in every version. Off page, Godfrey asks Aldwin for a lift as he passes the cart on his way to the arch. Let Aldwin tell the player in W2. A success gives Kitto a visible reason to believe his father will hear him out. Save the precise preparation. A miss costs that help. Keep the same fifteen minutes in either case.

### W2 · The last bench

At the cart Edlyn introduces Clarice and Lambert. If Lambert helped at the gate, let the player recognise him before hearing his name. They grew up on the lower lane and taught the girls to dance here. Lambert has already put the gate bench down if he brought it up with Kitto. Clarice and Lambert lift the last bench down and rest it beside the narrow side entrance. An older man hands Kitto a cushion.

> “Put that aside for me, lad. I’ve sat through a good many dinners on those benches.”
>
> “You’ll have a proper chair for supper, Grandad.”

Kitto introduces Aldwin. Margot recognises the benches from the drivers’ dining room. Her father used to take her to **Merriden's Freight Yard** on the Broadmead road when he still hauled goods for hire. Today the Durnells are wine merchants and the family’s wagons carry their own goods. She needed two cushions to see over the front of a wagon. Keep the distinction between visiting with Cellan and learning to drive from Ewart. Aldwin taught Kitto.

> “I used to run a few wagons out of there,” Aldwin says. “Mostly wine to Hartwell and Langston. I still live in the house. I'd like to sell the place to someone who'll get the wagons running again.”

> Margot takes the cushion from Kitto. “Didn't someone come to look at the place?”
>
> “First thing he asked was how much it’d cost to pull the house down.”
>
> “What did you tell him?”
>
> “That depended on whether I was still in it.”

**Ask about the yard** or **get back to Kitto’s father**. On the first, “Seems a waste to pull it down. How much work does it need?” Aldwin says the warehouse needs a roof, the house and stables are sound and he misses hearing the wagons come in. On the second, “Kitto wants a word with his father. Have you seen him?” If you asked about the yard, Kitto asks where his father went. Aldwin gives the same news either way.

> “He asked me to take him home after the vows. He’d just seen where they’d put him. He’s over by the arch.”

Kitto starts towards the house. Several early guests are waiting there to greet him. He asks you to give him a moment with his father. Margot takes the cushion to Aldwin’s chair. Edlyn goes to get ready.

| Approach | Attempt and success | Miss |
| --- | --- | --- |
| Read Godfrey’s reaction · Insight 11 | Watch him step forward when Kitto waves, then retreat when other guests turn. Ask quietly whether he’d like to speak away from the crowd. He chooses the passage himself. | He mistakes your approach for another introduction and joins the greetings. Lose the private start. |
| Give the guests a reason to move · Performance 11 | Ask Clarice to show you the opening steps. Lead the waiting guests into a practice turn with her, leaving the arch clear. | Only Clarice takes your hand. The guests stay where they are. You finish the turn with her. |
| Help Lambert clear a path · Acrobatics 11 | Slip between the arriving families and take the far end of the last bench from Clarice. Balance on the low step and turn it through the narrow side entrance so Kitto can take his father that way. | You have to back out and use the wider entrance. The side way stays blocked until the staff finish moving the bench. |

Spend ten minutes. On success the two men get the quiet start. On a miss Godfrey puts on his public smile and greets his son as formally as the other guests do. Rufin then offers the early arrivals refreshments. Everyone now has room to speak, but the chance for a quiet first greeting has passed. Clarice and Lambert settle the bench and join the guests. Kitto and Godfrey step under the arch, beside the stable entrance.

## W3 · Ask him to stay

Kitto introduces you to Godfrey. Give the father his own voice before anybody interprets his behaviour.

> “Your grandfather said you were leaving,” Kitto says.
>
> “I’ll stay to see you married. I thought you’d want your friends around you afterwards.”
>
> “I wanted you beside me.”
>
> “Did you? Or did Edlyn ask you to come out here?”

Use the exact W1 success here. Godfrey saw Kitto set the place, Kitto opens the sketch, or Godfrey acknowledges Elfrida’s explanation. With no preparation he has only Kitto’s word. W2 decides whether Godfrey has already had a moment alone with his son or still has his hand out for a formal handshake. If Elfrida spoke to Godfrey out of earshot, let him repeat what she told him.

**One final check.** Base DC 12, minus one for each successful preparation, minimum 10. State what the player is trying to accomplish. The choice is how to help Kitto get an honest answer. Keep his father free to decide. Spend fifteen minutes including reporting back to the family.

| Intent | Play the attempt before resolving |
| --- | --- |
| Speak up for Kitto · Persuasion | “I was there when he saw where they’d put you. First thing he did was ask Edlyn what had happened.” Let Godfrey turn to his son. |
| Give Kitto the right moment · Insight | Watch Godfrey as Kitto talks about coming home. When he starts to answer, draw Kitto aside just long enough to say, “Let him finish. I think he’s trying to tell you something.” Step out of earshot. |
| Let them do a familiar job together · Animal Handling | “Give me a hand with your grandfather’s horse, will you?” With the stable hand’s permission, take the lead and soothe the horse while Kitto frees a twisted strap. Godfrey comes over to help his son. Release the lead to the stable hand. |

Show the stable hand trying to free a twisted strap while the horse tosses its head **before** the menu on all paths. Keep both in the sheltered entrance. On other approaches the stable hand manages alone. A miss means the stable hand has to take over and the shared task ends before Godfrey relaxes. On a Persuasion miss Godfrey answers you instead of Kitto. On an Insight miss the pause turns awkward and Godfrey changes the subject. No second check or free retry. On every route Kitto asks his father plainly to stay.

### The two family outcomes

**They eat together.** Godfrey asks Kitto, “Do you remember what I said when you left?” Kitto nods. “I’m sorry, lad. I should’ve come down to the yard and told you that myself.” Let Kitto pull the chair out for him at supper. Godfrey later asks about his son’s team and listens to the whole answer. They can still disagree about the vines.

**An uneasy peace.** “I’m glad you asked, son. I’ll stay for the meal. I’d like to sit with the lads from the lower lane, if that’s all right.” He congratulates them both after the vows and eats with the growers. He makes no apology and the two men never have that first meal side by side. At supper Kitto looks down the table for him before turning back to Edlyn. Let the loss stand.

If you stepped away, Kitto tells you afterwards whether his father apologised and where he’ll sit. Never print the private exchange as witnessed. Godfrey cancels his early lift with Aldwin in both outcomes. Kitto thanks you for helping him ask. Resolve the favour here, once. The wedding happens in either case. **Stay for the wedding** or **wish them well and walk back**. No romance, meal or attendance credited for helping alone.

## W4–W8 · The wedding

Give each part of the celebration a decision the player can enjoy for its own sake. Keep short exchanges in place. Use a new page for the vows, the move to supper, the music and the walk away. Allow the player to leave at the end of each block. Only W3 changes the family ending.

### W4 · Before the music starts

Margot finds you by the house. On the bench route Edlyn has just asked you to stay. On the rescue route she thanked you for coming with Margot. If the player stays early enough, spend the interval helping the cousins lay out ribbons or sitting with Margot while the musicians rehearse. At the latest arrival there’s still time to wash up and share a word. Advance only the remaining minutes to 16:00.

Just before the vows, Margot points out Garran Avenel as he arrives. She heard him tell Clarice that Cellan would like him for a son-in-law. “He’s making rather a lot of one conversation with my father.” If you know his name from the Hall, recognise the name when she identifies him. Otherwise she adds that he’s Tressa’s nephew. She wants to decide for herself how to answer him.

| What the player wants | Private exchange |
| --- | --- |
| Go as friends | “Save me a seat. I want to hear Edlyn’s side of those dancing lessons.” Margot promises to ask her over at supper. |
| Flirt | “Have you promised anyone the first dance?” “Why? Are you offering?” “I had my eye on the second one, too.” She takes your arm. For a listener, “I was hoping I’d get a little time with you tonight. Just us.” She suggests the far end of the terrace after supper. |
| Join in Margot’s joke | Only after she suggests letting Garran guess who asked whom. “I’ll leave him guessing, then.” She can call it off whenever she likes. It’s an agreement to tease him, never a declaration of interest. |
| Mix with the other guests | “I’ll go and introduce myself to the neighbours. Find me when the music starts.” Margot arranges the seat exchange with Lambert. |

**The vows.** The cousins pass out ribbons in the family colours. Kitto fumbles the knot tying his ribbon to Edlyn’s. She steadies his hand and they finish it together. Keep this a custom of the Belwards. Give the couple an uninterrupted exchange.

> “I was going to tell you all the places I’d take you,” Kitto says. “Then I remembered you’ve been to most of them.”
>
> “I’d like to go again with you.”

Let the player join the cheering or stand quietly with Margot or Lambert. The couple greet their guests. Honour the W1 promise to make introductions on a social success. Rufin handles them on other paths, including if you had to leave. Godfrey congratulates both newlyweds. End at 17:00. Leave now or stay for supper.

### W5 · Raise a glass

Place the family according to W3. On the warm garden route servants carry out roast chicken, onions and warm loaves. In a cold hall the bread comes straight from the kitchen with the same roast. Rufin offers the first toast and invites the neighbours to follow. A guest can eat or simply take a seat. Offer water, wine or neither.

**Toast the couple.** “To Edlyn and Kitto. May you always find your way back to this table.” Kitto raises his cup to you. Keep the wording neutral about Godfrey.

**Get the bride to tell the story.** “Edlyn, I’m told one of you two kept trying to lead. Which was it?” On the family table route ask when she sits. At the outer table ask when she and Kitto come round after the toast. Edlyn says Margot made her practise the man’s steps so she could learn both parts. Margot protests that Edlyn used to count out loud through the whole tune. If Margot promised a story, she brings Edlyn over herself. Let the player ask to see those steps later.

**Sit with the neighbours.** Clarice tells you her vineyard is the one with the stone steps cut down the bank. Lambert grows on the next slope. He used to carry a stool down those steps so his mother could watch everyone dance. She taught him the first figure. Give him a chance to show it to you later. If you’re sitting with the family, join the growers after the plates are cleared. Never move a seated guest for a conversation.

Keep Ewart’s chair at the outer table. When the player stays at the family table, Margot points him out after the plates are cleared. Margot offers an introduction if you’ve never met him. If you know him, he waves you over. On `driving` he describes the short run he wants to take with a younger driver. On `teaching` the young man comes over to ask him about handling a pair at the gate. Ewart sends him off to dance. Neither version assumes he is still injured or has fully recovered. Allow a brief greeting or let him eat. End at 18:00.

### W6 · The first set

The household clears the centre of the terrace or hall. The couple dance first. Then Lambert calls for two lines facing each other. Margot keeps her earlier promise or finds you among the guests. Use what she heard in III to **open** the conversation. Always let the player choose again.

| `ba_lw_dance` | Invitation |
| --- | --- |
| `enjoys` | “I’ve found us one where we change partners. Come on.” She offers her hand. |
| `lesson` | “Remember what I told you? Watch the first pair.” If you flirt, “You remember what I said about my feet?” “I’ve got all evening to teach you.” |
| `listens` | “I found us a good seat. You can see both lines from here.” She leaves room beside her. |
| `unknown` | “Do you dance, or would you rather sit this one out with me?” No kitchen memories. |

**Take Margot’s hand.** Describe the man stepping forward, turning with her and passing to the next partner. He comes back to her at the end of the line. If he asked for both parts, let him follow her lead on the return. If he asked for the second dance, she offers it now. He can decline.

**Join the neighbours.** Lambert shows you where to turn, then Clarice takes you through the figure. Let the player try leading the next round or fall back in beside Lambert. If you practised with Clarice at the cart, she starts on the step you know. Record who actually danced together.

**Stay beside the musicians.** Margot asks you to pick the next tune with her. Choose the quick one the cousins have been clamouring for or a slower one that gets the older guests to their feet. Give your request in dialogue. Ewart taps the beat on his knee. Margot tells you whose weddings she used to sneak into with Edlyn to listen from the stairs. Let the player share the bench or ask her up for the next tune. Listening earns just as much time with her.

End at 18:30. Stay for the next set or say goodnight.

### W7 · What Cellan actually said

Garran comes over between sets. After you and Margot dance together he asks Margot if she has an announcement to make. Otherwise he asks if her father has mentioned their conversation. If you attended separately, you’re beside Lambert when Garran stops within earshot. He speaks to Margot first.

> “Your father asked me whether I’d thought about getting married.”
>
> “He told me,” Margot says. “Did he mention me?”

**Give her the floor.** You step back to let Garran answer. **Ask what Cellan said next.** “What did he say after that?” **Play along**, only if agreed and still welcome. If the joke is still on, Garran asks who invited whom. “You’ll have to ask her. I’m under orders to be discreet.” Margot admits she invited you and puts an end to the guessing.

Garran concedes Cellan never mentioned her. “I’d hoped he might.” Let the disappointment show in what he says. Margot tells him plainly that she isn’t interested in marrying him. He excuses himself to join his aunt’s neighbours. No invented engagement, public outing or rivalry quest. Declining the joke never needs an explanation.

For the rest of the set, ask Margot to dance, help Clarice bring out the cake or return to the company of the growers. Play the choice. If the player helps, Edlyn hands him two plates for himself and Margot. Otherwise she brings them over. End at 19:00.

### W8 · A little time together

Edlyn has saved Margot the slice with the thickest layer of honey. Ask about it to learn that Margot always chose the corner piece at childhood birthdays. Only remember her preference if you hear it. Leave the plates on the serving table when you’re done.

**Stay with the company** and see the couple off on their last dance, **ask Margot to step away with you** or **head back to the road**. On the quiet route use the terrace railing overlooking the vines or a window seat in the hall. If she suggested this at W4, she renews the invitation and waits for an answer. No second trip to a private spot if you’ve declined.

> “I’m glad you came,” Margot says.
>
> “So am I. You should ask me out more often.”

Use the second line only if the player flirts. With a friend, “So am I. I can see why you two get on.” She tells you she and Edlyn still meet for breakfast after a long night of dancing. Let them talk a little longer or part warmly. Give a friend the same chance to linger as a date.

When the player signals attraction, Margot can answer, “I was hoping you’d say that.” Even a player who came as a friend can ask if she’d like this to be a date. Give her a response before offering a kiss. A joke with Garran or a dance alone establishes nothing.

**Ask to kiss her.**

> “Can I kiss you?”
>
> “I’d like that.”

You lean in. Her hand settles against your cheek as she kisses you back. Stay there for a moment before the sound of applause reaches you from the party.

**Enjoy the moment and say goodnight.** “I’d better let you get back to Edlyn.” Margot takes your hand briefly before you turn back. No kiss. Either can end the evening without a promise. No assumption of exclusivity, permanent courtship, sex or a change in their working relationship.

Allow fifteen minutes for staying or stepping away. Leave immediately at 19:00 if chosen. Otherwise say goodbye at 19:15. Walk back to the Vineyard Roads in five minutes. The party continues at the house.

### Refusal and return visits

- Pass the initial sight without approaching and nothing is fixed. After W0, a refusal lets the wedding go ahead without you. Record no meetings, meals or scenes the player missed. If you went up and left at W1, keep only introductions actually made. The family handles the seating privately. No reported outcome invented for either route.
- After W3 the family outcome stands even if you never attend. Later departures keep only events played. Show the road heading and current conditions once on return. No repeat invitation, free supper or re-entry through the gate.
- The next morning the estate returns to ordinary private use. Aldwin takes the benches home with help from the growers. He makes one offer in [A Yard of Our Own](a_yard_of_our_own.md). Leave the inspection, price, residential rights and sale for that visit. Keep Aldwin’s independent freight business distinct from the Durnells’ wine trade.

## Reward and lasting effects

- The favour is complete when Kitto gets his answer at W3. Both outcomes count **one completed quest**. The player agreed to give him a chance to speak, and the lasting difference is whether his father apologises and sits beside him. No credit for passing or leaving before helping. No wages, loot, free room or bonus Heroic Inspiration.
- Attendance grants the option of a meal and drinks. The hosts welcome you at future family gatherings in dialogue only. No permanent house access. W5–W8 are time with friends, with the player free to leave. Neither the family result nor a skill roll decides Margot’s interest.
- Retain recognition of the two growers and Aldwin only on meeting them. Knowing the yard is for sale is distinct from having asked about its condition. Keep the relationship private. Friendship, a flirtation or a mutual kiss can coexist with working together. The wedding ends on the Vineyard Roads. Part V can include a separate, one-time invitation to Margot’s rooms. Repeat visits and roleplay require a standing invitation after the final scripted quest, currently VIII.

## Systems and content handoff

Proposed only. Follow [Part III’s scene](../../web/mygame/scenes/Langston/barolo/last_wagon_home.txt) and [startup part](../../web/mygame/scenes/startup_parts/98_last_wagon_home.txt). No board or implementation at this stage.

| Area | Implementation intent |
| --- | --- |
| Scene and journal | New `Langston/barolo/a_wedding_in_barolo.txt`, id `barolo_a_wedding_in_barolo`, prefix `ba_aw_`. Register through the scene and startup workflow, compile list and `quest-data.js`. Begin the favour in W1. After W3 mark complete. During the party offer only the next voluntary activity. Never advertise a property purchase. |
| State | Track cue page/day, visit day, step, favour (unseen, offered, helping, declined, together, apart), W1 evidence, W2 approach and privacy, and whether the player has left. Separate attendance, seat swap, meal, introductions, yard question, chosen company, joke agreement, dance with Margot, honey knowledge and first kiss. Preserve actual meetings separately from gossip. Store new preferences only when established. No migration flags. |
| Time | Unique `time_advance_call_id` per interval. Use `minutes_to_pass` with `Langston/barolo/barolo ba_walk_time` like `lw_time`. Charge the five-minute ascent, W1 15, W2 10, W3 15, actual wait to 16:00, then 60/60/30/30/15 and five minutes back. Skip unused blocks. Use normal calendar hunger, fatigue, neglect and death handling. Check conditions on each move. Apply `calendar calc_exposure` to exposed minutes before advancement. Keep the wait and sheltered blocks under cover. No free rest. |
| Checks | `dice_engine roll_skill_check` using `athletics`, `investigation` or `persuasion` at W1, `insight`, `performance` or `acrobatics` at W2, `persuasion`, `insight` or `animal_handling` at W3. Standard Guidance and Heroic Inspiration rules. No automatic advantage for the same preparation. No lute bonus for leading a dance. Roll once per obstacle. |
| Supper | Follow `lw_house`. On eating, use `economy buy_tavern_item` with zero cost, type `food`, zero healing, temporary HP, buff and duration, blank name and description, stat `none`. Apply once at the start of W5 before the hour advances. No fresh charge for cake. A toast is a sip only. Water and wine give no mechanical effect. Declining food never resets the meal clock. |
| Completion | Add `count_finished_a_wedding_in_barolo` to `character_progression refresh_quests_finished`. Count the two final favour values once each as alternatives. Call `refresh_level_up_progress` after storing the outcome. No repeat count at the vows, kiss or exit. |
| Other systems | No battlefield, combat allies, terrain, spell-specific routes, item grants, market, harvesting, horses added to the roster, company system or permanent travel node. The furniture, ribbon, cards, sketch, plates, cart and cushion are local props. |
| Yard presence | In [Durnell Yard](../../web/mygame/scenes/Langston/barolo/durnell_yard.txt), extend the existing absence logic for both the description and talk choice. Suppress Margot when she’s been seen at the gate that day or the visit date is fixed, through the rest of that day. Use a neutral yard line. Keep the separate III rescue logic, Cellan’s follow-up and ordinary gate hours intact. Don’t reveal the event after a passed cue. |
| Replay | Latch cue and wedding date on their respective actions. Retain each roll, food choice, time charge and outcome on redraw. End via `ba_vr_hub` with updated weather, no fresh walk and no new cue. No sighting of the player at an activity he skipped. |

### Art and sound

| Pages | Keys and coverage |
| --- | --- |
| W0 and returns | Existing `barolo_vineyard_roads` with `open_road`. Heading **THE VINEYARD ROADS**. |
| W1–W3, garden supper | `barolo_belward_garden` day/night, **BELWARD HOUSE · THE GARDEN**. Blue shutters, pear trees, side arch and gravel drive. Uses `village` ambience. |
| W4–W8, sheltered preparations and celebration | `barolo_belward_terrace` day/night, **BELWARD HOUSE · THE TERRACE**. Roof, open sides, hanging lanterns, clear floor and stone railing. Sheltered outdoor ambience. |
| Cold or dangerous weather | `barolo_belward_hall` day/night, **BELWARD HOUSE · THE HALL**. An open arch leads into the dining room. Window seat and fireplace. Indoor room, hearth and table ambience. |

All three pairs are in the [scenery registry](../../web/mygame/scenery-data.js) with [ambience](../../web/mygame/ambience.js). The opening and return use the existing Vineyard Roads pair. Set the exact key for each page. Keep ribbons, place cards and the changing table layout in prose. Use actual light, including an early winter night. Fiddles remain a scene cue for implementation. No new music files.

## Step 2 self-audit

### Sources and player knowledge

| First page | Witness or evidence | Later use |
| --- | --- | --- |
| W0, rescue | Margot knows you through the previous jobs. Edlyn invited her and a guest, told her the hour and grew up with her. Margot points out the house she knows. | The player knows the bride’s first name, that she’s Margot’s friend, the venue and hour. No groom’s name or knowledge of a quarrel yet. |
| W0, news | Margot names her driver at the gate. Kitto is the groom and knows the hour, bride and benches. He saw his grandfather bring the cart. | The player knows Kitto and Edlyn’s name. The drink invitation grants no date. No assumption of dinner at Durnell House. |
| W1, both | Introduce whichever partner is new. Edlyn names her parents. Kitto saw the card and repeats his father’s words. Edlyn placed him originally. Margot heard Godfrey blame her family. Elfrida explains her own decision. | Can speak about the card and Kitto’s wish. No claim that Godfrey has decided to go home. Edlyn gives the group sizes if the conversation needs numbers. |
| W2 | Edlyn names the growers and explains the lessons. Kitto introduces his grandfather. Margot names Merriden's Freight Yard and remembers visiting with Cellan. Aldwin describes his wine runs to Hartwell and Langston, describes the prospective buyer and reports his son’s request directly. | Only the optional question reveals the roof and condition. Aldwin heard the request. He cannot tell you why Godfrey made it. |
| W3 | Kitto names Godfrey. Godfrey states his doubt. The host’s private explanation to Godfrey, sketch or witnessed place setting can only come from its own successful route. Kitto reports any private result. | Shared supper, apology and later conversation reflect the outcome. No player line invents how long the seat was saved. |
| W4 | Margot points out Garran, names her father Cellan as the subject of the rumour and quotes what she personally heard Garran tell Clarice. | Only Garran can report Cellan’s actual words at W7. Neither the player nor Margot claims to have heard the original conversation. |
| W5–W6 | The couple, Ewart and growers tell their own stories. Margot introduces Ewart to first-time acquaintances. Her invitation uses the player’s own kitchen answer or an open question. | No unseen rescue, injury prognosis, prior dance or friendship assumed. |
| W7–W8 | Garran admits what was said. The player saw who danced and heard any joke agreement. Edlyn offers the cake. Margot answers any question about her preference. | Personal knowledge stays with those present. No public relationship or commercial agreement is inferred. |

### Shared pages and continuity

| Join | Difference to resolve |
| --- | --- |
| W1 after rescue | Margot brings the player. Kitto is introduced at the steps. |
| W1 after news | Kitto is already known. He leaves the gate bench with Lambert and returns to introduce Edlyn. Margot walks up with you. |
| W2 after W1 | The couple and the player know why the place changed. Only one preparation can be present. Elfrida stays with the household. |
| W2 after the yard question | Kitto asks after his father. No second question from the player. |
| W2 after the direct question | The player asks. Aldwin gives the same answer without a property inspection. |
| W3 after privacy | The men have exchanged a quiet greeting away from the guests. |
| W3 without privacy | Finish the public handshake and let Rufin move the guests before the attempt. |
| W4 after success or miss | Kitto tells Edlyn and Aldwin the seating decision. The couple are both present for thanks. W4 uses the correct invitation history. |
| W5 family table | Godfrey sits by Kitto on success. On uneasy peace, Clarice trades with Godfrey. She’s at the family table and he’s with her neighbours. |
| W5 separate company | Lambert independently trades his outer seat for the player’s family seat. This works with either father outcome. |
| W6 after skipping food or sitting separately | Reunite at the terrace or hall. Never mention a shared dish or conversation the player missed. |
| W7 after a dance | Garran can refer to the pair only if they danced with each other. The joke requires separate agreement. |
| W7 without a dance | Garran brings up his own prospects. No dance callback. |
| W8 | Both cake deliveries end at the serving table. Quiet time requires assent. Friendship can remain friendship. No kiss by default. |

### Sequel flags

Read [Part III](../../web/mygame/scenes/Langston/barolo/last_wagon_home.txt) directly. Part IV needs no repeat test of I’s theft choices or II’s patron. III already requires `ruined_public` or `cleared_force`. Neither `sold_out` nor `failed` reaches the wedding.

| Source | What IV may use |
| --- | --- |
| Yard arrival after `driving` or `teaching` (III lines 859–862) | `ba_lw_stage = 5`, `ba_lw_finished` and `ba_lw_done_day` on return. `ba_lw_ending` sets Ewart’s work. `met_ewart_renshaw` was set under the wagon. No meal required. |
| `lw_decline` then `lw_news` | `ba_lw_declined` and `ba_lw_done_day` date the refusal. Later `ba_lw_news` sets stage 5 and `teaching` without completion or a meeting. Require the news even if seven days elapsed. |
| `lw_dance` from `lw_meal_talk` | `ba_lw_dance` is `enjoys`, `lesson` or `listens` only after the respective answer. `unknown` covers no meal and a meal without that topic. No glove or payment check. |
| [Village Head’s Hall](../../web/mygame/scenes/Langston/barolo/village_heads_hall.txt) | `ba_know_garran` unlocks the name and position only. Identify him visually on every path. Set knowledge when Margot actually explains who he is. |

**Into [Part V](a_yard_of_our_own.md).** Seven campaign days after `ba_aw_visit_day`, require `ba_aw_left`, `ba_aw_knows_yard` and `ba_aw_favour` of `together` or `apart`. Both routes met Aldwin, Clarice and Lambert at the cart. Leaving before the vows qualifies. Passing the gate or refusing the favour doesn't. Keep Kitto’s invitation for a drink distinct from Margot’s wedding invitation. Carry forward only the roof question, supper stories and personal moments the player actually experienced. No romance requirement or promise of investment.

### Time, weather and closure

- Arrivals 10:00–14:59 finish W3 at 10:45–15:44. Wait between 16 and 315 minutes to 16:00. Describe the long interval as time spent at the house, never a second paid trip. Exits from the house add five minutes. W4, W5, W6, W7 and W8 returns are 17:05, 18:05, 18:35, 19:05 and 19:20. The player who leaves at W1 has spent ten minutes total from the road. Never charge the approach from Barolo twice.
- Let `weather_cold`, winter or severity 2–3 move the celebration indoors. Otherwise `weather_wet` moves the garden meal under cover. Clear warm weather uses the trees. Recheck after each advance. If conditions worsen, staff move unserved settings or take the guests inside. Once sheltered, stay there. In cold weather put the preparations inside from W1. Use the entrance passage beside the stable for W2–W3, with the same sight lines to the cart and benches. Give away no summer view through a closed shutter. No fresh pears, blossoms or fixed daylight required. No combat conflict.
- Sixty covers include the couple and the guest place. The family table has twenty, including the couple. Forty at the other tables. Hosts and named guests count once. Staff and hired musicians eat separately. The two possible swaps use different people. If the player leaves before supper, cancel any separate-company swap. Lambert fills the guest place and the household removes one outer setting, leaving **20 + 39**. If he stays but skips food he still has a chair. No vacancy becomes an invented guest.
- Kitto returns to change before the vows. Edlyn gets her flowers back. Aldwin keeps the cushion. The stable hand finishes with the horse in all cases. Kitto returns the sketch to Edlyn if found. The household collects the place cards. Godfrey stays for supper on either played ending. Early exits after W3 leave the family to carry out the arrangement. No knowledge of off-page festivities. Every new commitment, personal invitation and drink can be declined.
- **Design decisions for review.** The wider arrival window and longer party replace the narrow afternoon window. The two outcomes concern the men only. Both count for progression. Personal time is independent of performance. No rule exceptions proposed. Character details remain proposals.

### Outcome check

| W1 evidence | W2 privacy | W3 DC | At DC | One below |
| --- | --- | --- | --- | --- |
| Yes | Yes | 10 | Together | Apart |
| Yes | No | 11 | Together | Apart |
| No | Yes | 11 | Together | Apart |
| No | No | 12 | Together | Apart |

Use ordinary engine roll rules. Check all three final approaches at each threshold. No preparation raises the DC. No family result locks the celebration.

### Checks for the eventual build

- Exercise both III successes, refusal before and after news, pass, first eligible day, both time boundaries, Hallowday, weather blocking entry and a redraw. Verify Durnell Yard immediately after passing, declining and leaving early, and again on the next day.
- Verify the three preparations at each obstacle, a failed attempt after another success, both W3 outcomes, the off-page report and no second roll. Check credit once before any departure.
- Run every seat swap and every exit. Test cold, rain after the vows, darkness, meal refusal, a wine toast without eating, active timed bookings and normal neglect. Inspect scenery and sound on each move.
- Play all four W6 invitations, joke accepted then withdrawn, known and unknown Garran, Ewart met and newly introduced, a friendly evening, a requested kiss and a date without one. Read the conversations with the choice buttons hidden. Keep short same-place exchanges together. Stop at Step 2 for review.
