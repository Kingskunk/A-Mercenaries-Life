# Equipment & Items Reference — The Carrion Company

A comprehensive developer and lore reference for every wearable, equippable, and carried item in the codebase, detailing item IDs, descriptions, acquisition sources, slots, and exact mechanical effects.

---

## ◈ How the Equipment System Works

- **Tradeable items are defined in `tools/gear_catalog.json`.** Prices, names, hints, dossier text, optional seller quotes and shop stock live there, and `node tools/gen_gear.js` writes the loadout branches, dossier lines, inventory entries and shop menus from it (see `quest/GAMEPLAY_MECHANICS_RULES.md`). The tables below describe the items; the catalog is what the game is built from.

- **Every worn slot has traits (`equipment.txt` `garment_traits`).** Percent cuts to the cold, rain and heat parts of outdoor exposure, and an optional ability-score bonus. Older hand-written worn items are listed first (only the ones whose own text promises weather protection have numbers: Talia's cloak and deck boots, Brant's boots, the four origin cloaks); catalog items are generated from `traits` in `tools/gear_catalog.json`. **Equipment bonuses to the same ability score do not stack**: `startup.txt` `recalculate_equipment_bonuses` keeps the highest one per stat (the attuned Hearthstone's +1 CON counts as one), and the six scores hold base + timed boon + equipment. See section 15.
- **Id-Driven State Machine:** All paper-doll slots and weapons derive their display and combat properties from persistent string IDs (e.g., `equipped_weapon_id`, `equipped_head_id`, `equipped_neck_id`).
- **Idempotent Recomputations:** Changing equipment triggers idempotent recompute subroutines (`recalculate_armor_class`, `apply_weapon_loadout`, `apply_head_loadout`, etc.). No stat is nudged with bare `*set +N` operations, ensuring complete refresh and replay safety.
- **Starting Snapshot Mechanism:** At enlistment/chargen, the player's initial weapon and armor choices are permanently saved to `starting_weapon_*` and `starting_armor_*`. Players can switch back to their starting equipment at any time from the dossier.
- **Starting kit, unified (2026-10-12, the user's call, after Baldur's Gate 3):** there is no armor choice at enlistment any more. The class is known only at the dawn trial, so the muster leaves Simple Clothes on you and `equipment.txt grant_class_armor` issues the class armor then (and refreshes the `starting_armor*` snapshot): **Fighter** Scale Mail (AC 13 + DEX max 2, `brigandine` type), **Rogue, Bard and Ranger** Leather Armor (AC 11 + DEX), **Barbarian** Barbarian Clothes (cloth, so Unarmored Defense applies), **Wizard and Warlock** Simple Clothes (cloth, AC 10 + DEX; Mage Armor and Armor of Shadows work). Every character also starts in the same plain **Cloak** (`starting_cloak`, cold -40%, rain -40%) and **Boots** (`starting_boots`). The hands and belt are one plain pair too (**Gloves**, **Leather Belt**: `starting_gloves`, `starting_belt`), and **nobody starts with headwear** (`equipped_head_id` "none", a Bare Head; caps, hats and helms are shop stock, and the swap menus offer "Take off your ..." as the way back). The rows below for the old muster armors (Studded Gambeson, Scaled Coat, Leather Jerkin, Scout Wraps, Scholar's Robe, Canvas Jacket, Travel Coat) and the three origin cloaks and boots are no longer issued at enlistment; the ones sold in shops stay as shop stock.
- **Starting weapons, unified (2026-10-12, the user's call):** the weapon choice is gone too. `equipment.txt grant_class_weapons` issues one kit per class at the dawn trial (the muster leaves you unarmed): **Fighter** a Longsword (1d8 slashing, 1d10 in two hands), a shield and a Spear (1d6, 1d8 in two hands) in the sidearm slot; **Barbarian** a two-handed **Broadaxe** (1d12 slashing, no shield) and the Spear; **Wizard and Warlock** a Quarterstaff (1d6, 1d8 in two hands; no sidearm since 2026-11-24); **Rogue, Bard and Ranger** a Shortbow and a Dagger. Every dagger is just **Dagger** (1d4 piercing, finesse, one weapon, not a pair), the spear is **Spear**, the hand crossbow is **Crossbow**, the recurve shortbow is **Shortbow**, the arming sword and falchion are **Longsword**, and the iron-shod quarterstaff is **Quarterstaff**. The prose of the old picks is told once when the kit is issued (`dawn_trial.txt kit_prose`). The Twin Daggers, Slim Dagger, Matched Dagger, Bodkin Dagger, Trench Dagger, Falchion and Broadaxe rows are no longer issued; the Hooked Broadaxe (`felling_axe`) stays as an item only.
- **Magic Item Attunement:** Attuned items bind to a limited attunement pool (`max_attunement_slots = 5`). Bonuses only apply while `attuned = true`. Attuning to wearable relics automatically equips them to their physical slot.
- **Sidearm Swapping:** Characters can carry a secondary sidearm (`equipped_sidearm_id`). Calling `swap_active_sidearm` instantaneously swaps the primary main-hand weapon with the sidearm.
- **Two-Handed Weapon / Shield Exclusivity:** Equipping a two-handed weapon (`weapon_hands = "two_handed"`) automatically stows the shield (`shield_equipped = false`). Switching back to a one-handed weapon automatically restores the player's prior shield stance (`wants_shield_equipped`).
- **Economic Scale & Denominations:**
  - **10 Copper Bits (c) = 1 Silver Mark (s)**
  - **10 Silver Marks (s) = 1 Gold Crown (g) = 100 Copper Bits**
  - **The Laborer Anchor:** unskilled dock or hauling work pays about **1 Copper Bit an hour**, **8 to 10 Copper Bits** for a full hard day (`QUEST_DESIGN_RULES.md`). A journeyman smith or tailor earns about 18c a day; trading nets the player 20 to 30c a day.
  - **Priced by labor and materials:** a mundane item costs the days a craftsperson needs to make it, at a skilled rate, plus its materials and a modest markup; it is not priced by its AC or damage, so two pieces with the same numbers can cost different sums (the studded gambeson and the iron chain shirt). Magic items with an ability-score bonus follow the tailor's floor in section 15 (750c for +1, 2,500c for a bare +2).

---

## 1. Weapons & Sidearms

Primary weapons and secondary sidearms can be equipped in the main-hand or stored in the sidearm slot. Finesse weapons dynamically use the higher of Strength or Dexterity for both attack rolls and damage modifiers, and qualify for Rogue Sneak Attack. Prices are locked by damage die, grip, and martial category.

| Item ID | Item Name | Category & Grip | Base Damage | Acquisition & Retail Cost | Mechanical Effects |
|---|---|---|---|---|---|
| `starting` | **Class weapon** | By class | By class | Issued free at the dawn trial (`equipment.txt grant_class_weapons`); not sold | **Fighter** Longsword (1d8 slashing, 1d10 in two hands), a shield and the Spear sidearm; **Barbarian** Broadaxe (1d12 slashing, two-handed, heavy) and the Spear sidearm; **Wizard and Warlock** Quarterstaff (1d6 bludgeoning, 1d8 in two hands); **Rogue, Bard and Ranger** Shortbow (1d6 piercing) and the Dagger sidearm. |
| `ash_spear` / `matched_dagger` | **Spear** / **Dagger** (class sidearms) | One-Handed Reach Melee / One-Handed Finesse | `1d6 piercing` (1d8 in two hands) / `1d4 piercing` | Issued with the class weapon; not sold | The Spear is a reach weapon; the Dagger is finesse. |
| `felling_axe` / `hand_crossbow` | **Broadaxe** / **Crossbow** (older ids) | Two-Handed Melee / One-Handed Ranged | `1d12 slashing` / `1d6 piercing` | Not issued or sold any more | Still handled in `equipment.txt` as a main weapon or a sidearm. |
| `longshade_quarterstaff` | **Ash Quarterstaff** | One-Handed Melee | `1d6 bludgeoning` | Roan's workshops (Timbermouth) — **1s 5c**; general stores 50% | Plain blunt weapon of straight-grained Longshade ash (STR-based), one-handed, so it pairs with a shield. Versatile: 1d8 in two hands (no shield, not Dueling; 2026-11-25). |
| `longshade_spear` | **Spear** | One-Handed Reach Melee | `1d6 piercing` | Roan's workshops (Timbermouth) — **2s**; general stores 50% | Reach weapon (STR-based, `weapon_type "reach"`): can attack from Close as well as Engaged. Versatile: 1d8 in two hands (no shield, not Dueling; 2026-11-25). |
| `longshade_shortbow` | **Shortbow** | Two-Handed Ranged | `1d6 piercing` | Roan's workshops (Timbermouth) — **3s 5c**; general stores 50% | Ranged weapon (DEX-based). Two-handed. Triggers Rogue Sneak Attack (+1d6). |
| `timber_axe` | **Battleaxe** (martial) | One-Handed Melee | `1d8 slashing` | Halda's Forge (Port Valen); Master Torvald's Smithy (Alderford); The Anvil & Bit (Hartwell) — **5s 5c**; smiths 50%, pawnbroker 35% | One-handed war axe (STR-based). Compatible with off-hand shields and Dueling Fighting Style (+2 damage). Versatile: 1d10 in two hands (no shield, not Dueling; 2026-11-25). |
| `stiletto` | **Stiletto** | One-Handed Finesse | `1d4 piercing` | Halda's Forge (Port Valen); Master Torvald's Smithy (Alderford); The Anvil & Bit (Hartwell) — **2s**; smiths 50%, pawnbroker 35% | Refined file-steel thrusting blade. Finesse (STR or DEX). Triggers Rogue Sneak Attack (+1d6). |
| `longsword` | **Longsword** (martial) | One-Handed Melee | `1d8 slashing` | Halda's Forge (Port Valen); The Anvil & Bit (Hartwell) — **10s**; smiths 50%, pawnbroker 35% | Straight double-edged blade (STR-based). Versatile: 1d10 in two hands (no shield, not Dueling; 2026-11-25). |
| `rapier` | **Rapier** (martial) | One-Handed Finesse | `1d8 piercing` | Halda's Forge (Port Valen); The Anvil & Bit (Hartwell) — **12s**; smiths 50%, pawnbroker 35% | Finesse; a Rogue is trained in it. |
| `scimitar` | **Scimitar** (martial) | One-Handed Finesse | `1d6 slashing` | Halda's Forge (Port Valen) — **7s**; smiths 50%, pawnbroker 35% | Finesse; a Rogue is trained in it. |
| `shortsword` | **Shortsword** (martial) | One-Handed Finesse | `1d6 piercing` | Master Torvald's Smithy (Alderford); The Anvil & Bit (Hartwell); the Old Levy Store (Addercombe) — **6s**; smiths 50%, pawnbroker 35% | Finesse; a Rogue is trained in it. |
| `warhammer` | **Warhammer** (martial) | One-Handed Melee | `1d8 bludgeoning` | Master Torvald's Smithy (Alderford); The Anvil & Bit (Hartwell) — **5s 5c**; smiths 50%, pawnbroker 35% | STR-based. Versatile: 1d10 in two hands (no shield, not Dueling; 2026-11-25). |
| `greataxe` | **Greataxe** (martial) | Two-Handed Melee | `1d12 slashing` | Master Torvald's Smithy (Alderford) — **9s 5c**; smiths 50%, pawnbroker 35% | Two-handed (Great Weapon Fighting applies). Heavy: disadvantage below STR 13 (2026-11-25). |
| `mace` | **Mace** | One-Handed Melee | `1d6 bludgeoning` | Master Torvald's Smithy (Alderford); The Anvil & Bit (Hartwell); the Old Levy Store (Addercombe) — **2s 5c**; smiths 50%, pawnbroker 35% | Simple weapon. |
| `handaxe` | **Handaxe** | One-Handed Melee | `1d6 slashing` | Marlow's General Store (Timbermouth); the Old Levy Store (Addercombe) — **1s 5c**; smiths 50%, pawnbroker 35%, general stores 50% | Simple weapon. Thrown (from the fight's Throw button, 2026-11-25). |
| `longbow` | **Longbow** (martial) | Two-Handed Ranged | `1d8 piercing` | Roan's workshops (Timbermouth); the Esthorpe archery lodge — **9s**; general stores 50%, pawnbroker 35% | Ranged, long reach; takes fire and ice arrows. Heavy: disadvantage below DEX 13 (2026-11-25). |
| `greatsword` | **Greatsword** (martial) | Two-Handed Melee | `2d6 slashing` | Halda's Forge (Port Valen) — **15s**; smiths 50%, pawnbroker 35% | Rolls two dice (four on a critical); Great Weapon Fighting rerolls each. Heavy: disadvantage below STR 13 (2026-11-25). |
| `morningstar` | **Morningstar** (martial) | One-Handed Melee | `1d8 piercing` | Master Torvald's Smithy (Alderford) — **5s 5c**; smiths 50%, pawnbroker 35% | STR-based (2026-12-02). |
| `flail` | **Flail** (martial) | One-Handed Melee | `1d8 bludgeoning` | The Anvil & Bit (Hartwell) — **5s**; smiths 50%, pawnbroker 35% | STR-based (2026-12-02). |
| `war_pick` | **War Pick** (martial) | One-Handed Melee | `1d8 piercing` | The Anvil & Bit (Hartwell) — **4s 5c**; smiths 50%, pawnbroker 35% | STR-based. Versatile: 1d10 in two hands (PHB'24; 2026-12-02). |
| `sickle` | **Sickle** | One-Handed Melee | `1d4 slashing` | Marlow's General Store (Timbermouth) — **1s 2c**; general stores 50%, pawnbroker 35% | Light (2026-12-02). |
| `light_hammer` | **Light Hammer** | One-Handed Melee | `1d4 bludgeoning` | Master Torvald's Smithy (Alderford) — **1s 5c**; smiths 50%, pawnbroker 35% | Light, Thrown (2026-12-02). |
| `javelin` | **Javelin** | One-Handed Melee | `1d6 piercing` | Roan's workshops (Timbermouth); the Old Levy Store (Addercombe) — **6c**; general stores 50%, pawnbroker 35% | Thrown (2026-12-02). |
| `greatclub` | **Greatclub** | Two-Handed Melee | `1d8 bludgeoning` | Roan's workshops (Timbermouth) — **1s**; general stores 50%, pawnbroker 35% | Two-handed, not Heavy (PHB'24; 2026-12-02). |
| `dart` | **Dart** | One-Handed Finesse | `1d4 piercing` | Hollis & Daughters (Port Valen) — **2c**; general stores 50% | Finesse, Thrown. It also swings in melee like a dagger, because a thrown weapon here is a melee weapon you can throw (2026-12-02). |
| `light_crossbow` | **Light Crossbow** | Two-Handed Ranged | `1d8 piercing` | the Esthorpe archery lodge — **7s**; general stores 50%, pawnbroker 35% | DEX-based, long reach. Loading is not modelled; bolts are uncounted (2026-12-02). |
| `pike` | **Pike** (martial) | Two-Handed Reach | `1d10 piercing` | Master Torvald's Smithy (Alderford) — **3s**; smiths 50%, pawnbroker 35% | Heavy, Reach: strikes one band further (2026-12-02). |
| `glaive` | **Glaive** (martial) | Two-Handed Reach | `1d10 slashing` | The Anvil & Bit (Hartwell) — **7s**; smiths 50%, pawnbroker 35% | Heavy, Reach (2026-12-02). |
| `halberd` | **Halberd** (martial) | Two-Handed Reach | `1d10 slashing` | Halda's Forge (Port Valen) — **8s**; smiths 50%, pawnbroker 35% | Heavy, Reach (2026-12-02). |
| `heavy_crossbow` | **Heavy Crossbow** (martial) | Two-Handed Ranged | `1d10 piercing` | Halda's Forge (Port Valen) — **13s**; smiths 50%, general stores 50%, pawnbroker 35% | Heavy: disadvantage below DEX 13. Loading not modelled; bolts uncounted (2026-12-02). |
| `longsword_plus1` / `rapier_plus1` / `dagger_plus1` / `mace_plus1` / `shortbow_plus1` / `greataxe_plus1` | **Longsword +1**, **Rapier +1**, **Dagger +1**, **Mace +1**, **Shortbow +1**, **Greataxe +1** | as the plain weapon | as the plain weapon | Quest rewards only, sold nowhere (one of them, picked by class, in the Ashstone Barrow's Gilded Reliquary, 2026-12-07); **90s 0c** retail; smiths 50%, pawnbroker 35% | Magic +1 to attack and damage rolls, and magical against nonmagical-weapon resistance (2026-12-02). |
| `ice_spiked_greatclub` | **Ice Spiked Greatclub** | Two-Handed Melee | `1d8 bludgeoning` | Quest reward only, sold nowhere (the young frost giant's club at the Ashstone Barrow's Glacier's Spine, 2026-12-07); **150s** retail; smiths 50%, pawnbroker 35% | Magic +1 to attack and damage; every hit adds 1d4 cold as its own packet (loadout bonusDamage); a critical hit stuns a target still standing for its next turn (loadout critStun). |
| `flimsy_jeweled_dagger` | **Flimsy Jeweled Dagger** | One-Handed Finesse | `1d4 piercing` | Not sold: found in Wolves of Langston chapter 4 — pawnbroker 35%, general stores 50% (**5c** retail) | Light, Thrown. Built for show. |
| `scrapling_claw_weapon` | **Scrapling Claw** | One-Handed Melee | `1d4 bludgeoning` | Not sold: Roi binds it for you in Wolves of Langston chapter 3 — pawnbroker 35% (**4s** retail) | Magic for 7 days after it is made (`magic_until_scrapling_claw_weapon`). Keep tag until `wol_chapter_6_complete`. |
| `moonshard` | **Moonshard** | One-Handed Finesse | `1d4 piercing` | Not sold: Wolves of Langston chapter 4 — pawnbroker 35% (**10s** retail) | Magic; casts Light while in hand (it lights the Singing Tunnel at Redvein). Keep tag until `wol_chapter_6_complete`. |
| `maul` | **Maul** (martial) | Two-Handed Melee | `2d6 bludgeoning` | Master Torvald's Smithy (Alderford) — **7s 5c**; smiths 50%, pawnbroker 35% | Rolls two dice (four on a critical); Great Weapon Fighting rerolls each. Heavy: disadvantage below STR 13 (2026-11-25). |
| `road_club` | **Wooden Club** | One-Handed Melee | `1d4 bludgeoning` | Not sold: dropped by robbers on the road (a robber with a club, 40%) — pawnbroker 35%, Roan's Wheel Shop 50% (**5c** retail) | A plain knotted club banded with iron at the head. |
| `rough_spear` | **Rough Spear** | One-Handed Reach Melee | `1d6 piercing` | Dropped by robbers on the road (a robber with a spear, 40%); sold at the Old Levy Store (Addercombe) — **1s 2c**; pawnbroker 35%, general stores 50% | A straight ash pole with a wired-on iron head. Reach (STR-based): can attack from Close. Versatile: 1d8 in two hands (no shield, not Dueling; 2026-11-25). |
| `cord_sling` | **Cord Sling** | One-Handed Ranged | `1d4 bludgeoning` | Dropped by robbers on the road (a robber with a sling, 40%); sold at the Old Levy Store (Addercombe) — **4c**; pawnbroker 35%, general stores 50% | Braided cord and a leather pouch for throwing stones. |
| `hunting_bow` | **Hunting Bow** | Two-Handed Ranged | `1d6 piercing` | Dropped by robbers on the road (a robber with a bow, 40%); sold at the Esthorpe archery lodge — **3s**; pawnbroker 35%, general stores 50% | A plain yew stave with a waxed string. |

---

## 2. Off-Hand Shields

| Item ID | Item Name | Slot | Acquisition / Cost | Mechanical Effects |
|---|---|---|---|---|
| `has_shield` / `shield_equipped` | **Oak Shield / Buckler** | Off-Hand | Issued to a Fighter at the dawn trial; sold at Halda's Forge (Port Valen), Master Torvald's Smithy (Alderford) and The Anvil & Bit (Hartwell) — **3s** | **+2 Armor Class (AC)** when strapped on. Can be toggled on/off in the dossier. Automatically stows if a two-handed weapon is drawn. Enables Fighter *Protection* Fighting Style. |

---

## 3. Torso Armor

Torso armor sets the character's base AC through `equipment.txt apply_armor_loadout` (`armor_base_ac`, `armor_dex_cap`, `armor_tier`), read by `recalculate_armor_class`. Every armor below is in `tools/gear_catalog.json`; prices are set by craft labor and materials (several days of a journeyman's work at about 18c a day, plus iron, leather or cloth), not by AC. Medium armor caps DEX at +2; heavy armor ignores DEX and needs heavy-armor training. Table regenerated from the catalog 2026-12-08.

| Item ID | Armor | Tier | AC | Weight | Retail | Sold at | Bought back by (of retail) | Notes |
|---|---|---|---|---|---|---|---|---|
| `linen_tunic` | **Linen Tunic** | Cloth | `AC 10 + DEX` | 2 lb | **3s 0c** (30c) | The Gilt Needle (Port Valen); The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow) | tailors 40% |  |
| `wool_doublet` | **Wool Doublet** | Cloth | `AC 10 + DEX` | 3 lb | **6s 0c** (60c) | The Gilt Needle (Port Valen); The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow) | tailors 40% |  |
| `greatcoat` | **Greatcoat** | Cloth | `AC 10 + DEX` | 6 lb | **8s 0c** (80c) | The Awl & Fleece (Hartwell); The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow) | tailors 40% |  |
| `raincoat` | **Raincoat** | Cloth | `AC 10 + DEX` | 5 lb | **9s 0c** (90c) | The Awl & Fleece (Hartwell); The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow) | tailors 40% |  |
| `poisoners_robes` | **Poisoner's Robes** | Cloth | `AC 10 + DEX` | 3 lb | **90s 0c** (900c) | not stocked (quest or unique) | tailors 40%, pawnbroker 35% | +1d4 to the poison damage of your spells. |
| `court_coat` | **Envoy's Court Coat** | Cloth | `AC 10 + DEX` | 4 lb | **290s 0c** (2900c) | The Gilt Needle (Port Valen) | tailors 40% | +2 CHA; see section 15. |
| `padded_armor` | **Padded Armor** | Light | `AC 11 + DEX` | 8 lb | **5s 5c** (55c) | Roan's workshops (Timbermouth); the Old Levy Store (Addercombe) | general 50%, pawnbroker 35% |  |
| `leather_armor` | **Leather Armor** | Light | `AC 11 + DEX` | 10 lb | **7s 5c** (75c) | Roan's workshops (Timbermouth); Ashrun Holt hide yard (Timbermouth) | general 50%, pawnbroker 35% |  |
| `studded_leather` | **Studded Leather** | Light | `AC 12 + DEX` | 13 lb | **11s 0c** (110c) | Roan's workshops (Timbermouth); the Old Levy Store (Addercombe) | general 50%, pawnbroker 35% |  |
| `hide_armor` | **Hide Armor** | Medium | `AC 12 + DEX, max +2` | 12 lb | **3s 0c** (30c) | the Old Levy Store (Addercombe); Ashrun Holt hide yard (Timbermouth) | general 50%, pawnbroker 35% | Cheapest armor; crude laced hides. |
| `brigandine` | **Studded Gambeson** | Medium | `AC 13 + DEX, max +2` | 20 lb | **14s 0c** (140c) | Halda's Forge (Port Valen, Middle Ward); The Anvil & Bit (Hartwell); the Old Levy Store (Addercombe) | smiths 50%, pawnbroker 35% |  |
| `chain_jack` | **Iron Chain Shirt** | Medium | `AC 13 + DEX, max +2` | 20 lb | **20s 0c** (200c) | Halda's Forge (Port Valen, Middle Ward); The Anvil & Bit (Hartwell); the Old Levy Store (Addercombe) | smiths 50%, pawnbroker 35% | About half a full hauberk's rings, so about half Chain Mail's price. |
| `scale_mail` | **Scale Mail** | Medium | `AC 14 + DEX, max +2` | 45 lb | **26s 0c** (260c) | Master Torvald's Smithy (Alderford); the Old Levy Store (Addercombe) | smiths 50%, pawnbroker 35% |  |
| `breastplate` | **Breastplate** | Medium | `AC 14 + DEX, max +2` | 20 lb | **40s 0c** (400c) | The Anvil & Bit (Hartwell) | smiths 50%, pawnbroker 35% |  |
| `half_plate` | **Half Plate** | Medium | `AC 15 + DEX, max +2` | 40 lb | **75s 0c** (750c) | Halda's Forge (Port Valen, Middle Ward); The Anvil & Bit (Hartwell) | smiths 50%, pawnbroker 35% |  |
| `ring_mail` | **Ring Mail** | Heavy | `AC 14 (no DEX)` | 40 lb | **14s 0c** (140c) | Master Torvald's Smithy (Alderford) | smiths 50%, pawnbroker 35% | Rings sewn onto leather, far less work than mail. |
| `chain_mail` | **Chain Mail** | Heavy | `AC 16 (no DEX)` | 55 lb | **42s 0c** (420c) | Master Torvald's Smithy (Alderford); The Anvil & Bit (Hartwell) | smiths 50%, pawnbroker 35% |  |
| `splint_mail` | **Splint Mail** | Heavy | `AC 17 (no DEX)` | 60 lb | **60s 0c** (600c) | Halda's Forge (Port Valen, Middle Ward); The Anvil & Bit (Hartwell) | smiths 50%, pawnbroker 35% | Strips riveted to a backing: less work than Half Plate, so it costs less (2026-12-08). |
| `plate_harness` | **Iron Plate Harness** | Heavy | `AC 18 (no DEX)` | 65 lb | **150s 0c** (1500c) | Halda's Forge (Port Valen, Middle Ward) | smiths 50%, pawnbroker 35% | Full plate, months of master work. |

**Older armor ids** (`buff_coat` Scaled Coat, `leather` / `leather_cuirass`, `thief_leather` Leather Jerkin, `scout_wraps`, `cloth` / `scholars_cassock` Scholar's Robe, `reinforced_doublet` Canvas Jacket, `tailored_vest` Travel Coat, `traveling_cloak` Traveling Robes) are still handled in `equipment.txt` below the generated block (light armor AC 11 + DEX, or cloth AC 10 + DEX), but no shop sells them.

---

## 4. Headwear Slot (`equipped_head_id`)

Headwear is physical armor (+1 AC, counts as armor) or plain headwear (0 AC, weather traits only). Characters start bareheaded.

| Item ID | Item Name | Where & Retail Cost | Mechanical Effect |
|---|---|---|---|
| `torvald_hide_cap` | **Leather Watch Cap** | Master Torvald's Smithy (Alderford); the Old Levy Store (Addercombe) — **8c**; pawnbroker 35% | cold -10%, rain -5% |
| `straw_hat` | **Straw Hat** | The Awl & Fleece (Hartwell); The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow) — **8c**; tailors 40% | rain -5%, heat -35% |
| `wool_cap` | **Wool Cap** | The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow); Pennycook's General Store (Black Pike) — **1s 2c**; tailors 40% | cold -10% |
| `felt_hat` | **Felt Hat** | The Gilt Needle (Port Valen); The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow) — **2s**; tailors 40% | rain -15%, heat -25% |
| `torvald_iron_sallet` | **Iron Skullcap** | Halda's Forge (Port Valen); Master Torvald's Smithy (Alderford); the Old Levy Store (Addercombe) — **3s**; smiths 50%, pawnbroker 35% | +1 AC, Counts as Armor; rain -10%, heat +10% |
| `fur_cap` | **Fur Cap** | The Gilt Needle (Port Valen); The Awl & Fleece (Hartwell); Loomgate Drapery (Dunmow); Pennycook's General Store (Black Pike) — **3s**; tailors 40%, general store 50% | cold -20% |
| `rain_hood` | **Rain Hood** | The Awl & Fleece (Hartwell); The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow) — **3s**; tailors 40% | cold -10%, rain -25% |
| `jewelry_crescent_earrings` | **Crescent-Moon Earrings** | The Bright Setting (Port Valen) — **8s**; the jeweler 60%, pawnbroker 35% | Jewelry; no traits |
| `none` | **Bare Head** | Default | No headgear worn. |

**Older ids** still handled in `equipment.txt` but granted and sold nowhere: `arming_cap` Linen Cap, `camo_hood` Mottled Hood, `scholar_coif` Scholar's Cap (all 0 AC, cosmetic).

---

## 5. Cloaks Slot (`equipped_cloak_id`)

Worn over the shoulders. **Cloaks are mechanical:** each one cuts the cold, wet-weather and (for some) heat parts of outdoor exposure (`equipment.txt` `garment_traits`, or `traits` in the catalog).

| Item ID | Item Name | Where & Retail Cost | Mechanical Effect |
|---|---|---|---|
| `starting_cloak` | **Cloak** | Every character starts in it (`prologue/company_intake.txt`); the swap menu always offers it back | Cold -40%, rain -40%. |
| `wool_cloak` | **Wool Cloak** | The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow) — **3s 5c**; tailors 40% | cold -60%, rain -25%, heat +15% |
| `broadcloth_cloak` | **Traveler's Cloak** | The Gilt Needle (Port Valen); The Awl & Fleece (Hartwell); Loomgate Drapery (Dunmow) — **4s**; tailors 40% | cold -55%, rain -45% |
| `storm_cape` | **Storm Cape** | The Gilt Needle (Port Valen); The Awl & Fleece (Hartwell); Loomgate Drapery (Dunmow) — **4s 5c**; tailors 40% | cold -30%, rain -75% |
| `summer_duster` | **Summer Duster** | The Gilt Needle (Port Valen); Loomgate Drapery (Dunmow) — **5s**; tailors 40% | cold -10%, rain -30%, heat -60% |
| `winter_cloak` | **Winter Cloak** | The Gilt Needle (Port Valen); The Awl & Fleece (Hartwell); Loomgate Drapery (Dunmow); Pennycook's General Store (Black Pike) — **12s**; tailors 40%, general store 50% | cold -90%, rain -40%, heat +40% |
| `talia_oiled_cloak` | **Talia's Cloak** | Talia's Shed (Alderford) — Quest Reward (Priceless) | Heavy oil-dark cloak saturated with mutton tallow and neatsfoot dubbin to repel salt spray and marsh rot. **Cold -50%, wet -80%** (the best against rain and storms). Awarded alongside the river crossing protection (`prep_waterproof_gear`). |
| `none` | **None** | Default | Bare shoulders. |

**Older ids** still handled but granted and sold nowhere: `wool_mantle` Wool Mantle (cold -65%, rain -30%), `camo_cloak` Mottled Cloak (cold -40%, rain -40%), `weather_cloak` Marcher Weather Cloak (cold -30%, rain -65%).

---

## 6. Handwear Slot (`equipped_hands_id`)

Gloves and wraps. Swap from the inventory panel: the starting gloves are always on offer, and Rorik's wraps come back once you have swapped them out.

| Item ID | Item Name | Where & Retail Cost | Mechanical Effect |
|---|---|---|---|
| `starting_gloves` | **Gloves** | Every character starts in them | No traits. |
| `lined_gloves` | **Lined Gloves** | The Gilt Needle (Port Valen); The Awl & Fleece (Hartwell); The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow); Pennycook's General Store (Black Pike) — **3s**; tailors 40%, general store 50% | cold -20% |
| `leather_gloves` | **Leather Gloves** | The Awl & Fleece (Hartwell); The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow) — **3s 5c**; tailors 40% | cold -10%, rain -15% |
| `scholar_gloves` | **Lamplight Gloves** | The Gilt Needle (Port Valen) — **75s**; tailors 40% | +1 INT (while worn) |
| `masters_gloves` | **Spellseeker Gloves** | The Gilt Needle (Port Valen) — **250s**; tailors 40% | +2 INT (while worn) |
| `rorik_grip_wraps` | **Grip Wraps** | Veteran Rorik (`camp_night.txt`) / Outfitter — **8c** | Dense coils of tarred linen wound around palms and knuckles to protect against blistering and wet hilt slippage. Equippable cosmetic handwear. |
| `none` | **Bare Hands** | Default | Unwrapped hands. |

**Older ids** still handled but granted and sold nowhere: `leather_wraps` Leather Wraps, `archer_bracers` Archer Bracers, `scribe_gloves` Scribe's Gloves (cosmetic).

---

## 7. Waist Slot (`equipped_waist_id`)

Belts and sashes. They swap the same way as gloves (the starting belt, Rorik's campaign belt once swapped out).

| Item ID | Item Name | Where & Retail Cost | Mechanical Effect |
|---|---|---|---|
| `starting_belt` | **Leather Belt** | Every character starts in it | No traits. |
| `wool_sash` | **Wool Sash** | The Awl & Fleece (Hartwell); The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow) — **1s 5c**; tailors 40% | cold -15%, heat +10% |
| `rorik_campaign_belt` | **Campaign Belt** | Veteran Rorik (`camp_night.txt`) — Veteran Gift (Priceless) | Worn, heavy leather field belt reinforced with hammered iron rivets and a reinforced frog. Equippable cosmetic belt. |
| `sustaining_belt` | **Sustaining Belt** | Quest find only, sold nowhere (the bottom of the pool in the Ashstone Barrow's hidden cave mouth, Perception DC 20 on a dive, 2026-12-07); **100s** retail; pawnbroker 35% | Magic. Worn, the hunger clock runs slower: each day of meals stretches by max(1, CON modifier) days (`calendar.txt advance_time` scales the meal minutes by 2160 / (2160 + 1440 x days); the map walk in `overworldmap.js mealBurn` and the condition card in `index.html` match). |
| `grave_mantle` | **Draugr's Grave-Mantle** | Quest find only, sold nowhere (taken off the draugr in the Standing Stones, Deep Ashstone Barrow, 2026-12-15); **100s** retail; pawnbroker 35% | Magic cloak, weather as the wool cloak (cold 60, wet 25, heat -15). Once a day (`grave_mantle_day`), when damage drops the wearer in a fight that isn't non-lethal: a CON save, DC 5 + the damage, and he keeps standing at 1 HP (2 in a fight he can't die in, one above the rescue line). Radiant damage or a critical hit beats it without using it up. `combat.txt player_fortitude_check`, called from the five places the player loses HP. Icon: `ICONS/Generic/Grave_Mantle.png`. |
| `none` | **None** | Default | Bare waist. |

**Older ids** still handled but granted and sold nowhere: `soldiers_belt` Soldier's Belt, `scabbard_belt` Scabbard Belt, `satchel_harness` Satchel Harness (cosmetic).

---

## 8. Footwear Slot (`equipped_feet_id`)

Two quest boots carry their own weather traits because their own text promises it: **Talia's deck boots rain -30%** and **Brant's iron-heel boots rain -20%**.

| Item ID | Item Name | Where & Retail Cost | Mechanical Effect |
|---|---|---|---|
| `starting_boots` | **Boots** | Every character starts in them | No traits. |
| `wooden_clogs` | **Wooden Clogs** | Roan's workshops (Timbermouth) — **1s**; general stores 50% | rain -15% |
| `winter_boots` | **Winter Boots** | The Gilt Needle (Port Valen); The Awl & Fleece (Hartwell); Loomgate Drapery (Dunmow); Pennycook's General Store (Black Pike) — **5s**; tailors 40%, general store 50% | cold -25% |
| `waxed_boots` | **Rain Boots** | The Gilt Needle (Port Valen); The Awl & Fleece (Hartwell); The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow) — **6s**; tailors 40% | cold -10%, rain -25% |
| `hobnailed_boots` | **Hobnailed Boots** | The Awl & Fleece (Hartwell); Loomgate Drapery (Dunmow) — **6s 5c**; tailors 40% | cold -10%, rain -10% |
| `dancing_slippers` | **Swallowstep Shoes** | The Gilt Needle (Port Valen) — **75s**; tailors 40% | +1 DEX (while worn) |
| `talia_deck_boots` | **Talia's Deck Boots** | Talia's Shed (Alderford) — Quest Reward (Priceless) | Waterproofed leather deck boots, pitch- and wax-sealed river-tight against marsh damp. Equippable boots (**rain -30%**); awarded alongside river crossing protection (`prep_waterproof_gear`). |
| `brant_iron_heel_boots` | **Brant's Iron-Heel Boots** | Port Valen — Rotten Rib Quest (Brant), Quest Reward (Priceless) | Heavy bull-hide boots pitch-sealed against estuary damp, fitted with caulked iron heel-plates for slipway grip. Equippable boots (**rain -20%**). |
| `none` | **Bare Feet** | Default | Unshod feet. |

**Older ids** still handled but granted and sold nowhere: `marching_boots` Marching Boots, `scout_boots` Scout Boots, `riding_boots` Riding Boots (cosmetic).

---

## 9. Neckwear & Relics Slot (`equipped_neck_id`)

Characters start with nothing at the neck. The jeweler's pendants and necklaces are in section 16.

| Item ID | Item Name | Where & Retail Cost | Mechanical Effect |
|---|---|---|---|
| `wool_muffler` | **Wool Muffler** | The Gilt Needle (Port Valen); The Awl & Fleece (Hartwell); The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow); Pennycook's General Store (Black Pike) — **1s**; tailors 40%, general store 50% | cold -10% |
| `linen_scarf` | **Linen Scarf** | The Gilt Needle (Port Valen); The Shuttle & Bolt (Alderford); Loomgate Drapery (Dunmow) — **1s**; tailors 40% | heat -15% |
| `silk_neckcloth` | **Silvertongue Cravat** | The Gilt Needle (Port Valen) — **75s**; tailors 40% | +1 CHA (while worn) |
| `lesser_amulet_of_the_beast` | **Lesser Amulet of the Beast** | Quest reward, sold nowhere — pawnbroker 35% (**20s** retail) | Resistance to natural attacks from Beast creatures |
| `hearthstone_talisman` | **Torvald's Hearthstone Talisman** | Master Torvald (Alderford) — Quest Reward (Priceless Artifact) | Ancient dark furnace lodestone banded in cold-hammered iron on oxhide cord. When attuned (`hearthstone_attuned = true`), grants **+1 Constitution** (`constitution + 1`), recalculating maximum HP and Constitution modifier. Automatically equips to Neck when attuned. |
| `none` | **Bare Throat** | Default | No necklace or talisman worn. |

---

## 10. Rings Slot (`equipped_ring1_id`, `equipped_ring2_id`)

Both ring slots share the same item pool. The jeweler's rings are in section 16.

| Item ID | Item Name | Where & Retail Cost | Mechanical Effect |
|---|---|---|---|
| `toll_seal_ring` | **Officer's Signet Ring** | Black Sinks strongbox loot; the pawnbroker pays a fixed **8s** | Tarnished silver signet ring stamped with the three-headed imperial hawk. Physical proof of the fallen Meridian Empire's provincial customs post. Equippable on either ring finger. Worn, it lets the wearer cast **Guidance** (a character who already knows it gets nothing extra). |
| `althea_votive_ring` | **Althea's Stone Ring** | Chapel of Saint Althea — Pious Offering (**6c** temple donation) | Flat river stone drilled and bound in silver wire, offered by watermen before river crossings. **Worn in either ring slot: +1 Medicine** (`dice_engine.txt`). |
| `night_eye_ring` | **Night-Eye Ring** | Silt-Gate Vault strongbox, once ever (the first time it is opened) | Black horn polished smooth by many thumbs, a smuggler's ring. **Worn in either ring slot, the wearer sees in the dark** (`sees_in_dark`: no light needed, no darkness disadvantage, no ambush in the dark), the same as darkvision. Not attuned: the cost is one of the two ring slots. Unsellable. |
| `slipknife_ring` | **Slipknife Ring** | Three Crowns, the last scene, on every ending (Lyra gives it) | Broad, plain, dark metal, always warm. **Worn in either ring slot: +1 Armor Class and +1 to all saving throws.** Rare; wearing it is being attuned to it. AC is in `recalculate_armor_class` (and `equipment-panel.js`), saves in `combat_dice.txt` `combat_player_sync` and `dice_engine.txt` `roll_d20_check`. Unsellable. |
| `none` | **Bare Finger** | Default | Empty ring slot. |

---

## 11. Carried Field Tools & Consumables (Mechanical Inventory)

These items are carried in the player's satchel/inventory and provide active mechanical utility in skill checks, exploration, or combat:

| Variable | Item Name | Type | Acquisition Source / Retail Cost | Exact Mechanical Effect |
|---|---|---|---|---|
| `has_iron_crowbar` | **Iron Prybar** (Sapper's Pinch Crowbar) | Field Tool | Halda's Forge (Port Valen); Master Torvald's Smithy (Alderford); The Anvil & Bit (Hartwell) — **1s 8c**; smiths 50%, pawnbroker 35% | Cold-forged crowbar and tempered climbing pegs. **Grants Advantage on Strength/Athletics and Force/Pry checks** (e.g., prying waterlogged timbers in Alderford's weir or forcing barred stone doors). |
| `has_althea_phial` | **Saint Althea's Water** | Consumable Holy Relic | Deacon Corbel (Alderford) — grain-delivery reward (`alderford.txt:3211`). No vendor stocks it and it has no sell rates. Retail **5s 0c** (`tools/gear_catalog.json`) | Stackable. Used at will (combat item option, the dossier's Satchel, or the inventory panel's **Use** button) to **restore 2d4 + 2 Hit Points**. In combat it costs the turn and has no limit; out of combat it shares the once-a-day instant-heal limit (`last_mundane_treatment_day`) with the Dredge-End hedge-doctor. Refused, and not consumed, at full HP. |
| `prep_waterproof_gear` | **Waterproofing Dubbin Tins** | Gear Treatment | Talia's Shed (Reward) or Chandler / Cobbler — **7c** | Waterproofs boots, weapon frogs, and leather harness. Advantage on the cold check during the barge crossing to Port Valen, which uses the tins up. |
| `unique_buff` (Warming Liniment) | **Warming Liniment** | Timed Boon | Ambrose's Still-Room (Port Valen, Herb-Pounder Close); the Healer's House (Black Pike) — **1s** | **+1 STR for 12 hours** through `apply_unique_buff`. A +1 only raises the modifier when it lifts an odd score onto the next even number. Takes one of the 3 unique-buff slots, so it stacks with food, drink, sleep and other unique boons. Hidden while active. While it runs it also eases the ailments of age except failing eyes (`ail_liniment_on`, `aging.txt`). |
| `unique_buff` (Clear-Head Draught) | **Clear-Head Draught** | Timed Boon | Ambrose's Still-Room (Port Valen, Herb-Pounder Close) — **1s** | **+1 WIS for 12 hours** through `apply_unique_buff`. Same parity rule as the liniment. Hidden while active. |
| `has_linen_bandage` | **Linen Bandage** | Consumable (dressing) | Ambrose's Still-Room (Port Valen); Tomlin's shop (Langston); the Healer's House (Black Pike) — **5c** | Stackable. Used from the Satchel or the inventory panel's **Use** button to bind a wound: **+1 HP from your next sleep that heals**, then it is used up (`dressing_on`, `dressing_bonus`; the status line shows "Wounds Dressed"). Refused, and not consumed, at full HP or while a dressing is already on. Not a healing item, so it has no once-a-day limit. Not buyable back. |
| `has_trail_rations` | **Trail Rations** | Consumable (ration, food 2160) | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell); the Longshade trapper — **2c**; general stores buy at 50% | Stackable, a whole meal (36 hours of hunger). **Eaten by hand** from the inventory panel or the satchel (refused within 6 hours of the last meal): the clock goes to 0. **The game eats one for you only to stop starvation:** when the hunger clock reaches 2160 minutes (the starving point; Hungry at 1080 is only a label), on the road or in a dungeon, never in a town, and a ration goes before any smaller food (`calendar.txt` `advance_time`, `food_pick`). The travel, camp and den pages say what was eaten (`food_note_build`). The camp no longer has an Eat button. **Camping on the overworld** (`overworld.txt` `ow_camp`, an 8-hour sleep on any tile that is not a town): the camp counts as a shared bunk, so the wool blanket's +1 HP works there; the oilcloth halves the rain wear while you sleep out; an owned flint and tinderbox halves the cold wear (`exposure_camping` in `calc_exposure`). None is needed to camp: fatigue clears anyway, but sleeping out in bad weather without them costs more hunger. |
| `has_lye_soap` | **Lye Soap** | Consumable (wash) | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell) — **2c**; general stores buy at 50% | Stackable, and **one twist is used up per wash**. Used from the Satchel or the inventory panel: **hygiene back to Clean** (resets `minutes_since_wash`), no boon and no healing, like the room basins. **Needs a stream, river or shore within reach** (`equipment.txt` `water_at_hand`). **That is false in every town, so it does nothing in Port Valen**: the city has the Conduit Baths, room basins and the Corve parlor for washing. On the overworld it is true on a tile whose data has a `water` phrase (`overworld-data.js`; Ashrun Mouth, "the river", and Ashrun Holt, "the Ashrun"), so a camp there can wash. Tiles also take a `climate` (steps colder or hotter than Port Valen, fed to `climate_shift`; Longshade Edge is -1), which moves temperature only, never rain or storms. Refused, and not consumed, with no water at hand, within 6 hours of the last wash, or before the player is independent (when the clock is not running). |
| `has_hemp_rope` | **Hemp Rope** | Field Tool (stock) | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell) — **8c**; general stores buy at 50% | Stackable. Fifty feet of tarred hemp. **Used in scenes, never spent so far:** it binds a surrendered outlaw as a prisoner (`forts/bounty_hunt.txt` `bh_surrender`; without it the player's belt does), gives advantage on the road event's climb to a ledge and a line tied to the bank when wading a ford (`overworld/travel_events.txt`), and opens rope options in One Door Too Many, The Weight of the Road, Six Miles East and The Bolted Mare. A new option can spend one with `sell_gear`. |
| `has_pitch_torch` | **Torch** | Field Tool (stock) | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell) — **2c**; general stores buy at 50% | Stackable. About an hour of light. **In a dungeon** that is dark, `dungeon.txt` `dg_light_prompt` offers to light one (used up, 6 steps of light, about an hour; Control Flames feeds it 3 more steps once), which lifts the dark's disadvantage and lets the map record rooms. **On the road**, a torch with a flint and tinderbox counts as a night light (`overworldmap.js` `nightLight`, `travel_events.txt` `te_means_pick`), so travel goes on after dark instead of halting until daylight; nothing is used up. Quests spend or check one too: Hold the Fold (a fire mound), The Singing Tunnel and Tar and Teeth (an igniter), No Early Bird (light and fire), and the road's wasp-nest event (advantage to smoke it). |
| `has_lamp_oil` | **Lamp Oil** | Field Tool (stock) | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell) — **3c**; general stores buy at 50% | Stackable. Fuel for the hooded lantern. **In a dungeon** a flask lights the lantern for 24 steps (`dungeon.txt` `dg_light_prompt`, used up). **On the road** the lantern with oil counts as a night light, as a torch with a tinderbox does. **The alchemy burner** takes one flask for five brews when it runs dry (`crafting.txt` `craft_brew`). Hold the Fold can spend one to soak a fire mound. |
| `has_grease_flask` | **Grease Flask** | Thrown Consumable | Hollis & Daughters (Port Valen) — **5c**; general stores buy at 50% | Stackable. Thrown from the **Throw** button on the fight menu (a fly-out of throwables) as an action: Dex save or the foe is greased (DC 10 Dex check when it moves, or it falls prone and loses its turn; attacks from Close range on a prone foe have advantage). |
| `has_alchemists_fire` | **Alchemist's Fire** | Thrown Consumable | Ambrose's Still-Room (Port Valen); Tomlin's shop (Langston) — **2s 5c**; Ambrose and Tomlin buy at 12c | Stackable. Thrown as an action: Dex attack vs AC, 1d4 fire (+2 on a greased foe), then burns 1d4 for 3 of its turns. Fire attacks have advantage on a greased foe. |
| `has_mortar_pestle` | **Mortar and Pestle** | Field Tool (stock) | Ambrose's Still-Room (Port Valen); Tomlin's shop (Langston) — **3s**; Ambrose and Tomlin buy at 15c | Stackable. A brewing tool, one of the three the crafting menu pulls in by itself (vial, burner, mortar). **No bonus on Medicine checks since 2026-10-23** (the user removed the +1 that `dice_engine.txt roll_d20_check` used to add); the Root Hollow bear still lets you grind a mash with it. |
| `has_empty_potion_vial` | **Empty Potion Vial** | Field Tool (stock) | Ambrose's Still-Room (Port Valen); Tomlin's shop (Langston) — **1c**; Ambrose and Tomlin buy at 1c | Stackable, weight 0.1. A crafting supply: one is used up for each potion brewed (ALCHEMY_CRAFTING_REFERENCE.md). Nothing consumes it yet. Icon: the user's `05-empty-vial.png`. |
| `has_portable_burner` | **Portable Burner** | Field Tool (stock) | Ambrose's Still-Room (Port Valen); Tomlin's shop (Langston) — **4s 5c**; Ambrose and Tomlin buy at 22c | Stackable, weight 4. The flame for brewing on the road or at camp. It burns a flask of lamp oil for every five brews (a caster with Fire Bolt, Prestidigitation or Control Flames lights it for nothing); see ALCHEMY_CRAFTING_REFERENCE.md. Price and weight invented 2026-10-23 (the user gave none). Icon: the user's `07-portable-burner.png`. |
| `has_mending_draught`, `has_brine_antivenom`, `has_tidebreath_elixir`, `has_darksight_tonic`, `has_fortifying_tonic`, `has_restful_balsam`, `has_clearhead_tea`, `has_winterward_tea`, `has_surestep_cordial` | **The nine brewed potions** | Crafted (Craft view) | Not sold, except Winterward Tea at the Healer's House (Black Pike) — **2s 5c**; made from two herbs and an empty vial (ALCHEMY_CRAFTING_REFERENCE.md) | Stackable, weight 0.3, drinkable (5 minutes, not in a fight). Mending Draught: +2 HP on the next sleep that heals (stacks with a bandage). Brine Antivenom: 4h poison resistance and advantage on poison saves. Tidebreath Elixir: 10 minutes of held breath (the Ashstone Barrow's pool dive spends no breath while it runs). Darksight Tonic: 4h without the dungeon dark. Fortifying Tonic: +4 temporary HP. Restful Balsam: the next sleep leaves Well Rested. Clearhead Tea: ends Clouded Mind, then +2 on the next INT or WIS check within 4h. Winterward Tea: 4h of half the cold. Surestep Cordial: 8h of +3 on footing checks. Details and numbers in ALCHEMY_CRAFTING_REFERENCE.md. |
| `has_hooded_lantern` | **Hooded Lantern** | Field Tool (stock) | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell) — **1s 2c**; general stores buy at 50% | Stackable. Iron lantern with horn windows and a sliding tin shutter. The lasting light: it is never used up, and lamp oil is what burns. With a flask it lights a dark dungeon for 24 steps (`dungeon.txt` `dg_light_prompt`) and counts as a night light on the road (`overworldmap.js` `nightLight`). Quests check it for light, such as No Early Bird, The Singing Tunnel, Tar and Teeth and One Door Too Many. |
| `has_tool_kit` | **Repair Kit** | Field Tool (stock) | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell) — **2s**; general stores buy at 50% | Stackable. Canvas roll with a hammer, chisel, awl, pliers, folding saw and wire for field repairs and simple mechanisms. Its hint reads **"+1 on repair and mechanism checks"**. A scene marks a grounded repair or mechanism task, then the shared check engine automatically adds `+1` if the kit is carried. Such tasks use Investigation, Sleight of Hand, or both; a repair kit does not improve unrelated searching, pickpocketing, Survival, or harvesting. The save-safe internal item id remains `tool_kit`. Deliberately not sold by Halda or Vael, whose stock is narrower. |
| `has_lute` | **Lute** | Field Tool (stock) | Hollis & Daughters (Port Valen); Marlow's General Store (Timbermouth); The Cord & Kettle (Langston); the Alderford lower wharf store — **4s**; general stores buy at 50% | Stackable. A pear-bellied maple lute with seven gut strings. Its hint reads **"+1 on performance checks"**. A scene marks a performance (music for a room, a song) with `check_task_type "perform"` before the roll, then the shared check engine (`dice_engine.txt`) adds `+1` if the lute is carried, the same way the Repair Kit works for `"repair"`. A cantrip, a speech or a haggle is not a performance and does not set it. The radiant bard job, "Music for an Evening" (`hall_perform.txt`), sets it on every set. |
| `has_water_jug` | **Water Jug** | Field Tool (stock, holds water) | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell) — **5c**; general stores buy at 50% | Stackable, **one item that is empty or full** (`jug_full` counts the full ones). About a gallon: **1 pound empty, 8 full**. Filled at open water (a camp beside a stream, the Hidden Spring, the cleaned Clear Pool), 5 minutes. Thrown in a fight from the Throw button (an action at Mid-Range, Dexterity attack against AC, no damage): a hit leaves the foe **Wet** for 3 turns (cannot catch fire, resists fire, takes double cold and lightning); the water is spent, the jug stays. The hover line shows how many are full. |
| `has_tinderbox` | **Flint and Tinderbox** | Field Tool (stock) | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell) — **4c**; general stores buy at 50% | Stackable. Striker, flint and char-cloth. Never used up. It lights the fire **at the overworld camp** (as Fire Bolt and Prestidigitation do): the fire halves the cold part of the night's exposure (`calendar.txt` `calc_exposure`), lets the player cook there (`crafting.txt` `cook_site_eval`) and train after dark (`overworld/camp.txt`). With a torch it is a night light on the road. Road events use it to relight a light that went out or smoke a nest (`travel_events.txt`), and the Silt-Gate vault's brazier can be kindled with it. |
| `has_chalk_sticks` | **Chalk Sticks** | Field Tool (stock) | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell) — **2c**; general stores buy at 50% | Stackable. Six sticks, for marking a wall or a route. **Used in the Silt-Gate channels dungeon:** each chalk mark at a hallway junction uses one stick (a bundle is six marks; opening a new bundle uses the item up), takes 5 minutes, and lasts forever; a chalked junction skips its encounter roll when you arrive at it and shows solid on the map (`dungeon.txt` `dg_chalk_mark`). |
| `has_camp_kit` | **Camp Kit** | Field Tool | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell) — **3s**; general stores buy at 50% | Replaced the wool blanket (2026-10-15). A canvas tent with poles and pegs rolled in a wool bedroll, with needle and thread. Weight 8. **The bedroll gives +1 HP on a night's sleep in a shared bunk or at a camp** while there is a wound to mend (`sleep_is_shared`). **The tent takes a share off the wet part of exposure whenever the exposure is a camp's** (a night, a short rest, a drill or a mend), and it stacks with the oilcloth: half while the kit is New, a third once it is Worn, a sixth once it is Ragged. **It wears:** `camp_kit_wear` rises each night's camp by 1, 2 in rain, 3 in a storm; Worn from 8, Ragged from 16, past use at 24 (a spare takes its place, otherwise it is gone). The camp menu offers **Mend the camp kit** (1 hour, Survival or Sleight of Hand DC 12, the Tool Kit adds +1) once it is Worn: a pass takes 8 points off. |
| `has_cooking_pot` | **Iron Cooking Pot** | Field Tool (stock) | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell) — **6c**; general stores buy at 50% | The one tool pot recipes need; it fills the cooking slot by itself and is never used up (COOKING_CRAFTING_REFERENCE.md). |
| `has_philter_of_remembrance` | **Philter of Remembrance** | Timed Boon | Tomlin's shop (Langston) — **3s** | +1 CHA for 4h, until you wash |
| `has_shovel` | **Shovel** | Field Tool | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell) — **8c**; general stores buy at 50% | Weight 3. Halves the time to dig up the Circle of Ferns grave in the Longshade Forest (two hours by hand, one with it). |
| `has_fire_arrow` | **Fire Arrow** | Special ammunition | the Longshade trapper — **5c**; general stores buy at 50% | Stackable, weight 0.1. A bow attack that also does +1d4 fire (+2 on a greased target) and sets the target burning for 2 turns; counts as a fire attack (advantage on a greased target). Shot from the fight menu ("Shoot: Fire Arrow") while wielding a bow; the arrow is spent hit or miss. |
| `has_ice_arrow` | **Ice Arrow** | Special ammunition | the Longshade trapper — **8c**; general stores buy at 50% | Stackable, weight 0.1. A bow attack that also does +1d4 cold and Slows the target (it cannot Dash on its next turn). "Shoot: Ice Arrow". |
| `has_barbed_arrow` | **Barbed Arrow** | Special ammunition | the Longshade trapper — **4c**; general stores buy at 50% | Stackable, weight 0.1. A bow attack that leaves the target bleeding: 2 damage at the start of each of its next three turns. "Shoot: Barbed Arrow". |
| `has_roaring_thunder_arrow` | **Roaring Thunder Arrow** | Special ammunition | The Ink & Lamp (Port Valen), Telford Books (Dunmow) — **8c**; general stores buy at 50% | Stackable, weight 0.1. A bow attack that knocks the target back one step, into fire, grease or web if it lies there. Huge creatures stay where they are. "Shoot: Roaring Thunder Arrow". |
| `has_undead_slaying_arrow` | **Undead Slaying Arrow** | Special ammunition | The Ink & Lamp (Port Valen), Telford Books (Dunmow) — **10c**; general stores buy at 50% | Stackable, weight 0.1. A bow attack that also does +1d6 radiant to the undead, and stops Undead Fortitude. "Shoot: Undead Slaying Arrow". |
| `has_arcane_interference_arrow` | **Arcane Interference Arrow** | Special ammunition | The Ink & Lamp (Port Valen), Telford Books (Dunmow) — **10c**; general stores buy at 50% | Stackable, weight 0.1. A bow attack that ends the target's concentration spell, with no save. "Shoot: Arcane Interference Arrow". |
| `has_acid_arrow` | **Acid Arrow** | Special ammunition | Ambrose (Port Valen), Sabra's Still-Room (Dunmow) — **12c**; general stores buy at 50% | Stackable, weight 0.1. A bow attack that also does +1d4 acid. Anyone beside the target makes a Dexterity save or takes the acid too. "Shoot: Acid Arrow". |
| `has_lightning_arrow` | **Lightning Arrow** | Special ammunition | The Ink & Lamp (Port Valen), Telford Books (Dunmow) — **12c**; general stores buy at 50% | Stackable, weight 0.1. A bow attack that also does +1d4 lightning, doubled on a wet target. Anyone beside the target makes a Dexterity save or takes it too. "Shoot: Lightning Arrow". |
| `has_many_targets_arrow` | **Many Targets Arrow** | Special ammunition | The Ink & Lamp (Port Valen), Telford Books (Dunmow) — **20c**; general stores buy at 50% | Stackable, weight 0.1. A bow attack in full on the target. Up to three others in range take half the weapon's damage. "Shoot: Many Targets Arrow". |
| `has_waxed_oilcloth` | **Oilcloth Sheet** | Field Tool | the general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf, Hartwell) — **6c**; general stores buy at 50% | Stackable, but a second one does nothing. **Halves whatever is left of the rain-and-storm part of outdoor exposure** in `calendar.txt` `calc_exposure`, after the worn cloak's wet cut (a storm's +40% becomes +20% with no cloak, and Talia's cloak's +8% becomes +4%). It does not touch cold or heat. |
| `has_lockpick_set` | **Lockpick Set** | Field Tool (stock) | Vael & Son (Port Valen) — **3s**; general stores buy at 50% | Stackable. A leather roll of picks, tension wrenches and a rake. Its hint reads **"Advantage on lock checks"**. A dozen scenes now offer a lock option with it, among them the Silt-Gate vault's padlocked box (Sleight of Hand with advantage), The Dry Vault, A Key for Every Door, Room Four's Baggage and the Deep Ashstone Barrow. For a new one, gate the option on `has_lockpick_set`, set `advantage` (the prybar does the same in Alderford) and name the skill "Thieves' Tools" so a rogue's expertise (`expertise_2`, double proficiency, applied in `roll_d20_check`) counts. The option must stay additive (a harder route exists without it). |
| `has_spectacles` | **Spectacles** | Field Tool (stock) | The Ink & Lamp (Port Valen, Aldren Saye) — **2g 5s**; general counters buy at 50% | Added 2026-12-23 with aging (`aging.txt`). Owning them corrects failing eyes (`ail_eyes`): no disadvantage on Perception checks or on a shot or throw at range 3 or more. No icon yet. |
| `has_padlock` | **Padlock and Key** | Field Tool (stock) | Vael & Son (Port Valen) — **8c**; general stores buy at 50% | Stackable. Heavy brass padlock, two keys. Used in quests: it shuts the thieves in at A Key for Every Door, secures the alley shutter in The Dry Vault (as a door bolt can), and in Three Crowns it locks a door behind a man and is used up (`sell_gear`). |
| `has_door_bolt` | **Door Bolt** | Field Tool (stock) | Vael & Son (Port Valen) — **5c**; general stores buy at 50% | Stackable. Forged slide-bolt with a keeper plate and screws, small enough to pack. Used once so far: in The Dry Vault it can secure the alley shutter in place of a padlock (`dv_can_fit`). No room or camp offers "bar the door" yet. |
| `has_iron_manacles` | **Iron Manacles** | Field Tool (stock) | Vael & Son (Port Valen) — **1s 5c**; general stores buy at 50% | Stackable. Hinged cuffs on a short chain, one key. Used once so far: in The Dry Vault they hold Creel for the Watch (`dv_end_watch`) so that ending stays open while his yard men are about (without them, or the Watch already waiting, the player has to pin him instead). Bounty prisoners are bound with rope, not manacles. |
| `scrap_steel` | **Scrap Steel** | Salvage (count) | Dredge-End night ambush victory: 1 to 3 pieces | Bent blades and iron fittings. Halda's Forge buys them by weight at **5c a piece** (all at once). Not sold by any shop. |
| `frog_slime` | **Frog Slime** | Salvage (count, ingredient) | Harvested from a giant frog (Survival DC 10) | Counted like Scrap Steel. Ambrose's Still-Room buys it at **4c a piece**. |
| `sluice_moss` | **Sluice-moss** | Salvage (count, ingredient) | The Landing (Silt-Gate channels, room 1): scraped from the wet brick, Nature or Survival DC 10, once per dungeon refill, 15 minutes (`dungeon.txt` `dg_forage`, 2026-10-18) | Counted like Frog Slime. One piece on a pass, two when the total beats the DC by 5. A miss spoils the patch until the refill. Ambrose buys it at **1c** a piece; kept as an ingredient for the alchemy system to come. |
| `brinecap` | **Brinecap** | Salvage (count, ingredient) | The Gate Hall (room 2): the salt-speckled caps on the upper piers, Nature or Survival DC 11, once per dungeon refill, 15 minutes (`dungeon.txt` `dg_forage`, 2026-10-18) | Counted like Frog Slime. One piece on a pass, two when the total beats the DC by 5. A miss spoils the patch until the refill. Ambrose buys it at **1c** a piece; kept as an ingredient for the alchemy system to come. |
| `pale_crackroot` | **Pale Crackroot** | Salvage (count, ingredient) | The Collapsed Run (room 3): roots hanging through the roof cracks, Nature or Survival DC 11, once per dungeon refill, 15 minutes (`dungeon.txt` `dg_forage`, 2026-10-18) | Counted like Frog Slime. One piece on a pass, two when the total beats the DC by 5. A miss spoils the patch until the refill. Ambrose buys it at **2c** a piece; kept as an ingredient for the alchemy system to come. |
| `glowmold` | **Glowmold** | Salvage (count, ingredient) | The Lair (room 4), only once the brood is dead: the film on the wall behind the nest, Nature or Survival DC 12, once per dungeon refill, 15 minutes (`dungeon.txt` `dg_forage`, 2026-10-18) | Counted like Frog Slime. One piece on a pass, two when the total beats the DC by 5. A miss spoils the patch until the refill. Ambrose buys it at **2c** a piece; kept as an ingredient for the alchemy system to come. |
| `cistern_spores` | **Cistern Spores** | Salvage (count, ingredient) | The Vault (room 5): the dry pods at the mouth of the old culvert, Nature or Survival DC 11, once per dungeon refill, 15 minutes (`dungeon.txt` `dg_forage`, 2026-10-18) | Counted like Frog Slime. One piece on a pass, two when the total beats the DC by 5. A miss spoils the patch until the refill. Ambrose buys it at **3c** a piece; kept as an ingredient for the alchemy system to come. |
| `shadefern` | **Shadefern** | Salvage (count, ingredient) | The Old Grove (Longshade Forest Room 6, the far south-west dead end): the fronds on the wet rock, Nature or Survival DC 12, once per dungeon refill, 15 minutes (`dungeon.txt` `dg_forage`, 2026-10-18) | Counted like Frog Slime. One piece on a pass, two when the total beats the DC by 5. A miss spoils the patch until the refill. Found only in Room 6 (the user's call). **A seasonal stock of 4 comes back once a season (2026-10-19), not at the ordinary refill.** It is also what Ambrose's Deep-Wood Order asks for (three the first time, then 2 to 4 each season), which pays 3 silver marks for the lot the first time and the pieces less two after. Ambrose buys it at **2c** a piece; kept as an ingredient for the alchemy system to come. |
| `acorn_truffle` | **Acorn Truffle** | Salvage (count, ingredient) | The Old Grove (Longshade Forest Room 6): dug from the leaf mold under the great oak, Nature or Survival DC 14, once per dungeon refill, 15 minutes (`dungeon.txt` `dg_forage`, 2026-10-18) | Counted like Frog Slime. One piece on a pass, two when the total beats the DC by 5. A miss spoils the patch until the refill. Found only in Room 6, and the rarest of the five forest plants. **A seasonal stock of 3 comes back once a season (2026-10-19).** It is also what Ambrose's Deep-Wood Order asks for (two). Ambrose buys it at **3c** a piece; kept as an ingredient for the alchemy system to come. |
| `silverleaf` | **Silverleaf** | Salvage (count, ingredient) | The Lightning Oak (Longshade Forest Room 5): the velvet-backed leaves at the edge of the ring where the split oak opened the canopy, Nature or Survival DC 10, once per dungeon refill, 15 minutes (`dungeon.txt` `dg_forage`, 2026-10-19) | Counted like Frog Slime. One piece on a pass, two when the total beats the DC by 5. A miss spoils the patch until the refill. Ambrose buys it at **1c** a piece; kept as an ingredient for the alchemy system to come. |
| `oakheart_balsam` | **Oakheart Balsam** | Salvage (count, ingredient) | The Low Ridge (Longshade Forest Trail 14): the amber resin in the cuts the deer have rubbed into the oaks, Nature or Survival DC 10, once per dungeon refill, 15 minutes (`dungeon.txt` `dg_forage`, 2026-10-19) | Counted like Frog Slime. One piece on a pass, two when the total beats the DC by 5. A miss spoils the patch until the refill. Ambrose buys it at **1c** a piece; kept as an ingredient for the alchemy system to come. |
| `brambleberry` | **Brambleberry** | Salvage (count, ingredient) | The Dry Edge (Longshade Forest Trail 6): the near-black berries in the briars along the track, Nature or Survival DC 11, once per dungeon refill, 15 minutes (`dungeon.txt` `dg_forage`, 2026-10-19) | Counted like Frog Slime. One piece on a pass, two when the total beats the DC by 5. A miss spoils the patch until the refill. Ambrose buys it at **2c** a piece; kept as an ingredient for the alchemy system to come. |
| `honey` | **Honey** | Ingredient (market commodity) | Produced in Ashrun Holt and Barleycross; sold through the regional markets | A sealed half-pound pottery jar of strained honey. A common cooking ingredient, priced at **4c**, and used in Honeyed Barley Porridge and Brambleberry Honey Tart. |
| `honeycomb` | **Honeycomb** | Consumable (ration, food 540) | The Bee Tree, Longshade Forest Room 11: Nature or Animal Handling DC 12 (advantage under torch smoke; 2 pieces on a total of 17), or Speak with Animals (1 piece), once per dungeon refill | Stackable (`has_honeycomb`, `spare_honeycomb`), with no buyer or market listing. **A snack: a quarter of a meal** (540 minutes off the hunger clock when eaten by hand). **The game will not eat it to stop starvation until the sick bear is healed** (`autoEatAfter: lsf_bear_healed`), because she needs it; after that it counts as a food of last resort, after any ration. It can be offered to the bear and used in Green Honey Mash. |
| `centipede_gland` | **Centipede Gland** | Salvage (count, ingredient) | Harvested from a giant centipede (Survival DC 12; a failed cut stings for 1 HP) | Ambrose buys it at **8c a piece**. |
| `viper_venom` | **Viper Venom** | Salvage (count, ingredient) | Harvested from a giant viper (Survival DC 13) in the Silt-Gate channels or a venomous snake in the Longshade Forest (Survival DC 12); a failed milking stings for 1 HP | Ambrose buys it at **10c a piece**. |
| `grave_ichor` | **Grave Ichor** | Salvage (count, ingredient) | Harvested from a lacedon (Survival DC 14) | Ambrose buys it at **15c a piece**. |
| `bone_shard` | **Bone Shard** | Salvage (count, ingredient) | Left by each skeleton destroyed in the Ashstone Barrow (2026-12-07), gathered automatically; also the Nine Court's ingredient (retconned from "bone ash") | Ambrose and Tomlin buy it at **10c a piece**. Brews the Cold Resistance Potion and the Potion of Barkskin (`ALCHEMY_CRAFTING_REFERENCE.md`). |
| `myrrhcap` | **Myrrhcap** | Salvage (count, ingredient) | The Ashstone Barrow's Emerald Artery (2026-12-07): the glowing mushrooms on the stream banks, Nature DC 12 (3 on a pass, 1 on a fail), once per barrow refill, 10 minutes; the Nine Court renders black myrrh-gum from it | Ambrose and Tomlin buy it at **12c a piece**. Brews the Fire Resistance Potion and the Potion of Barkskin (`ALCHEMY_CRAFTING_REFERENCE.md`). |
| `giant_spider_venom` | **Spider Venom** | Salvage (count, ingredient) | Harvested from the Ashstone Barrow's giant spider in the Webbed Hall (Survival DC 13, once); a failure stings for 1 HP | Ambrose and Tomlin buy it at **15c a piece**. |
| `morvath_signet` | **Gold Signet Ring** | Quest item (keep tag) | The Factor's body in the Ashstone Barrow (2026-12-06) | Not worn and not sold. Proof of Severin Morvath's death. In The Morvath Seal (part 2 of The Silvered Thread, `alderford/rennick.txt`) the player hands it over for crowns, and `rn_ring_gone` takes it out of the pack; Rennick and Angel are among the takers. Its icon is the designer's own art (`tools/gen_item_icons.js`). |
| `factors_amulet` | **Dark Amulet** | Quest item (keep tag, never released yet) | The Factor's body in the Ashstone Barrow (2026-12-06) | Stolen from Marlow's storeroom; opens the barrow's way down. What it really is stays open. Needs its own icon. |
| `soul_gem_empty` | **Empty Soul Gem** | Quest item (keep tag) | The chest in the Standing Stones, Deep Ashstone Barrow (2026-12-15): 2 | Filled by Capture Soul when a captured humanoid dies. Needs its own icon. |
| `soul_gem_filled` | **Filled Soul Gem** | Quest item (keep tag) | The stand in the Standing Stones, Deep Ashstone Barrow (2026-12-15): 1 | Used from the inventory (effect `soul_rest`): a short rest's give-back at once, no time passing and no short-rest use spent, and an empty gem is handed back. Refused and kept when there is nothing to give back. Can power rituals in the story. Needs its own icon. |
| `boar_meat` | **Pork Meat** | Ingredient (ration, food 720) | Skinning a wild boar in the Longshade Forest (Survival DC 11): 2 pieces on a pass, 3 on a total of 16, 1 on a miss (a pass also gives 2 animal fat, 3 on a 16) | Eaten by hand like any food (a third of a meal); the Trapper's Bench and the Hide Yard buy it at **3c a piece**, and the Hide Yard sells it at **6c** (by day). |
| `venison` | **Venison** | Ingredient (ration, food 720) | Skinning an elk in the Longshade Forest (Survival DC 11): 3 pieces on a pass, 4 on a total of 16, 1 on a miss | Eaten by hand like pork meat; the Trapper's Bench and the Hide Yard buy it at **3c a piece**, and the Hide Yard sells it at **7c** (by day). |
| `iron_ore` | **Iron Ore** | Ingredient (stack, 3 lb) | Commodity, retail **3c**; made at Redvein (the Eastcut), a little at Whitefold | Hand-sorted red iron ore for a smelter. Alderford buys it and refines it into bars. Art: `Iron_Ore_Generated_Source.png` (the user's, 2026-10-24). |
| `limestone` | **Limestone** | Ingredient (stack, 6 lb) | Bulk commodity, retail **2c**; quarried at Whitefold and Hawkrigg | One catch-all good for useful building stone and stone intended for a lime kiln. Art: `Limestone_Generated_Source.png` (the user's, 2026-10-27). |
| `iron_bar` | **Iron Bar** | Ingredient (stack, 2.5 lb) | Trade good, retail **8c** (the open commodity markets); made only at Alderford (it smelts the ore from Redvein and Whitefold) | Plain wrought iron from a smith's rack, for smithing and later crafting. Art: `ICONS/Generic/Iron_Bars_Generated_Source.png`. |
| `ironware` | **Ironware** | Ingredient (stack, 4 lb) | Trade good, retail **12c** (the open commodity markets); made at Alderford, a little at Black Pike and Port Valen | A black iron cooking pot packed with strap hinges and nails, made from iron bars. Art: `ICONS/Generic/Ironware_Generated_Source.png`. |
| `longshade_timber` | **Longshade Timber** | Ingredient (stack, 6 lb) | Trade good, retail **6c** (the open commodity markets); made at Ashrun Holt | A squared length of seasoned Longshade ash, ends sealed in pitch. Art: `Longshade_Timber_Generated_Source.png` (the user's, 2026-10-24). |
| `salt` | **Salt** | Ingredient (stack, 2 lb) | Trade good, retail **6c** (the open commodity markets); made at Brinewick's pans | A hard-packed sack of coarse grey coast salt, for curing and the cook-pot. Art: `Salt_Generated_Source.png` (the user's, 2026-10-24). |
| `beeswax` | **Beeswax** | Ingredient (stack, 1 lb) | Trade good, retail **8c** (the open commodity markets); made at Barleycross's managed hives and a little at Ashrun Holt | A clean cake of beeswax for candles, seals, and waterproofing. Port Valen's chandlers, Alderford's river trade, and Timbermouth's workshops are its main users. Art: `Beeswax_Generated_Source.png` (the user's, 2026-10-25). |
| `grain` | **Grain** | Ingredient (stack, 2 lb) | Commodity, retail **2c** (the open markets); made at Barleycross and Marlcross, a little at Alderford | One catch-all grain for every kind (the user, 2026-10-24: no icon per grain; it was Barley Grain, `barley_grain`). Art: `Barley_Grain_Generated_Source.png`. |
| `furs` | **Furs** | Ingredient (stack, 1.5 lb) | Commodity, retail **14c**; made at Ashrun Holt, a little at Whitefold and Redvein | A bundle of dressed fox and marten pelts. Art: `Furs_Generated_Source.png` (the user's). |
| `leather` | **Leather** | Ingredient (stack, 3 lb) | Commodity, retail **12c**; made at Timbermouth, a little at Ashrun Holt and Port Valen | Bark-tanned hides for saddlers and cobblers. Art: `Cured_Hides_Generated_Source.png` (the user's). |
| `wool` | **Wool** | Ingredient (stack, 2 lb) | Commodity, retail **4c**; made at Whitefold and Redvein, a little at Marlcross and Barleycross | A sack of washed fleece. Art: `Wool_Generated_Source.png` (the user's). |
| `wool_cloth` | **Wool Cloth** | Ingredient (stack, 4 lb) | Commodity, retail **15c**; made at Alderford, a little at Timbermouth and Port Valen | A folded bolt of close-woven wool. Art: `Wool_Cloth_Generated_Source.png` (the user's). Clay and Pottery art exist in `ICONS/Generic` but the goods wait for a clay village (the user). |
| `charcoal` | **Charcoal** | Ingredient (stack, 3 lb) | Trade good, retail **3c** (the open commodity markets); burned at the Ashrun charcoal camp | A coarse sack of Ashrun charcoal, for forges and later crafting. Art: `Charcoal_Generated_Source.png` (the user's, 2026-10-24). |
| `elk_antler` | **Elk Antler** | Salvage (count, crafting ingredient) | The same skinning, on a pass only | The Trapper's Bench buys it at **5c a piece** (the Hide Yard does not). Held for the crafting menu. |
| `butter` | **Butter** | Ingredient (stack, 0.5 lb) | Trade good (2026-10-25, the user), retail **5c**, group Dairy & eggs (the open commodity markets; made at the farm villages, Barleycross major and Marlcross minor, richest in spring and summer, reach 60 road miles). Icon: the user's own art (`Butter_Generated_Source.png`). | A cooking ingredient; no use of its own yet. |
| `animal_fat` | **Animal Fat** | Ingredient (stack, 1 lb) | Trade good (2026-10-25, the user), retail **3c**, group Meat & fish (the open commodity markets; Ashrun Holt's forest the major source, Timbermouth, Barleycross and Marlcross minor, richest in autumn when stock is slaughtered, reach 60 miles; the tanneries use it, `industry.tm.animal_fat` 6 a day; Alderford's looms and forge 10 and Port Valen's ship stores and chandlers 20, `industry.af` and `industry.pv`, 2026-10-25). **Wares made from it follow its price** (the recipe cascade, `inputs.byItem`): **lye soap** and the **grease flask** are half fat (share 0.5) and the **warming liniment** a quarter, at every shop that carries a tile (Hollis, Pell's Stores, the Timbermouth store), so a fat shortage makes soap dearer there (the soap's price level ran 0.86 to 1.06 over a simulated year). **The one item for lard and tallow:** the Longshade boar gives 2 on a clean skinning (3 on a total of 16), the elk 1 (2 on a total of 16), none on a miss. Icon: the user's own art (`Animal_Fat_Generated_Source.png`). | The Trapper's Bench and the Hide Yard buy it at **2c a piece**; every open market buys it; a cooking and craft ingredient (a pan fat, lamp fuel, leather dressing) with no recipe of its own yet. |
| `raw_hide` | **Raw Hide** | Salvage (count, crafting ingredient) | The same skinning of a boar or an elk, on a pass only | The Trapper's Bench and the Hide Yard in Ashrun Holt (by day) buy it at **6c a piece**. Held for the crafting menu. |
| `boar_tusk` | **Boar Tusk** | Salvage (count, crafting ingredient) | The same skinning, on a pass only | The Trapper's Bench buys it at **5c a piece**. Held for the crafting menu. |

**Not listed here:** market foods and trade goods (bread, cheese, vegetables, meat, fish, wine, oil, cloth, hemp and flax) and cooked dishes are in `COOKING_CRAFTING_REFERENCE.md`; the bought and brewed potions (healing, barkskin, heroism, the resistance potions, the wolfsbane antidote) in `ALCHEMY_CRAFTING_REFERENCE.md`; and the Wolves of Langston letters and evidence, which carry keep tags, are listed by `tools/audit_discardable.js`.

Harvesting (2026-10-02, `dungeon.txt` `dg_harvest`) is an option a dungeon offers after a kill, never automatic: 15 minutes and a Survival check. A pass gives one piece, a total that beats the DC by 5 or more gives two, a failure gives nothing and costs the time (a nick of 1 HP from the venomous two, never below 1 HP). Mire-rats and anything else drop nothing. The ingredients are sold at Ambrose's counter (the plain "Lay out the ingredients" menu, or the trade panel's Sell tab); he buys nothing else (the catalog buyer `herbalist`, paid by the piece through `herbalistPiece`). The only source today is the Silt-Gate channels dungeon (Developer menu for now): the giant frog, giant centipede and giant viper are fights there, the lacedon fights at high tide, and after each win the player may harvest. The Developer menu's dungeon test hub can also harvest each creature directly. The cache encounter hands out one pitch torch and one flask of lamp oil.
| `has_letter_of_credit` | **Gilded Scales Letter of Credit** | Financial Note | Gilded Scales Factor (Alderford / Port Valen) | Certified draft for silver marks (`letter_of_credit_value`), redeemable at counting houses in Alderford or Port Valen. Opens at 10 Gold Crowns; deposits and draws take any number of whole crowns, typed at the counter (2026-12-23). Robbers and camp thieves take a share of carried coin and gems or jewelry (discard.js theftPlan), never the letter. |
| `has_silt_gate_payout_slip` | **Broker's Payout Slip** | Quest Evidence | Silt-Gate Contraband, Branch C (squeeze the broker) | Wax vellum listing the Watch night-sergeants who take weekly payoffs. Spend it once: sell it to the Dockmaster for silver and Watch standing, or hold it for Captain Vane as leverage (`vane_watch_leverage`). |
| `has_pellam_pouch` | **Leaf-Stitched Pouch** | Quest Evidence (0.2 lb) | The Overdue Peddler: found by searching the Wrecked Camp, Longshade Forest Room 10 (Investigation DC 12, once ever), together with the 6 Silver Marks that were in it (those go to the purse) | A small leather pouch with a green leaf stitched on the flap, the thread gone grey. Merel Pellam recognises it. Handing it back to her with what is left of the camp's silver gives her closure and her favor; the job pays the same 8 silver whether it is kept or returned. |

---

## 12. Selling Gear

Prices live in one place: `equipment.txt` `gear_sale_value` (retail in copper, per item), and `sell_gear` removes the item. **The player's Charisma raises every sale** (2026-10-11): `sell_bonus_percent` adds 5% per point of positive Charisma modifier to the final per-unit price, rounded to the nearest copper, and the menus and the trade panel both show it; see GAMEPLAY_MECHANICS_RULES.md. A sale that would leave the player wearing something they no longer own puts them back in their starting gear (weapon, armor, or their origin's default cap); a weapon held in the sidearm slot is cleared to `none`.

Each item's `sell` entry in `tools/gear_catalog.json` names the kinds of buyer that take it and the share of retail each pays; a shop's sell list (its `*_sell` entry under `shops`) is what that shop will look at.

| Buyer kind | Pays | Shops | Buys |
|---|---|---|---|
| `smith` | **50% of retail** | Halda's Forge (Port Valen, Middle Ward), Master Torvald's Smithy (Alderford), The Anvil & Bit (Hartwell) | Armor, weapons, the iron skullcap, the iron prybar (the Anvil & Bit also the shield), and scrap steel at **5c a piece** |
| `pawn` | **35% of retail**; **40%** for loose gems; the signet ring a fixed **8s** | Angel's pawnshop, The Open Hand (Dredge End's Lamp Stair, daytime); the Old Levy Store (Addercombe) for armor, caps and weapons | Nearly anything of value: armor, weapons, rings, jewelry, gems and valuables. Not tailors' or herbalists' goods |
| `general` | **50% of retail** | The general stores (Hollis & Daughters, Marlow's, the Cord & Kettle, the Alderford lower wharf store, the Hartwell store); Roan's workshops (Timbermouth); Vael & Son; the Ink & Lamp; the Esthorpe archery lodge | Each only what it stocks: the stores their tools, soap and rations; Roan's its weapons, clogs and light armor; Vael its locks and manacles; the Ink & Lamp its scrolls; the lodge its bows and crossbows. A 1c item pays 1c |
| `tailor` | **40% of retail** | The Gilt Needle (Port Valen, Morning to Afternoon, needs a writ), The Awl & Fleece (Hartwell), The Shuttle & Bolt (Alderford) | Clothing, cloaks, hats, gloves, boots and cloth armor |
| `herbalistPiece` | A set price a piece | Ambrose's Still-Room (Port Valen), Tomlin's shop (Langston) | Harvested and foraged ingredients (section 11) and the brewing tools |
| `gamePiece` | A set price a piece | The Longshade trapper (Merrick Thole), the Ashrun Holt hide yard (by day) | Meat, raw hide, elk antler and boar tusk |
| `jeweler` | **75%** for loose gems (tested and weighed first); **60%** for finished jewelry | The Bright Setting (Port Valen, Patrician Quarter) | Gems and jewelry only (section 16) |

Never sellable: the starting clothes and class kit (they are the fallback) and quest rewards marked priceless (Talia's cloak and boots, Brant's boots, the Hearthstone Talisman, the Althea ring). Example sales: the iron chain shirt (20s) fetches 10s from a smith or 7s from Angel; the iron skullcap (3s) 1s 5c or 1s.

---

## 13. Armor Tiers & Proficiency

`armor_tier` is derived from `armor_type` every time armor loads (`apply_armor_loadout` in `equipment.txt`): **none** (cloth or unarmored), **light** (padded, leather and studded leather, and the older `leather` and `buff_coat`), **medium** (hide, the studded gambeson, the iron chain shirt, scale mail, the breastplate and half plate), **heavy** (ring mail, chain mail, splint mail and the iron plate harness). Each catalog armor's tier is its `tier` field (section 3). A class is trained in these tiers (`armor_prof_check`):

| Class | Trained in |
|---|---|
| Fighter | light, medium, heavy |
| Barbarian, Ranger | light, medium |
| Bard, Rogue, Warlock | light |
| Wizard | nothing (cloth only) |

Wearing an untrained tier sets `armor_nonprof`, which gives **disadvantage on STR and DEX rolls, attack rolls included** (`roll_d20_check`). It cancels against advantage. **Spellcasting IS blocked while untrained armor or a shield is worn** (5e; 2026-10-25, the user): `spells_blocked` is true and the character's own spells, cantrips and racial or invocation spells cannot be cast (see GAMEPLAY_MECHANICS_RULES, "Untrained Armor or a Shield Spoils Spellcasting"). Nothing is grandfathered any more: the class kit (`grant_class_armor`) is trained by construction, so the check needs no exception; the old comment about an Ashbrook wizard starting in a gambeson was out of date since the kit became class-based on 2026-10-12. Shops warn before a purchase but never refuse it. **Shields work the same way:** fighters, barbarians and rangers are trained; anyone else takes the same disadvantage on STR and DEX rolls while a shield is equipped (`shield_nonprof`). Nothing is hidden or refused by class, so shields can drop as loot for anyone. A shield the character started with is grandfathered (`shield_grandfathered`, snapshotted at loadout init, and lazily for older saves), because origin hands out the muster shield before class is chosen.

Halda and Master Torvald both sell the shield (3s, `has_shield`) to every class that does not own one, and the smiths buy the harness back at 50% of its 150s retail (Angel pays 35%).

Halda's buy menu is its own screen (`mw_halda_stock`, opened from "Look over the racks") so the forge hub stays short. Besides the armor and shield it stocks a few Alderford pieces (battleaxe, stiletto, iron skullcap, iron prybar) at Torvald's prices and with the same `has_` flags, so anyone who missed them in Alderford can buy them, and nothing shows once it is owned. The boiled-hide watch cap stays Alderford-only, since Halda deals in metal.

---

### Weapon proficiency (2026-11-24, PHB'24)

Every weapon is simple unless its catalog loadout says `"martial": true` (the class kits' Longsword and Broadaxe are martial too). Attacking with a martial weapon the class is not trained in leaves the proficiency bonus off the attack roll, which says "(not proficient)"; the fight menu tags the weapon [Not proficient], and every shop warns on the buy option (`equipment.txt weapon_prof_check`, `gen_gear.js`).

| Class | Trained in |
|---|---|
| Fighter, Barbarian, Ranger | simple and martial |
| Rogue | simple, and martial weapons that are Finesse or Light (Rapier, Scimitar, Shortsword) |
| Bard | simple; martial too with Valor's Martial Training (level 3) |
| Warlock, Wizard | simple |

Thrown is built (2026-11-25): the Dagger (kit), Stiletto, Flimsy Jeweled Dagger, Handaxe, Spear (kit and catalog) and Rough Spear can be thrown from the fight's Throw button, one copy per throw, out to the medium reach (one band further at STR +3 or more) and one band past it at disadvantage; a win gives every thrown copy back, a flight or a loss does not (`GAMEPLAY_MECHANICS_RULES.md`, Thrown weapons).

Versatile is built (2026-11-25): the Longsword, Battleaxe and Warhammer roll 1d10 and the Spears and Quarterstaffs 1d8 when held in two hands, which the game picks on its own (BG3): no shield on the arm, and a fighting style other than Dueling. A throw is always one-handed. The kit Spear and the Quarterstaffs are now 1d6 in one hand. Great Weapon Fighting rerolls the two-handed die. The fight option says "[Two hands: 1d10]" while it applies.

Heavy is built (2026-11-25): the Greatsword, Greataxe, Maul, Longbow and the kit Broadaxe have disadvantage on attacks below STR 13 (DEX 13 for the Longbow), and shops warn such a buyer.

Light is built (2026-11-25): the Dagger (kit), Stiletto, Flimsy Jeweled Dagger, Handaxe, Shortsword and Scimitar are Light. After an attack with one, a Light sidearm can make an Off-Hand Attack as a bonus action (no shield; no ability modifier on its damage). A Rogue is trained in martial Light weapons. The Two-Weapon Fighting style (Fighter, Ranger) adds the modifier back. Weapon masteries are built (2026-12-08): see Weapon mastery in `GAMEPLAY_MECHANICS_RULES.md`.

---

## 14. Stacking Copies & the Trade Panel

**Copies.** Armor, shields, weapons, headwear and tools are stackable: `has_<id>` means "at least one" and `spare_<id>` counts the extra copies, so every older `has_` check still works. `grant_gear <id> <copies>` adds them (the first copy wears the armor or readies the shield; extra copies change nothing worn), and `sell_gear` gives up a spare before it touches the copy in use. The dossier list shows `[+N spare]` and the inventory panel shows `×N`. A ring or a counted item (scrap steel keeps its own counter) is not stackable (`stack: false` in the catalog). Loot drops use the same `grant_gear`: a Dredge-End ambush bruiser with a knife can drop a stiletto (40%) and one with a hatchet a hewing axe (35%), which Halda or Angel will buy.

**The trade panel** (`web/mygame/trade.js`, `trade.css`) is a tablet-friendly quality-of-life layer over the menus, never a replacement. Buy and Sell tabs with `-` / `+` steppers, a running total, and a Confirm button. Each row names the equipment slot the item fills (Cloak, Hands, Feet, Body armor, Weapon and so on), and the plain shop menus and the inventory panel show the same tag; tools and consumables fill no slot and show none. It appears (a **Trade** button in the header, plus a bar at the top of the Inventory, or the T key) only on pages that offer it: Halda's forge and racks, Ambrose's shelves, Hollis's store and shelves, Vael's counter, the Gilt Needle's racks, and Angel's counter at the Open Hand. The "Look over the racks" and "Put something on the counter" menus stay on every shop as the fallback.

How it stays honest: the panel only writes a cart (`cart_buy_<id>`, `cart_sell_<id>`) and clicks the shop's hidden `⚖ Settle up the trade panel.` option. `equipment.txt` (`shop_begin`, the shop's generated `*_cart_pass`, `shop_check`) re-prices, re-counts and re-checks the coin inside the shop's currency lock, so a tampered cart cannot buy what the menus could not. One `advance_time` covers the whole trade (each distinct purchase's fitting minutes, plus 10 for a sale).

Adding a shop: give its scene the marker pairs `<name>_cart_pass` (and `<name>_panel_rows` for a buy side), an `*_open_panel` label that sets `shop_open` and `shop_rows`, a `*_settle` label copied from Halda's, the hidden settle option on its hub, and a `trades` entry in `tools/gear_catalog.json`. `web/mygame/trade-data.generated.js` is generated by `tools/gen_gear.js`.

**The Rest card.** The inventory panel pins a Rest card above the category chips (always shown, not a catalog item and not counted in "items carried"; `inventory.js` `renderPinned`). Its badge shows Second Wind or the Pact Magic slots as "x/max" for the classes that have one, and its button runs the one-shot short rest (`codex_rest_now`), like Use runs a consumable. See MAGIC_AND_ABILITIES_REFERENCE.md, Short Rest.

**Consumables** (kind `consumable` in the catalog: potions, draughts, scrolls, foods, the Clear-Head Draught and Saint Althea's phial) are stackable and used at will. One routine, `equipment.txt` `use_consumable <id>`, applies the effect, takes one copy (a spare first) and is replay-safe; every route calls it: the fight's "Use an item from your satchel" option (`combat.txt`, costs the turn, generated from the catalog), the dossier's "Satchel: Use a Consumable" menu (`choicescript_stats.txt`, `codex_use`), and the inventory panel's **Use** button, which opens the dossier straight at `codex_use_do` so the effect is still written by ChoiceScript. Effects are `heal` (dice; free in combat, once a day out of combat), `boon` (goes through `apply_unique_buff`; no limit; stacks with food and other boons; using a second copy while one runs just refreshes the timer), `wash` (the lye soap: hygiene back to Clean), `ration` (trail rations: a meal, clears hunger) or `dressing` (Ambrose's linen bandage: +1 HP on the next sleep that heals). The last two are out-of-combat only and refuse without consuming. The dossier and inventory refuse mid-fight (`combat_engaged`). Ambrose's Still-Room is a catalog shop like Halda's (plain "Look over the shelves" menu plus the trade panel, buy only). Hollis & Daughters and Vael & Son are catalog shops with both sides: the same menus and panel, plus a counter where each buys back what he stocks at half retail.

---

## 15. The Gilt Needle (Tailor, Patrician Quarter)

Master Idris Fenwick sells finished pieces "cut to the wearer" from three racks (cloaks and capes; hats, gloves, boots and mufflers; fine dress), and buys them back at **40% of retail** (buyer `tailor`) because each was cut to one person. The shop is inside the Quarter, so it needs a Day Writ, and it trades Morning to Afternoon. Everything is stackable. Clothing is **not worn on purchase** (wear it from the dossier: Equipment > Apparel, or Accessories for neckwear); the Envoy's Court Coat is armor and is put on like any bought armor. A trade past Afternoon ends in the avenue.

| Item ID | Item | Slot | Price | Buy-back | Effect |
|---|---|---|---|---|---|
| `wool_muffler` | **Wool Muffler** | Neck | 1s | 4c | cold -10% |
| `linen_scarf` | **Linen Scarf** | Neck | 1s | 4c | heat -15% |
| `felt_hat` | **Felt Hat** | Head | 2s | 8c | rain -15%, heat -25% |
| `fur_cap` | **Fur Cap** | Head | 3s | 1s 2c | cold -20% |
| `lined_gloves` | **Lined Gloves** | Hands | 3s | 1s 2c | cold -20% |
| `linen_tunic` | **Linen Tunic** | Body (armor slot) | 3s | 1s 2c | heat -25% |
| `broadcloth_cloak` | **Traveler's Cloak** | Cloak | 4s | 1s 6c | cold -55%, rain -45% |
| `storm_cape` | **Storm Cape** | Cloak | 4s 5c | 1s 8c | cold -30%, rain -75% |
| `summer_duster` | **Summer Duster** | Cloak | 5s | 2s | cold -10%, rain -30%, heat -60% |
| `winter_boots` | **Winter Boots** | Feet | 5s | 2s | cold -25% |
| `waxed_boots` | **Rain Boots** | Feet | 6s | 2s 4c | cold -10%, rain -25% |
| `wool_doublet` | **Wool Doublet** | Body (armor slot) | 6s | 2s 4c | cold -15%, rain -10% |
| `winter_cloak` | **Winter Cloak** | Cloak | 12s | 4s 8c | cold -90%, rain -40%, heat +40% |
| `scholar_gloves` | **Lamplight Gloves** | Hands | 75s | 30s | **+1 INT**; unique |
| `dancing_slippers` | **Swallowstep Shoes** | Feet | 75s | 30s | **+1 DEX**; unique |
| `silk_neckcloth` | **Silvertongue Cravat** | Neck | 75s | 30s | **+1 CHA**; unique |
| `masters_gloves` | **Spellseeker Gloves** | Hands | 250s | 100s | **+2 INT**; unique |
| `court_coat` | **Envoy's Court Coat** | Body (armor slot) | 290s | 116s | cold -25%, rain -10%; **+2 CHA**; unique |

**Traits.** Cold, rain and heat are percent cuts to that part of outdoor exposure, summed over every worn slot (armor, head, cloak, hands, waist, feet, neck) and capped at 90% per part; a heat cut below zero adds heat wear (the winter cloak in summer costs more than going bare, so owning a second cloak is a real choice). An owned waxed oilcloth then halves the rain part. `tools/sim_weather.js` prints full kits.

**Fenwick and the second stitch (2026-10-13, the user's call).** The tailor is a quiet enchanter: he never says "magic". The fine work stands behind a grey curtain in the corner under the skylight, every seam carries a second line of pale stitching in red-dyed Quarter silk that does not fray, and the air near it is faintly warm. A talk option ("Ask about the fine work under the skylight", `pq_tailor_talk_fine`) has him explain that a piece is finished once, for one wearer, which is why there is one of each. Each of the five has a hint in its description (the sole rising to meet the floor; folds that settle on their own; fingertips warming on a lit page or near a written line; a coat that makes people stand straighter), and selling one back is explained as unpicking the finishing (`tailor_sell` quotes). The lorebook entries for the Gilt Needle and Fenwick gain a paragraph once the talk has happened. Invented details: the second stitch, the red silk, the warmth, and that the finishing holds for one wearer only.

**These five are magical dress, priced and kept that way (2026-10-13, the user's call; prices raised 2026-11-10 once trading paid 20 to 30c a day):** a +1 piece costs 750c (about a month of trading), a bare +2 piece 2,500c, and the Envoy's Court Coat 2,900c because it also carries weather traits. Each is **unique**: any item with a stat bonus cannot be stacked (`tools/gen_gear.js stackable()`), the shop's plain menu stops offering it while you own it, the trade panel drops it from the shelf and never allows more than one in the cart, and `shop_cart_buy` refuses a second copy at the counter. Sell it back (the tailor pays 40%) and it returns to the shelf. Rings are non-stacking by default and behave the same.

**Ability-score bonuses** are ordinary and modest: +1 or +2 to one score, derived and revocable while the piece is worn, and **only the highest equipment bonus to a stat applies** (the +2 Envoy's Court Coat and the +1 neckcloth give +2 CHA together, not +3; different stats each count). A +1 raises the modifier only when it lifts an odd score onto the next even number; a +2 always raises it by 1. Nothing here adds to the d20 roll itself (that is reserved for powerful items, see `quest/GAMEPLAY_MECHANICS_RULES.md` section 2). The gloves, slippers and neckcloth compete with weatherproof pieces for the same slot.

**Envoy's Court Coat.** Cloth armor (`armor_type "cloth"`: AC 10 + DEX, Mage Armor and Barbarian Unarmored Defense still work), so it competes with mail for the body slot; the shop warns before it replaces armor you are wearing, and selling it puts you back in your starting armor.

**Swapping.** The inventory panel offers, for each slot, the starting piece (`origin_clothing`: every character starts in the same cloak, gloves, leather belt and boots), the quest pieces they hold (Talia's cloak and boots, Brant's boots, Rorik's grip wraps and belt) and everything bought. The slot dropdowns for Cloak, Hands, Waist and Feet list them; a swap that changes an ability score is handed to the dossier (`codex_equip_do`) so ChoiceScript re-derives scores, max HP and AC. Neckwear swaps only from the dossier (the Hearthstone's attunement lives there).

**Comparing with what you wear.** The inventory's slot cards show each worn piece's weather cuts and score bonus (or "No bonuses"), and the trade panel adds a "Wearing:" line under each equipment row (your weapon's damage, your armor's AC, or the piece in that slot and what it does), so a purchase can be weighed against what is on. All of it reads the `garment_traits` table.

**Regions.** `climate_shift` (startup.txt, 0 in Port Valen) moves the raw temperature before it is clamped into the six bands; each step it pushes past freezing or hot adds +20% to that part of exposure (`temp_extreme`). Port Valen's own numbers are unchanged. Set it per region when overland travel exists.

---

## 16. The Bright Setting (Gemstones and Jewelry)

Cassia Rell keeps small, jewelry-grade loose stones in paper trays beneath her display cases. They are stackable **Valuables** with no mechanical effect: portable wealth intended for sale, gifts, crafting, or future quest use. Cassia pays **75% of retail** after inspection; the Dredge-End pawnbroker buys the same stones at **40%**. Both prices receive the normal Charisma selling bonus.

| Item ID | Item | Retail | Cassia | Pawnbroker | Asset stand-in |
|---|---|---:|---:|---:|---|
| `gem_agate` | **Agate** | 1s | 7c | 4c | Agate |
| `gem_citrine` | **Citrine** | 2s | 1s 5c | 8c | Jacinth |
| `gem_quartz` | **Clear Quartz** | 3s | 2s 2c | 1s 2c | Quartz |
| `gem_aquamarine` | **Aquamarine** | 5s | 3s 7c | 2s | Topaz |
| `gem_opal` | **Opal** | 8s | 6s | 3s 2c | Opal |
| `gem_pearl` | **Pearl** | 1g | 7s 5c | 4s | Pearl |
| `gem_sapphire` | **Sapphire** | 2g | 1g 5s | 8s | Sapphire |
| `gem_ruby` | **Ruby** | 3g | 2g 2s 5c | 1g 2s | Ruby |
| `gem_emerald` | **Emerald** | 4g | 3g | 1g 6s | Malachite |
| `gem_diamond` | **Diamond** | 5g | 3g 7s 5c | 2g | Diamond |

All prices in the table are exact values after the 75% and 40% rate, before any Charisma bonus.

Cassia also sells finished, nonmagical jewelry. Each piece can be worn in its listed equipment slot but grants no combat or ability bonus. Finished work loses more of its retail markup on resale than a loose stone, so Cassia pays **60%** and the Dredge-End pawnbroker pays **35%**. At the setting's ordinary labor rate of 6 copper per day, the last column gives the rough number of workdays needed to buy each piece at retail.

| Item ID | Item | Slot | Retail | Cassia | Pawnbroker | Labor days (at 6c a day) |
|---|---|---|---:|---:|---:|---:|
| `jewelry_silver_ring` | **Silver Ring** | Ring | 3s | 1s 8c | 1s | 5 |
| `jewelry_crescent_earrings` | **Crescent-Moon Earrings** | Head | 8s | 4s 8c | 2s 8c | 13⅓ |
| `jewelry_gold_ring` | **Gold Ring** | Ring | 1g | 6s | 3s 5c | 16⅔ |
| `jewelry_drop_pendant` | **Drop Pendant** | Neck | 1g 2s | 7s 2c | 4s 2c | 20 |
| `jewelry_gold_necklace` | **Fine Gold Necklace** | Neck | 2g 5s | 1g 5s | 8s 7c | 41⅔ |
| `jewelry_sapphire_gold_ring` | **Sapphire Gold Ring** | Ring | 4g | 2g 4s | 1g 4s | 66⅔ |
| `jewelry_ruby_gold_ring` | **Ruby Gold Ring** | Ring | 5g 5s | 3g 3s | 1g 9s 2c | 91⅔ |
| `jewelry_ruby_pearl_necklace` | **Ruby Pearl Necklace** | Neck | 4g 5s | 2g 7s | 1g 5s 7c | 75 |
| `jewelry_emerald_pearl_necklace` | **Emerald Pearl Necklace** | Neck | 5g 5s | 3g 3s | 1g 9s 2c | 91⅔ |
| `jewelry_diamond_gold_ring` | **Diamond Gold Ring** | Ring | 7g | 4g 2s | 2g 4s 5c | 116⅔ |

### Spell scrolls (2026-10-19)

Sold at **The Ink & Lamp** (Aldren Saye, Patrician Quarter), always in stock, bought back at 50 percent. Each is read once, by anyone, with no spell slot; a character with no spells casts from Intelligence (Fighter, Rogue) or Charisma (Barbarian). 0.05 pound each.

| Item | Price | Where it is read | What it does |
|---|---|---|---|
| Magic Missile Scroll (`has_scroll_magic_missile`) | 60c | in a fight | Three darts of force, 1d4+1 each, never miss, split among targets in the sidebar |
| Healing Word Scroll (`has_scroll_healing_word`) | 40c | in a fight (bonus action) | Heals 2d4 plus the reader's casting modifier, you or an ally |
| Mage Armor Scroll (`has_scroll_mage_armor`) | 50c | in a fight or from the pack | Base AC 13 + Dexterity for 24 hours, with no armor worn |
| Bane Scroll (`has_scroll_bane`) | 50c | in a fight | Up to three foes make a Charisma save (DC 8 + proficiency + casting modifier) or are Baned for 10 rounds |
| False Life Scroll (`has_scroll_false_life`) | 40c | in a fight or from the pack | 1d4 + 4 temporary hit points for 12 hours |
| Shatter Scroll (`has_scroll_shatter`) | 90c | in a fight | Read at its 2nd level: 3d8 thunder to a foe in medium reach and every foe on its tile, Constitution save for half (2026-11-18) |
| Web Scroll (`has_scroll_web`) | 90c | in a fight | Read at its 2nd level: webbing on a foe's ground in medium reach, Dexterity save or Restrained, while the reader holds concentration (2026-11-18) |
| Hold Person Scroll (`has_scroll_hold_person`) | 90c | in a fight | Read at its 2nd level: a humanoid in medium reach makes a Wisdom save or is Paralyzed, while the reader holds concentration (2026-11-18) |
| Scorching Ray Scroll (`has_scroll_scorching_ray`) | 90c | in a fight | Read at its 2nd level: three rays of fire, a ranged spell attack and 2d6 fire each, split or stacked over the foes chosen in the sidebar (2026-11-18) |
| Grease Scroll (`has_scroll_grease`) | 50c | in a fight | A slick under a foe and everything beside it, Dexterity save or fall Prone |
| Burning Hands Scroll (`has_scroll_burning_hands`) | 60c | in a fight | 3d6 fire to every foe beside you, Dexterity save for half |
| Thunderwave Scroll (`has_scroll_thunderwave`) | 60c | in a fight | 2d8 thunder to every foe beside you, Constitution save for half and a shove |
| Remove Curse Scroll (`has_scroll_remove_curse`) | 120c | where a curse is offered (the Bell in the Beans, Fallowmere) | Lifts a curse |
| Chromatic Orb Scroll (`has_scroll_chromatic_orb`) | 60c | in a fight | Names an element on a page of its own, then a ranged spell attack for 3d8 of it (2026-12-10) |
| Ice Knife Scroll (`has_scroll_ice_knife`) | 60c | in a fight | 1d10 piercing on a hit, then 2d6 cold over the foe's spot, Dexterity save (2026-12-10) |
| Ray of Sickness Scroll (`has_scroll_ray_of_sickness`) | 60c | in a fight | 2d8 poison on a hit, and the foe is Poisoned (2026-12-10) |
| Witch Bolt Scroll (`has_scroll_witch_bolt`) | 60c | in a fight | 2d12 lightning on a hit; the reader holds the arc and can zap again on later turns (2026-12-10) |
| Sleep Scroll (`has_scroll_sleep`) | 60c | in a fight | A foe and those beside it, Wisdom save or Drowsy, then Asleep; concentration (2026-12-10) |
| Hideous Laughter Scroll (`has_scroll_hideous_laughter`) | 60c | in a fight | One foe, Wisdom save or Prone and helpless with laughter; concentration (2026-12-10) |
| Cure Wounds Scroll (`has_scroll_cure_wounds`) | 60c | in a fight | Heals 2d8 plus the reader's casting modifier, the reader or an ally beside them (2026-12-10) |
| Armor of Agathys Scroll (`has_scroll_armor_of_agathys`) | 60c | in a fight | 5 temporary hit points and 5 cold to a foe that strikes in melee, always at 1st level, even for a warlock (2026-12-10) |
| Blindness Scroll (`has_scroll_blindness`) | 90c | in a fight | Read at its 2nd level: a foe the reader can see, Constitution save or Blinded (2026-12-10) |
| Blur Scroll (`has_scroll_blur`) | 90c | in a fight | Attacks against the reader have disadvantage; concentration (2026-12-10) |
| Mirror Image Scroll (`has_scroll_mirror_image`) | 90c | in a fight | Three duplicates that may take a hit instead (2026-12-10) |
| Misty Step Scroll (`has_scroll_misty_step`) | 90c | in a fight (bonus action) | A band away from the nearest foe, with no opportunity attack (2026-12-10) |
| Invisibility Scroll (`has_scroll_invisibility`) | 90c | in a fight | Hidden until the reader attacks or casts; concentration (2026-12-10) |
| Ray of Enfeeblement Scroll (`has_scroll_ray_of_enfeeblement`) | 90c | in a fight | A foe, Constitution save or its blows grow weaker; concentration (2026-12-10) |
| Cloud of Daggers Scroll (`has_scroll_cloud_of_daggers`) | 90c | in a fight | Read at its 2nd level: 4d4 slashing on a foe's spot, again at each turn's end; concentration (2026-12-10) |
| Heat Metal Scroll (`has_scroll_heat_metal`) | 90c | in a fight | Read at its 2nd level: a foe carrying metal takes 2d8 fire, again on later turns; concentration (2026-12-10) |
| Cause Fear Scroll (`has_scroll_cause_fear`) | 60c | in a fight | One foe in medium reach, Wisdom save or Frightened (2026-12-10) |
| Expeditious Retreat Scroll (`has_scroll_expeditious_retreat`) | 60c | in a fight (bonus action) | The reader Dashes at once, and can Dash as a bonus action each turn while they hold concentration (2026-12-21) |

**How a scroll pays (2026-12-10):** the scrolls above from Chromatic Orb down run the spell's own cast, and the shared slot routines (`combat_spells.txt` `spend_spell_slot`, `spend_pact_slot`, `spend_lowest_slot`, `spend_slot_from`) spend the scroll instead of a slot whenever `combat_scroll_id` is set. A new fight scroll is a catalog entry, its two labels (`fight_read_can_<spell>`, `fight_read_<spell>`), its icon in `gen_item_icons.js` and `gen_action_icons.js`, and a play script. A gate that needs a fact worked out later on the hub page (Misty Step's room to fall back, Ray of Enfeeblement's target, Heat Metal's metal) clears `combat_read_<spell>` beside that spell's own check.

Three more scrolls, 40c each, are read from the place that offers the spell, never from a fight or the pack: **Detect Magic Scroll** (`has_scroll_detect_magic`), **Animal Speech Scroll** (`has_scroll_speak_with_animals`, the Speak with Animals scroll), and **Jump Scroll** (`has_scroll_jump`). A character who cannot cast the spell any other way reads it at the relevant site; one who can cast it keeps the scroll. The Jump Scroll clears the Hidden Spring's muddy climb in Longshade. Two more work the same way (2026-12-10): the **Feather Fall Scroll** (`has_scroll_feather_fall`, the Ashstone Barrow waterfall drop) and the **Disguise Self Scroll** (`has_scroll_disguise_self`, Short Weight in Palmcote). And two more: the **Alarm Scroll** (`has_scroll_alarm`, a ward round the camp when a prisoner is in tow) and the **Comprehend Languages Scroll** (`has_scroll_comprehend_languages`, the Infernal book in Wolves of Langston chapter 5, and the lettering in Ashstone Barrow's Forgotten Shrine). Identify has art (Scroll_of_Identify_Unfaded_Icon.png) but no scroll until it has a use.

A **Charm Person Scroll** (`has_scroll_charm_person`, 50c) is read at the sawyer's pit in Port Valen, where a conversation offers the spell. The bear's Healing Word and the broker's Dissonant Whispers now accept a scroll too (the Healing Word scroll already exists for fights; Dissonant Whispers has no scroll yet).

### Heartwood Fruit (2026-10-20, Bark's reward)

**Heartwood Fruit** (`has_heartwood_fruit`, goodberry icon): five at once from Bark when the player tells him the water runs clean, and five more each season (year x 4 + quarter) when the player goes back and asks if the tree has borne again. Not bought or sold. **Eating one** (the pack's Use button, 5 minutes) adds **one training session** (`training_sessions`), **once a day** (`heartwood_last_day`); a second fruit the same day is refused and stays. It does not touch `last_training_day`, so the day's own training is still open (two sessions a day at most). Fruit not eaten stays in the pack; nothing spoils.

### Books (2026-12-21, the user's reading loop)

A book is a catalog consumable with `effect: { type: "book", days, minutes, teaches: [recipe ids], summary }`, read from the inventory's **Read** button (there are no choices on any page). Each sitting takes `minutes` (an hour) and counts one day; **one sitting per book per campaign day**, and days without reading cost nothing. The last sitting teaches every recipe in `teaches` by setting the same `recipe_<id>` flags a first success sets, and the toast names them. The book is kept, and sells back at half like any book.

- **Where:** only where the Wait menu is open (`pagegate.js`, the same gate as brewing): the inventory greys Read and says why. Also refused in a fight, once today's sitting is done, once finished, and when starving or collapsing at 2 HP or less (as a brew is).
- **Progress:** `<book id>_read` (sittings) and `<book id>_day` (the campaign_day of the last one), created by `gen_gear.js`. The pack shows "Read 3 of 7 days", ", today's reading done", or "Finished".
- **Code:** `equipment.txt use_consumable` (the `book` branch) and `book_teach` (generated from `teaches`); `choicescript_stats.txt codex_use_now` frees the clock's lock for the hour; `inventory.js bookWhy`. A taught recipe must be `discovery: "taught"`, `taughtBy: <book id>` in `crafting-data.js` (`gen_gear.js` and `check_cooking_recipes.js` check both directions). Tests: `book_read_*`, `cook_taught_dish_after_book`, `brew_taught_fire_resistance`, `book_ink_lamp_buy`, `node tools/test_books.js`.
- **The two books, at the Ink & Lamp (Aldren Saye):** **The Hearth Book** (`book_hearth_book`, 30c): Buttered Potato Mash, Cheese and Onion Soup, Pork and Potato Hash (`COOKING_CRAFTING_REFERENCE.md`). **Primer of Wards** (`book_primer_of_wards`, 60c): the Fire Resistance, Cold Resistance and Barkskin potions (`ALCHEMY_CRAFTING_REFERENCE.md`). Both take 7 sittings of an hour. Icons: `Book_Generic_G` and `Book_Generic_H`.

### Fishing (2026-12-23, the user's design)

The **Fishing Rod** (`fishing_rod`, 10c, 1.5 lb, `Fishing_Rod_Unfaded_Icon.png`) is a catalog consumable with `effect: { type: "fishing", minutes: 60 }`, used from the inventory's **Fish** button (no page offers a "fish here" choice). Each go takes an hour, and the rod is kept and never wears. Sold, and bought back at half, by Hollis (Port Valen), the Timbermouth general store, the Alderford store and the Hartwell store.

- **Where:** only where the Wait menu is open, and only at marked water. On the map, a tile's `fish` in `overworld-data.js` ("river", "lake" or "stream"; 15 tiles: the Ashrun and Grey river tiles, the Millstow lake tiles, the Longshade and Westwood streams, Heather Moors, the Gullet Gorge), copied into `ow_fish` by `overworld.txt`. Springs and the roadside ditch have `water` but no `fish`. In a town, the page sets `*set fish_ok_page page_id` and `*set fish_here "<kind>"` (kinds also "pond" and "sea"): Fishmongers' Slip (sea), Millstow lake landing (lake), Alderford (river), Ashrun Holt (river), Fallowmere (pond), Brinewick (sea). Refused in a fight, in dangerous weather (severity 3: storm, blizzard), and when starving or collapsing at 2 HP or less.
- **The catch** (`equipment.txt fish_cast`): a Survival check against DC 10 (stream, pond), 12 (river, lake) or 13 (sea); 2 easier at Pre-Dawn and Dusk and 1 in the rain, 2 harder at Night and in Winter. A pass is one fish (the catalog `fish`). Beating the DC by 5 is the water's **prize fish** instead. A natural 20 is the prize fish and two fish. A natural 1 is a snag: nothing.
- **Prize fish:** Grey Pike (river, 3 lb), Lake Trout (lake and pond, 1.5 lb), Brook Trout (stream, 0.75 lb), Silver Eel (sea, 1.5 lb). Retail 20c, bought at half (10c) by the four rod sellers, which never stock them. Each **cooks as fish** (catalog `cooksAs: "fish"`, `inventory.js cookId`): it fits any recipe's fish box and is spent in the fish's place. Icons in `ICONS/Generic/` are `Grey_Pike.png`, `Lake_Trout.png`, `Brook_Trout.png`, and `Silver_Eel.png`.
- **Code:** `equipment.txt use_consumable` (the `fishing` branch) and `fish_cast`; `choicescript_stats.txt codex_use_now`; `inventory.js fishWhy`; variables in `startup_parts/94_fishing.txt`. Tests: `fish_*` play scripts, `cook_pike_as_fish`, `node tools/test_fishing.js`, `node tools/check_overworld_map.js`.
