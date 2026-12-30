# Wetherfell: Hub Plan

## Status

**Built and in the game, 2026-12-28.** The scenes are in `web/mygame/scenes/stenmark/wetherfell/`, the variables are in `startup_parts/98_wetherfell.txt`, and the play scripts are `wetherfell_*`, `spare_bed_*`, `overseers_hall_*` and `anders_*` in `tools/play_scripts/story/stenmark/`. The approved draft is [drafts/wetherfell.md](drafts/wetherfell.md); the scene files are now the ones to change.

**What the game does differently from the draft:**

- **The inn's front doors.** You try the first and the last, and neither moves. The draft had a bench and a woodpile across them, which didn't match the picture.
- **Anders's house opens ten days after the talk about the letter,** not two. His story needs time for a letter, a walk and a few days of cleaning.
- **Gudrun's second chair** shows up in the Healer's House after the same ten days, if you told her to have it brought down.
- **Talks that run out of time.** Ebba is sent to bed, Dilly goes out to her sheep, and Anders lights you to the rope.
- **Sten's fireside talk** has its own wording before dawn, when he's baking.

Its history, people and troubles are already approved in [STENMARK_PLAN.md](STENMARK_PLAN.md) ("Wetherfell", and "Muster Halls and Overseer's Halls"). In short: a poor sheep village of about 300 humans and halflings, under the Coldspine, six miles from Black Pike. People are shy, and nobody is ever refused a bowl and a place by the fire. This file covers what the player can visit. New inventions are listed in section 8.

---

## 1. What the player can visit

One hub and three places. Everything else is scenery.

| Place | What it is | Where |
|---|---|---|
| **The Spare Bed Inn** | The inn: food, ale and a room | The first house up the path |
| **Wetherfell Market** | An open market, held inside a big stone sheepfold | At the bottom of the hill, beside the road |
| **The Overseer's Hall** | One room, with the notice board and the Overseer. The first of its kind in the game | Halfway up the hill |

**Scenery only, with no button:** the houses, the walls, the ropes, the flocks and the mountains.

**Added 2026-12-29 (designer):** dice with the shepherds at the Spare Bed Inn, at dusk and at night, and a stable behind it (`stenmark_village_stable`). The goat Sten bought by mistake lives there.

**Not here:** a general store, a healer to visit or an Insignia counter. Black Pike is six miles away and has all of them.

**What makes it different from the Vale's sheep villages:** Caldby and Whitefold are each built around an open square or common. Wetherfell has no middle at all. You follow a rope up a hillside from one house to the next.

---

## 2. How the village sits

```text
              the COLDSPINE
        ~  ~  ~  ~  ~  ~  ~  ~  ~
      house             house        house
          \               |
           \    [ THE OVERSEER'S HALL ]
    house   \_____________|__________ house
                          |
          house           |   <- the path, with the rope beside it
                          |
                [ THE SPARE BED INN ]
                          |
                 [ WETHERFELL MARKET ]
                   (the sheepfold)
                          |
   Black Pike  ---------- road ----------  Drovers' Way
```

Both roads meet at the sheepfold, so the player always comes in at the same spot.

---

## 3. Layer 1 text (place only)

No weather, light, time or people.

**First visit**

> Wetherfell has no street. Small stone houses are scattered over a mile of hillside, each with a low wall around it, and most of them are old shepherds' huts with a room or two built onto the side. The Coldspine goes straight up behind the highest ones.
>
> A rope runs along the path at about the height of your waist, tied to an iron post every few yards. Wherever the path splits, the rope splits too, and there's a line going off to every front door on the hill.
>
> At the bottom, beside the road, is a round stone sheepfold with walls as high as your chest. That's where Wetherfell Market is held, and there's a water trough outside the gate. The Spare Bed Inn is the first house up the path, three huts joined together, with three front doors in a row. The Overseer's Hall is halfway up the hill, square and plain, with the only slate roof in the village.

**After that**

> The path climbs from the sheepfold past the Spare Bed Inn and the Overseer's Hall, with the rope beside it all the way up.

---

## 4. Menu and hours

A shut place stays on the menu with its reason, and costs no time.

| # | Button | Hours | When it's shut | Walk |
|---|---|---|---|---|
| 1 | **The Spare Bed Inn**: the house with three front doors. | Always open | Never | ~5 min |
| 2 | **Wetherfell Market**: in the sheepfold beside the road. | Morning to Dusk | *gone home for the night* / *cleared by the weather* | ~5 min |
| 3 | **The Overseer's Hall**: the slate roof halfway up the hill. | Always open | Never | ~10 min |
| 4 | Leave Wetherfell. | Always | Never | To the map |

- **Bad weather:** the market shuts. The inn and the hall stay open, so nobody is stranded.
- **Fresh water:** the trough by the sheepfold, and the inn.
- **Waiting:** allowed on the hillside and in all three places.
- **Map buttons:** each place gets one after the first visit.
- **Winter:** some of the grown people are away at the forts from the autumn muster until the thaw, so the hillside and the inn are quieter.

---

## 5. The places

### The Spare Bed Inn

Nobody here ever turned a drover away, and there came to be more drovers than beds. So the village joined three empty huts together and gave the job to one family. Only the middle door opens. The other two are nailed shut to stop the draft.

- **Offers:** a hot meal, ale, a room and a wash.
- **The free bowl:** one bowl of broth a day costs nothing, for anyone. It stops hunger and gives no bonus. The paid cheese dumplings are better. This is the village's custom in the approved profile, turned into something the player can use.
- **Feel:** a low room with one long table. Everybody nods at you, and nobody says a word.

### Wetherfell Market

The sheepfold is the only place on the hill that's out of the wind. The sheep are up on the grass, so the sellers stand inside it, with their goods laid out on planks along the foot of the wall.

- **Sells:** wool, and a little cheese, butter and animal fat, with the ordinary goods.
- **Wants most:** oil, cloth and grain.
- **No named seller.** It's a small market with a small purse, about 5 gold.

### The Overseer's Hall

This one sets the pattern for every village in Stenmark: one stone room with a fireplace, a table, a black board on the wall, and an iron-bound chest for the dues.

- **Never locked here.** The chest is bolted to the floor, and nobody in Wetherfell would touch it anyway.
- **Notice board:** inside, by the door, the same as in Black Pike. Jobs and bounties.
- **The Overseer:** there in the Morning. After that she's out with her sheep, and the hall is empty.
- **No Insignia counter.** Somebody without an Insignia is told to go to Black Pike.

---

## 6. The people

Two named people, plus one more if section 9 is approved. Everyone else stays unnamed.

- **Sten Nygaard, the Spare Bed Inn** *(human man, early 30s)*. Enormous, with a fair beard and a red face that gets redder when a stranger talks to him.
  - **Life:** He's a good cook, and talking to guests is agony for him. His daughter Ebba, who's six, does it instead, and she tells them everything he'd rather she didn't. His wife is a Red Warden, a regular who enlisted, and she lives at her fort all year. She gets home for a few days when they let her, and never while the player is there.
  - **Voice:** Three words at a time. *("Dumplings. Or ale.")* He gets stuck on words, and has since he was small. Late at night, with Ebba asleep, he talks more. Ebba: *("He made that face because you're sitting in Mama's chair. You can stay in it, though. She's at the fort.")*

- **Overseer Dilly Hayward, the Overseer's Hall** *(halfling woman, late 40s)*. Small and weather-beaten, with her boots always wet and a pencil behind one ear.
  - **Life:** She walks the whole hill once a month to hear complaints, and nobody ever has one, because they're too polite to say so. So she looks at the cups. If somebody has got the good ones out for her, something's wrong. She sings to her sheep when she thinks she's alone. The entire hill can hear her, people come out to listen, and nobody has told her. The player can.
  - **Voice:** Direct, and always in a hurry. She asks the questions nobody else here will. *("What do you want, how long are you staying, and is anybody chasing you?")*

---

## 7. Pictures and sound

I looked through the pictures already in the game. The shared village inn has cream plaster walls, and Caldby's and Whitefold's hills are too green or too pale to pass for Stenmark.

All made on 2026-12-28 for 996 credits. The sources are in `Wallpaper/`.

| Place | Picture key | Notes |
|---|---|---|
| The hillside and the map tile | `wetherfell` (day and night) | The map tile already uses it |
| Wetherfell Market | `wetherfell` | The sheepfold is at the front of the picture |
| The Spare Bed Inn | `stenmark_village_inn` (day and night) | Any village inn in Stenmark can use it |
| The inn's room | `stenmark_town_inn_room` | Shared with Black Pike |
| The Overseer's Hall | `stenmark_overseers_hall` (one picture) | All nine villages can use it |
| Anders Rask's house | `stenmark_shepherds_cottage` (one picture) | Any one-room village house in Stenmark can use it. No chairs are shown, because how many he has depends on Gudrun's answer |

**Sound:** the hillside has the village sound now. The market gets the open market sound, the inn and Anders's house a quiet room with a fire (no tavern crowd, since nobody here talks), and the hall a quiet hall.

---

## 8. What I made up

- The names the Spare Bed Inn, Sten Nygaard, Ebba and Dilly Hayward, and everything about their lives
- The market being held in a sheepfold
- The inn being three huts joined together, and how it started
- What Gudrun wrote back to Anders, one answer for each piece of advice, and Inge, his wife
- The prices: 2 copper for dumplings, 2 for ale and 4 for a room
- The hall never being locked, and the Overseer only being there in the Morning
- The ropes running along the path on iron posts. The approved notes only have them going from house to house

---

## 9. For the designer to decide

1. **Gudrun's shepherd.** The widower who writes to Gudrun lives here, and a player who has read his letter will look for him. *Recommended: a fourth button for his house, which only appears after Gudrun has talked about the letter. It would be one conversation that changes with the advice the player gave her: bring the chair down, go up for a night, or stay out of it. I'd build it last. His name would be Anders Rask, a human man in his late sixties.*
2. **Why Gudrun nursed his wife.** Every village has its own winter-wife, so why did Gudrun have to come up from Black Pike? *Recommended: his wife was Wetherfell's winter-wife, so there was nobody here to look after her. A younger woman does the job now, and stays in the background.*
3. **The free bowl.** One a day, as described in section 5. *Recommended: yes. It's worth about 2 copper, and it shows what the village is like better than a paragraph would.*

---

## 10. Build order

**All of it is done (2026-12-28).** The notes below are kept for reference.

1. The hillside: its picture, the way in from the map, weather and street life
2. The Spare Bed Inn
3. The Overseer's Hall, which also gives the village its sidebar card
4. Wetherfell Market
5. Anders Rask's house, if approved

**Don't forget when building**

- **The inn's front doors have to match the picture.** The bench is beside the first door and the firewood is beside the last one, so neither is blocked. The draft says they are. Change that line, for example to two doors with boards nailed across the inside, so the player tries them and only the middle one opens.
- **Gudrun's advice isn't saved yet.** `healers_house.txt` only records that the letter was talked about. Add a variable for which of the three answers was given, and the day, so that Anders's house can open two days later, once her answer has had time to reach him.
- If the player told her to have the chair brought down, there should be a second chair by the fire in the Healer's House.
- Tile `wt`, label prefix `wt_`, files in `web/mygame/scenes/stenmark/wetherfell/`.
- Every way in sets `climate_shift` to minus 2, written `*set climate_shift (0 - 2)`.
- Wetherfell needs a line in `DISTRICT_ZONE` (`overworld-data.js`), or it gets the Valen Reach's weather.
- The map tile says the ropes are for finding your way in heavy snow. The hub shouldn't explain it again.
- Wool, cheese, butter and animal fat are already goods in the game, so Wetherfell can be added as a maker. Run the market and freight checks afterward.
- **Nothing about Sten's family depends on the season** (designer, 2026-12-28). His wife is always at her fort, so no page needs a summer and a winter version. Ebba's age is only a guess on the first meeting, and later pages never mention it.
- `STENMARK_PLAN.md` says to date events by year. In conversation, people say "a few years back" instead (designer, 2026-12-28).
- Add a Lorebook entry for the village. Its line in Gudrun's entry can link to it then.
