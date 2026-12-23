# Any Questions: outline

Step 2 of `prompts/quest_design_prompt.md`. The story board is `boards/any_questions.json`. Built 2026-12-23 in `timbermouth/barleycross/any_questions.txt`; the live game is the source from here on. It started as the idea "the forger, and an end to Sefton Strickland's story" in `MECHANIC_IDEAS.md`.

## How the live game differs from the draft

- **Strickland's deal** comes to the table when the player orders the stew at the Split Pine on the evening before the hearing. If the player isn't there that evening, Strickland is on the Hall's front steps on the day.
- **Emmet's letter** after an evening deal comes the next time the player is in Barleycross by day. After a deal on the steps, Emmet comes out of the doors with the news.
- **The leads** (the Hall's copy, the daybook, Nance) close on the day of the hearing.
- **The two families** in `bc_aq_deeds "open"` are told by the young recorder, three weeks later.
- **Ruddock's strip:** after `answered` it can be bought from Wenna for six gold crowns, whether The Boundary Stone was lost or never reached a hearing (`bs_stage "settled"`, no quest credit for that one). A leased strip becomes the farm's own.

## What it's about

Emmet Rowe lost out in *Show of Hands* because he was too embarrassed to ask Sefton Strickland a question. This time he asks one, in front of everybody.

Strickland has a second loan paper with Emmet's name on it. Emmet never signed it. Strickland is careful. He cheats people with half-truths, because nobody can prove that he lied. So he never says that Emmet signed it. He only says, "That's his name on it." The player's job is to get Emmet to the one question he can't answer safely: **"Did I sign that?"**

**The catch:** once he's caught, Strickland will give up anybody he can to help himself. The Hall's own records clerk, Philippa Nance, made the paper and put a copy in the Hall's records. Years ago she did the same for nineteen poor families, so that they could keep their homes. If he names her, those homes are in danger.

**How bad it is:** forging a paper is one of the worst crimes in the Gilded Scales. Everything they do rests on people trusting what's written down. Paying for a forgery is just as bad as making one.

## What the player does

1. **Barleycross:** Emmet has a paper he didn't sign and five days to answer it.
2. **The Factor's Hall:** look for the Hall's copy. It's there, and that's the problem. Then find out that nobody wrote it in the daybook.
3. **The records room:** meet the clerk who put it there, and decide what happens to her.
4. **The evening before:** Strickland offers a deal.
5. **The hearing:** get him to answer Emmet.

## Trigger and level

- **Level:** any. No fight.
- **Needs:** *Show of Hands* finished at least seven days ago (`bc_sh_day`), whatever its ending. After `close` and `bought`, the later visit at Long Meadow comes first if it's still waiting (`bc_sh_visit`).
- **If the player owns half the Pellam farm** (`pf_owned`): *The Boundary Stone* has to be won or lost first.
- **Hidden while** the farm is for sale (`pf_stage` offered or agreed), and from 20 to 30 Scorpio, so the five days never run into Harvest Home.
- **Where:** Barleycross, by day, outside the Gathering Hall, or inside its door in bad weather.

## Start

**After `turned`:** Emmet and Wenna are on the bench together. She's already been through the paper with him, and she's furious. He reads it out to the player himself. Wenna would go to Timbermouth, but everybody there knows that she can't stand Strickland, so Judith needs to hear it from somebody else.

**After the other endings:** Emmet is round the side of the Hall on his own. He asks the player to read it to him: "All of it. Out loud." Wenna could have read it, but he hasn't told her. He's ashamed that it's happened twice.

**What it says:** Emmet borrowed another 8 gold crowns on the same day as the first loan. If he can't pay, he's out of his house. Judith Thorley will hear it at Timbermouth's Factor's Hall in five days.

**What he asks:** come to the Hall and help him prove that he never signed it. Nobody believes him, because he's already signed one paper he hadn't read.

**What's in it for the player:** people who'll owe him one. Emmet and Wenna are worth having as friends, and so is a Factor. Nobody offers him any money for it. If he wins, Judith gives him 3 gold crowns of her own accord, and he doesn't know that beforehand.

**What he's hiding:** he isn't completely sure. He's gone over that day so often that he's started to wonder if he did sign two.

**Does Wenna know?** After every ending but `turned`, the player can try to get him to tell her. One try, **Persuasion or Insight DC 12**, or leave it to him.
- **Success:** he tells her, and she comes to the hearing.
- **Failure, or leaving it:** he makes the player promise not to say anything, and she isn't there.

**Saying no** is always there. So is walking past him. The five days start when he shows the player the paper, whether they help or not.

### How he treats the player

| `bc_sh_ending` | Emmet now | How he is with the player |
| --- | --- | --- |
| `turned` | Owes nothing. Helps Wenna, and is learning to read | A friend |
| `exposed` | Still has his farm, and is working off the loan | Ashamed. They were there when the Hall laughed |
| `close` | Rents his house from Strickland. The farm and the ox are gone | Can hardly look at them. They were right, and he didn't listen |
| `bought` | The same, and he thought Strickland was his friend until this paper | Trusts them completely. He doesn't know that they took Strickland's gold |

## People

| Who | What they want | What makes them hard |
| --- | --- | --- |
| **Emmet Rowe** | To keep his family in their house | He doesn't trust his own memory, and he's frightened of asking |
| **Philippa Nance** (new), human, sixties, the Hall's records clerk for thirty years | To keep the nineteen families safe, and to stay out of irons | She's guilty, and she's right about what could happen |
| **Sefton Strickland** | Emmet's land with nobody living on it | Calm and polite. Everything he says is true |
| **Judith Thorley** | A Hall that people can trust | The Hall has a copy, so as far as she's concerned the paper is real. If it isn't, it's her own Hall that failed |
| **Wenna Hart** | To see Emmet keep his house, and to know who used her dead father's name | She's angry, and everybody knows she can't stand Strickland |

**How the Hall works.** Every deed, loan and sale in the district is recorded there. The clerk stamps a copy, puts it away, and writes a line in the daybook on the day it comes in. If the Hall has no copy, the paper is worthless. That's why nobody doubts one that's there.

**Wenna's part.** She speaks up for Emmet at the hearing, and she can speak up for the nineteen families afterward. She spent years quietly paying other people's seed debts, so she understands why Nance did it. It's also personal: the dead man's mark on Ruddock's paper was her father's, and Nance made it. She never asks Emmet's question for him.

**Nance's story.** Years ago, damp ruined a chest of papers while she was in charge of it. Nineteen families' deeds were in there. She wrote them all again from memory and made up the signatures, so that nobody would lose a home over her mistake, or find out about it. What the papers say is true. Strickland found out. He has never threatened her. He mentions it, and then he asks for something small.

## Flow

**Open for five days, then one morning at the Hall.** The player can sleep, travel and do other work. The hearing is held on the fifth day with or without them. If the Hall is shut for the rest day, it's held the day after.

## Middle

### 1. The Factor's Hall: is there a copy?

The young recorder looks for it, and she finds it: stamped, put away, with Emmet's name at the bottom. "I'm sorry," she says. If Emmet hears that, even he thinks he must have signed it.

**One try at the daybook:**
- **Investigation DC 12:** ask for the daybook and go through that day's lines. DC 10 if the player has seen the first loan paper (`bc_sh_paper`), because they know what the line should say.
- **Persuasion DC 12:** talk the recorder into going through it with them.

**Success:** Emmet's first loan has a line. The second, made on the same day, has none. The copy was put in later, by somebody who can get at the records. That's **proof** for the hearing.

**Failure:** it's a long day's page in small writing, and the recorder needs the book back. No proof, and no second try.

**Either way** the recorder says who puts the copies away: Philippa Nance, in the records room at the back. "She's been here for thirty years. She doesn't make mistakes."

**Taking it straight to Judith:** she won't hear one side without the other. She'll look at it at the hearing, and a missing line could be a clerk's slip.

### 2. Nance

She's at her desk among the shelves. She's helpful until she sees which paper it is.

- **Persuasion DC 13:** Emmet is so worn down that he half believes he signed it. She can't stand that.
- **Insight DC 13:** she's frightened. The player guesses that somebody made her do it, and nobody has ever asked her that.
- **Tell her about the missing line**, if the player has the proof. No roll. She's the only one who writes in the daybook, and Judith will see it at the hearing, so this is her one chance to explain first. The line is missing because she made the loan long after its date, and that day's page was already full.

**Success:** she tells them everything, and she shuts the door first. Strickland asked her for it, and she couldn't refuse, because he knows about the nineteen. She copied Emmet's name from the first loan. That's **her account**, for the hearing.

**Failure:** "Nineteen families are still in their houses because of me. Think about that before you go talking to Judith." Then she asks them to leave. No account.

**Either way** the player learns about the nineteen, and works out that Strickland will name her if he's made to answer.

**Then one choice, if she's still talking:**
- **Tell her to leave town before the hearing.** She's gone that night, and she won't be put in irons. She loses her home, and nobody is left who knows which nineteen papers they are.
- **Tell her to stay and face it.** She'll be there to help put things right.
- **Tell her nothing.** The same as staying, but she wasn't warned, and she says so afterward.

### 3. Strickland's offer

Only if the player has been to see Nance. The evening before, he sits down at their table in the Split Pine. If they aren't in town, he's outside the Hall in the morning.

He'll burn the paper, the Hall's copy will disappear, and he'll pay them **5 gold crowns**. Nobody has to say anything about Nance. The player can ask him why. "Because tomorrow you might ask me something."

Taking it means helping to hide a serious crime, and he says so himself.

**Take it or turn him down.** He's pleasant about both.

### 4. After `bought`: tell Emmet

If the player took Strickland's gold in *Show of Hands*, they can tell Emmet at any time before the hearing. It hurts him, but he still needs the help. If they don't, Strickland mentions it at the hearing, because it's true.

## The hearing

The Hall's doors are shut for it, and Judith's table is out on the floor. Emmet, his wife and Strickland are there. So is Wenna, if she knows.

**If Wenna is there,** she asks Judith where the money went. The first loan went on an ox and a silver mark for every house, and the whole village saw it. If he'd had another 8 gold crowns, they'd have seen that too. Nobody saw a copper of it.

Judith greets the player by how well she knows him: a stranger, a Bonded or Sealed stranger (the teller shows her his rank), somebody she's met, somebody she's vouched for, or somebody she thinks lied to Wenna. This never changes the roll.

Judith asks about the paper, and he answers: "That's his name on it." "The Hall has a copy." "I'd like it paid." All of it is true. Emmet looks at the floor.

**The player has one roll, DC 14:**
- **Persuasion:** ask Judith to let Emmet put a question to him himself.
- **Insight:** point out to the Hall what he hasn't said.
- **Intimidation:** ask him why he's so careful with his words.

| What the player has | The roll |
| --- | --- |
| Nothing | DC 14 |
| One of: the proof, Nance's account, Wenna | DC 14 with advantage |
| Two or more | DC 12 with advantage |
| Took the gold and never told Emmet | No advantage, but the DC still drops |

**Success:** Emmet asks him, "Did I sign that?" Strickland dodges it: "It's your name." Judith notices, asks if he saw Emmet sign it, and he dodges that too. She checks her daybook and finds one loan where there should be two (if the player already showed her, it's open in front of her). He's caught, the guard is at the doors, and it'll go better for him if he talks. "He didn't sign it," he says. Then he names Nance to help himself. He isn't unable to lie. He admits it because he has no way out.

**Failure:** Strickland answers a different question, politely, and Judith has a signed paper in front of her.

## Endings

| Ending | How | What happens |
| --- | --- | --- |
| **`answered`** | The roll succeeds | Judith sends for the watch, and Strickland is taken away in irons. He goes quietly. His land is taken by the Hall. A man who brings a false paper pays the other man what it asked for, so Emmet gets 8 gold crowns out of it. |
| **`traded`** | The player takes the deal | The paper burns, and there's no hearing. Emmet keeps the house and never finds out why. Nance keeps her post, and Strickland can still ask her for small things. |
| **`lost`** | The roll fails, or the player isn't there | Emmet's family is put out of the house. They go to his wife's sister. |

### After `answered`: Nance

Judith asks who made it, and Strickland tells her. She's furious. It was her own clerk, in her own Hall, and if word gets out then every paper in the building is in doubt.

- **Nance stayed:** the watch takes her too.
- **Nance left:** they find an empty records room. Judith guesses that somebody warned her.

**If Wenna is there and the player spotted her father's mark** (`bs_flaw`), she asks to see Ruddock's paper, and then she asks Nance why she used his name. Nance had known he was dead. She'd thought nobody would mind. If Nance has left, Wenna only gets to see the paper.

Then Judith asks the player, quietly, if there are any more. This only happens if they know about the nineteen.

- **Say you don't know of any.** The nineteen stay hidden. Judith can tell that something was left out.
- **Tell her, and ask her to go easy on the families.** Persuasion DC 13, or DC 15 if Nance left, because nobody can say which papers they are. **Advantage if Wenna is there:** she speaks up for the families as well.
  - **Success:** the nineteen are written again, properly, with the families there to sign, and nobody loses anything. If Nance is there she helps with it, and Judith lets her serve her time in the records room instead of a cell.
  - **Failure:** Judith has every old paper checked in the open. Two families can't prove their claim and lose their homes.

### What Emmet gets back

8 gold crowns is what he owed on the first loan, so it puts each earlier ending right by about as much as it should.

| Earlier ending | After `answered` |
| --- | --- |
| `turned` | He buys Biscuit back |
| `exposed` | The loan is cleared, and Biscuit comes home. People still stop talking when he comes in |
| `close`, `bought` | He gets the farm back. Biscuit was sold on, and he doesn't get him back |

- **Long Meadow** (`close`, `bought`): the lease ends with his arrest, and the village has its hay field back.
- **Ruddock's strip** (`bs_field`): Judith goes through everything he ever brought in, and the paper with the dead man's mark goes too. A leased strip becomes the farm's own, with no more rent. A strip that was lost goes back to the village, and the farm can have it for the usual 6 gold crowns.

In `traded` and `lost`, none of this comes back.

## Reward

- **`answered`:** Emmet and Judith both think well of him, 3 gold crowns that Judith gives him unasked, and Heroic Inspiration. It counts toward levelling up and as a good deed when Judith is asked about Sealed. After `bought`, it also wins back her trust.
- **`traded`:** 5 gold crowns from Strickland. It doesn't count toward levelling up.
- **`lost`:** nothing.

The honest ending pays less, as it did in *Show of Hands*. Strickland's 5 gold crowns are the only money anybody offers the player before the hearing.

## What it touches

- **Reads:** `bc_sh_ending`, `bc_sh_day`, `bc_sh_visit`, `bc_sh_paper`, `bc_sh_bought`, `met_emmet_rowe`, `pf_owned`, `pf_stage`, `bs_stage`, `bs_field`, `bs_flaw`, `met_judith_thorley`, `met_sefton_strickland`, `tm_jt_refused`.
- **Changes:** `bs_field`, through `Holdings.addField`, which already turns a leased field into an owned one.
- **Lines that need a new version afterward:** Wenna's bench and the strip for sale (`green.txt`), Long Meadow's fence (`pasture.txt`), the strip (`pellam_farm.txt`), Tredge's ale and the old men's talk (`harvest_home.txt`), Judith (`factors_hall.txt`), and the lorebook pages for Strickland, Tredge, Emmet, Wenna and Judith.

## What's new

- **People:** Philippa Nance. The name is free. Emmet's wife is on the page but isn't named.
- **Portrait:** Philippa Nance.
- **Backdrops:** no new pictures. `village_green`, `generic_village_gathering_hall`, `shared_factors_hall`, `generic_counting_house_office` (the records room) and `generic_town_inn` all exist.
- **History:** how the Hall records papers, the ruined chest, the rule that a false paper costs the man who brought it, and forgery as a serious crime for whoever makes it or pays for it.
- **Items:** none. The papers are flags.
- **Size:** about 26 pages, 10 to 12 in one run.

## Self-audit

- **Sources.** Strickland's man brought the paper and Judith's letter together. The letter only says that Strickland wants to be paid, and when the hearing is. The recorder names Nance when the player asks about the copy. Strickland knows about the visit to Nance because he asked her.
- **Time.** Five days from the talk, with no day names. The rest day and Harvest Home are allowed for.
- **Weather.** The start has an indoor version. Everything else is indoors.
- **Who knows what.** Judith, Strickland and Emmet each need a version for a player who hasn't met them. Nance's name comes from the recorder.
- **Shared pages.** The hearing is reached with or without Wenna, with or without the proof, with or without her account, and with or without meeting Nance at all. After `answered`, a player who never met Nance hears her name for the first time from Strickland, and can't be asked about the nineteen.
- **Off the page.** Strickland: in irons, or still in town. Nance: gone, in irons, working under guard, or still at her desk. Biscuit: home, or sold on. Tredge isn't in this quest, and loses his job after `answered`.
- **Offers.** Emmet's request and Strickland's deal can both be refused.
- **Failure.** Losing is possible. A failed roll at the Hall or with Nance costs the advantage and never stops the quest.

### Things that push against the rules

1. **The endings leave Barleycross different.** The rules allow that for the last part of a chain, and this is Strickland's last part.
2. **After `turned`, losing sends Emmet away.** Wenna's bench then needs a version without him.
3. **`answered` undoes a good part of `close` and `bought`.** What stays: Biscuit is gone, and after `bought` Emmet knows about the gold.
