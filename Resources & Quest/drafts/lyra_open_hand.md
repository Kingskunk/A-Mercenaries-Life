# Lyra's Mornings at the Open Hand · Playable Draft

Play this from the Story Boards server (`/draft#file=drafts/lyra_open_hand.md`). It is the first of three pieces that finish Lyra's week (the others: Hearthday drinks with Angel, Hallowday at home).

Side panel flags worth trying: `lovers` (she has spent a night with him), `weather_wet`.

**Not used (2026-12-13).** The designer wants Lyra only present in the shop, at work, with no conversations there.

Notes for the build:

- **When.** Morning and Midday, every day but Hallowday, once Three Crowns is finished (`tc_stage = "done"`). In the afternoon she has gone home, and Angel is at the counter alone as now. Hallowday: the shop stays open with Angel alone, and the AI's schedule line for that day is corrected to match.
- **Where.** A button on the shop's own menu (`cut_pawn_hub`), under the trade panel. The shop's arrival text gets one line that shows what she's doing.
- **Once a day.** After one talk the button is gone until tomorrow.
- **Order.** The first visit, then four scenes that each play once, then the short described mornings for good, four in turn. The scene behind the curtain needs `lovers`; until then it is passed over and the short mornings start without it. It plays on the first visit after they become lovers.
- **Time.** 10 minutes, or 15 for the four scenes.
- **No reward and no bond.** The one coin in it is two copper bits, if he chooses to give them.
- **What she remembers.** The four scenes go into her own knowledge pool (`rp-knowledge/own_lyra.js`), so she can talk about them in roleplay.
- The children are mentioned, and they are never in the shop.
- Lines starting with `//` inside the draft are notes and never print.

```play
let name = Rowan

# start
[b]LYRA AT THE OPEN HAND · PLAY DRAFT[/b]

Pick where to start.

- The shop, with what she's doing that day -> oh_hub
- 1. The first visit -> oh_first
- 2. Grandmother's chain -> oh_chain
- 3. Two copper bits short -> oh_fiddle
- 4. Guess the price -> oh_guess
- 5. Behind the curtain, once you're lovers -> start_lovers
- The short mornings, after all that -> oh_short_1

# start_lovers
set lovers
-> oh_curtain

# oh_hub
[b]◈ THE OPEN HAND[/b]

// The shop's own description prints here, as it does now. Then one of these, turning by the day:

Lyra is up on a crate behind the counter, tying tags onto a row of boots. She sees you come in, and points at you with the string in her teeth.

// The other three:
// Lyra is at the far end of the counter with a man who wants more for his kettle than he's going to get. She winks at you over his shoulder.
// Lyra has a drawer of loose buttons tipped out on the counter, and she's sorting them by size. She looks very glad to see somebody.
// Lyra is holding a lamp up to the window to see whether the glass is cracked. She waves at you through it.

? weather_wet: There's a row of wet footprints from the door to the counter, and a bucket under the one place the ceiling drips.

- Talk to Lyra. [~10 min] -> start
- Back to the street. -> start

# oh_first
Lyra is standing on a crate behind the counter with her back to you, trying to get a copper pan down from the top shelf.

"I'll be with you in a minute," she calls.

"Take your time," you tell her. "I heard the service here was terrible."

She turns round so fast that the pan hits the shelf. It rings like a bell. Angel is writing something down at the other end of the counter, and she doesn't look up.

"If that's dented, it's coming out of your pay," says Angel.

"It was dented already. I wrote it on the tag." Lyra climbs down and shows you. The tag says DENTED, and she has underlined it twice.

=== Lean on the counter…
-> oh_first_2

# oh_first_2
"Look at you, behind a counter," you say. "Do you like it?"

"I do, you know." She sounds surprised about it herself. "I know what everything's worth. I spent three years learning that, and I never thought anybody would pay me for it."

"It's a good use for it."

"It's warm, and I get to sit down, and nobody's chasing me." She sets the pan on the counter between you and lowers her voice. "And people tell you everything. I've only got to say 'this is lovely, why are you selling it?' and off they go. There was a man in here trying to sell his wife's best hat, and she was behind him in the queue."

"What did she do?"

"She put it on and haggled for him. She got him another copper."

"She got it out of me," says Angel. "I was too frightened to argue."

Lyra grins and hangs the pan on a hook, dent to the wall. "I'm here every morning, right up till the afternoon," she tells you. "Well, not on the rest day. So if you're going past, come in and lean on something. It makes us look busy."

- Let her get back to work. -> start

# oh_chain
The man in front of you has a gold chain laid out on the felt, and one hand flat on his heart.

"It was my grandmother's," he tells Lyra. "She wore it every day of her life."

Lyra holds it up to the lamp. She lets it run through her fingers into her other palm, and bounces it there once or twice. Her face is very kind.

"It's beautiful," she says. "You must be heartbroken."

Over his shoulder, she gives you a look.

- Leave it to Lyra, and watch. -> oh_chain_watch
- "What was her name, your grandmother?" -> oh_chain_name
- "I'll buy that from you, if she won't." -> oh_chain_buy

# oh_chain_watch
You find a shelf to look at.

"I can do you two copper," says Lyra.

"Two copper? That's gold!"

"It's brass. It's nice brass." She scratches the clasp with her thumbnail and shows him what's underneath. "There's a woman on the quay who sells them off a tray. They're three copper each, or four for a silver if she likes your face. So I'm being generous, really. Yours has been worn."

-> oh_chain_end

# oh_chain_name
"What was her name?" you ask him. "Your grandmother."

The man turns round. He looks at you, and then he looks at the shelves. "Kettle," he says.

"Kettle?"

"It was short for something."

"That's lovely," says Lyra, and her voice only wobbles a bit. She scratches the clasp with her thumbnail and shows him what's underneath. "I can do you two copper. It's brass. But it's nice brass, and I'm sorry about Kettle."

-> oh_chain_end

# oh_chain_buy
"If she won't have it, I will," you say. "How much do you want?"

His whole face lights up. "Four silver," he says. "To you."

"Four silver!" says Lyra. "That's a good price. You want to get in quick." She holds the chain out to you with the clasp turned up, and scratches it with her thumbnail. Under the yellow it's the wrong colour altogether. "Unless you'd like the one the woman on the quay sells, off her tray. It's the same chain. Hers are three copper."

You tell him you'll have a think about it.

-> oh_chain_end

# oh_chain_end
He takes it well. He puts the chain back in his pocket, wishes you both a good morning, and stops in the doorway to look up and down the lane for somewhere else to try.

"That's his third grandmother," says Lyra, when the door has shut.

"You knew what it was before he'd finished talking."

"It didn't weigh anything. Gold's heavy. You'd be amazed how little of it you can carry when you're hanging off a gutter." She hears herself, glances at Angel, and goes a bit pink. "I used to take things like that by mistake. I got laughed at for a month. I've never done it since."

"So that's how you learn it."

"That's how I did. Nell's learning it from a chart. She's already better than me at silver."

- Say goodbye to them both. -> start

# oh_fiddle
An old man is counting copper onto the counter one bit at a time. There's a fiddle case by his elbow with a ticket tied to the handle. Lyra is counting along with him under her breath.

"Ten," he says. "Eleven. Twelve." He feels in his pocket, and then in the other one. He starts again from the beginning.

It comes to twelve again. You can read the ticket from here. It says fourteen.

Angel has come to the end of the counter to see what's taking so long.

- Put the two copper down yourself. [2 Copper Bits] -> oh_fiddle_pay
- Ask Angel about something on the top shelf, at the back. -> oh_fiddle_angel
- Wait and see what Lyra does. -> oh_fiddle_wait

# oh_fiddle_pay
You reach past him and put two copper bits down at the end of the row.

"You dropped these," you tell him.

He looks at them, and then up at you. He knows how many he had. "I must have," he says. "Thank you."

"Fourteen," says Lyra straight away, and sweeps the lot into the drawer before anybody can change their mind.

-> oh_fiddle_end

# oh_fiddle_angel
"What's that one?" you ask Angel. "Up there at the back. Behind the birdcage."

"It's a birdcage," says Angel. "There's another one behind it." But she drags the crate over, and she climbs up, and she takes her time about it with her back to the counter.

"Fourteen!" says Lyra behind you, very loudly. The drawer slams.

Angel brings the second birdcage down and puts it in your arms. "I can still count when I'm standing on a box," she says in your ear. She goes back to her end of the counter, and that's all you hear about it.

-> oh_fiddle_end

# oh_fiddle_wait
Lyra puts her hand over the coins before he can start a third time.

"Fourteen," she says.

"I made it twelve."

"You skipped two. I was watching." She sweeps them into the drawer, unties the ticket, and pushes the fiddle across to him. "You'd better check it's still in tune. I had a go on it, and I'm really bad."

Angel looks at the drawer, and at Lyra. Then she turns the page of her book. "That will be coming out of somebody's pay," she remarks.

"I know," says Lyra.

-> oh_fiddle_end

# oh_fiddle_end
He opens the case right there on the counter. He's got swollen knuckles, and you wouldn't think they'd bend, but he tucks the fiddle under his chin and plays something quick with a lot of stamping in it. People stop in the lane to look in through the window.

"He's got a wedding to play at," Lyra tells you under the noise. "They'll feed him, and he'll have the money to leave it here again by the end of the week. He's been doing it since before I was born."

"And you'll be two copper short every time."

"I've been two copper short," says Lyra. She's tapping on the counter with both hands. "Somebody always let me off."

- Stay until the end of the tune. -> start

# oh_guess
The shop's empty. Lyra has her chin on her fist and a whole tray of odds and ends in front of her, and when she sees you she sits up straight.

"Good. You're going to play a game with me," she says. "I hold something up, and you tell me what Angel paid for it."

"What do I get if I win?"

"You get to have been right." She digs about in the tray and puts something down in front of you. It's a fish. It's carved out of some dark wood, about as long as your hand, with two bits of green glass for eyes, and it has the angriest face you've ever seen on a fish.

- "Nothing. Somebody paid her to take it away." -> oh_guess_nothing
- "Three copper, and she was being kind." -> oh_guess_copper
- "A gold crown. It's got to be worth something, with that face." -> oh_guess_crown

# oh_guess_nothing
"Somebody paid her to take it away," you say.

"That's what I said!" Lyra slaps the counter. "I said that exactly, and she was so offended."

-> oh_guess_end

# oh_guess_copper
"Three copper," you say. "And she was being kind."

"You'd think so, wouldn't you?" says Lyra. "So did I. I said it to her face."

-> oh_guess_end

# oh_guess_crown
"A gold crown," you say. "You don't carve a face like that for nothing."

Lyra stares at you. "Did she tell you?"

"She didn't tell me anything. I just like him."

"You're no fun at all," says Lyra. "Nobody's got that right. Simeon said two silver, and he does this for a living."

-> oh_guess_end

# oh_guess_end
She pushes her thumbnail in behind one of the glass eyes, and the fish's whole head comes off. It's hollow inside, and lined with red cloth.

"It's for smuggling things," she says happily. "You could get twenty rings in there and leave him on a shelf, and nobody would ever pick him up, because look at him. She paid a gold crown for it and she's turned down two. I'd have walked straight past it. I must have walked past dozens of them, when I was robbing people."

"That must hurt."

"It really does." She puts the head back on and turns the fish round to look at you. "I want to take him home and put him on the shelf by the door, to frighten the rent man. Angel says I can have him when I've earned a gold crown's worth of him."

"How far have you got?"

"The tail," says Lyra.

- Leave her with the fish. -> start

# oh_curtain
// Needs lovers. Plays once, on the first visit after it's true.
Angel sees you before Lyra does. She puts down her pen.

"I have to go and count something," she says.

"Count what?" Lyra has her head under the counter, and it comes out muffled.

"I'll think of it when I get there." Angel takes her shawl off its hook. She stops next to you on her way to the door, and pats you on the arm. "A quarter of an hour. And turn the sign round. I've got a reputation."

The bell rings behind her. Lyra comes up from under the counter with a box of candle ends in her arms, and looks at you, and looks at the door.

"She's unbelievable," says Lyra. She puts down the box.

- Turn the sign round. -> oh_curtain_yes
- "I only came in to say good morning." -> oh_curtain_morning

# oh_curtain_yes
You turn the sign round. When you look back she's already holding the wool curtain open for you.

It's dark behind it, and there's just about room for two people and a broom. She pulls you in by the front of your clothes. She's been eating an apple, and you can taste it. Her back bumps the wall, and something metal falls off a nail and goes rolling away down the cellar stairs, and she laughs against your mouth and doesn't stop.

"I've got a shop to run," she says after a while. She hasn't let go of you.

"Then run it."

"I'm going to. In a minute."

=== Listen. Somebody's coming up the stairs…
-> oh_curtain_simeon

# oh_curtain_morning
"I only came in to say good morning," you tell her.

"Did you?" Lyra comes round the counter and turns the sign round herself. She takes hold of you by the front of your clothes, and walks you backwards through the wool curtain, where it's dark and there's just about room for two people and a broom.

"Good morning," she says, and kisses you. She's been eating an apple, and you can taste it. Something metal falls off a nail by her shoulder and goes rolling away down the cellar stairs. "There. Now you've said it."

=== Listen. Somebody's coming up the stairs…
-> oh_curtain_simeon

# oh_curtain_simeon
Simeon comes up out of the cellar with a lamp in one hand and a brass funnel in the other. He gets as far as the top step before he sees the two of you.

"This fell on me," he says.

"Sorry, Simeon," says Lyra. Her hair's come down on one side.

He looks at the funnel, and then he looks hard at the wall. "I can't see a thing without my spectacles," he tells you both. They're on his nose. He hangs the funnel back on its nail, turns himself round, and goes down again a good deal faster than he came up.

Lyra waits until the bottom stair has creaked, and then she starts to laugh. She laughs so much that she has to hold on to you.

"Go away," she says, when she can. She ties her hair up again, and pushes you out through the curtain, and kisses you once more on the other side of it, in front of the window. "Go on. Some of us have got work to do."

- Turn the sign back round on your way out. -> start

# oh_short_1
// The short mornings, four in turn by the day. Described, so they stand repeating.
Lyra makes you hold one end of a tape while she measures a rug. She tells you what came in this morning, and which of it she thinks was stolen, and she's usually right. You stay until somebody else comes in wanting to be served.

=== The next one
-> oh_short_2

# oh_short_2
There's a queue, so Lyra hands you a cloth and a box of spoons and puts you to work at the end of the counter. Between customers she leans over to see how you're doing. You get through about half of them before she takes the cloth off you and says she can't afford you.

=== The next one
-> oh_short_3

# oh_short_3
Lyra cuts her apple in two and gives you the bigger half. You eat it leaning on the counter together and looking out at the lane, and she tells you what she'd give for everything that goes past.

=== The next one
-> oh_short_4

# oh_short_4
Somebody has sold Angel a box of hats. Lyra puts every one of them on you in turn, stands back to look, and writes a price on the tag. The worst one costs the most.

=== And if you're lovers
-> oh_short_lovers

# oh_short_lovers
// Added to the end of a short morning when lovers is true, on every other visit.
When Angel goes to the window to see to a customer, Lyra leans across the counter and kisses you, quickly, and goes straight back to what she was doing.

- Back to the start. -> start
```
