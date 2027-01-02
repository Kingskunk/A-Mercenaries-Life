# Stenmark: Barony Plan

## Status

Planning only. Nothing in this file is in the game unless the "Already in the game" table says so. This first part covers ranks, duties, debt and the Red Wardens, all still open to change once the map is plotted. The places are plotted and named (see The map). Named people come later.

**The map comes first.** Stenmark is a territory in `web/mygame/overworld-data.js` (id `karr`, with its own weather zone), and it is plotted in the Overworld tool. The lore is settled around it.

**Players can see one part of it.** Black Pike, Wetherfell, Hawkrigg, Thursby, Drovers' Way, the Pike Road and the Spear Road are open from the start (designer, 2026-12-27; `hiddenUntil: false` on each tile). So are Keldrow, Ashbrook, the Underspine, the Old Harvest Road, the Charcoal Road, Orecart Cross, the Whin Hills and Coldhearth (designer, 2026-12-30), and Stainbeck (2027-01-01). Six settlements have their hubs (`BLACK_PIKE_PLAN.md`, `WETHERFELL_PLAN.md`, `HAWKRIGG_PLAN.md`, `THURSBY_PLAN.md`, `KELDROW_PLAN.md` since 2026-12-31, and `STAINBECK_PLAN.md` since 2027-01-01). The rest of the territory is off the map, and nobody can walk to it, until the flag `stenmark_open` is true (`startup_parts/98_stenmark.txt`). Nothing sets it. A new tile in this territory is hidden from the start. The road tile `br` is Vale land but has the same flag, because it only leads to Iron Gap.

## The idea

**Land for spears.** All land in Stenmark is the Baron's. He lends it to people who supply his army, and takes it back when they stop.

House Karr won its freedom from House Gault in the Grey Rising, in 398 IR, and got two enemies with it: Gault on the west road, and Warlord Skell in the bog to the east. There was no Emperor left to ask for help. So the war levy was never sent home, and over thirty years it became the way the country is run.

**Skell sets the calendar.** The bog freezes in winter, and then an army can walk across it. Everything has to be collected, counted and carried to the eastern wall before the ice.

**How it differs from the Vale:** the Countess's nobles inherit their towns. The Baron appoints his Stewards and Overseers, and can replace them.

## Already in the game

New material must fit these.

| Fact | Where |
|---|---|
| The Red Wardens, their three forts and penal companies, and "donned the red" and "painted red" | `lorebook-data.js`: `stenmark`; `rp-knowledge/stenmark.js`: `red_wardens` |
| The Vermilion Weald: size, bark, bog, and the monsters, beasts and fey | `lorebook-data.js`: `vermilion_weald` |
| Baron Aldous Karr rules from Karr's Keep above Brandreth, by an imperial patent nobody has renewed | `lorebook-data.js`: `baron_karr`, `stenmark` |
| His tax collectors take grain in autumn and refined steel all year | `lorebook-data.js`: `baron_karr` |
| The steel tax is three marks on every hundredweight. Collectors came for it with thirty mounted men-at-arms | `prologue/alderford.txt`, Torvald |
| Riders burned Ashbrook while tax collectors seized the grain | `lorebook-data.js`: `ashbrook` (nothing opens this entry yet) |
| Tove Moberg's seed grain was taken for the tax. She couldn't plant, then owed for the harvest too, and her whole family was to work it off, her eight-year-old included | `forts/carrowmark_watch.txt` |
| Miners run up debt at the Baron's company store, and it passes to the family | `rp-characters/ilyra_fen.js` |
| Rewards are posted for runaway conscripts and deserters | `prologue/alderford.txt`, the notice |
| Karr's guards ask for runaways at Iron Gap, and Lord Ashdown sends them back | `forts/carrowmark_watch.txt` |
| The dwarven Forge-Elders have a council that decides who may take an apprentice's oath | `prologue/alderford.txt`, Janna |

## The map

The names are settled. What each place trades is settled too (see Trade).

| Tile | Name | Kind | What it is |
|---|---|---|---|
| `bd` | Brandreth | Town | Smelts iron ore into bars, at the central crossroads |
| `bp` | Black Pike | Town | The southern gate town, where food comes in, 7 miles north of Stonewatch. Black Pike Gate is its gate |
| `kk` | Karr's Keep | Fort | The Baron's seat, 12 miles north of Brandreth by road |
| `dt` | Drossgate | Fort | Karr's western fort, at the Stenmark end of Iron Gap. It only defends against House Gault (named by the designer, 2026-12-27) |
| `sb` | Stainbeck | Village | Iron mine |
| `ag` | Argill | Village | Silver and coal mines |
| `kg` | Kolgarth | Village | Steel furnaces |
| `hl` | Haverdale | Village | The only farm village |
| `kb` | Kettleby | Village | Ironware: pots, nails and hinges |
| `hg` | Hawkrigg | Village | The barony's quarry. Limestone for building and for the furnaces |
| `ts` | Thursby | Village | Timber |
| `wt` | Wetherfell | Village | Sheep and wool, under the Coldspine |
| `kd` | Keldrow | Village | The only salt in Stenmark, boiled from a warm spring. Half empty |
| `as` | Ashbrook | Village | Burned in the summer of 428 and left in ruins. Nobody lives there. The map tile stays a village with `empty: true`, so no job is sent there (designer, 2026-12-27) |
| `ws` | Wolfscar | Fort | The northern fort facing the Vermilion Weald. Red Wardens |
| `hr` | Harrock | Fort | The middle fort, set back so it can send help to either of the others. Red Wardens |
| `fe` | Fenward | Fort | The southern fort facing the Vermilion Weald. Red Wardens |

**Roads, ruin and hills**

| Tile | Name | Where it is |
|---|---|---|
| `br` | The Barred Road | Just past Carrowmark, on the Vale side. Carrowmark keeps that gate barred |
| `ig` | Iron Gap | The valley passage between Carrowmark and Stenmark (designer, 2026-12-27). It is the pass, not the fort |
| `or` | Orecart Cross | Where the roads from Drossgate, Stainbeck and Ashbrook meet |
| `cc` | The Charcoal Road | From Ashbrook toward the middle |
| `sf` | Silver Fork | Between Stainbeck, Argill and Haverdale |
| `kr` | Keep Road | Between Brandreth and Karr's Keep |
| `hv` | Old Harvest Road | Between Haverdale and Keldrow |
| `un` | The Underspine | Between Keldrow and Ashbrook, along the Coldspine |
| `dr` | Drovers' Way | Between Wetherfell and Keldrow |
| `pr` | The Pike Road | South of Brandreth, toward Hawkrigg |
| `fr` | Furnace Road | Below Kolgarth |
| `mr` | The Muster Road | Between Wolfscar and Harrock |
| `se` | The Spear Road | Between Hawkrigg, Harrock, Thursby and Fenward. A wooded road, beside Thursby's wood (2026-12-27) |
| `cd` | Coldhearth | The ruin at the end of the rough track off Orecart Cross |
| `wn` | The Whin Hills | On the track between the Old Harvest Road and the Pike Road |
| `vwn` | Vermilion Weald North | Inside the forest, past Wolfscar. Boulders under the trees |
| `vw` | Vermilion Weald | The middle of the forest, reached from Harrock or the Spear Road |
| `vws` | Vermilion Weald South | Inside the forest, behind Fenward. Boggy, with drowned trees |

The open tiles have their own map text, with night and storm lines (seven on 2026-12-27, eight more on 2026-12-30, Stainbeck, the four forts, the Muster Road and the three Vermilion Weald tiles on 2027-01-01, awaiting the designer's read). Every other tile still has the tool's stand-in text.

Ashbrook is a village tile with `empty: true`: no jobs, no stable and no gate, and the player can camp there. Letters for Keldrow are left at its Overseer's Hall, like every other village's.

**Pictures (2026-12-27).** The open roads share `Stenmark_Road`, Iron Gap has its own `Iron_Gap`, and the Spear Road uses the forest road. Camps on the open roads use the moor camp. The Whin Hills use the Heather Moors picture and the Barred Road uses the Vale road's. Black Pike has its own `Black_Pike`, for its map tile and for its hub when that is built: the street just inside the gate, with the storehouse steps on the left and the ravine on the right. It shows a small stone bridge over the ravine in the distance, which the designer chose to leave in, so the hub text has to allow for it. Wetherfell, Hawkrigg and Thursby borrow the Stenmark road picture for now. Keldrow borrows it too (2026-12-30). Ashbrook and Coldhearth have their own, `Ashbrook` and `Coldhearth`: Ashbrook looks down the burned lane to the one whole hall, with the roofless manor on the right, and Coldhearth looks across the flooded mine and its ring of empty houses. Drossgate, Wolfscar, Harrock and Fenward each have a day and a night picture of the yard, used for the map tile, the yard and the board (2027-01-01). The towns and villages that are still hidden, and Karr's Keep, have no map picture yet.

**The forts on the map (designer, 2027-01-01).** Drossgate, Wolfscar, Harrock and Fenward are open on the map, with the Muster Road, which is the only open way to Wolfscar. Karr's Keep and Iron Gap stay hidden. Their look on the map was filled in and can still change: Wolfscar is on top of a cliff, Harrock is on a huge rock with a stable yard at the bottom, and Fenward is on wet ground with a ditch around it.

**The Vermilion Weald on the map (designer, 2027-01-01).** Nobody rules it, so the three tiles are in the territory `wilds`, not in Stenmark's. Their weather is still Stenmark's. The dungeon is planned in [VERMILION_WEALD_PLAN.md](VERMILION_WEALD_PLAN.md). All three tiles are open. They share one picture, `Vermilion_Weald` (day and night): huge evergreens with red-brown bark, old claw marks on a trunk, and dead trees standing in a bog in the distance. No village job is sent into them (`ROAD_DUNGEON_FORESTS` in `contracts-data.js`), the same as the Longshade, and no stranger is met there, on the way or at camp (`wild: true` on the tile). Camping there has its own picture, `Camp_Vermilion_Weald` (the night one is the day picture darkened by hand, with a lit fire). Shared travel, camp and horse lines that mention a road, a trap, an oak or a field have their own version there (`te_wild`, set by `travel_events.txt te_place_set`; `_wild` text pools in `bounty-data.js`). The forts' board posts beast hunts on all three tiles (bear, boar, wildcat, giant spider), never outlaws or the dog pack (`bountyLives`). A new event or job that can land on a forest tile needs the same check. **Next (designer):** the Weald becomes a dungeon like the Longshade. It isn't planned yet, so nothing on the three tiles can be entered.

**The forts in the game (designer, 2027-01-01).** Each fort is a yard with two choices, the bounty board and the gate (`forts/drossgate.txt`, `wolfscar.txt`, `harrock.txt`, `fenward.txt`), built like Carrowmark. No captain is met, and there is no inn or market. All four share one board, the `karr` entry of `BOUNTY_REGIONS` in `bounty-data.js`. The quarry hides in the Whin Hills, in Coldhearth, along the Spear Road or (beasts only) in the Vermilion Weald, the outlaws have Stenmark names, and some crimes are Stenmark's own. Taking a bounty needs an Insignia registered with House Karr. **Next (designer, 2027-01-01):** Harrock, Wolfscar and Fenward also get jobs of their own, each for the part of the Vermilion Weald in front of it ([VERMILION_WEALD_PLAN.md](VERMILION_WEALD_PLAN.md)).

**House Karr's emblem (designer, 2027-01-01).** A black iron gauntlet, closed in a fist, on a field of red. It is on the banner inside each fort's gate. The banner in the Muster Hall picture is plain red.

**Settled by the designer on 2026-12-26:**

- **The eastern wall** is Wolfscar, Harrock and Fenward and the ground between them. The Red Wardens hold all three (designer, 2026-12-27).
- **Karr's Keep** stands 12 miles north of Brandreth by road.
- **Who runs a place:** a village has an **Overseer**, a town has a **Steward**, and a fort has a **Captain**. Captains run forts and nothing else. The Baron appoints Overseers and Stewards directly, so they answer to him and not to their neighbors. Overseer is Stenmark's word for a village head. Steward means the same as in the Vale, where Hartwell and Harwick have one: someone the lord appoints to run a town. The designer chose it over "Provost" (2026-12-27), which sounds like a church title. Only Stenmark uses "Overseer" (designer, 2026-12-27): Bran at Alderford's granary is now "Granary Master" and Berek at Redvein's mine is "Taskmaster". Avoid "Reeve", because the game already calls Karr's collectors "tax-reeves".
- **Ashbrook** is in ruins and nobody is rebuilding it (designer, 2026-12-27).
- **Keldrow** makes all of Stenmark's salt for the Baron. The spring is getting weaker, and half the houses are empty.
- **Stainbeck** stands on ground House Gault claims (designer, 2026-12-31).

**Suggested, not approved:**

- The Baron's company store is at Argill.
- The Forge-Elders are at Kolgarth.

## Villages

**Approved by the designer on 2026-12-27 as a first pass; more description can be added later. Not in the game yet.** The profiles were written in two steps: the place, then the community that follows from it.

**Dates.** The game starts in autumn 428 IR and can run for years, so everything here is dated by year. Never write "this summer" or "two years ago" for one of these events in the game's text: use the year, or tie it to something ("the summer Ashbrook burned"). Ages in the profiles are counted from 428. Conditions, such as who is in debt, are as they stand in autumn 428, so a hub needs text for later years.

**True of every village**

- The Baron appoints the Overseer, who collects the dues and settles ordinary quarrels. No Overseer is named yet.
- One fit adult from many households is away at the forts from the autumn muster until the thaw. In winter a village has fewer grown people than its number suggests.
- Every village has a winter-wife. There are no temples, and no shared rest day.
- House counts allow about five people to a house.

### At a glance

| Village | People | Began as | Age | Worst thing that happened | Temper | Wealth | Crime |
|---|---|---|---|---|---|---|---|
| Stainbeck | 600 | A shelter for stranded travelers | 300 years | Raids from the Gault side | Wary of anyone from the west | Modest | Medium |
| Argill | 550 | An imperial convict camp | 400 years | A coal fire under the village | Dry and easygoing | Poor | High |
| Kolgarth | 500 | A dwarven clan's winter home | 900 years | The steel tax closed a third of the forges | Polite and closed | Falling | Very low |
| Kettleby | 500 | Five border hamlets moved into one place | Since 399 | A fever from a bad well | Loud and welcoming | The best off | Medium |
| Haverdale | 450 | An imperial settlement, given to Karr's veterans after the Rising | 250 years | A wet summer that put half of it in debt | Polite and nervous | Fed, but in debt | Low |
| Thursby | 400 | A stone where people swore oaths | Older than the Empire | An attack out of the Weald | Blunt, but turns nobody away | Modest | Very low |
| Hawkrigg | 350 | An imperial beacon | 200 years | Its Overseer was painted red | Kind to travelers, cold to officials | Modest | Low |
| Wetherfell | 300 | Summer huts for shepherds | 150 years | A spring blizzard | Shy and generous | Poor | Very low |
| Keldrow | 150 | A warm salt spring | 200 years | The spring is getting weaker, and half its families were sent to the mines | Worn out | Poor | Low |

### Stainbeck

**Step 1: The place**

- **Origin and age.** About 300 years old. It began as one long house where travelers caught by snow in Iron Gap could wait for the road to clear. The family who owned it charged for the firewood and nothing else. The village grew around it, and it became the village inn. Nobody dug there until a spring flood cut away the bank and showed the ore.
- **Hardships.** House Gault claims the ground it stands on (designer, 2026-12-31), and its patrols have raided the village twice since the Grey Rising. The second time, nine people died defending a row of ore carts that weren't theirs.
- **Specialty.** Iron ore.
- **Size, condition and surroundings.** About 120 houses, close together on both sides of a stream that runs rust-brown. The older houses are stone. The rest are patched timber, stained red to the knee by the mud. The inn, which is the old long house, still stands in the middle. Carts come through all day, and few of their drivers stay.

**Step 2: The community**

- **People.** Mostly human, with about one in five a dwarf. Families are large, and several generations share a house.
- **Disposition.** Wary, above all of anyone who comes in by the west road.
- **Leadership and law.** Thirty of the Baron's soldiers and a sergeant live in a stone barracks beside the mine road (designer, 2026-12-31). After the second raid the Baron had a ditch, a low stone wall and a watch platform built on the west side, where the raiders came from. The wall covers the mine and the ore wagons, and the last row of houses is outside it. Nine people had died defending the Baron's ore, and he built a wall around the ore. That's why the village resents it.
- **Wealth and crime.** Modest. There's some smuggling through the hills, and now and then a fight between miners and soldiers.

**For the hub:** the brown stream, the inn in the old long house, and a wall that stops before the last row of houses. The full plan is in [STAINBECK_PLAN.md](STAINBECK_PLAN.md).

### Argill

**Step 1: The place**

- **Origin and age.** About 400 years old. The Empire sent convicts here to dig silver, from every province it had. When a sentence ended there was no way home, so people stayed.
- **Hardships.** Around 388 the coal under the east end caught fire, and it has burned ever since. A row of houses was given up when the cellars got too hot to stand in. Snow never settles on that street.
- **Specialty.** Silver and coal.
- **Size, condition and surroundings.** About 110 houses in straight rows, laid out as a camp. Most are the old barracks, cut up into homes. The ground is grey and bare, and thin smoke comes up through cracks at the east end. Karr's Keep is seven miles away, so officials come often.

**Step 2: The community**

- **People.** The most mixed village in Stenmark. Humans, half-orcs, dwarves, tieflings and halflings have married each other for four hundred years.
- **Disposition.** Dry and easygoing. Everyone's family came here in chains, so nobody thinks they're better than you. It's rude to ask what someone's ancestor did, and ruder to guess.
- **Leadership and law.** The strictest in the barony. Guards search everyone who leaves the mine, and the Overseer has more of them than any other village.
- **Wealth and crime.** Poor, because the silver leaves the day it's weighed. Silver goes missing all the same, and anyone caught with it is painted red.

**For the hub:** the warm street where people dry their washing in winter, the barrack rows, and the guarded mine gate.

### Kolgarth

**Step 1: The place**

- **Origin and age.** About 900 years old, the oldest village in Stenmark that anyone can put a number on. A dwarven clan wintered their goats here and lived in the mountain the rest of the year. Over time more of them stayed down, until the mountain halls were left to the furnaces.
- **Hardships.** The steel tax. Eleven of its thirty forges have gone cold since 418, and those families have left for the south.
- **Specialty.** Steel, and a little ale.
- **Size, condition and surroundings.** About 90 stone houses, built half into the slope with turf on the roofs. They're better made than anything in Brandreth. The cold forges are kept swept and locked, as if the owners were due back. Few outsiders come this far except ore carters.

**Step 2: The community**

- **People.** About three in four are dwarves. The humans here mostly married in or came to carry and haul.
- **Disposition.** Polite and closed. A stranger is given ale and a seat, and told very little. Nobody talks business until you've finished the cup.
- **Leadership and law.** The Baron's Overseer is a human who collects the steel tax and is told, very courteously, that everything is fine. The dwarves settle their quarrels among themselves.
- **Wealth and crime.** Comfortable once, and falling. There's almost no crime, because everyone would know by supper.

**For the hub:** the turf roofs with goats on them, the locked forges, and the noise of the ones still working.

**Depends on:** whether the Forge-Elders sit here, which is still only a suggestion in `STENMARK_PLAN.md`. If they do, they are the real authority.

### Haverdale

**Step 1: The place**

- **Origin and age.** About 250 years old. When House Karr was still a vassal, the Empire took the best farmland in Stenmark and settled its own retired soldiers on it, partly to keep an eye on the Karrs. They laid it out like a camp, with same-sized fields and lanes that meet at square corners. After the Grey Rising, House Karr drove those families out and gave their farms to the people who had fought for it.
- **Hardships.** In the summer of 426 it rained for seven weeks and the oats rotted where they stood. The dues didn't change. About half the village has owed the Baron ever since, and some of them are the same people who were given their farms for winning his house its freedom.
- **Specialty.** A little grain and root vegetables. It's the only farm village in Stenmark.
- **Size, condition and surroundings.** About 90 houses along four straight lanes, whitewashed and well kept. It sits in the greenest ground in the barony, with four roads leading in. Travelers pass through every day.

**Step 2: The community**

- **People.** Human and halfling, about half and half. Most families came with the land grants, and the spear someone carried in the Rising still hangs over the door.
- **Disposition.** Polite and nervous. A stranger who admires the fields is taken for someone counting them for the Baron.
- **Leadership and law.** The Overseer lives on the main lane and knows every household's debt. People are careful what they say near that door.
- **Wealth and crime.** Nobody goes hungry, and half of them owe. The only common crime is a sack or two hidden under a floor.

**For the hub:** the four square lanes, the whitewash, and a spear over nearly every door.

### Kettleby

**Step 1: The place**

- **Origin and age.** Settled in 399, on the site of a much older farm that gave it its name. When the eastern forts went up after the Grey Rising, Karr's soldiers cleared five hamlets off the border and settled all of them here.
- **Hardships.** In the winter of 420 one of the wells went bad and a fever killed forty people, most of them children. Every well now has a lid and a lock.
- **Specialty.** Ironware: pots, nails and hinges.
- **Size, condition and surroundings.** About 100 timber houses in five clusters, each around its own small green, with the workshops in the middle. Everything is about the same age and starting to sag. Harrock is six miles away, so soldiers come in on their free days.

**Step 2: The community**

- **People.** Mostly human, with some half-orcs from the border. Anyone over forty will tell you which of the five hamlets they come from, and so will their grandchildren.
- **Disposition.** The most welcoming village in Stenmark, and the loudest. The five greens argue about everything, and a stranger is a chance to win someone over.
- **Leadership and law.** The Overseer spends more time settling feuds between the greens than collecting dues. Each green picks one person to speak for it, which the Baron allows because it saves trouble.
- **Wealth and crime.** The best off of the ten. The crime is mostly brawling, with some cheating of soldiers at dice.

**For the hub:** the five greens, the locked wells, and hammering from every side.

### Hawkrigg

**Step 1: The place**

- **Origin and age.** About 200 years old. The Empire built a beacon on the ridge and paid six families to keep it ready. It was lit once, by mistake.
- **Hardships.** Its last Overseer reported fewer grown people than there were, for six years, so that fewer were sent to the forts. In 426 someone counted. The Overseer was painted red, and the village had to make up all six years at once.
- **Specialty.** Stone. The quarry is cut into the sheltered side of the ridge. It opened when the Empire needed stone for its roads and the beacon, and it grew after the Grey Rising, when House Karr built the halls and the forts from it. The furnaces take the broken pieces.
- **Size, condition and surroundings.** About 70 low stone houses strung along the ridge above the quarry, with their backs to the wind and hardly a window on that side. The beacon tower has lost its top. You can see Black Pike and Harrock on a clear day. Four roads meet nearby, so it gets steady traffic.

**Step 2: The community**

- **People.** Nearly all human, and nearly all descended from the six families. There are few people in their twenties, because the forts have them.
- **Disposition.** Kind to travelers and cold to officials. If you wear the Baron's colors, the room goes quiet.
- **Leadership and law.** The new Overseer was sent from Brandreth and doesn't have a friend here. The village obeys, slowly.
- **Wealth and crime.** Modest, and still paying. There's little crime. People do lie to the Overseer, and nobody here counts that as one.

**For the hub:** the broken tower, the wind, the quarry below the houses, and the blank backs of the houses.

### Thursby

**Step 1: The place**

- **Origin and age.** Older than the Empire, and nobody knows by how much. People came to swear oaths at a tall stone sacred to Haldr One-Hand, and some stayed to feed and house the rest. The Empire built a temple to the Sun-Father over it. After the Grey Rising the village pulled the temple down, and found the stone still standing inside.
- **Hardships.** One night in the winter of 424, something came out of the Weald and took the eastern side of the village. Twenty houses were lost. The new wall was built closer in, and the empty plots are still outside it.
- **Specialty.** Timber, with a few hides, furs and pork.
- **Size, condition and surroundings.** About 75 log houses packed inside a timber wall, with temple stone in its footings. A small wood lies to the north and the Weald is close to the east. Soldiers pass on the way to Fenward. Few others do.

**Step 2: The community**

- **People.** Human and half-orc. The border has moved back and forth for generations, and families are mixed.
- **Disposition.** Blunt, but they turn nobody away. The gate shuts at dusk, and anyone outside it is let in first and questioned afterwards.
- **Leadership and law.** The Overseer is an old soldier. Everyone over fourteen takes a turn on the wall, and missing one is the worst thing you can do here.
- **Wealth and crime.** Modest. There's almost no crime, since everyone has stood watch with everyone else.

**For the hub:** the oath stone, the wall, and the empty plots beyond it.

**Settled by the designer:** the idea that many soldiers' families live here was dropped. Nobody knows what came out of the Weald in 424, and the game says no more than that.

### Wetherfell

**Step 1: The place**

- **Origin and age.** About 150 years old. Shepherds from Black Pike built summer huts up here and went home in autumn. One year the snow came early and they had to stay. It went well enough that some of them never moved back.
- **Hardships.** In the spring of 419 a blizzard came, with the lambs already out. Eleven shepherds died looking for them, and two sheep in three were lost. The village borrowed to buy new ones and is still paying.
- **Specialty.** Wool, with a little cheese, butter and animal fat.
- **Size, condition and surroundings.** About 60 houses, scattered over a mile of hillside with low walls between them. Many are the old huts with a room or two added on. The Coldspine rises straight behind. Only drovers and wool buyers come.

**Step 2: The community**

- **People.** Human and halfling. People live far apart, and some see their neighbors only once a week.
- **Disposition.** Shy and generous. No one is ever refused a bowl and a place by the fire, and the host may not say ten words all evening.
- **Leadership and law.** The Overseer has a flock like everyone else, and walks the hill once a month to hear complaints. There are no guards.
- **Wealth and crime.** Poor. There's almost no crime. A stolen sheep would be recognized.

**For the hub:** the scattered huts, the low walls, and ropes strung between houses for finding your way in snow.

### Keldrow

*(Rewritten 2026-12-31. The designer dropped the healing spring and the runaways, and chose salt. The full version is in `KELDROW_PLAN.md`.)*

**Step 1: The place**

- **Origin and age.** About 200 years old. People settled here to boil salt out of a warm spring that never freezes. The water runs over salt buried inside the mountain before it comes up.
- **Hardships.** Fresh water has been leaking into the spring for years, so it takes more peat to make less salt. The village owes the Baron eighty sacks a month, the same as when the spring was strong. The families who fell furthest behind were conscripted and sent to the mine at Stainbeck.
- **Specialty.** Salt, the only salt made in Stenmark, and a little honey. It has a small market.
- **Size, condition and surroundings.** About 60 houses, with 30 lived in. The rest have lost their shutters and doors to other people's repairs. The country around it is empty moor, where the peat is dug. Its nearest neighbor was Ashbrook, which salted its meat here until it was burned in 428.

**Step 2: The community**

- **People.** About 150, where there were 300. Mostly human.
- **Disposition.** Worn out, and good to each other.
- **Leadership and law.** The Baron owns the spring, the pans and the salt. Overseer Ivar Dahl runs it for him. He was born here and used to work the pans himself. The salt is locked in his hall. Eight soldiers and a sergeant guard it, and they do nothing else for the village.
- **Wealth and crime.** The salt is worth a lot, and the village is poor. The forts get theirs first, and the Baron sells the rest. People can only sell what they make over the eighty sacks. Selling salt without the Overseer's stamp on the sack is stealing from the Baron.

**For the hub:** the steaming spring, the salt house, the doorless houses, and the beehives.

## Towns

**Approved by the designer on 2026-12-27. Not in the game yet.** Same two steps as the villages, and the same rule about dates.

**True of both towns**

- The Baron appoints the Steward, who collects the dues and settles ordinary quarrels. No Steward is named yet.
- A town has more than one winter-wife. There are no temples, and shops close on different days.

| Town | People | Began as | Age | Worst thing that happened | Temper | Wealth | Crime |
|---|---|---|---|---|---|---|---|
| Brandreth | 2,200 | A furnace at a stream crossing | 600 years | A fire that took a third of the town | Busy and blunt | The richest and the poorest in Stenmark | High |
| Black Pike | 1,300 | A toll on the south road | 500 years | People starved beside a full storehouse | Friendly, and nosy | Modest | Medium, most of it smuggling |

### Brandreth

**Step 1: The place**

- **Origin and age.** About 600 years old. The first furnace was built where the ore road crossed the stream, because it needed the water. A few families kept it burning day and night, and carters who had to wait for their iron began to trade with each other. That became the market. A brandreth is the three-legged iron stand that holds a pot over a fire, and it was the first thing the furnace families learned to sell.
- **Hardships.** One dry night in 411 the wind carried sparks from a furnace onto the thatch. A third of the town burned and fifty-two people died. Thatch has been against the law ever since.
- **Specialty.** Iron bars, smelted from Stainbeck's ore. It also has the biggest market in Stenmark.
- **Size, condition and surroundings.** About 440 houses around a wide market square where the barony's main roads meet. The part that burned was rebuilt in blocks of slag, the glassy black waste from the furnaces, so half the town is black and shines when it rains. The rest is older grey stone. The furnaces stand along the stream on the west side and never all go out. Smoke hangs over the town on still days, and snow is grey by noon. The stream runs dirty below the furnaces, so people carry their water from above them.

**Step 2: The community**

- **People.** Mostly human, with a good number of dwarves and half-orcs. About a third were born somewhere else in Stenmark and came for the furnace wages. They still say which village they're from.
- **Disposition.** Busy and blunt. Strangers are ordinary here, and nobody will stop work to look at one. People talk loudly, because half of them are a little deaf from the hammers.
- **Leadership and law.** The Steward lives on the square and has about sixty guards. The dues from every village are brought here in autumn, counted in the square, and sent on to the forts. For those weeks the town is packed, prices double, and the guards are everywhere.
- **Wealth and crime.** The Baron lends the furnaces to seven families, who live well on the upwind side. The people who feed the furnaces rent single rooms on the other side. There's pickpocketing in the market, short weights, and a fight most paydays.

**For the hub:** the black glassy houses, the glow of the furnaces at night, and the market square with a road leading off each side.

### Black Pike

The hub, its shops and its people are drafted in [BLACK_PIKE_PLAN.md](BLACK_PIKE_PLAN.md) (2026-12-27, not approved yet).

**Step 1: The place**

- **Origin and age.** About 500 years old. A pike is an old word for a sharp peak, and a black one stands right over the town. The road squeezes between its foot and a ravine, so someone strung a rope across and charged people to pass. The Empire replaced the rope with a stone wall and a gate. In 398 the garrison hadn't been paid for months, and it handed the gate to House Karr's men for a cartload of bread.
- **Hardships.** In the winter of 413 snow closed the road from Stonewatch for nine weeks. The storehouse behind the gate was full, but that food was meant for the forts, and the Steward wouldn't open it without the Baron's word. Sixty-one people had died by the time a rider got through with an answer. The answer was yes.
- **Specialty.** The gate itself. Nearly all of the food that comes up from the south passes through it. The town also tans hides and makes a little ironware.
- **Size, condition and surroundings.** About 260 houses, packed between the peak and the ravine because there's nowhere else to put them. They're tall and narrow, in dark stone, with steps instead of side streets. The gate is at the south end, and the storehouse beside it is the biggest building in town. The peak blocks the sun for most of a winter day, so lamps are lit early. The tanneries are at the edge of the ravine, and you can smell them from the gate.

**Step 2: The community**

- **People.** Human and halfling for the most part. There are always carters and drovers staying a night or two, some of them from the Valen Reach.
- **Disposition.** Friendly, and nosy about it. News from the south gets here first, and people will buy you a drink to hear it.
- **Leadership and law.** The Steward runs the town and the gate both, with a sergeant and forty guards. Going in, you pay a toll and your cart is looked over. Going out, you're searched properly and asked for your pass, because the guards are looking for runaways.
- **Wealth and crime.** Modest. Inns, stables and wheelwrights do well, and few people are rich or starving. The crime is smuggling: untaxed steel going south, and now and then a person under the load. Some guards can be paid not to look.
- **What people still do.** On the first night of heavy snow, every household leaves a loaf on the storehouse steps. The guards have been told to clear them away. They wait until morning to do it.

**For the hub:** the black peak over the roofs, the line of carts at the gate, and the storehouse steps.

## Muster Halls and Overseer's Halls

**Approved by the designer on 2026-12-27, and split in two on 2026-12-28.** The two towns, Black Pike and Brandreth, each have a **Muster Hall**, run by a Steward. Every village has an **Overseer's Hall**. The same two names are used everywhere, so it still reads as one lord's system and not a set of free places.

- **On a button or a heading, the hall carries its place's name:** "Black Pike Muster Hall" (designer, 2026-12-27). In a village it's always "The Overseer's Hall".
- **One plan for each kind.** House Karr built them all after the Grey Rising. A Muster Hall is a stone hall under a slate roof, with a wide door facing the road, a public counter across it, and an office at the back. An Overseer's Hall is one stone room under a slate roof, with a fireplace, a table and an iron-bound chest for the dues. Somebody who has been in one can find their way around any of them.
- **What it's for.** The autumn muster is called here, and the dues are handed in here. It's a town hall, where official business is done: dues, road tolls, houses and fields, and contract work. In a village, the muster is called outside, in front of the door. The Steward has an office at the back of a Muster Hall, and an Overseer works at the table. A black board lists everyone away at the forts this year. It's painted fresh every autumn, and a name comes off the same day that person dies (designer, 2026-12-27: the hall must not feel like a memorial).
- **The notice board** is beside the door, under the eaves. It holds the job postings, the bounties, and the rewards for runaways and deserters.
- **Insignias** are bought and ranked up only in the two towns. A village has the board and no counter, and sends people to Black Pike or Brandreth.
- **Who's there.** A Muster Hall has a Steward, counter staff and guards. An Overseer's Hall has the Overseer, for some of the day.
- **What it isn't.** Nobody goes there for company. People meet at a well, a forge or an inn, and go to the hall when they have to.

**Where a village differs**

- **Ashbrook:** the hall is the only building the riders didn't burn. It's locked, and nothing is posted on its board.
- **Keldrow:** the hall is also where the Baron's salt is stored, so there's always a soldier on the door. It's open from morning to dusk, and the soldier lets people in to read the board while the Overseer is out in the morning. It's padlocked at night.
- **Stainbeck:** the hall stands next to the inn. The soldiers have their own barracks, and they answer to the captain at Drossgate and not to the Overseer.
- **Kettleby:** the five hamlets each hold their own meetings on their own greens, and the hall is only for the Overseer's business.

### Insignia ranks

**Approved by the designer on 2026-12-27.**

| Rank | Jobs | What else it takes | What it means in Stenmark |
|---|---|---|---|
| **Hired** | 0 | Register at the Muster Hall counter in Brandreth or Black Pike | You work for coin. You owe the Baron no dues, and nobody can call you to the forts |
| **Tested** | 15 | Nothing | You finish what you take. A Steward will see you without the long wait |
| **Trusted** | 35 | A Steward or a fort Captain signs your Insignia | Someone the Baron appointed has put their own name behind you. The gate guards stop searching you on the way out |
| **Ironmarked** | 60 | The Baron grants it himself, at Karr's Keep | His own mark. Any hall or fort in Stenmark will act on your word |

- **Registering comes first.** No Stenmark job can be taken without it, as with House Gault. A village hall has a board but no counter, so it sends you to one of the two towns.
- **A Steward or Captain only signs after real work** for a town, village or fort. Board jobs alone don't earn it.
- **Ironmarked isn't an oath.** It doesn't make the player Karr's man, and it doesn't block work for House Gault or the Scales.
- **The job counts** are lower than House Gault's (20, 40, 65) and the Scales' (25, 50, 80), because Stenmark is smaller and short of people.

**Built on 2026-12-27, and out of sight:** House Karr is the third authority in `inventory-data.js` (`karr`), with its variables in `startup_parts/23`, and the territory's jobs count toward it. No scene registers the player or sets `hall_karr_trusted` or `hall_karr_ironmarked` yet.

**Still to build, with the halls:** the counters in Brandreth and Black Pike, the clerk who reads out the next rank, the Steward's or Captain's signature, the Baron's grant, and what each rank gets you.

## Job boards

**Built 2026-12-28 for all of Stenmark.** The rules go by the territory (`karr`), so a town or village that is opened or built later gets them with no extra work. They are in one block at the top of `web/mygame/contracts-data.js` ("STENMARK'S RULES").

| Job | In Stenmark |
| --- | --- |
| Letters | None to or from the Western Vale. About three in four stay in Stenmark, and the rest go to the Reach. They are left at the Muster Hall, the Overseer's Hall or a fort's gate |
| Road work | Feral dogs and road-cutters on the roads, wolves in the woods and hills. No boar and no snakes. The road text is slag, walls, snow poles, heather and peat |
| Supply orders (towns) | No olives and no grapes. Delivered to the town's storehouse |
| Lost animals (villages) | A ram, a ewe, a pack-pony or a satchel. The predator is always a wolf |
| Vermin | Always rats. Towns: an alehouse cellar, a storehouse, a townhouse, a cooper's workshop. Villages: a stone byre, a fleece shed, a cottage cellar, a yard storehouse |
| Music | Only at a town's inn. No galas, private suppers or weddings, and nothing in villages |
| Serving legal papers | None, until Stenmark's own version is written |

Every posting names its patron and the Steward's or the Overseer's stamp. People have Stenmark names, and the mix of peoples follows each place's People line (`RACE_WEIGHTS` in `names-data.js`, settings starting `karr_`).

**A new town or village still needs two things of its own:** the way back from the board (`cr_back` in `hall_courier.txt`), and for a town its inn's name (`INNS` in `hall_perform.txt`, or the posting says "the town inn").

## Drossgate, Coldhearth and Ashbrook

**Drossgate and Coldhearth were approved by the designer on 2026-12-27. Both are on the map, and Drossgate can be entered (2027-01-01).** Short profiles, because one is a fort and nobody lives in the other two.

### Drossgate

- **Origin and age.** Built in 399, the year after House Karr won its independence and needed a wall against House Gault. There wasn't time to cut stone, so carts brought furnace waste from all over Stenmark and tipped it across the valley. Dross is that waste. The stone wall was built on top of the bank later.
- **Hardships.** The bank still shifts. In the spring thaw of 421 a length of wall slid down it and took eight soldiers with it. The repair is a different color.
- **Purpose.** Defense against House Gault's skirmishes and raids, and nothing else (designer, 2026-12-27). See "The Iron Gap treaty" below.
- **Size, condition and surroundings.** A gate, a long wall and three towers on a black bank, with bare rock on both sides. Nothing grows on the bank. The wind comes straight up the pass.
- **People.** About 120 soldiers and a few smiths, cooks and grooms. No families live there.
- **Disposition.** Bored and suspicious. Only the Scales' convoys come through, so anyone else gets questioned for a long time.
- **Leadership and law.** A captain, who isn't named yet. These are the Baron's own soldiers, not Red Wardens.
- **Wealth and crime.** Paid in silver, with nowhere to spend it, so there's a lot of gambling.

**For the hub:** the black bank, the patched wall, and the wind.

**The Iron Gap treaty (designer, 2026-12-27).** The Gilded Scales have a trade treaty with Karr for sole use of Iron Gap. Only their wagons are allowed through, from either side.

### Coldhearth

- **Origin and age.** An iron-mining village, about 200 years old when it was given up. It had another name once, and older people in Stainbeck still know it.
- **What happened.** The ore ran thin for years and then stopped. Families left a few at a time. The last four went together in 387. It's the custom in Stenmark to put out the fire and sweep the hearth when you leave a house for good, and they went around and did it for every house in the village. That's where the name comes from.
- **Size, condition and surroundings.** About forty stone houses around a flooded mine mouth, at the end of a rough track. Most of the roofs are gone. The hearths are still swept clean under the fallen slates.
- **People now.** Nobody lives there. Charcoal burners sometimes work the wood nearby and don't stay after dark.

**For the place:** the swept hearths, the flooded mine, and the quiet.

### Ashbrook

**In ruins, by the designer's ruling on 2026-12-27.** The details below fill that in and can still change.

- **Origin and age.** About 350 years old. It was a landowner's estate, with tenant farms around a manor. The last of that family lost their patent around 408, and the Baron held the land after that. About 400 people lived there.
- **What happened.** In the summer of 428 the Baron's riders burned it over an unpaid grain tax, with the shared granary and the salting cellars. (In the lorebook.) The crop in the fields went with it.
- **Why it's still in ruins.** The Baron has forbidden anyone to rebuild it. Three roads meet there, and he wants the other villages to walk past it.
- **The people.** Some died in the fire. Most of the rest were conscripted for the unpaid tax and split up among the other villages. A few got away south.
- **Size, condition and surroundings.** About 80 houses, burned down to stone walls and chimneys. The manor has no roof. The Overseer's Hall stands untouched in the middle of it.

**For the place:** rows of chimneys, black fields, and one whole building with a locked door.

## Trade

**Settled by the designer on 2026-12-27. Only Black Pike's market is in the game** (its people, its leather and ironware, and what its trades use), with ironware added on 2026-12-28. The other places, the other three new goods and the barred gate are not. Stenmark has a strong focus on metals, with little local food. The trades, the four new goods and the extra cost at the barred gate are settled. Prices, weights and headcounts are the trial's numbers, and can be tuned when it is built.

**The chain:** Stainbeck digs iron ore. Brandreth smelts it into bars. Kettleby turns bars into ironware, and Kolgarth turns bars and Argill's coal into steel. Building stone comes from Hawkrigg's quarry, and the furnaces and forts use most of it. Keldrow boils salt, for the forts first and then for the Baron to sell (designer, 2026-12-31). Food, oil, wine, cloth and pottery come in from outside, and so does the rest of the salt.

| Place | People | Sells | Needs most |
|---|---|---|---|
| Brandreth | 2,200 | **Iron bars** | Ore, coal, food |
| Black Pike | 1,300 | A little leather and ironware | Hides, food for the road north |
| Stainbeck | 600 | **Iron ore** | Food, salt |
| Argill | 550 | **Silver**, **coal** | Food, oil, wine |
| Kolgarth | 500 | **Steel**, a little ale | Iron bars, coal, food |
| Kettleby | 500 | **Ironware** (pots, nails, hinges) | Iron bars, food |
| Haverdale | 450 | A little grain and root vegetables, the only farm village | Oil, cloth, meat |
| Thursby | 400 | **Timber**, a few hides, furs and pork, and a little charcoal | Oil, cloth, grain |
| Hawkrigg | 350 | **Limestone**, for building and for the furnaces | Food, cloth |
| Wetherfell | 300 | **Wool**, a little cheese, butter and animal fat | Oil, cloth, grain |
| Keldrow | 150 | **Salt**, a little honey | Food, cloth |

Bold is a major maker. The five forts have no market but use food, ale, steel, leather and timber. That is about 8,200 people with the forts.

**New goods (four, each needs an icon):**

| Good | Price | Weight | Made from |
|---|---|---|---|
| Steel | 20c | 2.5 lb | Iron bars, coal |
| Ironware (**in the game**) | 12c | 4 lb | Iron bars |
| Silver | 25c | 0.5 lb | |
| Coal | 3c | 5 lb | |

**Ironware, built 2026-12-28.** Alderford makes most of it, and Black Pike and Port Valen make a little. Kettleby joins as a main maker when it is built. The trade trial was rerun on the live markets with and without it:

- It costs about 9c in Alderford, Black Pike and Port Valen, 10c to 14c in most other markets, and up to 17c in the far lake villages (Caldby, Oatcroft, Reedmere).
- No other good's price moved by 1%, and the twelve best trade routes stayed the same.
- It adds up to 0.18c a mile, on the long runs to the lake villages. The best of those makes 1.33c a mile, against 2.17c for the best route in the game.

**When to add the other three:** coal and silver with Argill, steel with Kolgarth (after Brandreth and Argill). Silver stays Argill's own: the Vale has no ore, so the Millstow smugglers now carry Dunmow linen instead of silver ore.

**The barred gate.** Without an extra cost, Stenmark's iron floods the Vale. The trial counted the Carrowmark gate as 40 extra miles for freight — what the Scales charge for being the only carrier through Iron Gap. It keeps iron bars dear in Dunmow. `tools/freight_routes.js` has no setting for this yet, so it would need a small addition.

**The full setup** (who makes, needs and buys what, by season, and each market's purse) is saved in `stenmark_trade_trial.json`.

**Trial results** (a copy of the simulator, a 150 lb load, average of four seasons):

| Round trip | Miles each way | Profit a mile |
|---|---|---|
| Hartwell and Stainbeck | 40 | 2.94c |
| Stainbeck and Dunmow, iron out and food back | 53 | 2.89c |
| Barleycross and Black Pike | 23 | 2.63c |
| Brandreth and Port Valen | 66 | 1.37c |
| *For comparison: Brinewick and Port Valen* | 14 | 2.93c |

- Metal pays going west to the Vale. It hardly pays going south, because Alderford already makes cheap iron from Redvein's ore.
- The two best routes use the Carrowmark gate, which is barred to everyone but the Scales' convoys. The player can't take a wagon through without working for the Scales.
- No market could be bought from and sold back to at a profit.
- Rerun on 2026-12-27 with Ashbrook empty and Thursby making a little charcoal. Charcoal gets dearer across Stenmark, and the routes barely move.
- Rerun again on 2026-12-27 with Hawkrigg as a major limestone quarry. Limestone gets about 8% cheaper across Stenmark. No other good moved by 5% or more, and no route above changed. It's heavy and cheap, so it isn't worth hauling far.
- **Built on 2026-12-28.** The live game was measured before and after Hawkrigg opened. A block of limestone costs 2.0c in Hawkrigg and 2.1c in Black Pike, down from 2.5c. Dennholt's went up from 2.0c to 2.3c. Food moved by a tenth of a copper in a few markets. The best route is still Barleycross and Timbermouth at 2.17c a mile, and limestone never adds more than 0.07c a mile to a route.
- **Thursby built on 2026-12-29.** A load of timber costs 5.4c in Thursby. It costs 5.6c in Black Pike (down from 6.4c), and 5.8c in Wetherfell and Hawkrigg (down from 6.6c). Pork, raw hide, furs and charcoal are about 5% cheaper in those three. No market outside Stenmark moved by more than 3%.
- **Keldrow built on 2026-12-31.** A sack of salt costs 5.0c there, 6.9c in Wetherfell (down from 7.5c) and 7.1c in Hawkrigg (down from 7.5c). It got about 8% cheaper in the villages around Hartwell and Harwick, and 6% to 11% dearer in Barolo, Langston, Alderford and Redvein, because Brinewick now sells some of its salt elsewhere. No route from Keldrow pays more than 0.6c a mile, and the best route is still Barleycross and Timbermouth.
- The numbers behind the trial are a first guess. The full `check_market_loops.js` has to pass when it is built.

## Streams and woods

**Settled by the designer and drawn on the map on 2026-12-27.** They are ordinary drawn water and tree stamps, so the Overworld tool can change them. Like the mountains there, they show on the player's map even while Stenmark's places are hidden. First sketch: `stenmark_streams_and_woods_sketch.png`.

- **Forge stream:** from the northern mountains past Kolgarth and Kettleby, then by Harrock into the bog. It drives the hammers and bellows.
- **Silver stream:** from the mountains between Stainbeck and Argill, past Haverdale and Brandreth, joining the forge stream below Harrock. It washes the ore.
- **Thursby's wood:** a small forest between Thursby, Fenward and the Spear Road, the last sound timber before the bog.
- **Ashbrook's wood:** a smaller one between Ashbrook and Coldhearth, partly cut down for charcoal before the village burned.

## Ranks

| Rank | Holds | Answers to | How they get it |
|---|---|---|---|
| **Baron** | All of Stenmark | Nobody | Birth |
| **Steward** | One town | The Baron | Appointed by the Baron |
| **Overseer** | One village | The Baron | Appointed by the Baron |
| **Captain** | One fort and its soldiers | The Baron | Appointed, usually up through the ranks |
| **Lord or Lady** (old patent families, only a few left) | Their own estate | The Baron | Birth |
| **Lieutenant** | Second-in-command of a fort | Their captain | Chosen by the captain |
| **Sergeant** | A captain's soldiers | Their captain | Chosen by the captain |
| **Corporal** | A patrol or a work crew | Their lieutenant | Chosen by the lieutenant |
| **Tax collector** | Nothing | The Baron, not the Overseer | Appointed by the Baron |
| **Soldier** (the riders and guards) | Nothing | Their sergeant | Enlists, paid in silver |
| **Free household** | A lent house, and a field, a place in a mine, or a workshop | Their Overseer or Steward | Birth, or by clearing a debt |
| **Red Warden** | Nothing | Their captain | Enlists (a regular), or is sentenced (a penal company) |
| **Conscripted** | A house to live in, but no say over their work | Their Overseer or Steward | Debt |

- **Captains are soldiers.** They have no say over a village or a town. Women and men both serve and both command.
- **Overseers and Stewards collect for the Baron.** Their job is to have the dues ready. An Overseer's child inherits nothing.
- **The old families** owe the Baron the dues of whoever lives on their estate. He can't simply dismiss them, so he waits for a missed duty or a scandal and has the court void the patent. Then he appoints someone in their place.
- **Tax collectors report past the Overseer.** An Overseer has to live beside these people and needs them fit in spring. A collector wants the full amount today. Overseers can't hide a bad harvest, though some try.
- **The Forge-Elders stand outside the ladder.** They rule their own craft and supply no soldiers. They pay the steel tax instead.

## Duties

**What each side owes**

| Who | Owes upward | Is owed in return |
|---|---|---|
| **Baron** | Nothing | |
| **Steward or Overseer** | The full dues of their town or village, and word of every runaway | The post, and a share of the dues |
| **Captain** | A fort that holds, open roads around it, and every runaway caught there sent back | Soldiers, food, and silver to pay them |
| **Lord or Lady** | The dues of their estate | Their estate, as long as the patent stands |
| **Free household** | One of the three dues below, every year | The use of the land, defense, and food from the Baron's store in winter |

**The three dues.** A household owes one each year. The village usually decides which: a mining village owes ore, and a farming village owes grain.

1. **A soldier:** one fit adult, sixteen or older, who serves in a fort from the autumn muster until the thaw. This is ordinary service, and separate from the Red Wardens.
2. **Ore:** a set weight from the mine.
3. **Grain:** a set number of sacks.

**The amount is fixed, whatever the year was like.** A wet summer or a flooded mine changes nothing. This is where most of the debt comes from, and it is what happened to Tove Moberg.

**The winter store is real.** A household that has paid gets fed when the snow closes the roads. One that hasn't gets nothing, or gets it as more debt.

**Justice.** An Overseer or Steward settles ordinary quarrels. A captain can hang a deserter. Theft and murder can be punished by sending someone to the Red Wardens. Land, patents and debts go to the Baron's court at Karr's Keep.

## Debt

The word for a household in debt service is **conscripted**: the Baron takes its labor until the debt is paid. Someone sent to the Red Wardens is **painted red**. Don't use "bonded" (a Gilded Scales insignia rank) or "tallied" (a flagged word in `tools/lint_vocab_overuse.js`).

**How old it is.** Debt that passes from parent to child is an old Karr custom in the mines, from before independence in 398. Ilyra Fen ran from one around 400. The fixed yearly dues and the Red Wardens came later.

1. **It starts with a shortfall.** Whatever is missing from the dues is written down as owed. Miners also owe for food, tools and lamp oil from the company store.
2. **It belongs to the household, not the person.** When a parent dies, the debt stays with whoever is left.
3. **Once it passes a full year's dues, the household is conscripted.** Everyone in it works where they're sent, children included, and the wages go against the debt.
4. **The conscripted can't leave** their town or village without a pass from its head. Nobody can sell them. But the Baron holds every debt, and he can move a conscripted family wherever he needs hands, as he did with the survivors of Ashbrook.
5. **Running makes it worse for whoever stays.** The debt stays with the relatives left behind, and a reward is posted. Runaways who are caught go back to work with the reward added to what they owe. Deserters hang.

## The Red Wardens

**The designer's idea and name, 2026-12-27.** The Red Wardens are the battalion that holds Harrock, Fenward and Wolfscar. They fight all year: against Skell's assaults, and against whatever monsters, beasts and fey come out of the Vermilion Weald. The three forts stand along the edge of that wood, and its trees have reddish-brown bark. That is where the name comes from.

**The two halves**

| | Regulars | Penal companies |
|---|---|---|
| Who | Volunteers | People in debt, thieves, murderers, and Karr's political enemies |
| What they are | Trained, professional and proud | Whoever was sent |
| What they do | Hold the forts | Go in first, as the first line and as shock troops |
| Pay | Silver | Food, clothes and a bunk |
| Losses | Steady | Very high |

**What people say**

- **"Don the red":** to volunteer. Said with respect.
- **"Take up the red":** to serve, however you got there.
- **"Painted red":** sentenced to it. This is the one people fear.

**A sentence is also a political weapon.** When Karr wants a rival gone without an execution, he has them painted red.

**The officers (approved by the designer, 2027-01-01).** Each fort has a captain, a lieutenant who is second-in-command, a sergeant who runs the penal company, and a corporal who runs the patrols or the work crews. None of them is in the game yet. Which of them gives which job is in [VERMILION_WEALD_PLAN.md](VERMILION_WEALD_PLAN.md).

| Fort | Rank | Name | Who they are |
|---|---|---|---|
| Harrock | Captain | **Solveig Lunde** | Human woman, early fifties. Tall and thin, with a long iron-grey braid, brown eyes and two fingers missing on her left hand. Dry, and careful with other people's lives |
| Harrock | Lieutenant | **Eskil Varg** | Human man, mid-thirties. Black hair, a neat beard and grey eyes. Does everything properly, and hates being laughed at |
| Harrock | Sergeant | **Hakon** | Half-orc man, late forties. Bald, with grey-green skin, brown eyes and a broken left tusk. He was painted red himself, did his ten years, and stayed |
| Harrock | Corporal | **Asta Berg** | Human woman, late twenties. Short red-blond hair, green eyes, freckles and muddy boots. Runs the patrols along the stumps. Talks fast |
| Fenward | Captain | **Ketil Moen** | Human man, late fifties. Heavy, with white hair, pale blue eyes and dark rings under them. He ties his ankle to the bed at night |
| Fenward | Lieutenant | **Vigdis Falk** | Human woman, early forties. Lean, with brown skin, dark eyes and black hair pinned up. Writes everything down |
| Fenward | Sergeant | **Birger Tveit** | Human man, mid-forties. Broad, with a big brown beard and hazel eyes. Shouts at people and talks softly to his dogs |
| Fenward | Corporal | **Hjordis Ekre** | Tiefling woman, early thirties. Dark red skin, short curled horns, yellow eyes and black hair in a scarf. Runs the kitchen and the eel traps |
| Wolfscar | Captain | **Ragnvald Skov** | Human man, early sixties. Thin and bald, with a grey moustache, one blue eye and a patch over the other. Has fought the hobgoblins for so long that he respects them |
| Wolfscar | Lieutenant | **Alfhild Aker** | Human woman, mid-thirties. Small, with blonde braids and grey eyes. Speaks Goblin, and is the only one who reads the hobgoblins' letters to the end |
| Wolfscar | Sergeant | **Torunn Sund** | Human woman, around forty. Broad, with a scar along her jaw, brown hair and brown eyes. She's the woman who already meets the player at the top of the cliff road |
| Wolfscar | Corporal | **Leif Lind** | Human man, early twenties. Skinny, with brown hair, blue eyes and ears that stick out. Three scouts went into the forest, and he's the one who came back |

Drossgate isn't a Red Warden fort, and its captain still has no name.

**Clearing a debt.** Ten years in a penal company clears a household's whole debt. It's the only way out that doesn't need money.

- **Who goes:** one fit adult from a conscripted household. They can be sent, or they can ask to go, and their Overseer can't refuse them.
- **What happens at home:** the debt stops growing while someone is serving. The rest of the family stays conscripted until the ten years are done.
- **If they die:** the years they served still count, and another adult from the household can finish them. If there's nobody fit to go, the debt starts growing again.
- **If they finish:** the family is free. Few live that long. The ones who do are the Baron's most loyal supporters, because he kept his word to them.

**Who it can't help:** a household with nobody fit to serve. That was Tove, with an old father and a small child. The people who most need the way out are the ones who can't take it.

## Faith and rest days

**Settled by the designer on 2026-12-27.**

- Stenmark doesn't worship the Sun-Father and has none of his temples. Write no Sun Temple, chapel of the True Sun, priest or deacon into a Stenmark place.
- No Stenmark shop closes because it is Hallowday. Each shopkeeper has their own closing day, chosen for that person, so two shops in one town can close on different days. Someone may still pick Hallowday for reasons of their own.
- When a shop is designed, write down its owner's closing day. The hours routine checks that day, and the closed button and closed page give the same reason.
- This is about Stenmark itself. Torvald keeps Hallowday at his forge because he lives in Alderford.

### The three old gods

**Settled by the designer on 2026-12-27, and in the lorebook** (`stenmark_gods`, open from the start). They are drawn from Norse myth. The Empire forced the Sun-Father's religion on Stenmark. After the Grey Rising his temples were pulled down or turned into grain stores.

| God | God of | Story | Who prays, and how |
| --- | --- | --- | --- |
| **Haldr One-Hand** | Oaths, duty and war | Held a gate shut against a great beast until his people were safe, and lost his right hand | Red Wardens swear to him with the left hand. Karr favors him, because Haldr makes dying on the wall sound holy |
| **Varn the Deep Smith** | Iron, mines and craft | Lamed in a rockfall, he learned to forge sitting down | Miners leave him the first good lump from a new seam. Smiths never let his fire go out completely, and they set bones and treat burns. People who have lost a limb pray to him. Humans and dwarves both claim him |
| **Yrsa the Winter Mother** | Winter, healing, childbirth and the dead | Walks as a white bear and decides who sees spring | A family she spares puts out a bowl on the first night of snow, every year. Runaways pray to her because snow covers tracks, so Karr's men trust her least |

- **Winter-wives** are Yrsa's healers, and they are always women (designer, 2026-12-27). They deliver babies, treat fevers and frostbite, and wash the dead. Every village has one, often working from their own kitchen. They never promise a cure. A winter-wife does the job a chapel healer does in other regions.
- **No temples and no priests.** People use a standing stone, a forge fire or a bowl on the doorstep.
- **Closing days** can come from the gods: a smith closes on a day he keeps for Varn, a widow on the day her husband died.
- **Saint Althea** came with the Empire's church, so Stenmark doesn't pray to her.

## Climate

**Settled by the designer on 2026-12-27, and set in the map data and weather code.** Stenmark is one step colder than the rest of the Marches, with a longer snow season: snow in late autumn and early spring as well as in winter.

- **Temperature.** Every Stenmark tile has `climate: -2`, one step below the Western Vale and the Coldspine roads (`-1`). Summer is cool to mild with cold nights, spring and autumn are freezing except around midday, and winter is freezing all day.
- **Towns, still to do as each is built.** Entering a settlement sets `climate_shift` for it. Every settlement so far sets 0, so each Stenmark arrival must set minus 2, written `*set climate_shift (0 - 2)` (a bare `-2` subtracts 2 each time), as Black Pike does, and set it back on leaving. Each settlement also needs a line in `DISTRICT_ZONE` (`overworld-data.js`), or it gets the Valen Reach's weather.
- **Snow outside winter.** Stenmark's weather zone uses the `highland` profile. In the last month of autumn and the first of spring, 60 percent of its rain falls as snow and 20 percent as sleet, and half its storms are blizzards (`calendar.txt` `roll_weather`).
- **Snow does not close roads.** Nothing in the game does that yet.

## Danger

Reviewed on 2026-12-27. 0 is safe, 1 uneasy, 2 rough, 3 dangerous. The number raises the odds of trouble on the road, in camp and for a caravan.

| Danger | Tiles | Why |
| --- | --- | --- |
| **0** | Karr's Keep, the Keep Road | The Baron's own garrison |
| **1** | Black Pike, Brandreth, Wetherfell, Hawkrigg, Haverdale, Kettleby, Kolgarth, Argill, Stainbeck, Drovers' Way, the Pike Road, the Harvest Road, the Charcoal Road, Orecart Cross, Silver Fork | Settled country and its roads |
| **2** | Iron Gap, Drossgate | Karr's riders and Gault's patrols fight here |
| **2** | Keldrow, the Underspine, the Whin Hills, Coldhearth, Ashbrook | Emptied or empty ground, with nobody to call for help. Keldrow has soldiers, but they stay with the salt |
| **2** | The Furnace Road | The road in from Wolfscar |
| **3** | Thursby, the Spear Road, Harrock, Fenward, the Muster Road, Wolfscar, the three Vermilion Weald tiles | The eastern border and the Vermilion Weald |

## What's wrong with it

It works, and it's failing.

- **It works.** Skell hasn't broken through in thirty years. Stenmark's people aren't fools for supporting it.
- **It's failing.** Fixed dues make debt, debt makes runaways, and every runaway leaves the same dues on fewer people. So Karr posts more riders to catch them, and the riders have to be fed too.

Karr knows the numbers. He believes that if he eases off for one winter, Skell will be in Brandreth by spring. He might be right.

**People should disagree about it:**

- A Red Warden who lived through the ten years thinks it's hard and fair.
- An Overseer thinks the Baron is right and the tax collectors are ruining the village.
- A miner's widow thinks it's robbery with a court attached.
- A Forge-Elder thinks it's a matter for humans, until the steel tax comes up.

## Lore updates to come

**Proposed, not approved unless a row says so, and not in the game.** These came out of a review of the old Karr lore on 2026-12-26. The designer decides each one after the map is plotted. Anything about distance or direction may change with it.

### Ilyra Fen

The story is in `alderford/redvein/old_debt.txt`, `rp-characters/ilyra_fen.js`, `lorebook-data.js` and `quests/ilyra_fen_backstory.md`.

**Done on 2026-12-27, at the designer's request.**

| Problem | What was done |
|---|---|
| She left Stenmark about 28 years ago, already owing inherited debt. This plan has the system growing up over the 30 years since independence | Inherited mine debt is an older Karr custom. The fixed dues and the Red Wardens came later. Only this plan changed (see Debt) |
| At 17 she "never went back", but later smuggled silver out of the same passes | She never went home. She crossed only at night, with Haldor finding the way |
| The debt passed to her family, but nothing says who paid when she ran | She was the last of her household, so the debt became hers, and Karr's people still count her as a runaway |
| The silver is "untaxed", but the mines are the Baron's | Karr's own miners held it back from him, a handful at a time |
| The silver sat thirty minutes from her inn for nine years and she never dug it up | The bars have **no** stamp, because the miners held the silver back before it could get one. The only people who would buy them knew Soren, and she wanted him to think she was dead. She bought the inn below the lookout and left them there |
| Her hand scars come from the betrayal in the quest, but from caravan work in her roleplay notes and backstory | The quest's version stands. The caravan years are where she learned to fight |
| The lorebook puts the smuggling ten years before she bought the inn | Ten years ago |

### Other places

**Done on 2026-12-27, at the designer's request.**

| Where | Problem | What was done |
|---|---|---|
| `prologue/battle_black_sinks.txt`, Kestrel | Puts Stenmark just north of the Limestone Cut, which is Scales land | She no longer mentions Stenmark, which is nowhere near the Black Sinks. The talk is about where an ambush would hit the column |
| `port_valen/port_valen.txt`, tavern rumor | Hemp for the coast is stuck at Iron Gap, which leads the wrong way | It's iron now, stuck at Black Pike Gate while guards search carts for runaways |

### Gaps

**The first three were added to the game on 2026-12-27, at the designer's request.**

- **Skell's war with Karr** is in the Karr, Skell and Stenmark lorebook entries, and in the companions' notes on Karr and Skell. The Karr and Stenmark lines wait until the player has heard of Skell.
- **The Battle of Iron Gap** was in 416 IR, the one time the raids turned into a real battle. It's in the House Gault lorebook entry and in what the player recalls at Maybelline's funeral. Who started it only shows after that History check.
- **The Iron Gap constabulary**, from the Mayor of Langston's warrant, is House Gault's and works out of Carrowmark. It's in the Carrowmark lorebook entry, and the warrant now says where it was issued.
- **The names of the mountains, settled by the designer on 2026-12-27 and in the game.** The **Ironcrags** are the mountains north of Stenmark. The **Coldspine** is the southern range. **Stenmark** is the land between them. "Highlands" is the loose word for all of it, and "Crag" is the short form for the people and their work (Crag dwarf, Crag steel). The lorebook id is still `broken_crags`.

### Keep as it is

Torvald and the steel tax, Gorm Taggart, Tove Moberg, Carrowmark, Karr's younger wife, the Grey Rising, and the names Brandreth, Karr's Keep, Black Pike Gate, Iron Gap and Ashbrook.

## Not decided yet

- How many soldiers Stenmark has. The trade trial counted about 8,400 people in all, 960 of them in the forts.
- Whether Aldous Karr or his father led the house in the Grey Rising.
- Whether Karr has an heir. The game gives him a younger wife and mentions no children.
- Which old families are left, and who the captains, Stewards and Overseers are.
- How the player gets leave to pass the barred gate at Carrowmark.
