# Black Pike: Hub Plan

## Status

**The designer said to build it, 2026-12-27. All six steps of section 10 are in the game:** the Healer's House (`healers_house.txt`, same folder), Pennycook's General Store (`general_store.txt`, same folder), Black Pike Market (`black_pike_market.txt`, same folder), Black Pike Muster Hall (`muster_hall.txt`, same folder), the Bread Cart Inn (`bread_cart.txt`), the main street and Tanner's Steps (`web/mygame/scenes/stenmark/black_pike/black_pike.txt`), the way in from the map, and the Lorebook entry. **Aske Leather was dropped (designer, 2026-12-27).** Timbermouth and Alderford, 29 and 23 miles away, already sell nearly everything it would have. Pennycook's took on the winter cloak, winter boots and fur cap, and the middle landing is houses.

The town's history, people and troubles are already approved in [STENMARK_PLAN.md](STENMARK_PLAN.md) ("Black Pike" and "Muster Halls"). This file covers what the player can visit. New inventions are listed in section 8.

---

## 1. What the player can visit

**Names say what a place is** (designer, 2026-12-27): the player should know what they are clicking at once. Hence Black Pike Muster Hall, Black Pike Market and Pennycook's General Store.

One hub, one side street, five places. Everything else is Layer 1 scenery.

| Place | What it is | Where |
|---|---|---|
| **The Bread Cart Inn** | The inn, with a stable yard | The main street, just past the storehouse |
| **Black Pike Market** | The open market, sold straight off the carts | At the foot of the storehouse steps |
| **Black Pike Muster Hall** | Stenmark's gathering hall: the board, the insignia counter, the Steward | The main street, where the cart road bends |
| **Tanner's Steps** | The small shopping street, with two shops | A long stair going down toward the ravine |
| - **Pennycook's General Store** | The general store | The top landing |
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

Pennycook's General Store is on the top landing, with brooms, buckets and coils of rope hung around the door. The next one down is all houses now, though a wooden boot as long as your arm still hangs over one of the doors. On the bottom landing the healer's door has a white bear painted on it. Past that, a small stone bridge crosses the ravine to the tannery yards. They're built on a ledge under the cliff, and the bridge is the only way on or off it.

---

## 4. Menus and hours

Same shape as Dunmow's Loomgate and Weaver's Row. A shut place stays on the menu with its reason, and costs no time.

### The main street

| # | Button | Hours | When it's shut | Walk |
|---|---|---|---|---|
| 1 | **The Bread Cart Inn**: the building with the timber porch. | Always open | Never | ~5 min |
| 2 | **Black Pike Market**: at the foot of the storehouse steps. | Morning to Dusk | *carts covered for the night* / *cleared by the weather* | ~5 min |
| 3 | **Black Pike Muster Hall**: the long stone hall where the road bends. | Morning to Dusk | *locked until morning* | ~5 min |
| 4 | **Tanner's Steps**: the general store and the healer. | Always | Never | None |
| 5 | Leave Black Pike. | Always | Never | To the map |

### Tanner's Steps

| # | Button | Hours | Closing day | Walk |
|---|---|---|---|---|
| 1 | **Pennycook's General Store**: on the top landing. | Morning to Dusk | Greyday, when her family comes to dinner | ~5 min |
| 2 | **The Healer's House**: the door with the white bear. | Morning to Dusk | None. If she's shut, she's out with someone sick | ~5 min |
| 3 | Go back up to the street. | Always | | None |

- **No Hallowday closing.** Stenmark has no shared rest day, so each shopkeeper has their own.
- **Bad weather:** the market shuts in dangerous weather. The inn and, by day, the Muster Hall stay open, so nobody is stranded.
- **Fresh water:** the stone trough on the main street, and the inn.
- **Waiting:** allowed at the inn and on the main street.
- **Map buttons:** the inn, the market and the hall each get one after the first visit.

---

## 5. The places

### The Bread Cart Inn

In 398 the gate's starving garrison handed it over to House Karr for a cartload of bread. The town thinks that's the best bargain anyone ever made, and named its inn after it.

- **Offers:** a hot meal, ale, a private room, a wash, and a stable. Dice with the carters, at dusk and at night (added 2026-12-29).
- **Feel:** a low, dark, crowded taproom. A stranger from the south gets asked for news before he gets asked what he's drinking.

### Black Pike Market

There are no stalls. Traders park at the foot of the storehouse steps, drop the back board, and sell off the cart. By night the carts are empty, which is what the night picture shows.

- **Sells:** the ordinary goods, plus a little of the town's own leather. **Wants most:** hides and food.
- **No named seller.** The carts change from day to day.
- **Waits for later:** three of Stenmark's new goods (steel, silver, coal) need icons and the full trade setup in STENMARK_PLAN.md. Ironware went in on 2026-12-28, and Black Pike makes a little. **The market opened without them on 2026-12-27.** It has 1,300 people behind it, a purse of 30 gold, a little leather of its own, and buyers for hides, iron bars and limestone, all from the approved trial. Stenmark's own mines and farms aren't in the trade data yet, so its iron isn't any cheaper here.

### Black Pike Muster Hall

The first Muster Hall in the game, so it sets the pattern for the rest: a working town hall with a public counter, and the Steward's own office behind it.

- **Notice board:** inside, on the wall by the door. It was outside until 2026-12-27, but the street picture made it look as if the player had left the hall.
- **Insignia counter:** the player registers with House Karr here and starts at **Hired**. No Stenmark job can be taken before that. The person at the counter stays unnamed.
- **The Steward:** a few one-time talks. Signing for the **Trusted** rank waits for real work in the town.
- **Left out for now:** handing in prisoners, and the Steward's court.

### Pennycook's General Store

Travel supplies, with the stock leaning toward cold weather. The outline is in section 14.

### The Healer's House

Stenmark has no temples, so this is where the player gets healed. It's Gudrun's own home, and she sees people in the kitchen, with one bench for patients. Winter-wives are always women (designer, 2026-12-27).

**Built 2026-12-28 from the designer's edited draft (`drafts/black_pike.md`).** Open Morning to Dusk in any weather. One day in nine she's out all day at a birth, and there's a slate on the door.

| What she offers | Price | What it does |
|---|---|---|
| Treating wounds | 5 copper, once a day | +4 HP, and eases the aches of old age for three days. Shares the daily limit with every other healer |
| Healing potion | 4 silver | 2d4+2 HP |
| Linen bandage | 5 copper | +1 HP from the next sleep |
| Warming liniment | 1 silver | +1 STR for 12 hours |
| Cold resistance potion | 6 silver | Resist cold damage for an hour |
| Winterward tea | 2 silver 5 copper | Halves the cold on the road for 12 hours. She's the only one who sells it; otherwise it has to be brewed |

She only sells. She doesn't buy anything.

---

## 6. The people

Four named people. Guards, traders and the counter staff stay unnamed.

- **Marit Holmgren, the Bread Cart Inn** *(human woman, late 20s)*. Tall, with cropped fair hair and a chipped front tooth. Her full conversation is in section 11.
  - **Life:** She took the inn on when her uncle's eyesight failed. He still sits by the fire and tells her who's walked in by their footsteps. She's teaching herself the fiddle, badly, and only plays when the house is full, because then nobody can leave.
  - **Voice:** Fast and curious. She asks three questions before you've answered the first. *("Stonewatch? Is it true they've got a new cook? What happened to the old one?")*

- **Steward Arvid Lindgren, Black Pike Muster Hall** *(human man, early 50s)*. Lean and stooped, with two fingers missing from his left hand and a grey beard cut short.
  - **Life:** In the winter of 413 he was the rider who carried the plea for food to Karr's Keep, and brought the answer back. He lost the fingers to frostbite. Sixty-one people had died by the time he got home, and the Baron made him Steward afterward. He's growing a pear tree in a tub, and moves it from window to window after what sun there is.
  - **Voice:** Quiet and exact. He answers what you asked and nothing else, unless you ask about the tree. *("It had four pears last year. I ate one. It was terrible.")*

- **Nettie Pennycook, Pennycook's General Store** *(halfling woman, early 70s)*. Round and brisk, with white curls, thick spectacles and a different knitted shawl every day.
  - **Life:** She has five children and fourteen grandchildren, and mixes up their names on purpose to see who's listening. She's been feuding with the woman across the landing over a bench for eleven years, and would be lost without it.
  - **Voice:** Cheerful bullying. *("You're not going north in those gloves. Put them down. No, those are for people I don't like.")*

- **Gudrun, the Healer's House** *(human woman, mid 60s)*. Very large and very gentle, with a broken nose, a long white braid and her sleeves always rolled up. Everyone calls her by her first name.
  - **Life:** She was a prizefighter when she was young, and learned to set bones by needing it done. The old winter-wife patched her up so often that she put her to work. She's delivered about half the town, and a widower in Wetherfell is courting her, very slowly, by letter.
  - **Voice:** Calm and blunt. She never promises a cure. *("I'll clean it and close it. After that it's up to you and Yrsa.")*

---

## 7. Pictures and sound

| Place | Picture | Cost |
|---|---|---|
| Main street | `black_pike`, done | Free |
| Black Pike Market | **New, 2026-12-27:** its own picture of the row of carts by day, and the same row empty or covered by night (`Black_Pike_Market_Day.png`, `Black_Pike_Market_Night.png`). In a daytime storm the shut market shows the street | 413 credits |
| The Bread Cart Inn | **New, 2026-12-27:** `Stenmark_Town_Inn`, `Stenmark_Town_Inn_Room` and `Stenmark_Stable_Yard`, each by day and by night. Any town inn in Stenmark can use them | 1,239 credits |
| Pennycook's General Store | **New, 2026-12-27:** `Stenmark_General_Store.png`, one picture for the whole day because the shop is shut at night. The shared shop picture has cream plaster walls. Any general store in Stenmark can use this one | 170 credits, two tries |
| The Healer's House | **New, 2026-12-28:** Gudrun's kitchen by day and by night (`Stenmark_Healers_House_Day.png`, `Stenmark_Healers_House_Night.png`) | 413 credits |
| **Black Pike Muster Hall** | **New.** The shared gathering hall is timber and plaster, and these halls are stone. All of Stenmark's halls can use this one | About 85 credits |
| Tanner's Steps | `black_pike_tanners_steps`, day and night, done | Free |

The shared town market picture won't work here. It shows plaster houses and a temple spire.

**Sound:** the main street has the village sound now. The market has the open market sound, and the inn the tavern sound. The healer's kitchen is a quiet room with a fire.

---

## 8. What I made up

- The names Bread Cart Inn, Tanner's Steps, Pennycook's General Store and the Healer's House
- In Marit's conversation: her five years as a grain carter, the carter whose silver chipped her tooth, the man who left the fiddle to pay his bill, and the tree on the Brandreth road
- In the hall: the two guards inside the door, the red-haired woman at contract work and what she says, the four signs over the counter, and the reward notice for a woman and her two sons
- All four people, including the Steward being the rider from 413
- The tannery yards being across the bridge
- The market being sold off carts
- The two shops' hours and closing days

---

## 9. For the designer to decide

1. **The Steward's story.** Making him the rider from 413 ties him to the worst thing that ever happened here. The other choice is a newcomer from Brandreth whom nobody trusts yet. **Settled 2026-12-27: the rider.**
2. **The toll.** The lore says the gate charges everyone who passes. Fellgate's toll in the game only charges for a horse, 5 copper, on the road in. *Recommended: do the same here, coming up from Stonewatch, and change the lore line to say carts and horses. It's a small separate job, and the hub doesn't need it.* **Stonewatch now has the Scales' own toll (designer, 2026-12-28): 5 copper for a horse, once a day, riding south out of Stenmark. Black Pike's toll is still open.**

---

## 10. Build order

Each step is one piece of work, and stops for approval.

1. The hub: main street and Tanner's Steps, with weather and street life, and the way in from the map. Places not built yet have no button. **Done 2026-12-27.** The town's sidebar card needs a notice board, an inn and a way out, so it waits for steps 2 and 3.
2. The Bread Cart Inn. **Done 2026-12-27.** Mutton stew and bread 2 copper, black ale 2 copper, a room 5 copper a day.
3. Black Pike Muster Hall, with the board and the insignia counter. **Done 2026-12-27.** The town now has its sidebar card, with the board, the inn and the way out.
4. Black Pike Market. **Done 2026-12-27.**
5. Pennycook's General Store. **Done 2026-12-27.** Its outline is in section 14.
6. The Healer's House. **Done 2026-12-28.**

**Don't forget when building**

- Tile `bp`, label prefix `bp_`, files in `web/mygame/scenes/stenmark/black_pike/`.
- Every way in sets `climate_shift` to minus 2, written `*set climate_shift (0 - 2)`. `*set climate_shift -2` takes 2 away each time it runs, so the town gets colder on every visit. The map sets it again on the way out.
- Black Pike needs a line in `DISTRICT_ZONE` (`overworld-data.js`), or it gets the Valen Reach's weather.
- The town's sidebar card, lorebook entry and local gossip, as listed in `CONTENT_WORKFLOW.md` 2.6.

---

## 11. Marit's conversation (in the game, `bread_cart.txt`)

Written out as the player would read it. **▸** marks a button. Notes in italics are for us and don't show in the game.

### First visit

*This follows the description of the taproom. The bar is on the right with the barrels behind it, and the fire is on the left. It plays once.*

An old man is sitting by the fire with his face turned toward the door. His eyes have clouded over, and he's listening to you walk.

"That's nobody I know!" he calls out.

"Thank you, Uncle!" The woman behind the bar is tall and somewhere in her twenties, with fair hair cropped short. She's already looking you over. "Did you come up from Stonewatch, or down from the villages? How's the road? You didn't pass anybody with a broken wheel, did you?"

"Do I get a drink before the questions, or after?"

"You can have it during." She laughs, and you see that one of her front teeth is chipped. She catches you looking. "A carter swore to me his silver was good, so I bit it to make sure."

"Please tell me it wasn't."

"It was very good silver. He felt terrible about it. He still brings me apples." She wipes her hand on her apron and holds it out to you across the bar. "Marit Holmgren. This is my place."

You shake it. "${name}. I'll pay in copper, to be safe."

*The inn's menu follows, with* ▸ **Talk with Marit Holmgren.** *That button goes away once all three topics are used up.*

### The talk menu

You lean on the bar, and Marit comes over.

▸ "Most inns get a lion or a crown. How did yours end up with a cart of bread?"
▸ "You ask about the road like somebody who misses it."
▸ "Is that your fiddle, or did somebody leave it to pay a bill?"
▸ Let her get back to work.

*Each topic takes 5 minutes, then leaves the menu.*

### Topic 1: the inn's name

You point back at the door, and the painted sign hanging outside it. "Most inns get a lion or a crown. How did yours end up with a cart of bread?"

"That cart bought the gate," Marit says. "In 398 there were still imperial soldiers on it, and nobody had paid them for months. House Karr's men turned up with a cartload of bread. The soldiers took the bread, opened the gate and went home."

"The Empire built that whole wall, and it went for a cart of bread? Somebody in the capital must have choked on his dinner."

"Everybody from the south says it was a bad trade. I don't think it was. They were hungry, and nobody was coming to help them." She shrugs. "What else would you ask for?"

"I'd have asked for some cheese to go with it," you say. "But nobody got killed, and everybody got to eat. I can think of worse ways to lose a gate."

"That's why it's on the sign," she says. "My uncle says it's the best bargain anybody ever made in this town, and nobody's come up with a better one yet."

### Topic 2: how she ended up here

"You ask about the road like somebody who misses it," you say.

Marit stops with a mug in her hand. "Is it that obvious?" She puts it down. "I used to drive a grain cart, from Stonewatch up to Brandreth and back. I started when I was seventeen. Then my uncle's eyes got bad, and I came home to help him for a week."

You look around at the tables, the barrels and the old man by the fire. "I don't think that was a week."

"It was five years ago." She doesn't sound sorry about it. "I was cold and wet half the time, and I slept under the cart. I don't miss that part. But I woke up in a different place every morning, and I liked that a lot."

"So now you get everybody else to tell you what's out there."

"Every one of them! A man told me the big pine on the Brandreth road came down. I used to stop and eat under that tree. I nearly cried, and he thought he'd said something wrong."

"The road's still there," you say. "You could take a few days and go see it for yourself."

"I say that every year. Then it's harvest and we're full, or it's winter and the snow's too deep." She looks over at the door. "Maybe next spring. I'd like to see how big the stump is."

### Topic 3: the fiddle

There's a fiddle hanging on the wall behind the bar, as far from the fire as it can get. You nod at it. "Is that your fiddle, or did somebody leave it to pay a bill?"

"Both!" She looks delighted that you asked. "He drank here for nine days, and then it turned out he didn't have any money. I couldn't find anybody to buy it, so I thought I'd learn to play it."

"And now you're the best fiddler in Black Pike."

"I'm the only one, and I'm terrible. So I only play when we're full. When it's quiet, people finish their drinks and go home. When it's full they've waited for a seat, and they don't want to give it up."

"That's a cruel thing to do to people who are paying you," you say. "I'd do exactly the same."

"I've got one song nearly right." She leans closer, as if somebody might steal it. "I'm not telling you which one. If you ever hear me play it, tell me what you think it is. If you get it right, I'm getting better."

"I might get it wrong."

"Then clap anyway."

### Leaving

*If the player leaves with topics still open:*

You let her get back to work, and she's asking the next man about the road before you've turned around.

*After the last topic, on the same page:*

Somebody shouts for Marit from the far end of the room, and she goes to see what they want.

### Coming back

*One line each time the player walks in, described rather than spoken again.*

- **Storm or blizzard:** The benches are full of people who can't go anywhere, and Marit is climbing over their bags with a jug in each hand.
- **Pre-dawn:** Marit is handing out hot porridge to a line of carters, and asking each one where he's headed.
- **Morning:** Marit waves at you with a cloth and goes on wiping down the tables.
- **Midday and afternoon:** The old man by the fire turns his head to listen to you cross the floor, and nods. He knows your walk by now.
- **Dusk:** The room is filling up, and Marit is trying to listen to two people's news at the same time.
- **Night:** Every bench is taken. Marit has the fiddle down off the wall, and some of the regulars are already looking at the door.

### How this follows the plan

- **398 is told here and nowhere else in town.** The winter of 413 belongs to the Steward, and Marit doesn't mention it.
- **Her uncle** is part of the room. He has no name and no topic of his own.

---

## 12. Black Pike Muster Hall (in the game, `muster_hall.txt`)

### Read this first

- **What a Muster Hall is.** Every town and village in Stenmark has one, built by House Karr to the same plan: a stone hall with a slate roof, a wide door facing the road, a public counter, and an office at the back. It's the town hall, and the Baron's business is done there. Households hand in their yearly dues (a soldier, ore or grain), and in autumn the people going to serve in the forts gather there. Nobody goes for company.
- **The board of names.** A black board in the Steward's office lists everyone away at the forts this year. He paints it fresh every autumn. When someone dies, the name comes off the same day.
- **Rebuilt 2026-12-27.** The first version had bare walls, the names across the whole end wall, and the Steward's desk in the open. The designer said it felt like a memorial and not a town hall, so it now has a counter and an office.
- **The Steward** runs the town for Baron Karr, who appointed him and can dismiss him. He isn't a noble and can't pass the post on. In Black Pike he's Arvid Lindgren.
- **The winter of 413.** The game starts in 428, so this was about fifteen years ago. Snow closed the road for nine weeks. The storehouse by the gate was full of grain for the forts, and the Steward of the time wouldn't open it without the Baron's word. A rider went to Karr's Keep to ask. The Baron said yes, but sixty-one people had died by the time the rider got back.
- **The insignia.** A Contractor's Insignia is the brass disc that lets the player take jobs off notice boards. It can carry several registrations at once: the Gilded Scales, House Gault, and now House Karr. House Karr's ranks are Hired, Tested, Trusted and Ironmarked.

### What the player can do

| Button | When it shows | What happens |
|---|---|---|
| Read the notice board | Always | Jobs from Black Pike's board, about 5 minutes |
| Register your Insignia with House Karr | He has an Insignia, but not Karr's registration | Free, about 10 minutes. He becomes **Hired** |
| Buy a Contractor's Insignia, 1 silver | He has no Insignia | The same price as in Dunmow, registered with House Karr on the spot |
| Ask how you stand with House Karr | He's registered | His rank, the jobs he's done, and what the next rank takes |
| Ask to see the Steward | Until his talks are used up | About 40 minutes' wait, or 15 once the player is **Tested** |
| Go back out to the street | Always | Back to the main street |

- **Hours:** open Morning to Dusk, every day. Bad weather doesn't shut it. At night the button stays on the street menu and says *locked until morning*.
- **Waiting:** allowed, on the benches. **Water:** none inside, but the stone trough is on the same street. **Cooking:** no.
- **Map button and Town card:** both arrive with the hall. The Town card has been waiting for a notice board.

### The room

- **The hall:** a long oak counter with four signs over it: a sack of grain (dues), a cart wheel (road tolls), a house (houses and fields) and a brass disc (contract work). Behind it are record books, a strongbox, a map of the barony, House Karr's red banner and the door to the office. Only contract work does anything for the player. The rest is scenery.
- **The Steward's office:** a big desk, two chairs for visitors, shelves of papers, the board of names, and the pear tree by one of the windows.
- **Who's there** changes with the season and the hour:
  - *Autumn:* families paying dues in grain, and people checking in before they leave for the forts.
  - *Winter:* carters asking about the road, and neighbors arguing over snow.
  - *Spring:* a new baby's name being written down, and farmers arguing over a fence.
  - *Summer:* carters waiting for passes, or nobody in line.

### The notice board

It's inside, on the wall by the door. The job rules are the same for every Stenmark board: see "Job boards" in STENMARK_PLAN.md.

- **Jobs:** the same kinds other towns offer, meaning letters, supplies, vermin, road work and an evening's performance at the Bread Cart Inn. Each one finished counts toward the player's rank with House Karr.
- **Left off for now: serving legal papers.** The shared version of that job is about ordinary quarrels. In Stenmark a paper about debt can put a whole family to forced work, so it needs its own writing and a real choice.
- **Rewards for runaways and deserters** hang beside the jobs. The player can read them but can't take them yet, because there's nowhere to hand anyone in.

### Registering

The woman at contract work stays unnamed. She tells the player what being Hired means, in two plain sentences: he works for coin and owes the Baron no dues, and nobody can call him to the forts. If he already works for House Gault, she notices, and it isn't a problem. Black Pike takes work from anyone who finishes it.

### Steward Arvid Lindgren

Early 50s, lean and stooped, with a short grey beard and two fingers missing from his left hand. He's quiet and exact, and he answers only what he's asked. He gives his name once, at the first meeting. He has three one-time talks, about 5 minutes each:

1. **The names on the board** *(the hall)*. He paints them himself. He could give the job to someone else, and doesn't.
2. **His fingers** *(his past)*. He was the rider in 413, and frostbite took them on the way. The Baron said yes before he'd finished asking. He offered Arvid silver. Arvid asked for something else: that a Steward of Black Pike could open the storehouse without sending a rider. The Baron agreed, and gave him the post along with it.
3. **The pear tree** *(his life)*. He's a farmer's son from Haverdale who was never any good at farming. He grew the tree from a pip out of a carter's lunch, and he's proud of it. It had four pears last year. He ate one, and it was terrible. This is the light one.

**Trusted** needs a Steward's name on the player's Insignia. If a player asks about it, Arvid says he'll sign for somebody who has done real work for this town, and board jobs aren't enough. The work itself comes with a later quest.

### Lorebook

Arvid gets his own entry, which grows with each talk. Black Pike's entry gets a line about the hall, and a line about the storehouse rule after talk 2.

### The pictures

Two, 170 credits together: the public hall, and the Steward's office. Neither has people, a pear tree or a crest, so every Muster Hall in Stenmark can use them. The office windows were misted over by hand, because the picture showed a snowy village all year. An earlier picture of a bare hall (85 credits) isn't used.

### Left out for now

Handing in prisoners, the Steward's court, signing for Trusted, and any quest.

### What I made up

- The wait to see the Steward
- The four signs over the counter
- That he paints the names himself
- What he asked the Baron for, and the rule that came of it
- Haverdale as his birthplace, and the pip from a carter's lunch

### Settled by the designer, 2026-12-27

1. **The storehouse rule stands.** A Steward of Black Pike can open the storehouse without asking the Baron.
2. **The board follows the hall's hours,** so all the boards in the game work the same way. It can't be read at night.

---

## 13. Arvid's conversation (in the game, `muster_hall.txt`)

Written out as the player would read it. **▸** marks a button. Notes in italics are for us and don't show in the game.

### Asking to see him

▸ **Ask to see the Steward.** *After the first meeting it reads* **Ask to see Steward Lindgren.** *His office has its own heading and picture.*

*Before the player is Tested, about 40 minutes:*

The woman at the counter tells you to sit down on the benches and wait. There are people ahead of you, and the Steward lets each of them talk for as long as they want. It's more than half an hour before she lifts the flap in the counter and tells you to go in.

*Tested or higher, about 15 minutes:*

The woman at the counter reads your Insignia, sees how much work you've done for House Karr, and tells you that you can go next. You only have to wait for the Steward to finish with the person he's talking to.

*If the hall would shut before his turn, she tells him to come back in the morning, and no time passes.*

### First visit

*This follows the wait. It plays once.*

The Steward's office is plain and tidy, with a big desk in the middle and two chairs in front of it for visitors. Record books and rolled-up papers fill the shelves down one side. On the wall behind the desk there's a wide black board with rows of names painted on it, and a small tree is standing in a tub by one of the windows.

The man at the desk is lean and stooped, and past fifty by the look of him, with a grey beard cut short. He's holding a page flat with his left hand, and two of the fingers are missing.

He reads to the bottom of the page before he looks up. "I don't know you," he says. "Sit down, please. What do you need?"

You take one of the chairs. "Nothing yet. I like to know who runs a town before I break any of its rules."

"Most people only come to see me after they've broken one." He says it quite seriously. "I'm Arvid Lindgren. I'm the Steward of Black Pike."

"${name}."

He writes your name down, and then he turns the page around so you can check the spelling.

"You spelled it right," you say. "Why do you need it written down?"

"I meet a lot of people, and I forget names. If you come back, I want to get yours right."

*The talk menu follows.*

### The talk menu

*On a later visit, this line comes first:*

Arvid marks his place on the page and nods at one of the chairs.

▸ "Whose names are on that board?"
▸ "What happened to your hand?"
▸ "I didn't expect to find a tree in here. Is it yours?"
▸ "What would I have to do to get you to sign my Insignia?" *(only while the player is Tested)*
▸ Let him get back to work.

*Each topic takes 5 minutes, then leaves the menu.*

### Topic 1: the names on the board

*Three of these lines are the designer's own.*

You look up at the black board behind him. "Whose names are on that board?" you ask.

"They're from this town, and they're away serving in the Baron's forts. I read out their names at the door in autumn, and they leave the same day. Then I paint the board black again and write up the new names."

"You do it yourself? You're the Steward. You could pay somebody to do that."

"The last Steward paid a boy to do it. I'd rather do it myself." Arvid turns in his chair to look up at the board. "When people come home in spring, they come in here and scrub their own names off. I leave a bucket of water out for them. Their children like to help."

"But some of them don't come home."

"No. I send someone to tell the family, and remove the name the same day."

"I think I'd have let the boy do it," you say. "How many have you had to do?"

"Ninety-four. It's not something you forget easily."

"Then I hope you never have to do another one."

"So do I," he says.

### Topic 2: his hand

"What happened to your hand?" you ask. "You can tell me it's none of my business."

"I don't mind. I lost the fingers to frostbite, in the winter of 413." He turns the hand over and looks at it. "I was one of the riders at the gate then. Snow blocked the road for nine weeks, and no food could get through from the south. People here were starving. We had a storehouse full of grain, but it was meant for the forts, and the Steward we had then wouldn't open it unless the Baron told him to. So he sent me to Karr's Keep to ask."

"People were starving next to a building full of grain, and he sent you off to ask for permission?"

"He was afraid the Baron would hang him if he opened it." Arvid lays the hand flat on the page again. "It's three days to Karr's Keep in summer. In that snow it took me twelve, and nearly as long to get home."

"What did the Baron say?"

"He told me to open the storehouse and feed everybody. He said it before I'd even finished asking." Arvid takes a moment before he goes on. "Nine people had starved to death when I left. By the time I got home, it was sixty-one."

"I'm sorry," you say. "You rode through more than three weeks of snow to get them that food. I don't know what else you could have done."

"I don't either. I still think about it." He straightens the page in front of him. "In spring the Baron offered me silver for making the ride. I told him I didn't want it. I asked him to let the Steward of Black Pike open the storehouse in a bad winter, without having to send anybody to ask. He agreed, and then he made me the Steward."

"Have you ever had to open it?"

"In two winters since then. Both times the captains at the forts wrote to me and complained that I was giving away their grain."

"Let them complain. Did anybody starve?"

"No. Nobody."

"Then you made a good deal," you say. "I'd have asked him for the silver as well, though."

Arvid thinks about that. "I didn't know I could ask for both," he says.

### Topic 3: the pear tree

You look over at the little tree by the window. "I didn't expect to find a tree in here," you say. "Is it yours?"

Arvid puts his pen down. "Yes. It's a pear tree. I saw a carter eating a pear on the storehouse steps, and I asked him if I could have the core. I planted the pips in a pot, and one of them grew."

"I'd have forgotten to water it by the end of the week."

"I was surprised it lived. I'm not good at growing things." He doesn't seem to mind saying so. "My family are farmers, in Haverdale. When I was fifteen, I planted a whole field of turnips too deep, and hardly any of them came up. My father told me to find some other kind of work."

"How many is hardly any?"

"Eleven turnips."

You manage not to laugh. "Well, that's a healthy tree. You should show it to your father."

"I did. He came to visit, and he told me it wasn't getting enough sun." Arvid looks over at it. "He was right. The peak blocks most of the light, so I drag the tub from one window to the other to follow the sun."

"All that work for a pear. Does it grow any?"

"It grew four last year. I ate one, and it was terrible. I gave the other three away, and everybody told me how nice they were."

"They were being polite," you say. "Give me one of the next ones, and I'll tell you honestly how bad it is."

He picks up his pen and writes something at the bottom of the page. You can read it upside down. It says *Give ${name} a pear.*

### Topic 4: signing your Insignia

*This one only shows at Tested. If the first three topics are used up by then, the button for seeing him comes back for it.*

You put your Insignia down on his desk. "I've done plenty of jobs for House Karr, but I can't go up another rank until a Steward signs this. What would I have to do to get you to sign it?"

He picks it up and reads all of it. "You've done a lot of work," he says. "But these are all small jobs. If I sign this, I'm telling every captain and Steward in Stenmark that they can trust you with their lives. Delivering letters doesn't prove that to me."

"So what would?"

"Say something was killing people on the road, and my guards couldn't stop it. If you stopped it, I'd sign this the same day." He hands the Insignia back to you. "There's nothing like that for you to do today."

"That's fair," you say. "I wouldn't trust somebody with my life because he brought me a letter, either."

"If something does happen, come and see me," he says. "I'd be glad to have the help."

### Leaving

*If the player leaves with topics still open:*

You go back out to the hall and let him work. He's found his place on the page before you've shut the door.

*After the last topic, on the same page:*

Somebody else is waiting to see him, so you get up and give them the chair.

### Seeing him around the hall

*One line when the player walks in, once they've met. Described rather than spoken.*

- **Storm or blizzard:** The benches are full of people waiting for the weather to pass. Arvid has carried one of the chairs out of his office for an old woman to sit on.
- **Morning, in autumn:** The door of Arvid's office is open, and he's painting another name on the board.
- **Morning, the rest of the year:** The door of Arvid's office is open, and he's dragging the pear tree over to the other window.
- **Midday:** Arvid has come out to the counter, and he's listening to a man who is counting something off on his fingers.
- **Afternoon:** Arvid is at the shelves behind the counter, looking for something in one of the record books.
- **Dusk:** The door of Arvid's office is open. He's lit the candles on his desk, and he's still reading.

### What I made up here

- People who come home scrub their own names off the board, and it's painted fresh every autumn.
- The numbers: twelve days to Karr's Keep and nearly as long back, nine dead when he left, ninety-four names taken off, eleven turnips.
- The old Steward was afraid the Baron would hang him.
- He has opened the storehouse in two winters since, and the captains complained.
- He was a rider at the gate, and his father has been to see the tree.
- The pear he promises the player. Nothing comes of it yet.

### How this follows the plan

- **413 is told here and nowhere else in town.** Marit doesn't mention it, and Arvid doesn't mention 398 or the cart of bread.
- **One topic is about the hall, and two are about him.** The fourth is only there for the rank.
- **He doesn't make jokes.** He answers what he's asked, and he's most talkative about the tree.

---

## 14. Pennycook's General Store (in the game, `general_store.txt`)

**Built 2026-12-27** from the play draft, `drafts/black_pike.md`, with the designer's own changes to the first meeting. The scene file has the full text. This is the outline it follows.

### Read this first

- **The shop.** It's on the top landing of Tanner's Steps, the long stone stair that goes down from Black Pike's main street toward the ravine. Carters and travelers stop here before they go north, so most of what it sells is for the road and the cold.
- **Nettie Pennycook** owns it and works the counter alone. She's a halfling in her early seventies, round and brisk, with white curls, thick spectacles and a different knitted shawl every day. She bosses her customers around because she wants them to get home alive.
- **Debt in Stenmark.** Every household owes House Karr yearly dues. A household that falls more than a year behind is **conscripted**: everyone in it works where they're sent until the debt is paid. Nettie's first talk needs this.

### What the player can do

| Button | When it shows | What happens |
|---|---|---|
| Settle up with Nettie | Always | Buys and sells through the trade panel, like every other general store |
| Talk with Nettie Pennycook | Until her three talks are used up | About 5 minutes a talk |
| Go back out to Tanner's Steps | Always | Back to the stairs |

- **Hours:** Morning to Dusk. Shut on Greyday, when her family comes to dinner, and in dangerous weather, like the other general stores.
- **When it's shut,** the button stays on the Tanner's Steps menu with a short reason: *shut until morning*, *shut for the day*, or *shut against the weather*.
- **Waiting, water and cooking:** waiting is allowed while she's open. No water and no cooking.

### What she sells

Every price is the one the game already uses. She buys back anything on this list at half price.

| Goods | Price |
|---|---|
| **For the cold** | |
| Winter cloak (fur-lined) | 12 silver |
| Winter boots | 5 silver |
| Wool cloak | 3 silver 5 copper |
| Lined gloves | 3 silver |
| Fur cap | 3 silver |
| Wool cap | 1 silver 2 copper |
| Wool muffler | 1 silver |
| **For the road** | |
| Camp kit (a tent and a wool bedroll) | 3 silver |
| Repair kit | 2 silver |
| Hooded lantern | 1 silver 2 copper |
| Hemp rope | 8 copper |
| Shovel | 8 copper |
| Iron cooking pot | 6 copper |
| Oilcloth sheet | 6 copper |
| Water jug | 5 copper |
| Flint and tinderbox | 4 copper |
| Oil | 3 copper |
| Trail rations, a day's food | 2 copper |
| Torch | 2 copper |
| Chalk sticks | 2 copper |
| Lye soap | 2 copper |

- **No new items.** The blankets, furs, cheeses and sausages in the picture are scenery. The game has no blanket for sale by itself, and the camp kit already has a bedroll in it.
- **Winter cloak, winter boots and fur cap** were added on 2026-12-27, when Aske Leather was dropped. The nearest other seller is in Port Valen, 45 miles away.
- **Left for the healer:** bandages and remedies.

### The room

- **Always there:** dark stone walls, a small fireplace with a pot over the fire, folded blankets and furs under the window, rope and cheeses on the right, and clay jars behind the counter. Snowshoes hang from a beam. There's always a shawl on the counter.
- **Weather:** one line at most, such as rain on the window or snow on the sill.
- **Who's there** changes with the season and the hour:
  - *Autumn:* people buying warm things for somebody leaving for the forts.
  - *Winter:* carters thawing out by the fire, whether they're buying or not.
  - *Spring and summer:* a grandchild sweeping the floor badly, or nobody but Nettie.

### The first visit

Nettie looks at what the player is wearing before she looks at his face, and asks which way he's headed. He gives his name. She gets it wrong, he corrects her, and she's pleased: she does it on purpose, to see who's listening. She has five children and fourteen grandchildren, and does it to all of them.

She gives her name once. On later visits the text describes what she's doing and doesn't quote her.

### Her three talks

1. **What people owe her** *(the shop)*. The player sees someone leave with a sack of goods without paying. Nettie lets people pay later, but she never writes it down, and she tells anyone who asks that she's too old to remember. She remembers every copper. A debt on paper could be counted against a family that's already behind on its dues. That happened once, in 409: a family from the bottom landing was conscripted, and eleven copper of what they owed was in her book. She burned the book that night. This is the serious one.
2. **The bench** *(her life)*. She and the woman across the landing have fought over one bench for eleven years. Each of them drags it toward her own door when the other isn't looking. One winter the neighbor was sick in bed for a month and couldn't move it, so Nettie dragged it to the neighbor's door every evening and back to her own every morning, as loudly as she could, so the neighbor would know the fight was still on. This is the light one.
   - **A small choice at the end:** drag the bench toward Nettie's door, drag it toward the neighbor's, or leave it alone. Each gets its own short ending. There's no reward, and by the next day the two of them have moved it again.
3. **The shawls** *(her past)*. Her husband broke his leg one winter, got bored and learned to knit. He made her a shawl every winter after that, thirty-one in all. The first one is mostly holes. He died in 421. She wears a different one each day so that none of them gets left in the drawer. She has never learned to knit, and buys in the caps she sells.

### Lorebook

Nettie gets her own entry, which grows with each talk. Black Pike's entry already names the shop.

### How it's built

- The stock is `bpstore_buy` and `bpstore_sell` in `tools/gear_catalog.json`. The muffler and the lined gloves now have a general store price of half as well as a tailor's.
- The picture has its own rule in `scenery.js`. Without it, the game swaps in the cream plaster shop as soon as the counter opens.
- The play scripts are `tools/play_scripts/story/stenmark/black_pike_store_*.json`.

### What I made up

- She won't write debts down, and the family and the burned book from 409
- The neighbor's month in bed
- Everything about her husband: the broken leg, the thirty-one shawls, and his death in 421
- Getting the player's name wrong on purpose

### Decided

1. **The bench choice.** It's three short endings with nothing to win. **Settled 2026-12-27: it stays.**
2. **Debts that aren't written down.** This says ordinary shop debts can be counted against a family in Stenmark. The plan so far only covers dues and the company store at the mines. **Settled 2026-12-27: yes.**
