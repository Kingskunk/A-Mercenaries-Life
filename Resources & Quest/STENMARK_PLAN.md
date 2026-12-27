# Stenmark: Barony Plan

## Status

Planning only. Nothing in this file is in the game unless the "Already in the game" table says so. This first part covers ranks, duties, debt and the wall service, all still open to change once the map is plotted. The places are plotted and named (see The map). Named people come later.

**The map comes first.** Stenmark is a territory in `web/mygame/overworld-data.js` (id `karr`, with its own weather zone), and it is plotted in the Overworld tool. The lore is settled around it.

**Players can't see it yet.** The whole territory is off the map, and nobody can walk to it, until the flag `stenmark_open` is true (`startup_parts/98_stenmark.txt`). Nothing sets it. A new tile in this territory is hidden from the start. The road tile `nt19` is Vale land but has the same flag, because it only leads to Iron Gap.

## The idea

**Land for spears.** All land in Stenmark is the Baron's. He lends it to people who supply his army, and takes it back when they stop.

House Karr won its freedom from House Gault in the Grey Rising, thirty years ago, and got two enemies with it: Gault on the west road, and Warlord Skell in the bog to the east. There was no Emperor left to ask for help. So the war levy was never sent home, and over thirty years it became the way the country is run.

**Skell sets the calendar.** The bog freezes in winter, and then an army can walk across it. Everything has to be collected, counted and carried to the eastern wall before the ice.

**How it differs from the Vale:** the Countess's nobles inherit their towns. The Baron's captains are appointed, and can be replaced.

## Already in the game

New material must fit these.

| Fact | Where |
|---|---|
| Baron Aldous Karr rules from Karr's Keep above Brandreth, by an imperial patent nobody has renewed | `lorebook-data.js`: `baron_karr`, `stenmark` |
| His tax collectors take grain in autumn and refined steel all year | `lorebook-data.js`: `baron_karr` |
| The steel tax is three marks on every hundredweight. Collectors came for it with thirty mounted men-at-arms | `prologue/alderford.txt`, Torvald |
| Riders burned Ashbrook, its shared granary included, over an unpaid grain tax | `prologue/company_intake.txt` |
| Tove Moberg's seed grain was taken for the tax. She couldn't plant, then owed for the harvest too, and her whole family was to work it off, her eight-year-old included | `forts/carrowmark_watch.txt` |
| Miners run up debt at the Baron's company store, and it passes to the family | `rp-characters/ilyra_fen.js` |
| Rewards are posted for runaway bond-servants and deserters | `prologue/alderford.txt`, the notice |
| Karr's guards ask for runaways at Iron Gap, and Lord Ashdown sends them back | `forts/carrowmark_watch.txt` |
| Old families held land on imperial patents, and Karr can have it seized through the local court | `prologue/company_intake.txt`, Disgraced Scion |
| The dwarven Forge-Elders have a council that decides who may take an apprentice's oath | `prologue/alderford.txt`, Janna |

## The map

The names are settled. What each place is for is still a suggestion.

| Tile | Name | Kind | What it could be |
|---|---|---|---|
| `nt22` | Brandreth | Town | The market town, at the central crossroads |
| `nt` | Black Pike | Town | The southern gate town, 7 miles north of Stonewatch. Black Pike Gate is its gate |
| `nt24` | Karr's Keep | Fort | The Baron's seat, 12 miles up the valley from Brandreth |
| `nt16` | Iron Gap | Fort | The western toll fort, on the road from Carrowmark |
| `nt17` | Stainbeck | Village | Iron miners, on the ground Gault claims |
| `nt31` | Argill | Village | The silver mine and the company store |
| `nt30` | Kolgarth | Village | The dwarven furnaces and the Forge-Elders |
| `nt23` | Haverdale | Village | Grain, on the best farmland |
| `nt25` | Kettleby | Village | Feeds and supplies the forts |
| `nt3` | Hawkrigg | Village | Wagon crossroads |
| `nt4` | Thursby | Village | Soldiers' families |
| `nt2` | Wetherfell | Village | Sheep, under the Coldspine |
| `nt8` | Threlby | Village | Emptied by debt and runaways |
| `nt9` | Ashbrook | Village | Burned this summer |
| `nt29` | Wolfscar | Fort | The northern fort facing the bog |
| `nt12` | Harrock | Fort | The middle fort, set back so it can send help to either of the others |
| `nt13` | Fenward | Fort | The southern fort facing the bog |

**Roads, ruin and hills**

| Tile | Name | Where it is |
|---|---|---|
| `nt19` | The Barred Road | Just past Carrowmark, on the Vale side. Carrowmark keeps that gate barred |
| `nt18` | The Gap Road | The last stretch before Iron Gap |
| `nt15` | Orecart Cross | Where Iron Gap, Stainbeck and Ashbrook meet |
| `nt14` | The Charcoal Road | From Ashbrook toward the middle |
| `nt20` | Silver Fork | Between Stainbeck, Argill and Haverdale |
| `nt32` | The Keep Road | Between Brandreth and Karr's Keep |
| `nt11` | The Harvest Road | Between Haverdale and Threlby |
| `nt10` | The Underspine | Between Threlby and Ashbrook, along the Coldspine |
| `nt5` | The Drovers' Road | Between Wetherfell and Threlby |
| `nt6` | The Pike Road | South of Brandreth, toward Hawkrigg |
| `nt27` | The Furnace Road | Below Kolgarth |
| `nt28` | The Muster Road | Between Wolfscar and Harrock |
| `nt7` | The Spear Road | Between Hawkrigg, Harrock, Thursby and Fenward |
| `nt21` | Coldhearth | The ruin at the end of the rough track off Orecart Cross |
| `nt26` | The Whinfell Hills | At the end of the track off the Harvest Road |

Every tile still has the tool's stand-in text.

**Suggested, not approved:**

- The eastern wall is these three forts and the ground between them, so wall service means serving in one of them.
- Karr's Keep stands up the valley from Brandreth. The lorebook has it above the town.
- Ashbrook is half burned, and bonded families have been sent to rebuild it. The lore only says it burned.
- Threlby is all but abandoned, which also keeps Stenmark smaller than the Vale.
- Coldhearth was a mining village that emptied when its ore ran out.

## Ranks

| Rank | Holds | Answers to | How they get it |
|---|---|---|---|
| **Baron** | All of Stenmark | Nobody | Birth |
| **Captain** | One valley, one toll gate, or the wall | The Baron | Appointed. Swears again every autumn |
| **Lord or Lady** (old patent families, only a few left) | Their own estate | The Baron | Birth |
| **Sergeant** | A captain's soldiers | Their captain | Chosen by the captain |
| **Tax collector** | Nothing | The Baron, not the captain | Appointed by the Baron |
| **Soldier** (the riders and guards) | Nothing | Their sergeant | Enlists, paid in silver |
| **Free household** | A lent house, and a field, a place in a mine, or a workshop | Their captain | Birth, or by clearing a debt |
| **Bond-servant** | A house to live in, but no say over their work | Whoever holds their debt | Debt |

- **Captains are soldiers first.** Most rose through the ranks. A captain's child inherits nothing, but can serve and be chosen in turn. Women and men both serve and both command.
- **The old families** owe the same soldiers as a captain. The difference is that the Baron can't simply dismiss them, so he waits for a missed duty or a scandal and has the court void the patent. Then he puts a captain in their place.
- **Tax collectors report past the captain.** A captain wants tenants who are alive and fit in spring. A collector wants the full amount today. Captains can't hide a bad harvest for their people, though some try.
- **The Forge-Elders stand outside the ladder.** They rule their own craft and supply no soldiers. They pay the steel tax instead.

## Duties

**What each side owes**

| Who | Owes upward | Is owed in return |
|---|---|---|
| **Baron** | Nothing | |
| **Captain** | A fixed number of trained soldiers, open roads, and every runaway sent back | The valley, a share of its dues, and silver to pay the soldiers |
| **Lord or Lady** | The same as a captain | Their estate, as long as the patent stands |
| **Free household** | One of the three dues below, every year | The use of the land, defense, and food from the Baron's store in winter |

**The three dues.** A household owes one each year. The valley usually decides which.

1. **A soldier:** one fit adult, sixteen or older, who serves from the autumn muster until the thaw.
2. **Ore:** a set weight from the mine.
3. **Grain:** a set number of sacks.

**The amount is fixed, whatever the year was like.** A wet summer or a flooded mine changes nothing. This is where most of the debt comes from, and it is what happened to Tove Moberg.

**The winter store is real.** A household that has paid gets fed when the snow closes the roads. One that hasn't gets nothing, or gets it as more debt.

**Justice.** A captain settles ordinary quarrels and can hang a deserter. Land, patents and debts go to the Baron's court at Karr's Keep.

## Debt

1. **It starts with a shortfall.** Whatever is missing from the dues is written down as owed. Miners also owe for food, tools and lamp oil from the company store.
2. **It belongs to the household, not the person.** When a parent dies, the debt stays with whoever is left.
3. **Once it passes a full year's dues, the household is bonded.** Everyone in it works where they're sent, children included, and the wages go against the debt.
4. **Bond-servants can't leave** the valley without a captain's pass. Nobody can sell them, but one captain can sell the debt to another, and the family has to move with it.
5. **Running makes it worse for whoever stays.** The debt stays with the relatives left behind, and a reward is posted. Runaways who are caught go back to work with the reward added to what they owe. Deserters hang.

## The wall service

**Ten years on the eastern wall clears a household's whole debt.** It's the only way out that doesn't need money.

- **Who can go:** any fit adult from a bonded household. The holder of the debt can't refuse, because it is the Baron's own law. Plenty of them try to talk people out of it.
- **What it is:** food, clothes, a bunk, and no pay. They hold the wall in winter. In summer they repair it and clear the ground in front of it.
- **What happens at home:** the debt stops growing while someone is serving. The rest of the family stays bonded until the ten years are done.
- **If they die:** the years they served still count, and another adult from the household can finish them. If there's nobody fit to go, the debt starts growing again.
- **If they finish:** the family is free, and people treat them with respect. Wall veterans are the Baron's most loyal supporters. He kept his word to them.

**Who it can't help:** a household with nobody fit to serve. That was Tove, with an old father and a small child. The people who most need the way out are the ones who can't take it.

## What's wrong with it

It works, and it's failing.

- **It works.** Skell hasn't broken through in thirty years. Stenmark's people aren't fools for supporting it.
- **It's failing.** Fixed dues make debt, debt makes runaways, and every runaway leaves the same dues on fewer people. So Karr posts more riders to catch them, and the riders have to be fed too.

Karr knows the numbers. He believes that if he eases off for one winter, Skell will be in Brandreth by spring. He might be right.

**People should disagree about it:**

- A wall veteran thinks it's hard and fair.
- A captain thinks the Baron is right and the tax collectors are ruining him.
- A miner's widow thinks it's robbery with a court attached.
- A Forge-Elder thinks it's a matter for humans, until the steel tax comes up.

## Lore updates to come

**Proposed, not approved, and not in the game.** These came out of a review of the old Karr lore on 2026-12-26. The designer decides each one after the map is plotted. Anything about distance or direction may change with it.

### Ilyra Fen

The story is in `alderford/redvein/old_debt.txt`, `rp-characters/ilyra_fen.js`, `lorebook-data.js` and `quests/ilyra_fen_backstory.md`.

| Problem | Proposed update |
|---|---|
| She left Stenmark about 28 years ago, already owing inherited debt. This plan has the system growing up over the 30 years since independence | Inherited mine debt is an older Karr custom. The fixed dues and the wall service came later. Only this plan changes |
| At 17 she "never went back", but later smuggled silver out of the same passes | She never went home. She crossed only by night, with Haldor |
| The debt passed to her family, but nothing says who paid when she ran | She was the last of her household, so she is a runaway with a price on her head |
| The silver is "untaxed", but the mines are the Baron's | Miners held it back from him, bit by bit |
| The silver sat thirty minutes from her inn for nine years and she never dug it up | The bars carry Karr's stamp, and spending them would show she's alive. She bought that inn to stay near them |
| Her hand scars come from the betrayal in the quest, but from caravan work in her roleplay notes and backstory | Keep the quest's version |
| The lorebook puts the smuggling ten years before she bought the inn | Ten years before now |

### Other places

| Where | Problem | Proposed update |
|---|---|---|
| `prologue/company_intake.txt`, Ashbrook | Riders burn a granary in a country short of grain | They empty it first, then burn it as punishment |
| `prologue/battle_black_sinks.txt`, hearth circle | The Ashbrook survivor hit a tax collector, but remembers a soldier | Tax collector in both |
| `prologue/battle_black_sinks.txt`, toll register | The Disgraced Scion's family lost its patents to warlords long ago, but Karr also seized the land after the scandal | Cut the warlords. Karr did it |
| `prologue/battle_black_sinks.txt`, Kestrel | Puts Stenmark just north of the Limestone Cut, which is Scales land | It is behind the Coldspine |
| `port_valen/port_valen.txt`, tavern rumor | Hemp for the coast is stuck at Iron Gap, which leads the wrong way | Make it iron, stuck at Black Pike Gate |
| `lorebook-data.js` `western_vale`, `rp-knowledge/grey_marches.js` | Iron Gap climbs north | East, as on the map |
| `lorebook-data.js` `broken_crags` | Still talks about ambushing "the company's advance" | Cut that line |

### Gaps

- **Skell's war with Karr** is mentioned nowhere in the game. It needs a line in the Karr, Skell and Stenmark lorebook entries.
- **The Battle of Iron Gap** has no date. Proposed: twelve years ago, the one time the skirmishes got out of hand.
- **The Iron Gap constabulary**, from the Mayor of Langston's warrant, belongs to nobody. Proposed: Gault's, run from Carrowmark.
- **"Crags", "Highlands" and "Coldspine"** blur together. Proposed: the Coldspine is the southern mountain wall, the Crags are the mountains behind it, and Stenmark is the valleys between. "Highlands" is the loose word for all of it.

### Keep as it is

Torvald and the steel tax, Gorm Taggart, Tove Moberg, Carrowmark, Karr's younger wife, the Grey Rising, and the names Brandreth, Karr's Keep, Black Pike Gate, Iron Gap and Ashbrook.

## Not decided yet

- How many soldiers and people Stenmark has.
- Whether Aldous Karr or his father led the house in the Grey Rising.
- Whether Karr has an heir. The game gives him a younger wife and mentions no children.
- Which old families are left, and who the captains are.
- What each place is for.
