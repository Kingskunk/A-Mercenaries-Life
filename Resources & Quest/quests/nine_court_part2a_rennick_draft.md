# The Silvered Thread, Part 2a: Rennick (prose draft for review)

Draft, 2026-12-06. Nothing here is built. The decisions behind it are in `THE_NINE_COURT_PLAN.md` §4 and on the Nine Court board.

**How to read it:** *(If: …)* notes say when a line shows. ▸ is a choice button. **[Next: …]** is a page-turn button. Stat hints show in square brackets as the player sees them. `[Name]` is the player's name.

**One fix to the plan:** the Factor's Hall already says barges load *below* the weir and cargo going upriver goes round by road, so there is no lock. Osric's post is the toll hut at the **barge landing below the weir**. The plan and board will be corrected to match once you approve.

---

## The shape

| Beat | Where | When | Costs |
|---|---|---|---|
| A. Hooks | Alderford hub, the Drowned Oar, the Factor's Hall, Talia's loft | While `nine_court_stage = "alderford_lead"` | |
| B. The toll hut | The barge landing (new) | Morning to Afternoon | ~10 min |
| C. The taphouse | The Drowned Oar | Dusk and Night | ~20 min |
| D. The paper trail | Factor's Hall counter (Orlov), or Talia's loft | Hall hours / Talia's evenings | ~20 min |
| E. His house | The house on the mill bank (new) | Dusk and Night, once you know where it is | ~30 min |
| F. The answer | His house | | sets `barrow_lead` |

Every route ends at E. B and C end with "Not here. My house." D sends you to E without warning him.

**Past standing replaces the roll.** If the prologue left him `intimidated` or `humiliated`, he folds on sight at B and C, with no check.

**A failed roll still costs something.** At B or C his guards put you on the boards, and later the handover haggle (Part 2b) is harder, `nc_rennick_sour = true`.

### New state (startup_parts)

- `nine_court_stage`: `"alderford_lead"` → `"rennick_house"` (told where he lives) → `"barrow_lead"` (after his pitch).
- `nc_rennick_route`: `"hut"`, `"oar"`, `"orlov"`, `"talia"`. Which way you reached the house; colours his greeting.
- `nc_rennick_sour`: the failed lean.
- `nc_rennick_named`: you've heard "Osric".
- `nc_rennick_job`: `"accepted"`, `"refused"`, `"threatened"`.
- `met_osric_house`.

---

## A. Hooks

**Alderford hub menu** *(If: stage is alderford_lead or rennick_house)*

▸ **[b]The barge landing[/b]: the toll hut below the weir. [~10 min]**

*(If: stage is rennick_house and the time is Dusk or Night)*
▸ **[b]The house on the mill bank[/b]: Rennick's door. [~10 min]**

**Drowned Oar hall menu** *(If: stage is alderford_lead, and the time is Dusk or Night)*

▸ **Take the bench across from the man in the fur collar.** *(If: met_rennick, the button reads "Take the bench across from Rennick.")*

**Factor's Hall floor menu** *(If: stage is alderford_lead and the Hall is open)*

▸ **Ask Orlov who clears the Morvath barges.**

**Talia's loft hub** *(If: stage is alderford_lead and you can visit her)*

▸ **Ask Talia where the tollreeve lives these days.**

---

## B. The toll hut (Morning to Afternoon)

**◈ THE BARGE LANDING**

Below the weir the river runs brown and fast, and the roar of the falling water fills everything. Flat barges ride low at a timber landing, their decks stacked with casks and roped bundles. A squat stone hut sits at the head of the landing. Its shutter is propped open on a shelf of books, and a brazier smokes beside the door.

*(If: weather_wet)* Rain hisses on the brazier coals and runs off the hut's slate roof in a steady sheet.
*(If: cold)* The brazier's heat reaches about an arm's length, and the two men on the bench sit inside it.

Two men in leather jerkins sit on a bench by the hut with iron-banded maces across their knees. Inside, behind the shutter, a man in a coat with a fur collar runs one finger down a page while a bargeman waits in the mud with his cap in his hands.

*(If: met_rennick)*
> It's Rennick. Same greasy parting, same pewter scale badge on the lapel, the brass-tipped cane hooked over the shutter. The fur collar looks shabbier than you remember.
>
> *(If: rennick_reported)*
> > A tin plate is nailed beside the shutter: *Landing Clearances*. It's a long way down from the lofts, and the scowl he gives the bargeman says he knows it.

*(Otherwise)*
> He's a narrow man in his late thirties with sallow skin and a thin mustache, his black hair parted down the middle and shiny with grease. A pewter badge shaped like a pair of scales hangs on his lapel, and a cane with a brass tip leans against the shutter frame.

He counts the bargeman's coins with his thumb, presses a small iron stamp into a slip of paper, and flicks it out through the shutter. The bargeman goes.

Then he sees you.

*(If: rennick_disposition = "paid_off")*
> His eyebrows lift, and something like pleasure crosses his face. "Well. The Carrion recruit with the soft purse." He leans his elbows on the shelf. "Come to pay somebody else's debts? I've a few."

*(Else if: rennick_reported)*
> The color drains out of him, then comes back red. "You." He says it low, so the men on the bench won't hear. "You know what Morzan fined me? You know where I was before this?" He jabs a finger at the landing. "Mud. Six days a week."

*(Else if: rennick_disposition = "intimidated")*
> His hand stops halfway to the stamp. He looks past you, at the bench, at the river, anywhere else. "Sellsword." His voice comes out thin. "This is a toll landing. Guild business."

*(Else if: rennick_disposition = "humiliated")*
> The two men on the bench start to rise, then catch each other's eye and sit back down, slowly. Rennick sees it. His mouth tightens. "They remember you," he says. "So do I."

*(Else if: rennick_disposition = "hostile")*
> A slow, ugly smile. "The one who left the cutters to my lads." He raps the cane on the shelf, and the men on the bench look up. "Come back for the rest of the lesson?"

*(Otherwise)*
> He looks you over, unimpressed. "Toll's posted on the plate. Cargo or passage?"

*(If: rennick_disposition is "intimidated" or "humiliated")* **(no roll)**

> ▸ **Step up to the shutter and say one word: "Morvath."**
>
> You walk up to the shutter and rest your forearms on his shelf, close enough to smell the clove oil in his hair. "Morvath," you say quietly.
>
> Rennick goes very still. His eyes flick to the bench, then back to you. When he speaks, his lips barely move.
>
> "Not here. Not with those two listening." He tears a corner off a clearance slip and scratches on it with a stub of charcoal. "Mill bank, up past the chapel stair. Green door, brass knocker shaped like a fish. After dark." He pushes the scrap across the shelf. "Come alone, and come quiet."
>
> *(sets `rennick_house`, `nc_rennick_route = "hut"`)*

*(Otherwise)*

> ▸ **Lean on the shelf and ask what goes into the Morvath casks.** [Intimidation DC 13]
>
> You plant both hands on his shelf and lean in until he has to tip his head back to hold your eye. "The casks with the Morvath mark," you say. "The ones you stamp and never open. What's in them?"
>
> *(If: success)*
> > He holds your stare for a breath, then another, and then his eyes slide away to the landing. A bargeman is watching. So are both of his own men. He wets his lips.
> >
> > "Not here." He tears a corner off a clearance slip and scratches on it with a stub of charcoal. "Mill bank, up past the chapel stair. Green door, brass knocker shaped like a fish. After dark." He pushes it at you. "Come alone. And stop looming at my shutter, people talk."
>
> *(If: failure)*
> > Rennick smiles. "Lads."
> >
> > The bench creaks. A mace haft drives into the small of your back and the second man hooks your knee, and the landing comes up hard and cold under your cheek. River mud, fish scales, someone's spit. A boot settles on your shoulder blade and stays there.
> >
> > Rennick leans out of his shutter to look down at you. When he speaks, it's quiet, for you alone. "Morvath business isn't shouted across a landing. If you want to talk about it like a person, mill bank, up past the chapel stair. Green door, brass knocker shaped like a fish. After dark." The boot lifts. "Let them up. They're paying for the mud on my boards."
> >
> > *(sets `nc_rennick_sour`)*
>
> *(sets `rennick_house`, `nc_rennick_route = "hut"`)*

> ▸ **Leave him to his barges for now.**
>
> You turn back up the slope. Behind you the stamp thumps down on another slip.

*(Outside Morning to Afternoon, the hut is shut.)*
The shutter is down and padlocked. The brazier is a ring of cold ash, and the barges knock against the landing in the dark. Up the slope, a few windows burn along the mill bank.

---

## C. The Drowned Oar (Dusk and Night)

The taphouse hall, after the usual description. *(If: met_rennick, he's named. Otherwise he's "the man in the fur collar".)*

▸ **Take the bench across from the man in the fur collar.**

He has the corner table at the back, away from the fire and the dice. A jug of the dark cider, a plate of eel bones picked clean, and his cane across his knees. His two men sit by the door with their backs to the wall, nursing one mug each and watching the room. The two tables nearest him stand empty.

You pull out the bench across from him and sit.

*(The same disposition greetings as at the hut, slightly reworded for a table rather than a shutter. For example, for `hostile`: "The one who left the cutters to my lads." He stays in his seat. "Sit somewhere else.")*

*(If: intimidated or humiliated)* **(no roll)**

> ▸ **Lean across the table: "Morvath."**
>
> He sets his cup down with great care. Across the hall, his men are laughing at something at the dice table.
>
> "Not in here," he says. "Half this room carries fish for my uncle." He stands, drops a silver bit on the eel bones, and hooks his cane over his arm. "Mill bank, up past the chapel stair. Green door, brass fish on the knocker. Give me the time it takes to walk there." He leaves by the side door, and after a moment his men follow him out.
>
> *(sets `rennick_house`, `nc_rennick_route = "oar"`. The house opens at once.)*

*(Otherwise)*

> ▸ **Slide his jug out of reach and ask about the Morvath casks.** [Intimidation DC 13]
>
> You take his jug by the handle and set it down on your side of the table. "The Morvath casks," you say. "You stamp them. Tell me what's in them."
>
> *(If: success)*
> > He looks at the jug, then at you. The noise of the hall rolls on around you both: dice, a burst of laughter, the fire popping.
> >
> > "Not in here," he says. "Half this room carries fish for my uncle." He stands and drops a silver bit on the eel bones. "Mill bank, up past the chapel stair. Green door, brass fish on the knocker. Give me the time it takes to walk there."
>
> *(If: failure)*
> > "Mine," Rennick says, and nods at the door.
> >
> > His men are already moving. One takes your collar from behind and the other your arm, and they walk you through the side door into the yard between them. In the dark by the midden they put you against the wall, once, hard enough to empty your lungs.
> >
> > Rennick comes out after you, pulling on his gloves. "Morvath business isn't for a taproom. Mill bank, past the chapel stair, green door, brass fish on the knocker. You can come up and talk like a person." He steps around you. "Or you can lie in the yard. Up to you."
> >
> > *(sets `nc_rennick_sour`)*
>
> *(sets `rennick_house`, `nc_rennick_route = "oar"`)*

▸ **Leave him to his jug.**

---

## D. The paper trail

### D1. Orlov at the Factor's Hall

▸ **Ask Orlov who clears the Morvath barges.**

You wait for Orlov's pen to lift. "Barges going down to Port Valen under the Morvath mark," you say. "Somebody here passes them. I'd like to know who."

*(If: rennick_reported or met_morzan)* **(no roll)**

> Orlov looks at you over his spectacles for a long moment. "You're the one who had the curing-shed weights checked," he says. "The Factor remembers that." He pulls a narrow book from the shelf behind him, opens it near the end, and turns it round on the counter.
>
> Column after column of dates and lot marks, and beside every Morvath lot the same cramped initials in brown ink: *O.R.*
>
> "Tollreeve Rennick," Orlov says. "Third lot this month, all at dusk loading, all passed without being opened. Perfectly lawful, if the seal on them is good." He taps another column. "We list a tollreeve's lodging, in case of summons. Mill bank, the green door past the chapel stair." He closes the book. "I didn't show you that."
>
> *(sets `rennick_house`, `nc_rennick_route = "orlov"`)*

*(Otherwise)*

> ▸ **Lay out why it matters: a woman in Port Valen died for this.** [Persuasion DC 12]
>
> *(If: success)*
> > You tell him about the spinner in Dredge-End: the piecework, the treated thread, the bed she died in, and the rent arrears that appeared after. You leave out the names. Orlov's pen stays where he set it.
> >
> > When you finish, he pulls a narrow book from the shelf behind him and turns it round on the counter. Beside every Morvath lot, the same cramped initials in brown ink: *O.R.* Tollreeve Rennick. Under the last entry, in Orlov's own neat hand, the lodging the Hall lists for summonses: *mill bank, green door past the chapel stair.*
> >
> > "My sister spun," he says, and takes the book back.
> >
> > *(sets as above)*
>
> *(If: failure)*
> > Orlov listens with his pen held over the page. When you finish, he dips it. "The Hall shows its books to account holders and to the Factor," he says. "Open an account and come back. I can be very patient." He goes back to his column.
> >
> > *(No retry today. The barge landing and the Oar still work.)*

### D2. Talia's loft

▸ **Ask Talia where the tollreeve lives these days.**

You tell her the name you're after, and Talia's face closes up like a fist.

"Rennick." She sets down the knife she was cleaning. "They moved him off the lofts, did you hear? Down to the barge landing." She sounds pleased about it. "He's got a house on the mill bank now, green door, brass fish on the knocker. Maren's nephew carted his furniture up. Took four trips. Four, for one man and a cane."

*(If: talia_romanced)*
> She looks at you a moment longer. "Whatever you're doing, be careful with him. He's a coward, and cowards pay other people to do their worst."

*(sets `rennick_house`, `nc_rennick_route = "talia"`)*

---

## E. The house on the mill bank (Dusk and Night)

**◈ THE HOUSE ON THE MILL BANK**

The mill bank climbs above the weir in a row of tall, thin houses, their backs to the roar of the water. The green door is the narrowest of them, squeezed between a chandler's and a shuttered counting room, with a brass knocker shaped like a leaping fish.

*(If: route is hut or oar)*
> The door opens before your second knock. One of the guards from the landing looks you up and down, steps aside, and shuts it behind you.

*(If: route is orlov or talia)*
> You knock. Feet on stairs, a pause, the scrape of a bolt. The door opens a hand's width on Rennick himself, in shirtsleeves, a candle in one fist. His face goes the color of tallow.
>
> "How do you…" He looks past you, up and down the empty street. Then he opens the door just wide enough. "Get in. Get in before somebody sees you."

The front room is too small for everything in it. A carved sideboard, two good chairs with brocade seats, a gilt mirror, a rug thick enough to swallow your boots, a writing desk crowded against the window. It's the furniture of a much bigger house. The fire is small and the room is cold. In the corner, an iron strongbox is chained to a ring in the floor.

*(If: route is hut or oar)*
> Rennick is in the better chair with his cane across his knees. His second guard stands behind him by the mirror. "Sit," he says, and points at the other chair with the cane.

*(If: route is orlov or talia)*
> He shoves the bolt home behind you and stays by the door, candle shaking. The stairs behind him are dark and the house is silent. His eyes go to them, then back to you, and you watch him work out that he's alone with you.

### The talk

*(If: met_rennick is false or you never gave him a name)*
> "You've got a name, I suppose," he says.
>
> You give it.
>
> "[Name]." He tries it the way he'd weigh a coin.

Rennick pours one glass from a decanter on the sideboard, for himself, and drinks half of it.

"You asked about the casks," he says. "I'll tell you what I know, because it's nothing. Morvath casks come down from the forest road on carts, lids nailed and tarred. I stamp them. The bargemen take them to Port Valen. A man at the customs tower pays me through a third man, and I never see either of their faces." He shrugs. "They smell like a chapel at a funeral, if you want to know. Resin and ash. I don't open them, and I don't ask."

> ▸ **"Somebody died over those casks. A spinner in Port Valen, in her own bed."**
>
> "Somebody died over the casks," you tell him. "A woman in Dredge-End, spinning thread for whoever buys what's in them. Killed in her bed, and the rent faked after, so nobody would look."
>
> He drinks the rest of his glass. "Then somebody in Port Valen killed her," he says. "Not me. I've never been past the customs tower in my life." He sets the glass down and studies the fire. "My uncle moves whatever pays, [Name]. Poppy tar. Girls who owe him money. Casks I don't open. I learned a long time ago not to ask what's in any of it."

> ▸ **"You stamp them blind? That's either very trusting or very well paid."**
>
> "You stamp them without looking," you say. "Either you're very trusting, or he pays you very well."
>
> A short, sour laugh. "Pays me? He got me this post so there'd be a Morvath seal on the river he didn't have to pay at all." He waves the glass at the room. "Everything in here I bought myself."

*(Both lead to the same next part. Whichever the player didn't pick, they can still pick before moving on.)*

**Then, on the same page:**

"Morvath is my uncle," he says. "My mother's brother. Severin." He says the name like it tastes of something. "Head of the house, such as it is. Weeks ago he went up the forest road to some old barrow with Sefton Rook and a band of hired blades, and he took a trinket with him he'd been waiting on for months. He hasn't come back. The letters have stopped." He nods at the writing desk.

A letter lies open on top of the pile. You catch the first line in a cramped, upright hand: *Osric, the carts will be late again…*

He sees you looking and turns it face down.

> ▸ **"Rook. You say that name like you'd spit it."**
>
> "Rook," you say. "You say his name the way other people say rats."
>
> "Rook is my uncle's right hand." Osric's grip tightens on the glass. "A sword he picked up off the road, and my uncle sits him at his table, pays him in gold and sends him to do the work that matters. Me, his sister's son, he gives a stamp and a shed by the river." He laughs, short and ugly. "Anything worth doing goes to Rook. I get mud."

*(If: rennick_reported)*
> "And when you put me in front of Morzan, it was my uncle who smoothed it over. Do you know what that cost me? Every time he looks at me, he reminds me."

*(If: rennick_disposition = "humiliated")*
> "I watched what you did to my men in that shed," he says. "I remember thinking: that's what Rook would do. That's why you're sitting here."

### The pitch

He leans forward with his elbows on his knees.

"Here's the thing. If Severin's dead up there, Morvath comes to me. All of it, such as it is: the house, the carts, the arrangements in Port Valen. I'm next. There's nobody else." He looks at the fire. "If he isn't dead, he will be, sooner or later, from a fall or a fever or one of his own people. I'd rather it was sooner, and I'd rather know."

"So. Go up the forest road to the barrow. If he's dead, bring me his signet ring. Gold, heavy, the Morvath fish cut in a black stone. Nobody takes that ring off him while he's breathing." He sits back. "If he isn't dead, make him dead, and bring me the ring. Five gold crowns, the day it's in my hand."

*(If: route is orlov or talia, he's still standing by the door with the candle. He says the same, faster, and his voice cracks on "five".)*

> ▸ **"Five crowns for your uncle's ring. Done."**
>
> "Five crowns for the ring," you say. "I'll find him."
>
> Osric's shoulders drop. "Good. Good." He gets up and opens the door for you himself. "Don't come to the landing with it. Come here. After dark."
>
> *(sets `nc_rennick_job = "accepted"`)*

> ▸ **"I'm not your knife. I'll go up there for my own reasons."**
>
> "I'm going up to that barrow," you tell him, "but not for you, and not for your five crowns."
>
> He stares at you. "Then why…" He stops himself. "Fine. Fine. If you change your mind, if you happen across a ring, the offer stands. I won't be hard to find."
>
> *(sets `nc_rennick_job = "refused"`)*

> ▸ **"Or I take what I've heard tonight to Factor Morzan."** [Intimidation DC 12]
>
> "Or," you say, "I walk down to the Factor's Hall in the morning and tell Morzan his tollreeve has been passing Morvath casks blind, for an uncle who sends who knows what down the river under the guild seal."
>
> *(If: success, or intimidated/humiliated, no roll)*
> > Osric goes grey. For a moment you think he'll be sick on his good rug.
> >
> > "Don't." It comes out as a whisper. "Please. You'd hang me and you wouldn't touch Severin, he's got friends at the customs tower who'd see to that. I've told you everything I know. The barrow. Rook. The ring." He swallows. "Take it and go. Just go."
>
> *(If: failure)*
> > Osric's face twitches, then smooths over. "Go on, then," he says. "Tell Morzan. He'll ask for proof, and you'll have a scrap of paper from Port Valen and my word against yours." He nods at the door. "You know where the barrow is now. That's all you're getting from me tonight."
>
> *(Either way, sets `nc_rennick_job = "threatened"`. The ring offer stays open in Part 2b, but at a worse rate: he offers 3 and won't move.)*

**After any answer:**

The bolt scrapes behind you, and the green door shuts. Down below the mill bank the weir roars in the dark.

*(sets `nine_court_stage = "barrow_lead"`, `met_osric_house`, `nc_rennick_named`)*

---

## F. Back at the Open Hand (while `barrow_lead`)

The check-in in Angel's cellar gets one new topic:

▸ **"Rennick's uncle went into an old barrow in the forest and never came out."**

You tell them about the green door, the frightened tollreeve, the uncle who went to the barrow weeks ago with Rook and a trinket and hasn't come back. Lyra listens with her arms folded.

"Then whatever he knew went with him," she says. "Papers. Names. Who he paid." She looks down at the table. "Somebody was paid to kill her, [Name]. That's all I want. A name."

Simeon clears his throat. "A man like that writes everything down. He'd have to, to cheat people properly."

---

## Notes for review

1. **Severin's name.** Osric says it, since he's family. The brigands still only say "the Factor".
2. **"Osric" reveal.** The first line of the uncle's letter on the desk.
3. **The ring.** A Morvath fish in a black stone. It needs its own icon when it's built.
4. **Orlov's line "My sister spun".** It's an invented detail that gives him a reason to help. Cut it if you'd rather he stays dry.
5. **Talia's "Maren's nephew."** Invented, cut freely.
6. **A failed threat** still leaves the barrow as the next step, with a worse rate in 2b.
7. **Nothing names the Nine Court.** Osric's "a man at the customs tower pays me" is as close as he gets.
8. **Not in 2a:** the ring handover, Lyra's revenge quest, any reward coin.
9. **Barrow already cleared.** If the player already carries the Morvath ring when they reach the house, E skips the pitch and goes straight to the handover. That is Part 2b, built with the barrow's Severin scenes.
