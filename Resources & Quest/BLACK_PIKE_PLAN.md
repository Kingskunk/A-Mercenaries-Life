# Black Pike: Hub Plan

## Status

**The designer said to build it, 2026-12-27. Step 1 of section 10 is in the game:** the main street and Tanner's Steps (`web/mygame/scenes/stenmark/black_pike/black_pike.txt`), the way in from the map, and the Lorebook entry. The inn, the hall, the market and the three shops are not built and have no button yet. Tanner's Steps shows the main street's picture until it has its own.

The town's history, people and troubles are already approved in [STENMARK_PLAN.md](STENMARK_PLAN.md) ("Black Pike" and "Muster Halls"). This file covers what the player can visit. New inventions are listed in section 8.

---

## 1. What the player can visit

**Names say what a place is** (designer, 2026-12-27): the player should know what they are clicking at once. Hence Black Pike Muster Hall, Black Pike Market and Pennycook's General Store.

One hub, one side street, six places. Everything else is Layer 1 scenery.

| Place | What it is | Where |
|---|---|---|
| **The Bread Cart Inn** | The inn, with a stable yard | The main street, just past the storehouse |
| **Black Pike Market** | The open market, sold straight off the carts | At the foot of the storehouse steps |
| **Black Pike Muster Hall** | Stenmark's gathering hall: the board, the insignia counter, the Steward | The main street, where the cart road bends |
| **Tanner's Steps** | The small shopping street, with three shops | A long stair going down toward the ravine |
| - **Pennycook's General Store** | The general store | The top landing |
| - **Aske Leather** | Leather goods | The middle landing |
| - **The Healer's House** | Gudrun the winter-wife: healing and remedies | The bottom landing |

**Scenery only, with no button:** the gate and its guards, the storehouse, the black peak, the ravine, the stone bridge, the tannery yards, the wheelwrights, the ironworkers, and the houses.

**No weapon smith.** The town only makes a little ironware. Weapons and armor suit Brandreth, Kettleby and Kolgarth better, and leaving them out gives the player a reason to go north.

---

## 2. How the town sits

```text
              cart road north
        (Hawkrigg, Wetherfell, Thursby)
                     |
              [ MUSTER HALL ]        <- the cart road bends here
                     |
   BLACK             |
   PEAK      [ THE BREAD CART ]
  (behind            |
   the roofs)        |----- TANNER'S STEPS ----> bridge -> tannery yards
                     |      (3 shops, going down)          (a ledge, no way on)
      [ STOREHOUSE ] |
       The market    |   low wall, then the RAVINE
                     |
             [ BLACK PIKE GATE ]
                     |
               Stonewatch road
```

- **The bridge has a job.** The picture shows a small stone bridge over the ravine, and the notes say the only way past the town is through its gate. So the bridge goes to the tannery yards, on a ledge with a cliff above it and no way on.
- **Both directions work.** A player from Stonewatch comes in through the gate. A player from the villages comes down the cart road. The arrival line changes, and both end up in the same spot in the street, which is where the picture is taken from.

---

## 3. Layer 1 text (place only)

No weather, light, time or people.

### The main street

Black Pike Gate is a thick stone arch, in a wall that runs from the foot of the peak to the edge of the ravine. The street climbs away from it between tall, narrow houses of dark stone, built right up against each other. Where another town would have side streets, this one has flights of steps. The peak stands straight up behind the roofs, black and bare, and you have to tip your head back to see the top of it.

The storehouse takes up most of the left side of the street, with broad steps leading up to doors twice your height. Carts are parked along the foot of the steps, beside a stone water trough. The building with the deep timber porch, a little farther up, is the Bread Cart Inn. Beyond it the cart road bends around the front of Black Pike Muster Hall and goes on out of town.

On the right, a low wall is all there is between you and the ravine. Tanner's Steps go down on that side, and the smell of the tanneries comes up.

### Tanner's Steps

Tanner's Steps is a stone staircase with houses on both sides. It drops toward the ravine in three long flights, and the middle of every step has been worn into a dip. Each landing is just wide enough for a couple of doors and a bench.

Pennycook's General Store is on the top landing, with brooms, buckets and coils of rope hung around the door. Aske Leather is on the next one down, under a wooden boot as long as your arm. On the bottom landing the healer's door has a white bear painted on it. Past that, a small stone bridge crosses the ravine to the tannery yards. They're built on a ledge under the cliff, and the bridge is the only way on or off it.

---

## 4. Menus and hours

Same shape as Dunmow's Loomgate and Weaver's Row. A shut place stays on the menu with its reason, and costs no time.

### The main street

| # | Button | Hours | When it's shut | Walk |
|---|---|---|---|---|
| 1 | **The Bread Cart Inn**: the building with the timber porch. | Always open | Never | ~5 min |
| 2 | **Black Pike Market**: at the foot of the storehouse steps. | Morning to Dusk | *carts covered for the night* / *cleared by the weather* | ~5 min |
| 3 | **Black Pike Muster Hall**: the long stone hall where the road bends. | Morning to Dusk | *locked until morning* | ~5 min |
| 4 | **Tanner's Steps**: the general store, the leather shop and the healer. | Always | Never | None |
| 5 | Leave Black Pike. | Always | Never | To the map |

### Tanner's Steps

| # | Button | Hours | Closing day | Walk |
|---|---|---|---|---|
| 1 | **Pennycook's General Store**: on the top landing. | Morning to Dusk | Greyday, when her family comes to dinner | ~5 min |
| 2 | **Aske Leather**: the door under the wooden boot. | Morning to Afternoon | Tideday, when he buys his hides | ~5 min |
| 3 | **The Healer's House**: the door with the white bear. | Morning to Dusk | None. If she's shut, she's out with someone sick | ~5 min |
| 4 | Go back up to the street. | Always | | None |

- **No Hallowday closing.** Stenmark has no shared rest day, so each shopkeeper has their own.
- **Bad weather:** the market shuts in dangerous weather. The inn and, by day, the Muster Hall stay open, so nobody is stranded.
- **Fresh water:** the stone trough on the main street, and the inn.
- **Waiting:** allowed at the inn and on the main street.
- **Map buttons:** the inn, the market and the hall each get one after the first visit.

---

## 5. The places

### The Bread Cart Inn

In 398 the gate's starving garrison handed it over to House Karr for a cartload of bread. The town thinks that's the best bargain anyone ever made, and named its inn after it.

- **Offers:** a hot meal, ale, a private room, a wash, and a stable.
- **Feel:** a low, dark, crowded taproom. A stranger from the south gets asked for news before he gets asked what he's drinking.

### Black Pike Market

There are no stalls. Traders park at the foot of the storehouse steps, drop the back board, and sell off the cart. By night the carts are empty, which is what the night picture shows.

- **Sells:** the ordinary goods, plus a little of the town's own leather. **Wants most:** hides and food.
- **No named seller.** The carts change from day to day.
- **Waits for later:** Stenmark's four new goods (steel, ironware, silver, coal) need icons and the full trade setup in STENMARK_PLAN.md. The market can open without them.

### Black Pike Muster Hall

The first Muster Hall in the game, so it sets the pattern for the rest: one long stone room, a wide door facing the road, and the names of everyone away at the forts painted on the end wall.

- **Notice board:** beside the door, under the eaves.
- **Insignia counter:** the player registers with House Karr here and starts at **Hired**. No Stenmark job can be taken before that. The person at the counter stays unnamed.
- **The Steward:** a few one-time talks. Signing for the **Trusted** rank waits for real work in the town.
- **Left out for now:** handing in prisoners, and the Steward's court.

### Pennycook's General Store

Travel supplies, with the stock leaning toward cold weather: blankets, lamp oil, rope, food that lasts.

### Aske Leather

Boots, gloves, belts, bags, horse tack and light leather armor. Buys hides.

### The Healer's House

Stenmark has no temples, so this is where the player gets healed. It's Gudrun's own home, and she sees people in the kitchen, with one bench for patients. She treats wounds and sells simple remedies. Winter-wives are always women (designer, 2026-12-27).

---

## 6. The people

Five named people. Guards, traders and the counter staff stay unnamed.

- **Marit Holmgren, the Bread Cart Inn** *(human woman, late 20s)*. Tall, with cropped fair hair, a chipped front tooth and flour on one sleeve or the other.
  - **Life:** She took the inn on when her uncle's eyesight failed. He still sits by the fire and tells her who's walked in by their footsteps. She's teaching herself the fiddle, badly, and only plays when the house is full, because then nobody can leave.
  - **Voice:** Fast and curious. She asks three questions before you've answered the first. *("Stonewatch? Is it true they've got a new cook? What happened to the old one?")*

- **Steward Arvid Lindgren, Black Pike Muster Hall** *(human man, early 50s)*. Lean and stooped, with two fingers missing from his left hand and a grey beard cut short.
  - **Life:** In the winter of 413 he was the rider who carried the plea for food to Karr's Keep, and brought the answer back. He lost the fingers to frostbite. Sixty-one people had died by the time he got home, and the Baron made him Steward afterward. He's growing a pear tree in a tub, and moves it from window to window after what sun there is.
  - **Voice:** Quiet and exact. He answers what you asked and nothing else, unless you ask about the tree. *("It had four pears last year. I ate one. It was terrible.")*

- **Nettie Pennycook, Pennycook's General Store** *(halfling woman, early 70s)*. Round and brisk, with white curls, thick spectacles and a different knitted shawl every day.
  - **Life:** She has five children and fourteen grandchildren, and mixes up their names on purpose to see who's listening. She's been feuding with the woman across the landing over a bench for eleven years, and would be lost without it.
  - **Voice:** Cheerful bullying. *("You're not going north in those gloves. Put them down. No, those are for people I don't like.")*

- **Eskil Aske, Aske Leather** *(human man, mid 40s)*. Big, bald and dark-bearded, with hands stained brown to the wrist.
  - **Life:** Thirty years beside the tanneries have cost him his sense of smell, and he honestly believes people exaggerate about it. He sings bass at the Bread Cart one night a week, and is good enough that people come up from the gate to listen.
  - **Voice:** Slow and friendly, and he takes everything literally. *("Smell? What smell?")*

- **Gudrun, the Healer's House** *(human woman, mid 60s)*. Very large and very gentle, with a broken nose, a long white braid and her sleeves always rolled up. Everyone calls her by her first name.
  - **Life:** She was a prizefighter when she was young, and learned to set bones by needing it done. The old winter-wife patched her up so often that she put her to work. She's delivered about half the town, and a widower in Wetherfell is courting her, very slowly, by letter.
  - **Voice:** Calm and blunt. She never promises a cure. *("I'll clean it and close it. After that it's up to you and Yrsa.")*

---

## 7. Pictures and sound

| Place | Picture | Cost |
|---|---|---|
| Main street | `black_pike`, done | Free |
| Black Pike Market | `black_pike` again: it already shows loaded carts at the storehouse steps by day and empty ones at night | Free |
| The Bread Cart Inn | `generic_coaching_inn`, a dark stone taproom, and its room | Free |
| Pennycook's General Store | `generic_trade_shop` | Free |
| Aske Leather | `generic_clothing_store`, which has boots and coats on show | Free |
| The Healer's House | Picked when it's built. Tomlin's workroom is too full of flowers and glassware | Free if one fits |
| **Black Pike Muster Hall** | **New.** The shared gathering hall is timber and plaster, and these halls are stone. All of Stenmark's halls can use this one | About 85 credits |
| **Tanner's Steps** | **New day and night pair.** No existing street picture has stairs | About 415 credits |

The shared town market picture won't work here. It shows plaster houses and a temple spire.

**Sound:** the main street has the village sound now. The market can use the open market sound, and the inn the tavern sound.

---

## 8. What I made up

- The names Bread Cart Inn, Tanner's Steps, Pennycook's General Store, Aske Leather and the Healer's House
- All five people, including the Steward being the rider from 413
- The tannery yards being across the bridge
- The market being sold off carts
- The three shops' hours and closing days

---

## 9. For the designer to decide

1. **The Steward's story.** Making him the rider from 413 ties him to the worst thing that ever happened here. The other choice is a newcomer from Brandreth whom nobody trusts yet. *Recommended: the rider.*
2. **The toll.** The lore says the gate charges everyone who passes. Fellgate's toll in the game only charges for a horse, 5 copper, on the road in. *Recommended: do the same here, coming up from Stonewatch, and change the lore line to say carts and horses. It's a small separate job, and the hub doesn't need it.*

---

## 10. Build order

Each step is one piece of work, and stops for approval.

1. The hub: main street and Tanner's Steps, with weather and street life, and the way in from the map. Places not built yet have no button. **Done 2026-12-27.** The town's sidebar card needs a notice board, an inn and a way out, so it waits for steps 2 and 3.
2. The Bread Cart Inn
3. Black Pike Muster Hall, with the board and the insignia counter
4. Black Pike Market
5. Pennycook's General Store
6. Aske Leather
7. The Healer's House

**Don't forget when building**

- Tile `bp`, label prefix `bp_`, files in `web/mygame/scenes/stenmark/black_pike/`.
- Every way in sets `climate_shift` to minus 2, written `*set climate_shift (0 - 2)`. `*set climate_shift -2` takes 2 away each time it runs, so the town gets colder on every visit. The map sets it again on the way out.
- Black Pike needs a line in `DISTRICT_ZONE` (`overworld-data.js`), or it gets the Valen Reach's weather.
- The town's sidebar card, lorebook entry and local gossip, as listed in `CONTENT_WORKFLOW.md` 2.6.
