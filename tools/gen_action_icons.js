#!/usr/bin/env node
/*
 * gen_action_icons.js -- the Battle HUD's art for the combat actions that are NOT spells (Dash, Dodge, Rage, Second Wind...), written to
 * web/mygame/action-icons.js as a plain window.ACTION_ICONS map of action id -> data: URI. Spells are covered by gen_spell_icons.js.
 *
 * Same reasons as that generator: the art library is far too big to ship, and the game is one self-contained play_game.html, so a plain
 * <img src> would 404 -- base64 data URIs in a generated JS file behave the same in dev and in the bundle.
 *
 * The ids are the HUD's slug of the hub option's name: lower case, apostrophes dropped, other runs of characters turned into "_"
 * ("Second Wind" -> second_wind, "Use item" -> use_item). Only the actions listed here are emitted, so adding art to ICONS/ never bloats
 * the build, and an action with no entry simply shows its initial in the HUD.
 *
 * To give an action art: add a line to MAP (path is relative to ICONS/), run this, then compile.
 *
 * Run: node tools/gen_action_icons.js            (write)
 *      node tools/gen_action_icons.js --check    (verify, non-writing; exit 1 if stale or a path is missing)
 */
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const ICONS = path.join(ROOT, "ICONS");
const OUT = path.join(ROOT, "web", "mygame", "action-icons.js");
const checkOnly = process.argv.includes("--check");

const MAP = {
  // The standard actions. The "_Steel_" ones are the library's plain white line art in Dodge's steel-blue glow (tools/make_steel_icons.py, 2026-12-24).
  dash: "Action/Dash_Steel_Icon.webp",
  disengage: "Action/Disengage_Steel_Icon.webp",
  dodge: "Passive_feature/Uncanny_Dodge_Icon.webp",       // no plain Dodge art in the library; a figure slipping a blow reads right
  hide: "Action/Hide_Steel_Icon.webp",
  intimidate: "Action/Intimidating_Presence_Icon.webp",   // the morale action (combat.txt MORALE)
  shove: "Action/Shove_Steel_Icon.webp",
  help: "Action/Help_Steel_Icon.webp",   // Help: <ally> (combat.txt, 2026-11-24): one button, each ally in its fly-out; a reaching hand, the user's pick
  break_free: "Spell/Freedom_of_Movement_Unfaded_Icon.webp",   // the restrained player's Break Free (2026-11-24): a boot breaking loose, the user's pick
  put_out_the_flames: "Action/Self_Immolation_Icon.webp",   // the burning player's action (combat.txt, 2026-11-23); a figure wreathed in flame, the user's pick
  throw: "Action/Throw_Steel_Icon.webp",   // the one Throw button on the bar; its fly-out shows each item in its own art (below)
  // Each thrown item's own art, keyed throw_<slug of its title>: battlehud.js variantArt reads "Throw: Grease Flask" as throw_grease_flask.
  // Hex's six abilities (battlehud.js variantArt: "Hex: Strength" reads hex_strength, or reapply_hex_strength while the curse waits to move).
  hex_strength: "Spell/Hex_Strength_Icon.webp",
  hex_dexterity: "Spell/Hex_Dexterity_Icon.webp",
  hex_constitution: "Spell/Hex_Constitution_Icon.webp",
  hex_intelligence: "Spell/Hex_Intelligence_Icon.webp",
  hex_wisdom: "Spell/Hex_Wisdom_Icon.webp",
  hex_charisma: "Spell/Hex_Charisma_Icon.webp",
  reapply_hex_strength: "Spell/Reapply_Hex_Strength_Icon.webp",
  reapply_hex_dexterity: "Spell/Reapply_Hex_Dexterity_Icon.webp",
  reapply_hex_constitution: "Spell/Reapply_Hex_Constitution_Icon.webp",
  reapply_hex_intelligence: "Spell/Reapply_Hex_Intelligence_Icon.webp",
  reapply_hex_wisdom: "Spell/Reapply_Hex_Wisdom_Icon.webp",
  reapply_hex_charisma: "Spell/Reapply_Hex_Charisma_Icon.webp",
  // Command's five words, each fly-out choice in its own art (battlehud.js variantArt reads "Command: Grovel" as command_grovel).
  command_approach: "Spell/Command_Approach_Icon.webp",
  command_drop: "Spell/Command_Drop_Icon.webp",
  command_flee: "Spell/Command_Flee_Icon.webp",
  command_grovel: "Spell/Command_Grovel_Icon.webp",
  command_halt: "Spell/Command_Halt_Icon.webp",
  reapply_heat_metal: "Spell/Heat_Metal_Reapply_Damage_Icon.webp",   // Heat Metal's bonus-action reapply (2026-12-09)
  move_cloud_of_daggers: "Spell/Cloud_of_Daggers_Icon.webp",   // Cloud of Daggers' bonus-action move (2026-12-09): the spell's own art, the user's call
  activate_witch_bolt: "Spell/Activate_Witch_Bolt_Icon.webp",   // Witch Bolt's bonus-action zap (2026-12-09)
  // Chromatic Orb (2026-12-09): each element in the fly-out wears its own orb.
  chromatic_orb_acid: "Spell/Chromatic_Orb_Acid_Icon.webp",
  chromatic_orb_cold: "Spell/Chromatic_Orb_Cold_Icon.webp",
  chromatic_orb_fire: "Spell/Chromatic_Orb_Fire_Icon.webp",
  chromatic_orb_lightning: "Spell/Chromatic_Orb_Lightning_Icon.webp",
  chromatic_orb_poison: "Spell/Chromatic_Orb_Poison_Icon.webp",
  chromatic_orb_thunder: "Spell/Chromatic_Orb_Thunder_Icon.webp",
  shoot: "Action/Arcane_Shot_Piercing_Arrow_Icon.webp",   // the one Shoot button on the bar (the special arrows); its fly-out shows each arrow in its own art (below)
  shoot_fire_arrow: "Item/Consumable/Arrow/Arrow_of_Fire_Unfaded_Icon.png",
  shoot_ice_arrow: "Item/Consumable/Arrow/Arrow_of_Ice_Unfaded_Icon.png",
  shoot_barbed_arrow: "Item/Consumable/Arrow/MISC_Arrow_Unfaded_Icon.png",   // STAND-IN: no art of its own; the plain swept-back broadhead
  shoot_roaring_thunder_arrow: "Item/Consumable/Arrow/Arrow_of_Roaring_Thunder_Unfaded_Icon.png",
  shoot_undead_slaying_arrow: "Item/Consumable/Arrow/Arrow_of_Slaying_Unfaded_Icon.png",
  shoot_arcane_interference_arrow: "Item/Consumable/Arrow/Arrow_of_Arcane_Interference_Unfaded_Icon.png",
  shoot_many_targets_arrow: "Item/Consumable/Arrow/Arrow_of_Many_Targets_Unfaded_Icon.png",
  shoot_acid_arrow: "Item/Consumable/Arrow/Arrow_of_Acid_Unfaded_Icon.png",
  shoot_lightning_arrow: "Item/Consumable/Arrow/Arrow_of_Lightning_Unfaded_Icon.png",
  coat: "Action/Dip_Icon.webp",   // the one Coat button on the bar (the weapon coatings, 2027-01-02); its fly-out shows each flask in its own art
  coat_oil_of_accuracy: "Item/Consumable/Coating/COAT_Oil_of_Accuracy_Unfaded_Icon.png",
  coat_diluted_oil_of_sharpness: "Item/Consumable/Coating/COAT_Diluted_Oil_of_Sharpness_Unfaded_Icon.png",
  coat_oil_of_combustion: "Item/Consumable/Coating/COAT_Oil_of_Combustion_Unfaded_Icon.png",
  coat_oil_of_bane: "Item/Consumable/Coating/COAT_Oil_of_Bane_Unfaded_Icon.png",
  coat_basic_poison: "Item/Consumable/Coating/COAT_Basic_Poison_Unfaded_Icon.png",
  coat_simple_toxin: "Item/Consumable/Coating/COAT_Simple_Toxin_Unfaded_Icon.png",
  throw_grease_flask: "Item/Consumable/Grenade/GRN_Grease_Bottle_Unfaded_Icon.png",
  throw_alchemists_fire: "Item/Consumable/Grenade/GRN_Alchemist's_Fire_Unfaded_Icon.png",
  throw_water_jug: "item:water_jug",
  // Thrown weapons (2026-11-25) wear their own item art: "Throw: Handaxe (3)" is throw_handaxe (battlehud.js drops the count).
  throw_handaxe: "item:w_axe",
  throw_dagger: "item:w_dagger",
  throw_stiletto: "item:w_dagger",
  throw_flimsy_jeweled_dagger: "item:flimsy_jeweled_dagger",
  throw_spear: "item:w_spear",
  // Unique combat items share one Items button. Each "Items: <name>" choice uses items_<slug of its name> in the fly-out.
  items: "Item/Miscellaneous_item/Container/Backpack_A_Unfaded_Icon.webp",
  items_torch: "item:torch",
  items_bramble_heart: "item:bramble_heart",
  items_silverstar: "item:silverstar",
  items_philter_of_remembrance: "item:philter_remembrance",
  // Drinkable potions share one Potions button (2026-11-01). Each "Potions: <title>" choice uses potions_<slug of its title> in the fly-out.
  potions: "Interface/Elixir_Icon.png",
  potions_potion_of_barkskin: "item:potion_barkskin",
  potions_clear_head_draught: "item:clear_head_draught",
  potions_saint_altheas_water: "item:althea_phial",
  potions_fortifying_tonic: "item:potion_fortifying",
  potions_brine_antivenom: "item:potion_antivenom",
  potions_healing_potion: "item:healing_potion",
  potions_fire_resistance_potion: "item:fire_resistance_potion",
  potions_cold_resistance_potion: "item:cold_resistance_potion",
  potions_wolfsbane_antidote: "item:wolfsbane_antidote",
  potions_heroism_potion: "item:heroism_potion",
  // Each spell scroll's own art on the Read fly-out, keyed read_<slug of its title> (battlehud.js variantArt).
  read: "Item/Consumable/Scroll/BOOK_SignedTradeVisa_Unfaded_Icon.png",
  read_magic_missile_scroll: "Item/Consumable/Scroll/Scroll_of_Magic_Missile_Unfaded_Icon.png",
  read_healing_word_scroll: "Item/Consumable/Scroll/Scroll_of_Healing_Word_Unfaded_Icon.png",
  read_mage_armor_scroll: "Item/Consumable/Scroll/Scroll_of_Mage_Armour_Unfaded_Icon.png",
  read_bane_scroll: "Item/Consumable/Scroll/Scroll_of_Bane_Unfaded_Icon.png",
  read_false_life_scroll: "Item/Consumable/Scroll/Scroll_of_False_Life_Unfaded_Icon.png",   // the user's own jug art (2026-10-19)
  read_grease_scroll: "Item/Consumable/Scroll/Scroll_of_Grease_Unfaded_Icon.png",
  read_burning_hands_scroll: "Item/Consumable/Scroll/Scroll_of_Burning_Hands_Unfaded_Icon.png",
  read_thunderwave_scroll: "Item/Consumable/Scroll/Scroll_of_Thunderwave_Unfaded_Icon.png",
  read_shatter_scroll: "Item/Consumable/Scroll/Scroll_of_Shatter_Unfaded_Icon.png",
  read_web_scroll: "Item/Consumable/Scroll/Scroll_of_Web_Unfaded_Icon.png",
  read_hold_person_scroll: "Item/Consumable/Scroll/Scroll_of_Hold_Person_Unfaded_Icon.png",
  read_scorching_ray_scroll: "Item/Consumable/Scroll/Scroll_of_Scorching_Ray_Unfaded_Icon.png",
  read_chromatic_orb_scroll: "Item/Consumable/Scroll/Scroll_of_Chromatic_Orb_Unfaded_Icon.png",
  read_ice_knife_scroll: "Item/Consumable/Scroll/Scroll_of_Ice_Knife_Unfaded_Icon.png",
  read_ray_of_sickness_scroll: "Item/Consumable/Scroll/Scroll_of_Ray_of_Sickness_Unfaded_Icon.png",
  read_witch_bolt_scroll: "Item/Consumable/Scroll/Scroll_of_Witch_Bolt_Unfaded_Icon.png",
  read_sleep_scroll: "Item/Consumable/Scroll/Scroll_of_Sleep_Unfaded_Icon.png",
  read_hideous_laughter_scroll: "Item/Consumable/Scroll/Scroll_of_Tasha's_Hideous_Laughter_Unfaded_Icon.png",
  read_cure_wounds_scroll: "Item/Consumable/Scroll/Scroll_of_Cure_Wounds_Unfaded_Icon.png",
  read_armor_of_agathys_scroll: "Item/Consumable/Scroll/Scroll_of_Armour_of_Agathys_Unfaded_Icon.png",
  read_blindness_scroll: "Item/Consumable/Scroll/Scroll_of_Blindness_Unfaded_Icon.png",
  read_blur_scroll: "Item/Consumable/Scroll/Scroll_of_Blur_Unfaded_Icon.png",
  read_mirror_image_scroll: "Item/Consumable/Scroll/Scroll_of_Mirror_Image_Unfaded_Icon.png",
  read_misty_step_scroll: "Item/Consumable/Scroll/Scroll_of_Misty_Step_Unfaded_Icon.png",
  read_invisibility_scroll: "Item/Consumable/Scroll/Scroll_of_Invisibility_Unfaded_Icon.png",
  read_ray_of_enfeeblement_scroll: "Item/Consumable/Scroll/Scroll_of_Ray_of_Enfeeblement_Unfaded_Icon.png",
  read_cloud_of_daggers_scroll: "Item/Consumable/Scroll/Scroll_of_Cloud_of_Daggers_Unfaded_Icon.png",
  read_heat_metal_scroll: "Item/Consumable/Scroll/Scroll_of_Heat_Metal_Unfaded_Icon.png",
  read_cause_fear_scroll: "Item/Consumable/Scroll/Scroll_of_Cause_Fear_Unfaded_Icon.png",   // the user's own art (2026-12-10)
  read_expeditious_retreat_scroll: "Item/Consumable/Scroll/Scroll_of_Expeditious_Retreat_Unfaded_Icon.png",   // the user's own art (2026-12-21)
  swap_weapons: "Passive_feature/Dual_Wielder_Icon.webp",   // STAND-IN for the Swap Weapons button (the user to choose their own art)
  trade_places: "Action/Benign_Transposition_Swap_Icon.webp",
  call_ally_back: "Action/Benign_Transposition_Swap_Icon.webp",

  // Class features.
  second_wind: "Skill/Second_Wind_Icon.webp",
  // Feats (2026-12-09).
  lucky: "Passive_feature/Lucky_Feat_Icon.webp",
  hew: "Passive_feature/Great_Weapon_Master_Bonus_Attack_Icon.webp",
  chefs_treat: "Item/Consumable/Camp_supply/Food/FOOD_Cinnamon_Roll_Unfaded_Icon.png",
  steady_aim: "Weapon_action/Brace_Ranged_Icon.webp",
  off_hand_attack: "Weapon_action/Off-Hand_Attack_Melee_Unfaded_Icon.webp",   // the Light weapon's off-hand attack (2026-11-25)   // the rogue's Steady Aim (2026-11-22, the user's pick)
  action_surge: "Skill/Action_Surge_Icon.webp",
  heroic_surge: "Action/Netherese_Orb_Blast_Icon.webp",   // Heroic Surge (2026-12-23), the user's pick
  rage: "Action/Rage_Icon.webp",
  reckless_attack: "Weapon_action/Reckless_Attack_Icon.webp",
  bardic_inspiration: "Action/Bardic_Inspiration_Icon.webp",
  magical_cunning: "Skill/Natural_Recovery_Icon.webp",   // Warlock level 2 (PHB'24 p154): no dedicated art in the library, this reads close enough
  arcane_ward: "Passive_feature/Arcane_Ward_Icon.webp",   // Abjurer's bonus-action ward recharge ("Arcane Ward: 1st level" / "2nd level" share this slot)
  dual_shot: "Weapon_action/Volley_Icon.webp",           // stand-in: a volley of arrows for loosing two shots at once
  // The Battle Master's maneuvers (2026-11-21): battlehud.js iconFor picks _melee or _ranged by the weapon in hand.
  trip_attack_melee: "Weapon_action/Trip_Attack_Melee_Icon.webp",
  trip_attack_ranged: "Weapon_action/Trip_Attack_Ranged_Icon.webp",
  menacing_attack_melee: "Weapon_action/Menacing_Attack_Melee_Icon.webp",
  menacing_attack_ranged: "Weapon_action/Menacing_Attack_Ranged_Icon.webp",
  // Dreadful Strike (the Gloom Stalker, 2026-11-22): BG3's Dread Ambusher art, by the weapon in hand (battlehud.js iconFor).
  dreadful_strike_melee: "Weapon_action/Dread_Ambusher_Melee_Icon.webp",
  dreadful_strike_ranged: "Weapon_action/Dread_Ambusher_Ranged_Icon.webp",
  // Cunning Strike (the rogue, level 5, 2026-12-09): the user's own art; one slot for Poison, Trip and Withdraw.
  cunning_strike: "Weapon_action/Cunning_Strike_Icon.webp",
  maddening_hex: "Spell/Maddening_Hex_Icon.webp",
  riposte: "Weapon_action/Riposte_Icon.webp",
  combat_inspiration: "Passive_feature/Bardic_Defence_Icon.webp",   // the College of Valor's Combat Inspiration toggle (BG3's Bardic Defence art)
  // The Wild Heart's Rage of the Wilds (2026-11-21): one heart per animal in the Rage fly-out (battlehud.js variantArt).
  rage_bear: "Action/Rage_Bear_Heart_Icon.webp",
  rage_eagle: "Action/Rage_Eagle_Heart_Icon.webp",
  rage_wolf: "Action/Rage_Wolf_Heart_Icon.webp",
  eagles_flight: "Passive_feature/Aspect_of_the_Beast_Eagle_Icon.webp",   // Eagle Heart's bonus action, Dash and Disengage together (the user approved, 2026-11-21)
  expeditious_dash: "Spell/Expeditious_Retreat_Unfaded_Icon.webp",   // Expeditious Retreat's bonus-action Dash (2026-12-21): the spell's own second icon

  // The two weapon buttons at the left of the bar. Keyed by hand and attack kind, not by an action name, because the label is the weapon's own name ("Attack with your
  // falchion"); battlehud.js picks the key from weapon_type / sidearm_type. These are the framed "Unfaded" 64px tiles, which fill the button on their own, so the button
  // carries no word. A melee, finesse or reach weapon takes the sword tile; a ranged one takes the arrow.
  primary_melee: "Weapon_action/Main_Hand_Attack_Unfaded_Icon.webp",
  primary_ranged: "Weapon_action/Ranged_Attack_Unfaded_Icon.webp",
  sidearm_melee: "Weapon_action/Off-Hand_Attack_Melee_Unfaded_Icon.webp",
  sidearm_ranged: "Weapon_action/Off-Hand_Attack_Ranged_Unfaded_Icon.webp",

  // The fight's own buttons.
  flee: "Action/Jump_Running_Icon.webp",                  // a figure at a run
  use_item: "Interface/Elixir_Icon.png",
  end_turn: "HUD/Turn_Controller_UI_Icon.png",

  // WEAPON MASTERY (2026-12-08, the user's picks): not buttons; the battle bar's weapon card shows the mastery a weapon has for this character with its icon (battlehud.js weaponCard).
  mastery_cleave: "Weapon_action/Cleave_Icon.webp",
  mastery_graze: "Weapon_action/Lacerate_Icon.webp",
  mastery_nick: "Weapon_action/Mobile_Flourish_Melee_Icon.webp",
  mastery_push: "Weapon_action/Pushing_Attack_Melee_Icon.webp",
  mastery_sap: "Weapon_action/Concussive_Smash_Icon.webp",
  mastery_slow: "Weapon_action/Hamstring_Shot_Icon.webp",
  mastery_topple: "Weapon_action/Topple_Icon.webp",
  mastery_vex: "Weapon_action/Goading_Attack_Melee_Icon.webp"
};

const MIME = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml" };

// A value written "item:<key>" uses the Pack's own art for that icon key (web/mygame/item-icons.js, already shrunk by gen_item_icons.js), so one picture serves an item in the Pack and on the
// battle bar and the generated file stays small. Run gen_item_icons.js first.
let ITEM_ART = null;
function itemArt(key) {
  if (!ITEM_ART) {
    const sandbox = { window: {} };
    require("vm").runInNewContext(fs.readFileSync(path.join(ROOT, "web", "mygame", "item-icons.js"), "utf8"), sandbox);
    ITEM_ART = sandbox.window.ITEM_ICONS || {};
  }
  return ITEM_ART[key] || "";
}

let bytes = 0, bad = 0;
const out = {};
for (const id of Object.keys(MAP).sort()) {
  if (String(MAP[id]).indexOf("item:") === 0) {
    const uri = itemArt(MAP[id].slice(5));
    if (!uri) { console.warn("  MISSING item art: " + id + " -> " + MAP[id]); bad++; continue; }
    out[id] = uri;
    bytes += uri.length * 3 / 4;
    continue;
  }
  const p = path.join(ICONS, MAP[id]);
  if (!fs.existsSync(p)) { console.warn("  MISSING: " + id + " -> " + MAP[id]); bad++; continue; }
  const mime = MIME[path.extname(p).toLowerCase()];
  out[id] = "data:" + mime + ";base64," + fs.readFileSync(p).toString("base64");
  bytes += fs.statSync(p).size;
}

const body = "/*\n * ACTION ICONS -- generated by tools/gen_action_icons.js from the ICONS/ art library. Do not edit by hand; add a line to MAP in\n" +
  " * that script and re-run it (or `--check` to verify it is current). Read by battlehud.js, keyed by the slug of the action's name.\n */\n" +
  "window.ACTION_ICONS = " + JSON.stringify(out) + ";\n";

if (checkOnly) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8").replace(/\r\n/g, "\n") : "";
  if (cur !== body || bad) { console.error("action-icons.js is STALE or incomplete -- re-run `node tools/gen_action_icons.js`"); process.exit(1); }
  console.log("action-icons.js is up to date (" + Object.keys(out).length + " icons, " + Math.round(bytes / 1024) + " KB)");
} else {
  fs.writeFileSync(OUT, body);
  console.log("wrote " + path.relative(ROOT, OUT) + ": " + Object.keys(out).length + " action icons, " + Math.round(bytes / 1024) + " KB of art" + (bad ? "; " + bad + " MISSING" : ""));
  if (bad) process.exit(1);
}
