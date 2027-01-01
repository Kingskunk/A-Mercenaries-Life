# Stainbeck: Hub Plan

## Status

**Approved by the designer on 2026-12-31,** with both additions in section 9. The playable draft is [drafts/stainbeck.md](drafts/stainbeck.md). **The village has been in the game since 2027-01-01** (`web/mygame/scenes/stenmark/stainbeck/`, and Bjarne's new talk in `keldrow/keldrow_market.txt`). Two things were added in the build: different lines at the inn for a player with nothing on his feet, and a short talk with Bjarne about the honey for a player who met Oddny first. Its short history is in [STENMARK_PLAN.md](STENMARK_PLAN.md) ("Stainbeck"). New inventions are listed in section 8, and section 9 has the two additions.

**The facts, in short**

- Stainbeck is an iron-mining village of about 600 people, mostly human, with about one in five a dwarf. It's seven miles from Orecart Cross, and seven from the Baron's fort at Drossgate.
- **It began as a shelter.** About 300 years ago it was one long house, where travelers caught by snow in Iron Gap could wait for the road to clear. The family who owned it charged for the firewood and nothing else. That house is the village inn now. The iron was found much later, when a spring flood cut the bank away.
- **The mine belongs to the Baron.** Every free household owes him a set weight of ore each year, and can sell whatever it digs beyond that. His share goes to the furnaces at Brandreth by wagon.
- **Why people aren't rich.** Nothing much grows here, so nearly all the food comes in by wagon, and it's dear.
- **Some of the miners had no choice.** The Baron sends conscripted families here to work off what they owe. They're in debt, and they aren't criminals. They get a house, they work in the mine, and their pay goes against the debt. Most of the families who left Keldrow are here.
- **House Gault says this ground is his.** His patrols have raided the village twice. They came over the hills, by the same paths the smugglers use, because the fort at Drossgate blocks the pass. The second time, nine people died defending a row of ore carts that weren't theirs.
- **The barracks and the wall.** After the second raid, the Baron sent thirty soldiers and a sergeant. He built them a stone barracks beside the mine road, and on the west side a ditch, a chest-high wall and a watch platform. A wall that low won't stop a man, but it stops horses and wagons, so nobody can drive the ore away.
- **What it leaves out.** The wall goes around the mine and the wagons, and the last row of houses is outside it. The people who lived there moved out, and the conscripted families were given those houses because they were empty.

---

## 1. What the player can visit

One hub and three places. Everything else is scenery.

| Place | What it is | Where |
|---|---|---|
| **The Red Boot Inn** | The inn: meals, ale, a room, dice and a stable | The old long house, beside the stream |
| **Stainbeck Market** | Ore, and whatever food the wagons brought | Along one side of the wagon yard |
| **The Overseer's Hall** | The Overseer and the notice board | Next to the inn |

**Scenery only, with no button:** the mine, the barracks, the wall, the watch platform, the stream and the houses outside the wall. The soldiers wouldn't let a stranger into the mine or the barracks.

**Not here:** a general store, a healer or an Insignia counter. The winter-wife stays in the background.

**What makes it different from the other villages:** it's a mining village on the border, where the iron is better protected than the people.

- Keldrow's eight soldiers guard the salt and take orders from the Overseer. Stainbeck's thirty answer to the captain at Drossgate, so the Overseer can't tell them to do anything.
- Thursby's wall goes all the way around, and the villagers guard it themselves. This one is low, covers one side, and belongs to the Baron.
- Nobody looks through the player's pack when he leaves. Iron ore is too heavy to steal in a pack.

---

## 2. How the village sits

```text
   WEST                                                   EAST

   the hills  |          [ THE MINE ]
              |               |
   the last   | the wall      |  mine road
   row of     | and ditch  [ the barracks ]
   houses     |               |
              |            [ the wagon yard,  ]
              |            [ with the MARKET  ]
              |               |
 Drossgate ---+-- gap ------ bridge -------------- Orecart Cross,
              |               |                    Silver Fork
              |  the stream ~~~~~~~~~~~~~
              |            [ THE RED BOOT INN ]--[ THE OVERSEER'S HALL ]
              |                    more houses
```

The player comes in from the east, by the Orecart Cross road. The Drossgate and Silver Fork roads stay hidden for now.

---

## 3. Layer 1 text (place only)

No weather, light, time or people.

**First visit**

> Stainbeck has more than a hundred houses, squeezed together on both sides of a stream that runs rust-brown. The oldest ones are stone. The rest are patched timber, and the mud here is so red that it has stained every one of them up to about your knee.
>
> The inn is right beside the water, a long stone house with a red boot painted on the door. The Overseer's Hall is next to it. Over the bridge there's a yard for the ore wagons, with a market along one side.
>
> From the yard, a road climbs to the mine, and the Baron's barracks stand beside it. There's a wall on that side of the village, about as high as your chest, with a ditch in front of it and a wooden platform for a lookout. It goes around the mine and the wagon yard, and then it stops. The last row of houses is on the other side of it.

**After that**

> The brown stream runs down between the houses, with the Red Boot and the Overseer's Hall on one side and the wagon yard on the other. The road up to the mine goes past the barracks and the end of the wall.

### The first arrival

A soldier at the side of the road looks the player over, the same as everybody else coming in, and nods him through. The player asks where he can eat, and the soldier sends him to the inn. It's one short exchange with no check, and it happens once. In a storm or a blizzard nobody comes out. (Changed 2027-01-01: he used to ask which way the player came, and talk about Gault.)

### Street life, the six small scenes

1. A wagon of ore goes over the bridge, and everybody on it has to press up against the rail.
2. A woman hangs out her washing. The shirts must have been white once, but they're all pink now.
3. Some children race bits of wood down the stream, and argue about whose is whose.
4. Four people walk toward the west end, and each of them is carrying a stone.
5. Two soldiers walk past a group of miners. The miners stop talking until they've gone.
6. An old woman leans out of a window to call somebody in, and goes through five names before she gets to the right one.

---

## 4. Menu and hours

A shut place stays on the menu with its reason, and costs no time.

| # | Button | Hours | When it's shut | Walk |
|---|---|---|---|---|
| 1 | **The Red Boot Inn**: beside the stream. | Always open | Never | ~5 min |
| 2 | **Stainbeck Market**: in the wagon yard. | Morning to Dusk | *shut until morning* / *not in this weather* | ~5 min |
| 3 | **The Overseer's Hall**: next to the inn. | Morning to Dusk. The Overseer is there in the Morning and at Midday, and at the mine after that | *locked until morning* | ~5 min |
| 4 | Leave Stainbeck. | Always | Never | To the map |

- **Bad weather:** the inn never shuts, so nobody is stranded.
- **Drinking water** comes down from the hill through a wooden pipe, to a stone trough in front of the inn. The player can fill a waterskin there. Nobody drinks from the stream.
- **Waiting:** allowed on the street and at every place.
- **Map buttons:** each place gets one after the first visit.

---

## 5. The places

### The Red Boot Inn

One long stone room with a fire at the end, and rooms upstairs. Everybody takes their boots off at the door, because of the mud, so there's a row of red boots along the wall and the whole room is sitting in its socks. That includes the soldiers.

- **Offers:** a hot meal, ale, a room, a wash, dice and a stable, at the same prices as the other villages. The food is barley and mutton stew with dark bread.
- **Dice** are on their own page. Turid, the innkeeper's wife, runs the game, and she has taken a lot of the soldiers' pay.
- **The stable** is the shared Stenmark one.
- **Who drinks here:** miners at one end of the table and soldiers at the other, with the wagon drivers in between.

### Stainbeck Market

A few stalls along the side of the wagon yard. The ore for sale is what the miners dug beyond the Baron's share. The Baron's own ore is piled on the other side of the yard, and there's a soldier next to it.

- **Makes:** iron ore, and nothing else in any amount.
- **Needs:** food and salt.
- **At the far end** there's a long bench where people break the ore up with hammers and throw out the plain stone. Oddny works there (section 9).

### The Overseer's Hall

The same stone room as in every village, with a fireplace, a table and the chest for the dues.

- **The notice board** is beside the window, so jobs can be taken from morning to dusk, whether the Overseer is in or not. Somebody without an Insignia is told to go to Black Pike.
- **Letters and finished jobs** are handed in here, as in every other village.

---

## 6. The people

### Brokk Rustad, the Red Boot Inn

*(dwarf man, looks about 50)*

- **Looks:** short and square, with a neat black beard, a bald head and very clean hands. He's always in thick grey socks.
- **Life:** His family has owned the house since it was the only one here. He was a miner until his father died, and he hasn't been underground since.
- **Voice:** Soft and polite, and strict about exactly one thing. *("You're very welcome. Boots, please.")*
- **What the player can ask him**
  1. **The socks** (personal). He knits them himself, for the guests and for anybody who turns out to have holes. His father wore one of the first pair as a hat. (Changed 2027-01-01: this was the history of the inn, which no conversation tells now.)
  2. **Turid** (personal). She's human, and she looks more than 70. They were married when they both looked 25. New guests never guess that she's his wife. He knows he's going to have a long time without her. This is a serious conversation, and it's a fond one.
  3. **The pair at the end of the row** (personal). Somebody left in a blizzard, years ago, and forgot their boots. He still greases them every autumn. He'd like to know how anybody walks seven miles before they notice, and the player can give him a theory.

### Overseer Halla Vik, the Overseer's Hall

*(human woman, mid 40s)*

- **Looks:** tall and strong, with a crooked nose, short fair hair, and one brown eye and one bright blue one. The blue one is glass.
- **Life:** She was born here and ran a crew in the mine. In the second raid the old Overseer told people to stand in front of the carts. She told her own crew to run, and they all lived. He was one of the nine who died, and the Baron gave her the job.
- **Voice:** Loud and easy, from years of talking over hammers. She says what she thinks, then checks that nobody heard it. *("Sit down. Not there, that one's broken. That's why it's for visitors.")*
- **What the player can ask her**
  1. **The wall** (the place). She asked the Baron for a wall around the whole village, and was told the stone was needed elsewhere. So the village is building the rest itself, out of waste rock from the mine. Anyone going to the west end carries a stone with them. The raid gets two sentences, and this is the only conversation that mentions it. What she did that night is background.
  2. **Her blue eye** (personal). A chip of rock took the real one when she was young. She sent all the way to Port Valen for a glass one and paid half a year's wages. She'd asked for brown. She wasn't going to pay again.
  3. **Coming in so early** (personal). There are eleven people in her house, from her grandmother down to her sister's twins. This is the only chair in Stainbeck where nobody talks to her. The player can offer to leave.

---

## 7. Pictures and sound

| Place | Picture | New or not |
|---|---|---|
| The village, the market and the map tile | `stainbeck`, day and night | **Made 2026-12-31,** for 413 credits, and used in the draft. The inn, the trough and the hall are on the left of a brown stream, with the bridge in the middle and the wagon yard on the right. The barracks, the mine, the platform and the low wall are up behind the yard. The row of houses outside the wall is out of the picture. At night the lights are at the inn, on the platform and at the mine |
| The Red Boot Inn | `stenmark_village_inn`, day and night | In the game |
| The room upstairs | `stenmark_town_inn_room`, day and night | In the game |
| The stable | `stenmark_village_stable`, day and night | In the game |
| The Overseer's Hall | `stenmark_overseers_hall` | In the game |

**Sound:** the village sound with the stream on the street, the open market sound in the yard, people talking at the inn, and a quiet hall for the Overseer.

---

## 8. What I made up

- The Red Boot Inn, Brokk and Turid Rustad and Halla Vik, and everything about their lives
- Taking boots off at the door
- The raiders coming over the hills by the smugglers' paths
- The soldiers answering to the captain at Drossgate, and the wall being low because it's there to stop wagons
- The conscripted families living in the row outside the wall, and the people who lived there before having moved out
- The village building the rest of the wall itself
- Free households selling the ore they dig beyond the Baron's share
- The water pipe and the trough

---

## 9. Added by the designer's approval, 2026-12-31

1. **Bjarne's daughter.** A player who has talked to Bjarne in Keldrow will look for her here. She's a third named person, at the sorting bench in the market. Her name is Oddny, a human woman in her late 30s with a baby on her back.
   - **The jars.** She can't write and he can't read, so all he ever gets is a honey jar with something in it. She has no idea what he makes of them. If the player has heard Bjarne's side, he can tell her.
   - **The red hair.** He's right that there's a new baby. The baby's hair is really fair, like hers. Everything that gets washed in this water goes red.
   - **The baby's name** is Sigrid, after her mother. Bjarne doesn't know that, because she can't put a name in a jar.
   - **Her boys.** They're six and eight, and they fight over who carries the biggest stone home for the wall. That's how the player learns that her house is outside it, which her father doesn't know either.
   - **What the player can do:** offer to take a message. He tells Bjarne the baby's name and nothing else, or tells him about the house as well, or leaves it to the jar. It adds one short talk to Bjarne in Keldrow, and a line each afterward. There's no coin and no reward.
2. **Bad weather at the Red Boot.** Brokk's family never charged people who were stuck in the snow. In a blizzard a room costs 1 copper, for the firewood, instead of 4. It's a small thing, and it shows the village's old habit better than telling him about it would.

---

## 10. Build order

1. This plan, approved
2. A playable draft of the whole village
3. The village picture, day and night
4. The live build: the hub, the inn, the hall, the market and the map tile. Only Stainbeck opens. Drossgate and Silver Fork stay hidden
