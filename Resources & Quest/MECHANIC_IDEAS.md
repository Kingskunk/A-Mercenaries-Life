# Mechanic Ideas

A backlog of systems and features worth building later — not quests or content (see `Random Quest Ideas.md` for those), but engine-level mechanics. An entry here is a lead, not a commitment: read it, decide whether it is still wanted, then move it to a real plan (`*_PLAN.md`) or `COMBAT_ENGINE_PLAN.md`/`GAMEPLAY_MECHANICS_RULES.md` once work actually starts, and delete it from this file.

Add an entry when an idea comes up mid-task that is out of scope for the piece at hand. Keep each entry short: what it is, why it'd matter, and anything already decided about it.

---

## Aging: lifespan, complications, natural death

The player now ages one year every in-game Sagittarius 11th (`calendar.txt`, `age`/`age_desc`). Nothing happens with that yet — age is cosmetic.

Idea: give advanced age mechanical weight.
- Complications past some threshold (penalties to physical stats, slower healing, or similar), balanced against whatever an older character has gained by then (gold, gear, renown, companions).
- A natural-death end state at an advanced age, separate from combat death.
- Needs a decision on the game's realistic timescale — how many in-game years a campaign is expected to span — before picking thresholds; check the Pellam Farm / Linnet aging precedent (`lorebook-timbermouth.js`) for how long that quest already expects to run.

## Horses away from the rider: location, bond, loss and the saddlebags

Worked out with the designer on 2026-12-08. Steps 1 to 6 were built the same day; the rules are under Mounts in `GAMEPLAY_MECHANICS_RULES.md`. What is left: the mount roster (below) and the ideas not built, named in each step. It rests on one rule: a container belongs to a place.

**How it works today.** The saddlebags are a container (`inventory-data.js`, `needs: "has_horse"`, `dungeon: "waits"`). They can't be reached during a dungeon run, and the horse's carrying capacity is off there. Nothing records where the horse is. `horse_bond` (0–10, from grooming and feeding at a stable or the camp picket line) gives the faster mounted pace at 6+ and the greeting lines at 3 and 6, and nothing else. A horse leaves only when it's sold (`horse_dealer.txt hd_sold`) or when the stable keeps it after 3 unpaid days (`calendar.txt`). Horses can't die. **The designer's call: no horse death.** A horse that is gone for good counts as dead, and that is enough.

**Bugs to fix first (one small piece, worth doing before the rest):**
(Built 2026-12-08: the saddlebags block a sale while full (`calendar.txt saddlebags_check`) and go with a horse the stable sells (step 5); an item with an active keep tag can't be stowed, `inventory.js stowRoom`.)
1. **The horse teleports.** Found in a review on 2026-12-08. Built 2026-12-08 with step 1 (the barrow and the Longshade now leave the horse at the entrance):
   - **The Ashstone Barrow, both ways.** In at the Hidden Cave Mouth (marsh tile `bx`) and out by the stair (`ab`), or the reverse.
   - **The Longshade Forest.** Three mouths (`lf` south, `ua` east, `dl` deep): in at one and out at another.
   - **Wolves chapter 4.** The walk back from the Westwood camp (`ww`) ends in Langston (`lg`). Built 2026-12-08: with a horse, `wol_ch4_woods` tethers it at the field edge and `wol_ch4_camp_leave` rides back from there (45 minutes, not the 90-minute walk). The player still ends in Langston with the horse, which is right.
   - **Not teleports:** the river boat (the horse boards), escort runs (the horse walks with the wagons), town gates, the Silt Conduits (inside Port Valen).

**The plan, in order:**
1. **Built 2026-12-08: the horse has a location.** See "Where the horse is" in `GAMEPLAY_MECHANICS_RULES.md` (Mounts). Left for later steps: the risk of leaving it (step 4) and the bond cost (step 6).
2. **Containers belong to places.** The saddlebags' `dungeon: "waits"` becomes a general rule: a container can be reached only where it is. The saddlebags follow the horse, and later containers use the same rule (a camp cache, a cart). A container that can be lost (`losable: true`, the saddlebags) never takes an item with an active keep tag. With bug 2's fix, that keeps quest items out of every container anyway.
3. **Built 2026-12-08: the pitched camp as a base.** See "Camp stash" in `GAMEPLAY_MECHANICS_RULES.md` (Mounts). The stash's own losses (animals, weather) wait for step 4's nightly roll.
4. **Built 2026-12-08: leaving the horse costs something.** See "Nights alone" in `GAMEPLAY_MECHANICS_RULES.md` (Mounts). Built as below, with the odds 2/5/10/20% by danger and the stable's price 5 silver plus board. Not built: a hitching post (nothing to build it on yet), and limiting the search to daylight.

   | Bond | A failed roll | Wanders off without grazing or fodder after |
   | --- | --- | --- |
   | 0–2 | It runs for the nearest stable: collect it for a fee | about 2 days |
   | 3–5 | It bolts: snapped tether, churned ground, and a "Search for [name]" option on the tile | about 4 days |
   | 6–9 | It only spooks: still there, though a thief may have taken one saddlebag item | about 6 days |
   | 10 | As at 6–9, plus a whistle recall from a nearby tile over a few hours (the Hidden Cave Mouth case) | about 6 days |

   **The search:** one hour, the better of Survival (tracking) and Animal Handling (calling it in), DC 12. A pass finds the horse nearby with its bags intact. A failure costs only the hour, and you can try again as often as daylight and food allow. The real deadline is the upkeep column: past it, the horse wanders to the nearest stable.
5. **Built 2026-12-08: the stable as the safety net.** See "The stable hold" in `GAMEPLAY_MECHANICS_RULES.md` (Mounts): a 10-day hold; the bond halves only for a horse kept for unpaid board.
6. **Built 2026-12-08: neglect costs bond.** See "Neglect" in `GAMEPLAY_MECHANICS_RULES.md` (Mounts). Only a horse left alone counts; one with the player is not charged for going ungroomed.

**Found in the review (2026-12-08), to settle with step 1:**
- **`has_horse` means "the horse is with you"** (recommended). About 35 scene reads and 5 in scripts already mean that: the river fare and boarding text, road tolls (`overworldmap.js`), mounted pace, the riding sound (`ambience.js`), contract checks (`contracts-data.js`), the inns' "check on your horse", the camp picket line and grooming, and the saddlebags' `needs`. Leaving the horse sets `has_horse` false and `horse_at` to the tile; going back for it sets it true again, so none of those reads change. Only the reads that ask whether the player owns a horse at all must also check `horse_at`: the dealer's buy and sell, the stable bill and the stable yard.
- **The stable bill follows the horse.** Today `calendar.txt horse_upkeep` bills whenever the player is off the road map, so a night in the barrow costs 2 copper of "stable board" at a ruin. It should bill where the horse is, and only at a settlement. A horse on a wild tile gets the nightly risk roll (step 4) instead.

**What bond should not do:** decide whether the saddlebags can be reached (location decides that), or affect fights.

**Item guards as of 2026-12-08** (`tools/audit_discardable.js`):
- Hand-written story pieces (26, letters, rings and gifts) can't be discarded or stowed. Fine as they are.
- Catalog items with keep tags (18):
  - **Permanent (5):** heartwood fruit, bramble heart, herbalist's field notes, Morvath signet, Factor's amulet.
  - **Until a story flag (13):** honeycomb until `lsf_bear_healed`; sage, hornwort and wolfsbane until `wol_roi_cured`; the mayor's letter until `wol_ch5_letter_shown`; the Wolves evidence (scrapling claw weapon, moonshard, Iron Gap poster and warrant, Solaine's letter, lavender ribbon, holy vestments, Pickled Hen tankard) until `wol_chapter_6_complete`.
- **No unguarded quest-critical item was found.** The unique rewards without a tag (Lesser Amulet of the Beast, Flimsy Jeweled Dagger, Scrapling Claw salvage, the barrow's +1 weapon, greatclub, Sustaining Belt and jewelry) are granted once and never checked again, so they can be lost with a horse like any other gear.
- **None of these can be stowed while its tag holds** (`inventory.js stowRoom`).

## Mount roster: more than one mount

Raised by the designer on 2026-12-08, after the horse plan above. Mounts of different kinds are planned, each with its own stat block: a donkey, a mule, a warhorse, a large dog, a camel, an elephant, a unicorn and others later.

**Today** the game holds one horse: `has_horse` and the single `horse_*` variables (name, bond, `horse_at`, `horse_state` and the rest), and one `saddlebags` container. So no dealer sells a second horse while one is away (tethered, bolted or held at a stable): a second purchase would overwrite the first one's record and strand its bags. The horse words are written into the prose: about 660 uses of horse, mare, stable, grazing, hooves and mane across 99 scene files, and `has_horse` is read in 37. Fights never read the horse.

**Plan, written and approved 2026-12-08.** Two halves: a table of mount kinds, which makes a donkey or a camel possible, and a roster, which lets the player own more than one.

### 1. The kind table

One row per kind of mount, in a new `web/mygame/mount-data.js`. The engine reads its numbers; the scenes read its words through prose variables. A new animal is one new row, plus code only for a rule no other kind has.

**Numbers:**
- `pace`: minutes a mile on a road at Bond 0 and once trusted. The horse's are 12 and 10 (`inventory-data.js`, the mount's card; `overworld-data.js` travel). A donkey is slower; a camel is faster on sand.
- `terrain`: pace changes by terrain, e.g. a camel in sand, a donkey or mule on a mountain path, an elephant slow in forest.
- `bags`: saddlebag capacity in pounds (the horse's is 480). A large dog carries about 40.
- `rider`: the largest rider it carries, by the D&D rule that a mount is a size larger than its rider. A large dog carries a halfling only; a horse carries a Medium rider.
- `board`: copper a day at a stable, against the horse's 1 or 2 (`horse_rate`). An elephant costs far more.
- `stabled`: which places take it. A town stable takes horses, mules and donkeys; nowhere in a town takes an elephant.
- `places`: places it can't enter, so it is left at the edge the way the barrow leaves the horse at its entrance. An elephant stops at a town's gate; a dog can follow into a dungeon.
- `alone`: how it fares left alone, as a multiplier on the nightly odds (2/5/10/20%). A donkey stays put; a unicorn leaves.
- `whistle`: whether it comes to the whistle, and how far away it hears it. A dog may come looking for the player on its own.
- `price`: the dealer's price range.
- `upkeep`: what it eats, if not the horse's feed, and how often it needs grooming and shoes. A dog has no shoes; a camel goes longer between feeds.

**Words** (each becomes a prose variable when the mount is the one ridden, e.g. `${mount_noun}`):
- the animal (`horse`, `donkey`), its male and female names (gelding, mare, jack, jenny);
- where it is kept (stable, kennel, pen) and what ties it (tethered, leashed, hobbled);
- how it eats (crops the grass, gnaws a bone, browses the thorn);
- what it carries (saddlebags, panniers, a howdah);
- its body (hooves, paws, feet) and its coat or hide.

The pronoun variables `horse_sub`, `horse_sub_cap` and `horse_obj` already exist and stay.

### 2. Changing the prose

The horse words in the scenes become the prose variables, one area at a time: the dealer, care, the overworld, the camp, the stable and the quests that mention the horse. A new check tool lists every horse word still written plainly on a line the mount reaches, so the work can be done in pieces and nothing is missed. A scene written for one kind on purpose (a horse fair, Broadmead's stud yard) keeps its words.

### 3. The roster

- **The variables keep their names.** `horse_*` stays the code name for "the mount being ridden"; renaming hundreds of reads gains nothing. Only new words for the player use "mount".
- **The ridden mount** is the `horse_*` variables, as today. It can be with the player, tethered, bolted or at a stable; steps 1 to 6 above run for it unchanged.
- **The other mounts** wait in a roster, one record each: name, kind, sex, bond, coat, where it is and the day it went there. A JS helper packs the ridden mount's variables into a record and unpacks another (the way `camp_stash_list` packs the stash).
- **Each mount's bags go with it.** On a swap the saddlebag items pack into the mount's record and the new mount's unpack, so the Storage tab still shows one Saddlebags.
- **Swapping mounts** happens where one is waiting: at a stable, or at a holding with a stall. The ridden mount stays there in the roster and the other comes out.
- **A runaway stays the player's own.** If the player buys a new mount while the old one is bolted, the old one goes into the roster as lost on its tile; the map still shows it and a search can still find it.

### 4. Building it, one piece at a time

- **A. Built 2026-12-08.** The kind table (`web/mygame/mount-data.js`), with the horse its only row, and the engine reading the horse's numbers from it: pace (`overworld-data.js travelPlan`, `calendar.txt` travel_step through `horse_pace` / `horse_pace_trusted`), saddlebag pounds (`inventory.js containerOf`), board (`horse_rate_here`, `horseFee`), nights alone (`nightOdds`) and whistle reach (`inWhistleRange`). Nothing the player sees changed. The trust threshold (bond 6) stays the same for every kind; the dealer's prices wait for piece D. Check: `tools/check_mount_kinds.js`.
- **B.** The prose variables and the check tool, then the scenes converted area by area. Nothing the player sees changes while the horse is the only kind. **Started 2026-12-08:** the stats `mount_noun`, `mount_kept`, `mount_tied`, `mount_bags`, `mount_feet` (the horse's words by default; `MountKinds.apply(stats)` copies a kind's paces and words in, called on purchase in `horse_dealer.txt`), and `tools/check_mount_words.js`, which lists horse words on lines about the player's own mount (65 scene lines in 15 files, 22 JS lines, on 2026-12-08). Many stay: the dealers sell horses, and a stable range or the Ashrun House stables are buildings (the tool's HORSE_SCENES and KEEP lists). **Converted 2026-12-08:** the overworld (stable pickup, Fellgate toll, search, whistle, stolen-from bags), the stable yard's board, the river transport, Alyndra, Linnet, and the JS (map card, map pin, sale notice, the Inventory mount card and its paces, the Holdings panel). The tool now reports 0. Left as written: behaviour that suits a donkey or mule too (a nicker, grazing, a mane, a hoof in the hand), listed by `--flavour` for when a kind needs other lines (a dog).
- **C.** The roster: owning more than one mount, swapping at a stable, the bags going with each, a runaway staying the player's own. The dealers sell a second mount.
  Piece C in smaller pieces (2026-12-08):
  - **C1. Built 2026-12-08.** The roster engine (`mount-data.js MountRoster`, the stat `mount_roster`): pack the slot's mount into a record with its saddlebags, unpack one, swap, and `withRecord` to run the slot's code (fee, hold, nightly roll) on any record. Nothing the player sees changed. Test: `tools/test_mount_roster.js`.
  - **C2. Built 2026-12-08.** Every record lives: `overworld-data.js rosterNights` (called by `calendar.txt horse_away_nights` after `horseNight`) runs the same night for each mount in the roster: the nightly roll and neglect for one left on a tile, the wander to a stable, the hold and the sale. Each mount draws its own rolls from the night's (`hash100`). The camp stash is rolled once (`horseNight`'s `mountOnly`). A sold mount leaves the roster, and sale notices stack. Its bond lost alone (`horse_bond_lost`) is now the animal's. Not yet: a mount in the roster tethered on the player's tile does not rejoin them (C3/C4).
  - **C3. Built 2026-12-08.** Every record shows: `MountRoster.views` gives each mount owned as stats to read; the map (`overworldmap.js`) draws a pin, card line and sale warning for each, and Holdings lists a row each (badge counts them all). A mount that bolted or wandered unseen shows in Holdings where the player believes it is, as the map does. Also fixed: the stable's unpaid-board notice (`calendar.txt` horse_upkeep) now uses the mount words, and `check_mount_words.js` reads notices built in a `*set`.
  - **C4. Built 2026-12-08.** Buying while one is away: the dealers sell while no mount is at the player's side and fewer than 3 are owned (gate `(not(has_horse)) and ((horse_at = "") or (mount_roster_n < 2))`); the purchase puts the owned one into the roster first (`horse_dealer.txt hd_pay`, `MountRoster.stash`). Arriving on a tile, a mount of the roster there comes into the slot (`calendar.txt horse_rejoin`, `MountRoster.focusHere`) so the rejoin, search, stable pickup and whistle work on it; while riding another, the option "Tether X here and see to Y" swaps them (`overworld.txt ow_mount_swap`, guarded once a page). Buying a second while riding one waits for stable boarding (C5) or leading (C8). The Port Valen dealer (`port_valen_middle_ward.txt`, the inn yard) has the same gate. `tools/scripted_play.js` now loads `mount-data.js`. Play scripts: `systems/mount_*.json`.
  - **C5a. Built 2026-12-08.** Boarding, on the town or village map tile (not the inn stable pages, which would have meant 18 inn files): "Board X at the stable here" for a week, a month or a season, paid ahead at the kind's board rate (`horse_stable_why "boarded"`, paid through `horse_paid_to`, both in the roster record). Taking it out is the old collect option: the days past what was paid are owed, unused days come back. Once the paid days run out the stable holds it 30 days, then sells it (`overworld-data.js horseHoldLeft`). Notices once at 2 days left and once when the board runs out (`boardNotice`, `horse_board_note`). Boarding one brings forward another of the player's mounts waiting on that tile, so swapping at a stable is board one, collect the other. The map card and the Holdings Mounts tab show the days still paid for. Tests: `tools/test_mount_roster.js`, `play_scripts/systems/mount_board_at_stable.json`, `mount_collect_boarded.json`.
  - **C5b. Built 2026-12-08.** Any village, town or city map tile offers "Pay board ahead for a mount at a stable": every boarded mount is listed (here or elsewhere, with its paid days), then a week, a month or a season more at that stable's rate. One at another stable costs a flat 10c post fee on top (`overworld-data.js POST_FEE`, `postTargets`, `postCost`, `postBoard`). Days owed past a run-out board are covered first, as the paid-to day only moves on; the notices start again once more than 2 days are paid ahead. Play script `mount_board_post.json`.
  - **C6. Built 2026-12-08.** Homes (`overworld-data.js HOMES`, keyed by map tile): the mews behind No. 7 Lantern Lane (tile `pv`, a fifth Lantern Lane upgrade, `mw_holding_stable_upgrade`, 30 Silver Marks and 5 days from a stable-wright) and the byre at the Pellam farm (tile `fv`, once `pf_owned`), 2 stalls each. The map tile offers "Put X up in …" while a stall is empty and "Bring X out of …" for one stalled there (`horse_stable_why "home"`). Never sold, bond kept. The farm is free; the lane boy's 1c a day a mount is paid on bringing the mount out (`horseFee`), shown as owed in Holdings. Holdings lists the Mews among the Lane upgrades. Tests: `test_mount_roster.js`, play scripts `lantern_lane_mews_commission`, `lantern_lane_mews_ready`, `mount_stall_at_farm`, `mount_mews_collect`.
  - **C7. Built 2026-12-08.** Sending for a mount: any village, town or city map tile offers "Send for one of your mounts" for one boarded or stalled at home elsewhere (not one found loose or kept for debt). It can be brought here, or sent home to a home with a stall free. A groom leads it 20 miles a day; the fee is 10c plus 10c a day on the road, plus what the stable it leaves is owed, or less its unused board (`overworld-data.js SEND_*`, `sendTargets`, `sendMount`). On the road it is `horse_state "sent"` (`horse_at` the place it goes, `horse_arrive_day`, `horse_send_home`), with no neglect or night rolls. It arrives that night (`sentNight`) into the home stall, or boarded at the stable from that day with its board owed from then on, and a notice says so. The map card, the tile page and Holdings show it on the road. Tests: `test_mount_roster.js`, play script `mount_send_for.json`.
  - **C8a. Built 2026-12-08.** Leading a second mount: the roster record with `with` set is the led one, at most one (`mount-data.js syncLed`, `takeLead`, `leaveLed`, `releadHere`). On a tile, "Take X on a lead rein" leads the mount there, from a tether or out of a stable for its bill; a kept one comes at half bond. "Tether X here" lets it go. While leading, the pace is the slower kind's, the trusted pace needs both trusted (`mount_led_trust`), and the lead drags 10% on a road or track and 25% off them (`calendar.txt travel_step`, `overworld-data.js travelPlan`). An inn bills both (`horse_rate_here`). At an entrance both are left and both come back together (`horse_leave`, `horse_rejoin`); swapping, boarding or stalling the ridden one keeps the led one at the player's side (`mount_keep_lead`), and with none ridden the led one is ridden. Tests: `test_mount_roster.js`, play scripts `mount_lead_take`, `mount_lead_travel`.
  - **C8b. Built 2026-12-08.** The led mount's bags are a second container, Lead Bags (`gear_catalog.json`, gen_gear; `stow_lead_bags_*`, open while `mount_led_on`), shown as "Ash's saddlebags" and sized by its kind (`inventory.js containerOf`). Its contents move to and from the record when the lead is taken up, let go, switched or lost (`mount-data.js bagsToLead`, `bagsFromLead`). Care works by switching: "Saddle Ash and lead Bramble instead" on the map tile, at the camp picket and in the stable yard (`calendar.txt mount_switch`, `switchLed`), so the existing grooming, feeding and shoe options reach either mount. In a fight on the roads (`combat.txt fight_cleanup`, `ow_on`) the led mount tears loose half the time (drawn from the clock, replay-safe); an Animal Handling check, DC 12, catches it or it bolts, loose and known near this tile (`boltLed`), and the map page's swap then search finds it. Tests: `test_mount_roster.js`, play scripts `mount_lead_switch`, `mount_lead_fight_loose`. **Piece C is complete.**
- **D. Built 2026-12-08, as three horse breeds instead** (the designer's call: donkeys and mules wait). New rows in `mount-data.js`: the hill pony (58/50 road pace, 300 lb bags, board 1/1, alone 0.5), the Broadmead cob (54/46, 640 lb, board 2/3, alone 0.75) and the courser (42/36, 320 lb, board 2/3, alone 1.5). A new row field, `rough`, is a mile off the road as a percent of a road mile while mounted, in place of the ground's 200: horse 200, pony 130, cob 200, courser 260 (24 / 18 / 26 / 26 minutes a mile off the road). `travelPlan` reads it from the row, `travel_step` from the stat `horse_rough`; leading takes the larger. Sold at (`horse_dealer.txt hd_make`, `pen_kind`): the Barleycross rail and the Longfold Fair a pony some five-day blocks (17 / 18 silver marks, 15 / 16 on a bargain) and a horse the others; the Remount Yard (after The Mare on the Down) a cob (42, fixed); the Wagoner's Rest a courser (68, 60 on a bargain). Dealers buy back at about half the lowest price: pony 8, horse 15, cob 20, courser 30. The breed shows on the mount's card and in Holdings (word `breed`, stat `mount_breed`). Whistle reach is 0.8 for every breed.
  - **Later, if donkeys or mules come back:** easy to get (most village markets, a few silver marks), cheaper to board, haulers rather than riders.
- **E.** The kind rules that limit play: rider size, places it can't enter, stables that won't take it.
- **F.** Kinds with their own features, one at a time: a warhorse in fights, a large dog, a camel, an elephant, a unicorn. Each needs its own design pass. A mount in a fight is new to the fight engine (`COMBAT_ENGINE_PLAN.md`).

### Decided 2026-12-08

- **The player owns up to 3 mounts.**
- **Two or more mounts can be out in the wild at once,** e.g. one tethered at the barrow while the player rides another. The nightly roll, the search, the stable hold, the warnings and the map pin run for each record.
- **The donkey and the mule come first** after the horse (piece D).
- **Where a spare mount waits** (decided with the designer 2026-12-08; built in piece C or after). The aim: a player half the world away for months never loses a mount by surprise.
  - **The player's homes never sell a mount.** The Pellam farm (once `pf_owned`) boards free, the farmhands feeding; 2 mounts until a farm upgrade adds room. The Lantern Lane holding gets a **stable upgrade** (same pending/ready-day system as the bed, tub, hearth and storage): a back-court mews with 2 stalls and a lane boy paid 1c a day a mount. His wage runs up as a bill settled on coming home; nothing is ever lost to it.
  - **A town stable holds a purse,** not a count of paid days: the player leaves any sum and the board is drawn from it daily. Any stable can top up another's purse by the stablers' post, for a small fee (like the letter of credit). A notice reaches the player when a purse runs low and when it is spent. A mount boarded on a paid purse is held **30 days** once the purse is spent before the stable sells it; the 10-day hold stays for a horse the stable found or took for unpaid board.
  - **Sending for a mount:** at any stable, pay to have a mount brought to that stable or sent home (Lantern Lane, the farm). The fee goes by distance and the mount arrives after days on the road.
  - **Bond never drops** while a mount waits at a stable or a home. Neglect (step 6) stays for a mount left in the wild.
  - **Seeing the bills:** every purse, bill and the day it runs out shows in the Holdings panel, opened from the rail anywhere. Built 2026-12-08 for the one horse: `holdingspanel.js` has a Mounts tab (where, owed, when a stable keeps or sells it), a No. 7 Lantern Lane tab and an Owed table on Summary; the rail button shows for any of them and its badge counts the mounts a stable will keep or sell within 3 days. Piece C adds a row per mount and the purses.
- **Leading a second mount** (decided 2026-12-08): ride one and lead at most one; a third waits somewhere. The led mount's saddlebags can be used (a donkey as a pack animal). Pace is the slower mount's +10% on roads, +25% off them. Both eat and both are billed at an inn. In a fight the led mount may break loose: an Animal Handling check after it says whether it stays near or bolts (step 4 rules). Both are left at a place the mounts can't enter, each with its own nightly roll. The trusted pace needs both at bond 6+.

## Battlefield terrain: new types

The fight lanes already have `difficult_terrain`, `chokepoint`, `high_ground`, `cover`, `water` and `fire`, plus `web` and `grease`, which only spells lay down (`COMBAT_ENGINE_PLAN.md`). Each new type would be one more `combat_terrainN_type` value, so a scene can place it with the `fixed` layout or let the random layouts roll it. Logged 2026-12-06 from the Ashstone Barrow rat fights.

- **Ice / slick ground (Implemented).** Moving into or through the space calls for a DEX save or you fall Prone, the same check Grease makes. Read Grease's rules first so the two share one code path. Ice may also make the space difficult terrain.
- **Darkness / dim light.** Attacks past a set range have disadvantage unless the attacker has a light or darkvision. A torch or the Light spell lifts it. Suits barrows and caves.
- **Hazard edge (pit, ledge, river).** A creature shoved off the edge takes falling damage or is out of the fight. It works with Shove and Prone.
- **Breakable cover.** Cover with a few HP. When it breaks it becomes difficult terrain.
- **Gas / spores.** A creature that starts its turn in the space makes a CON save or is Poisoned.
- **Deep water.** Swimming moves at half speed, worse in heavy armour, and goes further than `water`'s Wet.
- **Unstable rubble.** Spend an action to bring it down and block a lane, which turns that lane into a chokepoint or a wall.
- **Cramped ceiling.** Large or reach weapons take a penalty, and nothing can fly.

## Sleep spell

The game has no Sleep spell (a 1st-level wizard, sorcerer and bard spell). Logged 2026-12-07 from the Ashstone Barrow skeletons.

- Follow the 2024 rules: a 5-foot sphere of creatures makes a WIS save; a creature that fails is Incapacitated, and Unconscious at the end of its next turn unless it passes again. Damage or a shake wakes it.
- Creatures that don't sleep, or that are immune to Exhaustion, pass automatically. That covers every undead in the enemy library (skeletons, zombies, the wight, lacedons) and elves.
- Check first how far the engine already handles an Unconscious enemy (attacks against it have advantage, a hit from close by is a critical).

## Bone Shard: the skeletons' drop, into the potion system

The Nine Court plan (`quests/THE_NINE_COURT_PLAN.md`, "The supply") makes the bone of destroyed leyline skeletons one of the Court's two ingredients, with black myrrh-gum. It was "bone ash" until the designer retconned it to Bone Shard (2026-12-07); the Lyra quest, the quest log, the Factor's journal, the plan and the board now say bone shard. The item and the barrow skeletons' drop are built (2026-12-07): one shard a skeleton, gathered with no check, Ambrose and Tomlin buy it at 10c (my price), 0.1 lb. What is left is the potion system.

- **The item:** Bone Shard (`bone_shard`). Splinters of bone veined with violet, left when a leyline skeleton is destroyed; the name alone sets it apart from ordinary bone (the designer). The icon: `ICONS/Item/Miscellaneous_item/Alchemy/Ingredient/Divine_Bone_Shard_Item_Icon.png` (and `_Unfaded.png`).
- **Link it into the potion system:** it is an alchemy ingredient as well as the Court's. Decide the recipes that use it (`ALCHEMY_CRAFTING_REFERENCE.md`), and whether the price changes once it has a use.
- **The Myrrhcap goes with it** (built 2026-12-07): the Court's other ingredient. A pale mushroom glowing faint blue that weeps a black gum, harvested in the barrow's Emerald Artery (Nature DC 12, 3 or 1, once per refill); the Court renders black myrrh-gum from it. Ambrose and Tomlin buy it at 12c (my price), 0.1 lb, icon `FOOD_Glowcap_Mushroom_Unfaded_Icon.png`. It needs recipes too, likely paired with the Bone Shard.
