# Oatcroft: settlement plan

Agreed with the designer on 2026-12-23. Tile `oc`, prefix `oc_`, scenes in `web/mygame/scenes/dunmow/oatcroft/`, variables in `startup_parts/96_oatcroft.txt`.

## The idea

A grain and fishing village of 600 on the southwestern shore of Azure Lake, held by the Countess herself. Noble families have summer villas along the lakefront, with the Countess's summer house among them. The gap between the villas and the village is the widest in the Vale. The nobles are seasonal guests, not residents, so the population stays at 600.

- **Villagers are divided.** Some earn more in a summer at the villas than from a harvest. Others have lost their boat landings to villa railings and pay summer prices for their own bread. This is about money and shoreline, so it stays apart from Broadmead (paper against custom).
- **It changes with `current_season`.** The game starts on the 14th of Scorpio, so most players first see it in autumn. Autumn and winter must be as good as summer.

| Season | Villas | Village |
| --- | --- | --- |
| Spring | Shutters down, repairs, railings extended | Hiring, arguments over the shore |
| Summer | Full, the Countess's flag up | Wages good, food dear |
| Autumn | Boar hunting, then packing up | Threshing, workers paid off |
| Winter | Shuttered, a caretaker or two | No wages, little work |

## Places

| Place | State | Notes |
| --- | --- | --- |
| Hub | Built | `oatcroft.txt` |
| The Lakefront | Built | `lakefront.txt`: full text for each season, a walk along the villas once a season, the unnamed net-mender, fishing |
| The Blue Heron (lakeside inn) | Built | `blue_heron.txt`, from the approved draft `drafts/blue_heron.md`: Honora Lisle, full text for each season, room 8/12/8/4 copper (spring to winter), always open and the severe-weather shelter, reached from both the hub and the lakefront. The stable yard is the old coach house, from the big room (`oc_bh_yard`): a line for each season, an unnamed ostler, and the shared stalls (`stable_yard.txt`). Its cellar has a lake door for the smuggling quest |
| The Upturned Skiff (fishermen's alehouse) | Built | `upturned_skiff.txt`, from the approved draft `drafts/upturned_skiff.md`: Garrick Tench, ale 1 copper, smoked fish 2 (3 in summer), dice from dusk, open Midday through Night in any weather. No beds (designer, 2026-12-23): the inn is the only place to sleep. Tilda, Dickon's mother, talks once Honora has told the player about the old landing, and `oc_us_tilda_answer` remembers the reply for a later quest to rebuild it. Garrick's winter answer is a smuggling hint and starts nothing. Uses the shared village inn picture |
| The Village Head's Hall | Built | `oatcroft_hall.txt`, from the approved draft `drafts/oatcroft_hall.md`: Marta Berrin, a complaint settled on the first visit, nine measuring ropes, a line for each season, and the notice board (`oc`). Open Morning through Afternoon, shut on the rest day and in dangerous weather. No quest starts here. Uses the shared gathering hall picture |
| Market | Built | `oatcroft_market.txt`: a front row for the villas and a back row for the village. Ten goods the villas buy are dear in summer and back to normal in winter (the `guests` numbers in `tools/market_defs.json`); bread stays a little dear |

Seasonal changes in the last three are a few lines each. The sidebar Town card (`tools/gen_city_settlements.js`) lists the hall's notice board, the inn and the way out.

## The main story, built last

Smuggling. The villas want untaxed wine and silk, the fishermen need winter money, and shuttered boathouses are ideal for hiding goods. It picks up from *Tar and Teeth* in Millstow (`ml_tt_sabine_alive`, the lanterns toward the Oatcroft reeds).

## Pictures

Made with ElevenLabs on 2026-12-23 and approved by the designer: `Oatcroft_Day/_Night` (hub and map tile) and `Oatcroft_Lakefront_Day/_Night`. The night pictures show the villas dark, apart from one small lit window on the lakefront, because one picture serves every season. The text describes the summer lanterns.

`Oatcroft_Stable_Day/_Night` (2026-12-24) is the Blue Heron's stable yard, its stalls, and the map tile's own boarding pages.

The market uses the hub's picture, since it stands on the same green.
