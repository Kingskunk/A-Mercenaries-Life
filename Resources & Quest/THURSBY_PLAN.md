# Thursby: Hub Plan

## Status

**Built and in the game, 2026-12-29.** The scenes are in `web/mygame/scenes/stenmark/thursby/`, the variables are in `startup_parts/98_thursby.txt`, and the play scripts are `thursby_*` and `latecomer_*` in `tools/play_scripts/story/stenmark/`. The approved draft, with the designer's own changes, is [drafts/thursby.md](drafts/thursby.md); the scene files are now the ones to change.

**What the game adds to the draft:**

- **Horses at the gate.** The small door is too small for a horse, so after dark they open one side of the gate instead. The arrival and leaving lines have a version for it.
- **The dice have their own page,** as at other inns. The inn's menu says "Take a seat at the dice game", and the bets are made at the table. The game stops at sunrise, or when the others have nothing left to bet.
- **Waiting.** The shut market, the stone in a storm and the wall by day each have a short line for when waiting opens them, or ends the night.
- **Borghild's hours running out in the middle of a talk.** She puts a candlestick on each corner of the sheet and goes home to try to sleep before her turn on the wall.
- **The saved plate** after a turn on the wall keeps for twelve hours. A turn on the wall is offered once a night, and a night lasts until dawn.
- **The two endings to the oath** happen on a morning after the day the player talks to them. She won't take him out to the stone in a dangerous storm.
- **Three of Borghild's longer answers** were split over two paragraphs in the draft. They're joined, so nobody thinks the player is talking. The words are the same.

Its history, people and troubles are already approved in [STENMARK_PLAN.md](STENMARK_PLAN.md) ("Thursby", and "Muster Halls and Overseer's Halls"). This file covers what the player can visit. New inventions are listed in section 8.

**The approved facts, in short**

- Thursby is a timber village of about 400 people, human and half-orc, with a log wall all the way around it. Black Pike is six miles away. The fort at Fenward is seven miles the other way.
- It grew up around a tall stone where people swear oaths to Haldr One-Hand, the old god of oaths, duty and war. The stone is older than the Empire. The Empire built a temple to its own god over the top of it. After the war that made Stenmark independent, the village pulled the temple down and found the stone still standing inside.
- One winter night in 424, something came out of the Vermilion Weald, the forest to the east, and took twenty houses. The village built a new wall closer in, and the empty plots are still outside it.
- Everyone over fourteen takes a turn on the wall. Missing a turn is the worst thing you can do here.
- The gate shuts at dusk. Anyone who turns up after that is let in first and questioned afterward.
- People are blunt, and they turn nobody away. It makes a modest living, with almost no crime.

---

## 1. What the player can visit

One hub and four places, and a turn on the wall after dark. Everything else is scenery.

| Place | What it is | Where |
|---|---|---|
| **The Latecomer Inn** | The inn: food, ale and a room | Just inside the gate, against the wall |
| **Thursby Market** | An open market on the old temple floor | The middle of the village |
| **The Oath Stone** | The tall stone people swear on | The far end of the temple floor |
| **The Overseer's Hall** | One room, with the notice board and the Overseer | Facing the temple floor |

**Scenery only, with no button:** the houses, the empty plots and the wood.

**Not here:** a general store, a healer to visit or an Insignia counter. Black Pike has all of them.

**What makes it different from the other villages:** Wetherfell is spread over a hillside and Hawkrigg is one long row. Thursby is packed inside a wall, with one way in, and all of it faces the stone. People in Wetherfell are too shy to talk, and people in Hawkrigg go quiet around officials. People here tell you exactly what they think.

---

## 2. How the village sits

```text
                 Thursby's wood (north)
        ____________________________________
       |   house  house  house  house       |
       |                                    |
       |  house   [ THE OVERSEER'S HALL ]   |   . . . . .
 Black |          ______________________    |  the empty
 Pike  |         |  the temple floor    |   |  plots       the
 ----- GATE ---- |  THURSBY      (OATH  |   |  . . . . .   WEALD
       | [ THE   |  MARKET       STONE) |   |
       | LATE-   |______________________|   |   . . . . .
       | COMER ]                            |
       |   house  house  house  house       |
       |____________________________________|
```

There's one gate, so the player always comes in at the same spot.

---

## 3. Layer 1 text (place only)

No weather, light, time or people.

**First visit**

> The gate is the only way through Thursby's wall. Inside, the log houses are packed so close together that you could lean out of one window and knock on the next. The alleys between them are just wide enough for two people to pass.
>
> All of them lead to the middle of the village, where there's a wide floor of smooth old paving with no building on it. Thursby Market is held at the near end. At the far end is the Oath Stone, rough and grey and more than twice your height, standing in a hole that somebody cut in the paving to fit around it.
>
> The Latecomer Inn is built against the wall, right beside the gate. The Overseer's Hall faces the paving. They're the only two stone buildings in the village.

**After that**

> The alley runs from the gate, past the Latecomer Inn, to the old paving in the middle of the village. The Oath Stone stands at the far end of it, across from the Overseer's Hall.

### Street life, ideas for the six small scenes

1. Two women carry a log down an alley on their shoulders, and everyone coming the other way has to back up.
2. A half-orc boy tells a neighbor her new door is crooked. She goes and gets a hammer, and hands it to him.
3. A pig has got into the alley. Nobody can turn it around, so they walk it all the way to the far end.
4. A girl who can't be much over fourteen comes down off the wall, yawning, with a helmet that's too big for her.
5. An old man planes a plank across his own doorstep. People step over him.
6. A couple stand at the Oath Stone with their left hands on it, and their families behind them. (Daytime only.)

---

## 4. Menu and hours

A shut place stays on the menu with its reason, and costs no time.

| # | Button | Hours | When it's shut | Walk |
|---|---|---|---|---|
| 1 | **The Latecomer Inn**: against the wall, beside the gate. | Always open | Never | ~5 min |
| 2 | **Thursby Market**: on the old temple floor. | Morning to Dusk | *gone home for the night* / *cleared by the weather* | ~5 min |
| 3 | **The Oath Stone**: at the far end of the temple floor. | Always, except in a storm or blizzard | *not in this weather* | ~5 min |
| 4 | **The Overseer's Hall**: facing the temple floor. | Always open | Never | ~5 min |
| 5 | **The Wall**: take a turn on the night watch. | Night and before dawn, once a night | Not shown by day. In a storm or blizzard: *they won't let you up in this wind* | ~60 min |
| 6 | Leave Thursby. | Always | Never | To the map |

- **After dark:** the gate is shut, but the player always gets in and out. On the way in, somebody opens a small door in the gate, pulls you through it and looks past you at the road. The questions come afterward, once: your name, where you came from, and whether anything followed you.
- **Bad weather:** the market and the stone shut. The inn and the hall stay open, so nobody is stranded.
- **Fresh water:** the inn.
- **Waiting:** allowed in the village and in all four places.
- **Map buttons:** each place gets one after the first visit.
- **Winter:** some of the grown people are away at the forts from the autumn muster until the thaw, so the market and the inn are quieter.

---

## 5. The places

### The Latecomer Inn

The village lets anyone in after dark, and then somebody has to sit with them until morning and find out who they are. The inn started as that room. It's built from the stone of the temple.

- **Offers:** a hot meal, ale, a room, a wash, dice and a stable (dice and stable: designer, 2026-12-29). The food is fried pork and onions.
- **Dice:** at the far end of the table, at night and before dawn, among people waiting for their turn on the wall. The usual inn game: 4 copper to play, 8 back, DC 10, through `resolve_wager`.
- **The stable:** through a low door at the back. It opens the shared stalls (`stable_yard st_stall_menu`), at the village rate. After dark the small door in the gate is too small for a horse, so when the player has one, the gate text needs a version where they open the gate itself. Add `thursby` to the two lines that name Hawkrigg and Wetherfell for the shared stalls: `sy_room` in `stable_yard.txt` and the `stable_yard` rule in `scenery.js`.
- **By day:** a low stone room with one long table. People come in, say what they think of the weather, the food and each other, and go out again.
- **In the Morning, the Overseer has her breakfast here,** when she comes down off the wall. This is where the player can first notice that the innkeeper never speaks to her (section 6).
- **At Night,** people come down off the wall to warm up, and there's always a pan on the fire for them.

### Thursby Market

The temple floor is the only flat paving for miles, so the sellers put their goods straight down on it. They stay at the near end. Everybody here swears on the stone, so nobody likes to make a promise about a side of pork while they're standing next to it.

- **Sells:** timber, with a little pork, raw hide, furs and charcoal, and the ordinary goods.
- **Wants most:** oil, cloth and grain.
- **No named seller.** It's a small market with a small purse, about 5 gold, the same as the other two villages.

**Trading:** it all happens inside the trade panel, so the draft has no pages for it. `thursby_market.txt` has the hidden settle page that every market has, as a backup if the panel doesn't load. Its lines:

- Bought: You go around the sellers and pay for what you picked out. They count your money in front of you, and tell you if you've got it wrong.
- Sold: You put your goods down on the paving, and people come over and tell you what they think of them. Then they buy them.
- Both: You go around the sellers, handing over what you brought and paying for what you picked out.
- Nothing picked: You haven't picked anything out. Somebody asks you if you're buying or just looking, and they seem happy enough with the answer.
- Can't afford it: You count your money, and there isn't enough of it. The seller, who's been counting it with you, had already noticed.

### The Oath Stone

People still swear here: marriages, debts, land, and new soldiers on their way to Fenward. Haldr lost his right hand, so you put your left one on the stone. There's a smooth hollow at about chest height, worn there by hands.

- **What the player can do:** look at it, and put his hand in the hollow. That's all, and there's no reward.
- **The rule about oaths:** the only person who can let you off an oath is the one you swore it to. They have to do it here, with a hand on the stone. This matters in section 6.

### The Overseer's Hall

The same room as in every village: a fireplace, a table, a black board on the wall, and an iron-bound chest for the dues.

- **The door is never locked.** The chest is.
- **Notice board:** inside, by the window. Jobs and bounties.
- **The Overseer:** at the table from Midday to Dusk. She's asleep at Night, up on the wall before dawn, and at the inn in the Morning.
- **What's different here:** the turns on the wall are written out on the table, a month at a time, with every name in the village. Her own name is on it more than anybody's.
- **No Insignia counter.** Somebody without an Insignia is told to go to Black Pike.

---

## 6. The people

Two named people. Everyone else stays unnamed. They're sister and brother, and nobody would guess it: she's a half-orc and he looks human. Families here are mixed.

### Hjalmar Toft, the Latecomer Inn

*(human man, early 50s)*

- **Looks:** tall and stooped, with a long jaw, big ears and a burn scar across the back of one hand.
- **Life:** When he was young he cooked for a lord near Brandreth. He told the lord that his son was stealing the silver. He was right, and he was sent home for it. He still thinks he was right to say it, and he'd do it again.
- **Voice:** Blunt, without meaning any harm. He says what he sees and then does something kind about it. *("You look terrible. Sit there, it's the warm end.")*
- **What the player can ask him**
  1. **The inn's name** (the place). How the gate works after dark, and the strangest person he's ever had to sit up with: a tax collector who'd fallen in the bog, and wouldn't say who he was until he'd had his supper.
  2. **How he learned to cook** (personal). The lord, the son and the silver.
  3. **Why he only talks to the dog when his sister's in the room** (personal). This is the small story below.

### Overseer Borghild Toft, the Overseer's Hall

*(half-orc woman, late 50s)*

- **Looks:** broad and upright, with cropped iron-grey hair, one chipped tusk and a stiff left knee.
- **Life:** She joined the Red Wardens when she was young, by choice, and ended up a lieutenant at Fenward. The old Overseer died in the attack, and the Baron gave her the village she was born in.
- **Voice:** Quiet and unhurried. She spent most of her life shouting orders, and she's had enough of it. *("Take your time. I'm not going anywhere until dusk.")*
- **What the player can ask her**
  1. **The turns on the wall** (the place). She tells you about the attack, once. She was on the wall at Fenward that night, seven miles off. She could see the fire, and she wasn't allowed to leave her post. It was dark and full of smoke, and no two people here agree on what they saw. This is a serious conversation, and the player answers it seriously.
  2. **Living in a house** (personal). She'd slept in a room with thirty other people since she was a girl, and now she has a whole house to herself. She can't sleep in it, because it's too quiet. She bought a blue jug, the first thing she's ever owned that wasn't for the army, and she has no idea what to put in it.
  3. **Her brother** (personal). This is the small story below.

### The dog called Lieutenant

A small thing the player can find out alone.

- **How you notice it.** In the Morning, Hjalmar puts a plate on the table and says, "Lieutenant, your breakfast's getting cold." There's an old grey dog called Lieutenant asleep by the fire, and it doesn't move. The Overseer sits down and eats the breakfast.
- **What's going on.** When Borghild told him she was joining the Red Wardens, Hjalmar took her to the Oath Stone. He swore that if she went, he'd never say another word to her. She went. He was young, and he was sorry by the end of the week, but an oath is an oath here. So he got a dog, gave it her rank for a name, and he's been talking to the dog ever since. This is his third one. The first was called Recruit, and the name has gone up each time she was promoted.
- **Why nobody has fixed it.** He swore it to her, so only she can let him off. She thinks he's still angry, or he'd have asked her. He can't ask her. He isn't allowed to say a word to her.
- **What you can do,** once you've heard both sides:
  1. **Tell Borghild he'd like to be let off.** The next day she takes him to the stone and lets him off. From then on they eat breakfast together and argue about how much salt goes in it.
  2. **Tell Hjalmar he only swore not to speak.** He starts writing to her. From then on there are notes beside her plate, long ones, and she reads them out and answers them.
  3. **Stay out of it.** Nothing changes. Lieutenant still gets told that breakfast is ready.
- **What it changes:** how the two of them are together at the inn, and a line each when you come back. There's no coin and no reward.

---

## 7. Pictures and sound

| Place | Picture | New or not |
|---|---|---|
| The village and the map tile | `thursby`, day and night | **Made** (`Wallpaper/Thursby_Day.png`, `_Night.png`). The temple floor with the Oath Stone at the far end, log houses packed around it, and the timber wall behind them. Its walkway has a narrow roof. The map tile uses it too |
| Thursby Market | `thursby` | The paving goes at the front of the picture, as the stone yard does for Hawkrigg |
| The Oath Stone | `thursby` | The same picture |
| The Latecomer Inn | `stenmark_village_inn`, day and night | In the game. It shows bare stone walls, which is why the inn is built from temple stone |
| The inn's room | `stenmark_town_inn_room` | In the game |
| The inn's stable | `stenmark_village_stable`, day and night | **Made** (`Wallpaper/Stenmark_Village_Stable_Day.png`, `_Night.png`, 2026-12-29). An inside view that any village in Stenmark can use. Boarding a horse from the map already shows it in every Stenmark village |
| The Overseer's Hall | `stenmark_overseers_hall` | In the game |
| On top of the wall | `thursby_wall`, one night picture | **Made** (`Wallpaper/Thursby_Wall.png`). The roofed walkway and its torches, the doorsteps and the lone gate below, and the Weald. It's an outdoor night picture, so it's listed in `OUTDOOR_SINGLES` in `scenery.js` |

**Sound:** the village sound in the alleys and at the stone, the open market sound on the paving, a tavern at the inn, and a quiet hall for the Overseer.

---

## 8. What I made up

- The names the Latecomer Inn, Hjalmar Toft and Borghild Toft, the dog called Lieutenant, and everything about their lives
- The inn starting as the room where people who came after dark were questioned
- The old temple floor still being there, and the market being held on it
- The hollow in the stone, and swearing with the left hand. The approved lore only says the Red Wardens swear with the left
- The rule that only the person an oath was sworn to can let you off it
- The old Overseer dying in the attack of 424, and Borghild replacing them. The approved notes only say the Overseer is an old soldier
- Most of the people in the twenty houses dying that night, and Hjalmar's message reaching Fenward two days later
- Everything Hjalmar and Borghild say in the draft, including the message to the dog and the blue jug
- The prices, the same as the other two villages: 2 copper for a meal, 2 for ale and 4 for a room

---

## 9. Decided by the designer

**All four approved as recommended.**

1. **The oath between the brother and sister.** *Recommended: yes, as written in section 6. It comes straight from what the village is known for, and it's the one thing here the player can change. Hawkrigg also has two people who won't talk plainly to each other. This one is different because the player sees it on the first morning, and the whole village already knows.*
2. **Taking a turn on the wall.** A fifth button, only after dark and not in a storm: stand an hour's watch beside somebody from the village. Nothing attacks. You get a plate of whatever is on the fire at the inn afterward, free, like everyone else who comes down. *Recommended: yes. It's what the village cares about most, and no other place in the game has it. It would work once a night.*
3. **Soldiers' families.** An older note suggests that many soldiers' families live here, and it was never approved. *Recommended: drop it. Wetherfell already tells that story with Sten and Ebba, and Thursby doesn't need it.*
4. **What came out of the Weald.** *Recommended: nobody knows, and the game says no more than that. It leaves you free to use it later, and it doesn't promise the player a quest.*

---

## 10. Build order

1. A playable draft of the whole village, for the designer to test and correct
2. The new picture, day first, then night
3. The village: the way in from the map, the gate after dark, weather and street life
4. The Latecomer Inn
5. The Overseer's Hall, which also gives the village its sidebar card
6. Thursby Market and the Oath Stone
7. The dog called Lieutenant, and the turn on the wall

**Don't forget when building**

- Tile `ts`, label prefix `ts_`, files in `web/mygame/scenes/stenmark/thursby/`. Both are unused.
- Every way in sets `climate_shift` to minus 2, written `*set climate_shift (0 - 2)`.
- Thursby needs a line in `DISTRICT_ZONE` (`overworld-data.js`), a way back from the job board (`cr_back` in `hall_courier.txt`), and its named people in `RESERVED` (`names-data.js`).
- Its mix of peoples for job postings (`karr_ts`) and its roleplay entry are already in the game.
- **Timber:** Thursby is a major maker. Pork, raw hide, furs and charcoal are minor. Run the market and freight checks before and after, as for Hawkrigg.
- Borghild can't be in the hall, at the inn and on the wall at the same hour.
- Hjalmar never says a word to Borghild on any page until she lets him off. Check every page that has them both.
- **Nothing here counts the years.** People say "when I was young" or "a few winters back", so the talks stay true however long the game has run.
- The map tile already describes the carved stone under the wall and the empty plots. The hub shouldn't explain them again.
- Add a Lorebook entry for the village and one for each named person.
