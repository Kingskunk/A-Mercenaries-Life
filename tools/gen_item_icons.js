#!/usr/bin/env node
/*
 * gen_item_icons.js -- the Inventory panel's art, written to web/mygame/item-icons.js as a plain window.ITEM_ICONS map of icon key -> data: URI.
 *
 * Same reasons as gen_action_icons.js / gen_ui_art.js: the ICONS/ library is far too big to ship and the game is one self-contained play_game.html, so a
 * plain <img src> would 404. Each image is redrawn at 72x72 as a WebP in headless Chrome, which keeps the whole set small.
 *
 * Icons are keyed by WHAT AN ITEM IS, not by item: many items share a key (every plain sword uses w_sword), and web/mygame/inventory.js decides the key
 * for an item (iconFor). An item with no good art yet uses a stand-in key; the stand-ins are marked "STAND-IN" below so they are easy to find and replace.
 *
 * To give something art: add or change a line in MAP (the value is either a path under ICONS/Item/ or just a file name, which is looked up anywhere under
 * ICONS/Item/ and must be unique there), then run this and compile. Paths starting with "../" are relative to ICONS/Item/, which is how art made for this game
 * is used (it sits in ICONS/Generic, e.g. "../Generic/Name.png"). Any size is fine: it is redrawn at 72x72, keeping its proportions.
 *
 * Run: node tools/gen_item_icons.js            (write)
 *      node tools/gen_item_icons.js --check    (verify, non-writing; exit 1 if stale or a source is missing)
 *      node tools/gen_item_icons.js --refresh-png key [...]  (refresh selected PNG keys without recompressing the rest)
 */
const fs = require("fs");
const path = require("path");
const os = require("os");
const { spawn } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const ITEM = path.join(ROOT, "ICONS", "Item");
const OUT = path.join(ROOT, "web", "mygame", "item-icons.js");
const CHROME = process.env.CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9347;
const SIZE = 72, QUALITY = 0.88;
const checkOnly = process.argv.includes("--check");
const refreshAt = process.argv.indexOf("--refresh-png");
const refreshKeys = refreshAt >= 0 ? process.argv.slice(refreshAt + 1) : [];

const MAP = {
  // ---- weapons (one key per weapon family; the starting loadouts and shop weapons all fall into these)
  w_sword: "Longsword_Unfaded_Icon.png",
  w_shortsword: "Shortsword_Unfaded_Icon.png",
  w_dagger: "Dagger_Unfaded_Icon.png",
  w_axe: "Handaxe_Unfaded_Icon.png",
  w_battleaxe: "Battleaxe_Unfaded_Icon.png",
  w_greataxe: "Greataxe_Unfaded_Icon.png",
  w_spear: "Spear_Unfaded_Icon.png",
  w_bow: "Shortbow_Unfaded_Icon.png",
  w_xbow: "Hand_Crossbow_Unfaded_Icon.png",
  w_sling: "Sling.png",
  w_staff: "Quarterstaff_Unfaded_Icon.png",
  w_mace: "Mace_Unfaded_Icon.png",
  w_club: "Club_Unfaded_Icon.png",
  w_hammer: "Warhammer_Item_Icon.png",
  w_rapier: "Rapier_Unfaded_Icon.png",
  w_scimitar: "Scimitar_Unfaded_Icon.png",
  w_longbow: "Longbow_Unfaded_Icon.png",
  w_greatsword: "Greatsword_Unfaded_Icon.png",
  w_maul: "Maul_Unfaded_Icon.png",
  w_morningstar: "Morningstar_Unfaded_Icon.png",
  w_flail: "Flail_Unfaded_Icon.png",
  w_warpick: "War_Pick_Unfaded_Icon.png",
  w_sickle: "Sickle_Unfaded_Icon.png",
  w_lighthammer: "Light_Hammer_Unfaded_Icon.png",
  w_javelin: "Javelin_Unfaded_Icon.png",
  w_greatclub: "Greatclub_Unfaded_Icon.png",
  w_dart: "Dart_Unfaded_Icon.png",
  w_lightxbow: "Light_Crossbow_Unfaded_Icon.png",
  w_pike: "Pike_Unfaded_Icon.png",
  w_glaive: "Glaive_Unfaded_Icon.png",
  w_halberd: "Halberd_Unfaded_Icon.png",
  w_heavyxbow: "Heavy_Crossbow_Unfaded_Icon.png",
  w_longsword_p1: "Longsword_+1_Unfaded_Icon.png",
  w_rapier_p1: "Rapier_PlusOne_Unfaded_Icon.png",
  w_dagger_p1: "Dagger_PlusOne_Unfaded_Icon.png",
  w_mace_p1: "Mace_PlusOne_Unfaded_Icon.png",
  w_shortbow_p1: "Shortbow_PlusOne_Unfaded_Icon.png",
  w_greataxe_p1: "Greataxe_PlusOne_Unfaded_Icon.png",
  w_ice_greatclub: "Equipment/Weapon/Greatclub/Ice_Spiked_Greatclub.png",   // the user's own art (2026-12-08): the young frost giant's club, Ashstone Barrow
  w_generic: "../RPGIcons/weapon_icon.png",                     // STAND-IN: unarmed and anything unrecognised

  // ---- body armour and clothing worn as armour
  a_cloth: "Robe_D_Unfaded_Icon.png",
  a_coat: "../Generic/Envoys_Court_Coat_Generated_Source.png",
  a_clothes: "Clothes_Unfaded_Icon.png",                       // Simple Clothes, the Wizard's and the Warlock's
  a_barbarian: "Barbarian_Clothes_Unfaded_Icon.png",
  a_scale: "Scale_Mail_Unfaded_Icon.png",
  a_robe: "../Generic/Plain_Robe_Generated_Source.png",    // a plain robe (the Dread Warlock's)
  a_padded: "../Generic/Padded_Armor_Generated_Source.png",
  a_leather: "../Generic/Leather_Armor_Generated_Source.png",
  a_chain: "Chain_Shirt_Unfaded_Icon.png",
  a_brig: "../Generic/Riveted Padded Gambeson Armor-4.png",       // Studded Gambeson (brigandine)
  a_hide: "../Generic/Rugged Fur Hide Armor Tunic-1.png",          // Hide Armor
  a_studded: "../Generic/Studded Leather Ranger Armor-2.png",      // Studded Leather
  a_breastplate: "../Generic/Weathered Steel Cuirass with Leather Tassets-3.png", // Breastplate
  a_scalecoat: "../Generic/Scout Scale Coat.png",                  // Scaled Coat (kit, buff_coat)
  a_plate: "Plate_Armour_Unfaded_Icon.png",
  a_halfplate: "Half_Plate_Unfaded_Icon.png",
  a_chainmail: "Chain_Mail_2_Unfaded_Icon.png",
  a_splint: "Splint_Mail_Unfaded_Icon.png",
  a_ringmail: "Ring_Mail_Unfaded_Icon.png",
  linen_tunic: "Homely_Clothes_Unfaded_Icon.png",
  wool_doublet: "Swarthy_Wayfarer_in_Green_Unfaded_Icon.png",
  greatcoat: "../Generic/Greatcoat_Generated_Source.png",
  raincoat: "../Generic/Raincoat_Generated_Source.png",
  a_generic: "../RPGIcons/armor_icon.png",                      // STAND-IN

  // ---- the rest of the paper doll
  shield: "Studded_Shield_Unfaded_Icon.png",
  steel_shield: "Item_WPN_HUM_Shield_E_2_Unfaded_Icon.png",
  h_cap: "Frumpy_Hat_Unfaded_Icon.png",
  torvald_hide_cap: "../Generic/Torvalds_Hide_Cap_Generated_Source.png",
  fur_cap: "../Generic/Fur_Cap_Generated_Source.png",
  straw_hat: "../Generic/Straw_Hat_Generated_Source.png",
  wool_cap: "../Generic/Wool_Cap_Generated_Source.png",
  rain_hood: "../Generic/Rain_Hood_Generated_Source.png",
  h_hat: "Brimmed_Hat_Unfaded_Icon.png",
  h_helm: "Blackplume_Helm_Unfaded_Icon.png",                   // STAND-IN: a plain iron helm
  cloak: "Cloak_B_Unfaded_Icon.png",
  cloak_talia: "../Generic/Talias_Oiled_Cloak_Generated_Source.png",
  cloak_traveler: "Travelers_cloak.png",                     // Traveler's Cloak (id broadcloth_cloak)
  cloak_storm: "Storm_Cloak.png",                            // Storm Cape
  cloak_winter: "Winter_Cloak.png",
  cloak_duster: "Summer_Duster.png",
  wool_cloak: "Cloak_Long_C_1_Unfaded_Icon.png",
  neck_muffler: "Wool_Muffler.png",
  neck_cravat: "Silvertongue_Cravat.png",                    // Silvertongue Cravat (id silk_neckcloth)
  linen_scarf: "../Generic/Linen_Scarf_Generated_Source.png",
  hearthstone_talisman: "../Generic/Torvalds_Hearthstone_Talisman_Generated_Source.png",
  gloves: "Gloves_Hide_Unfaded_Icon.png",
  gloves_scholar: "Gloves_Leather_3_Unfaded_Icon.png",       // Lamplight Gloves
  gloves_lined: "Bracers_Barbarian_Unfaded_Icon.png",         // Lined Gloves
  gloves_master: "Spellseeking_Gloves_Unfaded_Icon.png",      // Spellseeker Gloves
  leather_gloves: "Leather_Gloves_Unfaded_Icon.png",
  boots: "Boots_Leather_Unfaded_Icon.png",
  boots_talia: "../Generic/Talias_Deck_Boots_Generated_Source.png",
  boots_iron_heel: "../Generic/Brants_Iron_Heel_Boots_Generated_Source.png", // Brant's shipyard reward
  wooden_clogs: "../Generic/Wooden_Clogs_Generated_Source.png",
  boots_rain: "Boots_Leather_A_Unfaded_Icon.png",             // Rain Boots
  boots_winter: "Shoes_Barbarian_Unfaded_Icon.png",          // Winter Boots
  hobnailed_boots: "Heavy_Boots_Unfaded_Icon.png",
  shoes_dancing: "Camp_Shoes_C_Unfaded_Icon.webp",            // Swallowstep Shoes
  belt: "Leather_Belt.png",
  wool_sash: "../Generic/Wool_Sash_Generated_Source.png",
  neck: "Amulet_Necklace_A_Bronze_A_Unfaded_Icon.png",          // STAND-IN for scarves and mufflers too
  ring: "Ring_A_Simple_Gold_Unfaded_Icon.png",
  signet: "Equipment/Ring/Guild_Ring_Unfaded_Icon.png",
  toll_seal_ring: "../Generic/Toll_Seal_Ring_Generated_Source.png",
  hall_insignia: "../Generic/Hall_Insignia_Generated_Source.png",
  althea_votive_ring: "../Generic/Altheas_Votive_Ring_Generated_Source.png",
  night_eye_ring: "../Generic/Night_Eye_Ring_Generated_Source.png",
  slipknife_ring: "../Generic/Slipknife_Ring_Generated_Source.png",
  janna_forged_ring: "../Generic/Jannas_Forged_Ring_Generated_Source.png",
  talia_cord_ring: "../Generic/Talias_Cord_Ring_Generated_Source.png",

  // ---- consumables and tools
  potion: "POT_Potion_of_Healing_Unfaded_Icon.png",
  grease: "GRN_Grease_Bottle_Unfaded_Icon.png",
  mortar_pestle: "Mortar_And_Pestle_Unfaded_Icon.png",
  storage_chest: "Small_Traveling_Chest_A_Unfaded_Icon.webp",                 // the Storage tab (2026-11-03)
  empty_potion_vial: "05-empty-vial.png",                              // the user's own art: the herbalist's corked vial
  portable_burner: "07-portable-burner.png",
  althea_phial: "../Generic/Saint_Altheas_Water_Generated_Source.png",  // Saint Althea's wax-stoppered healing water
  clear_head_draught: "../Generic/Clear_Head_Draught_Generated_Source.png",
  warming_liniment: "../Generic/Warming_Liniment_Generated_Source.png",
  odessa_salve: "../Generic/Odessas_Salve_Generated_Source.png",
  linen_bandage: "../Generic/Linen_Bandage_Generated_Source.png",
  waxed_oilcloth: "../Generic/Waxed_Oilcloth_Generated_Source.png",
  // ---- the nine brews of the crafting view's result box (the user's chosen source art, ALCHEMY_CRAFTING_REFERENCE.md)
  potion_mending: "Consumable/Potion/POT_Remedial_Potion_Unfaded_Icon.png",
  potion_antivenom: "Consumable/Potion/POT_Antidote_Unfaded_Icon.png",
  potion_tidebreath: "Consumable/Potion/POT_Potion_of_Gaseous_Form_Unfaded_Icon.png",
  moonshard: "../Generic/Moonshard_Generated_Source.png",   // Chapter 4: the mayor's gift dagger
  lesser_amulet_of_the_beast: "../Generic/Lesser_Amulet_of_the_Beast_Generated_Source.png",   // Chapter 4: the mayor's gift amulet
  solaines_unfinished_letter: "../Generic/Solaines_Unfinished_Love_Letter_Generated_Source.png",   // Chapter 5: Solaine's letter to Tomlin
  bloodstained_lavender_ribbon: "../Generic/Bloodstained_Lavender_Ribbon_Generated_Source.png",   // Chapter 5: the ribbon behind the wardrobe
  burnt_holy_vestments: "../Generic/Burnt_Holy_Vestments_Generated_Source.png",   // Chapter 5: the vestments in the stove
  mayors_letter: "Miscellaneous_item/Book/Book_Note_D_Unfaded.png",   // Chapter 4: the mayor's letter after the bandits
  iron_gap_poster: "Miscellaneous_item/Book/Book_Note_B_Unfaded.png",   // Chapter 4: the mayor's wanted poster
  iron_gap_warrant: "Miscellaneous_item/Book/Book_Parchment_A_Unfaded.png",   // Chapter 4: the camp's warrant (a rolled sheet with a red band)
  potion_barkskin: "Consumable/Elixir/ELX_Elixir_of_Barkskin_Unfaded_Icon.png",   // Chapter 4: the nymph's witch's brew
  healing_potion: "Consumable/Potion/POT_Potion_of_Healing_Unfaded_Icon.png",
  fire_resistance_potion: "../Generic/Fire_Resistance_Potion_Generated_Source.png",
  cold_resistance_potion: "../Generic/Cold_Resistance_Potion_Generated_Source.png",
  heroism_potion: "../Generic/Heroism_Potion_Generated_Source.png",
  wolfsbane_antidote: "../Generic/Wolfsbane_Antidote_Generated_Source.png",
  potion_darksight: "Consumable/Elixir/ELX_Elixir_of_Darkvision_Unfaded_Icon.png",
  potion_fortifying: "Consumable/Potion/POT_Potion_of_Vitality_Unfaded_Icon.png",
  potion_restful: "../Generic/Restful_Balsam_Generated_Source.png",
  potion_clearhead: "Consumable/Elixir/ELX_Elixir_of_Vigilance_Unfaded_Icon.png",
  potion_winterward: "../Generic/Winterward_Tea_Generated_Source.png",
  potion_surestep: "Consumable/Potion/POT_Potion_of_Glorious_Vaulting_Unfaded_Icon.png",                           // the user's own art: the herbalist's brass burner
  // ---- the twelve distinct finished-dish illustrations reserved for the future Cooking craft mode (COOKING_CRAFTING_REFERENCE.md)
  cooking_dripping_roasted_boar: "FOOD_Grilled_Pork_Leg_Unfaded_Icon.png",
  cooking_onion_seared_venison: "FOOD_Grilled_Steak_Unfaded_Icon.png",
  cooking_pot_braised_chicken: "FOOD_Hearty_Dinner_Unfaded_Icon.png",
  cooking_riverfish_barley_pottage: "FOOD_Murky_Stew_Unfaded_Icon.png",
  cooking_tomato_riverfish_broth: "FOOD_Seafood_Bouillabaisse_Unfaded_Icon.png",
  cooking_smoked_sausage_braise: "FOOD_Stout_Stew_Unfaded_Icon.png",
  cooking_pumpkin_onion_soup: "FOOD_Pumpkin_Soup_Unfaded_Icon.png",
  cooking_field_garden_stew: "FOOD_Vegetable_Soup_Unfaded_Icon.png",
  cooking_honeyed_barley_porridge: "FOOD_Gruel_Unfaded_Icon.png",
  cooking_apple_barley_porridge: "FOOD_Fruit_Porridge_Unfaded_Icon.png",
  cooking_acorn_truffle_pottage: "FOOD_Mushroom_Soup_A_Unfaded_Icon.png",
  cooking_brambleberry_barley_pudding: "FOOD_Fruit_Porridge_R_Unfaded_Icon.png",
  cooking_buttered_potato_mash: "FOOD_Mashed_Potatoes_Unfaded_Icon.png",      // The Hearth Book's three dishes (2026-12-21)
  cooking_cheese_onion_soup: "FOOD_Onion_Soup_Unfaded_Icon.png",
  cooking_pork_potato_hash: "FOOD_Potato_Wedges_Unfaded_Icon.png",
  book_hearth: "Miscellaneous_item/Book/Book_Generic_G_Unfaded.png",       // The Hearth Book: a plain brown cookbook (2026-12-21)
  book_wards: "Miscellaneous_item/Book/Book_Generic_H_Unfaded.png",        // A Primer of Wards: a plain green herbal (2026-12-21)
  fishing_rod: "Miscellaneous_item/Clutter/Fishing_Rod_Unfaded_Icon.png",   // the fishing rod (2026-12-23): the user's rod icon
  fish_grey_pike: "../Generic/Grey_Pike.png",
  fish_lake_trout: "../Generic/Lake_Trout.png",
  fish_brook_trout: "../Generic/Brook_Trout.png",
  fish_silver_eel: "../Generic/Silver_Eel.png",
  alch_fire: "GRN_Alchemist's_Fire_Unfaded_Icon.png",
  elixir: "ELX_Elixir_of_Darkvision_Unfaded_Icon.png",
  salve: "Clutter_Bottle_Small_Flowers_Unfaded_Icon.webp",
  bandage: "Bed_Linen_Unfaded_Icon.png",
  soap: "Soap_Bar_Unfaded_Icon.png",
  rope: "Rope_Unfaded_Icon.png",
  torch: "Torch_Unfaded_Icon.png",
  lantern: "../Generic/Hooded_Lantern_Generated_Source.png",
  spectacles: "../Generic/Spectacles.png",
  oil: "../Generic/Lamp_Oil_Generated_Source.png",
  toolkit: "Trap_Disarm_Toolkit_Unfaded_Icon.png",
  lute: "Equipment/Instrument/Instrument_Lute_Unfaded_Icon.png",
  lockpicks: "Thieves_Tools_Unfaded_Icon.png",
  padlock: "../Generic/Padlock_and_Key_Generated_Source.png",
  door_bolt: "../Generic/Door_Bolt_Generated_Source.png",
  iron_manacles: "../Generic/Iron_Manacles_Generated_Source.png",
  shovel: "Shovel_Unfaded_Icon.png",
  cooking_pot: "Miscellaneous_item/Clutter/Cooking_Pot_A_Unfaded_Icon.png",
  arrow_fire: "Arrow_of_Fire_Unfaded_Icon.png",
  arrow_ice: "Arrow_of_Ice_Unfaded_Icon.png",
  arrow_barbed: "Consumable/Arrow/MISC_Arrow_Unfaded_Icon.png",   // STAND-IN: no art of its own; the plain swept-back broadhead
  arrow_roaring_thunder: "Arrow_of_Roaring_Thunder_Unfaded_Icon.png",
  arrow_undead_slaying: "Arrow_of_Slaying_Unfaded_Icon.png",
  arrow_arcane_interference: "Arrow_of_Arcane_Interference_Unfaded_Icon.png",
  arrow_many_targets: "Arrow_of_Many_Targets_Unfaded_Icon.png",
  arrow_acid: "Arrow_of_Acid_Unfaded_Icon.png",
  arrow_lightning: "Arrow_of_Lightning_Unfaded_Icon.png",
  coat_oil_of_accuracy: "Consumable/Coating/COAT_Oil_of_Accuracy_Unfaded_Icon.png",
  coat_diluted_oil_of_sharpness: "Consumable/Coating/COAT_Diluted_Oil_of_Sharpness_Unfaded_Icon.png",
  coat_oil_of_combustion: "Consumable/Coating/COAT_Oil_of_Combustion_Unfaded_Icon.png",
  coat_oil_of_bane: "Consumable/Coating/COAT_Oil_of_Bane_Unfaded_Icon.png",
  coat_basic_poison: "Consumable/Coating/COAT_Basic_Poison_Unfaded_Icon.png",
  coat_simple_toxin: "Consumable/Coating/COAT_Simple_Toxin_Unfaded_Icon.png",
  tool: "Blacksmith's_Tongs_Unfaded_Icon.png",                  // STAND-IN: prybar and any other hand tool
  tinder: "../Generic/Antique Tinderbox with Flint Stone.png",  // the user's own art (2026-10-02)
  chalk: "../Generic/Rustic Bundle of Chalk Sticks.png",         // the user's own art (2026-10-02)
  blanket: "Clutter_Bedroll_Unfaded_Icon.webp",
  cloth: "Bed_Linen_Unfaded_Icon.png",                          // STAND-IN: oilcloth

  // ---- ingredients and salvage
  iron_bar: "../Generic/Iron_Bars_Generated_Source.png",
  iron_ore: "../Generic/Iron_Ore_Generated_Source.png",     // the user's own art (2026-10-24)
  limestone: "../Generic/Limestone_Generated_Source.png",
  longshade_timber: "../Generic/Longshade_Timber_Generated_Source.png",   // the user's own art (2026-10-24)
  honey: "../Generic/Honey_Generated_Source.png",                         // the user's own art (2026-10-25)
  butter: "../Generic/Butter_Generated_Source.png",                      // the user's own art (2026-10-25)
  animal_fat: "../Generic/Animal_Fat_Generated_Source.png",              // the user's own art (2026-10-25)
  salt: "../Generic/Salt_Generated_Source.png",                         // the user's own art (2026-10-24)
  trash_can_closed: "../Generic/trash_can_closed.png",                  // the user's own art (2026-10-26): the discard target that appears while dragging an item
  trash_can_open: "../Generic/trash_can_open.png",                      // the user's own art (2026-10-26): shown while an item is held over it
  beeswax: "../Generic/Beeswax_Generated_Source.png",                  // the user's own art (2026-10-25)
  charcoal: "../Generic/Charcoal_Generated_Source.png",                  // the user's own art (2026-10-24)
  scrap: "Clutter_AdamantineScrap_Unfaded_Icon.webp",
  bramble_heart: "../Generic/Gnarled_Bramble_Heart_Generated_Source.png",   // the user's own art (2026-10-21): Dubhar's heart of bramble
  poisoners_robes: "Poisoners_Robe_Unfaded_Icon.png",                  // Dubhar's robes
  boar_meat: "FOOD_Pork_Shoulder_Unfaded_Icon.png",                    // a boar's haunch (STAND-IN: no wild-meat art yet)
  raw_hide: "../Generic/Raw_Hide_Generated_Source.png",                 // a skinned beast's hide, from the Longshade's boar and elk
  boar_tusk: "../Generic/Boar_Tusk_Generated_Source.png",
  elk_antler: "../Generic/Elk_Antler_Generated_Source.png",
  pickled_hen_tankard: "../Generic/Damaged_Pickled_Hen_Tankard_Generated_Source.png", // the chewed tankard in Roi's grass
  flimsy_jeweled_dagger: "../Generic/Flimsy_Jeweled_Dagger_Generated_Source.png",   // Chapter 4: the bandit camp's showy dagger
  scrapling_claw_weapon: "../Generic/Scrapling_Claw_Weapon_Generated_Source.png",   // Chapter 3: the claw as Roi binds it, a +1 club for a week
  scrapling_claw: "../Generic/Scrapling_Claw_Generated_Source.png",         // Chapter 2: the claw Tomlin gives you from the garden
  philter_remembrance: "../Generic/Philter_of_Remembrance_Generated_Source.png", // Chapter 2: Tomlin's wedding-gift scent
  sage: "../Generic/Sage_Generated_Source.png",                             // Chapter 3: the polypox cure herbs
  hornwort: "../Generic/Hornworth_Generated_Source.png",
  wolfsbane: "../Generic/Wolfsbane_Generated_Source.png",
  venison: "../Generic/Venison Haunch Icon.png",                                // the user's own art (2026-11-14), replacing the shared raw-steak stand-in so it no longer overlaps with Beef's icon
  beef: "FOOD_Raw_Steak_Unfaded_Icon.png",                                      // Oxworth's cattle droving (STAND-IN: no cattle-specific art yet; venison moved off this icon 2026-11-14, so the two no longer overlap)
  heartwood_fruit: "FOOD_Goodberry_Unfaded_Icon.png",                   // Bark's reward
  honeycomb: "FOOD_Honey_Comb_Unfaded_Icon.png",                    // the Longshade bee tree
  frog_slime: "Bowl_With_Dead_Tadpoles_Unfaded_Icon.png",
  gland: "Carrion_Crawler_Tentacle_Item_Icon.png",
  venom: "Conical_Flask_Filled_Unfaded_Icon.png",
  ichor: "Clutter_Bottle_Small_Eye_Unfaded_Icon.webp",
  bone_shard: "Divine_Bone_Shard_Item_Icon.png",                         // the Ashstone Barrow skeletons' drop (2026-12-07)
  myrrhcap: "FOOD_Glowcap_Mushroom_Unfaded_Icon.png",                    // the Emerald Artery's glowing mushroom (2026-12-07)
  spider_venom: "../Generic/Spider_Venom_Generated_Source.png",        // the user's own art (2026-12-06): the Ashstone Barrow's giant spider venom
  morvath_signet: "../Generic/Gold_Signet_Ring_Generated_Source.png",   // the user's own art (2026-12-06): the Factor's gold signet, a fish in black stone
  factors_amulet: "../Generic/Dark_Amulet_Generated_Source.png",        // the user's own art (2026-12-06): the amulet from Marlow's storeroom
  soul_gem_empty: "../Generic/Empty_Soul_Gem_Generated_Source.png",     // the user's own art (2026-12-15): the deep barrow's chest
  grave_mantle: "../Generic/Grave_Mantle.png",   // the user's own art (2026-12-15): the draugr's burial mantle, Deep Ashstone Barrow
  soul_gem_filled: "../Generic/Filled_Soul_Gem_Generated_Source.png",   // the user's own art (2026-12-15): the stand by the standing stones
  sustaining_belt: "Equipment/Clothing/Sustaining_Belt.png",   // the user's own art (2026-12-08): the fur-faced belt from the Ashstone Barrow's pool
  sluice_moss: "Weavemoss_Item_Icon.png",
  brinecap: "Swarming_Toadstool_Item_Icon.png",
  pale_crackroot: "Daggerroot_Unfaded_Icon.png",
  cistern_spores: "Timmask_Spores_Item_Icon.png",
  glowmold: "glowing_spore_group.png",
  silverleaf: "01-silverleaf-herbs.png",
  oakheart_balsam: "Balsam_Item_Icon.png",
  shadefern: "frost_fern.png",
  acorn_truffle: "Acorn_Truffle_Item_Icon.png",
  brambleberry: "thorn_briar.png",

  // ---- loose stones
  gem_agate: "Miscellaneous_item/Valuables/Gemstone/GEM_Agate_Unfaded_Icon.png",
  gem_citrine: "Miscellaneous_item/Valuables/Gemstone/GEM_Jacinth_Unfaded_Icon.png",
  gem_quartz: "Miscellaneous_item/Valuables/Gemstone/Quartz.png",
  gem_aquamarine: "Miscellaneous_item/Valuables/Gemstone/GEM_Topaz_Unfaded_Icon.png",
  gem_opal: "Miscellaneous_item/Valuables/Gemstone/Opal.png",
  gem_pearl: "Miscellaneous_item/Valuables/Gemstone/GEM_Pearl_Unfaded_Icon.png",
  gem_sapphire: "Miscellaneous_item/Valuables/Gemstone/GEM_Sapphire_Unfaded_Icon.png",
  gem_ruby: "Miscellaneous_item/Valuables/Gemstone/GEM_Ruby_Unfaded_Icon.png",
  gem_emerald: "Miscellaneous_item/Valuables/Gemstone/GEM_Malachite_Unfaded_Icon.png",
  gem_diamond: "Miscellaneous_item/Valuables/Gemstone/GEM_Diamond_Unfaded_Icon.png",

  // ---- finished jewelry (decorative valuables; not powered equipment)
  jewelry_silver_ring: "Equipment/Ring/Silver_Ring.png",
  jewelry_gold_ring: "Equipment/Ring/Gold_Ring.png",
  jewelry_crescent_earrings: "Miscellaneous_item/Valuables/Crescent_Moon_Earring_Unfaded_Icon.png",
  jewelry_drop_pendant: "Equipment/Amulet/Silver_Pendant_Unfaded_Icon.png",
  jewelry_gold_necklace: "Equipment/Amulet/Amulet_Necklace_B_Gold_A_Unfaded_Icon.png",
  jewelry_emerald_pearl_necklace: "Equipment/Amulet/Amulet_Necklace_E_Pearl_B_Unfaded_Icon.png",
  jewelry_ruby_pearl_necklace: "Equipment/Amulet/Amulet_Necklace_E_Pearl_C_Unfaded_Icon.png",
  jewelry_sapphire_gold_ring: "Equipment/Ring/Sapphire_Gold_Ring.png",
  jewelry_ruby_gold_ring: "Equipment/Ring/Gold_Ruby_Ring.png",
  jewelry_diamond_gold_ring: "Equipment/Ring/Golden Diamond Ring Render.png",
  ressa_hale_ring: "Equipment/Ring/Ring_A_Gem_A_Gold_Unfaded_Icon.png",

  // ---- provisions, papers and everything else
  food: "FOOD_Dried_Rope_Sausage_Unfaded_Icon.png",
  rations: "Consumable/Camp_supply/Heavy_Supply_Pack_Unfaded_Icon.png",
  barley_loaf: "FOOD_Sourdough_Bread_Unfaded_Icon.png",
  grain: "../Generic/Barley_Grain_Generated_Source.png",   // one picture for every grain (the user, 2026-10-24)
  furs: "../Generic/Furs_Generated_Source.png",             // the user's own art (2026-10-24)
  leather: "../Generic/Cured_Hides_Generated_Source.png",
  wool: "../Generic/Wool_Generated_Source.png",
  hemp: "../Generic/Hemp.png",                                 // the user's own art (2026-11-02)
  ale: "../Generic/Ale_Cask_Generated_Source.png",              // the user's own art (2026-12-10): Barleycross and Millstow's brew, a squat iron-hooped cask with a red wax seal
  clay: "../Generic/Clay_Generated_Source.png",                // the user's own art (2026-10-24, wired 2026-12-10): Reedmere's dug clay, red-brown lumps
  pottery: "../Generic/Pottery_Generated_Source.png",           // the user's own art (2026-10-24, wired 2026-12-10): Dunmow's kilns, a lidded crock, jug and bowl
  ironware: "../Generic/Ironware_Generated_Source.png",         // made for the game (2026-12-28): Alderford's smiths, a three-legged pot, strap hinges and nails
  olive_oil: "../Generic/olive_oil.png",                        // the user's own art (2026-11-14): the Hartwell oil press's flask, a painted Greek amphora
  olives: "../Generic/Olives_Generated_Source.png",             // the user's own art (2026-11-14): Palmcote's harvest, a basket of green and black olives
  flax: "../Generic/Flax_Generated_Source.png",                 // the user's own art (2026-11-14): Reedmere's harvest, a tied bundle with its blue flowers
  linen: "../Generic/Linen_Generated_Source.png",                // the user's own art (2026-11-14): Dunmow's weaving, a folded bolt of pale linen
  wool_cloth: "../Generic/Wool_Cloth_Generated_Source.png",
  cheese: "FOOD_Durinbold_Cheese_Wedge_Unfaded_Icon.png",
  orchard_apple: "FOOD_Apple_Unfaded_Icon.png",
  grapes: "FOOD_Purple_Grapes_Unfaded_Icon.png",             // purple vineyard grapes (2026-11-02): Barolo's wine grapes
  wine: "../Generic/Weathered Wine Barrel Icon.png",          // the user's own art (2026-11-02): one barrel row for all wine
  root_vegetable_bundle: "FOOD_Turnip_Unfaded_Icon.png",
  farm_eggs: "FOOD_Egg_Unfaded_Icon.png",
  onions: "FOOD_Onion_Unfaded_Icon.png",
  potatoes: "FOOD_Potato_Unfaded_Icon.png",
  tomatoes: "FOOD_Tomato_Unfaded_Icon.png",
  dressed_chicken: "FOOD_Whole_Chicken_Unfaded_Icon.png",
  fish_whole: "FOOD_Fish_A_Unfaded_Icon.png",     // the user's pick (2026-10-25): a whole fish
  cabbage: "FOOD_Cabbage_Unfaded_Icon.png",
  pumpkin: "FOOD_Pumpkin_Unfaded_Icon.png",
  fish: "Bucket_of_Fish_Unfaded_Icon.png",
  sack: "Camp_Supply_Sack_Unfaded_Icon.png",
  mount: "Miscellaneous_item/Horse.png",
  jug: "Ceramic_Jug_A_Unfaded_Icon.png",
  scroll_magic_missile: "Scroll_of_Magic_Missile_Unfaded_Icon.png",
  scroll_healing_word: "Scroll_of_Healing_Word_Unfaded_Icon.png",
  scroll_mage_armor: "Scroll_of_Mage_Armour_Unfaded_Icon.png",
  scroll_bane: "Scroll_of_Bane_Unfaded_Icon.png",
  scroll_false_life: "Scroll_of_False_Life_Unfaded_Icon.png",
  scroll_detect_magic: "Scroll_of_Detect_Magic_Unfaded_Icon.png",
  scroll_jump: "Scroll_of_Jump_Unfaded_Icon.png",
  scroll_charm_person: "Scroll_of_Charm_Person_Unfaded_Icon.png",
  scroll_speak_with_animals: "Scroll_of_Speak_with_Animals_Unfaded_Icon.png",
  scroll_remove_curse: "Scroll_of_Remove_Curse_Unfaded_Icon.png",
  scroll_grease: "Scroll_of_Grease_Unfaded_Icon.png",
  scroll_burning_hands: "Scroll_of_Burning_Hands_Unfaded_Icon.png",
  scroll_thunderwave: "Scroll_of_Thunderwave_Unfaded_Icon.png",
  scroll_shatter: "Scroll_of_Shatter_Unfaded_Icon.png",
  scroll_web: "Scroll_of_Web_Unfaded_Icon.png",
  scroll_hold_person: "Scroll_of_Hold_Person_Unfaded_Icon.png",
  scroll_scorching_ray: "Scroll_of_Scorching_Ray_Unfaded_Icon.png",
  scroll_feather_fall: "Scroll_of_Feather_Fall_Unfaded_Icon.png",
  scroll_disguise_self: "Scroll_of_Disguise_Self_Unfaded_Icon.png",
  scroll_chromatic_orb: "Scroll_of_Chromatic_Orb_Unfaded_Icon.png",
  scroll_ice_knife: "Scroll_of_Ice_Knife_Unfaded_Icon.png",
  scroll_ray_of_sickness: "Scroll_of_Ray_of_Sickness_Unfaded_Icon.png",
  scroll_witch_bolt: "Scroll_of_Witch_Bolt_Unfaded_Icon.png",
  scroll_sleep: "Scroll_of_Sleep_Unfaded_Icon.png",
  scroll_hideous_laughter: "Scroll_of_Tasha's_Hideous_Laughter_Unfaded_Icon.png",
  scroll_cure_wounds: "Scroll_of_Cure_Wounds_Unfaded_Icon.png",
  scroll_armor_of_agathys: "Scroll_of_Armour_of_Agathys_Unfaded_Icon.png",
  scroll_blindness: "Scroll_of_Blindness_Unfaded_Icon.png",
  scroll_blur: "Scroll_of_Blur_Unfaded_Icon.png",
  scroll_mirror_image: "Scroll_of_Mirror_Image_Unfaded_Icon.png",
  scroll_misty_step: "Scroll_of_Misty_Step_Unfaded_Icon.png",
  scroll_invisibility: "Scroll_of_Invisibility_Unfaded_Icon.png",
  scroll_ray_of_enfeeblement: "Scroll_of_Ray_of_Enfeeblement_Unfaded_Icon.png",
  scroll_cloud_of_daggers: "Scroll_of_Cloud_of_Daggers_Unfaded_Icon.png",
  scroll_heat_metal: "Scroll_of_Heat_Metal_Unfaded_Icon.png",
  scroll_alarm: "Scroll_of_Alarm_Unfaded_Icon.png",   // the user's own art (2026-12-10)
  scroll_comprehend_languages: "Scroll_of_Comprehend_Languages_Unfaded_Icon.png",   // the user's own art (2026-12-10)
  scroll_cause_fear: "Scroll_of_Cause_Fear_Unfaded_Icon.png",   // the user's own art (2026-12-10)
  scroll_expeditious_retreat: "Scroll_of_Expeditious_Retreat_Unfaded_Icon.png",   // the user's own art (2026-12-21)
  silverstar: "../Generic/Silverstar_Generated_Source.png",                    // Chapter 3: Roi's gift from Solaine, a brooch holding one Remove Curse
  water_jug: "../Generic/Filled_Water_Jug_Generated_Source.png",   // the user's own art (2026-10-19): the water jug, one icon for empty and full
  note: "Book_Note_A_Item_Icon.png",
  letter: "Book_Parchment_A_Item_Icon.png",
  ledger: "Book_Bound_A_Item_Icon.png",
  scroll: "Scroll_of_Arcane_Lock_Unfaded_Icon.png",
  stone: "Resonance_Stone_Unfaded_Icon.png",
  splinter: "../Generic/Sap_Weeping_Spruce_Splinter_Generated_Source.png",
  misc: "Pouch_A_Unfaded_Icon.webp"                              // STAND-IN: the fallback for anything without art
};

// ---- find every source up front (a bare file name is searched for under ICONS/Item)
const index = {};
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else (index[e.name] = index[e.name] || []).push(p);
  }
})(ITEM);

function resolveSource(spec) {
  if (spec.indexOf("/") >= 0) return path.resolve(ITEM, spec);
  const hits = index[spec] || [];
  if (hits.length === 1) return hits[0];
  if (hits.length > 1) { console.warn("  AMBIGUOUS: " + spec + " matches " + hits.length + " files; using " + path.relative(ITEM, hits[0])); return hits[0]; }
  return null;
}

let bad = 0;
const SRC = {};
for (const k of Object.keys(MAP)) {
  const p = resolveSource(MAP[k]);
  if (!p || !fs.existsSync(p)) { console.error("  MISSING source: " + k + " -> " + MAP[k]); bad++; } else SRC[k] = p;
}

if (refreshAt >= 0) {
  if (!refreshKeys.length) { console.error("--refresh-png requires at least one icon key"); process.exit(1); }
  const js = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
  const marker = "window.ITEM_ICONS = ";
  const start = js.indexOf("{", js.indexOf(marker));
  const end = js.lastIndexOf(";");
  if (start < 0 || end < start) { console.error("could not read the existing item-icons.js bundle"); process.exit(1); }
  const out = JSON.parse(js.slice(start, end));
  // MAP is authoritative: renamed icon keys must not survive as stale aliases.
  for (const k of Object.keys(out)) if (!Object.prototype.hasOwnProperty.call(MAP, k)) delete out[k];
  for (const k of refreshKeys) {
    if (!Object.prototype.hasOwnProperty.call(MAP, k)) { console.error("unknown icon key: " + k); bad++; continue; }
    if (!SRC[k] || path.extname(SRC[k]).toLowerCase() !== ".png") { console.error(k + " does not resolve to a PNG source"); bad++; continue; }
    out[k] = "data:image/png;base64," + fs.readFileSync(SRC[k]).toString("base64");
  }
  if (bad) process.exit(1);
  fs.writeFileSync(OUT, js.slice(0, start) + JSON.stringify(out, null, 1) + js.slice(end));
  console.log("refreshed " + refreshKeys.length + " PNG icons in " + path.relative(ROOT, OUT));
  process.exit(0);
}

if (checkOnly) {
  const js = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
  for (const k of Object.keys(MAP)) if (js.indexOf("\"" + k + "\":") < 0) { console.error("  item-icons.js lacks " + k); bad++; }
  if (bad) { console.error("item-icons.js is STALE or incomplete -- run `node tools/gen_item_icons.js`"); process.exit(1); }
  console.log("item-icons.js is up to date (" + Object.keys(MAP).length + " icons, " + Math.round(js.length / 1024) + " KB)");
  process.exit(0);
}
if (bad) process.exit(1);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const page = "file:///" + ITEM.replace(/\\/g, "/") + "/Consumable/Potion/POT_Potion_of_Healing_Unfaded_Icon.png";   // any file:// page to run in
  const profileDirName = "cs-itemicons-" + Date.now();
  const chrome = spawn(CHROME, ["--headless=new", "--disable-gpu", "--allow-file-access-from-files", "--remote-debugging-port=" + PORT, "--no-first-run",
    "--user-data-dir=" + path.join(os.tmpdir(), profileDirName), page], { stdio: "ignore" });
  let ws = null;
  try {
    let list = null;
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      try { list = await (await fetch("http://127.0.0.1:" + PORT + "/json/list")).json(); if (list.some((t) => t.type === "page")) break; } catch (e) { }
    }
    const target = list && list.find((t) => t.type === "page");
    if (!target) throw new Error("no browser page appeared (is Chrome at " + CHROME + "? set CHROME=...)");
    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
    let id = 0; const pending = new Map();
    ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
    const evaluate = (expression) => new Promise((res, rej) => {
      const n = ++id;
      pending.set(n, (m) => (m.result && m.result.exceptionDetails) ? rej(new Error(JSON.stringify(m.result.exceptionDetails).slice(0, 400))) : res(m.result.result.value));
      ws.send(JSON.stringify({ id: n, method: "Runtime.evaluate", params: { expression, awaitPromise: true, returnByValue: true } }));
    });

    const out = {};
    let total = 0;
    for (const k of Object.keys(MAP).sort()) {
      const url = "file:///" + SRC[k].replace(/\\/g, "/");
      const uri = await evaluate(`new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement("canvas"); c.width = ${SIZE}; c.height = ${SIZE};
          const g = c.getContext("2d"); g.imageSmoothingQuality = "high";
          const s = Math.min(${SIZE} / img.width, ${SIZE} / img.height), w = img.width * s, h = img.height * s;
          g.drawImage(img, (${SIZE} - w) / 2, (${SIZE} - h) / 2, w, h);
          resolve(c.toDataURL("image/webp", ${QUALITY}));
        };
        img.onerror = () => reject(new Error("could not load " + ${JSON.stringify(k)}));
        img.src = ${JSON.stringify(url)};
      })`);
      if (!/^data:image\/webp/.test(uri)) throw new Error(k + ": the browser did not produce a WebP");
      out[k] = uri; total += uri.length;
    }
    const body = "/*\n * ITEM ICONS -- generated by tools/gen_item_icons.js from the ICONS/Item art library. Do not edit by hand; edit MAP in that script and re-run it\n" +
      " * (or `--check` to verify it is current). Read by inventory.js: window.ITEM_ICONS[key] is a data: URI. Keys are what an item IS (w_sword, a_chain, potion...).\n */\n" +
      "window.ITEM_ICONS = " + JSON.stringify(out, null, 1) + ";\n";
    fs.writeFileSync(OUT, body);
    console.log("wrote " + path.relative(ROOT, OUT) + " (" + Object.keys(out).length + " icons, " + Math.round(body.length / 1024) + " KB)");
  } finally {
    if (ws) try { ws.close(); } catch (e) { }
    // kill the whole tree this script started (the GPU and renderer children outlive chrome.kill()); by PID, never by name, so the person's own browser is untouched
    try { chrome.kill(); } catch (e) { }
    // The browser leaves helper processes behind that a plain kill misses, and they do not share a process tree with it. Find them by THIS run's own profile folder (never by program name, which would also close the person's browser).
    try { require("child_process").spawnSync("powershell", ["-NoProfile", "-Command", "Get-CimInstance Win32_Process -Filter \"Name='chrome.exe'\" | Where-Object { $_.CommandLine -like '*" + profileDirName + "*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"], { stdio: "ignore" }); } catch (e) { }
  }
})().catch((e) => { console.error("FAILED: " + e.message); process.exit(1); });
