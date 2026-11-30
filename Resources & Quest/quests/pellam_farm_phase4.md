# Pellam farm, Phase 4: livestock

Status: **approved 2026-11-30 with the picks in §11. 4a built 2026-11-30** (`web/mygame/holdings.js` livestock, feed and losses; `tools/check_holdings.js` Phase 4 rules; the panel's stock and hay rows). **4b built 2026-11-30** in `pellam_farm.txt`: "Talk over the stock" under the farm's business (buy each animal at half price, pigs only in spring and only with a sty; sell back through Merel), "Take some of the farm's produce home" on the yard menu (eggs, chicken meat past a dozen hens, cheese and butter with the cow, salt pork after the slaughter, each into the pack through `equipment grant_gear` and off the waiting share), the three work days (lambing, haymaking, slaughter and salting; morning only, until dusk, the first year spoken), and Merel's report lines for shearing, calf, lambs, goslings, slaughter, fodder, hard winter and losses. A purchase or sale works out its count and price inside its own page guard (a button names only what), so a refresh charges and sets the same. 17 `pf4_*` play scripts; dev hub start "livestock: early spring". **4c built 2026-11-30** in `pellam_farm.txt` (`pf_fold`): fires the first night the player is at the farm (in the yard, or waking in the loft) once it keeps more than 12 hens, geese or sheep; a fox, or a lone wolf with sheep (the library `beast`, morale off). Three approaches: circle round to the gap (Survival), wait in the dark by the coop (Stealth), each a first strike with advantage on a pass and the beast's first strike on a failure, or go straight at it with Merel's lantern. The player cannot die here. Winning: +1 trust and Merel's "That's twice now" (it reads the harvest). Breaking off: a ewe, a goose or three hens lost. Either way the gap is stopped and it plays once (`pf_fold_stage`). 7 `pf4c_*` play scripts. **Phase 4 is complete.**

**Built differently, or found in the build:**
- **The grain store is now a reserve of 40 bushels.** Spring seed comes out of it first, and the stock eats from it in winter; the rest of the kept third feeds Merel's house. Before, the store grew without end and made winter feed free.
- **Haymaking pays when the byre is full:** about 0.3 gold a year with a cow and an ox (one cow lives off the reserve).
- **Hens past twelve sell their eggs at a glut price** (eight to the copper), so two dozen hens add about 1 gold a year, not 0.3.
- **Fixed a year-dating slip:** a week holding 1 Aries can start in the old year, which had stopped the pigs after their first year and mis-dated the sowing.
- **Results (three farm-years, events off, added to a fully worked Phase 3 farm of 13.1 gold):** cow +1.9, ox +0.6, ten sheep +1.4, pigs +0.6, geese +0.5, hens to 24 +1.0. **Everything with every work day: 19.6 gold a year,** under the cap. Parent: `Resources & Quest/FARM_PLAN.md` §6, §7, §9, §10, §13 (Phase 4). Builds on Phases 2 and 3 (`quests/pellam_farm_phase2.md`, `phase3.md`, `web/mygame/holdings.js`). Numbers marked *(proposal)* are first guesses to tune.

## 1. What Phase 4 adds

The farm gets animals. Each one earns in its own season and eats in winter. Bad years can thin them, and three more work days come with them. The player can also take the farm's produce home in kind, for cooking or trading.

Built in three pieces, each checked before the next:

- **4a. The engine and the panel:** livestock in `holdings.js` (produce by season, winter feed, losses), the panel's stock rows.
- **4b. The farm pages:** buying and selling stock, taking produce, the three new work days.
- **4c. Something at the Fold** (story beat 4): a fox or wolf at the hens, and a night fight.

## 2. Who pays

A purchase is a **partnership cost**. The player pays half up front, and Merel puts in the other half from her own share. The profit is split half and half as always. So an animal pays the player back in about a year, which fits FARM_PLAN §9's "the big ones take a year".

## 3. The stock *(proposals)*

| Stock | Buy (full price; the player pays half) | Room | What it gives | What it eats |
| --- | --- | --- | --- | --- |
| **More hens** | 3c a bird, up to 24 | the coop | eggs, as now | scraps; a little grain in winter |
| **Geese**, a gaggle of 6 | 5 silver | the common | goslings sold as fowl in autumn; feathers | the common's grass; grain in winter |
| **Pigs**, two weaners | 1 silver each, bought in spring | a sty (1 silver to build) | slaughtered in Sagittarius: pork sold, a side salted for the house | scraps, roots, beans |
| **A milk cow** | 4 gold | the byre | milk turned to cheese and butter, most in spring and summer; a calf each year, sold at 1 gold | hay and oats in winter |
| **An ox** | 5 gold | the byre | no income: the farm ploughs with its own beast (+5 percent on every harvest), and the ploughing work day needs no borrowed ox | hay and oats in winter |
| **Sheep**, up to 10 ewes | 5 silver a ewe | the common (the farm's grazing right) | wool at shearing (Gemini); lambs sold in autumn | the common; hay in a hard winter |

**Room limits:**
- The byre holds a cow and an ox.
- The common takes up to 10 sheep and 6 geese under the farm's grazing right. The grazing lease (Phase 5) takes more.

**Selling stock back:** Merel sells to a neighbour for **half** of what it cost.

## 4. Winter feed *(proposals)*

From Capricorn to Pisces the animals eat:
- **Hay first.** Hay comes from the haymaking work day, or is bought.
- **Then the grain store** (Phase 3's bushels).
- **If both run out,** Merel buys fodder at the Lane, and that comes out of the takings.

A cow and an ox need about 4 bushels a week between them; sheep need hay only in a hard winter. A bad winter with a thin store is where livestock costs money. The panel shows the store going down.

## 5. Bad years, from the world events *(proposals)*

- **Murrain at Barleycross:**
  - lowers milk, eggs and wool for its weeks (as now for eggs)
  - kills about a quarter of the poultry
  - gives each sheep and pig a small chance to die
  - the cow and the ox come through
- **Poor shearing or a great clip** (the market's wool events) move the wool.
- **A regional hard winter** doubles the winter feed.

Merel's report names any loss.

## 6. Produce in kind

**"Take some of the farm's produce"**, at the farm, any time the farm has it in season:
- **What's on offer:** Eggs, Chicken Meat (with hens or geese), Cheese, Butter (with the cow), and Pork (in the weeks after the slaughter).
- **How it's paid for:** each item comes off the player's waiting share at the Lane's buying price. Nothing changes hands for coin.
- **What it's for:** the produce goes into the pack, usable in cooking or to trade, so the farm feeds the rest of the game.

## 7. Three more work days *(proposals)*

The same rules as Phase 3: once a year each, mornings, until dusk. A failure uses the year's chance, a success gives the bonus and +1 trust, and the first time is spoken while later years are described.

| Work day | Needs | Window | Check | Success |
| --- | --- | --- | --- | --- |
| **Lambing** | sheep | Taurus | Medicine or Animal Handling DC 12 | one more lamb per three ewes |
| **Haymaking** | cow, ox or sheep | Cancer to Leo | Athletics DC 12 | enough hay to carry the stock to midwinter (less fodder bought) |
| **Slaughter and salting** | pigs | Sagittarius | Survival DC 12 | the pork keeps: +25 percent on what it sells for |

## 8. What it comes to *(proposals)*

Each line is the player's share a year, with everything bought and the work days done:

| | per year |
| --- | --- |
| Phase 3, fully worked | ~12.7 gold |
| Cow | +1.8 |
| Sheep, 10 | +1.4 |
| Ox (the harvest bonus) | +0.5 |
| Pigs, 2 | +0.6 |
| Geese | +0.5 |
| Hens to 24 | +0.3 |
| **All of Phase 4** | **~17.5 gold** |

That's past the mid-farm band (12 to 15) and on toward the cap (20 to 30), which Phase 5's land and workers finish. Wages are Phase 5's main cost, so the cap holds.

## 9. Something at the Fold (4c, story beat 4)

- **When:** after the player owns geese, sheep or more than 12 hens, on a night visit or a night slept in the loft, once.
- **The hook:** the hens scream in the dark. Linnet is at the window, and Merel is already pulling on her boots.
- **The approach beat, before any fight** (QUEST_DESIGN_RULES "Fights Are a Consequence"):
  - Wisdom or Survival to track it in the dark and catch it at the gap: an edge in the fight.
  - Stealth to lie in wait at the coop.
  - Or go straight out with a lantern.
- **The fight:** a fox for a small flock, or a lone wolf for sheep (the existing beast fights in `fight_library`).
- **Losing:** the beast gets away with birds or a lamb, and Merel loses some stock.
- **Winning:** the hedge gap is found and stopped, so later losses at the fold fall away.
- **Effect:** +1 trust if the stock is saved.

## 10. Checks

- **`check_holdings.js`:**
  - each animal's yearly yield within its band
  - the feed store runs down in winter and fodder is bought when it's empty
  - murrain losses
  - sell-back at half
  - produce taken in kind comes off the share once
  - the decisions are refresh-safe
- **Play scripts:**
  - buying each animal (and short purse)
  - selling one
  - taking produce
  - each work day, success and failure
  - the fold, each route and each ending
- **A headless-browser look at the panel's stock rows.**
- The usual lint, quicktest and play_all.

## 11. Questions for the designer

1. **Paying half, with Merel putting in the other half:** fine?
2. **The common's limits under the farm's grazing right** (10 sheep, 6 geese), with more only through the Phase 5 lease: fine?
3. **Produce in kind charged against your waiting share** at the Lane's price: fine?
4. **Murrain killing stock** (a quarter of the poultry, a small chance per sheep or pig), now that you can restock: fine, or keep it to lower yields only?
5. **Build order: 4a, 4b, then 4c** (my pick)?
