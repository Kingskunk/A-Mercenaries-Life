# Hawkrigg: Hub Plan

## Status

**Built and in the game, 2026-12-28.** The scenes are in `web/mygame/scenes/stenmark/hawkrigg/`, the variables are in `startup_parts/98_hawkrigg.txt`, and the play scripts are `hawkrigg_*` and `false_alarm_*` in `tools/play_scripts/story/stenmark/`. The approved draft, with the designer's own dialogue, is [drafts/hawkrigg.md](drafts/hawkrigg.md); the scene files are now the ones to change.

**What the game does differently from the draft:**

- **No page breaks except the market's receipts.** Sitting down, getting up, Kaspar leaving for his supper and coming down from the tower all stay on the same page.
- **Kaspar goes up to bed at eleven.** The draft had him at the table and behind the bedroom wall at the same hour. After eleven he isn't in the room, the card in his hall says he'll be there in the morning, and a first visit has a quieter version.
- **An evening lasts until four in the morning.** Talk to Ragna after midnight, and she still waits for the next evening to give Kaspar her name.
- **Just after he thanks "Berta",** Kaspar has finished his soup, so the player can't sit down to it with him for an hour.
- **Going to bed after eleven** has its own line, because the people downstairs have gone home.
- **Spring under a grey sky:** people sit outside, but not with their faces turned up to the sun.
- **The tower** has lines for rain, sleet and snow at night, and the storm nights at the inn have their own.
- **Kaspar's working day can run out in the middle of a talk.** He puts his papers away and goes to supper.

Its history, people and troubles are already approved in [STENMARK_PLAN.md](STENMARK_PLAN.md) ("Hawkrigg", and "Muster Halls and Overseer's Halls"). This file covers what the player can visit. New inventions are listed in section 8.

**The approved facts, in short**

- Hawkrigg is a quarry village of about 350 people on a high ridge, seven miles from Black Pike. Nearly everyone is human. The village makes a modest living and there's little crime.
- About 200 years ago the Empire built a beacon tower here, for a warning fire, and paid six families to look after it. Most of the village comes from those six families. The fire was lit once, by mistake.
- Every autumn, each village has to send people to serve in the Baron's forts until the thaw. Hawkrigg's last Overseer reported fewer grown people than there were, for six years, so that fewer had to go. In 426 someone counted. He was painted red, which means he was sentenced to the Red Wardens, and the village had to make up all six years at once.
- The new Overseer was sent from Brandreth and has no friends here. People are kind to travelers and cold to officials.

---

## 1. What the player can visit

One hub and four places. Everything else is scenery.

| Place | What it is | Where |
|---|---|---|
| **The False Alarm Inn** | The inn: food, ale and a room | The last house in the row, under the tower |
| **Hawkrigg Market** | An open market in the yard where cut stone waits for the wagons | The near end of the row, at the top of the quarry track |
| **The Overseer's Hall** | One room, with the notice board and the Overseer | Halfway along the row |
| **The Beacon Tower** | A short climb for the view | Behind the inn |

**Scenery only, with no button:** the quarry, the houses and the wagons.

**Added 2026-12-29 (designer):** dice with the quarrymen at the False Alarm Inn, at dusk and at night, and a stable behind it (`stenmark_village_stable`), where the quarry's cart horses live.

**Not here:** a general store, a healer to visit or an Insignia counter. Black Pike has all of them.

**What makes it different from the other villages:** Wetherfell is scattered over a hillside, and people there are too shy to talk. Hawkrigg is one straight row of houses with a drop in front of it. People here talk to you easily, until the Overseer walks in.

---

## 2. How the village sits

```text
                       the open ridge (the windy side)
   ____________________________________________________________
     blank back walls, with hardly a window
   [house][house][ THE OVERSEER'S HALL ][house][house][ THE FALSE ALARM INN ] (TOWER)
     front doors
   ---------------------- the lane ----------------------------
   [ HAWKRIGG MARKET ]
     (the stone yard)
          \
           \  cart track
            \
                          THE QUARRY
```

The roads from Black Pike, Harrock, the Pike Road and the Spear Road all meet just below the stone yard, so the player always comes in at the same spot.

---

## 3. Layer 1 text (place only)

No weather, light, time or people.

**First visit**

> Hawkrigg is one long row of houses along the top of a bare ridge. They're low and built of grey stone, and every front door faces the same way. If you walk around behind them, all you see is blank wall, with hardly a window from one end to the other.
>
> The quarry starts a few steps from the front doors. The whole side of the hill has been cut away in steps, each one taller than you are, and a cart track runs back and forth all the way to the bottom.
>
> Square blocks of cut stone stand in rows in the yard at the top of the track, and that's where Hawkrigg Market is held. The Overseer's Hall is halfway along the row. The last house is the False Alarm Inn, built against the foot of an old beacon tower that has lost its top.

**After that**

> The lane runs between the houses and the edge of the quarry, from the stone yard past the Overseer's Hall to the False Alarm Inn. The broken tower stands over the far end.

### Street life, ideas for the six small scenes

1. Two quarrymen argue about whether a block is square, and a third one lies down on it to eat his lunch.
2. A wagon loaded with stone comes up the track, with four people pushing.
3. A woman beats a rug over the edge of the quarry, and somebody below shouts.
4. Children roll a cheese rind down the quarry steps to see how far it gets.
5. An old man sits on his doorstep, telling everyone who passes what the weather will do.
6. A man in a neat dark coat walks along the lane, close to the house fronts. People stop talking until he's gone by. (This is the Overseer, daytime only.)

---

## 4. Menu and hours

A shut place stays on the menu with its reason, and costs no time.

| # | Button | Hours | When it's shut | Walk |
|---|---|---|---|---|
| 1 | **The False Alarm Inn**: the last house, under the tower. | Always open | Never | ~5 min |
| 2 | **Hawkrigg Market**: in the stone yard. | Morning to Dusk | *gone home for the night* / *cleared by the weather* | ~5 min |
| 3 | **The Overseer's Hall**: halfway along the row. | Always open | Never | ~5 min |
| 4 | **The Beacon Tower**: up the broken stairs. | Always, except in a storm or blizzard | *too dangerous in this wind* | ~15 min |
| 5 | Leave Hawkrigg. | Always | Never | To the map |

- **Bad weather:** the market and the tower shut. The inn and the hall stay open, so nobody is stranded.
- **Fresh water:** the inn.
- **Waiting:** allowed on the lane and in the inn, the market and the hall.
- **Map buttons:** each place gets one after the first visit.
- **Winter:** some of the grown people are away at the forts from the autumn muster until the thaw, so the lane, the quarry and the inn are quieter.

---

## 5. The places

### The False Alarm Inn

This was the watch house, where the six families took turns sitting up beside the beacon. It's named after the one night the fire was lit.

- **Offers:** a hot meal, ale, a room and a wash. The food is pea soup with smoked ham.
- **By day:** a low stone room with one long table. It's loud and friendly, and somebody moves up to make space for you.
- **At Dusk and Night, the Overseer eats here.** He sits at one end of the table and everybody else sits at the other, with a gap in the middle. The talk drops when he comes in. He rents a room upstairs, because nobody offered him a house.

### Hawkrigg Market

The blocks of cut stone make good tables, so the sellers lay their goods out on top of them. When a wagon comes for the stone, somebody has to pick up everything they own and move to another block.

- **Sells:** limestone, with the ordinary goods.
- **Wants most:** food and cloth.
- **No named seller.** It's a small market with a small purse, about 5 gold, the same as Wetherfell's.

### The Overseer's Hall

The same room as in every village: a fireplace, a table, a black board on the wall, and an iron-bound chest for the dues.

- **The door is never locked,** the same as in Wetherfell. The chest is.
- **Notice board:** inside, by the window. Jobs and bounties.
- **The Overseer:** at the table from Morning to Afternoon. From Dusk until eleven at night he's at the inn, and after that he's asleep upstairs there.
- **What's different here:** the hall is spotless, and the chairs around the table look as if nobody has ever sat in them.
- **No Insignia counter.** Somebody without an Insignia is told to go to Black Pike.

### The Beacon Tower

The stairs go up the inside of the tower and stop where the top has fallen away. It's a view and nothing else, with no reward.

- **Clear days:** Black Pike to the south, the fort at Harrock to the northeast, and a dark red line of trees far off to the east, which is the Vermilion Weald.
- **Night:** the torches at Harrock, and a few lights at Black Pike.
- **Fog or snow:** you can't see past the end of the roof below you.

---

## 6. The people

Two named people. Everyone else stays unnamed.

### Ragna Aune, the False Alarm Inn

*(human woman, mid 50s)*

- **Looks:** short and wide, with a round red face and grey hair pinned up with a wooden spoon. She turns her head to the right whenever somebody speaks to her.
- **Life:** She lost the hearing in her left ear to a fever when she was a girl, so she learned to read lips. She has known what everybody at the far end of the table is saying for forty years, and most of them have forgotten she can do it. She's been engaged to Torsten, two doors down, for longer than some of her guests have been alive. They eat supper together every night. Neither of them will give up their own house, so they've never married.
- **Voice:** Loud, warm and nosy. She asks a question and answers it herself. *("Hungry? Of course you are, look at you. Sit on this side, I can't hear a thing on that one.")*
- **What the player can ask her**
  1. **The inn's name** (the place). Her own family lit the beacon by mistake. Her ancestor was burning an old mattress on the roof because it had fleas. Two hundred soldiers marched here overnight, and he had to explain it to all of them. They wanted breakfast, and that was the start of the inn.
  2. **Her hearing** (personal). She tells you what the two men at the far end are saying about you.
  3. **The man two doors down** (personal). She asks what you'd do. You can tell her to move in with him, tell him to move in with her, or say they've already got it right.

### Overseer Kaspar Wendel, the Overseer's Hall

*(human man, late 30s)*

- **Looks:** thin and very neat, in a dark coat brushed clean, with a long serious face.
- **Life:** He worked for the Steward in Brandreth, checking the lists that came in from the villages. He's frightened of heights, and the Baron gave him a village on the edge of a quarry. He walks along the lane with one hand on the house fronts.
- **Voice:** Careful and formal. He finishes every sentence, and he's so surprised when somebody talks to him that he offers them a chair twice. *("Please, sit down. Any chair you like. They are all free.")*
- **What the player can ask him**
  1. **Why the room goes quiet when he walks in** (the place). He tells you about the last Overseer, and about his own part in it: he's the one who noticed the numbers. This is a serious conversation, and the player answers it seriously.
  2. **Walking so close to the wall** (personal). He's been afraid of heights since he was a boy, and he asked for a farming village.
  3. **The list on his table** (personal). He's trying to learn everybody's name. This leads to the small story below.

### The wrong names

A small thing the player can find out alone.

- **How you notice it.** At Dusk or Night, Kaspar thanks Ragna for his supper and calls her Berta. If you already know her name, you can ask her about it.
- **What's going on.** Almost everybody in the village has given him a wrong name. One of the men on his list is really somebody's goat.
- **What you can do:** tell Kaspar, tell Ragna it's gone on long enough, or stay out of it.
- **If you tell Kaspar,** he turns the paper over. All the right names are written on the back. He's known for a long time, and he's waiting for them to tell him themselves.
- **If you tell Ragna,** she thinks about it. The next evening she puts his soup down and tells him her real name.
- **What it changes:** where he sits, and how he and Ragna greet you afterward. There's no coin and no reward.

---

## 7. Pictures and sound

| Place | Picture | New or not |
|---|---|---|
| The lane and the map tile | `hawkrigg`, day and night | **Made on 2026-12-28** for 413 credits. The sources are `Wallpaper/Hawkrigg_Day.png` and `_Night.png`, and the map tile already uses them |
| Hawkrigg Market | `hawkrigg` | The stone yard goes at the front of the picture, as the sheepfold does for Wetherfell |
| The Beacon Tower | `hawkrigg` | The same picture |
| The False Alarm Inn | `stenmark_village_inn`, day and night | In the game. It fits: a low stone room with one long table |
| The inn's room | `stenmark_town_inn_room` | In the game |
| The Overseer's Hall | `stenmark_overseers_hall` | In the game. It already has the chairs, the chest and the board |

**Sound:** the village sound on the lane, the open market sound in the yard, a tavern at the inn (unlike Wetherfell, people here talk), and a quiet hall for the Overseer.

---

## 8. What I made up

- The names the False Alarm Inn, Ragna Aune, Torsten and Kaspar Wendel, and everything about their lives
- The flea mattress that lit the beacon. The approved notes only say it was a mistake
- The inn being the old watch house
- The market being held in the stone yard
- The Overseer eating at the inn and renting a room there
- The wrong names, and the list on the back of the paper
- The last Overseer being a man, and his name, Halvard Strand
- The prices, the same as Wetherfell's: 2 copper for a meal, 2 for ale and 4 for a room

---

## 9. Decided by the designer

**All four approved as recommended, 2026-12-28.**

1. **Who counted?** The approved notes say that someone counted the village in 426, but not who. *Recommended: Kaspar did. He was checking lists in Brandreth, saw that Hawkrigg's number never changed, and reported it as a mistake. He didn't know what would happen to the man. Then he was given the man's job. It explains why nobody will sit with him, and it gives him something real to say.*
2. **The wrong names.** *Recommended: yes, as written in section 6. It's the one thing here that the player can change.*
3. **Climbing the tower.** *Recommended: yes. It uses no new picture, and no other village has a view like it.*
4. **What happened to the last Overseer.** *Recommended: nobody in Hawkrigg has heard from him, and the game says no more than that. It leaves you free to use him later, and it doesn't promise the player a quest.*

---

## 10. Build order

1. A playable draft of the whole village, for the designer to test and correct
2. The new picture, day first, then night
3. The lane: the way in from the map, weather and street life
4. The False Alarm Inn
5. The Overseer's Hall, which also gives the village its sidebar card
6. Hawkrigg Market
7. The Beacon Tower, and the wrong names

**Don't forget when building**

- Tile `hg`, label prefix `hg_`, files in `web/mygame/scenes/stenmark/hawkrigg/`.
- Every way in sets `climate_shift` to minus 2, written `*set climate_shift (0 - 2)`.
- Hawkrigg needs a line in `DISTRICT_ZONE` (`overworld-data.js`), a way back from the job board (`cr_back` in `hall_courier.txt`), and its named people in `RESERVED` (`names-data.js`).
- **Limestone:** Hawkrigg is a major maker, the same as Whitefold. The trade trial is in [STENMARK_PLAN.md](STENMARK_PLAN.md) ("Trial results").
- Kaspar can't be in the hall and at the inn at the same hour.
- **Nothing here counts the years.** People say "a while back" about the last Overseer, never a date or a number of years, so the talks stay true however long the game has run.
- Ragna's real name has to be known before the player can notice that Kaspar has it wrong.
- The map tile already describes the blank walls and the broken tower. The first visit repeats them once, and nothing after it should.
- Add a Lorebook entry for the village.
