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
  - **The Laborer Anchor:** An ordinary dock or farm laborer earns **3 to 4 Copper Bits per day** (~7 Silver Marks / month).
  - **Mechanics-Locked Pricing:** Items within the same mechanical tier (e.g. all 11+DEX Light Armors, or both 13+DEX Medium Armors) share identical price baselines to ensure gameplay fairness.

---

## 1. Weapons & Sidearms

Primary weapons and secondary sidearms can be equipped in the main-hand or stored in the sidearm slot. Finesse weapons dynamically use the higher of Strength or Dexterity for both attack rolls and damage modifiers, and qualify for Rogue Sneak Attack. Prices are locked by damage die, grip, and martial category.

| Item ID | Item Name | Category & Grip | Base Damage | Acquisition & Retail Cost | Mechanical Effects |
|---|---|---|---|---|---|
| `starting` (Ashbrook) | **Heavy Falchion** | One-Handed Melee | `1d8 slashing` | Enlistment (Ashbrook) or Master Smith — **2s 5c** (Blade alone) | Standard 1d8 melee weapon (STR-based). Grants and pairs with the Limestone Boss Buckler (+2 AC when equipped). |
| `starting` / `ash_spear` | **Ash-Wood Spear** | One-Handed Reach Melee | `1d8 piercing` | Enlistment (Ashbrook / Outlaw) or Armorer — **2s 0c** | Reach weapon (STR-based): can attack from Close as well as Engaged. Versatile 1d8 profile in frontline combat. |
| `starting` / `felling_axe` | **Hooked Broadaxe** | Two-Handed Heavy Melee | `1d12 slashing` | Enlistment (Ashbrook) or Master Smith — **5s 0c** | Heavy Two-Handed weapon (STR-based). Forces `weapon_hands = "two_handed"`, automatically stowing off-hand shields. Eligible for Great Weapon Fighting rerolls. Sidearm profile deals 1d8 slashing. |
| `starting` / `matched_dagger` | **Twin Daggers** | One-Handed Finesse | `1d4 piercing` | Enlistment (Port Valen Outlaw) or Cutler — **1s 5c** (pair) | Finesse (uses higher of STR or DEX for attack and damage). Triggers Rogue Sneak Attack (+1d6). |
| `starting` / `hand_crossbow` | **Hand Crossbow** | One-Handed Ranged | `1d6 piercing` | Enlistment (Port Valen Outlaw) or Bowyer — **2s 5c** | Ranged weapon (DEX-based). Single-handed, concealable. Triggers Rogue Sneak Attack (+1d6). |
| `starting` (Scout) | **Recurve Shortbow** | Two-Handed Ranged | `1d6 piercing` | Enlistment (Outlaw Dev Preset) or Bowyer — **2s 5c** | Ranged weapon (DEX-based). Two-handed. Triggers Rogue Sneak Attack (+1d6). |
| `starting` (Disgraced) | **Iron-Shod Quarterstaff** | One-Handed / Versatile Melee | `1d8 bludgeoning` | Enlistment (Disgraced Scion) or Woodworker — **1s 5c** | Versatile blunt weapon (STR-based, 1d6/1d8). |
| `starting` / `bodkin_dagger` | **Slim Dagger** | One-Handed Finesse | `1d4 piercing` | Enlistment (Disgraced Scion) or Cutler — **1s 5c** | Finesse (uses higher of STR or DEX). Triggers Rogue Sneak Attack (+1d6). |
| `starting` (Disgraced) | **Compact Light Crossbow** | Two-Handed Ranged | `1d8 piercing` | Enlistment (Disgraced Scion) or Bowyer — **3s 0c** | Ranged weapon (DEX-based, 1d8). Two-handed. |
| `longshade_quarterstaff` | **Ash Quarterstaff** | One-Handed Melee | `1d6 bludgeoning` | Roan's Wheel Shop (Timbermouth Workshops) — **1s 5c**; sells back for 50% | Plain blunt weapon of straight-grained Longshade ash (STR-based), one-handed, so it pairs with a shield. Versatile: 1d8 in two hands (no shield, not Dueling; 2026-11-25). |
| `longshade_spear` | **Spear** | One-Handed Reach Melee | `1d6 piercing` | Roan's Wheel Shop — **2s 0c**; sells back for 50% | Reach weapon (STR-based, `weapon_type "reach"`): can attack from Close as well as Engaged. Versatile: 1d8 in two hands (no shield, not Dueling; 2026-11-25). |
| `longshade_shortbow` | **Shortbow** | Two-Handed Ranged | `1d6 piercing` | Roan's Wheel Shop — **3s 5c**; sells back for 50% | Ranged weapon (DEX-based). Two-handed. Triggers Rogue Sneak Attack (+1d6). |
| `timber_axe` | **Battleaxe** (martial) | One-Handed Melee | `1d8 slashing` | Master Torvald's Smithy (Alderford) or Halda's Forge (Port Valen) — **4s 0c** | One-handed war axe (STR-based). Compatible with off-hand shields and Dueling Fighting Style (+2 damage). Versatile: 1d10 in two hands (no shield, not Dueling; 2026-11-25). |
| `stiletto` | **Stiletto** | One-Handed Finesse | `1d4 piercing` | Master Torvald's Smithy (Alderford) or Halda's Forge (Port Valen) — **2s 0c** | Refined file-steel thrusting blade. Finesse (STR or DEX). Triggers Rogue Sneak Attack (+1d6). |
| `longsword` | **Longsword** (martial) | One-Handed Melee | `1d8 slashing` | Halda's Forge (Port Valen) — **10s 0c**; smiths buy at 50%, pawnbroker 35% | Straight double-edged blade (STR-based). Versatile: 1d10 in two hands (no shield, not Dueling; 2026-11-25). |
| `rapier` | **Rapier** (martial) | One-Handed Finesse | `1d8 piercing` | Halda's Forge — **12s 0c**; smiths 50%, pawnbroker 35% | Finesse; a Rogue is trained in it. |
| `scimitar` | **Scimitar** (martial) | One-Handed Finesse | `1d6 slashing` | Halda's Forge — **7s 0c**; smiths 50%, pawnbroker 35% | Finesse; a Rogue is trained in it. |
| `shortsword` | **Shortsword** (martial) | One-Handed Finesse | `1d6 piercing` | Master Torvald's Smithy (Alderford) — **6s 0c**; smiths 50%, pawnbroker 35% | Finesse; a Rogue is trained in it. |
| `warhammer` | **Warhammer** (martial) | One-Handed Melee | `1d8 bludgeoning` | Master Torvald's Smithy — **3s 5c**; smiths 50%, pawnbroker 35% | STR-based. Versatile: 1d10 in two hands (no shield, not Dueling; 2026-11-25). |
| `greataxe` | **Greataxe** (martial) | Two-Handed Melee | `1d12 slashing` | Master Torvald's Smithy — **5s 0c**; smiths 50%, pawnbroker 35% | Two-handed (Great Weapon Fighting applies). Heavy: disadvantage below STR 13 (2026-11-25). |
| `mace` | **Mace** | One-Handed Melee | `1d6 bludgeoning` | Master Torvald's Smithy — **2s 5c**; smiths 50%, pawnbroker 35% | Simple weapon. |
| `handaxe` | **Handaxe** | One-Handed Melee | `1d6 slashing` | Marlow's General Goods (Timbermouth) — **1s 5c**; smiths and general stores 50%, pawnbroker 35% | Simple weapon. Thrown (from the fight's Throw button, 2026-11-25). |
| `longbow` | **Longbow** (martial) | Two-Handed Ranged | `1d8 piercing` | Roan's Wheel Shop (Timbermouth) — **6s 0c**; Edda buys at 50%, pawnbroker 35% | Ranged, long reach; takes fire and ice arrows. Heavy: disadvantage below DEX 13 (2026-11-25). |
| `greatsword` | **Greatsword** (martial) | Two-Handed Melee | `2d6 slashing` | Halda's Forge — **15s 0c**; smiths 50%, pawnbroker 35% | Rolls two dice (four on a critical); Great Weapon Fighting rerolls each. Heavy: disadvantage below STR 13 (2026-11-25). |
| `morningstar` | **Morningstar** (martial) | One-Handed Melee | `1d8 piercing` | Master Torvald's Smithy — **4s 0c**; smiths 50%, pawnbroker 35% | STR-based (2026-12-02). |
| `flail` | **Flail** (martial) | One-Handed Melee | `1d8 bludgeoning` | The Anvil & Bit (Hartwell) — **5s 0c**; smiths 50%, pawnbroker 35% | STR-based (2026-12-02). |
| `war_pick` | **War Pick** (martial) | One-Handed Melee | `1d8 piercing` | The Anvil & Bit (Hartwell) — **3s 0c**; smiths 50%, pawnbroker 35% | STR-based. Versatile: 1d10 in two hands (PHB'24; 2026-12-02). |
| `sickle` | **Sickle** | One-Handed Melee | `1d4 slashing` | Timbermouth general store — **1s 2c**; general 50%, pawnbroker 35% | Light (2026-12-02). |
| `light_hammer` | **Light Hammer** | One-Handed Melee | `1d4 bludgeoning` | Master Torvald's Smithy — **1s 5c**; smiths 50%, pawnbroker 35% | Light, Thrown (2026-12-02). |
| `javelin` | **Javelin** | One-Handed Melee | `1d6 piercing` | Timbermouth workshops — **6c**; general 50%, pawnbroker 35% | Thrown (2026-12-02). |
| `greatclub` | **Greatclub** | Two-Handed Melee | `1d8 bludgeoning` | Timbermouth workshops — **4c**; general 50%, pawnbroker 35% | Two-handed, not Heavy (PHB'24; 2026-12-02). |
| `dart` | **Dart** | One-Handed Finesse | `1d4 piercing` | Hollis (Port Valen) — **2c**; general 50% | Finesse, Thrown. It also swings in melee like a dagger, because a thrown weapon here is a melee weapon you can throw (2026-12-02). |
| `light_crossbow` | **Light Crossbow** | Two-Handed Ranged | `1d8 piercing` | Esthorpe archery lodge — **7s 0c**; general 50%, pawnbroker 35% | DEX-based, long reach. Loading is not modelled; bolts are uncounted (2026-12-02). |
| `pike` | **Pike** (martial) | Two-Handed Reach | `1d10 piercing` | Master Torvald's Smithy — **3s 0c**; smiths 50%, pawnbroker 35% | Heavy, Reach: strikes one band further (2026-12-02). |
| `glaive` | **Glaive** (martial) | Two-Handed Reach | `1d10 slashing` | The Anvil & Bit (Hartwell) — **6s 0c**; smiths 50%, pawnbroker 35% | Heavy, Reach (2026-12-02). |
| `halberd` | **Halberd** (martial) | Two-Handed Reach | `1d10 slashing` | Halda's Forge (Port Valen) — **7s 0c**; smiths 50%, pawnbroker 35% | Heavy, Reach (2026-12-02). |
| `heavy_crossbow` | **Heavy Crossbow** (martial) | Two-Handed Ranged | `1d10 piercing` | Halda's Forge (Port Valen) — **13s 0c**; smiths and bowyers 50%, pawnbroker 35% | Heavy: disadvantage below DEX 13. Loading not modelled; bolts uncounted (2026-12-02). |
| `longsword_plus1` / `rapier_plus1` / `dagger_plus1` / `mace_plus1` / `shortbow_plus1` / `greataxe_plus1` | **Longsword +1**, **Rapier +1**, **Dagger +1**, **Mace +1**, **Shortbow +1**, **Greataxe +1** | as the plain weapon | as the plain weapon | Quest rewards only, sold nowhere (one of them, picked by class, in the Ashstone Barrow's Gilded Reliquary, 2026-12-07); **90s 0c** retail; smiths 50%, pawnbroker 35% | Magic +1 to attack and damage rolls, and magical against nonmagical-weapon resistance (2026-12-02). |
| `ice_spiked_greatclub` | **Ice Spiked Greatclub** | Two-Handed Melee | `1d8 bludgeoning` | Quest reward only, sold nowhere (the young frost giant's club at the Ashstone Barrow's Glacier's Spine, 2026-12-07); **150s 0c** retail; smiths 50%, pawnbroker 35% | Magic +1 to attack and damage; every hit adds 1d4 cold as its own packet (loadout bonusDamage); a critical hit stuns a target still standing for its next turn (loadout critStun). No icon yet. |
| `maul` | **Maul** (martial) | Two-Handed Melee | `2d6 bludgeoning` | Master Torvald's Smithy — **5s 0c**; smiths 50%, pawnbroker 35% | Rolls two dice (four on a critical); Great Weapon Fighting rerolls each. Heavy: disadvantage below STR 13 (2026-11-25). |
| `road_club` | **Wooden Club** | One-Handed Melee | `1d4 bludgeoning` | Not sold: dropped by robbers on the road (a robber with a club, 40%) — pawnbroker 35%, Roan's Wheel Shop 50% (**5c** retail) | A plain knotted club banded with iron at the head. |
| `rough_spear` | **Rough Spear** | One-Handed Reach Melee | `1d6 piercing` | Not sold: dropped by robbers on the road (a robber with a spear, 40%) — pawnbroker 35%, Roan's Wheel Shop 50% (**8c** retail) | A straight ash pole with a wired-on iron head. Reach (STR-based): can attack from Close. Versatile: 1d8 in two hands (no shield, not Dueling; 2026-11-25). |
| `cord_sling` | **Cord Sling** | One-Handed Ranged | `1d4 bludgeoning` | Not sold: dropped by robbers on the road (a robber with a sling, 40%) — pawnbroker 35%, Roan's Wheel Shop 50% (**4c** retail) | Braided cord and a leather pouch for throwing stones. |
| `hunting_bow` | **Hunting Bow** | Two-Handed Ranged | `1d6 piercing` | Not sold: dropped by robbers on the road (a robber with a bow, 40%) — pawnbroker 35%, Roan's Wheel Shop 50% (**15c** retail) | A plain yew stave with a waxed string. |

---

## 2. Off-Hand Shields

| Item ID | Item Name | Slot | Acquisition / Cost | Mechanical Effects |
|---|---|---|---|---|
| `has_shield` / `shield_equipped` | **Oak Shield / Buckler** | Off-Hand | Enlistment (Ashbrook Falchion) or Torvald's Smithy (**3s 0c**) | **+2 Armor Class (AC)** when strapped on. Can be toggled on/off in the dossier. Automatically stows if a two-handed weapon is drawn. Enables Fighter *Protection* Fighting Style. |

---

## 3. Torso Armor

Torso armor sets the character's base AC calculation in `recalculate_armor_class`. All armors within the same category share identical pricing to reflect mechanical parity.

| Item ID | Armor Name | Armor Class Category | Base AC Formula | Acquisition & Retail Cost | Mechanical Interaction & Rules |
|---|---|---|---|---|---|
| `brigandine` | **Studded Gambeson** | Medium Armor | `13 + DEX (max +2)` | Enlistment (Ashbrook), Armorer, or Halda's Forge (Port Valen, Middle Ward) — **7s 0c** | Solid protection against slashing and bludgeoning. Caps DEX contribution at +2. Identical mechanical tier to the Iron Chain Shirt. |
| `chain_jack` | **Iron Chain Shirt** | Medium Armor | `13 + DEX (max +2)` | Enlistment (Ashbrook), Armorer, or Halda's Forge (Port Valen, Middle Ward) — **7s 0c** | Interlocking scrap iron rings over wool. Caps DEX contribution at +2. Identical mechanical tier to the Studded Gambeson. |
| `plate_harness` | **Iron Plate Harness** | Heavy Armor | `16 (no DEX)` | Halda's Forge (Port Valen, Middle Ward) — **15s 0c** | Overlapping iron plates riveted over a mail coat. A flat AC 16 that ignores DEX entirely, so it beats medium armor unless DEX is high. Needs heavy-armor training (fighters only). |
| `hide_armor` | **Hide Armor** | Medium Armor | `12 + DEX (max +2)` | Ashrun Holt hide yard (Timbermouth) — **3s 0c**; general 50%, pawnbroker 35% | Laced cured hides (2026-12-02). No icon yet. |
| `studded_leather` | **Studded Leather** | Light Armor | `12 + DEX (full)` | Roan's workshops (Timbermouth) — **11s 0c**; general 50%, pawnbroker 35% | Riveted leather coat (2026-12-02). No icon yet. |
| `ring_mail` | **Ring Mail** | Heavy Armor | `14 (no DEX)` | Master Torvald's Smithy (Alderford) — **14s 0c**; smiths 50%, pawnbroker 35% | Metal: Shocking Grasp has advantage against it. Stealth disadvantage not modelled (2026-12-02). |
| `breastplate` | **Breastplate** | Medium Armor | `14 + DEX (max +2)` | The Anvil & Bit (Hartwell) — **40s 0c**; smiths 50%, pawnbroker 35% | Metal (2026-12-02). No icon yet. |
| `buff_coat` | **Scaled Coat** | Light Armor | `11 + DEX (full)` | Enlistment (Ashbrook) or Tanner — **3s 0c** | Supple hide with scale reinforcement. Full DEX bonus applies. Identical mechanical tier to all Light Armors. |
| `leather_cuirass` / `leather` | **Leather Armor** | Light Armor | `11 + DEX (full)` | Enlistment (Outlaw) or Leatherworker — **3s 0c** | Form-fitted hardened leather. Full DEX bonus applies. |
| `thief_leather` | **Leather Jerkin** | Light Armor | `11 + DEX (full)` | Enlistment (Outlaw) or Black Market — **3s 0c** | Lined with hidden pockets and pouches for concealed carry. Full DEX bonus applies. |
| `scout_wraps` | **Scout Wraps** | Light Armor | `11 + DEX (full)` | Enlistment (Outlaw) or Tanner — **3s 0c** | Silent movement wraps. Full DEX bonus applies. |
| `scholars_cassock` / `cloth` | **Scholar's Robe** | Cloth / Unarmored | `10 + DEX (full)` | Enlistment (Disgraced) or Tailor — **1s 0c** | Ordinary clothing. Qualifies for Wizard *Mage Armor* (`13 + DEX`) and Barbarian *Unarmored Defense* (`10 + DEX + CON`). |
| `reinforced_doublet` | **Canvas Jacket** | Cloth / Unarmored | `10 + DEX (full)` | Enlistment (Disgraced) or Draper — **1s 0c** | Stiffened canvas. Counts as cloth/unarmored. |
| `tailored_vest` | **Travel Coat** | Cloth / Unarmored | `10 + DEX (full)` | Enlistment (Disgraced) or High Clothier — **1s 0c** | Noble travel garments. Counts as cloth/unarmored. |
| `traveling_cloak` | **Traveling Robes** | Cloth / Unarmored | `10 + DEX (full)` | Outfitter / Chandler — **1s 0c** | Traveling mantle and robes. Counts as cloth/unarmored. |

---

## 4. Headwear Slot (`equipped_head_id`)

Headwear is divided into physical armor (+1 AC) and non-armor headwear (0 AC, cosmetic / warmth).

| Item ID | Item Name | AC Bonus | Counts as Armor? | Acquisition & Retail Cost | Description & Mechanical Details |
|---|---|---|---|---|---|
| `torvald_iron_sallet` | **Iron Skullcap** | **+1 AC** | **Yes** (`head_is_armor = true`) | Master Torvald's Smithy (Alderford) or Halda's Forge (Port Valen) — **3s 0c** | Plain riveted steel skullcap with guild touchmark. Grants flat **+1 AC**. Because it counts as wearing real armor, it **suppresses** Wizard *Mage Armor* and Barbarian *Unarmored Defense*. |
| `torvald_hide_cap` | **Leather Watch Cap** | 0 AC | No | Master Torvald's Smithy (Alderford) — **8c** | Stiffened blackened leather cap. Cosmetic/warmth headwear. Does not interfere with unarmored/cloth abilities. |
| `arming_cap` | **Linen Cap** | 0 AC | No | Enlistment (Ashbrook) or Tailor — **8c** | Quilted linen and wool cap worn beneath iron helmets. Cosmetic headwear. |
| `camo_hood` | **Mottled Hood** | 0 AC | No | Enlistment (Outlaw) or Draper — **8c** | Mottled dark hood designed to break facial contours in brush and fog. Cosmetic headwear. |
| `scholar_coif` | **Scholar's Cap** | 0 AC | No | Enlistment (Disgraced) or Scribe Shop — **8c** | Tailored linen cap worn by academics, tutors, and scions. Cosmetic headwear. |
| `none` | **Bare Head** | 0 AC | No | Default / Unequipped | No headgear worn. |

---

## 5. Cloaks Slot (`equipped_cloak_id`)

Worn over the shoulders. Standard civilian and military mantles share a flat **1s 0c** baseline. **Cloaks are mechanical:** each one carries percent cuts to the cold, wet-weather and (for some) heat parts of outdoor exposure (`equipment.txt` `garment_traits`, summed over every worn slot by `calendar.txt` `calc_exposure`), which is how fast cold, heat and foul weather burn through food and rest on long outdoor stretches. The Gilt Needle sells more cloaks (section 15). The player swaps cloaks from the dossier (Equipment > Apparel) or the inventory panel's Cloak dropdown: the origin's own cloak is always on offer, plus any owned alternative such as Talia's.

| Item ID | Item Name | Acquisition & Retail Cost | Description & Mechanical Role |
|---|---|---|---|
| `talia_oiled_cloak` | **Talia's Cloak** | Talia's Shed (Alderford) — Quest Reward (Priceless) | Heavy oil-dark cloak saturated with mutton tallow and neatsfoot dubbin to repel salt spray and marsh rot. **Cold -50%, wet -80%** (the best against rain and storms). Awarded alongside the river crossing protection (`prep_waterproof_gear`). |
| `wool_mantle` | **Wool Mantle** | Enlistment (Ashbrook) or Weaver — **1s 0c** | Coarse, heavy-spun wool cloak pinned with an iron brooch. **Cold -65%, wet -30%** (the warmest). |
| `camo_cloak` | **Mottled Cloak** | Enlistment (Outlaw) or Dyer — **1s 0c** | Mottled marsh-green and brown wool cloak for blending into reeds and scrub. **Cold -40%, wet -40%** (thin, the weakest all-rounder). |
| `weather_cloak` | **Marcher Weather Cloak** | Enlistment (Disgraced) or Outfitter — **1s 0c** | High-collared travel cloak treated with pine-oil against frontier rains. **Cold -30%, wet -65%** (rain-proof). |
| `none` | **None** | Default / Unequipped | Bare shoulders. |

---

## 6. Handwear Slot (`equipped_hands_id`)

Handwear and weapon wraps. The wraps below are cosmetic; the gloves sold at the Gilt Needle carry traits (section 15). Swap from the inventory panel: your origin's own piece is always on offer, and Rorik's wraps come back once you have swapped them out. All non-armor wraps share a flat **8c** baseline.

| Item ID | Item Name | Acquisition & Retail Cost | Description & Mechanical Role |
|---|---|---|---|
| `rorik_grip_wraps` | **Grip Wraps** | Veteran Rorik (`camp_night.txt`) / Outfitter — **8c** | Dense coils of tarred linen wound around palms and knuckles to protect against blistering and wet hilt slippage. Equippable cosmetic handwear. |
| `leather_wraps` | **Leather Wraps** | Enlistment (Ashbrook) or Cobbler — **8c** | Boiled-leather straps wrapped around wrists and forearms for weapon grip. Cosmetic handwear. |
| `archer_bracers` | **Archer Bracers** | Enlistment (Outlaw) or Bowyer / Tanner — **8c** | Flexible leather forearm bracers protecting against bowstring slap. Cosmetic handwear. |
| `scribe_gloves` | **Scribe's Gloves** | Enlistment (Disgraced) or Guild Stationer — **8c** | Supple fingerless calfskin writing gloves with tailored wrist supports. Cosmetic handwear. |
| `none` | **Bare Hands** | Default / Unequipped | Unwrapped hands. |

---

## 7. Waist Slot (`equipped_waist_id`)

Standard field belts and frogs share a flat **1s 0c** baseline. Belts are cosmetic and swap the same way as gloves (origin belt, Rorik's campaign belt once swapped out).

| Item ID | Item Name | Acquisition & Retail Cost | Description & Mechanical Role |
|---|---|---|---|
| `rorik_campaign_belt` | **Campaign Belt** | Veteran Rorik (`camp_night.txt`) — Veteran Gift (Priceless) | Worn, heavy leather field belt reinforced with hammered iron rivets and a reinforced frog. Equippable cosmetic belt. |
| `soldiers_belt` | **Soldier's Belt** | Enlistment (Ashbrook) or Harness-Maker — **1s 0c** | Broad harness-leather belt with forged iron buckle and heavy scabbard frog. Cosmetic belt. |
| `scabbard_belt` | **Scabbard Belt** | Enlistment (Outlaw) or Black Market — **1s 0c** | Supple leather belt fitted with low-profile loops and hidden sheath slots. Cosmetic belt. |
| `satchel_harness` | **Satchel Harness** | Enlistment (Disgraced) or Scribe — **1s 0c** | Cross-body shoulder and waist leather harness carrying document cylinders. Cosmetic belt. |
| `sustaining_belt` | **Sustaining Belt** | Quest find only, sold nowhere (the bottom of the pool in the Ashstone Barrow's hidden cave mouth, Perception DC 20 on a dive, 2026-12-07); **100s 0c** retail; pawnbroker 35% | Magic. Worn, the hunger clock runs slower: each day of meals stretches by max(1, CON modifier) days (`calendar.txt advance_time` scales the meal minutes by 2160 / (2160 + 1440 x days); the map walk in `overworldmap.js mealBurn` and the condition card in `index.html` match). No icon yet. |
| `none` | **None** | Default / Unequipped | Bare waist. |

---

## 8. Footwear Slot (`equipped_feet_id`)

Standard travel and combat boots share a flat **1s 5c** baseline. Two quest boots carry grandfathered weather traits because their own text promises it: **Talia's deck boots rain -30%** and **Brant's iron-heel boots rain -20%**; every other boot below is neutral. The Gilt Needle sells more (section 15).

| Item ID | Item Name | Acquisition & Retail Cost | Description & Mechanical Role |
|---|---|---|---|
| `talia_deck_boots` | **Talia's Deck Boots** | Talia's Shed (Alderford) — Quest Reward (Priceless) | Waterproofed leather deck boots, pitch- and wax-sealed river-tight against marsh damp. Equippable boots (**rain -30%**); awarded alongside river crossing protection (`prep_waterproof_gear`). |
| `brant_iron_heel_boots` | **Brant's Iron-Heel Boots** | Port Valen — Rotten Rib Quest (Brant), Quest Reward (Priceless) | Heavy bull-hide boots pitch-sealed against estuary damp, fitted with caulked iron heel-plates for slipway grip. Equippable boots (**rain -20%**). |
| `marching_boots` | **Marching Boots** | Enlistment (Ashbrook) or Cordwainer — **1s 5c** | Thick oxhide boots studded with iron nail-heads for traction in heavy clay mud. Cosmetic footwear. |
| `scout_boots` | **Scout Boots** | Enlistment (Outlaw) or Tanner — **1s 5c** | Supple, silent moccasin boots lined with sheepskin for muffled footing. Cosmetic footwear. |
| `riding_boots` | **Riding Boots** | Enlistment (Disgraced) or Master Bootmaker — **1s 5c** | High-topped calfskin riding boots built for saddle stirrups and highway travel. Cosmetic footwear. |
| `none` | **Bare Feet** | Default / Unequipped | Unshod feet. |

---

## 9. Neckwear & Relics Slot (`equipped_neck_id`)

| Item ID | Item Name | Attunement? | Acquisition & Retail Cost | Mechanical & Narrative Details |
|---|---|---|---|---|
| `hearthstone_talisman` | **Torvald's Hearthstone Talisman** | **Yes** (Consumes 1 Attunement Slot) | Master Torvald (Alderford) — Quest Reward (Priceless Artifact) | Ancient dark furnace lodestone banded in cold-hammered iron on oxhide cord. When attuned (`hearthstone_attuned = true`), grants **+1 Constitution** (`constitution + 1`), recalculating maximum HP and Constitution modifier. Automatically equips to Neck when attuned. |
| `none` | **Bare Throat** | No | Default / Unequipped | No necklace or talisman worn. |

---

## 10. Rings Slot (`equipped_ring1_id`, `equipped_ring2_id`)

Both Ring 1 and Ring 2 share the same item pool and can be equipped on either hand.

| Item ID | Item Name | Attunement? | Acquisition & Retail Cost | Mechanical & Narrative Details |
|---|---|---|---|---|
| `toll_seal_ring` | **Officer's Signet Ring** | No | Black Sinks Strongbox — Loot (Pawn/Fence Value: **8s 0c**) | Tarnished silver signet ring stamped with the three-headed imperial hawk. Physical proof of the fallen Meridian Empire's provincial customs post. Equippable on either ring finger. Worn, it lets the wearer cast **Guidance** (a character who already knows it gets nothing extra). |
| `althea_votive_ring` | **Althea's Stone Ring** | No | Chapel of Saint Althea — Pious Offering (**6c** temple donation) | Flat river stone drilled and bound in silver wire, offered by watermen before river crossings. Equippable on either ring finger. |
| `night_eye_ring` | **Night-Eye Ring** | No | Silt-Gate Vault strongbox, once ever (the first time it is opened) | Black horn polished smooth by many thumbs, a smuggler's ring. **Worn in either ring slot, the wearer sees in the dark** (`sees_in_dark`: no light needed, no darkness disadvantage, no ambush in the dark), the same as darkvision. Not attuned: the cost is one of the two ring slots. Unsellable. |
| `none` | **Bare Finger** | No | Default / Unequipped | Empty ring slot. |

---

## 11. Carried Field Tools & Consumables (Mechanical Inventory)

These items are carried in the player's satchel/inventory and provide active mechanical utility in skill checks, exploration, or combat:

| Variable | Item Name | Type | Acquisition Source / Retail Cost | Exact Mechanical Effect |
|---|---|---|---|---|
| `has_iron_crowbar` | **Iron Prybar** (Sapper's Pinch Crowbar) | Field Tool | Master Torvald's Smithy (Alderford) or Halda's Forge (Port Valen) — **1s 2c** | Cold-forged crowbar and tempered climbing pegs. **Grants Advantage on Strength/Athletics and Force/Pry checks** (e.g., prying waterlogged timbers in Alderford's weir or forcing barred stone doors). |
| `has_althea_phial` | **Saint Althea's Water** | Consumable Holy Relic | Deacon Corbel (Alderford) — grain-delivery reward (`alderford.txt:3211`). No vendor stocks it and it has no sell rates. Retail **5s 0c** (`tools/gear_catalog.json`) | Stackable. Used at will (combat item option, the dossier's Satchel, or the inventory panel's **Use** button) to **restore 2d4 + 2 Hit Points**. In combat it costs the turn and has no limit; out of combat it shares the once-a-day instant-heal limit (`last_mundane_treatment_day`) with the Dredge-End hedge-doctor. Refused, and not consumed, at full HP. |
| `prep_waterproof_gear` | **Waterproofing Dubbin Tins** | Gear Treatment | Talia's Shed (Reward) or Chandler / Cobbler — **7c** | Waterproofs boots, weapon frogs, and leather harness. Negates cold-water exposure hazards and prevents disadvantage during river barge transits. |
| `unique_buff` (Warming Liniment) | **Warming Liniment** | Timed Boon | Ambrose's Still-Room (Port Valen, Herb-Pounder Close) — **1s** | **+1 STR for 12 hours** through `apply_unique_buff`. A +1 only raises the modifier when it lifts an odd score onto the next even number. Takes one of the 3 unique-buff slots, so it stacks with food, drink, sleep and other unique boons. Hidden while active. |
| `unique_buff` (Clear-Head Draught) | **Clear-Head Draught** | Timed Boon | Ambrose's Still-Room (Port Valen, Herb-Pounder Close) — **1s** | **+1 WIS for 12 hours** through `apply_unique_buff`. Same parity rule as the liniment. Hidden while active. |
| `has_linen_bandage` | **Linen Bandage** | Consumable (dressing) | Ambrose's Still-Room (Port Valen) — **5c** | Stackable. Used from the Satchel or the inventory panel's **Use** button to bind a wound: **+1 HP from your next sleep that heals**, then it is used up (`dressing_on`, `dressing_bonus`; the status line shows "Wounds Dressed"). Refused, and not consumed, at full HP or while a dressing is already on. Not a healing item, so it has no once-a-day limit. Not buyable back. |
| `has_trail_rations` | **Trail Rations** | Consumable (ration, food 2160) | Hollis & Daughters (Lantern Lane) — **2c**; sells back for 1c | Stackable, a whole meal (36 hours of hunger). **Eaten by hand** from the inventory panel or the satchel (refused within 6 hours of the last meal): the clock goes to 0. **The game eats one for you only to stop starvation:** when the hunger clock reaches 2160 minutes (the starving point; Hungry at 1080 is only a label), on the road or in a dungeon, never in a town, and a ration goes before any smaller food (`calendar.txt` `advance_time`, `food_pick`). The travel, camp and den pages say what was eaten (`food_note_build`). The camp no longer has an Eat button. **Camping on the overworld** (`overworld.txt` `ow_camp`, an 8-hour sleep on any tile that is not a town): the camp counts as a shared bunk, so the wool blanket's +1 HP works there; the oilcloth halves the rain wear while you sleep out; an owned flint and tinderbox halves the cold wear (`exposure_camping` in `calc_exposure`). None is needed to camp: fatigue clears anyway, but sleeping out in bad weather without them costs more hunger. |
| `has_lye_soap` | **Lye Soap** | Consumable (wash) | Hollis & Daughters (Lantern Lane) — **2c**; sells back for 1c | Stackable, and **one twist is used up per wash**. Used from the Satchel or the inventory panel: **hygiene back to Clean** (resets `minutes_since_wash`), no boon and no healing, like the room basins. **Needs a stream, river or shore within reach** (`equipment.txt` `water_at_hand`). **That is false in every town, so it does nothing in Port Valen**: the city has the Conduit Baths, room basins and the Corve parlor for washing. On the overworld it is true on a tile whose data has a `water` phrase (`overworld-data.js`; Ashrun Mouth, "the river", and Ashrun Holt, "the Ashrun"), so a camp there can wash. Tiles also take a `climate` (steps colder or hotter than Port Valen, fed to `climate_shift`; Longshade Edge is -1), which moves temperature only, never rain or storms. Refused, and not consumed, with no water at hand, within 6 hours of the last wash, or before the player is independent (when the clock is not running). |
| `has_hemp_rope` | **Hemp Rope** | Field Tool (stock) | Hollis & Daughters — **8c**; sells back for 4c | Stackable. Fifty feet of tarred hemp. **No effect yet:** it exists so climbing, lowering and tying options can be added to quests later (spend one with `sell_gear`). |
| `has_pitch_torch` | **Torch** | Field Tool (stock) | Hollis & Daughters — **2c**; sells back for 1c | Stackable. About an hour of light. **No effect yet** (future dark-place options). |
| `has_lamp_oil` | **Lamp Oil** | Field Tool (stock) | Hollis & Daughters — **3c**; sells back for 1c | Stackable. Fuel for the hooded lantern. **No effect yet.** |
| `has_grease_flask` | **Grease Flask** | Thrown Consumable | Hollis & Daughters — **5c**; sells back for 2c | Stackable. Thrown from the **Throw** button on the fight menu (a fly-out of throwables) as an action: Dex save or the foe is greased (DC 10 Dex check when it moves, or it falls prone and loses its turn; attacks from Close range on a prone foe have advantage). |
| `has_alchemists_fire` | **Alchemist's Fire** | Thrown Consumable | Ambrose's Still-Room — **25c**; sells back for 12c | Stackable. Thrown as an action: Dex attack vs AC, 1d4 fire (+2 on a greased foe), then burns 1d4 for 3 of its turns. Fire attacks have advantage on a greased foe. |
| `has_mortar_pestle` | **Mortar and Pestle** | Field Tool (stock) | Ambrose's Still-Room — **30c**; sells back for 15c | Stackable. A brewing tool, one of the three the crafting menu pulls in by itself (vial, burner, mortar). **No bonus on Medicine checks since 2026-10-23** (the user removed the +1 that `dice_engine.txt roll_d20_check` used to add); the Root Hollow bear still lets you grind a mash with it. |
| `has_empty_potion_vial` | **Empty Potion Vial** | Field Tool (stock) | Ambrose's Still-Room — **1c**; sells back for 1c | Stackable, weight 0.1. A crafting supply: one is used up for each potion brewed (ALCHEMY_CRAFTING_REFERENCE.md). Nothing consumes it yet. Icon: the user's `05-empty-vial.png`. |
| `has_portable_burner` | **Portable Burner** | Field Tool (stock) | Ambrose's Still-Room — **45c**; sells back for 22c | Stackable, weight 4. The flame for brewing on the road or at camp. It burns a flask of lamp oil for every five brews (a caster with Fire Bolt, Prestidigitation or Control Flames lights it for nothing); see ALCHEMY_CRAFTING_REFERENCE.md. Price and weight invented 2026-10-23 (the user gave none). Icon: the user's `07-portable-burner.png`. |
| `has_mending_draught`, `has_brine_antivenom`, `has_tidebreath_elixir`, `has_darksight_tonic`, `has_fortifying_tonic`, `has_restful_balsam`, `has_clearhead_tea`, `has_winterward_tea`, `has_surestep_cordial` | **The nine brewed potions** | Crafted (Craft view) | Not sold; made from two herbs and an empty vial (ALCHEMY_CRAFTING_REFERENCE.md) | Stackable, weight 0.3, drinkable (5 minutes, not in a fight). Mending Draught: +2 HP on the next sleep that heals (stacks with a bandage). Brine Antivenom: 4h poison resistance and advantage on poison saves. Tidebreath Elixir: 10 minutes of held breath (no scene asks for it yet). Darksight Tonic: 4h without the dungeon dark. Fortifying Tonic: +4 temporary HP. Restful Balsam: the next sleep leaves Well Rested. Clearhead Tea: ends Clouded Mind, then +2 on the next INT or WIS check within 4h. Winterward Tea: 4h of half the cold. Surestep Cordial: 8h of +3 on footing checks. Details and numbers in ALCHEMY_CRAFTING_REFERENCE.md. |
| `has_hooded_lantern` | **Hooded Lantern** | Field Tool (stock) | Hollis & Daughters — **12c**; sells back for 6c | Stackable. Iron lantern with horn windows and a sliding tin shutter. **No effect yet**; when light becomes a mechanic it is the lasting item and lamp oil is what gets used up. |
| `has_tool_kit` | **Repair Kit** | Field Tool (stock) | Hollis & Daughters — **2s**; sells back for 1s | Stackable. Canvas roll with a hammer, chisel, awl, pliers, folding saw and wire for field repairs and simple mechanisms. Its hint reads **"+1 on repair and mechanism checks"**. A scene marks a grounded repair or mechanism task, then the shared check engine automatically adds `+1` if the kit is carried. Such tasks use Investigation, Sleight of Hand, or both; a repair kit does not improve unrelated searching, pickpocketing, Survival, or harvesting. The save-safe internal item id remains `tool_kit`. Deliberately not sold by Halda or Vael, whose stock is narrower. |
| `has_lute` | **Lute** | Field Tool (stock) | Hollis & Daughters — **4s**; sells back for 2s | Stackable. A pear-bellied maple lute with seven gut strings. Its hint reads **"+1 on performance checks"**. A scene marks a performance (music for a room, a song) with `check_task_type "perform"` before the roll, then the shared check engine (`dice_engine.txt`) adds `+1` if the lute is carried, the same way the Repair Kit works for `"repair"`. A cantrip, a speech or a haggle is not a performance and does not set it. The radiant bard job, "Music for an Evening" (`hall_perform.txt`), sets it on every set. |
| `has_water_jug` | **Water Jug** | Field Tool (stock, holds water) | Hollis & Daughters, Marlow's General Store and the Alderford Lower Wharf market — **5c**; sells back for 2c | Stackable, **one item that is empty or full** (`jug_full` counts the full ones). About a gallon: **1 pound empty, 8 full**. Filled at open water (a camp beside a stream, the Hidden Spring, the cleaned Clear Pool), 5 minutes. Thrown in a fight from the Throw button (an action at Mid-Range, Dexterity attack against AC, no damage): a hit leaves the foe **Wet** for 3 turns (cannot catch fire, resists fire, takes double cold and lightning); the water is spent, the jug stays. The hover line shows how many are full. |
| `has_tinderbox` | **Flint and Tinderbox** | Field Tool (stock) | Hollis & Daughters — **4c**; sells back for 2c | Stackable. Striker, flint and char-cloth. **No effect yet** (future fire-lighting options). |
| `has_chalk_sticks` | **Chalk Sticks** | Field Tool (stock) | Hollis & Daughters — **2c**; sells back for 1c | Stackable. Six sticks, for marking a wall or a route. **Used in the Silt-Gate channels dungeon:** each chalk mark at a hallway junction uses one stick (a bundle is six marks; opening a new bundle uses the item up), takes 5 minutes, and lasts forever; a chalked junction skips its encounter roll when you arrive at it and shows solid on the map (`dungeon.txt` `dg_chalk_mark`). |
| `has_camp_kit` | **Camp Kit** | Field Tool | Hollis & Daughters, Marlow's General Store, the Alderford lower wharf market — **30c**; sells back for 15c | Replaced the wool blanket (2026-10-15). A canvas tent with poles and pegs rolled in a wool bedroll, with needle and thread. Weight 8. **The bedroll gives +1 HP on a night's sleep in a shared bunk or at a camp** while there is a wound to mend (`sleep_is_shared`). **The tent takes a share off the wet part of exposure whenever the exposure is a camp's** (a night, a short rest, a drill or a mend), and it stacks with the oilcloth: half while the kit is New, a third once it is Worn, a sixth once it is Ragged. **It wears:** `camp_kit_wear` rises each night's camp by 1, 2 in rain, 3 in a storm; Worn from 8, Ragged from 16, past use at 24 (a spare takes its place, otherwise it is gone). The camp menu offers **Mend the camp kit** (1 hour, Survival or Sleight of Hand DC 12, the Tool Kit adds +1) once it is Worn: a pass takes 8 points off. |
| `has_shovel` | **Shovel** | Field Tool | the three general stores — **8c**; sells back for 4c | Weight 3. Halves the time to dig up the Circle of Ferns grave in the Longshade Forest (two hours by hand, one with it). |
| `has_fire_arrow` | **Fire Arrow** | Special ammunition | the Longshade trapper (Merrick Thole) — **5c**; he buys back for 2c | Stackable, weight 0.1. A bow attack that also does +1d4 fire (+2 on a greased target) and sets the target burning for 2 turns; counts as a fire attack (advantage on a greased target). Shot from the fight menu ("Shoot: Fire Arrow") while wielding a bow; the arrow is spent hit or miss. |
| `has_ice_arrow` | **Ice Arrow** | Special ammunition | the Longshade trapper — **8c**; he buys back for 4c | Stackable, weight 0.1. A bow attack that also does +1d4 cold and Slows the target (it cannot Dash on its next turn). "Shoot: Ice Arrow". |
| `has_waxed_oilcloth` | **Oilcloth Sheet** | Field Tool | Hollis & Daughters — **6c**; sells back for 3c | Stackable, but a second one does nothing. **Halves whatever is left of the rain-and-storm part of outdoor exposure** in `calendar.txt` `calc_exposure`, after the worn cloak's wet cut (a storm's +40% becomes +20% with no cloak, and Talia's cloak's +8% becomes +4%). It does not touch cold or heat. |
| `has_lockpick_set` | **Lockpick Set** | Field Tool (stock) | Vael & Son, Locksmiths' Close — **3s**; sells back for 1s 5c | Stackable. A leather roll of picks, tension wrenches and a rake. Its hint reads **"Advantage on lock checks"**, but **no scene offers a lock check yet**, so it does nothing today. When one does, gate the option on `has_lockpick_set`, set `advantage` (the prybar does the same in Alderford) and name the skill "Thieves' Tools" so a rogue's expertise (`expertise_2`, double proficiency, applied in `roll_d20_check`) counts. The option must stay additive (a harder route exists without it). |
| `has_padlock` | **Padlock and Key** | Field Tool (stock) | Vael & Son — **8c**; sells back for 4c | Stackable. Heavy brass padlock, two keys. **No effect yet** (future "lock it behind you" options; spend one with `sell_gear`). |
| `has_door_bolt` | **Door Bolt** | Field Tool (stock) | Vael & Son — **5c**; sells back for 2c | Stackable. Forged slide-bolt with a keeper plate and screws, small enough to pack. **No effect yet** (future "bar the door" options in rooms and camps). |
| `has_iron_manacles` | **Iron Manacles** | Field Tool (stock) | Vael & Son — **15c**; sells back for 7c | Stackable. Hinged cuffs on a short chain, one key. **No effect yet** (future "bind a captive" options). |
| `scrap_steel` | **Scrap Steel** | Salvage (count) | Dredge-End night ambush victory: 1 to 3 pieces | Bent blades and iron fittings. Halda's Forge buys them by weight at **5c a piece** (all at once). Not sold by any shop. |
| `frog_slime` | **Frog Slime** | Salvage (count, ingredient) | Harvested from a giant frog (Survival DC 10) | Counted like Scrap Steel. Ambrose's Still-Room buys it at **4c a piece**. |
| `sluice_moss` | **Sluice Moss** | Salvage (count, ingredient) | The Landing (Silt-Gate channels, room 1): scraped from the wet brick, Nature or Survival DC 10, once per dungeon refill, 15 minutes (`dungeon.txt` `dg_forage`, 2026-10-18) | Counted like Frog Slime. One piece on a pass, two when the total beats the DC by 5. A miss spoils the patch until the refill. Ambrose buys it at **1c** a piece; kept as an ingredient for the alchemy system to come. |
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
| `bone_shard` | **Bone Shard** | Salvage (count, ingredient) | Left by each skeleton destroyed in the Ashstone Barrow (2026-12-07), gathered automatically; also the Nine Court's ingredient (retconned from "bone ash") | Ambrose and Tomlin buy it at **10c a piece**. No recipe uses it yet (`MECHANIC_IDEAS.md`, "Bone Shard"). |
| `myrrhcap` | **Myrrhcap** | Salvage (count, ingredient) | The Ashstone Barrow's Emerald Artery (2026-12-07): the glowing mushrooms on the stream banks, Nature DC 12 (3 on a pass, 1 on a fail), once per barrow refill, 10 minutes; the Nine Court renders black myrrh-gum from it | Ambrose and Tomlin buy it at **12c a piece**. No recipe uses it yet (`MECHANIC_IDEAS.md`, "Bone Shard"). |
| `giant_spider_venom` | **Spider Venom** | Salvage (count, ingredient) | Harvested from the Ashstone Barrow's giant spider in the Webbed Hall (Survival DC 13, once); a failure stings for 1 HP | Ambrose and Tomlin buy it at **15c a piece**. |
| `morvath_signet` | **Gold Signet Ring** | Quest item (keep tag, never released yet) | The Factor's body in the Ashstone Barrow (2026-12-06) | Not worn and not sold. Proof of Severin Morvath's death for Osric (Nine Court Part 2b, unbuilt); Angel will take it later. Needs its own icon. |
| `factors_amulet` | **Dark Amulet** | Quest item (keep tag, never released yet) | The Factor's body in the Ashstone Barrow (2026-12-06) | Stolen from Marlow's storeroom; opens the barrow's way down. What it really is stays open. Needs its own icon. |
| `boar_meat` | **Boar Meat** | Consumable (ration, food 720) | Skinning a wild boar in the Longshade Forest (Survival DC 11): 2 pieces on a pass, 3 on a total of 16, 1 on a miss (a pass also gives 2 animal fat, 3 on a 16) | Eaten by hand like any food (a third of a meal); the Trapper's Bench and the Hide Yard buy it at **3c a piece**, and the Hide Yard sells it at **6c** (by day). |
| `venison` | **Venison** | Consumable (ration, food 720) | Skinning an elk in the Longshade Forest (Survival DC 11): 3 pieces on a pass, 4 on a total of 16, 1 on a miss | Eaten by hand like boar meat; the Trapper's Bench and the Hide Yard buy it at **3c a piece**, and the Hide Yard sells it at **6c** (by day). |
| `iron_ore` | **Iron Ore** | Ingredient (stack, 3 lb) | Commodity, retail **3c**; made at Redvein (the Eastcut), a little at Whitefold | Hand-sorted red iron ore for a smelter. Alderford buys it and refines it into bars. Art: `Iron_Ore_Generated_Source.png` (the user's, 2026-10-24). |
| `limestone` | **Limestone** | Ingredient (stack, 6 lb) | Bulk commodity, retail **2c**; quarried at Whitefold | One catch-all good for useful building stone and stone intended for a lime kiln. Art: `Limestone_Generated_Source.png` (the user's, 2026-10-27). |
| `iron_bar` | **Iron Bar** | Ingredient (stack, 2.5 lb) | Trade good, retail **8c** (the open commodity markets); made only at Alderford (it smelts the ore from Redvein and Whitefold) | Plain wrought iron from a smith's rack, for smithing and later crafting. Art: `ICONS/Generic/Iron_Bars_Generated_Source.png`. |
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

Harvesting (2026-10-02, `dungeon.txt` `dg_harvest`) is an option a dungeon offers after a kill, never automatic: 15 minutes and a Survival check. A pass gives one piece, a total that beats the DC by 5 or more gives two, a failure gives nothing and costs the time (a nick of 1 HP from the venomous two, never below 1 HP). Mire-rats and anything else drop nothing. The ingredients are sold at Ambrose's counter (the plain "Lay out the ingredients" menu, or the trade panel's Sell tab); he buys nothing else (the catalog buyer `herbalist`, paid by the piece through `herbalistPiece`). The only source today is the Silt-Gate channels dungeon (Developer menu for now): the giant frog, giant centipede and giant viper are fights there, the lacedon fights at high tide, and after each win the player may harvest. The Developer menu's dungeon test hub can also harvest each creature directly. The cache encounter hands out one pitch torch and one flask of lamp oil.
| `has_talia_provisions` | **Hearth-Baked Travel Provisions** | Food Supply | Talia's Loft or Middle Ward Bakery — **5c** | Warm crusty bread and salt-cured river trout wrapped in greasecloth. Provides dense, sustaining nourishment. |
| `has_letter_of_credit` | **Gilded Scales Letter of Credit** | Financial Note | Gilded Scales Factor (Alderford / Port Valen) | Certified draft for silver marks (`letter_of_credit_value`), redeemable at counting houses in Alderford or Port Valen. |
| `has_silt_gate_payout_slip` | **Broker's Payout Slip** | Quest Evidence | Silt-Gate Contraband, Branch C (squeeze the broker) | Wax vellum listing the Watch night-sergeants who take weekly payoffs. Spend it once: sell it to the Dockmaster for silver and Watch standing, or hold it for Captain Vane as leverage (`vane_watch_leverage`). |
| `has_pellam_pouch` | **Leaf-Stitched Pouch** | Quest Evidence (0.2 lb) | The Overdue Peddler: found by searching the Wrecked Camp, Longshade Forest Room 10 (Investigation DC 12, once ever), together with the 6 Silver Marks that were in it (those go to the purse) | A small leather pouch with a green leaf stitched on the flap, the thread gone grey. Merel Pellam recognises it. Handing it back to her with what is left of the camp's silver gives her closure and her favor; the job pays the same 8 silver whether it is kept or returned. |

---

## 12. Selling Gear (Port Valen)

Prices live in one place: `equipment.txt` `gear_sale_value` (retail in copper, per item), and `sell_gear` removes the item. **The player's Charisma raises every sale** (2026-10-11): `sell_bonus_percent` adds 5% per point of positive Charisma modifier to the final per-unit price, rounded to the nearest copper, and the menus and the trade panel both show it; see GAMEPLAY_MECHANICS_RULES.md. A sale that would leave the player wearing something they no longer own puts them back in their starting gear (weapon, armor, or their origin's default cap); a weapon held in the sidearm slot is cleared to `none`.

| Buyer | Where | Pays | Buys |
|---|---|---|---|
| Halda (smith) | Halda's Forge, Middle Ward | **50% of retail** | studded gambeson, mail shirt, hewing axe, stiletto, iron skullcap, iron prybar, and scrap steel (5c a piece) |
| Angel (pawnbroker) | The Open Hand, Dredge-End's Lamp Stair (daytime) | **35% of retail** for ordinary gear; **40%** for loose gems, no questions | everything Halda buys except scrap steel, plus the hide cap, signet ring (fixed **8s**), and the loose gems in section 16 |
| Cassia Rell (jeweler) | The Bright Setting, Patrician Quarter | **75% of retail** | loose gems only (section 16); she tests and weighs each one before buying |
| Fenwick (tailor) | The Gilt Needle, Patrician Quarter (Morning to Afternoon, needs a writ) | **40% of retail** | only what he stocks (section 15); Angel does not list these |
| Hollis (general store) | Hollis & Daughters, Lantern Lane (Morning to Afternoon) | **50% of retail** | only what he stocks: rope, torch, lamp oil, hooded lantern, repair kit, shovel, tinderbox, water jug, chalk, camp kit, waxed oilcloth, lye soap and trail rations (buyer `general`; a 1c item like the torch pays 1c, since each price is floored) |
| Edda Roan (Roan's Wheel Shop, Timbermouth Workshops) | The Woodworkers' Workshops, Timbermouth (Morning to Afternoon, closed on the rest day) | **50% of retail** | only what she stocks: the ash quarterstaff, the spear, the shortbow, the longbow and wooden clogs (buyer `general`) |
| Marlow (Marlow's General Store, Timbermouth) | Beside the Market's yard gate, Timbermouth (Morning to Dusk, closed on the rest day) | **50% of retail** | the same twelve goods as Hollis & Daughters at the same prices: rope, torch, lamp oil, hooded lantern, repair kit, shovel, lute, flint and tinderbox, water jug, chalk, camp kit, oilcloth, lye soap and trail rations (buyer `general`; shops `tmstore_buy` / `tmstore_sell`, keep the two stock lists in step) |
| Vael (locksmith) | Vael & Son, Locksmiths' Close (Morning to Afternoon; shut at Dusk, on Hallowday and in a gale) | **50% of retail** | only what he stocks: lockpick set, padlock and key, door bolt and iron manacles (buyer `general`, the same flat counter as Hollis) |

Never sellable: starting gear (it is the fallback) and quest rewards (Talia's cloak and boots, Brant's boots, the Hearthstone Talisman, the Althea ring). Example sales: mail shirt 3s 5c to Halda or 2s 4c to Angel; skullcap 1s 5c or 1s.

---

## 13. Armor Tiers & Proficiency

`armor_tier` is derived from `armor_type` every time armor loads (`apply_armor_loadout` in `equipment.txt`): **none** (cloth or unarmored), **light** (`leather`, `buff_coat`), **medium** (`brigandine`, `chain_jack`), **heavy** (`plate_harness`). A class is trained in these tiers (`armor_prof_check`):

| Class | Trained in |
|---|---|
| Fighter | light, medium, heavy |
| Barbarian, Ranger | light, medium |
| Bard, Rogue, Warlock | light |
| Wizard | nothing (cloth only) |

Wearing an untrained tier sets `armor_nonprof`, which gives **disadvantage on STR and DEX rolls, attack rolls included** (`roll_d20_check`). It cancels against advantage. **Spellcasting IS blocked while untrained armor or a shield is worn** (5e; 2026-10-25, the user): `spells_blocked` is true and the character's own spells, cantrips and racial or invocation spells cannot be cast (see GAMEPLAY_MECHANICS_RULES, "Untrained Armor or a Shield Spoils Spellcasting"). Nothing is grandfathered any more: the class kit (`grant_class_armor`) is trained by construction, so the check needs no exception; the old comment about an Ashbrook wizard starting in a gambeson was out of date since the kit became class-based on 2026-10-12. Shops warn before a purchase but never refuse it. **Shields work the same way:** fighters, barbarians and rangers are trained; anyone else takes the same disadvantage on STR and DEX rolls while a shield is equipped (`shield_nonprof`). Nothing is hidden or refused by class, so shields can drop as loot for anyone. A shield the character started with is grandfathered (`shield_grandfathered`, snapshotted at loadout init, and lazily for older saves), because origin hands out the muster shield before class is chosen.

Halda and Master Torvald both sell the shield (3s, `has_shield`) to every class that does not own one, and Halda buys the harness back at 50% of its 15s retail (Angel pays 35%).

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

Light is built (2026-11-25): the Dagger (kit), Stiletto, Flimsy Jeweled Dagger, Handaxe, Shortsword and Scimitar are Light. After an attack with one, a Light sidearm can make an Off-Hand Attack as a bonus action (no shield; no ability modifier on its damage). A Rogue is trained in martial Light weapons. The Two-Weapon Fighting style (Fighter, Ranger) adds the modifier back. Not built: weapon masteries.

---

## 14. Stacking Copies & the Trade Panel

**Copies.** Armor, shields, weapons, headwear and tools are stackable: `has_<id>` means "at least one" and `spare_<id>` counts the extra copies, so every older `has_` check still works. `grant_gear <id> <copies>` adds them (the first copy wears the armor or readies the shield; extra copies change nothing worn), and `sell_gear` gives up a spare before it touches the copy in use. The dossier list shows `[+N spare]` and the inventory panel shows `×N`. A ring or a counted item (scrap steel keeps its own counter) is not stackable (`stack: false` in the catalog). Loot drops use the same `grant_gear`: a Dredge-End ambush bruiser with a knife can drop a stiletto (40%) and one with a hatchet a hewing axe (35%), which Halda or Angel will buy.

**The trade panel** (`web/mygame/trade.js`, `trade.css`) is a tablet-friendly quality-of-life layer over the menus, never a replacement. Buy and Sell tabs with `-` / `+` steppers, a running total, and a Confirm button. Each row names the equipment slot the item fills (Cloak, Hands, Feet, Body armor, Weapon and so on), and the plain shop menus and the inventory panel show the same tag; tools and consumables fill no slot and show none. It appears (a **Trade** button in the header, plus a bar at the top of the Inventory, or the T key) only on pages that offer it: Halda's forge and racks, Ambrose's shelves, Hollis's store and shelves, Vael's counter, the Gilt Needle's racks, and Angel's counter at the Open Hand. The "Look over the racks" and "Put something on the counter" menus stay on every shop as the fallback.

How it stays honest: the panel only writes a cart (`cart_buy_<id>`, `cart_sell_<id>`) and clicks the shop's hidden `⚖ Settle up the trade panel.` option. `equipment.txt` (`shop_begin`, the shop's generated `*_cart_pass`, `shop_check`) re-prices, re-counts and re-checks the coin inside the shop's currency lock, so a tampered cart cannot buy what the menus could not. One `advance_time` covers the whole trade (each distinct purchase's fitting minutes, plus 10 for a sale).

Adding a shop: give its scene the marker pairs `<name>_cart_pass` (and `<name>_panel_rows` for a buy side), an `*_open_panel` label that sets `shop_open` and `shop_rows`, a `*_settle` label copied from Halda's, the hidden settle option on its hub, and a `trades` entry in `tools/gear_catalog.json`. `web/mygame/trade-data.generated.js` is generated by `tools/gen_gear.js`.

**The Rest card.** The inventory panel pins a Rest card above the category chips (always shown, not a catalog item and not counted in "items carried"; `inventory.js` `renderPinned`). Its badge shows Second Wind or the Pact Magic slots as "x/max" for the classes that have one, and its button runs the one-shot short rest (`codex_rest_now`), like Use runs a consumable. See MAGIC_AND_ABILITIES_REFERENCE.md, Short Rest.

**Consumables** (kind `consumable` in the catalog: the Warming Liniment, Clear-Head Draught and Saint Althea's phial) are stackable and used at will. One routine, `equipment.txt` `use_consumable <id>`, applies the effect, takes one copy (a spare first) and is replay-safe; every route calls it: the fight's "Use an item from your satchel" option (`combat.txt`, costs the turn, generated from the catalog), the dossier's "Satchel: Use a Consumable" menu (`choicescript_stats.txt`, `codex_use`), and the inventory panel's **Use** button, which opens the dossier straight at `codex_use_do` so the effect is still written by ChoiceScript. Effects are `heal` (dice; free in combat, once a day out of combat), `boon` (goes through `apply_unique_buff`; no limit; stacks with food and other boons; using a second copy while one runs just refreshes the timer), `wash` (the lye soap: hygiene back to Clean), `ration` (trail rations: a meal, clears hunger) or `dressing` (Ambrose's linen bandage: +1 HP on the next sleep that heals). The last two are out-of-combat only and refuse without consuming. The dossier and inventory refuse mid-fight (`combat_engaged`). Ambrose's Still-Room is a catalog shop like Halda's (plain "Look over the shelves" menu plus the trade panel, buy only). Hollis & Daughters and Vael & Son are catalog shops with both sides: the same menus and panel, plus a counter where each buys back what he stocks at half retail.

---

## 15. The Gilt Needle (Tailor, Patrician Quarter)

Master Idris Fenwick sells finished pieces "cut to the wearer" from three racks (cloaks and capes; hats, gloves, boots and mufflers; fine dress), and buys them back at **40% of retail** (buyer `tailor`) because each was cut to one person. The shop is inside the Quarter, so it needs a Day Writ, and it trades Morning to Afternoon. Everything is stackable. Clothing is **not worn on purchase** (wear it from the dossier: Equipment > Apparel, or Accessories for neckwear); the Envoy's Court Coat is armor and is put on like any bought armor. A trade past Afternoon ends in the avenue.

| Item ID | Item | Slot | Price | Buy-back | Effect |
|---|---|---|---|---|---|
| `broadcloth_cloak` | **Traveler's Cloak** | Cloak | 4s | 1s 6c | cold -55%, rain -45% |
| `storm_cape` | **Storm Cape** | Cloak | 7s | 2s 8c | cold -30%, rain -75% |
| `winter_cloak` | **Winter Cloak** | Cloak | 12s | 4s 8c | cold -90%, rain -40%, heat +40% (adds heat wear) |
| `summer_duster` | **Summer Duster** | Cloak | 5s | 2s | cold -10%, rain -30%, heat -60% |
| `felt_hat` | **Felt Hat** | Head | 2s |  8c | rain -15%, heat -25% |
| `fur_cap` | **Fur Cap** | Head | 3s | 1s 2c | cold -20% |
| `lined_gloves` | **Lined Gloves** | Hands | 3s | 1s 2c | cold -20% |
| `waxed_boots` | **Rain Boots** | Feet | 6s | 2s 4c | cold -10%, rain -25% |
| `winter_boots` | **Winter Boots** | Feet | 5s | 2s | cold -25% |
| `wooden_clogs` | **Wooden Clogs** | Feet | 1s (Roan's Wheel Shop, Timbermouth; sells back at 50%) | 5c | rain -15% |
| `wool_muffler` | **Wool Muffler** | Neck | 1s |  4c | cold -10% |
| `silk_neckcloth` | **Silvertongue Cravat** | Neck | 4g (400c) | 1g 6s (160c) | **+1 CHA**; unique |
| `scholar_gloves` | **Lamplight Gloves** | Hands | 4g (400c) | 1g 6s (160c) | **+1 INT**; unique |
| `dancing_slippers` | **Swallowstep Shoes** | Feet | 4g (400c) | 1g 6s (160c) | **+1 DEX**; unique |
| `masters_gloves` | **Spellseeker Gloves** | Hands | 15g (1,500c) | 6g (600c) | **+2 INT**; unique |
| `court_coat` | **Envoy's Court Coat** | Body (armor slot) | 12g (1,200c) | 4g 8s (480c) | cold -25%, rain -10%; **+2 CHA**; unique |

**Traits.** Cold, rain and heat are percent cuts to that part of outdoor exposure, summed over every worn slot (armor, head, cloak, hands, waist, feet, neck) and capped at 90% per part; a heat cut below zero adds heat wear (the winter cloak in summer costs more than going bare, so owning a second cloak is a real choice). An owned waxed oilcloth then halves the rain part. `tools/sim_weather.js` prints full kits.

**Fenwick and the second stitch (2026-10-13, the user's call).** The tailor is a quiet enchanter: he never says "magic". The fine work stands behind a grey curtain in the corner under the skylight, every seam carries a second line of pale stitching in red-dyed Quarter silk that does not fray, and the air near it is faintly warm. A talk option ("Ask about the fine work under the skylight", `pq_tailor_talk_fine`) has him explain that a piece is finished once, for one wearer, which is why there is one of each. Each of the five has a hint in its description (the sole rising to meet the floor; folds that settle on their own; fingertips warming on a lit page or near a written line; a coat that makes people stand straighter), and selling one back is explained as unpicking the finishing (`tailor_sell` quotes). The lorebook entries for the Gilt Needle and Fenwick gain a paragraph once the talk has happened. Invented details: the second stitch, the red silk, the warmth, and that the finishing holds for one wearer only.

**These five are magical dress, priced and kept that way (2026-10-13, the user's call):** +1 pieces cost 400c (4 gold crowns), +2 pieces 1,200c to 1,500c, against a Hall job's 40c. Each is **unique**: any item with a stat bonus cannot be stacked (`tools/gen_gear.js stackable()`), the shop's plain menu stops offering it while you own it, the trade panel drops it from the shelf and never allows more than one in the cart, and `shop_cart_buy` refuses a second copy at the counter. Sell it back (the tailor pays 40%) and it returns to the shelf. Rings are non-stacking by default and behave the same.

**Ability-score bonuses** are ordinary and modest: +1 or +2 to one score, derived and revocable while the piece is worn, and **only the highest equipment bonus to a stat applies** (the +2 Envoy's Court Coat and the +1 neckcloth give +2 CHA together, not +3; different stats each count). A +1 raises the modifier only when it lifts an odd score onto the next even number; a +2 always raises it by 1. Nothing here adds to the d20 roll itself (that is reserved for powerful items, see `quest/GAMEPLAY_MECHANICS_RULES.md` section 2). The gloves, slippers and neckcloth compete with weatherproof pieces for the same slot.

**Envoy's Court Coat.** Cloth armor (`armor_type "cloth"`: AC 10 + DEX, Mage Armor and Barbarian Unarmored Defense still work), so it competes with mail for the body slot; the shop warns before it replaces armor you are wearing, and selling it puts you back in your starting armor.

**Swapping.** The inventory panel offers, for each slot, the character's origin piece (`origin_clothing`: Ashbrook, outlaw and disgraced each start in their own cloak, gloves, belt and boots), the quest pieces they hold (Talia's cloak and boots, Brant's boots, Rorik's grip wraps and belt) and everything bought. The slot dropdowns for Cloak, Hands, Waist and Feet list them; a swap that changes an ability score is handed to the dossier (`codex_equip_do`) so ChoiceScript re-derives scores, max HP and AC. Neckwear swaps only from the dossier (the Hearthstone's attunement lives there).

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

| Item ID | Item | Slot | Retail | Cassia | Pawnbroker | Labor days |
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

Three more scrolls, 40c each, are read from the place that offers the spell, never from a fight or the pack: **Detect Magic Scroll** (`has_scroll_detect_magic`), **Animal Speech Scroll** (`has_scroll_speak_with_animals`, the Speak with Animals scroll), and **Jump Scroll** (`has_scroll_jump`). A character who cannot cast the spell any other way reads it at the relevant site; one who can cast it keeps the scroll. The Jump Scroll clears the Hidden Spring's muddy climb in Longshade.

A **Charm Person Scroll** (`has_scroll_charm_person`, 50c) is read at the sawyer's pit in Port Valen, where a conversation offers the spell. The bear's Healing Word and the broker's Dissonant Whispers now accept a scroll too (the Healing Word scroll already exists for fights; Dissonant Whispers has no scroll yet).

### Heartwood Fruit (2026-10-20, Bark's reward)

**Heartwood Fruit** (`has_heartwood_fruit`, goodberry icon): five at once from Bark when the player tells him the water runs clean, and five more each season (year x 4 + quarter) when the player goes back and asks if the tree has borne again. Not bought or sold. **Eating one** (the pack's Use button, 5 minutes) adds **one training session** (`training_sessions`), **once a day** (`heartwood_last_day`); a second fruit the same day is refused and stays. It does not touch `last_training_day`, so the day's own training is still open (two sessions a day at most). Fruit not eaten stays in the pack; nothing spoils.
