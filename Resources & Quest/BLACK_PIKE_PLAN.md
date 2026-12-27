# Black Pike: Hub Plan

## Status

**The designer said to build it, 2026-12-27. Steps 1 and 2 of section 10 are in the game:** the Bread Cart Inn (`bread_cart.txt`, same folder), the main street and Tanner's Steps (`web/mygame/scenes/stenmark/black_pike/black_pike.txt`), the way in from the map, and the Lorebook entry. The hall, the market and the three shops are not built and have no button yet.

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

- **Marit Holmgren, the Bread Cart Inn** *(human woman, late 20s)*. Tall, with cropped fair hair and a chipped front tooth. Her full conversation is in section 11.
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
| Tanner's Steps | `black_pike_tanners_steps`, day and night, done | Free |

The shared town market picture won't work here. It shows plaster houses and a temple spire.

**Sound:** the main street has the village sound now. The market can use the open market sound, and the inn the tavern sound.

---

## 8. What I made up

- The names Bread Cart Inn, Tanner's Steps, Pennycook's General Store, Aske Leather and the Healer's House
- In Marit's conversation: her five years as a grain carter, the carter whose silver chipped her tooth, the man who left the fiddle to pay his bill, and the tree on the Brandreth road
- All five people, including the Steward being the rider from 413
- The tannery yards being across the bridge
- The market being sold off carts
- The three shops' hours and closing days

---

## 9. For the designer to decide

1. **The Steward's story.** Making him the rider from 413 ties him to the worst thing that ever happened here. The other choice is a newcomer from Brandreth whom nobody trusts yet. **Settled 2026-12-27: the rider.**
2. **The toll.** The lore says the gate charges everyone who passes. Fellgate's toll in the game only charges for a horse, 5 copper, on the road in. *Recommended: do the same here, coming up from Stonewatch, and change the lore line to say carts and horses. It's a small separate job, and the hub doesn't need it.*

---

## 10. Build order

Each step is one piece of work, and stops for approval.

1. The hub: main street and Tanner's Steps, with weather and street life, and the way in from the map. Places not built yet have no button. **Done 2026-12-27.** The town's sidebar card needs a notice board, an inn and a way out, so it waits for steps 2 and 3.
2. The Bread Cart Inn. **Done 2026-12-27.** Mutton stew and bread 2 copper, black ale 2 copper, a room 5 copper a day.
3. Black Pike Muster Hall, with the board and the insignia counter. **Outline approved 2026-12-27 (section 12).** The Steward's conversation is drafted in section 13.
4. Black Pike Market
5. Pennycook's General Store
6. Aske Leather
7. The Healer's House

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

## 12. Black Pike Muster Hall (outline approved 2026-12-27, not in the game)

### Read this first

- **What a Muster Hall is.** Every town and village in Stenmark has one, built by House Karr to the same plan: one long stone room with a slate roof and a wide door facing the road. The Baron's business is done there. Households hand in their yearly dues (a soldier, ore or grain), and in autumn the people going to serve in the forts gather there. Nobody goes for company.
- **The wall of names.** The names of everyone away at the forts are painted on the end wall. When someone dies, their name is painted over.
- **The Steward** runs the town for Baron Karr, who appointed him and can dismiss him. He isn't a noble and can't pass the post on. In Black Pike he's Arvid Lindgren.
- **The winter of 413.** The game starts in 428, so this was about fifteen years ago. Snow closed the road for nine weeks. The storehouse by the gate was full of grain for the forts, and the Steward of the time wouldn't open it without the Baron's word. A rider went to Karr's Keep to ask. The Baron said yes, but sixty-one people had died by the time the rider got back.
- **The insignia.** A Contractor's Insignia is the brass disc that lets the player take jobs off notice boards. It can carry several registrations at once: the Gilded Scales, House Gault, and now House Karr. House Karr's ranks are Hired, Tested, Trusted and Ironmarked.

### What the player can do

| Button | When it shows | What happens |
|---|---|---|
| Read the notice board | Always | Jobs from Black Pike's board, about 5 minutes |
| Register your Insignia with House Karr | He has an Insignia, but not Karr's registration | Free, about 10 minutes. He becomes **Hired** |
| Buy a Contractor's Insignia, 1 silver | He has no Insignia | The same price as in Dunmow, registered with House Karr on the spot |
| Ask what the Insignia is for | He has no Insignia | A short answer, no time spent |
| Ask how you stand with House Karr | He's registered | His rank, the jobs he's done, and what the next rank takes |
| Ask to see the Steward | Until his talks are used up | About 40 minutes' wait, or 15 once the player is **Tested** |
| Go back out to the street | Always | Back to the main street |

- **Hours:** open Morning to Dusk, every day. Bad weather doesn't shut it. At night the button stays on the street menu and says *locked until morning*.
- **Waiting:** allowed, on the benches. **Water:** none inside, but the stone trough is on the same street. **Cooking:** no.
- **Map button and Town card:** both arrive with the hall. The Town card has been waiting for a notice board.

### The room

- **Place:** a long, bare stone room with benches down one side and a heavy table down the other. The names cover the far wall from the floor to higher than anyone can reach, with gaps where some have been painted over. A ladder stands against it.
- **The Steward's desk** is at the far end, under the names, with no office and no door. A pear tree in a tub stands by whichever window has the sun.
- **Who's there** changes with the season and the hour:
  - *Autumn:* families handing in dues, and people with packs waiting to leave for the forts.
  - *Winter:* people asking whether the road is open.
  - *Spring:* people looking up a name on the wall, then going out to watch the road.
  - *Summer:* nearly empty.

### The notice board

It hangs outside by the door, under the eaves, like every Muster Hall's.

- **Jobs:** the same kinds other towns offer, meaning letters, supplies, lost animals, vermin, road work and an evening's performance at the Bread Cart Inn. Each one finished counts toward the player's rank with House Karr.
- **Left off for now: serving legal papers.** The shared version of that job is about ordinary quarrels. In Stenmark a paper about debt can put a whole family to forced work, so it needs its own writing and a real choice.
- **Rewards for runaways and deserters** hang beside the jobs. The player can read them but can't take them yet, because there's nowhere to hand anyone in.

### Registering

The woman at the table stays unnamed. She tells the player what being Hired means, in two plain sentences: he works for coin and owes the Baron no dues, and nobody can call him to the forts. If he already works for House Gault, she notices, and it isn't a problem. Black Pike takes work from anyone who finishes it.

### Steward Arvid Lindgren

Early 50s, lean and stooped, with a short grey beard and two fingers missing from his left hand. He's quiet and exact, and he answers only what he's asked. He gives his name once, at the first meeting. He has three one-time talks, about 5 minutes each:

1. **The names on the wall** *(the hall)*. He paints them himself, both ways. He could give the job to someone else, but he thinks the person who sends them should have to hold the brush.
2. **His fingers** *(his past)*. He was the rider in 413, and frostbite took them on the way. The Baron said yes before he'd finished asking. He offered Arvid silver. Arvid asked for something else: that a Steward of Black Pike could open the storehouse without sending a rider. The Baron agreed, and gave him the post along with it.
3. **The pear tree** *(his life)*. He's a farmer's son from Haverdale who was never any good at farming. He grew the tree from a pip out of a carter's lunch, and he's proud of it. It had four pears last year. He ate one, and it was terrible. This is the light one.

**Trusted** needs a Steward's name on the player's Insignia. If a player asks about it, Arvid says he'll sign for somebody who has done real work for this town, and board jobs aren't enough. The work itself comes with a later quest.

### Lorebook

Arvid gets his own entry, which grows with each talk. Black Pike's entry gets a line about the hall, and a line about the storehouse rule after talk 2.

### The picture

One new picture, about 85 credits: the long stone room, the table, the benches, and rows of painted names on the far wall, too small to read. It has no people, no pear tree, and nothing that belongs only to Black Pike, so every Muster Hall in Stenmark can use it.

### Left out for now

Handing in prisoners, the Steward's court, signing for Trusted, and any quest.

### What I made up

- The wait to see the Steward, his desk under the names, and the ladder
- That he paints the names himself
- What he asked the Baron for, and the rule that came of it
- Haverdale as his birthplace, and the pip from a carter's lunch

### Settled by the designer, 2026-12-27

1. **The storehouse rule stands.** A Steward of Black Pike can open the storehouse without asking the Baron.
2. **The board follows the hall's hours,** so all the boards in the game work the same way. It can't be read at night.

---

## 13. Arvid's conversation (draft, not in the game)

Written out as the player would read it. **▸** marks a button. Notes in italics are for us and don't show in the game.

### Asking to see him

▸ **Ask to see the Steward.** *After the first meeting it reads* **Ask to see Steward Lindgren.** *The desk is in the same room, so there's no new page heading and no new picture.*

*Before the player is Tested, about 40 minutes:*

The woman at the table points you to the benches. There are people ahead of you, and the Steward hears every one of them out to the end, so it takes a while.

*Tested or higher, about 15 minutes:*

The woman at the table reads your Insignia and sends you past the benches. The Steward is already talking to somebody, and you're next.

*If the hall would shut before his turn, she tells him to come back in the morning, and no time passes.*

### First visit

*This follows the wait. It plays once.*

The desk is at the far end of the hall, right under the painted names. The man behind it is lean and stooped, and past fifty by the look of him, with a grey beard cut short. He's holding a page flat with his left hand, and two of the fingers are missing.

He reads to the bottom of the page before he looks up. "I don't know you," he says. "Sit down, please. What do you need?"

You take the chair. "Nothing yet. I like to know who runs a town before I break any of its rules."

"Most people come and see me afterward." He says it quite seriously. "I'm Arvid Lindgren. I'm the Steward here."

"${name}."

He writes it down, and then he turns the page around so you can check the spelling.

"That's right," you say. "What's it for?"

"So I'll know you next time."

*The talk menu follows.*

### The talk menu

*On a later visit, this line comes first:*

Arvid marks his place on the page and nods at the chair.

▸ "There's a ladder against that wall. Who does the painting?"
▸ "What happened to your hand?"
▸ "I didn't expect to find a tree in here. Is it yours?"
▸ "What would it take to get your name on my Insignia?" *(only while the player is Tested)*
▸ Let him get back to work.

*Each topic takes 5 minutes, then leaves the menu.*

### Topic 1: the names on the wall

You look up at the wall behind him. The names are painted in white on the dark stone, and here and there one has been blacked out. "There's a ladder against that wall," you say. "Who does the painting?"

"I do."

"You're the Steward. You could give somebody else to do it."

"The last Steward did. He had a boy who did it." Arvid turns in his chair to look up at the wall. "In autumn I stand at that door and read out who's going to the forts. I'm the one who sends them, so I put their names up."

"And when they come home?"

"They scrub their own names off. I leave a bucket out for them in spring." He nearly smiles. "The floor's wet for a week."

You look at the black patches again. "Those ones didn't come home."

"No. I send someone to tell the family, and remove the name the same day."

"I think I'd have let the boy do it," you say. "How many have you had to do?"

"Ninety-four. I't not something you forget easily." 

"Then I hope that pot of black paint dries out."

"So do I," he says.

### Topic 2: his hand

"What happened to your hand?" you ask. "You can tell me it's none of my business."

"Everybody here knows." He turns it over and looks at it. "It was frostbite, in the winter of 413. I was a rider at the gate. We had nine weeks of snow, and people ran out of food. The storehouse was full, but that grain was for the forts. The Steward wouldn't open it unless the Baron said so. He sent me to Karr's Keep to ask."

"People were starving outside a building full of grain, and he sent you off to get permission?"

"He'd been told never to touch it, and he was afraid of the Baron." Arvid lays the hand flat on the page again. "It's three days' ride in summer. It took me twelve."

"What did the Baron say?"

"He said yes. I hadn't even finished asking. Nine people had died when I left here. When I got back it was sixty-one."

It takes you a moment to answer that. "You got there, and you got back. I don't know what else you could have done."

"Neither do I. I've tried to think of something." He's quiet for a little while. "In spring the Baron sent for me and offered me silver. I asked him for something else. I wanted the Steward here to be able to open the storehouse without asking anybody. He agreed to it, and then he made me the Steward."

"Have you ever had to open it?"

"Twice. The captains wrote me angry letters both times."

"Let them write," you say. "Did everybody eat?"

"Yes. All winter."

"Good. You could have asked him for the silver as well, you know."

Arvid thinks about that. "I was very tired," he says.

### Topic 3: the pear tree

There's a small tree in a wooden tub, pushed up close to one of the windows. "I didn't expect to find a tree in here," you say. "Is it yours?"

Arvid puts his pen down. "It's a pear tree. I grew it from a pip. A carter was eating his lunch on the storehouse steps, and I asked him for the core."

"You must have been sure of yourself. I'd have got a rotten core and an empty pot."

"I wasn't sure at all. My family are farmers, in Haverdale, and I was no good at it. When I was fifteen I planted a whole field of turnips too deep. My father asked me to find some other work."

"How many came up?"

"Eleven."

You manage not to laugh. "Well, that's a healthy tree. Your father should come and see it."

"He did. He said it needed more light." Arvid looks over at it. "He was right. The peak blocks the sun, so I move it from window to window."

"Do you get any pears?"

"Four, last year. I ate one. It was terrible."

"What happened to the other three?"

"I gave them away. People were very polite about it."

"Save me one next time," you say. "I'll tell you the truth."

He picks up his pen and writes something at the bottom of the page. You can read it upside down. It says *${name}, one pear.*

### Topic 4: his name on your Insignia

*This one only shows at Tested. If the first three topics are used up by then, the button for seeing him comes back for it.*

You put your Insignia down on his desk. "I've been taking House Karr's jobs, and I've finished them. The next rank needs a Steward's name. What would it take to get yours?"

He picks it up and reads all of it. "This is good work," he says. "But they're small jobs, and I don't sign for small jobs. If I put my name on this, a captain will open his gate to you because I told him he could."

"So you want to see me do something harder first."

"Something this town needs, and can't do for itself. I don't have anything like that today."

"That's fair," you say. "I'd want to see it too."

He hands the Insignia back to you. "I'll remember that you asked."

### Leaving

*If the player leaves with topics still open:*

You get up and let him work. He's already found his place on the page.

*After the last topic, on the same page:*

Somebody else is waiting to see him, so you get up and give them the chair.

### Seeing him around the hall

*One line when the player walks in, once they've met. Described rather than spoken.*

- **Storm or blizzard:** The benches are full of people waiting for the weather to pass. Arvid has given his chair to an old woman, and he's working standing up.
- **Morning, in autumn:** Arvid is up on the ladder with a pot of white paint, adding a name.
- **Morning, the rest of the year:** Arvid is dragging the pear tree over to the brightest window.
- **Midday:** Arvid is at his desk, listening to a man who is counting something off on his fingers.
- **Afternoon:** Arvid is going down a long list with his pen, one line at a time.
- **Dusk:** Arvid has lit the lamp on his desk, and he's still reading.

### What I made up here

- People who come home scrub their own names off the wall. The dead are blacked out, and those marks stay. The approved notes only said that the names of the dead are painted over.
- The numbers: twelve days to Karr's Keep, nine dead when he left, ninety-four names blacked out, eleven turnips.
- He has opened the storehouse in two winters since, and the captains complained.
- He was a rider at the gate, he came from a farming family, and his father has been to see the tree.
- The pear he owes the player. Nothing comes of it yet.

### How this follows the plan

- **413 is told here and nowhere else in town.** Marit doesn't mention it, and Arvid doesn't mention 398 or the cart of bread.
- **One topic is about the hall, and two are about him.** The fourth is only there for the rank.
- **He doesn't make jokes.** He answers what he's asked, and he's most talkative about the tree.
