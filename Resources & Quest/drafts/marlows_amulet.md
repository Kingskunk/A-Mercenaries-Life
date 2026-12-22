# Marlow's Amulet · Playable Draft (2026-12-21, built the same day in `simeon_penn.txt` `sp_marlow` and `timbermouth/marlows_amulet.txt`)

Play this from the Story Boards server (`/draft#file=drafts/marlows_amulet.md`). It closes the amulet's story: Simeon has no more use for it, so the player takes it home to Marlow in Timbermouth.

## Decided (the designer, 2026-12-21)

- The amulet has been in the Marlow family for generations.
- **Jonas made up the Longshade trapper.** Clara believed him, so her line in `lovely_letter.txt` (`tm_ll_amulet_hint`) stays as it is.
- The amulet isn't needed again. It leaves the player's pack for good.

## Where it goes

- **Simeon's shop** (`ma_simeon`): a button once The Second Road is complete (`sp_research_day > 0`). By then the player has told Simeon about the standing stones, so both barrow doors are open for good. It can be taken straight away or on any later visit, and it fills the week Simeon asked for.
- **Marlow's General Store** (`ma_store`): a button at the counter, in the shop's own hours.
- It ends at the store. There is no visit back to Simeon (the designer, 2026-12-21).
- No checks, no fight. Turning Simeon down leaves the button on his menu.

## Choices made here, for the designer to change

- **How the player learns whose it is:** Rook's crew, the green journal and Clara can all be missed. Simeon still has Severin's letter case, so he finds a line in the accounts. The barrow's page already says that sheet lists more than it quotes.
- **Why Jonas lied:** he meant to sell it to pay for the carrier's post Clara is saving for. He told her it came from a trapper so she wouldn't stop him.
- **Clara gets it,** and it doesn't go back on the stand. Jonas only put it up there to find a buyer.
- **The chain:** Clara's line has it on a chain, and Severin wore it on a waxed cord. Jonas notices.
- **"It was given to us."** That is all the family remembers. A player who studied the carved hall may think of the emperor hanging an amulet on the woman at the front. Nobody says so.
- **Reward:** a hooded lantern, lamp oil and three trail rations, or Heroic Inspiration for turning them down. It doesn't count toward levelling up.

## Notes for the build (all done)

- New state: `ma_told` (the player agreed), `ma_day` (**the day the amulet was returned**, 0 until then) and `ma_gift`.
- `has_factors_amulet` goes false at the store. Only the two barrow doors read it, and both are open by then.
- `ma_store` sets `met_tm_clara` if she's still a stranger. The page names her.
- A quest log entry (Marlow's Amulet), a row in `QUESTS.md`, and the lorebook entries for Jonas and Clara (hers repeats the trapper story).
- **Clara's roleplay sheet** (`rp-characters/clara_marlow.js`, the `tm_amulet_foreshadowed` line) says the amulet is missing and came from a trapper. That line should only show until the return. Afterwards, whether or not she ever told the player about the theft, a new line gives:
  - how long ago the player brought it back, worked out from the saved day and `campaign_day`, the way her other dated lines are
  - that it was her father's and had been in the family for generations, and that nobody remembers who gave it to them
  - that Jonas made the trapper up, because he meant to sell it to pay for her carrier's post
  - that he gave it to her, and that it's always cold
  - what the player took or turned down as thanks
  - that she doesn't know what it opened, or anything about the barrow, Simeon or the Court
- **A second line in the same file** (near line 255) has Marlow still refusing to hire guards over the missing amulet, whether or not it is back. It needs the same check.
- A play script with `"refresh": true` for each reward.

```play
let name = Rowan

# start
[b]MARLOW'S AMULET · PLAY DRAFT[/b]

Pick where to start. The flags in the side panel change what the player already knows.

- Simeon's shop, once The Second Road is complete -> ma_simeon
- Marlow's store, and you've met Clara -> start_met
- Marlow's store, and Clara told you about the theft -> start_told
- Marlow's store, and you've never spoken to Clara -> start_stranger

# start_met
set met_clara
unset clara_told
-> ma_store

# start_told
set met_clara
set clara_told
-> ma_store

# start_stranger
unset met_clara
unset clara_told
-> ma_store

# ma_simeon
// The button on the shop's menu: "Ask him what else he's found in Severin's papers." [~15 min]
"Is there anything else in Severin's papers?" you ask.

"One thing. It isn't about the Court." Simeon slides a page of accounts across to you and puts his finger under a line near the bottom. [i]Rook's men, for the piece from Marlow's storeroom, Timbermouth. 4 marks.[/i]

? knows_marlow: "You told me it came from somebody called Marlow," he says. "Now I know which town he's in."

? clara_told: "He runs the general store there. His sister showed me the empty stand," you say. "They never found out who took it."

? not knows_marlow and not clara_told: "The piece," you say. You get the amulet out and look at it. "This? He had it stolen?"

? not knows_marlow and not clara_told: "From a storeroom," says Simeon. "I'd always thought he dug it up somewhere."

Simeon nods at the amulet. "I've got my copy of the writing, and you've opened both of those doors. I can't think of anything else we need it for."

"So it ought to go home."

"I think so. Somebody's been missing that." He takes the page back. "I'd go myself, but it's two days on the road, and I've got eleven boxes to read."

- "I'll take it back to him." -> ma_yes
- "What if somebody steals it again?" -> ma_safe
- "I'm not ready to give it up yet." -> ma_no

# ma_safe
"What if somebody steals it again?" you ask. "I'd be handing him the same trouble he had before."

"It's a key, and the doors are open. Nobody has to steal it now. They could just walk in." Simeon thinks about that, and he doesn't look very happy about it. "Marlow will be all right, anyway."

- "Then I'll take it back to him." -> ma_yes
- "Let me hang on to it a bit longer." -> ma_no

# ma_no
"I went through a lot to get this," you tell him. "Let me hang on to it for now."

"It's up to you." Simeon puts the page away in the drawer. "He's been without it this long. Another week won't hurt him."

// Back to the shop's menu. The button stays.
- Ask him about it again. -> ma_simeon

# ma_yes
"I'll take it back to him," you say. "What do I tell him about it?"

"That you got it off a thief. It's true, and he'll sleep better." Simeon picks the amulet up in his sleeve for one last look, and then he gives it back to you.

// Quest starts: Marlow's Amulet. Back to the shop's menu.
- Take the amulet to Timbermouth. -> ma_store

# ma_store
// The button at the counter: "Put the amulet down in front of Marlow." [~20 min]
You put the amulet down on the counter.

Marlow is in the middle of weighing a sack of nails. He looks over, and he lets go of the sack. The beam swings up and bangs against its stop, and he leaves it there.

"Where did you get that?" he says.

"From the man who paid to have it stolen. He's dead now."

"Somebody paid for this?" He puts his palm flat on the metal. "It's still cold. My father used to hold it on the back of his neck when he'd been driving all day in the heat. He said it was better than a bath."

? met_clara: Clara has come over from the shelves with a reel of twine in her hand. "Father did?" she says. "Jonas, you told me you got that from a trapper."

? not met_clara: The young woman has come over from the shelves with a reel of twine in her hand. "Father did?" she says. "Jonas, you told me you got that from a trapper."

? clara_told: "That's what I heard as well," you say.

? not met_clara: "This is my sister, Clara," Marlow tells you. He's still looking at the amulet.

=== Wait for him to answer her…
-> ma_truth

# ma_truth
"There wasn't any trapper," says Jonas. "It was Father's. He had it from his mother, and she had it from hers, and it goes back a long way before that. It's been in a box under my bed since he died."

"Then why did you tell me that?" says Clara.

"Because I was going to sell it." He rubs the back of his neck. "You've got that tin upstairs, for your letters and parcels. I've seen what you put in it. You'd be forty before you could open the doors. So I put this up on the stand, where people would see it, and I waited for somebody to ask."

"I'd have told you not to!"

"I know. That's why I said it was a trapper's."

Clara opens her mouth, and then she shuts it again and puts the twine down.

"And then it was stolen," you say, "and you couldn't tell her what she'd lost."

"I'd lost our family's one good thing over a tin of coppers." Jonas shakes his head. "I let her think I was too mean to pay for guards."

- "You were trying to do something kind for her." -> ma_kind
- "You should have told her." -> ma_should
- "Did your father ever say where it came from?" -> ma_where

# ma_kind
"You were trying to do something kind for her," you say. "You made a mess of it, that's all."

"He did," says Clara. "He made a terrible mess of it." But she bumps her shoulder against her brother's arm.

"Did your father ever say where it came from?" you ask him.
-> ma_given

# ma_should
"You should have told her," you say. "It was hers as well."

"Yes," says Jonas. He turns to his sister. "I should have. I'm sorry, Clara."

She stares at him. "Say that again. I want to remember it."

He goes back to looking at the amulet, and his ears have turned red.

"Did your father ever say where it came from?" you ask him.
-> ma_given

# ma_where
"Did your father ever say where it came from?" you ask him.
-> ma_given

# ma_given
"He didn't know. Nobody did, by then. My grandmother always said it was given to us, but she couldn't tell you who by, or what for." He picks the amulet up and frowns at the cord. "This is wrong. It had a chain."

"The man who stole it must have changed it."

"It was a good chain, too," says Jonas.

He looks up at the empty stand over the top shelf. Then he holds the cord open in both hands, and he puts it over Clara's head.

"I'm not selling it," he says. "You have it. He'd have wanted you to."

Clara looks down at it. She slips it inside her collar, and then she yelps and pulls it straight out again. "That's freezing!"

"I did say," says Jonas.

She laughs, and she wipes her eyes with the back of her wrist.

=== Give them a moment…
-> ma_thanks

# ma_thanks
Jonas comes round the counter and holds out his hand. "I never asked your name."

? not bluffed: "It's ${name}."

? bluffed: "It's ${name}," Clara says, before you can. "He tried to pass me a forged letter once." She looks at you. "I'm letting you off for that."

"Jonas," he says, and he shakes your hand. "You could have sold that anywhere, ${name}, and I'd never have known. Thank you." He waves at the shelves. "I'm no good at speeches. Let me give you something for the road."

- "I could use a few things for the road." -> ma_take
- "I don't want anything for it. I'm glad it's home." -> ma_free

# ma_take
"I could use a few things," you tell him.

He takes a lantern down off its hook, tries the hood twice to be sure it closes, and puts a can of oil next to it. Clara adds three parcels of trail food and ties the whole lot up with twine.

"What do I write down for that?" she asks him.

"Nothing," says Jonas.

Clara turns to you. "I've worked here all my life," she says, "and I've never heard him say that."

[b][🏮 Hooded Lantern | 🛢 Lamp Oil | 🥖 +3 Trail Rations][/b]
-> ma_done

# ma_free
"I don't want anything for it," you say. "I'm glad it's home."

Jonas looks at the shelves, and then at you, as if there's a sum here that won't come out right. "Nothing at all?"

"Leave him be, Jonas," says Clara. "He's being nice."

"Well," says Jonas. He shakes your hand again, for longer this time.

[b][✨ Heroic Inspiration][/b]
-> ma_done

# ma_done
? romance: Clara walks you as far as the nail kegs. When her brother turns back to the scale, she catches hold of your hand and squeezes it hard.

Behind you, Jonas puts the sack of nails back on the scale and starts again from the beginning.

[b]Quest complete: Marlow's Amulet[/b]

// Back to the store's menu.
- Play it again. -> start

```
