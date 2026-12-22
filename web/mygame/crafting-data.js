/*
 * crafting-data.js -- the recipes the crafting view matches the ingredient boxes against (window.CRAFT_RECIPES, by crafting kind).
 * Written by hand from the matching references in Resources & Quest/; change the table there and here together.
 * A recipe is two ingredients (item ids, in any order), the crafting check's DC, a displayed property, an icon key (item-icons.js) and a one-line result.
 * Cooking is a catalogue for the future Cooking mode. It deliberately uses the same two-ingredient shape as alchemy, but does not make the mode live yet. A dish spends one whole unit of each ingredient
 * (no portions, the user 2026-10-26) and has a tier (COOK_TIERS) and a boon stat; tools/gen_gear.js reads both to write the dish's eating effect, so the numbers are written once, here.
 * discovery (2026-12-21): "experiment" (the default) means the first success teaches the recipe; "taught" means only a source that sets recipe_<id> (a book read to its end, a teacher) can,
 * and until then the pair looks exactly like a pair with no recipe (inventory.js craftResult), so the Craft view gives nothing away. `taughtBy` names the catalog book that teaches it.
 */
/* COOK_TIERS (2026-10-26, the user): what a tier gives. hours = how long the +1 food boon lasts, minutes = the cooking time, tempHp = the temporary HP eating it sets (a bought meal gives 1-2). One edit here retunes a whole tier. */
window.COOK_TIERS = {
  staple: { hours: 8, minutes: 30, tempHp: 1 },
  hearty: { hours: 10, minutes: 45, tempHp: 2 },
  special: { hours: 12, minutes: 60, tempHp: 2 }
};
window.CRAFT_RECIPES = {
  alchemy: [
    { id: "healing_potion", name: "Healing Potion", ingredients: ["sage", "hornwort"], dc: 16, property: "restore", icon: "healing_potion",
      summary: "Restores 2d4+2 HP." },
    { id: "heroism_potion", name: "Heroism Potion", ingredients: ["hornwort", "wolfsbane"], dc: 19, property: "valor", icon: "heroism_potion",
      summary: "Gain 10 temporary HP (the larger of this and any you hold)." },
    { id: "wolfsbane_antidote", name: "Wolfsbane Antidote", ingredients: ["wolfsbane", "sage"], dc: 17, property: "purge", icon: "wolfsbane_antidote",
      summary: "Ends the Poisoned condition." },
    { id: "mending_draught", name: "Mending Draught", ingredients: ["sluice_moss", "glowmold"], dc: 15, property: "mend", icon: "potion_mending",
      summary: "The next proper sleep restores 2 extra HP." },
    { id: "brine_antivenom", name: "Brine Antivenom", ingredients: ["sluice_moss", "brinecap"], dc: 15, property: "resist_poison", icon: "potion_antivenom",
      summary: "For 4 hours: resistance to poison damage and advantage on saves against poison." },
    { id: "tidebreath_elixir", name: "Tidebreath Elixir", ingredients: ["brinecap", "pale_crackroot"], dc: 16, property: "hold_breath", icon: "potion_tidebreath",
      summary: "Ten minutes of held breath for one submerged route or dive." },
    { id: "darksight_tonic", name: "Darksight Tonic", ingredients: ["pale_crackroot", "cistern_spores"], dc: 18, property: "keen_sight", icon: "potion_darksight",
      summary: "For 4 hours: the dark no longer hampers sight if you have no darkvision." },
    { id: "fortifying_tonic", name: "Fortifying Tonic", ingredients: ["glowmold", "cistern_spores"], dc: 18, property: "fortify_health", icon: "potion_fortifying",
      summary: "Gain 4 temporary HP." },
    { id: "restful_balsam", name: "Restful Balsam", ingredients: ["silverleaf", "oakheart_balsam"], dc: 15, property: "mend_rest", icon: "potion_restful",
      summary: "The next proper sleep leaves you Well Rested for 12 hours: +1 to non-combat INT and WIS checks." },
    { id: "clearhead_tea", name: "Clearhead Tea", ingredients: ["silverleaf", "brambleberry"], dc: 16, property: "clear_mind", icon: "potion_clearhead",
      summary: "Clears a clouded mind, then +2 to your next INT or WIS check within 4 hours." },
    { id: "winterward_tea", name: "Winterward Tea", ingredients: ["oakheart_balsam", "shadefern"], dc: 16, property: "resist_cold", icon: "potion_winterward",
      summary: "For 12 hours: cold exposure is cut by half." },
    { id: "surestep_cordial", name: "Surestep Cordial", ingredients: ["acorn_truffle", "brambleberry"], dc: 17, property: "surefooted", icon: "potion_surestep",
      summary: "For 8 hours: +3 to footing checks on slick stone, fords, wet timber and loose scree." },
    // Taught by A Primer of Wards (2026-12-21): the three buy-only potions, made from the herbalists' salvage that had no recipe (frog slime, myrrhcap, bone shard). One property each.
    { id: "fire_resistance_potion", name: "Fire Resistance Potion", ingredients: ["frog_slime", "myrrhcap"], dc: 17, property: "resist_fire", icon: "fire_resistance_potion",
      discovery: "taught", taughtBy: "book_primer_of_wards", summary: "For 1 hour: resistance to fire damage." },
    { id: "cold_resistance_potion", name: "Cold Resistance Potion", ingredients: ["frog_slime", "bone_shard"], dc: 17, property: "resist_frost", icon: "cold_resistance_potion",
      discovery: "taught", taughtBy: "book_primer_of_wards", summary: "For 1 hour: resistance to cold damage." },
    { id: "potion_barkskin", name: "Potion of Barkskin", ingredients: ["myrrhcap", "bone_shard"], dc: 19, property: "barkskin", icon: "potion_barkskin",
      discovery: "taught", taughtBy: "book_primer_of_wards", summary: "For 1 hour: your armor class is at least 16." }
  ],
  cooking: [
    { id: "dripping_roasted_boar", name: "Dripping-Roasted Boar", ingredients: ["boar_meat", "animal_fat"], dc: 10, property: "cooked meal", tier: "special", stat: "str", icon: "cooking_dripping_roasted_boar",
      summary: "A thick cut of boar, roasted over a steady fire and basted in its own rendered fat." },
    { id: "onion_seared_venison", name: "Onion-Seared Venison", ingredients: ["venison", "onions"], dc: 10, property: "cooked meal", tier: "special", stat: "dex", icon: "cooking_onion_seared_venison",
      summary: "Lean venison seared in the iron pot, then finished with sweetened onions." },
    { id: "pot_braised_chicken", name: "Pot-Braised Chicken and Roots", ingredients: ["dressed_chicken", "root_vegetable_bundle"], dc: 11, property: "cooked meal", tier: "special", stat: "con", icon: "cooking_pot_braised_chicken",
      summary: "A portion of chicken braised with carrots and turnips until the roots take up the drippings." },
    { id: "riverfish_barley_pottage", name: "Riverfish and Barley Pottage", ingredients: ["fish", "grain"], dc: 11, property: "cooked meal", tier: "hearty", stat: "con", icon: "cooking_riverfish_barley_pottage",
      summary: "Flaked riverfish stirred into a thick pot of barley, filling enough for the road." },
    { id: "tomato_riverfish_broth", name: "Tomato Riverfish Broth", ingredients: ["fish", "tomatoes"], dc: 11, property: "cooked meal", tier: "hearty", stat: "wis", icon: "cooking_tomato_riverfish_broth",
      summary: "A bright, briny fish broth made to be eaten hot from the pot." },
    { id: "smoked_sausage_braise", name: "Pork and Cabbage Braise", ingredients: ["boar_meat", "cabbage"], dc: 10, property: "cooked meal", tier: "hearty", stat: "str", icon: "cooking_smoked_sausage_braise",
      summary: "Cabbage softened slowly with pork, its broth rich enough to sop with bread." },
    { id: "pumpkin_onion_soup", name: "Pumpkin and Onion Soup", ingredients: ["pumpkin", "onions"], dc: 10, property: "cooked meal", tier: "staple", stat: "wis", icon: "cooking_pumpkin_onion_soup",
      summary: "Sweet pumpkin cooked down with onions into a thick autumn soup." },
    { id: "field_garden_stew", name: "Field-Garden Stew", ingredients: ["root_vegetable_bundle", "cabbage"], dc: 10, property: "cooked meal", tier: "staple", stat: "con", icon: "cooking_field_garden_stew",
      summary: "A plain, sustaining stew of cabbage, carrots and turnips." },
    { id: "honeyed_barley_porridge", name: "Honeyed Barley Porridge", ingredients: ["grain", "honey"], dc: 10, property: "cooked meal", tier: "staple", stat: "int", icon: "cooking_honeyed_barley_porridge",
      summary: "Soft barley porridge sweetened with dark wild honey." },
    { id: "apple_barley_porridge", name: "Apple Barley Porridge", ingredients: ["grain", "orchard_apple"], dc: 10, property: "cooked meal", tier: "staple", stat: "con", icon: "cooking_apple_barley_porridge",
      summary: "Tart orchard apple folded through a pot of barley porridge." },
    { id: "acorn_truffle_pottage", name: "Acorn-Truffle Pottage", ingredients: ["acorn_truffle", "potatoes"], dc: 12, property: "cooked meal", tier: "special", stat: "int", icon: "cooking_acorn_truffle_pottage",
      summary: "A small pot of earthy truffle and potato, worth making while the rare fungus is fresh." },
    { id: "brambleberry_barley_pudding", name: "Brambleberry Barley Pudding", ingredients: ["brambleberry", "grain"], dc: 12, property: "cooked meal", tier: "special", stat: "cha", icon: "cooking_brambleberry_barley_pudding",
      summary: "Brambleberries simmered into a thick barley pudding, sharp and sweet from the fruit." },
    // Taught by The Hearth Book (2026-12-21): three plain dishes from market goods, learned only by reading the book.
    { id: "buttered_potato_mash", name: "Buttered Potato Mash", ingredients: ["potatoes", "butter"], dc: 10, property: "cooked meal", tier: "staple", stat: "dex", icon: "cooking_buttered_potato_mash",
      discovery: "taught", taughtBy: "book_hearth_book", summary: "Potatoes boiled soft and beaten smooth with a good lump of salted butter." },
    { id: "cheese_onion_soup", name: "Cheese and Onion Soup", ingredients: ["onions", "cheese"], dc: 11, property: "cooked meal", tier: "hearty", stat: "cha", icon: "cooking_cheese_onion_soup",
      discovery: "taught", taughtBy: "book_hearth_book", summary: "Onions cooked slowly until brown and sweet, with cheese melted over the top of the bowl." },
    { id: "pork_potato_hash", name: "Pork and Potato Hash", ingredients: ["boar_meat", "potatoes"], dc: 11, property: "cooked meal", tier: "hearty", stat: "str", icon: "cooking_pork_potato_hash",
      discovery: "taught", taughtBy: "book_hearth_book", summary: "Diced pork and potatoes fried crisp in the pot in their own fat." }
  ]
};
